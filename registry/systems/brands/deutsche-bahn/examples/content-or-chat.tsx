import {
  ArrowLeftRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Footprints,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  DbxButton,
  DbxCard,
  DbxDelayBadge,
  DbxHeader,
  DbxInfotext,
  type DbxOccupancyLevel,
  DbxOccupancyMeter,
  DbxPlatformBadge,
  DbxSwitch,
  type DbxTrainClass,
  DbxTrainClassPill,
} from "../primitives";

interface JourneyLeg {
  cls: DbxTrainClass;
  num: string;
  from: string;
  to: string;
  dep: string;
  arr: string;
  platformOut: string;
  platformIn: string;
  transferWalkMin?: number;
}

interface RailItinerary {
  id: string;
  dep: string;
  arr: string;
  duration: string;
  transfers: number;
  delayMin: number;
  platform: string;
  legs: JourneyLeg[];
  superSparEur: number;
  sparEur: number;
  flexEur: number;
  occupancy: DbxOccupancyLevel;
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
    legs: [
      {
        cls: "ICE",
        num: "594",
        from: "Frankfurt (Main) Hbf",
        to: "München Hbf",
        dep: "14:28",
        arr: "17:42",
        platformOut: "Gl. 7",
        platformIn: "Gl. 18",
      },
    ],
    superSparEur: 39.9,
    sparEur: 49.9,
    flexEur: 124.0,
    occupancy: "medium",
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
      {
        cls: "ICE",
        num: "772",
        from: "Frankfurt (Main) Hbf",
        to: "Mannheim Hbf",
        dep: "14:54",
        arr: "15:32",
        platformOut: "Gl. 9",
        platformIn: "Gl. 3",
        transferWalkMin: 14,
      },
      {
        cls: "ICE",
        num: "611",
        from: "Mannheim Hbf",
        to: "München Hbf",
        dep: "15:46",
        arr: "18:20",
        platformOut: "Gl. 5",
        platformIn: "Gl. 20",
      },
    ],
    superSparEur: 29.9,
    sparEur: 37.9,
    flexEur: 118.0,
    occupancy: "low",
  },
  {
    id: "CONN-3",
    dep: "15:18",
    arr: "18:32",
    duration: "3h 14m",
    transfers: 0,
    delayMin: 0,
    platform: "Gl. 6",
    legs: [
      {
        cls: "ICE",
        num: "596",
        from: "Frankfurt (Main) Hbf",
        to: "München Hbf",
        dep: "15:18",
        arr: "18:32",
        platformOut: "Gl. 6",
        platformIn: "Gl. 16",
      },
    ],
    superSparEur: 45.9,
    sparEur: 55.9,
    flexEur: 124.0,
    occupancy: "high",
  },
];

