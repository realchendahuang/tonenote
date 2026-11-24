import {
  Bookmark,
  Check,
  Droplets,
  FolderTree,
  Leaf,
  Mountain,
  RotateCcw,
  Search,
  Trees,
} from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfHumidityGauge,
  EvfIcon,
  EvfInput,
  EvfSpecimenFrame,
  EvfTabs,
  EvfYamlWindow,
  type EvfBadgeTone,
  type EvfLocale,
  type EvfYamlLine,
} from "../primitives";

type HabitatZone = "all" | "canopy" | "riparian" | "cliff" | "peatland";
type MoistureBand = "all" | "mist" | "saturated";

interface SpecimenVoucher {
  id: string;
  code: string;
  family: string;
  familyZh: string;
  zone: Exclude<HabitatZone, "all">;
  species: string;
  common: { zh: string; en: string };
  humidity: number;
  shade: number;
  altitude: string;
  drawer: string;
  collected: string;
  condition: { zh: string; en: string; tone: EvfBadgeTone };
  note: { zh: string; en: string };
  wikiLinks: string[];
}

const VOUCHERS: SpecimenVoucher[] = [
  {
    id: "sp1",
    code: "BRY-104",
    family: "Sphagnaceae",
    familyZh: "泥炭藓科",
    zone: "peatland",
    species: "Sphagnum palustre",
    common: { zh: "阔叶泥炭藓", en: "Blunt-Leaved Bog Moss" },
    humidity: 94,
    shade: 86,
    altitude: "1,420m",
    drawer: "B-04 · Rag Sheet",
    collected: "2026-10-18",
    condition: { zh: "繁茂", en: "Thriving", tone: "sage" },
    note: {
      zh: "采自云雾针叶林倒木泥炭层，透明细胞占叶面七成以上，饱水时呈沉静鼠尾草灰绿。",
      en: "Collected on cloud-forest nurse logs; broad hyaline cells sustain mist retention in restful sage.",
    },
    wikiLinks: ["[[cloud-forest-peat]]", "[[hyaline-cell-atlas]]"],
  },
  {
    id: "sp2",
    code: "BRY-118",
    family: "Leucobryaceae",
    familyZh: "白发藓科",
    zone: "riparian",
    species: "Leucobryum glaucum",
    common: { zh: "垫状白发藓", en: "Pincushion Moss" },
    humidity: 86,
    shade: 78,
    altitude: "980m",
    drawer: "A-12 · Linen Press",
    collected: "2026-10-14",
    condition: { zh: "润泽", en: "Moist", tone: "aqua" },
    note: {
      zh: "溪谷北坡散射光下形成致密半球状青苔垫，自然风干后泛起温润羊皮纸光泽。",
      en: "Forms domed spring-aqua cushions on north creek banks, drying to soft rag parchment.",
    },
    wikiLinks: ["[[north-creek-transect]]", "[[leucobryum-cushions]]"],
  },
  {
    id: "sp3",
    code: "BRY-127",
    family: "Polytrichaceae",
    familyZh: "金发藓科",
    zone: "canopy",
    species: "Polytrichum commune",
    common: { zh: "大金发藓", en: "Common Haircap Moss" },
    humidity: 74,
    shade: 64,
    altitude: "1,650m",
    drawer: "C-07 · Box Mount",
    collected: "2026-10-12",
    condition: { zh: "孢子期", en: "Sporing", tone: "yellow" },
    note: {
      zh: "直立茎高 18cm，秋季顶生琥珀金四棱孢蒴，已完成叶片横切显微拍照归档。",
      en: "Erect 18cm stems carrying ochre four-angled capsules; cross-section slides archived.",
    },
    wikiLinks: ["[[autumn-spore-index]]", "[[highland-cedar-ridge]]"],
  },
  {
    id: "sp4",
    code: "BRY-142",
    family: "Marchantiaceae",
    familyZh: "地钱科",
    zone: "cliff",
    species: "Marchantia polymorpha",
    common: { zh: "普通地钱", en: "Umbrella Liverwort" },
    humidity: 63,
    shade: 54,
    altitude: "760m",
    drawer: "D-02 · Clay Tray",
    collected: "2026-10-15",
    condition: { zh: "偏干关注", en: "Dry Watch", tone: "red" },
    note: {
      zh: "红砂岩渗水裂缝标本，连晴一周后叶状体边缘微卷，待下一次晨雾复测含水量。",
      en: "Sandstone seep voucher showing subtle margin curling after a dry spell; schedule RH check.",
    },
    wikiLinks: ["[[sandstone-seep-log]]", "[[marchantia-gemmae]]"],
  },
  {
    id: "sp5",
    code: "BRY-151",
    family: "Fontinalaceae",
    familyZh: "水藓科",
    zone: "riparian",
    species: "Fontinalis antipyretica",
    common: { zh: "水藓", en: "Greater Water Moss" },
    humidity: 99,
    shade: 82,
    altitude: "840m",
    drawer: "A-19 · Wet Vial",
    collected: "2026-10-16",
    condition: { zh: "珍稀", en: "Rare", tone: "purple" },
    note: {
      zh: "沉水固着于冷冽山涧花岗岩砾石表面，对清澈贫营养溪流具有高度生态指示意义。",
      en: "Submerged along cold granite mountain brooks; sensitive bio-indicator of pristine stream clarity.",
    },
    wikiLinks: ["[[cold-brook-ecology]]", "[[rare-bryophytes]]"],
  },
  {
    id: "sp6",
    code: "BRY-163",
    family: "Sphagnaceae",
    familyZh: "泥炭藓科",
    zone: "peatland",
    species: "Sphagnum fuscum",
    common: { zh: "锈色泥炭藓", en: "Rusty Peat Moss" },
    humidity: 91,
    shade: 72,
    altitude: "1,510m",
    drawer: "B-09 · Rag Sheet",
    collected: "2026-10-17",
    condition: { zh: "倒木附生", en: "Hummock", tone: "orange" },
    note: {
      zh: "高地草丘顶部呈温暖松果锈橙色，与低洼处鼠尾草绿泥炭藓形成天然微地形色带。",
      en: "Forms warm bark-orange crowns atop alpine hummocks above sage-green hollow mats.",
    },
    wikiLinks: ["[[alpine-hummock-map]]", "[[cloud-forest-peat]]"],
  },
  {
    id: "sp7",
    code: "BRY-174",
    family: "Polytrichaceae",
    familyZh: "金发藓科",
    zone: "canopy",
    species: "Atrichum undulatum",
    common: { zh: "波叶仙鹤藓", en: "Catherine's Moss" },
    humidity: 79,
    shade: 88,
    altitude: "1,290m",
    drawer: "C-14 · Linen Press",
    collected: "2026-10-19",
    condition: { zh: "繁茂", en: "Thriving", tone: "blue" },
    note: {
      zh: "叶缘具横波皱褶与细锯齿，喜深郁闭林下微酸腐殖土，是阴生林冠典型伴生种。",
      en: "Transversely undulate blades thriving in deep conifer shade across mildly acidic humus.",
    },
    wikiLinks: ["[[deep-canopy-floor]]", "[[highland-cedar-ridge]]"],
  },
];

