import { Feather, Flame, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  HygBadge,
  HygButton,
  HygIcon,
  HygInput,
  HygKnitCard,
  HygTabs,
  HygToneSwitcher,
  hygToneClass,
  type HygBadgeTone,
  type HygLocale,
  type HygTone,
} from "../primitives";

type CraftFilter = "all" | "wool" | "stoneware" | "beeswax";

interface HearthCraftItem {
  id: string;
  lot: string;
  name: { zh: string; en: string };
  maker: string;
  material: "wool" | "stoneware" | "beeswax";
  spec: string;
  origin: string;
  badgeTone: HygBadgeTone;
  status: { zh: string; en: string };
  note: { zh: string; en: string };
}

const CRAFT_LEDGER: HearthCraftItem[] = [
  {
    id: "hyg-1",
    lot: "HYG-1901",
    name: { zh: "日德兰粗针初剪羊毛盖毯", en: "Jutland Fisherman-Rib Wool Throw" },
    maker: "Maren Lind",
    material: "wool",
    spec: "380 g/m² · Unbleached",
    origin: "Aarhus Loom #2",
    badgeTone: "amber",
    status: { zh: "现货储备", en: "IN STUDIO" },
    note: {
      zh: "保留天然羊毛脂温润手感，以燕麦原色与双股罗纹收边织就，适合冬夜披肩或木椅搭毯。",
      en: "Unbleached raw wool retaining soft natural lanolin warmth with hand-linked fisherman-rib seams.",
    },
  },
  {
    id: "hyg-2",
    lot: "HYG-1906",
    name: { zh: "鼠尾草灰釉拉坯马克杯", en: "Sage Ash-Glaze Stoneware Mug" },
    maker: "Søren Holm",
    material: "stoneware",
    spec: "1220°C · 340 mL",
    origin: "Bornholm Kiln",
    badgeTone: "sage",
    status: { zh: "刚出窑", en: "FRESH KILN" },
    note: {
      zh: "杯底保留粗颗粒赤褐素胎圈足，外壁施以木灰与鼠尾草矿釉，握持厚实保热。",
      en: "Speckled iron-rich clay foot ring dipped in matte wood-ash sage glaze for lasting heat retention.",
    },
  },
  {
    id: "hyg-3",
    lot: "HYG-1911",
    name: { zh: "手工浸制纯蜂蜡长烛礼盒", en: "Hand-Dipped Pure Beeswax Tapers (6)" },
    maker: "Klara Vester",
    material: "beeswax",
    spec: "1900K · 9h Burn",
    origin: "Funen Apiary",
    badgeTone: "birch",
    status: { zh: "手工浸制", en: "HAND-DIPPED" },
    note: {
      zh: "无烟棉芯经二十四次手工浸蜡成形，燃起时散发淡淡野花蜂蜜与松脂暖香。",
      en: "Braided cotton wicks hand-dipped twenty-four times in filtered beeswax for a smokeless amber glow.",
    },
  },
  {
    id: "hyg-4",
    lot: "HYG-1915",
    name: { zh: "燕麦亚麻粗织茶席餐布", en: "Heavyweight Oatmeal Linen Runner" },
    maker: "Maren Lind",
    material: "wool",
    spec: "260 g/m² · Flax",
    origin: "Aarhus Loom #1",
    badgeTone: "muted",
    status: { zh: "水洗柔化", en: "STONEWASHED" },
    note: {
      zh: "采用北欧亚麻长纤维平纹织造并经酵素水洗，自然垂坠皱褶与粗陶器皿相得益彰。",
      en: "Long-staple flax plain weave enzyme-washed for relaxed tabletop drape beside ceramic tableware.",
    },
  },
  {
    id: "hyg-5",
    lot: "HYG-1922",
    name: { zh: "松木蜡烛托与柴火灰釉碗", en: "Ash-Glaze Hearth Bowl & Taper Rest" },
    maker: "Søren Holm",
    material: "stoneware",
    spec: "1240°C · Reduction",
    origin: "Bornholm Kiln",
    badgeTone: "sage",
    status: { zh: "限量 12 件", en: "BATCH OF 12" },
    note: {
      zh: "还原焰窑变呈柔和青灰与琥珀斑点，既可作冬日炖汤碗，也可承托长烛滴蜡。",
      en: "Reduction-fired stoneware showing quiet sage-and-amber speckles built for winter soup or taper candles.",
    },
  },
];

