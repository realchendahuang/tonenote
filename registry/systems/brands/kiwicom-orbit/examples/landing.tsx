import {
  ArrowLeftRight,
  Briefcase,
  Calendar,
  Compass,
  Plane,
  Search,
  ShieldCheck,
  TrainFront,
} from "lucide-react";
import * as React from "react";
import {
  OrbAlert,
  OrbBadge,
  OrbButton,
  OrbCard,
  OrbIcon,
  OrbSegmented,
  WayfareArcMark,
} from "../primitives";

type TripType = "return" | "oneway" | "nomad";

interface DealRoute {
  id: string;
  fromCode: string;
  toCode: string;
  fromCity: { zh: string; en: string };
  toCity: { zh: string; en: string };
  duration: string;
  stopsLabel: { zh: string; en: string };
  carrier: string;
  mode: "air" | "air-rail";
  price: string;
  bagIncluded: boolean;
  highlight: { zh: string; en: string };
}

const FEATURED_DEALS: DealRoute[] = [
  {
    id: "prg-nrt",
    fromCode: "PRG",
    toCode: "NRT",
    fromCity: { zh: "布拉格", en: "Prague" },
    toCity: { zh: "东京成田", en: "Tokyo Narita" },
    duration: "14h 35m",
    stopsLabel: { zh: "1 次经停 · ZRH", en: "1 stop · ZRH" },
    carrier: "NORD-412 + AERO-708",
    mode: "air",
    price: "€428",
    bagIncluded: true,
    highlight: { zh: "含 8kg 手提行李 + 联运保障", en: "8kg Cabin Bag + Protected" },
  },
  {
    id: "sha-sin",
    fromCode: "PVG",
    toCode: "SIN",
    fromCity: { zh: "上海浦东", en: "Shanghai" },
    toCity: { zh: "新加坡樟宜", en: "Singapore" },
    duration: "05h 25m",
    stopsLabel: { zh: "直飞", en: "Direct" },
    carrier: "AERO-305",
    mode: "air",
    price: "€264",
    bagIncluded: true,
    highlight: { zh: "直飞准点率 96%", en: "96% On-Time Direct" },
  },
  {
    id: "vie-ams",
    fromCode: "VIE",
    toCode: "AMS",
    fromCity: { zh: "维也纳", en: "Vienna" },
    toCity: { zh: "阿姆斯特丹", en: "Amsterdam" },
    duration: "04h 10m",
    stopsLabel: { zh: "空铁联运 · FRA", en: "Air+Rail · FRA" },
    carrier: "NORD-118 + VELO-29",
    mode: "air-rail",
    price: "€139",
    bagIncluded: false,
    highlight: { zh: "低碳高铁接驳市中心", en: "Low-CO2 Rail Link" },
  },
];

