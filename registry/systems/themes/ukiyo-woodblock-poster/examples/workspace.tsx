import { RotateCcw, Stamp } from "lucide-react";
import * as React from "react";
import {
  UkyBadge,
  UkyButton,
  UkyCartoucheSeal,
  UkyIcon,
  UkyInput,
  UkyKentoBar,
  UkySheetFrame,
  UkyWoodblockPrint,
  type UkyPrintId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface WoodblockRecord {
  id: string;
  code: string;
  pigmentFamily: "prussian" | "vermilion" | "pine" | "ochre";
  impression: "first" | "deluxe" | "archive";
  print: UkyPrintId;
  seal: string;
  title: { zh: string; en: string };
  series: { zh: string; en: string };
  blocks: string;
  paper: string;
  year: string;
}

const EDITIONS: WoodblockRecord[] = [
  {
    id: "u1",
    code: "ANH-1856-01",
    pigmentFamily: "prussian",
    impression: "first",
    print: "sumida-bridge-rain",
    seal: "隅田夕立",
    title: { zh: "隅田川骤雨木桥", en: "Evening Shower at Sumida Bridge" },
    series: { zh: "名所江户百景", en: "100 Views of Edo" },
    blocks: "12-BLOCK",
    paper: "Kozo 95 GSM",
    year: "1856",
  },
  {
    id: "u2",
    code: "ANH-1856-06",
    pigmentFamily: "vermilion",
    impression: "deluxe",
    print: "red-maple-pagoda",
    seal: "红叶古塔",
    title: { zh: "红叶五重朱塔", en: "Crimson Maple & Pagoda" },
    series: { zh: "江户秋景四题", en: "Autumn Views of Edo" },
    blocks: "14-BLOCK",
    paper: "Mulberry 110 GSM",
    year: "1856",
  },
  {
    id: "u3",
    code: "ANH-1856-11",
    pigmentFamily: "vermilion",
    impression: "first",
    print: "carp-waterfall-banner",
    seal: "跃鲤登龙",
    title: { zh: "飞瀑逆流柿红鲤", en: "Ascending Persimmon Carp" },
    series: { zh: "武绘竖幅大判", en: "Dramatic Vertical Oban" },
    blocks: "10-BLOCK",
    paper: "Kozo 95 GSM",
    year: "1857",
  },
  {
    id: "u4",
    code: "ANH-1857-14",
    pigmentFamily: "pine",
    impression: "archive",
    print: "moon-pine-harbor",
    seal: "松月渔舟",
    title: { zh: "月夜松帆归港", en: "Moonlit Pine Harbor Sail" },
    series: { zh: "东海道夜泊集", en: "Tokaido Moonlit Ports" },
    blocks: "11-BLOCK",
    paper: "Hosho 105 GSM",
    year: "1857",
  },
  {
    id: "u5",
    code: "ANH-1858-19",
    pigmentFamily: "ochre",
    impression: "deluxe",
    print: "lantern-street-kabuki",
    seal: "浅草夜灯",
    title: { zh: "浅草芝居灯笼街", en: "Asakusa Kabuki Lantern Row" },
    series: { zh: "江户剧场锦绘", en: "Edo Theatre Broadsheets" },
    blocks: "15-BLOCK",
    paper: "Mulberry 110 GSM",
    year: "1858",
  },
  {
    id: "u6",
    code: "ANH-1858-24",
    pigmentFamily: "prussian",
    impression: "first",
    print: "crane-cloud-triptych",
    seal: "瑞鹤朝云",
    title: { zh: "瑞鹤朝云大判三联", en: "Cranes & Dawn Clouds Triptych" },
    series: { zh: "新春贺正锦绘", en: "New Year Polychrome Suite" },
    blocks: "13-BLOCK",
    paper: "Hosho 120 GSM",
    year: "1858",
  },
];

export default function UkiyoWoodblockPosterWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [pigmentFilter, setPigmentFilter] = React.useState<
    "all" | WoodblockRecord["pigmentFamily"]
  >("all");
  const [stateFilter, setStateFilter] = React.useState<"all" | WoodblockRecord["impression"]>(
    "all"
  );
  const [selectedId, setSelectedId] = React.useState(EDITIONS[0].id);

  const filtered = EDITIONS.filter((rec) => {
    if (pigmentFilter !== "all" && rec.pigmentFamily !== pigmentFilter) return false;
    if (stateFilter !== "all" && rec.impression !== stateFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.code} ${rec.seal} ${rec.title.zh} ${rec.title.en} ${rec.series.zh} ${rec.series.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? EDITIONS[0];

  const resetFilters = () => {
    setQuery("");
    setPigmentFilter("all");
    setStateFilter("all");
  };

  const stateBadge = (s: WoodblockRecord["impression"]) => {
    if (s === "first") return { tone: "pine" as const, zh: "初刷原版", en: "1ST STATE" };
    if (s === "deluxe") return { tone: "ochre" as const, zh: "特制锦刷", en: "DELUXE" };
    return { tone: "prussian" as const, zh: "馆藏孤本", en: "ARCHIVE" };
  };

  return (
    <div className="uky-root uky-bokashi-dawn min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Filter Panel */}
        <UkySheetFrame
          code="ANH-1856 HANMOTO REGISTRY"
          blocks={`${filtered.length} / ${EDITIONS.length} OBAN EDITIONS`}
          title={isZh ? "江户锦绘雕版与版次名录" : "Edo Woodblock Edition & Block Registry"}
          band="band"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <UkyInput
                label={isZh ? "检索版次号、题签或系列" : "Search Edition Code, Seal, or Series"}
                placeholder={
                  isZh
                    ? "例如 ANH-1856-01 / 隅田川 / 红叶..."
                    : "e.g. ANH-1856-01, Sumida, Maple..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 md:col-span-7">
              <div className="uky-mono mb-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--uky-ink)] uppercase">
                {isZh ? "按主色木版筛选" : "Filter by Dominant Pigment Block"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", zh: "全部色版", en: "All Pigments" },
                    { id: "prussian", zh: "柏林普鲁士蓝", en: "Prussian Blue" },
                    { id: "vermilion", zh: "柿朱红", en: "Persimmon" },
                    { id: "pine", zh: "松叶绿青", en: "Pine" },
                    { id: "ochre", zh: "黄檗赭金", en: "Ochre" },
                  ] as const
                ).map((opt) => (
                  <UkyButton
                    key={opt.id}
                    variant={pigmentFilter === opt.id ? "prussian" : "washi"}
                    size="sm"
                    onClick={() => setPigmentFilter(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </UkyButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--uky-border-strong)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="uky-mono text-[10px] font-bold tracking-[0.1em] text-[var(--uky-ink-muted)] uppercase">
                {isZh ? "刷印批次：" : "IMPRESSION:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部", en: "ALL" },
                  { id: "first", zh: "初刷", en: "1ST STATE" },
                  { id: "deluxe", zh: "特制锦刷", en: "DELUXE" },
                  { id: "archive", zh: "馆藏", en: "ARCHIVE" },
                ] as const
              ).map((st) => (
                <UkyButton
                  key={st.id}
                  variant={stateFilter === st.id ? "vermilion" : "ghost"}
                  size="sm"
                  onClick={() => setStateFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </UkyButton>
              ))}
            </div>
            <UkyButton variant="washi" size="sm" onClick={resetFilters}>
              <UkyIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </UkyButton>
          </div>
        </UkySheetFrame>

        {/* Ledger Table & Vertical Cartouche Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <UkySheetFrame
            code="WOODBLOCK BLOCK LEDGER"
            blocks="OVERFLOW-X-AUTO SAFE"
            title={isZh ? "雕版块数与楮纸版次台账" : "Carved Block & Washi Paper Ledger"}
            band="surface"
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--uky-bg-recess)",
                  borderColor: "var(--uky-border-strong)",
                }}
                className="uky-washi-grain border-2 p-8 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--uky-bg-elevated)",
                    borderColor: "var(--uky-border-strong)",
                  }}
                  className="mx-auto max-w-sm border-2 p-5"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center border-2 border-[var(--uky-border-strong)] bg-[var(--uky-vermilion)] text-[var(--uky-on-vermilion)]">
                    <UkyIcon icon={Stamp} size="md" />
                  </div>
                  <div className="uky-display mt-3 text-base font-extrabold text-[var(--uky-ink)]">
                    {isZh ? "未检出匹配的江户锦绘版次" : "No Matching Woodblock Editions"}
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--uky-ink-muted)]">
                    {isZh
                      ? "当前主色木版与关键词无交集，点击下方一键恢复浅草版元堂全部 6 幅版画。"
                      : "Your current pigment and query filters matched zero sheets. Restore all 6 Asakusa editions below."}
                  </p>
                  <div className="mt-4">
                    <UkyButton variant="prussian" size="sm" onClick={resetFilters}>
                      <UkyIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部 6 幅版画" : "Restore All 6 Editions"}</span>
                    </UkyButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto border-2 border-[var(--uky-border-strong)]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--uky-bg-surface)",
                        borderColor: "var(--uky-border-strong)",
                      }}
                      className="uky-mono border-b-2 text-[10px] font-bold tracking-[0.1em] text-[var(--uky-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "版号" : "Code"}</th>
                      <th className="px-3 py-2.5">{isZh ? "锦绘题名与系列" : "Print & Series"}</th>
                      <th className="px-3 py-2.5">{isZh ? "雕版" : "Blocks"}</th>
                      <th className="px-3 py-2.5">{isZh ? "和纸" : "Washi"}</th>
                      <th className="px-3 py-2.5">{isZh ? "刷次" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => {
                      const isSel = rec.id === active.id;
                      const badge = stateBadge(rec.impression);
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: isSel
                              ? "var(--uky-bg-band)"
                              : "var(--uky-bg-elevated)",
                            borderColor: "var(--uky-border)",
                          }}
                          className="uky-transition cursor-pointer border-b"
                        >
                          <td className="uky-mono px-3 py-3 text-xs font-bold text-[var(--uky-prussian-text)]">
                            {rec.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-xs font-bold text-[var(--uky-ink)]">
                              {isZh ? rec.title.zh : rec.title.en}
                            </div>
                            <div className="text-[11px] text-[var(--uky-ink-muted)]">
                              {isZh ? rec.series.zh : rec.series.en} · {rec.year}
                            </div>
                          </td>
                          <td className="uky-mono px-3 py-3 text-xs font-bold text-[var(--uky-vermilion-text)]">
                            {rec.blocks}
                          </td>
                          <td className="uky-mono px-3 py-3 text-xs font-semibold text-[var(--uky-ink)]">
                            {rec.paper}
                          </td>
                          <td className="px-3 py-3">
                            <UkyBadge tone={badge.tone}>{isZh ? badge.zh : badge.en}</UkyBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </UkySheetFrame>

          {/* Right Woodblock Print Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <UkySheetFrame
              code={active.code}
              blocks={`${active.blocks} · ${active.year}`}
              title={isZh ? "锦绘版画与朱印检视器" : "Woodblock & Cartouche Inspector"}
              band="prussian"
            >
              <UkyWoodblockPrint
                print={active.print}
                cartoucheTitle={active.seal}
                className="h-56 w-full"
              />
              <div
                style={{
                  backgroundColor: "var(--uky-bg-surface)",
                  borderColor: "var(--uky-border-strong)",
                }}
                className="mt-4 flex items-center justify-between gap-3 border-2 p-3.5"
              >
                <div className="min-w-0">
                  <div className="uky-display text-base font-extrabold text-[var(--uky-ink)]">
                    {isZh ? active.title.zh : active.title.en}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--uky-ink-secondary)]">
                    {isZh ? active.series.zh : active.series.en}
                  </div>
                  <div className="uky-mono mt-1 text-[10.5px] font-bold text-[var(--uky-ink-muted)]">
                    {active.paper} · {active.blocks}
                  </div>
                </div>
                <UkyCartoucheSeal title={active.seal} />
              </div>
              <div className="mt-4">
                <UkyKentoBar blockSpec={active.blocks} editionCode={active.code} />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <UkyButton
                  variant="vermilion"
                  size="sm"
                  onClick={() => {
                    const idx = EDITIONS.findIndex((e) => e.id === active.id);
                    const next = EDITIONS[(idx + 1) % EDITIONS.length];
                    setSelectedId(next.id);
                  }}
                >
                  <UkyIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "检视下一幅锦绘" : "Inspect Next Print"}</span>
                </UkyButton>
              </div>
            </UkySheetFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
