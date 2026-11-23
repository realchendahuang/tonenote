import * as React from "react";
import { RefreshCw, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  DbxButton,
  DbxCard,
  DbxDelayBadge,
  DbxPlatformBadge,
  type DbxTrainClass,
  DbxTrainClassPill,
  EuroRailMark,
} from "../primitives";

interface DepartureRow {
  id: string;
  trainClass: DbxTrainClass;
  number: string;
  depTime: string;
  delayMin: number;
  destination: string;
  via: string[];
  platform: string;
  platformChanged?: boolean;
  occupancy: { zh: string; en: string };
}

const DEPARTURES: DepartureRow[] = [
  {
    id: "ICE-594",
    trainClass: "ICE",
    number: "594",
    depTime: "14:28",
    delayMin: 4,
    destination: "München Hbf",
    via: ["Mannheim Hbf", "Stuttgart Hbf", "Ulm Hbf", "Augsburg Hbf"],
    platform: "Gl. 7",
    occupancy: { zh: "中等客流 · 1 等座余票充足", en: "Moderate load · 1st class seats open" },
  },
  {
    id: "ICE-772",
    trainClass: "ICE",
    number: "772",
    depTime: "14:34",
    delayMin: 0,
    destination: "Berlin Hbf (tief)",
    via: ["Fulda", "Kassel-Wilhelmshöhe", "Göttingen", "Braunschweig"],
    platform: "Gl. 9",
    occupancy: { zh: "较高客流 · 建议提前选座", en: "High demand · Seat reservation advised" },
  },
  {
    id: "IC-2024",
    trainClass: "IC",
    number: "2024",
    depTime: "14:41",
    delayMin: 12,
    destination: "Hamburg-Altona",
    via: ["Gießen", "Marburg", "Hannover Hbf", "Hamburg Hbf"],
    platform: "Gl. 14",
    platformChanged: true,
    occupancy: { zh: "股道临时变更至 Gl. 14", en: "Platform reassigned to Gl. 14" },
  },
  {
    id: "RE-4112",
    trainClass: "RE",
    number: "4112",
    depTime: "14:46",
    delayMin: 0,
    destination: "Mannheim Hbf",
    via: ["Darmstadt Hbf", "Bensheim", "Weinheim"],
    platform: "Gl. 12",
    occupancy: { zh: "宽松客流 · 配备无障碍低地板车厢", en: "Low load · Step-free regional coach" },
  },
  {
    id: "S-8",
    trainClass: "S",
    number: "8",
    depTime: "14:50",
    delayMin: 2,
    destination: "Wiesbaden Hbf",
    via: ["Frankfurt Flughafen", "Mainz Hbf"],
    platform: "Gl. 103",
    occupancy: { zh: "机场快线 · 每 15 分钟一班", en: "Airport shuttle · Every 15 minutes" },
  },
];