type FareTier = "super" | "spar" | "flex";
type SeatZone = "quiet" | "table" | "window";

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
  const [bahncard, setBahncard] = React.useState<"none" | "bc25" | "bc50">("bc25");
  const [expandedId, setExpandedId] = React.useState<string>("CONN-2");
  const [fareTier, setFareTier] = React.useState<FareTier>("spar");
  const [seatZone, setSeatZone] = React.useState<SeatZone>("quiet");
  const [bookedId, setBookedId] = React.useState<string | null>(null);

  const options = directOnly ? ITINERARIES.filter((c) => c.transfers === 0) : ITINERARIES;

  const computeFare = (conn: RailItinerary, tier: FareTier) => {
    const base =
      tier === "super" ? conn.superSparEur : tier === "spar" ? conn.sparEur : conn.flexEur;
    const classMult = firstClass ? 1.62 : 1;
    // Authentic DB rule: BC50 gives 50% off Flexpreis, 25% off Sparpreis
    const bcMult =
      bahncard === "bc50" ? (tier === "flex" ? 0.5 : 0.75) : bahncard === "bc25" ? 0.75 : 1;
    return (base * classMult * bcMult).toFixed(2);
  };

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
      className="min-h-full w-full overflow-x-hidden"
    >
      <DbxHeader locale={locale} activeNav="sparpreis" />

      <div className="mx-auto max-w-5xl space-y-5 px-4 py-5 sm:px-6">
        {/* Planner Header & Route Bar */}
        <DbxCard pulseBar className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.06em] text-[var(--dbx-pulse-ink)] uppercase">
                {isZh ? "跨城联程规划与三档票价矩阵" : "INTERCITY PLANNER & 3-TIER FARE MATRIX"}
              </div>
              <h1
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-lg font-extrabold text-[var(--dbx-ink)] sm:text-xl"
              >
                {fromCity} → {toCity}
              </h1>
            </div>
            <DbxButton variant="outline" size="sm" onClick={handleSwap}>
              <ArrowLeftRight size={13} />
              <span>{isZh ? "往返方向互换" : "Reverse Route"}</span>
            </DbxButton>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--dbx-border)] pt-3.5 text-xs">
            <div className="flex flex-wrap items-center gap-5">
              <div className="flex items-center gap-2.5">
                <DbxSwitch
                  checked={directOnly}
                  onChange={setDirectOnly}
                  label={isZh ? "仅显示直达列车" : "Direct connections only"}
                />
                <span className="font-semibold text-[var(--dbx-ink)]">
                  {isZh ? "仅直达 (0 换乘)" : "Direct only"}
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <DbxSwitch
                  checked={firstClass}
                  onChange={setFirstClass}
                  label={isZh ? "切换 1 等座" : "Show 1st class fares"}
                />
                <span className="font-semibold text-[var(--dbx-ink)]">
                  {isZh ? "1. Klasse 头等座" : "1. Klasse First Class"}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "none", label: isZh ? "原价" : "No Card" },
                  { id: "bc25", label: "BahnCard 25" },
                  { id: "bc50", label: "BahnCard 50" },
                ] as const
              ).map((card) => (
                <button
                  key={card.id}
                  type="button"
                  onClick={() => setBahncard(card.id)}
                  style={{
                    backgroundColor:
                      bahncard === card.id ? "var(--dbx-platform-bg)" : "var(--dbx-bg-elevated)",
                    color:
                      bahncard === card.id ? "var(--dbx-platform-fg)" : "var(--dbx-ink-secondary)",
                    borderColor:
                      bahncard === card.id ? "var(--dbx-platform-bg)" : "var(--dbx-border)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="dbx-motion cursor-pointer border px-2.5 py-1 text-[11px] font-bold"
                >
                  {card.label}
                </button>
              ))}
            </div>
          </div>
        </DbxCard>

        {/* Connection Results with Expandable Multi-Leg Timeline & 3-Tier DB Fare Matrix */}
        <div className="space-y-4">
          {options.map((conn) => {
            const isExpanded = expandedId === conn.id;
            const isBooked = bookedId === conn.id;
            return (
              <DbxCard key={conn.id} className="dbx-arrive overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-4 p-5">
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
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--dbx-ink-secondary)]">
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
                      <DbxOccupancyMeter level={conn.occupancy} locale={locale} />
                    </div>
                  </div>

                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <div className="text-[11px] font-semibold text-[var(--dbx-ink-muted)]">
                        {firstClass ? "1. Klasse" : "2. Klasse"} · {isZh ? "起价" : "from"}
                      </div>
                      <div className="dbx-tabular font-mono text-2xl font-extrabold text-[var(--dbx-ink)]">
                        €{computeFare(conn, "super")}
                      </div>
                    </div>

                    <DbxButton
                      variant={isExpanded ? "secondary" : "primary"}
                      size="sm"
                      onClick={() => setExpandedId(isExpanded ? "" : conn.id)}
                    >
                      <span>
                        {isExpanded ? (isZh ? "收起详情" : "Hide") : isZh ? "票价与中转" : "Fares"}
                      </span>
                      {isExpanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                    </DbxButton>
                  </div>
                </div>

                {isExpanded ? (
                  <div
                    style={{
                      backgroundColor: "var(--dbx-bg-elevated)",
                      borderColor: "var(--dbx-border)",
                    }}
                    className="space-y-5 border-t p-5"
                  >
                    {/* Multi-leg transfer breakdown */}
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-bold tracking-[0.06em] text-[var(--dbx-ink-muted)] uppercase">
                        {isZh ? "分段时刻与站台换乘" : "LEG BREAKDOWN & TRANSFER WALK"}
                      </div>
                      {conn.legs.map((leg, idx) => (
                        <div key={leg.num} className="space-y-2">
                          <div
                            style={{
                              backgroundColor: "var(--dbx-bg-surface)",
                              borderColor: "var(--dbx-border)",
                              borderRadius: "var(--dbx-radius-sm)",
                            }}
                            className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-xs"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <DbxTrainClassPill trainClass={leg.cls} number={leg.num} />
                              <span className="dbx-tabular font-mono font-bold text-[var(--dbx-ink)]">
                                {leg.dep} {leg.from}
                              </span>
                              <span className="text-[var(--dbx-ink-muted)]">→</span>
                              <span className="dbx-tabular font-mono font-bold text-[var(--dbx-ink)]">
                                {leg.arr} {leg.to}
                              </span>
                            </div>
                            <span className="font-mono text-[11px] text-[var(--dbx-ink-muted)]">
                              {leg.platformOut} → {leg.platformIn}
                            </span>
                          </div>

                          {leg.transferWalkMin && idx < conn.legs.length - 1 ? (
                            <div className="flex items-center gap-2 pl-4 text-xs font-semibold text-[var(--dbx-info-ink)]">
                              <Footprints size={14} />
                              <span>
                                {isZh
                                  ? `站内中转步行约 ${leg.transferWalkMin} 分钟（${leg.platformIn} → ${conn.legs[idx + 1]?.platformOut}，安全衔接充足）`
                                  : `Transfer walk ${leg.transferWalkMin} min (${leg.platformIn} → ${conn.legs[idx + 1]?.platformOut}, comfortable margin)`}
                              </span>
                            </div>
                          ) : null}
                        </div>
                      ))}
                    </div>

                    {/* Authentic 3-Tier DB Fare Matrix */}
                    <div className="space-y-2.5">
                      <div className="text-[11px] font-bold tracking-[0.06em] text-[var(--dbx-ink-muted)] uppercase">
                        {isZh ? "选择德铁三档票价方案" : "SELECT DB FARE TIER"}
                      </div>
                      <div className="grid gap-3 md:grid-cols-3">
                        {(
                          [
                            {
                              id: "super" as const,
                              name: "Super Sparpreis",
                              desc: isZh
                                ? "限乘指定车次 · 不可退改 · 最低优惠"
                                : "Train-specific · Non-refundable · Lowest fare",
                            },
                            {
                              id: "spar" as const,
                              name: "Sparpreis",
                              desc: isZh
                                ? "限乘指定车次 · 发车前可享代金券退改"
                                : "Train-specific · Voucher refund before departure",
                            },
                            {
                              id: "flex" as const,
                              name: "Flexpreis",
                              desc: isZh
                                ? "当日任意同路线车次通乘 · 含市内接驳 City-Ticket"
                                : "Any train on route · Includes local City-Ticket",
                            },
                          ] as const
                        ).map((tier) => {
                          const active = fareTier === tier.id;
                          return (
                            <button
                              key={tier.id}
                              type="button"
                              onClick={() => {
                                setFareTier(tier.id);
                                setBookedId(null);
                              }}
                              style={{
                                backgroundColor: active
                                  ? "var(--dbx-pulse-soft)"
                                  : "var(--dbx-bg-surface)",
                                borderColor: active ? "var(--dbx-pulse-bar)" : "var(--dbx-border)",
                                borderRadius: "var(--dbx-radius-sm)",
                              }}
                              className="dbx-motion cursor-pointer space-y-1.5 border p-3.5 text-left"
                            >
                              <div className="flex items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-[var(--dbx-ink)]">
                                  {tier.name}
                                </span>
                                <span className="dbx-tabular font-mono text-base font-extrabold text-[var(--dbx-pulse-ink)]">
                                  €{computeFare(conn, tier.id)}
                                </span>
                              </div>
                              <p className="text-[11px] leading-relaxed text-[var(--dbx-ink-muted)]">
                                {tier.desc}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Seat Zone Preference + Booking Confirmation */}
                    <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--dbx-border)] pt-4">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1 text-xs font-bold text-[var(--dbx-ink-secondary)]">
                          <VolumeX size={13} />
                          <span>{isZh ? "选座偏好：" : "Seat Zone:"}</span>
                        </span>
                        {(
                          [
                            { id: "quiet", zh: "静音区 Ruhebereich", en: "Quiet Zone" },
                            { id: "table", zh: "办公桌席 Tisch", en: "Table Seat" },
                            { id: "window", zh: "靠窗 Fenster", en: "Window" },
                          ] as const
                        ).map((z) => (
                          <button
                            key={z.id}
                            type="button"
                            onClick={() => setSeatZone(z.id)}
                            style={{
                              backgroundColor:
                                seatZone === z.id
                                  ? "var(--dbx-platform-bg)"
                                  : "var(--dbx-bg-surface)",
                              color:
                                seatZone === z.id
                                  ? "var(--dbx-platform-fg)"
                                  : "var(--dbx-ink-secondary)",
                              borderColor:
                                seatZone === z.id ? "var(--dbx-platform-bg)" : "var(--dbx-border)",
                              borderRadius: "var(--dbx-radius-sm)",
                            }}
                            className="dbx-motion cursor-pointer border px-2.5 py-1 text-[11px] font-bold"
                          >
                            {isZh ? z.zh : z.en}
                          </button>
                        ))}
                      </div>

                      {isBooked ? (
                        <div
                          role="status"
                          style={{
                            backgroundColor: "var(--dbx-ontime-soft)",
                            color: "var(--dbx-ontime-ink)",
                            borderRadius: "var(--dbx-radius-sm)",
                          }}
                          className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold"
                        >
                          <CheckCircle2 size={14} />
                          <span>
                            {isZh
                              ? `已出票 €${computeFare(conn, fareTier)} · 车厢 7 座席已锁`
                              : `Booked €${computeFare(conn, fareTier)} · Coach 7 seat locked`}
                          </span>
                        </div>
                      ) : (
                        <DbxButton variant="primary" size="sm" onClick={() => setBookedId(conn.id)}>
                          <span>
                            {isZh
                              ? `锁定 €${computeFare(conn, fareTier)} 立即出票`
                              : `Reserve for €${computeFare(conn, fareTier)}`}
                          </span>
                        </DbxButton>
                      )}
                    </div>
                  </div>
                ) : null}
              </DbxCard>
            );
          })}
        </div>

        <DbxInfotext tone="info">
          {isZh
            ? "BahnCard 50 规则提示：Flexpreis 享受 50% 折扣，Sparpreis 与 Super Sparpreis 享受 25% 折扣。"
            : "BahnCard 50 rule: 50% off Flexpreis fares and 25% off Sparpreis / Super Sparpreis fares."}
        </DbxInfotext>
      </div>
    </div>
  );
}
