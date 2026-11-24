import {
  ArrowDownLeft,
  ArrowUpRight,
  RefreshCw,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import {
  DbxButton,
  DbxCard,
  DbxCoachSequence,
  DbxDelayBadge,
  DbxHeader,
  DbxNotification,
  type DbxOccupancyLevel,
  DbxOccupancyMeter,
  DbxPlatformBadge,
  DbxSkeleton,
  type DbxTrainClass,
  DbxTrainClassPill,
} from "../primitives";

interface DepartureRow {
  id: string;
  direction: "dep" | "arr";
  trainClass: DbxTrainClass;
  number: string;
  scheduledTime: string;
  actualTime: string;
  delayMin: number;
  destination: string;
  via: Array<{ station: string; time: string }>;
  platform: string;
  previousPlatform?: string;
  platformChanged?: boolean;
  occupancy: DbxOccupancyLevel;
  note: { zh: string; en: string };
}

const BOARD_ROWS: DepartureRow[] = [
  {
    id: "ICE-594",
    direction: "dep",
    trainClass: "ICE",
    number: "594",
    scheduledTime: "14:28",
    actualTime: "14:32",
    delayMin: 4,
    destination: "München Hbf",
    via: [
      { station: "Frankfurt (Main) Hbf", time: "14:32" },
      { station: "Mannheim Hbf", time: "15:10" },
      { station: "Stuttgart Hbf", time: "15:52" },
      { station: "Ulm Hbf", time: "16:38" },
      { station: "München Hbf", time: "17:46" },
    ],
    platform: "Gl. 7",
    occupancy: "medium",
    note: {
      zh: "双联 ICE 4 编组 · 餐车位于 C 区 10 号车厢",
      en: "Double-traction ICE 4 · Bordbistro in Sector C, Coach 10",
    },
  },
  {
    id: "ICE-772",
    direction: "dep",
    trainClass: "ICE",
    number: "772",
    scheduledTime: "14:34",
    actualTime: "14:34",
    delayMin: 0,
    destination: "Berlin Hbf (tief)",
    via: [
      { station: "Frankfurt (Main) Hbf", time: "14:34" },
      { station: "Fulda", time: "15:24" },
      { station: "Kassel-Wilhelmshöhe", time: "15:56" },
      { station: "Göttingen", time: "16:18" },
      { station: "Berlin Hbf (tief)", time: "18:22" },
    ],
    platform: "Gl. 9",
    occupancy: "high",
    note: {
      zh: "高客流高峰车次 · 建议提前预订座席",
      en: "Peak corridor demand · Seat reservation strongly recommended",
    },
  },
  {
    id: "IC-2024",
    direction: "dep",
    trainClass: "IC",
    number: "2024",
    scheduledTime: "14:41",
    actualTime: "14:53",
    delayMin: 12,
    destination: "Hamburg-Altona",
    via: [
      { station: "Frankfurt (Main) Hbf", time: "14:53" },
      { station: "Gießen", time: "15:32" },
      { station: "Marburg (Lahn)", time: "15:54" },
      { station: "Hannover Hbf", time: "17:58" },
      { station: "Hamburg-Altona", time: "19:26" },
    ],
    platform: "Gl. 14",
    previousPlatform: "Gl. 9",
    platformChanged: true,
    occupancy: "medium",
    note: {
      zh: "股道临时由 Gl. 9 调整至 Gl. 14，请沿地下通道前往",
      en: "Platform reassigned from Gl. 9 to Gl. 14; use North Concourse underpass",
    },
  },
  {
    id: "RE-4112",
    direction: "dep",
    trainClass: "RE",
    number: "4112",
    scheduledTime: "14:46",
    actualTime: "14:46",
    delayMin: 0,
    destination: "Mannheim Hbf",
    via: [
      { station: "Frankfurt (Main) Hbf", time: "14:46" },
      { station: "Darmstadt Hbf", time: "15:04" },
      { station: "Bensheim", time: "15:19" },
      { station: "Mannheim Hbf", time: "15:44" },
    ],
    platform: "Gl. 12",
    occupancy: "low",
    note: {
      zh: "低地板无障碍区域快车 · 携带自行车免费",
      en: "Step-free regional express · Free bicycle rack in Coach 1",
    },
  },
  {
    id: "S-8",
    direction: "dep",
    trainClass: "S",
    number: "8",
    scheduledTime: "14:50",
    actualTime: "14:52",
    delayMin: 2,
    destination: "Wiesbaden Hbf",
    via: [
      { station: "Frankfurt Hbf (tief)", time: "14:52" },
      { station: "Frankfurt Flughafen Regionalbf", time: "15:03" },
      { station: "Mainz Hbf", time: "15:28" },
      { station: "Wiesbaden Hbf", time: "15:41" },
    ],
    platform: "Gl. 103",
    occupancy: "medium",
    note: {
      zh: "机场快线 S-Bahn · 地下深层站台 Gl. 103",
      en: "Airport S-Bahn shuttle · Underground track Gl. 103",
    },
  },
  {
    id: "ICE-103",
    direction: "arr",
    trainClass: "ICE",
    number: "103",
    scheduledTime: "14:36",
    actualTime: "14:36",
    delayMin: 0,
    destination: "Köln Hbf → Frankfurt Hbf",
    via: [
      { station: "Köln Hbf", time: "13:24" },
      { station: "Siegburg/Bonn", time: "13:38" },
      { station: "Frankfurt Flughafen Fernbf", time: "14:21" },
      { station: "Frankfurt (Main) Hbf", time: "14:36" },
    ],
    platform: "Gl. 6",
    occupancy: "low",
    note: {
      zh: "莱茵-鲁尔高速进站列车 · 准点抵达",
      en: "Arriving on time from Cologne high-speed corridor",
    },
  },
];

export default function DeutscheBahnWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [boardDir, setBoardDir] = React.useState<"dep" | "arr">("dep");
  const [classFilter, setClassFilter] = React.useState<"ALL" | DbxTrainClass>("ALL");
  const [delayedOnly, setDelayedOnly] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("ICE-594");
  const [refreshing, setRefreshing] = React.useState(false);

  const visible = BOARD_ROWS.filter((row) => {
    if (row.direction !== boardDir) return false;
    if (classFilter !== "ALL" && row.trainClass !== classFilter) return false;
    if (delayedOnly && row.delayMin === 0) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      row.destination.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q) ||
      row.platform.toLowerCase().includes(q) ||
      row.via.some((s) => s.station.toLowerCase().includes(q))
    );
  });

  const activeTrain = visible.find((r) => r.id === selectedId) ?? visible[0] ?? BOARD_ROWS[0];

  const handleReset = () => {
    setClassFilter("ALL");
    setDelayedOnly(false);
    setQuery("");
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <DbxHeader locale={locale} activeNav="departures" />

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* Station Monitor Header with Abfahrt / Ankunft Switch */}
        <DbxCard pulseBar className="p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--dbx-pulse-ink)] uppercase">
                BAHNHOF LIVE · EVA 8000105
              </div>
              <h1
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-lg font-extrabold text-[var(--dbx-ink)] sm:text-xl"
              >
                Frankfurt (Main) Hbf ·{" "}
                {boardDir === "dep"
                  ? isZh
                    ? "实时出发大屏 (Abfahrt)"
                    : "Live Departures (Abfahrt)"
                  : isZh
                    ? "实时到达大屏 (Ankunft)"
                    : "Live Arrivals (Ankunft)"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-border)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="inline-flex border p-0.5"
              >
                <button
                  type="button"
                  onClick={() => setBoardDir("dep")}
                  style={{
                    backgroundColor: boardDir === "dep" ? "var(--dbx-platform-bg)" : "transparent",
                    color:
                      boardDir === "dep" ? "var(--dbx-platform-fg)" : "var(--dbx-ink-secondary)",
                    borderRadius: "3px",
                  }}
                  className="dbx-motion inline-flex cursor-pointer items-center gap-1 px-3 py-1 text-xs font-bold"
                >
                  <ArrowUpRight size={13} />
                  <span>{isZh ? "出发 Abfahrt" : "Departures"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setBoardDir("arr")}
                  style={{
                    backgroundColor: boardDir === "arr" ? "var(--dbx-platform-bg)" : "transparent",
                    color:
                      boardDir === "arr" ? "var(--dbx-platform-fg)" : "var(--dbx-ink-secondary)",
                    borderRadius: "3px",
                  }}
                  className="dbx-motion inline-flex cursor-pointer items-center gap-1 px-3 py-1 text-xs font-bold"
                >
                  <ArrowDownLeft size={13} />
                  <span>{isZh ? "到达 Ankunft" : "Arrivals"}</span>
                </button>
              </div>

              <DbxButton variant="outline" size="sm" loading={refreshing} onClick={handleRefresh}>
                <RefreshCw size={13} />
                <span>{isZh ? "刷新大屏" : "Refresh"}</span>
              </DbxButton>
            </div>
          </div>
        </DbxCard>

        {/* Train Class Filters + Delay Filter + Destination Search */}
        <DbxCard className="p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["ALL", "ICE", "IC", "RE", "S"] as const).map((cls) => (
                <button
                  key={cls}
                  type="button"
                  onClick={() => setClassFilter(cls)}
                  style={{
                    backgroundColor:
                      classFilter === cls ? "var(--dbx-platform-bg)" : "var(--dbx-bg-elevated)",
                    color:
                      classFilter === cls ? "var(--dbx-platform-fg)" : "var(--dbx-ink-secondary)",
                    borderColor:
                      classFilter === cls ? "var(--dbx-platform-bg)" : "var(--dbx-border)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="dbx-motion cursor-pointer border px-3 py-1 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
                >
                  {cls === "ALL" ? (isZh ? "全部车种" : "All") : cls}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setDelayedOnly((v) => !v)}
                style={{
                  backgroundColor: delayedOnly ? "var(--dbx-delay-soft)" : "var(--dbx-bg-elevated)",
                  color: delayedOnly ? "var(--dbx-delay-ink)" : "var(--dbx-ink-secondary)",
                  borderColor: delayedOnly ? "var(--dbx-delay)" : "var(--dbx-border)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="dbx-motion cursor-pointer border px-3 py-1 text-xs font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
              >
                {isZh ? "仅看晚点 (+min)" : "Delayed only"}
              </button>
            </div>

            <div className="relative min-w-0 flex-1 sm:max-w-[260px]">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--dbx-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索终点站、途经站或股道…" : "Search destination, via, Gl.…"}
                aria-label={isZh ? "搜索车站列车" : "Search station board"}
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-border-strong)",
                  borderRadius: "var(--dbx-radius-sm)",
                  color: "var(--dbx-ink)",
                }}
                className="dbx-input-ring w-full border py-1.5 pr-3 pl-8 text-xs outline-none"
              />
            </div>
          </div>
        </DbxCard>

        {/* Split Concourse Departure Board + Wagenreihung & Stop Sequence Inspector */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <DbxCard>
              {refreshing ? (
                <div className="space-y-3 p-5">
                  <DbxSkeleton className="h-10 w-full" />
                  <DbxSkeleton className="h-10 w-full" />
                  <DbxSkeleton className="h-10 w-5/6" />
                </div>
              ) : visible.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <SlidersHorizontal size={22} className="text-[var(--dbx-ink-muted)]" />
                  <div>
                    <div className="text-sm font-bold text-[var(--dbx-ink)]">
                      {isZh ? "未找到符合条件的列车班次" : "No Matching Station Services"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--dbx-ink-muted)]">
                      {isZh
                        ? "请调整车种过滤、晚点筛选或搜索词，或一键恢复实时大屏。"
                        : "Adjust your class filter or query, or reset to restore the live station board."}
                    </p>
                  </div>
                  <DbxButton variant="primary" size="sm" onClick={handleReset}>
                    <RotateCcw size={13} />
                    <span>{isZh ? "重置大屏筛选" : "Reset Filters"}</span>
                  </DbxButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--dbx-border)] bg-[var(--dbx-bg-elevated)] text-[11px] font-bold text-[var(--dbx-ink-muted)]">
                        <th className="px-4 py-3">{isZh ? "时刻 / 晚点" : "Time / Status"}</th>
                        <th className="px-4 py-3">{isZh ? "车次" : "Train"}</th>
                        <th className="px-4 py-3">{isZh ? "终到与客流" : "Destination & Load"}</th>
                        <th className="px-4 py-3 text-right">{isZh ? "股道" : "Track"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--dbx-border)]">
                      {visible.map((row) => {
                        const isSel = row.id === activeTrain.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              backgroundColor: isSel ? "var(--dbx-pulse-soft)" : "transparent",
                            }}
                            className="dbx-motion cursor-pointer hover:bg-[var(--dbx-bg-hover)]"
                          >
                            <td className="px-4 py-3">
                              <div className="dbx-tabular flex items-baseline gap-1.5 font-mono">
                                {row.delayMin > 0 ? (
                                  <>
                                    <span className="text-xs font-semibold text-[var(--dbx-ink-muted)] line-through">
                                      {row.scheduledTime}
                                    </span>
                                    <span className="text-sm font-extrabold text-[var(--dbx-delay-ink)]">
                                      {row.actualTime}
                                    </span>
                                  </>
                                ) : (
                                  <span className="text-sm font-extrabold text-[var(--dbx-ink)]">
                                    {row.scheduledTime}
                                  </span>
                                )}
                              </div>
                              <div className="mt-1">
                                <DbxDelayBadge delayMin={row.delayMin} locale={locale} />
                              </div>
                            </td>
                            <td className="px-4 py-3">
                              <DbxTrainClassPill trainClass={row.trainClass} number={row.number} />
                            </td>
                            <td className="px-4 py-3">
                              <div className="text-sm font-bold text-[var(--dbx-ink)]">
                                {row.destination}
                              </div>
                              <div className="mt-0.5 flex flex-wrap items-center gap-2">
                                <span className="text-[11px] text-[var(--dbx-ink-muted)]">
                                  {row.via
                                    .slice(1, 3)
                                    .map((v) => v.station)
                                    .join(" · ")}
                                </span>
                                <DbxOccupancyMeter level={row.occupancy} locale={locale} />
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <DbxPlatformBadge
                                platform={row.platform}
                                previousPlatform={row.previousPlatform}
                                changed={row.platformChanged}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </DbxCard>

            {activeTrain.platformChanged ? (
              <DbxNotification
                tone="warning"
                headline={
                  isZh
                    ? `${activeTrain.trainClass} ${activeTrain.number} 站台变更警报`
                    : `${activeTrain.trainClass} ${activeTrain.number} Platform Change Alert`
                }
              >
                {isZh ? activeTrain.note.zh : activeTrain.note.en}
              </DbxNotification>
            ) : null}
          </div>

          {/* Right Live Inspector: Stop Sequence Timeline + Wagenreihung */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <DbxCard pulseBar className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <DbxTrainClassPill
                  trainClass={activeTrain.trainClass}
                  number={activeTrain.number}
                />
                <DbxPlatformBadge
                  platform={activeTrain.platform}
                  previousPlatform={activeTrain.previousPlatform}
                  changed={activeTrain.platformChanged}
                />
              </div>

              <div>
                <div
                  style={{ fontFamily: "var(--dbx-font-display)" }}
                  className="text-base font-extrabold text-[var(--dbx-ink)]"
                >
                  → {activeTrain.destination}
                </div>
                <div className="mt-1 flex flex-wrap items-center gap-2 font-mono text-xs">
                  <span className="dbx-tabular font-bold text-[var(--dbx-ink)]">
                    {activeTrain.actualTime}
                  </span>
                  <DbxDelayBadge delayMin={activeTrain.delayMin} locale={locale} />
                  <DbxOccupancyMeter level={activeTrain.occupancy} locale={locale} />
                </div>
              </div>

              {/* Vertical German Railway Stop Timeline */}
              <div className="space-y-2.5 border-y border-[var(--dbx-border)] py-3.5">
                <div className="text-[11px] font-bold tracking-[0.06em] text-[var(--dbx-ink-muted)] uppercase">
                  {isZh ? "沿途停靠站序与实时时刻" : "LIVE STOPPING SEQUENCE"}
                </div>
                <ol className="relative space-y-2.5 pl-4 text-xs">
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: "var(--dbx-border-strong)" }}
                    className="absolute top-1.5 bottom-1.5 left-[5px] w-0.5"
                  />
                  {activeTrain.via.map((stop, idx, arr) => {
                    const isEnd = idx === 0 || idx === arr.length - 1;
                    return (
                      <li
                        key={stop.station}
                        className="relative flex items-center justify-between gap-2"
                      >
                        <span
                          style={{
                            backgroundColor: isEnd
                              ? "var(--dbx-pulse-bar)"
                              : "var(--dbx-bg-surface)",
                            borderColor: isEnd
                              ? "var(--dbx-pulse-bar)"
                              : "var(--dbx-border-strong)",
                          }}
                          className="absolute -left-4 h-3 w-3 rounded-full border-2"
                        />
                        <span
                          className={
                            isEnd
                              ? "font-bold text-[var(--dbx-ink)]"
                              : "text-[var(--dbx-ink-secondary)]"
                          }
                        >
                          {stop.station}
                        </span>
                        <span className="dbx-tabular font-mono font-bold text-[var(--dbx-ink-muted)]">
                          {stop.time}
                        </span>
                      </li>
                    );
                  })}
                </ol>
              </div>

              <p className="text-xs font-medium text-[var(--dbx-ink-secondary)]">
                {isZh ? activeTrain.note.zh : activeTrain.note.en}
              </p>
            </DbxCard>

            <DbxCoachSequence
              trainLabel={`${activeTrain.trainClass} ${activeTrain.number}`}
              platform={activeTrain.platform}
              locale={locale}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
