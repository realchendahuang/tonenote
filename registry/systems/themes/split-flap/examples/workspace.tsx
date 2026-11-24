import { Plane, Radio, RefreshCw, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  FlapButton,
  FlapCabinet,
  FlapIcon,
  FlapInput,
  FlapSegmentTabs,
  FlapStatusLamp,
  FlapTerminalMark,
  SplitFlapWord,
  type FlapLocale,
  type FlapTone,
} from "../primitives";

type FlightStatus = "boarding" | "ontime" | "delayed" | "scheduled";
type FilterTab = "all" | FlightStatus;

interface FlightRecord {
  id: string;
  time: string;
  flight: string;
  destination: string;
  cityZh: string;
  concourse: "A" | "B" | "C";
  gate: string;
  aircraft: string;
  status: FlightStatus;
}

const INITIAL_FLIGHTS: FlightRecord[] = [
  {
    id: "sl-402",
    time: "09:45",
    flight: "SL-402",
    destination: "TOKYO HND",
    cityZh: "东京羽田",
    concourse: "B",
    gate: "B14",
    aircraft: "A350-900",
    status: "boarding",
  },
  {
    id: "av-118",
    time: "10:15",
    flight: "AV-118",
    destination: "ZURICH   ",
    cityZh: "苏黎世",
    concourse: "A",
    gate: "A06",
    aircraft: "B787-9",
    status: "ontime",
  },
  {
    id: "cr-804",
    time: "10:40",
    flight: "CR-804",
    destination: "MILAN MXP",
    cityZh: "米兰马尔彭萨",
    concourse: "C",
    gate: "C09",
    aircraft: "A330-300",
    status: "delayed",
  },
  {
    id: "sl-219",
    time: "11:05",
    flight: "SL-219",
    destination: "SINGAPORE",
    cityZh: "新加坡樟宜",
    concourse: "B",
    gate: "B02",
    aircraft: "A350-1000",
    status: "scheduled",
  },
  {
    id: "av-304",
    time: "11:30",
    flight: "AV-304",
    destination: "VIENNA   ",
    cityZh: "维也纳",
    concourse: "A",
    gate: "A11",
    aircraft: "B777-300",
    status: "boarding",
  },
];

const STATUS_FLAP: Record<FlightStatus, { code: string; tone: FlapTone; zh: string; en: string }> =
  {
    boarding: { code: "BOARDING", tone: "emerald", zh: "正在登机", en: "BOARDING" },
    ontime: { code: "ON TIME ", tone: "yellow", zh: "准点", en: "ON TIME" },
    delayed: { code: "DELAYED ", tone: "coral", zh: "延误候命", en: "DELAYED" },
    scheduled: { code: "SCHEDULD", tone: "white", zh: "计划起飞", en: "SCHEDULED" },
  };

const GATE_OPTIONS = ["A06", "A11", "B02", "B14", "C09", "C12"];

