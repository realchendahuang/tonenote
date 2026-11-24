import { Compass, Layers, RotateCcw, Search, Sparkles } from "lucide-react";
import * as React from "react";
import {
  StgBadge,
  StgButton,
  StgIcon,
  StgInput,
  StgJewelFilterBar,
  StgLeadedPane,
  StgRosetteDivider,
  stgJewelClass,
  type StgJewelId,
  type StgLocale,
} from "../primitives";

type JewelFilter = "all" | StgJewelId;

interface GlassPaneRecord {
  id: string;
  code: string;
  title: { zh: string; en: string };
  bay: { zh: string; en: string };
  jewel: StgJewelId;
  oxide: string;
  cameProfile: string;
  transmittancePct: number;
  status: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const PANE_RECORDS: GlassPaneRecord[] = [
  {
    id: "pane-1",
    code: "VRR-1215-01",
    title: { zh: "沙特尔北玫瑰钴蓝圆盘", en: "Chartres North Cobalt Medallion" },
    bay: { zh: "北耳堂高窗 A-04", en: "North Transept A-04" },
    jewel: "sapphire",
    oxide: "CoO 0.42%",
    cameProfile: "6.0 mm H-Came",
    transmittancePct: 68,
    status: { zh: "重焊铅框", en: "Re-Leaded" },
    notes: {
      zh: "原始钾钙钴蓝玻璃保存完整，已更换疲劳锡铅焊点并注入亚麻籽油腻子防渗水。",
      en: "Original potash cobalt medallion stabilized with fresh 60/40 tin-lead solder joints and linseed putty.",
    },
  },
  {
    id: "pane-2",
    code: "VRR-1895-04",
    title: { zh: "蒂芙尼孔雀翎羽祖母绿格", en: "Favrile Peacock Emerald Plume" },
    bay: { zh: "植物温室西拱 C-12", en: "West Conservatory C-12" },
    jewel: "emerald",
    oxide: "FeO + CuO 1.1%",
    cameProfile: "4.5 mm Copper Foil",
    transmittancePct: 62,
    status: { zh: "釉面清洗", en: "Conserved" },
    notes: {
      zh: "手工折叠乳浊翡翠玻璃片呈现自然波纹，铜箔包边经微晶蜡封护后恢复细腻光泽。",
      en: "Hand-draped opalescent favrile emerald sheet cleaned with deionized mist and microcrystalline wax.",
    },
  },
  {
    id: "pane-3",
    code: "VRR-1898-11",
    title: { zh: "银染蜂蜜琥珀蔓藤长窗", en: "Silver-Stain Honey Amber Vine" },
    bay: { zh: "南翼礼拜廊 B-09", en: "South Cloister B-09" },
    jewel: "amber",
    oxide: "AgNO₃ 0.28%",
    cameProfile: "5.0 mm Flat Came",
    transmittancePct: 79,
    status: { zh: "窑炉复烧", en: "Kiln Fired" },
    notes: {
      zh: "540 °C 低温二次银染令玻璃表层呈现通透蜜金层次，与周边暗铅框形成极高对比度。",
      en: "Second kiln firing at 540 °C infuses translucent silver-stain honey gold framed against dark came.",
    },
  },
  {
    id: "pane-4",
    code: "VRR-1248-07",
    title: { zh: "圣礼拜堂套色金红尖拱", en: "Sainte-Chapelle Gold-Ruby Arch" },
    bay: { zh: "唱诗班东尖窗 E-02", en: "East Choir Lancet E-02" },
    jewel: "ruby",
    oxide: "AuCl₃ + Cu₂O",
    cameProfile: "6.5 mm Heart Came",
    transmittancePct: 54,
    status: { zh: "裂纹加固", en: "Edge Bonded" },
    notes: {
      zh: "套色红宝石薄层局部酸蚀露白以描绘纹章边界，裂纹采用无黄变保守环氧粘接。",
      en: "Flashed ruby layer selectively etched to reveal bright traceries; hairline fracture edge-bonded cleanly.",
    },
  },
  {
    id: "pane-5",
    code: "VRR-1904-19",
    title: { zh: "回廊四叶草翡翠天窗", en: "Cloister Emerald Quatrefoil" },
    bay: { zh: "东回廊穹顶 D-06", en: "East Cloister D-06" },
    jewel: "emerald",
    oxide: "Cr₂O₃ + FeO",
    cameProfile: "5.5 mm H-Came",
    transmittancePct: 65,
    status: { zh: "入库验收", en: "Verified" },
    notes: {
      zh: "几何四叶草铅条骨架经三维测绘校直，确保四片祖母绿光格在强日光下均匀透色。",
      en: "Quatrefoil lead matrix realigned via laser survey so all four emerald lobes transmit balanced daylight.",
    },
  },
  {
    id: "pane-6",
    code: "VRR-1912-23",
    title: { zh: "高窗晨曦钴蓝星芒格", en: "Clerestory Dawn Sapphire Star" },
    bay: { zh: "西门玫瑰外环 W-14", en: "West Rose Outer W-14" },
    jewel: "sapphire",
    oxide: "CoO + MnO₂",
    cameProfile: "6.0 mm H-Came",
    transmittancePct: 71,
    status: { zh: "待装回廊", en: "Ready Mount" },
    notes: {
      zh: "外环十二星芒蓝宝石片已完成防水铅槽密封，等待吊装回归西侧主玫瑰花窗。",
      en: "Outer twelve-star sapphire segments freshly puttied and staged for west rose-window reinstallation.",
    },
  },
];

const JEWEL_FILL_MAP: Record<StgJewelId, { bg: string; fg: string; text: string }> = {
  sapphire: {
    bg: "var(--stg-sapphire-fill)",
    fg: "var(--stg-on-sapphire)",
    text: "var(--stg-sapphire-text)",
  },
  emerald: {
    bg: "var(--stg-emerald-fill)",
    fg: "var(--stg-on-emerald)",
    text: "var(--stg-emerald-text)",
  },
  amber: {
    bg: "var(--stg-amber-fill)",
    fg: "var(--stg-on-amber)",
    text: "var(--stg-amber-text)",
  },
  ruby: {
    bg: "var(--stg-ruby-fill)",
    fg: "var(--stg-on-ruby)",
    text: "var(--stg-ruby-text)",
  },
};

export default function StainedGlassTiffanyWorkspace({ locale = "zh" }: { locale?: StgLocale }) {
  const isZh = locale === "zh";
  const [spotlight, setSpotlight] = React.useState<StgJewelId>("sapphire");
  const [filter, setFilter] = React.useState<JewelFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("pane-1");

  const filtered = PANE_RECORDS.filter((rec) => {
    const matchesJewel = filter === "all" || rec.jewel === filter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      rec.code.toLowerCase().includes(q) ||
      rec.oxide.toLowerCase().includes(q) ||
      rec.title.zh.toLowerCase().includes(q) ||
      rec.title.en.toLowerCase().includes(q) ||
      rec.bay.zh.toLowerCase().includes(q) ||
      rec.bay.en.toLowerCase().includes(q);
    return matchesJewel && matchesQuery;
  });

  const activePane = filtered.find((p) => p.id === selectedId) ?? filtered[0] ?? PANE_RECORDS[0];
  const activeColors = JEWEL_FILL_MAP[activePane.jewel];

  const counts: Record<JewelFilter, number> = {
    all: PANE_RECORDS.length,
    sapphire: PANE_RECORDS.filter((p) => p.jewel === "sapphire").length,
    emerald: PANE_RECORDS.filter((p) => p.jewel === "emerald").length,
    amber: PANE_RECORDS.filter((p) => p.jewel === "amber").length,
    ruby: PANE_RECORDS.filter((p) => p.jewel === "ruby").length,
  };

  const resetFilters = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div className={`stg-root ${stgJewelClass(spotlight)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-9">
        {/* Header & Search Filter Bar */}
        <StgLeadedPane active>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0 space-y-1">
              <div className="stg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--stg-jewel-text)] uppercase">
                ATELIER VERRIÈRE · LEADED PANE CONSERVATION LEDGER
              </div>
              <h1 className="stg-display text-[22px] font-bold text-[var(--stg-ink)] sm:text-[27px]">
                {isZh ? "彩绘玻璃光格修复台账" : "Leaded Pane Restoration Ledger"}
              </h1>
            </div>
            <StgBadge tone={spotlight} filled>
              {isZh
                ? `当前画廊聚光：${spotlight.toUpperCase()}`
                : `SPOTLIGHT · ${spotlight.toUpperCase()}`}
            </StgBadge>
          </div>

          <div className="mt-4 grid grid-cols-1 gap-3 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-5">
              <StgInput
                id="stg-ledger-search"
                label={
                  isZh
                    ? "检索档案号 / 光格名称 / 金属氧化物"
                    : "Search archive code, pane, or oxide"
                }
                placeholder={
                  isZh ? "如 VRR-1895、钴蓝、AgNO₃..." : "e.g. VRR-1895, Cobalt, AgNO3..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <StgJewelFilterBar
                value={filter}
                onChange={(next) => {
                  setFilter(next);
                  if (next !== "all") setSpotlight(next);
                }}
                includeAll
                counts={counts}
                locale={locale}
              />
            </div>
          </div>
        </StgLeadedPane>

        <StgRosetteDivider
          label={isZh ? "铅条嵌骨与光学透射明细" : "CAME & TRANSMITTANCE LEDGER"}
        />

        {/* Table + Optical Cross-Section Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <StgLeadedPane>
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <StgIcon icon={Search} size="sm" className="text-[var(--stg-jewel-text)]" />
                  <h2 className="stg-display text-[16px] font-bold text-[var(--stg-ink)]">
                    {isZh
                      ? `在库彩绘光格（${filtered.length}）`
                      : `Cataloged Glass Panes (${filtered.length})`}
                  </h2>
                </div>
                {(query || filter !== "all") && (
                  <StgButton variant="outline" size="sm" onClick={resetFilters}>
                    <StgIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置筛选" : "Reset"}</span>
                  </StgButton>
                )}
              </div>

              {filtered.length === 0 ? (
                <div className="stg-well flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <StgIcon icon={Compass} size="lg" className="text-[var(--stg-jewel-text)]" />
                  <div className="text-[14px] font-semibold text-[var(--stg-ink)]">
                    {isZh
                      ? "当前宝石色系或检索词下无匹配光格"
                      : "No stained-glass panes match this filter"}
                  </div>
                  <p className="max-w-[40ch] text-[12.5px] text-[var(--stg-ink-muted)]">
                    {isZh
                      ? "请清除检索词或切回全部光格以查看完整修复台账。"
                      : "Clear the query or restore all jewel categories to inspect the conservation ledger."}
                  </p>
                  <StgButton variant="primary" size="sm" onClick={resetFilters}>
                    {isZh ? "恢复全部光格" : "Restore Full Ledger"}
                  </StgButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b-2 border-[var(--stg-came)] text-[11px] font-semibold tracking-[0.08em] text-[var(--stg-ink-muted)] uppercase">
                        <th className="py-2.5 pr-3">{isZh ? "档案号" : "Code"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "彩窗光格" : "Leaded Pane"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "铅条规格" : "Lead Came"}</th>
                        <th className="py-2.5 pr-3">{isZh ? "透光率" : "Trans."}</th>
                        <th className="py-2.5 text-right">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((rec) => {
                        const isSelected = rec.id === activePane.id;
                        return (
                          <tr
                            key={rec.id}
                            onClick={() => setSelectedId(rec.id)}
                            className={`stg-transition cursor-pointer border-b border-[var(--stg-border-faint)] ${
                              isSelected
                                ? "bg-[var(--stg-bg-active)]"
                                : "bg-transparent hover:bg-[var(--stg-bg-surface)]"
                            }`}
                          >
                            <td className="stg-mono py-3 pr-3 font-semibold text-[var(--stg-jewel-text)]">
                              {rec.code}
                            </td>
                            <td className="py-3 pr-3">
                              <div className="font-semibold text-[var(--stg-ink)]">
                                {isZh ? rec.title.zh : rec.title.en}
                              </div>
                              <div className="stg-mono text-[11px] text-[var(--stg-ink-muted)]">
                                {isZh ? rec.bay.zh : rec.bay.en} · {rec.oxide}
                              </div>
                            </td>
                            <td className="stg-mono py-3 pr-3 text-[var(--stg-ink-sub)]">
                              {rec.cameProfile}
                            </td>
                            <td className="stg-mono py-3 pr-3 font-semibold text-[var(--stg-ink)]">
                              {rec.transmittancePct}%
                            </td>
                            <td className="py-3 text-right">
                              <StgBadge tone={rec.jewel}>
                                {isZh ? rec.status.zh : rec.status.en}
                              </StgBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </StgLeadedPane>
          </div>

          {/* Right Column: Live Optical Pane Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <StgLeadedPane active jewel={activePane.jewel}>
              <div className="space-y-4">
                {/* Filled Jewel Header Banner Framed in Lead Came */}
                <div
                  style={{
                    backgroundColor: activeColors.bg,
                    color: activeColors.fg,
                    borderColor: "var(--stg-came)",
                  }}
                  className="rounded-[var(--stg-radius-ctrl)] border-2 p-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="stg-mono text-[11px] font-semibold tracking-[0.1em]">
                      {activePane.code}
                    </span>
                    <span className="stg-mono text-[11px] font-semibold">{activePane.oxide}</span>
                  </div>
                  <h3 className="stg-display mt-1.5 text-[18px] leading-snug font-bold">
                    {isZh ? activePane.title.zh : activePane.title.en}
                  </h3>
                </div>

                {/* Inline Pure-SVG H-Came Joinery Cross-Section */}
                <div className="stg-well p-3">
                  <div className="stg-mono mb-2 flex items-center justify-between text-[10.5px] text-[var(--stg-ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <StgIcon icon={Layers} size="xs" />
                      {isZh ? "H 型铅条嵌骨剖面" : "H-CAME CROSS-SECTION"}
                    </span>
                    <span>{activePane.cameProfile}</span>
                  </div>
                  <svg
                    viewBox="0 0 240 68"
                    fill="none"
                    className="h-[68px] w-full"
                    aria-hidden="true"
                  >
                    {/* Left & Right Stained Glass Sheets */}
                    <rect
                      x="8"
                      y="24"
                      width="92"
                      height="20"
                      rx="2"
                      fill={activeColors.bg}
                      stroke="var(--stg-came)"
                      strokeWidth="2"
                    />
                    <rect
                      x="140"
                      y="24"
                      width="92"
                      height="20"
                      rx="2"
                      fill="var(--stg-amber-fill)"
                      stroke="var(--stg-came)"
                      strokeWidth="2"
                    />
                    {/* Central Architectural Lead H-Came Heart & Flanges */}
                    <path
                      d="M96 14 H144 V22 H125 V46 H144 V54 H96 V46 H115 V22 H96 Z"
                      fill="var(--stg-came)"
                      stroke="var(--stg-border-strong)"
                      strokeWidth="1.2"
                    />
                  </svg>
                </div>

                <p className="text-[13px] leading-relaxed text-[var(--stg-ink-sub)]">
                  {isZh ? activePane.notes.zh : activePane.notes.en}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="stg-tray p-2.5">
                    <div className="stg-mono text-[10px] text-[var(--stg-ink-muted)]">
                      {isZh ? "建筑位置" : "BAY"}
                    </div>
                    <div className="mt-0.5 text-[12.5px] font-semibold text-[var(--stg-ink)]">
                      {isZh ? activePane.bay.zh : activePane.bay.en}
                    </div>
                  </div>
                  <div className="stg-tray p-2.5">
                    <div className="stg-mono text-[10px] text-[var(--stg-ink-muted)]">
                      {isZh ? "日光透射" : "TRANSMITTANCE"}
                    </div>
                    <div
                      style={{ color: activeColors.text }}
                      className="stg-mono mt-0.5 text-[15px] font-bold"
                    >
                      {activePane.transmittancePct}%
                    </div>
                  </div>
                </div>

                <StgButton
                  variant={activePane.jewel}
                  className="w-full"
                  onClick={() => setSpotlight(activePane.jewel)}
                >
                  <StgIcon icon={Sparkles} size="sm" />
                  <span>
                    {isZh ? "将画廊背光同步为此宝石色" : "Sync Gallery Spotlight to Pane"}
                  </span>
                </StgButton>
              </div>
            </StgLeadedPane>
          </div>
        </div>
      </div>
    </div>
  );
}
