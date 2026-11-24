import { Compass, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  TpoBadge,
  TpoButton,
  TpoContourPlate,
  TpoIcon,
  TpoInput,
  TpoMapFrame,
  TpoScaleBar,
  TpoSurveyMark,
  type TpoPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface QuadRecord {
  id: string;
  quad: string;
  scale: "1:10,000" | "1:25,000" | "1:50,000";
  zone: "alpine" | "glacier" | "valley";
  plate: TpoPlateId;
  elevationM: number;
  intervalM: 10 | 20 | 50;
  coords: string;
  name: { zh: string; en: string };
  basin: { zh: string; en: string };
  status: "verified" | "field-check" | "archive";
}

const RECORDS: QuadRecord[] = [
  {
    id: "q-1249",
    quad: "QUAD-1249",
    scale: "1:25,000",
    zone: "alpine",
    plate: "alpine-massif",
    elevationM: 3463,
    intervalM: 20,
    coords: "46°32'18\"N 07°59'04\"E",
    name: { zh: "阿莱奇主峰北脊", en: "Aletsch North Ridge" },
    basin: { zh: "上罗讷河流域", en: "Upper Rhône Basin" },
    status: "verified",
  },
  {
    id: "q-1252",
    quad: "QUAD-1252",
    scale: "1:10,000",
    zone: "glacier",
    plate: "glacial-cirque",
    elevationM: 3118,
    intervalM: 10,
    coords: "46°21'44\"N 07°41'29\"E",
    name: { zh: "冰斗湖与冰碛环脊", en: "Cirque Tarn & Moraine" },
    basin: { zh: "阿勒冰川支流", en: "Aare Glacial Fork" },
    status: "verified",
  },
  {
    id: "q-1264",
    quad: "QUAD-1264",
    scale: "1:50,000",
    zone: "alpine",
    plate: "col-traverse",
    elevationM: 2894,
    intervalM: 50,
    coords: "46°14'09\"N 08°12'51\"E",
    name: { zh: "双峰鞍部科考垭口", en: "Twin-Peak Saddle Col" },
    basin: { zh: "提契诺南坡集水区", en: "Ticino South Catchment" },
    status: "field-check",
  },
  {
    id: "q-1271",
    quad: "QUAD-1271",
    scale: "1:25,000",
    zone: "valley",
    plate: "river-delta",
    elevationM: 412,
    intervalM: 10,
    coords: "46°23'52\"N 06°53'15\"E",
    name: { zh: "冲积扇与河谷湿地", en: "Alluvial Delta & Lowland" },
    basin: { zh: "莱芒湖东岸水系", en: "East Léman Delta" },
    status: "verified",
  },
  {
    id: "q-1288",
    quad: "QUAD-1288",
    scale: "1:50,000",
    zone: "glacier",
    plate: "ridge-profile",
    elevationM: 3612,
    intervalM: 20,
    coords: "46°01'33\"N 07°45'22\"E",
    name: { zh: "东西刃脊纵剖面", en: "East-West Crest Profile" },
    basin: { zh: "马特谷冰融带", en: "Mattertal Melt Zone" },
    status: "archive",
  },
];

export default function TopographicWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [scaleFilter, setScaleFilter] = React.useState<"all" | QuadRecord["scale"]>("all");
  const [zoneFilter, setZoneFilter] = React.useState<"all" | QuadRecord["zone"]>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(RECORDS[0].id);

  const filtered = RECORDS.filter((rec) => {
    if (scaleFilter !== "all" && rec.scale !== scaleFilter) return false;
    if (zoneFilter !== "all" && rec.zone !== zoneFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.quad} ${rec.name.zh} ${rec.name.en} ${rec.basin.zh} ${rec.basin.en} ${rec.coords}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const inspected = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? RECORDS[0];

  const resetFilters = () => {
    setScaleFilter("all");
    setZoneFilter("all");
    setQuery("");
  };

  return (
    <div className="tpo-root tpo-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="tpo-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TpoSurveyMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tpo-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--tpo-sepia-text)] uppercase">
                {isZh ? "图幅索引与水准点档案台账" : "QUADRANGLE INDEX & BENCHMARK LEDGER"}
              </div>
              <h1 className="tpo-serif text-2xl font-bold text-[var(--tpo-ink)]">
                {isZh ? "大地测绘图幅档案库" : "Geodetic Survey Archive"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TpoBadge tone="pine">
              {filtered.length} / {RECORDS.length} {isZh ? "幅图" : "SHEETS"}
            </TpoBadge>
            <TpoButton variant="sheet" size="sm" onClick={resetFilters}>
              <TpoIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </TpoButton>
          </div>
        </header>

        {/* Filter Collar Bar */}
        <TpoMapFrame
          sheetNo="FILTER CONTROLS · RF SCALE & RELIEF ZONE"
          coords="CH1903+ / WGS 84"
          band="surface"
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-4">
              <TpoInput
                prefix="QUAD"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "搜索图幅编号、山峰或流域..." : "Search sheet, peak, or basin..."
                }
                aria-label={isZh ? "搜索图幅" : "Search quadrangle"}
              />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
              {(["all", "1:10,000", "1:25,000", "1:50,000"] as const).map((sc) => (
                <TpoButton
                  key={sc}
                  size="sm"
                  variant={scaleFilter === sc ? "hydro" : "sheet"}
                  onClick={() => setScaleFilter(sc)}
                >
                  {sc === "all" ? (isZh ? "全部比例尺" : "All Scales") : sc}
                </TpoButton>
              ))}
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-1.5 lg:col-span-4">
              {(
                [
                  { id: "all", zh: "全部地貌", en: "All Zones" },
                  { id: "alpine", zh: "高山刃脊", en: "Alpine" },
                  { id: "glacier", zh: "冰川冰斗", en: "Glacier" },
                  { id: "valley", zh: "河谷低地", en: "Valley" },
                ] as const
              ).map((z) => (
                <TpoButton
                  key={z.id}
                  size="sm"
                  variant={zoneFilter === z.id ? "pine" : "sheet"}
                  onClick={() => setZoneFilter(z.id)}
                >
                  {isZh ? z.zh : z.en}
                </TpoButton>
              ))}
            </div>
          </div>
        </TpoMapFrame>

        {/* Ledger Table + Live Plate Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TpoMapFrame
            sheetNo="BENCHMARK DATUM LEDGER"
            coords="UTM ZONE 32T · WGS84"
            title={isZh ? "三角水准点与图幅台账" : "Triangulation Benchmark Ledger"}
            rulerTicks
            className="lg:col-span-8"
          >
            {filtered.length === 0 ? (
              <div
                style={{ borderColor: "var(--tpo-border-strong)" }}
                className="tpo-recess flex flex-col items-center justify-center border p-8 text-center"
              >
                <TpoIcon icon={Search} size="lg" className="text-[var(--tpo-sepia-text)]" />
                <div className="tpo-serif mt-3 text-base font-bold text-[var(--tpo-ink)]">
                  {isZh ? "当前测区条件下无匹配图幅" : "No Quadrangles Match Current Survey Filter"}
                </div>
                <p className="mt-1 max-w-sm text-xs text-[var(--tpo-ink-muted)]">
                  {isZh
                    ? "请放宽比例尺或地貌带筛选，或一键恢复全部五幅标准图幅记录。"
                    : "Broaden scale or relief zone filters, or restore all 5 registered quadrangle sheets."}
                </p>
                <div className="mt-4">
                  <TpoButton variant="hydro" size="sm" onClick={resetFilters}>
                    <TpoIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复全部图幅" : "Restore All Sheets"}</span>
                  </TpoButton>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        borderColor: "var(--tpo-border-strong)",
                        backgroundColor: "var(--tpo-bg-surface)",
                      }}
                      className="tpo-mono border-b text-[10px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-muted)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "图幅编号" : "SHEET"}</th>
                      <th className="px-3 py-2.5">{isZh ? "测区名称" : "QUADRANGLE"}</th>
                      <th className="px-3 py-2.5">{isZh ? "比例尺" : "SCALE"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "最高高程" : "PEAK"}</th>
                      <th className="px-3 py-2.5">{isZh ? "经纬度坐标" : "COORDINATES"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "STATUS"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--tpo-border)]">
                    {filtered.map((rec) => {
                      const active = rec.id === inspected.id;
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: active ? "var(--tpo-hydro-soft)" : "transparent",
                          }}
                          className="tpo-transition cursor-pointer hover:bg-[var(--tpo-bg-surface)]"
                        >
                          <td className="tpo-mono px-3 py-2.5 font-semibold text-[var(--tpo-hydro-text)]">
                            {rec.quad}
                          </td>
                          <td className="px-3 py-2.5">
                            <div className="font-semibold text-[var(--tpo-ink)]">
                              {isZh ? rec.name.zh : rec.name.en}
                            </div>
                            <div className="text-[11px] text-[var(--tpo-ink-muted)]">
                              {isZh ? rec.basin.zh : rec.basin.en}
                            </div>
                          </td>
                          <td className="tpo-mono px-3 py-2.5 text-[var(--tpo-ink-secondary)]">
                            {rec.scale}
                          </td>
                          <td className="tpo-mono px-3 py-2.5 text-right font-semibold text-[var(--tpo-beacon-text)]">
                            ▲ {rec.elevationM.toLocaleString()}m
                          </td>
                          <td className="tpo-mono px-3 py-2.5 text-[11px] text-[var(--tpo-ink-secondary)]">
                            {rec.coords}
                          </td>
                          <td className="px-3 py-2.5">
                            <TpoBadge
                              tone={
                                rec.status === "verified"
                                  ? "pine"
                                  : rec.status === "field-check"
                                    ? "sepia"
                                    : "sheet"
                              }
                            >
                              {rec.status === "verified"
                                ? isZh
                                  ? "已校核"
                                  : "VERIFIED"
                                : rec.status === "field-check"
                                  ? isZh
                                    ? "外业复测"
                                    : "FIELD"
                                  : isZh
                                    ? "典藏版"
                                    : "ARCHIVE"}
                            </TpoBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </TpoMapFrame>

          <TpoMapFrame
            sheetNo={`INSPECTOR · ${inspected.quad}`}
            coords={`CI ${inspected.intervalM}M`}
            title={isZh ? inspected.name.zh : inspected.name.en}
            band="lowland"
            className="lg:col-span-4"
          >
            <TpoContourPlate
              plate={inspected.plate}
              contourInterval={inspected.intervalM}
              className="h-44 w-full"
            />
            <div className="mt-4 space-y-2.5">
              <div className="tpo-recess border border-[var(--tpo-border)] p-3">
                <div className="tpo-mono space-y-1.5 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--tpo-ink-muted)]">
                      {isZh ? "水系流域" : "BASIN"}
                    </span>
                    <span className="font-semibold text-[var(--tpo-ink)]">
                      {isZh ? inspected.basin.zh : inspected.basin.en}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--tpo-ink-muted)]">
                      {isZh ? "等高距" : "CONTOUR"}
                    </span>
                    <span className="font-semibold text-[var(--tpo-sepia-text)]">
                      {inspected.intervalM}m / {inspected.intervalM * 5}m index
                    </span>
                  </div>
                  <div className="flex justify-between gap-2">
                    <span className="text-[var(--tpo-ink-muted)]">
                      {isZh ? "三角点" : "BENCHMARK"}
                    </span>
                    <span className="font-semibold text-[var(--tpo-beacon-text)]">
                      ▲ {inspected.elevationM.toLocaleString()} m
                    </span>
                  </div>
                </div>
              </div>
              <TpoScaleBar scaleLabel={inspected.scale} />
              <div className="flex items-center gap-2 pt-1 text-xs text-[var(--tpo-ink-muted)]">
                <TpoIcon icon={Compass} size="xs" />
                <span>
                  {isZh
                    ? "点击台账任意行可切换实时等高线检视"
                    : "Click any ledger row to inspect its plate"}
                </span>
              </div>
            </div>
          </TpoMapFrame>
        </div>
      </div>
    </div>
  );
}
