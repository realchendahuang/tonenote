import {
  Check,
  Compass,
  Filter,
  Package,
  RotateCcw,
  Ruler,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import {
  BhsBadge,
  BhsButton,
  BhsGeometricMotif,
  BhsIcon,
  BhsInput,
  BhsModularTabs,
  BhsPosterBlock,
  type BhsMotifId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type ShopFilter = "all" | "metal" | "weaving" | "print" | "furniture";
type HueFilter = "all" | "red" | "yellow" | "blue";

interface ArchiveObject {
  id: string;
  catalogCode: string;
  shop: Exclude<ShopFilter, "all">;
  hue: Exclude<HueFilter, "all">;
  year: number;
  motif: BhsMotifId;
  name: { zh: string; en: string };
  designer: string;
  dimensions: string;
  materials: { zh: string; en: string };
  status: "vault" | "gallery" | "loan";
  note: { zh: string; en: string };
}

const ARCHIVE_OBJECTS: ArchiveObject[] = [
  {
    id: "obj-lamp",
    catalogCode: "WF19-MT-01",
    shop: "metal",
    hue: "yellow",
    year: 1924,
    motif: "circle-grid",
    name: { zh: "乳白球罩镀铬台灯 MT-24", en: "Opal Sphere Table Lamp MT-24" },
    designer: "W. Wagenfeld / K. Jucker",
    dimensions: "360 × 180 × 180 mm",
    materials: { zh: "乳白吹制玻璃 · 镀镍黄铜管", en: "Opal Blown Glass · Nickel-Plated Brass" },
    status: "gallery",
    note: {
      zh: "由纯圆球灯罩、圆柱立柱与圆形底座三项基本几何体构成，可全件拆解工业装配。",
      en: "Composed from three pure geometries — sphere shade, cylindrical shaft, and circular base — engineered for flat industrial assembly.",
    },
  },
  {
    id: "obj-chair",
    catalogCode: "WF19-FN-03",
    shop: "furniture",
    hue: "blue",
    year: 1925,
    motif: "dessau-stair",
    name: { zh: "无缝弯折钢管扶手椅 B-03", en: "Tubular Steel Club Chair B-03" },
    designer: "M. Breuer Studio",
    dimensions: "730 × 790 × 690 mm",
    materials: {
      zh: "20mm 冷弯镀铬钢管 · 蜡染帆布",
      en: "20mm Cold-Bent Chrome Steel · Waxed Canvas",
    },
    status: "gallery",
    note: {
      zh: "受自行车车把工艺启发，以连续无缝钢管取代沉重实木骨架，形成悬浮轻盈的坐感。",
      en: "Inspired by bicycle handlebars, replacing heavy timber framing with continuous bent tubular steel and taut canvas straps.",
    },
  },
  {
    id: "obj-tapestry",
    catalogCode: "WF19-WV-07",
    shop: "weaving",
    hue: "red",
    year: 1926,
    motif: "primary-balance",
    name: { zh: "三原色经纬几何壁挂 WV-07", en: "Primary Warp-Weft Wall Hanging WV-07" },
    designer: "G. Stölzl Loom",
    dimensions: "1840 × 1120 mm",
    materials: {
      zh: "精梳羊毛 · 丝光棉经线 · 矿物染料",
      en: "Combed Wool · Mercerized Cotton · Mineral Dye",
    },
    status: "vault",
    note: {
      zh: "通过经纬交错密度实现建筑吸音功能，红黄蓝区块对应德绍教室四象限采光节奏。",
      en: "Variable weave density delivers architectural acoustic dampening while primary color blocks mirror Dessau studio daylight grids.",
    },
  },
  {
    id: "obj-poster",
    catalogCode: "WF19-PR-12",
    shop: "print",
    hue: "red",
    year: 1928,
    motif: "diagonal-axis",
    name: { zh: "构成主义斜轴年展海报 PR-12", en: "Constructivist Diagonal Exhibition Poster" },
    designer: "J. Schmidt Press",
    dimensions: "841 × 594 mm (DIN A1)",
    materials: {
      zh: "180g 暖骨版画纸 · 三色凸版油墨",
      en: "180gsm Bone Litho Stock · 3-Ink Letterpress",
    },
    status: "gallery",
    note: {
      zh: "以 2.5px 纯黑分割条与 45° 斜轴打破静默版面，成为工坊标准化 DIN A1 展报范式。",
      en: "Establishes the DIN A1 exhibition standard using 2.5px jet rules and a dynamic 45-degree diagonal visual spine.",
    },
  },
  {
    id: "obj-teapot",
    catalogCode: "WF19-MT-09",
    shop: "metal",
    hue: "yellow",
    year: 1924,
    motif: "kandinsky-triad",
    name: { zh: "半球形红铜乌木茶壶 MT-09", en: "Hemisphere Copper & Ebony Teapot" },
    designer: "M. Brandt Bay",
    dimensions: "115 × 175 × 130 mm",
    materials: { zh: "银镀红铜 · 车削黑檀木柄", en: "Silver-Lined Copper · Turned Ebony Handle" },
    status: "loan",
    note: {
      zh: "十字底座、半球壶身与侧置半圆把手严格遵从圆规直尺几何关系，倾倒重心精准。",
      en: "Cruciform base, hemispherical vessel, and offset semicircular handle plotted strictly with compass and straightedge.",
    },
  },
  {
    id: "obj-nesting",
    catalogCode: "WF19-FN-11",
    shop: "furniture",
    hue: "blue",
    year: 1927,
    motif: "signal-tower",
    name: { zh: "四件套原色叠放边桌 FN-11", en: "Primary Nesting Side Tables (Set of 4)" },
    designer: "J. Albers Workshop",
    dimensions: "620 × 600 × 400 mm",
    materials: { zh: "实心白蜡木 · 烤漆玻璃台面", en: "Solid Ash Timber · Lacquered Glass Tops" },
    status: "vault",
    note: {
      zh: "四张边桌分别采用红、黄、蓝、黑烤漆玻璃台面，叠合时形成完整立体构成色阶。",
      en: "Four graduated tables topped in crimson, cadmium yellow, cobalt, and jet glass that interlock into a single sculptural block.",
    },
  },
];

export default function BauhausWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [shop, setShop] = React.useState<ShopFilter>("all");
  const [hue, setHue] = React.useState<HueFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(ARCHIVE_OBJECTS[0].id);
  const [curatedIds, setCuratedIds] = React.useState<string[]>(["obj-lamp", "obj-poster"]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return ARCHIVE_OBJECTS.filter((item) => {
      if (shop !== "all" && item.shop !== shop) return false;
      if (hue !== "all" && item.hue !== hue) return false;
      if (!q) return true;
      return (
        item.catalogCode.toLowerCase().includes(q) ||
        item.name.zh.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q) ||
        item.designer.toLowerCase().includes(q)
      );
    });
  }, [shop, hue, query]);

  const activeItem =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? ARCHIVE_OBJECTS[0];

  const toggleCurate = (id: string) => {
    setCuratedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setShop("all");
    setHue("all");
    setQuery("");
  };

  return (
    <div className="bhs-root bhs-rule-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Modular Archive Bar */}
        <header
          style={{
            borderColor: "var(--bhs-rule)",
            borderWidth: "var(--bhs-rule-width)",
            backgroundColor: "var(--bhs-bg-elevated)",
            boxShadow: "var(--bhs-shadow-block)",
          }}
          className="mb-6 border p-4 sm:p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0">
              <div className="bhs-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--bhs-blue-text)]">
                {isZh ? "WERKSTATT FORM 19 · 器物档案台账" : "WERKSTATT FORM 19 · OBJECT ARCHIVE"}
              </div>
              <h1 className="bhs-display mt-1 text-2xl font-extrabold uppercase sm:text-3xl">
                {isZh ? "包豪斯工业原型与展陈清点台" : "INDUSTRIAL PROTOTYPE INVENTORY"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BhsBadge variant="ink">
                {isZh ? `已入展单 ${curatedIds.length}` : `CURATED ${curatedIds.length}`}
              </BhsBadge>
              <BhsBadge variant="yellow" shape="circle">
                {filtered.length} / {ARCHIVE_OBJECTS.length}
              </BhsBadge>
            </div>
          </div>

          {/* Filter & Search Row */}
          <div className="mt-5 grid grid-cols-1 gap-4 border-t-[2.5px] border-[var(--bhs-rule)] pt-4 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-5">
              <BhsInput
                label={isZh ? "检索编号 / 器物名 / 导师" : "SEARCH CATALOG CODE / OBJECT / MASTER"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "输入 WF19-MT、台灯、Breuer..." : "Try WF19-MT, Lamp, Breuer..."
                }
              />
            </div>

            <div className="min-w-0 lg:col-span-7">
              <div className="bhs-mono mb-1.5 flex items-center gap-1.5 text-[11px] font-bold tracking-[0.12em] uppercase text-[var(--bhs-ink)]">
                <BhsIcon icon={Filter} size="xs" />
                <span>{isZh ? "按工坊车间筛选" : "FILTER BY WORKSHOP"}</span>
              </div>
              <BhsModularTabs
                accent="ink"
                value={shop}
                onChange={setShop}
                items={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "metal", label: isZh ? "金属" : "Metal" },
                  { value: "furniture", label: isZh ? "家具" : "Furniture" },
                  { value: "weaving", label: isZh ? "织造" : "Weaving" },
                  { value: "print", label: isZh ? "排印" : "Print" },
                ]}
              />
            </div>
          </div>

          {/* Primary Color Filter Chips */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="bhs-mono inline-flex items-center gap-1 text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--bhs-ink-muted)]">
                <BhsIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "原色标签：" : "PRIMARY TAG:"}</span>
              </span>
              {(["all", "red", "yellow", "blue"] as HueFilter[]).map((h) => (
                <BhsButton
                  key={h}
                  size="sm"
                  variant={hue === h ? (h === "all" ? "ink" : h) : "outline"}
                  onClick={() => setHue(h)}
                >
                  <span>
                    {h === "all"
                      ? isZh
                        ? "全部原色"
                        : "All Hues"
                      : h === "red"
                        ? isZh
                          ? "包豪斯红"
                          : "Crimson"
                        : h === "yellow"
                          ? isZh
                            ? "镉黄"
                            : "Cadmium"
                          : isZh
                            ? "钴蓝"
                            : "Cobalt"}
                  </span>
                </BhsButton>
              ))}
            </div>

            {shop !== "all" || hue !== "all" || query.trim() !== "" ? (
              <BhsButton size="sm" variant="outline" onClick={resetFilters}>
                <BhsIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
              </BhsButton>
            ) : null}
          </div>
        </header>

        {/* Main Asymmetric 8/4 Split: Object Grid + Blueprint Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            {filtered.length === 0 ? (
              /* Real Empty-State with One-Click Recovery */
              <BhsPosterBlock
                title={isZh ? "检索结果为空 · EMPTY PLATE" : "ZERO MATCHING OBJECTS"}
                code="0 RESULTS"
                accent="yellow"
                hatch
                shadow
              >
                <div
                  style={{
                    borderColor: "var(--bhs-rule)",
                    backgroundColor: "var(--bhs-bg-elevated)",
                  }}
                  className="border-2 p-6 text-center"
                >
                  <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center border-2 border-[var(--bhs-rule)] bg-[var(--bhs-bg-surface)]">
                    <BhsIcon icon={Search} size="lg" />
                  </div>
                  <h2 className="bhs-display text-xl font-extrabold uppercase">
                    {isZh ? "当前组合未匹配到馆藏原型" : "NO PROTOTYPES MATCH THIS FILTER"}
                  </h2>
                  <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                    {isZh
                      ? "请清除关键词或恢复全部车间与原色筛选，重新查看 Werkstatt Form 19 完整 6 件核心馆藏。"
                      : "Clear your keyword or restore all workshop and primary-hue filters to inspect all 6 core Werkstatt Form 19 prototypes."}
                  </p>
                  <div className="mt-5 flex justify-center">
                    <BhsButton variant="red" onClick={resetFilters}>
                      <BhsIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "一键恢复全部馆藏" : "Restore Full Archive"}</span>
                    </BhsButton>
                  </div>
                </div>
              </BhsPosterBlock>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {filtered.map((item) => {
                  const isSelected = item.id === activeItem.id;
                  const isCurated = curatedIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      style={{
                        borderColor: "var(--bhs-rule)",
                        borderWidth: "var(--bhs-rule-width)",
                        backgroundColor: isSelected
                          ? "var(--bhs-bg-elevated)"
                          : "var(--bhs-bg-surface)",
                        boxShadow: isSelected ? "var(--bhs-shadow-block)" : "none",
                      }}
                      className="bhs-transition flex min-w-0 flex-col justify-between border"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="min-w-0 cursor-pointer p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bhs-blue)]"
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <BhsBadge variant={item.hue}>{item.catalogCode}</BhsBadge>
                          <span className="bhs-mono text-[10px] font-bold text-[var(--bhs-ink-muted)]">
                            {item.year}
                          </span>
                        </div>

                        <div className="mb-3 border-2 border-[var(--bhs-rule)]">
                          <BhsGeometricMotif motif={item.motif} className="h-28 w-full" />
                        </div>

                        <h2 className="bhs-display text-base font-extrabold leading-snug uppercase text-[var(--bhs-ink)]">
                          {isZh ? item.name.zh : item.name.en}
                        </h2>
                        <div className="bhs-mono mt-1 text-[11px] text-[var(--bhs-ink-muted)]">
                          {item.designer}
                        </div>
                      </button>

                      <div
                        style={{ borderTopColor: "var(--bhs-rule)" }}
                        className="flex items-center justify-between gap-2 border-t-2 px-4 py-2.5"
                      >
                        <span className="bhs-mono truncate text-[10px] font-bold text-[var(--bhs-ink-secondary)]">
                          {item.dimensions}
                        </span>
                        <BhsButton
                          size="sm"
                          variant={isCurated ? "blue" : "outline"}
                          onClick={() => toggleCurate(item.id)}
                        >
                          {isCurated ? <BhsIcon icon={Check} size="xs" /> : null}
                          <span>
                            {isCurated
                              ? isZh
                                ? "已选入展"
                                : "Curated"
                              : isZh
                                ? "加入展单"
                                : "Curate"}
                          </span>
                        </BhsButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right 5-column Architectural Spec Sheet Inspector */}
          <aside className="min-w-0 lg:col-span-5">
            <BhsPosterBlock
              title={isZh ? "展品几何规格检视单" : "BLUEPRINT SPEC INSPECTOR"}
              code={activeItem.catalogCode}
              accent={activeItem.hue}
              shadow
            >
              <div className="mb-4 border-[2.5px] border-[var(--bhs-rule)]">
                <BhsGeometricMotif motif={activeItem.motif} className="h-44 w-full" />
              </div>

              <div className="mb-3 flex flex-wrap items-center gap-2">
                <BhsBadge variant="ink">{activeItem.year}</BhsBadge>
                <BhsBadge variant="outline" shape="circle">
                  {activeItem.status === "gallery"
                    ? isZh
                      ? "常设展厅"
                      : "ON VIEW"
                    : activeItem.status === "loan"
                      ? isZh
                        ? "巡展外借"
                        : "ON LOAN"
                      : isZh
                        ? "恒温库房"
                        : "IN VAULT"}
                </BhsBadge>
              </div>

              <h3 className="bhs-display text-xl font-extrabold uppercase text-[var(--bhs-ink)]">
                {isZh ? activeItem.name.zh : activeItem.name.en}
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                {isZh ? activeItem.note.zh : activeItem.note.en}
              </p>

              <dl className="bhs-mono mt-5 space-y-2.5 border-y-2 border-[var(--bhs-rule)] py-3.5 text-xs">
                <div className="flex items-start justify-between gap-3">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--bhs-ink-muted)]">
                    <BhsIcon icon={Compass} size="xs" />
                    <span>{isZh ? "主创工坊" : "STUDIO"}</span>
                  </dt>
                  <dd className="text-right font-bold">{activeItem.designer}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--bhs-ink-muted)]">
                    <BhsIcon icon={Ruler} size="xs" />
                    <span>{isZh ? "几何尺寸" : "DIMENSIONS"}</span>
                  </dt>
                  <dd className="text-right font-bold">{activeItem.dimensions}</dd>
                </div>
                <div className="flex items-start justify-between gap-3">
                  <dt className="inline-flex items-center gap-1.5 text-[var(--bhs-ink-muted)]">
                    <BhsIcon icon={Package} size="xs" />
                    <span>{isZh ? "工业材质" : "MATERIALS"}</span>
                  </dt>
                  <dd className="text-right font-bold">
                    {isZh ? activeItem.materials.zh : activeItem.materials.en}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 flex flex-wrap gap-2.5">
                <BhsButton
                  variant={curatedIds.includes(activeItem.id) ? "yellow" : "ink"}
                  className="flex-1"
                  onClick={() => toggleCurate(activeItem.id)}
                >
                  <span>
                    {curatedIds.includes(activeItem.id)
                      ? isZh
                        ? "移出秋季特展清单"
                        : "Remove from Exhibition"
                      : isZh
                        ? "加入秋季特展清单"
                        : "Add to Exhibition List"}
                  </span>
                </BhsButton>
              </div>
            </BhsPosterBlock>
          </aside>
        </div>
      </div>
    </div>
  );
}
