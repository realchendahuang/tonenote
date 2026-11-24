import {
  Box,
  CheckCircle2,
  Layers,
  Minus,
  Plus,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Tag,
} from "lucide-react";
import * as React from "react";
import {
  Y2kBarcodeStrip,
  Y2kButton,
  Y2kChromeFrame,
  Y2kOrbitalSvg,
  Y2kPillBadge,
  Y2kShell,
  Y2kStarburstSvg,
  type Y2kLocale,
  type Y2kMaterial,
} from "../primitives";

interface DropSku {
  id: string;
  sku: string;
  category: "apparel" | "audio" | "eyewear";
  nameZh: string;
  nameEn: string;
  finishZh: string;
  finishEn: string;
  price: number;
  stock: number;
  cap: number;
  holoSeal: boolean;
}

const INITIAL_SKUS: DropSku[] = [
  {
    id: "sku-1",
    sku: "Y2K-JKT-01",
    category: "apparel",
    nameZh: "液态银铬反光机能冲锋衣",
    nameEn: "Liquid Chrome Reflective Shell Jacket",
    finishZh: "3M 银铬涂层 + 酸性绿压胶拉链",
    finishEn: "3M Chrome Coating + Acid Sealed Zips",
    price: 280,
    stock: 42,
    cap: 120,
    holoSeal: true,
  },
  {
    id: "sku-2",
    sku: "Y2K-MD-02",
    category: "audio",
    nameZh: "透明全息随身 MiniDisc 播放器",
    nameEn: "Translucent Holo Portable MiniDisc Deck",
    finishZh: "聚碳酸酯透明壳 + CNC 液态银面板",
    finishEn: "Clear Polycarbonate + CNC Liquid Silver Deck",
    price: 320,
    stock: 18,
    cap: 80,
    holoSeal: true,
  },
  {
    id: "sku-3",
    sku: "Y2K-VSR-03",
    category: "eyewear",
    nameZh: "千禧环绕全息箔护目镜",
    nameEn: "Millennium Wrap-Around Holo Visor",
    finishZh: "五段全息虹彩镀膜 + 轻量化钛合金镜腿",
    finishEn: "5-Band Prismatic Coating + Brushed Titanium",
    price: 165,
    stock: 64,
    cap: 150,
    holoSeal: true,
  },
  {
    id: "sku-4",
    sku: "Y2K-VNL-04",
    category: "audio",
    nameZh: "CHROMATICA 2000 银箔双黑胶",
    nameEn: "CHROMATICA 2000 Foil Double Vinyl",
    finishZh: "压印金属银封套 + 酸性绿内袋",
    finishEn: "Embossed Silver Foil Sleeve + Acid Inner",
    price: 58,
    stock: 112,
    cap: 300,
    holoSeal: false,
  },
];