const FAMILIES = [
  { id: "all", en: "All Families", zh: "全部科属" },
  { id: "Sphagnaceae", en: "Sphagnaceae", zh: "泥炭藓科" },
  { id: "Leucobryaceae", en: "Leucobryaceae", zh: "白发藓科" },
  { id: "Polytrichaceae", en: "Polytrichaceae", zh: "金发藓科" },
  { id: "Marchantiaceae", en: "Marchantiaceae", zh: "地钱科" },
  { id: "Fontinalaceae", en: "Fontinalaceae", zh: "水藓科" },
];

export default function EverforestMossWorkspace({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [family, setFamily] = React.useState<string>("all");
  const [zone, setZone] = React.useState<HabitatZone>("all");
  const [moistureBand, setMoistureBand] = React.useState<MoistureBand>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sp1");
  const [inspectorTab, setInspectorTab] = React.useState<"markdown" | "notes">("markdown");
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["sp1"]);
  const [starredIds, setStarredIds] = React.useState<string[]>(["sp1", "sp5"]);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return VOUCHERS.filter((sp) => {
      if (family !== "all" && sp.family !== family) return false;
      if (zone !== "all" && sp.zone !== zone) return false;
      if (moistureBand === "mist" && sp.humidity < 75) return false;
      if (moistureBand === "saturated" && sp.humidity < 90) return false;
      if (!q) return true;
      return (
        sp.code.toLowerCase().includes(q) ||
        sp.species.toLowerCase().includes(q) ||
        sp.family.toLowerCase().includes(q) ||
        sp.common.zh.toLowerCase().includes(q) ||
        sp.common.en.toLowerCase().includes(q)
      );
    });
  }, [family, zone, moistureBand, query]);

  const active = filtered.find((sp) => sp.id === selectedId) ?? filtered[0] ?? null;
  const hasFilters = family !== "all" || zone !== "all" || moistureBand !== "all" || query !== "";

  const resetAll = () => {
    setFamily("all");
    setZone("all");
    setMoistureBand("all");
    setQuery("");
  };

  const toggleStar = (id: string) => {
    setStarredIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const toggleChecked = (id: string) => {
    setCheckedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const buildFrontmatter = (sp: SpecimenVoucher): EvfYamlLine[] => [
    { tokens: [{ text: "---", tone: "muted" }] },
    {
      tokens: [
        { text: "accession", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${sp.code}"`, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "binomial", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${sp.species}"`, tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "family", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: sp.family, tone: "blue" },
      ],
    },
    {
      tokens: [
        { text: "humidity_rh", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `${sp.humidity}`, tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "canopy_shade", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `${sp.shade}`, tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "drawer", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${sp.drawer}"`, tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "verified", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: String(checkedIds.includes(sp.id)), tone: "purple" },
      ],
    },
    { tokens: [{ text: "---", tone: "muted" }] },
    {
      tokens: [
        { text: "links: ", tone: "muted" },
        { text: sp.wikiLinks.join("  "), tone: "aqua" },
      ],
    },
  ];

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Workbench Top Header */}
        <header className="evf-card flex flex-col gap-4 p-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="evf-display text-xl font-semibold text-[var(--evf-ink)]">
                {isZh ? "苔藓标本柜与 Markdown 知识库" : "Bryophyte Specimen Drawer & Vault"}
              </h1>
              <EvfBadge tone="sage">
                {filtered.length} / {VOUCHERS.length}
              </EvfBadge>
              <EvfBadge tone="aqua">
                {isZh ? `已复核 ${checkedIds.length}` : `${checkedIds.length} Verified`}
              </EvfBadge>
            </div>
            <p className="mt-1 text-xs text-[var(--evf-ink-sub)]">
              {isZh
                ? "三栏植物标本工作台：按科属与湿度筛选馆藏、检索压制台账，并实时检视 Markdown 前置元数据与微气候仪表。"
                : "3-pane herbarium desk combining taxonomy tree filters, searchable pressed ledger, live YAML frontmatter, and humidity telemetry."}
            </p>
          </div>
          <EvfTabs
            value={zone}
            onChange={setZone}
            items={[
              { id: "all", label: isZh ? "全部生境" : "All", count: VOUCHERS.length },
              { id: "peatland", label: isZh ? "泥炭地被" : "Peat", count: 2 },
              { id: "canopy", label: isZh ? "针叶林冠" : "Canopy", count: 2 },
              { id: "riparian", label: isZh ? "溪涧湿地" : "Riparian", count: 2 },
              { id: "cliff", label: isZh ? "砂岩岩缝" : "Cliff", count: 1 },
            ]}
          />
        </header>

        {/* 3-Pane Herbarium Workbench Grid */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT PANE (3 cols): Taxonomy Tree & Moisture Filters */}
          <aside className="evf-card flex min-w-0 flex-col justify-between space-y-5 p-4 lg:col-span-3">
            <div className="space-y-5">
              <div className="space-y-2">
                <div className="flex items-center gap-2 border-b border-[var(--evf-rule-faint)] pb-2">
                  <EvfIcon icon={FolderTree} size="xs" className="text-[var(--evf-sage-text)]" />
                  <h2 className="evf-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--evf-ink-muted)]">
                    {isZh ? "苔藓科属目录树" : "Taxonomy Tree"}
                  </h2>
                </div>
                <ul className="space-y-1">
                  {FAMILIES.map((fam) => {
                    const count =
                      fam.id === "all"
                        ? VOUCHERS.length
                        : VOUCHERS.filter((v) => v.family === fam.id).length;
                    const activeFam = family === fam.id;
                    return (
                      <li key={fam.id}>
                        <button
                          type="button"
                          onClick={() => setFamily(fam.id)}
                          style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                          className={[
                            "evf-transition flex w-full cursor-pointer items-center justify-between gap-2 px-2.5 py-2 text-left text-xs",
                            activeFam
                              ? "bg-[var(--evf-sage-soft)] font-semibold text-[var(--evf-sage-text)] ring-1 ring-[var(--evf-sage)]/45"
                              : "text-[var(--evf-ink-sub)] hover:bg-[var(--evf-bg-elevated)] hover:text-[var(--evf-ink)]",
                          ].join(" ")}
                        >
                          <span className="truncate">{isZh ? fam.zh : fam.en}</span>
                          <span className="evf-mono text-[10.5px] text-[var(--evf-ink-muted)]">
                            {count}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="space-y-2 border-t border-[var(--evf-rule-faint)] pt-4">
                <div className="flex items-center gap-2">
                  <EvfIcon icon={Droplets} size="xs" className="text-[var(--evf-aqua-text)]" />
                  <span className="evf-mono text-[11px] font-semibold uppercase tracking-[0.09em] text-[var(--evf-ink-muted)]">
                    {isZh ? "相对湿度阈值" : "Moisture Threshold"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(
                    [
                      { id: "all", zh: "全部湿度", en: "All RH" },
                      { id: "mist", zh: ">= 75% 雾湿", en: ">= 75% Mist" },
                      { id: "saturated", zh: ">= 90% 饱水", en: ">= 90% Wet" },
                    ] as const
                  ).map((band) => (
                    <button
                      key={band.id}
                      type="button"
                      onClick={() => setMoistureBand(band.id)}
                      style={{ borderRadius: "var(--evf-radius-pill)" }}
                      className={[
                        "evf-transition evf-mono cursor-pointer border px-2.5 py-1 text-[11px]",
                        moistureBand === band.id
                          ? "border-[var(--evf-aqua)] bg-[var(--evf-aqua-soft)] font-semibold text-[var(--evf-aqua-text)]"
                          : "border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] text-[var(--evf-ink-sub)] hover:border-[var(--evf-sage)]",
                      ].join(" ")}
                    >
                      {isZh ? band.zh : band.en}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="evf-panel-deep space-y-2 p-3 text-xs">
              <div className="flex items-center justify-between text-[var(--evf-ink-muted)]">
                <span>{isZh ? "星标收藏标本" : "Bookmarked"}</span>
                <span className="evf-mono font-semibold text-[var(--evf-yellow-text)]">
                  {starredIds.length}
                </span>
              </div>
              <div className="flex items-center justify-between text-[var(--evf-ink-muted)]">
                <span>{isZh ? "待复核干旱样本" : "Dry Watch"}</span>
                <span className="evf-mono font-semibold text-[var(--evf-red-text)]">1</span>
              </div>
              {hasFilters ? (
                <EvfButton size="sm" variant="outline" onClick={resetAll} className="mt-1 w-full">
                  <EvfIcon icon={RotateCcw} size="xs" />
                  {isZh ? "清空所有筛选" : "Reset Filters"}
                </EvfButton>
              ) : null}
            </div>
          </aside>

          {/* CENTER PANE (5 cols): Searchable Pressed-Specimen Ledger */}
          <section className="flex min-w-0 flex-col gap-3.5 lg:col-span-5">
            <div className="flex items-center gap-2">
              <div className="min-w-0 flex-1">
                <EvfInput
                  aria-label={isZh ? "检索标本编号或学名" : "Search specimens"}
                  placeholder={
                    isZh
                      ? "搜索编号、学名或科属（如 BRY-104、Sphagnum）..."
                      : "Search code, species, or family (BRY-104, Sphagnum)..."
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              {query ? (
                <EvfButton size="sm" variant="surface" onClick={() => setQuery("")}>
                  <EvfIcon icon={RotateCcw} size="xs" />
                </EvfButton>
              ) : null}
            </div>

            {filtered.length === 0 ? (
              <div className="evf-card flex flex-1 flex-col items-center justify-center space-y-3 p-10 text-center">
                <EvfIcon icon={Search} size="lg" className="text-[var(--evf-sage-text)]" />
                <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "未找到匹配的苔藓标本" : "No Matching Vouchers"}
                </h2>
                <p className="max-w-xs text-xs text-[var(--evf-ink-muted)]">
                  {isZh
                    ? "当前科属、生境或湿度条件下无馆藏记录，点击下方按钮一键恢复完整台账。"
                    : "No specimens match the active taxonomy or moisture filter. Restore the full ledger below."}
                </p>
                <EvfButton variant="sage" onClick={resetAll}>
                  <EvfIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复全部标本" : "Restore Full Ledger"}
                </EvfButton>
              </div>
            ) : (
              <div className="evf-card flex min-w-0 flex-1 flex-col justify-between overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[430px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--evf-rule)] bg-[var(--evf-bg-elevated)] text-[10.5px] uppercase tracking-[0.08em] text-[var(--evf-ink-muted)]">
                        <th className="evf-mono px-3.5 py-2.5 font-semibold">
                          {isZh ? "编号" : "Code"}
                        </th>
                        <th className="px-3.5 py-2.5 font-semibold">{isZh ? "物种" : "Species"}</th>
                        <th className="evf-mono px-3 py-2.5 font-semibold">
                          {isZh ? "湿度" : "RH"}
                        </th>
                        <th className="px-3 py-2.5 font-semibold">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--evf-rule-faint)]">
                      {filtered.map((sp) => {
                        const isSel = active?.id === sp.id;
                        const isStar = starredIds.includes(sp.id);
                        return (
                          <tr
                            key={sp.id}
                            onClick={() => setSelectedId(sp.id)}
                            className={[
                              "evf-transition cursor-pointer",
                              isSel
                                ? "bg-[var(--evf-aqua-soft)]"
                                : "hover:bg-[var(--evf-bg-elevated)]/65",
                            ].join(" ")}
                          >
                            <td className="evf-mono px-3.5 py-3 font-semibold whitespace-nowrap text-[var(--evf-sage-text)]">
                              <span className="inline-flex items-center gap-1.5">
                                {sp.code}
                                {isStar ? (
                                  <span
                                    className="h-1.5 w-1.5 rounded-full bg-[var(--evf-yellow)]"
                                    aria-hidden="true"
                                  />
                                ) : null}
                              </span>
                            </td>
                            <td className="px-3.5 py-3">
                              <div className="font-medium text-[var(--evf-ink)]">
                                {isZh ? sp.common.zh : sp.common.en}
                              </div>
                              <div className="evf-display text-[11px] italic text-[var(--evf-ink-muted)]">
                                {sp.species}
                              </div>
                            </td>
                            <td className="evf-mono px-3 py-3 font-semibold text-[var(--evf-aqua-text)]">
                              {sp.humidity}%
                            </td>
                            <td className="px-3 py-3">
                              <EvfBadge tone={sp.condition.tone}>
                                {isZh ? sp.condition.zh : sp.condition.en}
                              </EvfBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>

                {active ? (
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] px-3.5 py-2.5 text-[11px] text-[var(--evf-ink-muted)]">
                    <span className="evf-mono">
                      {active.drawer} · {active.altitude}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleStar(active.id)}
                      className="evf-transition inline-flex cursor-pointer items-center gap-1 font-medium text-[var(--evf-yellow-text)] hover:opacity-80"
                    >
                      <EvfIcon icon={Bookmark} size="xs" />
                      {starredIds.includes(active.id)
                        ? isZh
                          ? "已收藏"
                          : "Bookmarked"
                        : isZh
                          ? "收藏标本"
                          : "Bookmark"}
                    </button>
                  </div>
                ) : null}
              </div>
            )}
          </section>

          {/* RIGHT PANE (4 cols): Live Markdown YAML Frontmatter Preview + SVG Humidity Gauge */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            {active ? (
              <>
                <EvfSpecimenFrame
                  plateNo={`${active.code} · ${isZh ? active.familyZh : active.family}`}
                  title={isZh ? active.common.zh : active.common.en}
                  binomial={active.species}
                  badge={isZh ? active.condition.zh : active.condition.en}
                  tone={active.condition.tone}
                  footer={
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5">
                        <EvfIcon
                          icon={Mountain}
                          size="xs"
                          className="text-[var(--evf-sage-text)]"
                        />
                        <span className="evf-mono">{active.altitude}</span>
                      </span>
                      <EvfButton
                        size="sm"
                        variant={checkedIds.includes(active.id) ? "aqua" : "surface"}
                        onClick={() => toggleChecked(active.id)}
                      >
                        <EvfIcon icon={checkedIds.includes(active.id) ? Check : Leaf} size="xs" />
                        {checkedIds.includes(active.id)
                          ? isZh
                            ? "湿度已复核"
                            : "Verified"
                          : isZh
                            ? "标记已复核"
                            : "Mark Verified"}
                      </EvfButton>
                    </div>
                  }
                >
                  <div className="space-y-3.5">
                    <EvfTabs
                      value={inspectorTab}
                      onChange={setInspectorTab}
                      items={[
                        { id: "markdown", label: isZh ? "YAML 元数据" : "Frontmatter" },
                        { id: "notes", label: isZh ? "形态与田野注" : "Field Notes" },
                      ]}
                    />

                    {inspectorTab === "markdown" ? (
                      <EvfYamlWindow
                        filename={`${active.code.toLowerCase()}.md`}
                        tag="VAULT"
                        lines={buildFrontmatter(active)}
                      />
                    ) : (
                      <div className="evf-panel-deep space-y-3 p-3.5">
                        <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                          {isZh ? active.note.zh : active.note.en}
                        </p>
                        <div className="flex flex-wrap gap-1.5 border-t border-[var(--evf-rule-faint)] pt-2.5">
                          {active.wikiLinks.map((link) => (
                            <span
                              key={link}
                              className="evf-mono rounded-[4px] bg-[var(--evf-aqua-soft)] px-2 py-0.5 text-[11px] text-[var(--evf-aqua-text)]"
                            >
                              {link}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center justify-between text-[11px] text-[var(--evf-ink-muted)]">
                          <span className="flex items-center gap-1">
                            <EvfIcon
                              icon={Trees}
                              size="xs"
                              className="text-[var(--evf-sage-text)]"
                            />
                            {active.drawer}
                          </span>
                          <span className="evf-mono">{active.collected}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </EvfSpecimenFrame>

                <EvfHumidityGauge
                  humidity={active.humidity}
                  shade={active.shade}
                  locale={locale}
                  label={isZh ? "采集点微气候实测" : "Micro-Habitat Telemetry"}
                />
              </>
            ) : null}
          </aside>
        </div>
      </div>
    </div>
  );
}