export default function ScandinavianHyggeWorkspace({ locale = "zh" }: { locale?: HygLocale }) {
  const isZh = locale === "zh";
  const [tone, setTone] = React.useState<HygTone>("amber");
  const [material, setMaterial] = React.useState<CraftFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("hyg-1");

  const filtered = CRAFT_LEDGER.filter((item) => {
    const matchMat = material === "all" || item.material === material;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.lot.toLowerCase().includes(q) ||
      item.maker.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q);
    return matchMat && matchQuery;
  });

  const activeItem = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? CRAFT_LEDGER[0];

  const resetFilters = () => {
    setMaterial("all");
    setQuery("");
  };

  return (
    <div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        <HygKnitCard active stitched>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="hyg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hyg-tone-text)] uppercase">
                LYNG &amp; ARNE · WOOL &amp; STONEWARE CRAFT LEDGER
              </div>
              <h1 className="hyg-display text-[22px] font-bold text-[var(--hyg-ink)] sm:text-[26px]">
                {isZh ? "丹麦羊毛、粗陶与蜂蜡器物台账" : "Danish Wool, Stoneware & Beeswax Ledger"}
              </h1>
            </div>
            <HygToneSwitcher tone={tone} onChange={setTone} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <HygInput
                id="hyg-ledger-search"
                label={
                  isZh ? "检索批次号 / 匠人 / 器物名" : "Search lot code, craftsperson, or item"
                }
                placeholder={
                  isZh ? "如 HYG-1906、Maren、粗陶..." : "e.g. HYG-1906, Maren, Stoneware..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <HygTabs
                ariaLabel={isZh ? "按材质筛选器物" : "Filter craft items by material"}
                value={material}
                onChange={setMaterial}
                items={[
                  {
                    value: "all",
                    label: isZh ? "全部器物" : "All Crafts",
                    count: CRAFT_LEDGER.length,
                  },
                  {
                    value: "wool",
                    label: isZh ? "羊毛织物" : "Wool & Linen",
                    count: CRAFT_LEDGER.filter((c) => c.material === "wool").length,
                  },
                  {
                    value: "stoneware",
                    label: isZh ? "粗陶釉器" : "Stoneware",
                    count: CRAFT_LEDGER.filter((c) => c.material === "stoneware").length,
                  },
                  {
                    value: "beeswax",
                    label: isZh ? "蜂蜡长烛" : "Beeswax",
                    count: CRAFT_LEDGER.filter((c) => c.material === "beeswax").length,
                  },
                ]}
              />
            </div>
          </div>
        </HygKnitCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Craft Inventory Table */}
          <div className="min-w-0 lg:col-span-8">
            <HygKnitCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HygIcon icon={Search} size="sm" className="text-[var(--hyg-tone-text)]" />
                  <h2 className="hyg-display text-[16px] font-bold text-[var(--hyg-ink)]">
                    {isZh
                      ? `工坊在架批次（${filtered.length}）`
                      : `Studio Shelf Batches (${filtered.length})`}
                  </h2>
                </div>
                {(query || material !== "all") && (
                  <HygButton variant="outline" size="sm" onClick={resetFilters}>
                    <HygIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset"}</span>
                  </HygButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="hyg-alcove flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <HygIcon icon={Flame} size="lg" className="text-[var(--hyg-tone-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--hyg-ink)]">
                    {isZh ? "当前筛选下未找到匹配手作批次" : "No studio craft batches matched"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--hyg-ink-muted)]">
                    {isZh
                      ? "清空关键词或切回全部器物，即可重新浏览羊毛织物与粗陶釉器清单。"
                      : "Clear your query or switch back to All Crafts to inspect the complete shelf."}
                  </p>
                  <HygButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部工坊台账" : "Restore Full Ledger"}
                  </HygButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--hyg-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--hyg-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "批次" : "Lot"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "器物与匠人" : "Piece & Maker"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "规格工艺" : "Spec"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "工坊产地" : "Origin"}</th>
                        <th className="py-2.5 text-right">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeItem.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`hyg-transition cursor-pointer border-b border-[var(--hyg-border-faint)] ${
                              isSelected
                                ? "bg-[var(--hyg-bg-active)]"
                                : "bg-transparent hover:bg-[var(--hyg-bg-surface)]"
                            }`}
                          >
                            <td className="hyg-mono py-3 pr-3 font-semibold text-[var(--hyg-tone-text)]">
                              {item.lot}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="hyg-display font-bold text-[var(--hyg-ink)]">
                                {isZh ? item.name.zh : item.name.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--hyg-ink-muted)]">
                                {item.maker}
                              </div>
                            </td>
                            <td className="hyg-mono py-3 pr-3 text-[12px] text-[var(--hyg-ink-sub)]">
                              {item.spec}
                            </td>
                            <td className="hyg-mono py-3 pr-3 text-[12px] text-[var(--hyg-sage-text)]">
                              {item.origin}
                            </td>
                            <td className="py-3 text-right">
                              <HygBadge tone={item.badgeTone}>
                                {isZh ? item.status.zh : item.status.en}
                              </HygBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </HygKnitCard>
          </div>

          {/* Right: Knit-Stitched Material Specimen Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <HygKnitCard active stitched>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <HygBadge tone={activeItem.badgeTone}>{activeItem.lot}</HygBadge>
                  <span className="hyg-mono text-[11px] text-[var(--hyg-ink-muted)]">
                    {activeItem.origin}
                  </span>
                </div>

                <div>
                  <h2 className="hyg-display text-[19px] leading-snug font-bold text-[var(--hyg-ink)]">
                    {isZh ? activeItem.name.zh : activeItem.name.en}
                  </h2>
                  <div className="mt-1 flex items-center gap-1.5 text-[12.5px] text-[var(--hyg-tone-text)]">
                    <HygIcon icon={Feather} size="xs" />
                    <span className="hyg-mono font-semibold">{activeItem.maker}</span>
                  </div>
                </div>

                <div className="hyg-alcove space-y-2 p-3.5">
                  <div className="hyg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hyg-ink-muted)] uppercase">
                    {isZh ? "工坊手作手记" : "ATELIER MATERIAL NOTE"}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--hyg-ink-sub)]">
                    {isZh ? activeItem.note.zh : activeItem.note.en}
                  </p>
                </div>

                <div className="hyg-tray grid grid-cols-2 gap-2 p-3 text-[11.5px]">
                  <div>
                    <div className="hyg-mono text-[10px] text-[var(--hyg-ink-muted)] uppercase">
                      {isZh ? "工艺参数" : "CRAFT SPEC"}
                    </div>
                    <div className="hyg-mono mt-0.5 font-semibold text-[var(--hyg-ink)]">
                      {activeItem.spec}
                    </div>
                  </div>
                  <div>
                    <div className="hyg-mono text-[10px] text-[var(--hyg-ink-muted)] uppercase">
                      {isZh ? "当前状态" : "SHELF STATUS"}
                    </div>
                    <div className="hyg-mono mt-0.5 font-semibold text-[var(--hyg-sage-text)]">
                      {isZh ? activeItem.status.zh : activeItem.status.en}
                    </div>
                  </div>
                </div>
              </div>
            </HygKnitCard>
          </div>
        </div>
      </div>
    </div>
  );
}