export default function Y2kChromeWorkspaceExample({ locale = "zh" }: { locale?: Y2kLocale }) {
  const isZh = locale === "zh";

  const [material, setMaterial] = React.useState<Y2kMaterial>("chrome");
  const [filter, setFilter] = React.useState<"all" | "apparel" | "audio" | "eyewear">("all");
  const [skus, setSkus] = React.useState<DropSku[]>(INITIAL_SKUS);
  const [selectedId, setSelectedId] = React.useState<string>("sku-1");
  const [published, setPublished] = React.useState<boolean>(false);

  const visibleSkus = filter === "all" ? skus : skus.filter((s) => s.category === filter);
  const activeSku = skus.find((s) => s.id === selectedId) ?? skus[0];

  const adjustStock = (delta: number) => {
    setSkus((prev) =>
      prev.map((item) =>
        item.id === activeSku.id
          ? { ...item, stock: Math.max(0, Math.min(item.cap, item.stock + delta)) }
          : item
      )
    );
    setPublished(false);
  };

  const toggleSeal = () => {
    setSkus((prev) =>
      prev.map((item) => (item.id === activeSku.id ? { ...item, holoSeal: !item.holoSeal } : item))
    );
    setPublished(false);
  };

  const totalUnits = skus.reduce((acc, s) => acc + s.stock, 0);
  const totalCap = skus.reduce((acc, s) => acc + s.cap, 0);

  const FILTERS = [
    { id: "all" as const, zh: "全部单品", en: "All SKUs" },
    { id: "apparel" as const, zh: "机能服饰", en: "Apparel" },
    { id: "audio" as const, zh: "音像硬件", en: "Audio" },
    { id: "eyewear" as const, zh: "全息镜饰", en: "Eyewear" },
  ];

  return (
    <Y2kShell className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-5 px-3 py-4 sm:px-6 sm:py-6">
        <header className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] px-4 py-3 shadow-[var(--y2k-shadow-chrome)]">
          <div className="flex min-w-0 items-center gap-2.5">
            <Y2kOrbitalSvg size={30} />
            <div className="min-w-0">
              <div className="y2k-font-display truncate text-xs font-extrabold tracking-[0.04em] uppercase text-[var(--y2k-ink)] sm:text-sm">
                {isZh ? "CAPSULE STUDIO // 数字胶囊库存工坊" : "CAPSULE STUDIO // DROP INVENTORY"}
              </div>
              <div className="y2k-font-mono truncate text-[10px] font-semibold uppercase text-[var(--y2k-ink-muted)]">
                {isZh
                  ? "2000 秋冬限量批次 · 实时配额控制"
                  : "BATCH 2000-AW · LIVE STOCK ALLOCATION"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <Y2kPillBadge variant="outline">
              <Box size={11} />
              <span>
                {totalUnits} / {totalCap}
              </span>
            </Y2kPillBadge>
            <Y2kPillBadge variant={published ? "acid" : "chrome"}>
              <Sparkles size={11} />
              <span>
                {published ? (isZh ? "批次已上线" : "BATCH LIVE") : isZh ? "校验待发布" : "STAGED"}
              </span>
            </Y2kPillBadge>
          </div>
        </header>

        {/* Top KPI Telemetry Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3.5">
            <div className="y2k-font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--y2k-ink-muted)]">
              {isZh ? "在库限量件数" : "ACTIVE DROP STOCK"}
            </div>
            <div className="y2k-font-display mt-1 text-xl font-extrabold text-[var(--y2k-ink)]">
              {totalUnits} / {totalCap}
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3.5">
            <div className="y2k-font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--y2k-ink-muted)]">
              {isZh ? "当前涂装材质" : "ACTIVE MATERIAL"}
            </div>
            <div className="y2k-font-display mt-1 truncate text-xl font-extrabold uppercase text-[var(--y2k-acid-ink)]">
              {material === "holo" ? "HOLO FOIL" : material === "acid" ? "ACID TRIM" : "CHROME"}
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3.5">
            <div className="y2k-font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--y2k-ink-muted)]">
              {isZh ? "防伪全息封印" : "HOLO AUTH SEALS"}
            </div>
            <div className="y2k-font-display mt-1 text-xl font-extrabold text-[var(--y2k-pink-ink)]">
              {skus.filter((s) => s.holoSeal).length} / {skus.length}
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] p-3.5">
            <div className="y2k-font-mono text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--y2k-ink-muted)]">
              {isZh ? "发售批次状态" : "BATCH STATUS"}
            </div>
            <div className="mt-1.5">
              <Y2kPillBadge variant={published ? "acid" : "chrome"}>
                <Sparkles size={11} />
                <span>
                  {published
                    ? isZh
                      ? "已同步上线"
                      : "SYNCED LIVE"
                    : isZh
                      ? "待发售校验"
                      : "STAGED"}
                </span>
              </Y2kPillBadge>
            </div>
          </div>
        </div>

        {/* Main Studio Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Inventory Catalog (7 cols) */}
          <Y2kChromeFrame
            code="INV // 04"
            title={isZh ? "胶囊发售单品清单" : "Capsule Drop SKU Inventory"}
            material={material}
            headerRight={
              <div className="flex flex-wrap gap-1">
                {FILTERS.map((f) => (
                  <Y2kButton
                    key={f.id}
                    size="sm"
                    variant={filter === f.id ? "acid" : "ghost"}
                    onClick={() => setFilter(f.id)}
                  >
                    <span>{isZh ? f.zh : f.en}</span>
                  </Y2kButton>
                ))}
              </div>
            }
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-3">
              {visibleSkus.map((item) => {
                const isSelected = item.id === activeSku.id;
                const pct = Math.round((item.stock / item.cap) * 100);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setSelectedId(item.id)}
                    className={[
                      "w-full cursor-pointer rounded-xl border p-3.5 text-left transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--y2k-acid)]",
                      isSelected
                        ? "border-[var(--y2k-obsidian)] bg-[var(--y2k-acid)] text-[var(--y2k-ink-on-acid)] shadow-[var(--y2k-shadow-acid)]"
                        : "border-[var(--y2k-border-strong)] bg-[var(--y2k-surface)] text-[var(--y2k-ink)] hover:border-[var(--y2k-pink)]",
                    ].join(" ")}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <span
                            className={[
                              "y2k-font-mono rounded px-1.5 py-0.5 text-[10px] font-bold",
                              isSelected
                                ? "bg-[var(--y2k-obsidian)] text-[var(--y2k-acid)]"
                                : "border border-[var(--y2k-border-strong)] bg-[var(--y2k-surface-elevated)] text-[var(--y2k-ink)]",
                            ].join(" ")}
                          >
                            {item.sku}
                          </span>
                          <span
                            className={[
                              "y2k-font-mono text-[10px] font-bold uppercase",
                              isSelected
                                ? "text-[var(--y2k-ink-on-acid)]"
                                : "text-[var(--y2k-ink-muted)]",
                            ].join(" ")}
                          >
                            {item.holoSeal
                              ? isZh
                                ? "全息封印 ON"
                                : "HOLO SEAL ON"
                              : isZh
                                ? "标准银箔"
                                : "STD FOIL"}
                          </span>
                        </div>
                        <div className="y2k-font-display mt-1.5 truncate text-sm font-extrabold">
                          {isZh ? item.nameZh : item.nameEn}
                        </div>
                        <div
                          className={[
                            "mt-0.5 truncate text-xs",
                            isSelected
                              ? "text-[var(--y2k-obsidian-sub)]"
                              : "text-[var(--y2k-ink-secondary)]",
                          ].join(" ")}
                        >
                          {isZh ? item.finishZh : item.finishEn}
                        </div>
                      </div>

                      <div className="shrink-0 text-right">
                        <div className="y2k-font-display text-base font-extrabold">
                          ${item.price}
                        </div>
                        <div
                          className={[
                            "y2k-font-mono text-[11px] font-bold",
                            isSelected
                              ? "text-[var(--y2k-ink-on-acid)]"
                              : "text-[var(--y2k-ink-secondary)]",
                          ].join(" ")}
                        >
                          {item.stock}/{item.cap}
                        </div>
                      </div>
                    </div>

                    {/* Stock Meter */}
                    <div
                      className={[
                        "mt-3 h-2 w-full overflow-hidden rounded-full border",
                        isSelected
                          ? "border-[var(--y2k-obsidian)] bg-[var(--y2k-obsidian-soft)]"
                          : "border-[var(--y2k-border)] bg-[var(--y2k-surface-recessed)]",
                      ].join(" ")}
                    >
                      <div
                        style={{ width: `${pct}%` }}
                        className={[
                          "h-full rounded-full transition-all duration-200",
                          isSelected
                            ? "bg-[var(--y2k-obsidian)]"
                            : material === "holo"
                              ? "y2k-surface-holo"
                              : "bg-[var(--y2k-pink-deep)]",
                        ].join(" ")}
                      />
                    </div>
                  </button>
                );
              })}
            </div>
          </Y2kChromeFrame>

          {/* Right Live Material & SKU Inspector (5 cols) */}
          <Y2kChromeFrame
            code="SPEC // SKU"
            title={isZh ? "单品材质检视与配额" : "SKU Finish & Allocation"}
            material={material}
            className="min-w-0 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Live Material Specimen Swatch */}
              <div
                className={[
                  "flex flex-col justify-between gap-4 rounded-xl border border-[var(--y2k-obsidian)] p-4",
                  material === "holo"
                    ? "y2k-surface-holo text-[var(--y2k-ink-on-chrome)]"
                    : material === "acid"
                      ? "bg-[var(--y2k-acid)] text-[var(--y2k-ink-on-acid)]"
                      : "y2k-surface-chrome text-[var(--y2k-ink-on-chrome)]",
                ].join(" ")}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="y2k-font-mono rounded bg-[var(--y2k-obsidian)] px-2 py-0.5 text-[10px] font-bold text-[var(--y2k-acid)]">
                    {activeSku.sku}
                  </span>
                  <Y2kStarburstSvg size={26} variant={material === "holo" ? "pink" : "chrome"} />
                </div>
                <div className="rounded-lg border border-[var(--y2k-obsidian)] bg-[var(--y2k-plate-card-bg)] p-3 text-[var(--y2k-ink-on-chrome)]">
                  <div className="y2k-font-display text-sm font-extrabold">
                    {isZh ? activeSku.nameZh : activeSku.nameEn}
                  </div>
                  <div className="mt-1 inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--y2k-plate-card-sub)]">
                    <Tag size={13} />
                    <span>{isZh ? activeSku.finishZh : activeSku.finishEn}</span>
                  </div>
                </div>
              </div>

              {/* Allocation Stepper */}
              <div className="space-y-3 rounded-xl border border-[var(--y2k-border)] bg-[var(--y2k-surface)] p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--y2k-ink)]">
                    <Box size={14} />
                    <span>{isZh ? "批次库存配额" : "Drop Stock Allocation"}</span>
                  </span>
                  <span className="y2k-font-mono text-xs font-bold text-[var(--y2k-acid-ink)]">
                    {activeSku.stock} / {activeSku.cap}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Y2kButton size="sm" variant="ghost" onClick={() => adjustStock(-10)}>
                    <Minus size={13} />
                    <span>-10</span>
                  </Y2kButton>
                  <Y2kButton size="sm" variant="chrome" onClick={() => adjustStock(10)}>
                    <Plus size={13} />
                    <span>+10</span>
                  </Y2kButton>
                  <Y2kButton
                    size="sm"
                    variant={activeSku.holoSeal ? "holo" : "ghost"}
                    onClick={toggleSeal}
                  >
                    <ShieldCheck size={13} />
                    <span>
                      {activeSku.holoSeal
                        ? isZh
                          ? "全息封印已启用"
                          : "Holo Seal Active"
                        : isZh
                          ? "启用全息封印"
                          : "Enable Holo Seal"}
                    </span>
                  </Y2kButton>
                </div>

                {/* Live Chrome vs Holo Toggle Inside Inspector */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--y2k-border)] pt-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--y2k-ink-secondary)]">
                    <SlidersHorizontal size={13} />
                    <span>{isZh ? "快速切换展示面" : "Quick Finish Preview"}</span>
                  </span>
                  <div className="flex gap-1.5">
                    <Y2kButton
                      size="sm"
                      variant={material === "chrome" ? "chrome" : "ghost"}
                      onClick={() => setMaterial("chrome")}
                    >
                      <Layers size={12} />
                      <span>Chrome</span>
                    </Y2kButton>
                    <Y2kButton
                      size="sm"
                      variant={material === "holo" ? "holo" : "ghost"}
                      onClick={() => setMaterial("holo")}
                    >
                      <Sparkles size={12} />
                      <span>Holo</span>
                    </Y2kButton>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <Y2kBarcodeStrip code={`${activeSku.sku}-${material.toUpperCase()}`} compact />
                <Y2kButton
                  size="md"
                  variant={published ? "pink" : "acid"}
                  onClick={() => setPublished(true)}
                >
                  <CheckCircle2 size={14} />
                  <span>
                    {published
                      ? isZh
                        ? "发售配置已发布"
                        : "Drop Config Live"
                      : isZh
                        ? "发布当前配额"
                        : "Publish Allocation"}
                  </span>
                </Y2kButton>
              </div>
            </div>
          </Y2kChromeFrame>
        </div>
      </div>
    </Y2kShell>
  );
}