export default function KiwiOrbitLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tripType, setTripType] = React.useState<TripType>("return");
  const [origin, setOrigin] = React.useState("PRG · Prague");
  const [destination, setDestination] = React.useState("NRT · Tokyo");
  const [selectedDealId, setSelectedDealId] = React.useState("prg-nrt");
  const [selectedDayIdx, setSelectedDayIdx] = React.useState(2);
  const [searching, setSearching] = React.useState(false);

  const fareCalendar = [
    { day: "12 May", weekday: isZh ? "周二" : "Tue", delta: 24 },
    { day: "13 May", weekday: isZh ? "周三" : "Wed", delta: 12 },
    { day: "14 May", weekday: isZh ? "周四" : "Thu", delta: 0 },
    { day: "15 May", weekday: isZh ? "周五" : "Fri", delta: 46 },
    { day: "16 May", weekday: isZh ? "周六" : "Sat", delta: 58 },
    { day: "17 May", weekday: isZh ? "周日" : "Sun", delta: 30 },
    { day: "18 May", weekday: isZh ? "周一" : "Mon", delta: -18 },
  ];
  const activeDay = fareCalendar[selectedDayIdx] ?? fareCalendar[2];

  const swapEndpoints = () => {
    setOrigin(destination);
    setDestination(origin);
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    window.setTimeout(() => setSearching(false), 750);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--orb-bg)",
        color: "var(--orb-ink)",
        fontFamily: "var(--orb-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Orbit Travel Header */}
        <header
          style={{
            backgroundColor: "var(--orb-surface)",
            borderColor: "var(--orb-border)",
            borderRadius: "var(--orb-radius-lg)",
            boxShadow: "var(--orb-shadow-card)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <WayfareArcMark className="h-7 w-7" />
            <span className="text-[15px] font-bold tracking-[-0.015em]">Wayfare Transit</span>
            <OrbBadge tone="primary" icon={ShieldCheck}>
              {isZh ? "联运保障" : "Protected Routes"}
            </OrbBadge>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OrbSegmented
              ariaLabel={isZh ? "行程类型" : "Trip type"}
              value={tripType}
              onChange={setTripType}
              options={[
                { value: "return", label: isZh ? "往返" : "Return" },
                { value: "oneway", label: isZh ? "单程" : "One-way" },
                { value: "nomad", label: isZh ? "多城联运" : "Multi-city" },
              ]}
            />
          </div>
        </header>

        {/* Travel Search Card */}
        <OrbCard highlighted bodyClassName="space-y-4 p-4 sm:p-5">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <OrbBadge tone="info" icon={Compass}>
                {isZh ? "跨航司 + 高铁智能拼接" : "Virtual Interlining · Air + Rail"}
              </OrbBadge>
              <OrbBadge tone="success">
                {isZh ? "无隐藏行李附加费" : "Transparent Baggage Fees"}
              </OrbBadge>
            </div>
            <h1 className="text-[22px] leading-[1.2] font-bold tracking-[-0.02em] sm:text-[26px]">
              {isZh
                ? "清晰比较每一段航程、转机时间与真实总价"
                : "Compare every flight leg, layover window, and true baggage total clearly"}
            </h1>
            <p style={{ color: "var(--orb-ink-secondary)" }} className="text-[13px] leading-[1.6]">
              {isZh
                ? "组合独立承运人与欧洲高速铁路，自动标注中转航站楼与免费托运行李规格。"
                : "Combine independent airlines and intercity rail with clear terminal badges and upfront baggage rules."}
            </p>
          </div>

          {/* Interactive Search Form */}
          <form onSubmit={handleSearch} className="grid gap-2.5 md:grid-cols-12">
            <div className="min-w-0 md:col-span-4">
              <label
                htmlFor="orb-origin"
                style={{ color: "var(--orb-ink-muted)" }}
                className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.05em]"
              >
                {isZh ? "出发地" : "From"}
              </label>
              <div
                style={{
                  height: "var(--orb-control-h-lg)",
                  backgroundColor: "var(--orb-surface-inset)",
                  borderColor: "var(--orb-border-strong)",
                  borderRadius: "var(--orb-radius-sm)",
                }}
                className="orb-input-shell flex items-center gap-2 border px-3"
              >
                <OrbIcon icon={Plane} size="sm" />
                <input
                  id="orb-origin"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  style={{ color: "var(--orb-ink)", fontFamily: "var(--orb-font-mono)" }}
                  className="w-full min-w-0 bg-transparent text-[13px] font-medium outline-none"
                />
              </div>
            </div>

            <div className="flex items-end justify-center md:col-span-1">
              <OrbButton
                variant="secondary"
                size="lg"
                onClick={swapEndpoints}
                aria-label={isZh ? "互换出发地与目的地" : "Swap origin and destination"}
                className="w-full md:w-11 md:px-0"
              >
                <OrbIcon icon={ArrowLeftRight} size="sm" />
              </OrbButton>
            </div>

            <div className="min-w-0 md:col-span-4">
              <label
                htmlFor="orb-dest"
                style={{ color: "var(--orb-ink-muted)" }}
                className="mb-1 block text-[11px] font-semibold uppercase tracking-[0.05em]"
              >
                {isZh ? "目的地" : "To"}
              </label>
              <div
                style={{
                  height: "var(--orb-control-h-lg)",
                  backgroundColor: "var(--orb-surface-inset)",
                  borderColor: "var(--orb-border-strong)",
                  borderRadius: "var(--orb-radius-sm)",
                }}
                className="orb-input-shell flex items-center gap-2 border px-3"
              >
                <OrbIcon icon={Compass} size="sm" />
                <input
                  id="orb-dest"
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  style={{ color: "var(--orb-ink)", fontFamily: "var(--orb-font-mono)" }}
                  className="w-full min-w-0 bg-transparent text-[13px] font-medium outline-none"
                />
              </div>
            </div>

            <div className="flex items-end md:col-span-3">
              <OrbButton type="submit" variant="primary" size="lg" fullWidth loading={searching}>
                {!searching ? <OrbIcon icon={Search} size="sm" /> : null}
                {isZh ? "搜索联运行程" : "Search Routes"}
              </OrbButton>
            </div>
          </form>

          {/* Compact Date & Cabin Summary Strip */}
          <div
            style={{ borderColor: "var(--orb-divider)", color: "var(--orb-ink-secondary)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[12px]"
          >
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1.5">
                <OrbIcon icon={Calendar} size="xs" />
                <span style={{ fontFamily: "var(--orb-font-mono)" }} className="orb-tabular">
                  {tripType === "oneway" ? activeDay.day : `${activeDay.day} → 26 May`}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <OrbIcon icon={Briefcase} size="xs" />
                {isZh ? "1 位成人 · 含 1 件手提行李" : "1 Adult · 1 Cabin Bag"}
              </span>
            </div>
            <span
              style={{ color: "var(--orb-primary-ink)", fontFamily: "var(--orb-font-mono)" }}
              className="orb-tabular flex items-center gap-1.5 text-[11px] font-semibold"
            >
              <span
                style={{ backgroundColor: "var(--orb-brand-teal)" }}
                className="orb-pulse-fare inline-block h-2 w-2 rounded-full"
              />
              {isZh ? "实时税费含价" : "Live Taxes Included"}
            </span>
          </div>
        </OrbCard>

        {/* Interactive 7-Day Flexible Departure Fare Calendar Strip */}
        <OrbCard
          title={
            isZh
              ? "弹性出发日历 · 7 天含税票价走势"
              : "Flexible Departure Strip · 7-Day Tax-Included Fares"
          }
          headerRight={
            <OrbBadge tone="primary" mono>
              {activeDay.day} ·{" "}
              {activeDay.delta <= 0 ? (isZh ? "最低价" : "Lowest") : `+€${activeDay.delta}`}
            </OrbBadge>
          }
          bodyClassName="p-3 sm:p-4"
        >
          <div className="grid grid-cols-4 gap-2 sm:grid-cols-7">
            {fareCalendar.map((slot, idx) => {
              const active = idx === selectedDayIdx;
              const basePrice = 428 + slot.delta;
              const barPct = Math.max(
                28,
                Math.min(100, Math.round(((basePrice - 360) / 140) * 100))
              );
              return (
                <button
                  key={slot.day}
                  type="button"
                  onClick={() => setSelectedDayIdx(idx)}
                  style={{
                    backgroundColor: active
                      ? "var(--orb-primary-soft)"
                      : "var(--orb-surface-inset)",
                    borderColor: active ? "var(--orb-brand-teal)" : "var(--orb-border)",
                    borderRadius: "var(--orb-radius-md)",
                  }}
                  className="orb-btn-motion orb-focus-ring flex cursor-pointer flex-col items-center gap-1.5 border p-2.5 text-center"
                >
                  <span
                    style={{ color: "var(--orb-ink-muted)" }}
                    className="text-[10px] font-semibold"
                  >
                    {slot.weekday} · {slot.day.slice(0, 2)}
                  </span>
                  <div className="flex h-9 w-full items-end justify-center px-2">
                    <span
                      style={{
                        height: `${barPct}%`,
                        backgroundColor: active
                          ? "var(--orb-brand-teal)"
                          : slot.delta < 0
                            ? "var(--orb-success)"
                            : "var(--orb-border-strong)",
                        borderRadius: "3px",
                      }}
                      className="w-full max-w-[24px] transition-all"
                    />
                  </div>
                  <span
                    style={{
                      color: active ? "var(--orb-primary-ink)" : "var(--orb-ink)",
                      fontFamily: "var(--orb-font-mono)",
                    }}
                    className="orb-tabular text-[12px] font-bold"
                  >
                    €{basePrice}
                  </span>
                </button>
              );
            })}
          </div>
        </OrbCard>

        {/* Curated Featured Routes Grid */}
        <div className="grid gap-3 md:grid-cols-3">
          {FEATURED_DEALS.map((deal) => {
            const active = deal.id === selectedDealId;
            return (
              <button
                key={deal.id}
                type="button"
                onClick={() => {
                  setSelectedDealId(deal.id);
                  setOrigin(`${deal.fromCode} · ${deal.fromCity.en}`);
                  setDestination(`${deal.toCode} · ${deal.toCity.en}`);
                }}
                style={{
                  backgroundColor: "var(--orb-surface)",
                  borderColor: active ? "var(--orb-brand-teal)" : "var(--orb-border)",
                  borderRadius: "var(--orb-radius-lg)",
                  boxShadow: active ? "var(--orb-shadow-elevated)" : "var(--orb-shadow-card)",
                }}
                className="orb-btn-motion orb-focus-ring flex min-w-0 cursor-pointer flex-col justify-between gap-3 border p-4 text-left"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span
                      style={{ color: "var(--orb-ink)", fontFamily: "var(--orb-font-mono)" }}
                      className="text-[15px] font-bold"
                    >
                      {deal.fromCode}
                    </span>
                    <span style={{ color: "var(--orb-brand-teal)" }}>→</span>
                    <span
                      style={{ color: "var(--orb-ink)", fontFamily: "var(--orb-font-mono)" }}
                      className="text-[15px] font-bold"
                    >
                      {deal.toCode}
                    </span>
                  </div>
                  <OrbBadge
                    tone={deal.mode === "air-rail" ? "info" : "primary"}
                    icon={deal.mode === "air-rail" ? TrainFront : Plane}
                  >
                    {isZh ? deal.stopsLabel.zh : deal.stopsLabel.en}
                  </OrbBadge>
                </div>

                <div>
                  <div className="text-[13px] font-semibold">
                    {isZh
                      ? `${deal.fromCity.zh} → ${deal.toCity.zh}`
                      : `${deal.fromCity.en} → ${deal.toCity.en}`}
                  </div>
                  <div
                    style={{ color: "var(--orb-ink-muted)", fontFamily: "var(--orb-font-mono)" }}
                    className="orb-tabular mt-0.5 text-[11px]"
                  >
                    {deal.carrier} · {deal.duration}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--orb-divider)" }}
                  className="flex items-center justify-between gap-2 border-t pt-2.5"
                >
                  <OrbBadge tone={deal.bagIncluded ? "success" : "neutral"}>
                    {isZh ? deal.highlight.zh : deal.highlight.en}
                  </OrbBadge>
                  <span
                    style={{ color: "var(--orb-primary-ink)", fontFamily: "var(--orb-font-mono)" }}
                    className="orb-tabular text-[17px] font-bold"
                  >
                    {deal.price}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        <OrbAlert
          tone="primary"
          title={isZh ? "Wayfare 价格透明承诺" : "Wayfare Fare Clarity Promise"}
        >
          {isZh
            ? "所有行程卡片直接标明机场代码、航站楼、手提/托运行李额与自理转机提示，无隐藏出票手续费。"
            : "Every itinerary card surfaces airport codes, terminal changes, baggage weights, and self-transfer notices upfront."}
        </OrbAlert>
      </div>
    </div>
  );
}
