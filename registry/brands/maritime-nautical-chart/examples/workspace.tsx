import { Compass, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  NrtAdmiraltySeal,
  NrtBadge,
  NrtButton,
  NrtChartFrame,
  NrtIcon,
  NrtInput,
  NrtSeaChartPlate,
  NrtTabs,
  type NrtBadgeTone,
  type NrtChartPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface ChartFolioRow {
  id: string;
  chartNo: string;
  title: { zh: string; en: string };
  zone: "strait" | "shoal" | "harbor" | "light";
  scale: string;
  minDepthM: string;
  lightCode: string;
  status: { zh: string; en: string };
  tone: NrtBadgeTone;
  plate: NrtChartPlateId;
  heading: number;
  notes: { zh: string; en: string };
}

const FOLIOS: ChartFolioRow[] = [
  {
    id: "ba-417",
    chartNo: "BA 417",
    title: { zh: "北岬主海峡与外航道水深图", en: "Northreach Main Strait & Outer Fairway" },
    zone: "strait",
    scale: "1:25,000",
    minDepthM: "14.6 m",
    lightCode: "Fl(2) W 10s",
    status: { zh: "最新核准", en: "CURRENT" },
    tone: "kelp",
    plate: "strait-soundings",
    heading: 248,
    notes: {
      zh: "双闪白光主灯塔覆盖 210°–285° 安全扇区，水深按最低天文潮面（LAT）标绘。",
      en: "Twin-flash white main sector clears 210°–285° fairway; all soundings reduced to Lowest Astronomical Tide.",
    },
  },
  {
    id: "ba-429",
    chartNo: "BA 429",
    title: { zh: "塘鹅干出沙洲与潮间浅滩图", en: "Gannet Drying Sandbank & Shoals" },
    zone: "shoal",
    scale: "1:15,000",
    minDepthM: "3.2 m",
    lightCode: "Oc R 6s",
    status: { zh: "浅滩警戒", en: "SHOAL ALERT" },
    tone: "signal",
    plate: "sandbank-shoals",
    heading: 112,
    notes: {
      zh: "春季大潮后西侧 5 米等深线东移，深吃水船只须避开干出沙洲北缘。",
      en: "5m bathymetric contour shifted east after spring tides; deep-draft vessels must keep clear north of the shoal.",
    },
  },
  {
    id: "ba-452",
    chartNo: "BA 452",
    title: { zh: "黑岩深水港进港导标图", en: "Blackrock Deepwater Harbor Approach" },
    zone: "harbor",
    scale: "1:12,500",
    minDepthM: "11.4 m",
    lightCode: "Iso G 4s",
    status: { zh: "最新核准", en: "CURRENT" },
    tone: "kelp",
    plate: "harbor-approach",
    heading: 315,
    notes: {
      zh: "进港导标恒向线 315°T，防波堤东侧锚地底质细砂抓锚力优良。",
      en: "Leading-line rhumb approach 315°T; fine sand anchorage east of breakwater offers strong holding ground.",
    },
  },
  {
    id: "ba-468",
    chartNo: "BA 468",
    title: { zh: "岬角灯塔扇区与雾号清单图", en: "Headland Light Sectors & Fog Signals" },
    zone: "light",
    scale: "1:50,000",
    minDepthM: "22.5 m",
    lightCode: "Fl(3) WR 15s",
    status: { zh: "通告修订", en: "NM REVISED" },
    tone: "brass",
    plate: "lighthouse-sector",
    heading: 196,
    notes: {
      zh: "红白分扇区灯塔指示礁石界线，雾季同步播发 30 秒周期双音雾笛。",
      en: "Red-and-white sector light guards submerged skerry reef; synchronized 30s diaphone fog horn active.",
    },
  },
  {
    id: "ba-490",
    chartNo: "BA 490",
    title: { zh: "外海潮汐流玫瑰与等深总图", en: "Offshore Tidal Stream Rose & Bathymetry" },
    zone: "strait",
    scale: "1:75,000",
    minDepthM: "31.8 m",
    lightCode: "LFl W 10s",
    status: { zh: "校核中", en: "SURVEYING" },
    tone: "navy",
    plate: "tidal-stream-rose",
    heading: 64,
    notes: {
      zh: "完整记录涨落潮 12 小时流速矢量（最高 3.8 节）与外海大陆架深水航道。",
      en: "Documents hourly flood and ebb tidal stream vectors up to 3.8 knots across the outer shelf.",
    },
  },
];

export default function MaritimeNauticalWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [zone, setZone] = React.useState("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(FOLIOS[0].id);

  const filtered = FOLIOS.filter((row) => {
    const matchZone = zone === "all" || row.zone === zone;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      row.chartNo.toLowerCase().includes(q) ||
      row.title.zh.toLowerCase().includes(q) ||
      row.title.en.toLowerCase().includes(q) ||
      row.lightCode.toLowerCase().includes(q);
    return matchZone && matchQuery;
  });

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? null;

  const resetAll = () => {
    setZone("all");
    setQuery("");
    setSelectedId(FOLIOS[0].id);
  };

  return (
    <div className="nrt-root nrt-rhumb-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="nrt-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <NrtAdmiraltySeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
                ADMIRALTY ARCHIVE · SOUNDING LEDGER
              </div>
              <h1 className="nrt-serif text-lg font-bold text-[var(--nrt-ink)] sm:text-xl">
                {isZh ? "海图卷宗索引与水深测深台账" : "Chart Folio & Depth Sounding Ledger"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NrtBadge tone="navy">
              {filtered.length} / {FOLIOS.length} {isZh ? "幅海图" : "CHARTS"}
            </NrtBadge>
            <NrtBadge tone="sandbank">DATUM LAT</NrtBadge>
          </div>
        </header>

        {/* Search & Zone Filters */}
        <div className="nrt-neatline p-4 sm:p-5">
          <div className="grid grid-cols-1 items-end gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <NrtInput
                label={
                  isZh ? "检索图号、海区或灯质代码" : "Search Chart No., Sea Zone, or Light Code"
                }
                prefix="NHO"
                placeholder={isZh ? "例如 BA 417、沙洲、Fl(2)…" : "e.g. BA 417, Sandbank, Fl(2)…"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="min-w-0 md:col-span-7">
              <div className="nrt-mono mb-1.5 text-[11px] font-semibold tracking-[0.1em] text-[var(--nrt-ink-secondary)] uppercase">
                {isZh ? "按水文海区筛选" : "Filter by Hydrographic Zone"}
              </div>
              <NrtTabs
                value={zone}
                onChange={setZone}
                tabs={[
                  { id: "all", label: isZh ? "全部海区" : "ALL ZONES" },
                  { id: "strait", label: isZh ? "海峡航道" : "STRAIT" },
                  { id: "shoal", label: isZh ? "沙洲浅滩" : "SHOAL" },
                  { id: "harbor", label: isZh ? "进港锚地" : "HARBOR" },
                  { id: "light", label: isZh ? "灯塔清单" : "LIGHTS" },
                ]}
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Responsive Sounding Ledger Table */}
          <NrtChartFrame
            chartNo="CHART FOLIO INDEX · TABULAR SOUNDINGS"
            coords={`${filtered.length} FOLIOS`}
            minuteCollar
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div className="nrt-recess flex flex-col items-center justify-center border border-[var(--nrt-border-strong)] p-8 text-center">
                <NrtIcon icon={Search} size="lg" className="text-[var(--nrt-navy-text)]" />
                <div className="nrt-serif mt-3 text-lg font-bold text-[var(--nrt-ink)]">
                  {isZh ? "当前海域条件无匹配海图" : "No Matching Admiralty Folios"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--nrt-ink-muted)]">
                  {isZh
                    ? "请清除检索词或恢复海区筛选，以重新载入北岬水文局完整海图卷宗。"
                    : "Clear your query or reset zone tabs to restore the complete Northreach chart catalog."}
                </p>
                <div className="mt-4">
                  <NrtButton variant="navy" size="sm" onClick={resetAll}>
                    <NrtIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置海图索引" : "Reset Folio Index"}</span>
                  </NrtButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr className="border-b-2 border-[var(--nrt-border-strong)] bg-[var(--nrt-bg-surface)]">
                      <th className="nrt-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--nrt-ink-secondary)] uppercase">
                        {isZh ? "图号" : "CHART"}
                      </th>
                      <th className="nrt-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--nrt-ink-secondary)] uppercase">
                        {isZh ? "海区图幅与比例尺" : "SHEET & SCALE"}
                      </th>
                      <th className="nrt-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--nrt-ink-secondary)] uppercase">
                        {isZh ? "最小水深" : "MIN DEPTH"}
                      </th>
                      <th className="nrt-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--nrt-ink-secondary)] uppercase">
                        {isZh ? "灯质" : "LIGHT"}
                      </th>
                      <th className="nrt-mono px-3 py-2.5 text-[10px] font-bold tracking-[0.12em] text-[var(--nrt-ink-secondary)] uppercase">
                        {isZh ? "状态" : "STATUS"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((row) => {
                      const isSelected = active?.id === row.id;
                      return (
                        <tr
                          key={row.id}
                          onClick={() => setSelectedId(row.id)}
                          style={{
                            backgroundColor: isSelected
                              ? "var(--nrt-bg-shoal)"
                              : "var(--nrt-bg-elevated)",
                          }}
                          className="nrt-transition cursor-pointer border-b border-[var(--nrt-border)] hover:bg-[var(--nrt-bg-surface)]"
                        >
                          <td className="nrt-mono px-3 py-3 text-xs font-bold text-[var(--nrt-navy-text)]">
                            {row.chartNo}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-sm font-semibold text-[var(--nrt-ink)]">
                              {isZh ? row.title.zh : row.title.en}
                            </div>
                            <div className="nrt-mono text-[11px] text-[var(--nrt-ink-muted)]">
                              RF {row.scale}
                            </div>
                          </td>
                          <td className="nrt-mono px-3 py-3 text-xs font-bold text-[var(--nrt-ink)]">
                            {row.minDepthM}
                          </td>
                          <td className="nrt-mono px-3 py-3 text-xs text-[var(--nrt-signal-text)]">
                            {row.lightCode}
                          </td>
                          <td className="px-3 py-3">
                            <NrtBadge tone={row.tone}>
                              {isZh ? row.status.zh : row.status.en}
                            </NrtBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </NrtChartFrame>

          {/* Chart Inspector */}
          <NrtChartFrame
            chartNo={active ? `FOLIO INSPECTOR · ${active.chartNo}` : "FOLIO INSPECTOR"}
            coords={active ? `RF ${active.scale}` : "EMPTY"}
            band="sandbank"
            className="lg:col-span-5"
          >
            {active ? (
              <div className="space-y-4">
                <NrtSeaChartPlate
                  plate={active.plate}
                  heading={active.heading}
                  className="nrt-chart-unroll h-48 w-full"
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="nrt-serif text-lg font-bold text-[var(--nrt-ink)]">
                    {isZh ? active.title.zh : active.title.en}
                  </h3>
                  <NrtBadge tone={active.tone}>
                    {isZh ? active.status.zh : active.status.en}
                  </NrtBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--nrt-ink-secondary)]">
                  {isZh ? active.notes.zh : active.notes.en}
                </p>
                <div className="grid grid-cols-2 gap-2.5 border-t border-[var(--nrt-border)] pt-3">
                  <div className="nrt-recess border border-[var(--nrt-border)] p-2.5">
                    <div className="nrt-mono text-[10px] text-[var(--nrt-ink-muted)] uppercase">
                      {isZh ? "控制水深（LAT）" : "CONTROLLING DEPTH"}
                    </div>
                    <div className="nrt-mono mt-0.5 text-sm font-bold text-[var(--nrt-ink)]">
                      {active.minDepthM}
                    </div>
                  </div>
                  <div className="nrt-recess border border-[var(--nrt-border)] p-2.5">
                    <div className="nrt-mono text-[10px] text-[var(--nrt-ink-muted)] uppercase">
                      {isZh ? "推荐航向" : "LEADING BEARING"}
                    </div>
                    <div className="nrt-mono mt-0.5 text-sm font-bold text-[var(--nrt-navy-text)]">
                      {String(active.heading).padStart(3, "0")}°T
                    </div>
                  </div>
                </div>
                <NrtButton variant="navy" className="w-full" onClick={resetAll}>
                  <NrtIcon icon={Compass} size="xs" />
                  <span>{isZh ? "展开完整卷宗索引" : "Restore Full Folio Index"}</span>
                </NrtButton>
              </div>
            ) : (
              <p className="text-sm text-[var(--nrt-ink-muted)]">
                {isZh
                  ? "请先复位海区筛选条件以检视海图。"
                  : "Reset filters to inspect a chart folio."}
              </p>
            )}
          </NrtChartFrame>
        </div>
      </div>
    </div>
  );
}