export default function DeutscheBahnWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [classFilter, setClassFilter] = React.useState<"ALL" | DbxTrainClass>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("ICE-594");
  const [refreshing, setRefreshing] = React.useState(false);

  const visible = DEPARTURES.filter((row) => {
    if (classFilter !== "ALL" && row.trainClass !== classFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      row.destination.toLowerCase().includes(q) ||
      row.id.toLowerCase().includes(q) ||
      row.platform.toLowerCase().includes(q) ||
      row.via.some((s) => s.toLowerCase().includes(q))
    );
  });

  const activeTrain = visible.find((r) => r.id === selectedId) ?? visible[0] ?? DEPARTURES[0];

  const handleReset = () => {
    setClassFilter("ALL");
    setQuery("");
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Station Board Header */}
        <DbxCard pulseBar className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <EuroRailMark className="h-7 w-7" />
              <div>
                <h1 className="text-base font-extrabold text-[var(--dbx-ink)]">
                  Frankfurt (Main) Hbf · {isZh ? "实时出发大屏" : "Live Departure Board"}
                </h1>
                <p className="text-xs text-[var(--dbx-ink-muted)]">
                  {isZh
                    ? `当前显示 ${visible.length} / ${DEPARTURES.length} 班即将发车列车`
                    : `Showing ${visible.length} of ${DEPARTURES.length} upcoming departures`}
                </p>
              </div>
            </div>
            <DbxButton variant="outline" size="sm" loading={refreshing} onClick={handleRefresh}>
              <RefreshCw size={13} />
              <span>{isZh ? "刷新大屏" : "Refresh Board"}</span>
            </DbxButton>
          </div>
        </DbxCard>

        {/* Train Class Filters + Destination Search */}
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
                  {cls === "ALL" ? (isZh ? "全部车种" : "All Trains") : cls}
                </button>
              ))}
            </div>

            <div className="relative min-w-0 flex-1 sm:max-w-[250px]">
              <Search
                size={14}
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--dbx-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索终点站、途经站或站台…" : "Search destination, via, Gl.…"}
                aria-label={isZh ? "搜索出发列车" : "Search station departures"}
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

        {/* Split Departure Table + Stop Sequence Inspector */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <DbxCard>
              {visible.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <SlidersHorizontal size={22} className="text-[var(--dbx-ink-muted)]" />
                  <div>
                    <div className="text-sm font-bold text-[var(--dbx-ink)]">
                      {isZh ? "未找到符合条件的出发车次" : "No Matching Station Departures"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--dbx-ink-muted)]">
                      {isZh
                        ? "请调整车种过滤或车站搜索词，或一键重置恢复完整大屏时刻表。"
                        : "Adjust your train-class filter or query, or reset to restore the live departure board."}
                    </p>
                  </div>
                  <DbxButton variant="primary" size="sm" onClick={handleReset}>
                    <RotateCcw size={13} />
                    <span>{isZh ? "重置大屏筛选" : "Reset Board Filters"}</span>
                  </DbxButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--dbx-border)] bg-[var(--dbx-bg-elevated)] text-[11px] font-bold text-[var(--dbx-ink-muted)]">
                        <th className="px-4 py-3">{isZh ? "发车时刻" : "Time"}</th>
                        <th className="px-4 py-3">{isZh ? "车次" : "Train"}</th>
                        <th className="px-4 py-3">{isZh ? "终到与途经" : "Destination & Via"}</th>
                        <th className="px-4 py-3 text-right">{isZh ? "站台" : "Platform"}</th>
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
                              <div className="dbx-tabular font-mono text-sm font-bold text-[var(--dbx-ink)]">
                                {row.depTime}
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
                              <div className="mt-0.5 text-[11px] text-[var(--dbx-ink-muted)]">
                                {row.via.slice(0, 3).join(" · ")}
                              </div>
                            </td>
                            <td className="px-4 py-3 text-right">
                              <DbxPlatformBadge
                                platform={row.platform}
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
          </div>

          {/* Stop Sequence Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <DbxCard pulseBar className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <DbxTrainClassPill
                  trainClass={activeTrain.trainClass}
                  number={activeTrain.number}
                />
                <DbxPlatformBadge
                  platform={activeTrain.platform}
                  changed={activeTrain.platformChanged}
                />
              </div>

              <div>
                <div className="text-base font-extrabold text-[var(--dbx-ink)]">
                  → {activeTrain.destination}
                </div>
                <div className="mt-1 flex items-center gap-2 font-mono text-xs">
                  <span className="dbx-tabular font-bold">{activeTrain.depTime}</span>
                  <DbxDelayBadge delayMin={activeTrain.delayMin} locale={locale} />
                </div>
              </div>

              <div className="space-y-2 border-y border-[var(--dbx-border)] py-3.5">
                <div className="text-[11px] font-bold tracking-[0.05em] text-[var(--dbx-ink-muted)] uppercase">
                  {isZh ? "沿途停靠站序" : "STOPPING SEQUENCE"}
                </div>
                <ol className="space-y-2 text-xs">
                  {["Frankfurt (Main) Hbf", ...activeTrain.via, activeTrain.destination].map(
                    (stop, idx, arr) => (
                      <li key={stop} className="flex items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor:
                              idx === 0 || idx === arr.length - 1
                                ? "var(--dbx-pulse-bar)"
                                : "var(--dbx-border-strong)",
                          }}
                          className="h-2 w-2 shrink-0 rounded-full"
                        />
                        <span
                          className={
                            idx === 0 || idx === arr.length - 1
                              ? "font-bold text-[var(--dbx-ink)]"
                              : "text-[var(--dbx-ink-secondary)]"
                          }
                        >
                          {stop}
                        </span>
                      </li>
                    )
                  )}
                </ol>
              </div>

              <p className="text-xs font-medium text-[var(--dbx-ink-secondary)]">
                {isZh ? activeTrain.occupancy.zh : activeTrain.occupancy.en}
              </p>
            </DbxCard>
          </div>
        </div>
      </div>
    </div>
  );
}
