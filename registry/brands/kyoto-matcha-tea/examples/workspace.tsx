import { Leaf, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  MtcAlcoveCard,
  MtcBadge,
  MtcButton,
  MtcIcon,
  MtcInput,
  MtcTabs,
  MtcTeaSwitcher,
  mtcTeaClass,
  type MtcBadgeTone,
  type MtcLocale,
  type MtcTeaTone,
} from "../primitives";

type TeaGradeFilter = "all" | "koicha" | "usucha" | "hojicha";

interface TeaHarvestEntry {
  id: string;
  code: string;
  title: { zh: string; en: string };
  garden: string;
  grade: "koicha" | "usucha" | "hojicha";
  shadeDays: string;
  waterTemp: string;
  scrollPhrase: { zh: string; en: string };
  scrollTone: MtcTeaTone;
  badgeTone: MtcBadgeTone;
  vessel: string;
  notes: { zh: string; en: string };
}

const HARVEST_ARCHIVE: TeaHarvestEntry[] = [
  {
    id: "tea-1",
    code: "MTC-0801",
    title: { zh: "宇治五月绿 · 极上浓茶", en: "Uji Samidori · Reserve Koicha" },
    garden: "Shirakawa, Uji",
    grade: "koicha",
    shadeDays: "28d Reed",
    waterTemp: "76°C",
    scrollPhrase: { zh: "和敬清寂 · 濃茶", en: "KOICHA · RESERVE" },
    scrollTone: "matcha",
    badgeTone: "matcha",
    vessel: "Black Raku #4",
    notes: {
      zh: "本覆苇帘遮荫二十八日，石臼慢磨呈深翡膏韵，回甘绵长带微烤海苔与栗子幽香。",
      en: "Reed-shaded 28 days and granite-milled for thick emerald luster with sweet nori and chestnut finish.",
    },
  },
  {
    id: "tea-2",
    code: "MTC-0805",
    title: { zh: "朝日单株 · 石臼头采", en: "Asahi Single-Estate First Flush" },
    garden: "Uji Riverbank",
    grade: "koicha",
    shadeDays: "30d Straw",
    waterTemp: "75°C",
    scrollPhrase: { zh: "朝日初摘 · 宇治", en: "ASAHI · ESTATE" },
    scrollTone: "matcha",
    badgeTone: "celadon",
    vessel: "Kuro-Raku Tall",
    notes: {
      zh: "宇治川雾岚滋养的稀缺朝日老茶树，鲜味氨基酸丰盈，仅需 75°C 软水轻调即可散香。",
      en: "Rare river-mist Asahi cultivar brimming with sweet L-theanine umami best unlocked in soft 75°C water.",
    },
  },
  {
    id: "tea-3",
    code: "MTC-0809",
    title: { zh: "奥绿春翠 · 日常薄茶", en: "Okumidori · Daily Usucha" },
    garden: "Wazuka Hillside",
    grade: "usucha",
    shadeDays: "21d Mesh",
    waterTemp: "79°C",
    scrollPhrase: { zh: "春翠薄茶 · 百本", en: "USUCHA · SPRING" },
    scrollTone: "matcha",
    badgeTone: "matcha",
    vessel: "Aka-Raku Bowl",
    notes: {
      zh: "泡沫细腻明净，青草与嫩豆清香平衡，搭配京都和三盆干果最显清雅。",
      en: "Whips into fine jade cream with balanced botanical freshness alongside dry wasanbon confections.",
    },
  },
  {
    id: "tea-4",
    code: "MTC-0814",
    title: { zh: "雁音一番茎 · 备长炭焙", en: "Karigane Binchotan Hojicha" },
    garden: "Ujitawara",
    grade: "hojicha",
    shadeDays: "Light Roast",
    waterTemp: "84°C",
    scrollPhrase: { zh: "備長炭焙 · 焙茶", en: "ROASTED · STEM" },
    scrollTone: "hojicha",
    badgeTone: "hojicha",
    vessel: "Shigaraki Pot",
    notes: {
      zh: "以玉露与碾茶初摘嫩茎低温炭焙，焦糖与桧木香气清冽而不燥。",
      en: "First-harvest tencha stems lightly charcoal-roasted into clean toasted-cedar and caramel aromatics.",
    },
  },
  {
    id: "tea-5",
    code: "MTC-0819",
    title: { zh: "ごこう古香 · 晚春薄茶", en: "Gokou Heritage · Late Spring" },
    garden: "Ogura, Uji",
    grade: "usucha",
    shadeDays: "24d Reed",
    waterTemp: "78°C",
    scrollPhrase: { zh: "古香遺韻 · 薄茶", en: "GOKOU · HERITAGE" },
    scrollTone: "hojicha",
    badgeTone: "muted",
    vessel: "Hagi Chawan",
    notes: {
      zh: "京都传统古香品系，自带温润兰花乳韵，在萩烧茶碗中尤为舒展。",
      en: "Heritage Kyoto Gokou lineage prized for creamy orchid aromatics inside porous Hagi stoneware.",
    },
  },
];

