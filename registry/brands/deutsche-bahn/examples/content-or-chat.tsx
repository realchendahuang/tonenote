import * as React from "react";
import { ArrowLeftRight, CheckCircle2, Clock, Users } from "lucide-react";
import {
  DbxButton,
  DbxCard,
  DbxDelayBadge,
  DbxPlatformBadge,
  DbxSwitch,
  type DbxTrainClass,
  DbxTrainClassPill,
  EuroRailMark,
} from "../primitives";

interface RailItinerary {
  id: string;
  dep: string;
  arr: string;
  duration: string;
  transfers: number;
  delayMin: number;
  platform: string;
  legs: Array<{ cls: DbxTrainClass; num: string; segment: string }>;
  secondClassEur: number;
  firstClassEur: number;
  loadLevel: { zh: string; en: string };
}

const ITINERARIES: RailItinerary[] = [
  {
    id: "CONN-1",
    dep: "14:28",
    arr: "17:42",
    duration: "3h 14m",
    transfers: 0,
    delayMin: 4,
    platform: "Gl. 7",
    legs: [{ cls: "ICE", num: "594", segment: "Frankfurt Hbf → München Hbf" }],
    secondClassEur: 49.9,
    firstClassEur: 89.9,
    loadLevel: { zh: "中等客流", en: "Moderate load" },
  },
  {
    id: "CONN-2",
    dep: "14:54",
    arr: "18:20",
    duration: "3h 26m",
    transfers: 1,
    delayMin: 0,
    platform: "Gl. 9",
    legs: [
      { cls: "ICE", num: "772", segment: "Frankfurt Hbf → Mannheim Hbf" },
      { cls: "ICE", num: "611", segment: "Mannheim Hbf → München Hbf (14 min)" },
    ],
    secondClassEur: 37.9,
    firstClassEur: 74.9,
    loadLevel: { zh: "宽松客流", en: "Low load" },
  },
  {
    id: "CONN-3",
    dep: "15:18",
    arr: "18:32",
    duration: "3h 14m",
    transfers: 0,
    delayMin: 0,
    platform: "Gl. 6",
    legs: [{ cls: "ICE", num: "596", segment: "Frankfurt Hbf → München Hbf" }],
    secondClassEur: 55.9,
    firstClassEur: 95.9,
    loadLevel: { zh: "较高客流", en: "High demand" },
  },
];

export default function DeutscheBahnJourneyPlannerExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [fromCity, setFromCity] = React.useState("Frankfurt (Main) Hbf");
  const [toCity, setToCity] = React.useState("München Hbf");
  const [directOnly, setDirectOnly] = React.useState(false);
  const [firstClass, setFirstClass] = React.useState(false);
  const [bookedId, setBookedId] = React.useState<string | null>(null);

  const options = directOnly ? ITINERARIES.filter((c) => c.transfers === 0) : ITINERARIES;

  const handleSwap = () => {
    setFromCity(toCity);
    setToCity(fromCity);
    setBookedId(null);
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
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Planner Header & Route Bar */}
        <DbxCard pulseBar className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <EuroRailMark className="h-7 w-7" />
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[var(--dbx-pulse-ink)] uppercase">
                  {isZh ? "跨城联程换乘规划器" : "INTERCITY RAIL CONNECTION PLANNER"}
                </div>
                <h1 className="text-base font-extrabold text-[var(--dbx-ink)] sm:text-lg">
                  {fromCity} → {toCity}
                </h1>
              </div>
            </div>
            <DbxButton variant="outline" size="sm" onClick={handleSwap}>
              <ArrowLeftRight size={13} />
              <span>{isZh ? "往返方向互换" : "Reverse Route"}</span>
            </DbxButton>
          </div>

          <div className="flex flex-wrap items-center gap-5 border-t border-[var(--dbx-border)] pt-3.5 text-xs">
            <div className="flex items-center gap-2.5">
              <DbxSwitch
                checked={directOnly}
                onChange={setDirectOnly}
                label={isZh ? "仅显示直达列车" : "Direct connections only"}
              />
              <span className="font-semibold text-[var(--dbx-ink)]">
                {isZh ? "仅看直达列车 (0 次换乘)" : "Direct trains only (0 transfers)"}
              </span>
            </div>
            <div className="flex items-center gap-2.5">
              <DbxSwitch
                checked={firstClass}
                onChange={setFirstClass}
                label={isZh ? "切换 1 等座票价" : "Show 1st class fares"}
              />
              <span className="font-semibold text-[var(--dbx-ink)]">
                {isZh ? "1 等座静音车厢" : "1st Class Quiet Zone"}
              </span>
            </div>
          </div>
        </DbxCard>

        {/* Connection Results */}
        <div className="space-y-3.5">
          {options.map((conn) => {
            const fare = firstClass ? conn.firstClassEur : conn.secondClassEur;
            const isBooked = bookedId === conn.id;
            return (
              <DbxCard key={conn.id} className="dbx-arrive p-5">
                <div className="flex flex-wrap items-center justify-between gap-4">
                  <div className="min-w-0 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="dbx-tabular font-mono text-xl font-extrabold text-[var(--dbx-ink)]">
                        {conn.dep} — {conn.arr}
                      </span>
                      <DbxDelayBadge delayMin={conn.delayMin} locale={locale} />
                      <DbxPlatformBadge platform={conn.platform} />
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      {conn.legs.map((leg, i) => (
                        <React.Fragment key={leg.num}>
                          {i > 0 ? (
                            <span className="font-mono text-xs text-[var(--dbx-ink-muted)]">→</span>
                          ) : null}
                          <DbxTrainClassPill trainClass={leg.cls} number={leg.num} />
                        </React.Fragment>
                      ))}
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-[var(--dbx-ink-secondary)]">
                        <Clock size={13} />
                        {conn.duration} ·{" "}
                        {conn.transfers === 0
                          ? isZh
                            ? "直达"
                            : "Direct"
                          : isZh
                            ? `${conn.transfers} 次换乘`
                            : `${conn.transfers} transfer`}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs text-[var(--dbx-ink-muted)]">
                        <Users size={13} />
                        {isZh ? conn.loadLevel.zh : conn.loadLevel.en}
                      </span>
                    </div>

                    <div className="space-y-1 text-xs text-[var(--dbx-ink-muted)]">
                      {conn.legs.map((leg) => (
                        <div key={leg.segment}>
                          {leg.cls} {leg.num}: {leg.segment}
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-col items-end gap-2">
                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-[var(--dbx-ink-muted)]">
                        {firstClass ? "1. Klasse" : "2. Klasse · Super Sparpreis"}
                      </div>
                      <div className="dbx-tabular font-mono text-2xl font-extrabold text-[var(--dbx-ink)]">
                        €{fare.toFixed(2)}
                      </div>
                    </div>

                    {isBooked ? (
                      <div
                        role="status"
                        style={{
                          backgroundColor: "var(--dbx-ontime-soft)",
                          color: "var(--dbx-ontime-ink)",
                          borderRadius: "var(--dbx-radius-sm)",
                        }}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                      >
                        <CheckCircle2 size={14} />
                        <span>{isZh ? "已锁定座位" : "Seat Reserved"}</span>
                      </div>
                    ) : (
                      <DbxButton variant="primary" size="sm" onClick={() => setBookedId(conn.id)}>
                        <span>{isZh ? "选择该联程方案" : "Select Connection"}</span>
                      </DbxButton>
                    )}
                  </div>
                </div>
              </DbxCard>
            );
          })}
        </div>
      </div>
    </div>
  );
}