export default function SplitFlapWorkspace({ locale = "zh" }: { locale?: FlapLocale }) {
  const isZh = locale === "zh";
  const [flights, setFlights] = React.useState<FlightRecord[]>(INITIAL_FLIGHTS);
  const [filter, setFilter] = React.useState<FilterTab>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("sl-402");
  const [flipWave, setFlipWave] = React.useState(1);

  const visibleFlights = flights.filter((f) => {
    if (filter !== "all" && f.status !== filter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      f.flight.toLowerCase().includes(q) ||
      f.destination.toLowerCase().includes(q) ||
      f.cityZh.toLowerCase().includes(q) ||
      f.gate.toLowerCase().includes(q)
    );
  });

  const selectedFlight =
    flights.find((f) => f.id === selectedId) ?? visibleFlights[0] ?? flights[0];

  const updateSelected = (patch: Partial<Pick<FlightRecord, "gate" | "status">>) => {
    setFlights((prev) => prev.map((f) => (f.id === selectedFlight.id ? { ...f, ...patch } : f)));
    setFlipWave((w) => w + 1);
  };

  const resetScheduleFilters = () => {
    setFilter("all");
    setQuery("");
  };

  return (
    <div className="flp-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Console Header */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--flp-rule)] pb-5">
          <div className="flex items-center gap-3">
            <FlapTerminalMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                {isZh
                  ? "SOLARI TERMINAL 04 · 航班与登机口调度"
                  : "SOLARI TERMINAL 04 · FLIGHT & GATE SCHEDULE"}
              </div>
              <h1 className="flp-display text-xl font-bold uppercase text-[var(--flp-ink)] sm:text-2xl">
                {isZh ? "实时机械翻牌时刻表总控台" : "Live Departure Timetable & Gate Dispatch"}
              </h1>
            </div>
          </div>

          <FlapButton size="sm" variant="yellow" onClick={() => setFlipWave((w) => w + 1)}>
            <FlapIcon icon={RefreshCw} size="xs" />
            <span>{isZh ? "刷新全部翻牌" : "Refresh Board"}</span>
          </FlapButton>
        </header>

        {/* Filter Bar */}
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <FlapSegmentTabs
            value={filter}
            onChange={setFilter}
            items={[
              { id: "all", label: isZh ? "全部" : "ALL", count: flights.length },
              { id: "boarding", label: isZh ? "登机中" : "BOARDING" },
              { id: "ontime", label: isZh ? "准点" : "ON TIME" },
              { id: "delayed", label: isZh ? "延误" : "DELAYED" },
            ]}
          />
          <div className="w-full min-w-0 md:w-72">
            <FlapInput
              mono
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                isZh ? "搜索航班/目的地/登机口 (SL-402)..." : "Filter flight, city, or gate..."
              }
              aria-label={isZh ? "筛选航班时刻表" : "Filter flight timetable"}
            />
          </div>
        </div>

        {/* Timetable Cabinet + Right Dispatch Deck */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Departure Board Table */}
          <div className="min-w-0 lg:col-span-8">
            {visibleFlights.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--flp-bg-surface)",
                  borderColor: "var(--flp-rule)",
                  borderRadius: "var(--flp-radius-bay)",
                }}
                className="space-y-4 border p-8 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--flp-cabinet-bezel)",
                    borderColor: "var(--flp-tile-border)",
                  }}
                  className="mx-auto flex h-12 w-12 items-center justify-center rounded-[4px] border text-[var(--flp-tile-yellow)]"
                >
                  <FlapIcon icon={Search} size="md" />
                </div>
                <div className="space-y-1">
                  <h2 className="flp-display text-lg font-bold uppercase text-[var(--flp-ink)]">
                    {isZh ? "未检索到匹配的离港航班" : "NO DEPARTURES MATCH FILTER"}
                  </h2>
                  <p className="text-xs text-[var(--flp-ink-secondary)]">
                    {isZh
                      ? "当前状态筛选或关键词没有对应航班记录。点击下方按钮立即恢复四号航站完整时刻表。"
                      : "No flights match the current status tab or search term. Reset filters to restore the full Terminal 04 schedule."}
                  </p>
                </div>
                <div className="flex justify-center">
                  <FlapButton variant="yellow" size="sm" onClick={resetScheduleFilters}>
                    <FlapIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "重置航班筛选" : "Reset Schedule Filters"}</span>
                  </FlapButton>
                </div>
              </div>
            ) : (
              <FlapCabinet
                title={
                  isZh
                    ? `LIVE TIMETABLE · ${visibleFlights.length} 班离港`
                    : `LIVE TIMETABLE · ${visibleFlights.length} FLIGHTS`
                }
                rightMeta={
                  <span style={{ color: "var(--flp-tile-yellow)" }}>
                    {isZh ? "点击任意行派发登机口" : "SELECT ROW TO DISPATCH"}
                  </span>
                }
              >
                <div className="overflow-x-auto pb-1">
                  <div className="min-w-[590px] space-y-2">
                    {visibleFlights.map((f) => {
                      const active = f.id === selectedFlight.id;
                      const st = STATUS_FLAP[f.status];
                      return (
                        <button
                          key={f.id}
                          type="button"
                          onClick={() => setSelectedId(f.id)}
                          style={{
                            backgroundColor: active ? "rgba(245, 197, 24, 0.1)" : "transparent",
                            borderColor: active
                              ? "var(--flp-tile-yellow)"
                              : "var(--flp-tile-border)",
                          }}
                          className="flp-transition grid w-full cursor-pointer grid-cols-12 items-center gap-2 rounded-[3px] border px-2.5 py-2 text-left hover:border-[var(--flp-tile-pin)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                        >
                          <div className="col-span-2">
                            <SplitFlapWord
                              text={f.time}
                              length={5}
                              tone="yellow"
                              size="xs"
                              cycleKey={flipWave}
                              staggerMs={18}
                            />
                          </div>
                          <div className="col-span-2">
                            <SplitFlapWord
                              text={f.flight}
                              length={6}
                              tone="white"
                              size="xs"
                              cycleKey={flipWave}
                              staggerMs={18}
                            />
                          </div>
                          <div className="col-span-4">
                            <SplitFlapWord
                              text={f.destination}
                              length={9}
                              tone="white"
                              size="xs"
                              cycleKey={flipWave}
                              staggerMs={16}
                            />
                          </div>
                          <div className="col-span-1">
                            <SplitFlapWord
                              text={f.gate}
                              length={3}
                              tone="yellow"
                              size="xs"
                              cycleKey={flipWave}
                              staggerMs={18}
                            />
                          </div>
                          <div className="col-span-3 flex justify-end">
                            <SplitFlapWord
                              text={st.code}
                              length={8}
                              tone={st.tone}
                              size="xs"
                              cycleKey={flipWave}
                              staggerMs={18}
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </FlapCabinet>
            )}
          </div>

          {/* Right Gate Dispatch Inspector */}
          <aside className="min-w-0 lg:col-span-4">
            <div
              style={{
                backgroundColor: "var(--flp-bg-elevated)",
                borderColor: "var(--flp-rule)",
                borderRadius: "var(--flp-radius-bay)",
              }}
              className="space-y-5 border p-5"
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flp-mono flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-yellow-text)]">
                    <FlapIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "登机口调度检视" : "GATE DISPATCH INSPECTOR"}</span>
                  </div>
                  <h2 className="flp-display mt-1 text-xl font-bold uppercase text-[var(--flp-ink)]">
                    {`${selectedFlight.flight} · ${isZh ? selectedFlight.cityZh : selectedFlight.destination.trim()}`}
                  </h2>
                </div>
                <FlapStatusLamp
                  status={selectedFlight.status}
                  label={
                    isZh
                      ? STATUS_FLAP[selectedFlight.status].zh
                      : STATUS_FLAP[selectedFlight.status].en
                  }
                  blink={selectedFlight.status === "boarding"}
                />
              </div>

              <FlapCabinet title="ACTIVE GATE FLAP">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <SplitFlapWord
                    text={selectedFlight.gate}
                    length={3}
                    tone="yellow"
                    size="md"
                    cycleKey={flipWave}
                  />
                  <SplitFlapWord
                    text={STATUS_FLAP[selectedFlight.status].code}
                    length={8}
                    tone={STATUS_FLAP[selectedFlight.status].tone}
                    size="sm"
                    cycleKey={flipWave}
                  />
                </div>
              </FlapCabinet>

              {/* Reassign Gate */}
              <div className="space-y-2">
                <div className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                  {isZh ? "改派登机口（即时触发翻牌）" : "REASSIGN GATE (TRIGGERS FLIP)"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {GATE_OPTIONS.map((gate) => (
                    <button
                      key={gate}
                      type="button"
                      onClick={() => updateSelected({ gate })}
                      style={{
                        backgroundColor:
                          selectedFlight.gate === gate
                            ? "var(--flp-yellow-fill)"
                            : "var(--flp-bg-surface)",
                        color:
                          selectedFlight.gate === gate ? "var(--flp-on-yellow)" : "var(--flp-ink)",
                        borderColor:
                          selectedFlight.gate === gate ? "var(--flp-yellow)" : "var(--flp-rule)",
                      }}
                      className="flp-mono flp-transition cursor-pointer rounded-[3px] border py-1.5 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--flp-yellow)]"
                    >
                      {gate}
                    </button>
                  ))}
                </div>
              </div>

              {/* Flip Status Lamp */}
              <div className="space-y-2">
                <div className="flp-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--flp-ink-muted)]">
                  {isZh ? "切换航班翻牌状态" : "UPDATE FLIGHT STATUS FLAP"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(["boarding", "ontime", "delayed", "scheduled"] as FlightStatus[]).map((st) => (
                    <FlapButton
                      key={st}
                      size="sm"
                      variant={selectedFlight.status === st ? "yellow" : "outline"}
                      onClick={() => updateSelected({ status: st })}
                    >
                      <span>{isZh ? STATUS_FLAP[st].zh : STATUS_FLAP[st].en}</span>
                    </FlapButton>
                  ))}
                </div>
              </div>

              <div className="flp-mono flex items-center justify-between border-t border-[var(--flp-rule)] pt-3 text-[11px] text-[var(--flp-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <FlapIcon icon={Plane} size="xs" />
                  <span>{selectedFlight.aircraft}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <FlapIcon icon={Radio} size="xs" />
                  <span>{`BAY ${selectedFlight.concourse}04`}</span>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