export default function KyotoMatchaTeaWorkspace({ locale = "zh" }: { locale?: MtcLocale }) {
  const isZh = locale === "zh";
  const [teaTone, setTeaTone] = React.useState<MtcTeaTone>("matcha");
  const [grade, setGrade] = React.useState<TeaGradeFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("tea-1");

  const filtered = HARVEST_ARCHIVE.filter((item) => {
    const matchGrade = grade === "all" || item.grade === grade;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.code.toLowerCase().includes(q) ||
      item.garden.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchGrade && matchQuery;
  });

  const activeTea = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? HARVEST_ARCHIVE[0];

  const resetFilters = () => {
    setGrade("all");
    setQuery("");
  };

  return (
    <div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        <MtcAlcoveCard active tatamiEdge>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="mtc-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--mtc-tea-text)] uppercase">
                CHASHITSU UJISUI · STONE-MILL HARVEST &amp; RAKU ARCHIVE
              </div>
              <h1 className="mtc-display text-[22px] font-bold text-[var(--mtc-ink)] sm:text-[26px]">
                {isZh ? "宇治石臼碾茶与乐烧器物档" : "Uji Stone-Mill & Raku Kiln Archive"}
              </h1>
            </div>
            <MtcTeaSwitcher tone={teaTone} onChange={setTeaTone} locale={locale} />
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <MtcInput
                id="mtc-archive-search"
                label={isZh ? "检索茶铭号 / 茶园 / 品种" : "Search lot code, garden, or cultivar"}
                placeholder={
                  isZh ? "如 MTC-0801、Samidori、宇治..." : "e.g. MTC-0801, Samidori, Wazuka..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <MtcTabs
                ariaLabel={isZh ? "按茶品级筛选" : "Filter harvests by tea grade"}
                value={grade}
                onChange={setGrade}
                items={[
                  {
                    value: "all",
                    label: isZh ? "全部茶铭" : "All Lots",
                    count: HARVEST_ARCHIVE.length,
                  },
                  {
                    value: "koicha",
                    label: isZh ? "浓茶" : "Koicha",
                    count: HARVEST_ARCHIVE.filter((c) => c.grade === "koicha").length,
                  },
                  {
                    value: "usucha",
                    label: isZh ? "薄茶" : "Usucha",
                    count: HARVEST_ARCHIVE.filter((c) => c.grade === "usucha").length,
                  },
                  {
                    value: "hojicha",
                    label: isZh ? "焙茶" : "Hojicha",
                    count: HARVEST_ARCHIVE.filter((c) => c.grade === "hojicha").length,
                  },
                ]}
              />
            </div>
          </div>
        </MtcAlcoveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Harvest Matrix Table */}
          <div className="min-w-0 lg:col-span-8">
            <MtcAlcoveCard>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MtcIcon icon={Search} size="sm" className="text-[var(--mtc-tea-text)]" />
                  <h2 className="mtc-display text-[16px] font-bold text-[var(--mtc-ink)]">
                    {isZh
                      ? `在库石臼批次（${filtered.length}）`
                      : `Archived Mill Lots (${filtered.length})`}
                  </h2>
                </div>
                {(query || grade !== "all") && (
                  <MtcButton variant="outline" size="sm" onClick={resetFilters}>
                    <MtcIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置检索" : "Reset"}</span>
                  </MtcButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="mtc-hearth flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <MtcIcon icon={Leaf} size="lg" className="text-[var(--mtc-tea-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--mtc-ink)]">
                    {isZh ? "茶仓当前未找到匹配单株批次" : "No Uji harvest lots matched"}
                  </div>
                  <p className="max-w-[38ch] text-[12.5px] text-[var(--mtc-ink-muted)]">
                    {isZh
                      ? "清空关键词或切回全部茶铭，即可重新检阅完整石臼与黑乐茶碗典藏。"
                      : "Clear the query or switch to All Lots to browse every stone-milled cultivar."}
                  </p>
                  <MtcButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复完整茶铭库" : "Restore Full Archive"}
                  </MtcButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-[var(--mtc-border)] text-[11px] font-semibold tracking-[0.08em] text-[var(--mtc-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "茶铭号" : "Lot"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "茶名与产区" : "Cultivar & Garden"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "遮荫工艺" : "Shade"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "汤温" : "Temp"}</th>
                        <th className="py-2.5 text-right">{isZh ? "配器" : "Vessel"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const isSelected = item.id === activeTea.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            className={`mtc-transition cursor-pointer border-b border-[var(--mtc-border-faint)] ${
                              isSelected
                                ? "bg-[var(--mtc-bg-active)]"
                                : "bg-transparent hover:bg-[var(--mtc-bg-surface)]"
                            }`}
                          >
                            <td className="mtc-mono py-3 pr-3 font-semibold text-[var(--mtc-tea-text)]">
                              {item.code}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="mtc-display font-bold text-[var(--mtc-ink)]">
                                {isZh ? item.title.zh : item.title.en}
                              </div>
                              <div className="text-[11.5px] text-[var(--mtc-ink-muted)]">
                                {item.garden}
                              </div>
                            </td>
                            <td className="mtc-mono py-3 pr-3 text-[12px] text-[var(--mtc-ink-sub)]">
                              {item.shadeDays}
                            </td>
                            <td className="mtc-mono py-3 pr-3 font-semibold text-[var(--mtc-hojicha-text)]">
                              {item.waterTemp}
                            </td>
                            <td className="py-3 text-right">
                              <MtcBadge tone={item.badgeTone}>{item.vessel}</MtcBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </MtcAlcoveCard>
          </div>

          {/* Right: Tokonoma Hanging-Scroll Specimen Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <MtcAlcoveCard
              active
              tatamiEdge
              scrollPhrase={isZh ? activeTea.scrollPhrase.zh : activeTea.scrollPhrase.en}
              scrollCode={activeTea.code}
              scrollTone={activeTea.scrollTone}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <MtcBadge tone={activeTea.badgeTone}>{activeTea.grade.toUpperCase()}</MtcBadge>
                  <span className="mtc-mono text-[11px] text-[var(--mtc-ink-muted)]">
                    {activeTea.waterTemp}
                  </span>
                </div>

                <div>
                  <h2 className="mtc-display text-[18px] leading-snug font-bold text-[var(--mtc-ink)]">
                    {isZh ? activeTea.title.zh : activeTea.title.en}
                  </h2>
                  <div className="mtc-mono mt-1 text-[12px] font-semibold text-[var(--mtc-tea-text)]">
                    {activeTea.garden}
                  </div>
                </div>

                <div className="mtc-hearth space-y-2 p-3.5">
                  <div className="mtc-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--mtc-ink-muted)] uppercase">
                    {isZh ? "床之间评茶手记" : "TOKONOMA TASTING NOTE"}
                  </div>
                  <p className="text-[13px] leading-relaxed text-[var(--mtc-ink-sub)]">
                    {isZh ? activeTea.notes.zh : activeTea.notes.en}
                  </p>
                </div>

                <div className="mtc-tray grid grid-cols-2 gap-2 p-3 text-[11.5px]">
                  <div>
                    <div className="mtc-mono text-[10px] text-[var(--mtc-ink-muted)] uppercase">
                      {isZh ? "遮荫与焙度" : "CRAFT"}
                    </div>
                    <div className="mtc-mono mt-0.5 font-semibold text-[var(--mtc-ink)]">
                      {activeTea.shadeDays}
                    </div>
                  </div>
                  <div>
                    <div className="mtc-mono text-[10px] text-[var(--mtc-ink-muted)] uppercase">
                      {isZh ? "搭配茶碗" : "VESSEL"}
                    </div>
                    <div className="mtc-mono mt-0.5 font-semibold text-[var(--mtc-celadon-text)]">
                      {activeTea.vessel}
                    </div>
                  </div>
                </div>
              </div>
            </MtcAlcoveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
