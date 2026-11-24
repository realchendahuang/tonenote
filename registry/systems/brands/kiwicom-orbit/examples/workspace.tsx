import {
  AlertTriangle,
  Briefcase,
  CheckCircle2,
  Filter,
  Luggage,
  Plane,
  RotateCcw,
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

type SortMode = "best" | "cheapest" | "fastest";
type BundleTier = "basic" | "standard" | "plus";

interface ItineraryItem {
  id: string;
  depTime: string;
  arrTime: string;
  dayOffset?: string;
  from: string;
  to: string;
  durationMins: number;
  durationText: string;
  stops: number;
  via?: string;
  selfTransfer: boolean;
  protected: boolean;
  cabinBag: boolean;
  checkedBagIncluded: boolean;
  carrierLabel: string;
  mode: "air" | "air-rail";
  basePriceEur: number;
}

const ITINERARIES: ItineraryItem[] = [
  {
    id: "it-1",
    depTime: "08:40",
    arrTime: "23:15",
    dayOffset: "+1",
    from: "PRG",
    to: "NRT",
    durationMins: 875,
    durationText: "14h 35m",
    stops: 1,
    via: "ZRH · 2h 15m",
    selfTransfer: true,
    protected: true,
    cabinBag: true,
    checkedBagIncluded: true,
    carrierLabel: "NORD-412 + AERO-708",
    mode: "air",
    basePriceEur: 428,
  },
  {
    id: "it-2",
    depTime: "11:20",
    arrTime: "00:45",
    dayOffset: "+1",
    from: "PRG",
    to: "NRT",
    durationMins: 745,
    durationText: "12h 25m",
    stops: 0,
    selfTransfer: false,
    protected: true,
    cabinBag: true,
    checkedBagIncluded: true,
    carrierLabel: "AERO-901 Direct",
    mode: "air",
    basePriceEur: 589,
  },
  {
    id: "it-3",
    depTime: "06:15",
    arrTime: "22:50",
    dayOffset: "+1",
    from: "PRG",
    to: "NRT",
    durationMins: 995,
    durationText: "16h 35m",
    stops: 2,
    via: "FRA · SIN",
    selfTransfer: true,
    protected: true,
    cabinBag: true,
    checkedBagIncluded: false,
    carrierLabel: "VELO-29 + NORD-614",
    mode: "air-rail",
    basePriceEur: 362,
  },
  {
    id: "it-4",
    depTime: "14:05",
    arrTime: "05:10",
    dayOffset: "+1",
    from: "PRG",
    to: "NRT",
    durationMins: 905,
    durationText: "15h 05m",
    stops: 1,
    via: "HEL · 1h 50m",
    selfTransfer: false,
    protected: true,
    cabinBag: true,
    checkedBagIncluded: true,
    carrierLabel: "NORD-210 + NORD-802",
    mode: "air",
    basePriceEur: 474,
  },
];

const BUNDLE_DELTA: Record<BundleTier, { eur: number; zh: string; en: string }> = {
  basic: { eur: 0, zh: "基础票档 (仅手提)", en: "Basic Saver" },
  standard: { eur: 36, zh: "标准票档 (+23kg 托运)", en: "Standard (+23kg)" },
  plus: { eur: 74, zh: "灵活 Plus (免费改签)", en: "Flex Plus (Free Change)" },
};

export default function KiwiOrbitWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [sortMode, setSortMode] = React.useState<SortMode>("best");
  const [directOnly, setDirectOnly] = React.useState(false);
  const [checkedBagOnly, setCheckedBagOnly] = React.useState(false);
  const [noSelfTransfer, setNoSelfTransfer] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("it-1");
  const [bundle, setBundle] = React.useState<BundleTier>("standard");

  const results = React.useMemo(() => {
    const filtered = ITINERARIES.filter((it) => {
      if (directOnly && it.stops > 0) return false;
      if (checkedBagOnly && !it.checkedBagIncluded) return false;
      if (noSelfTransfer && it.selfTransfer) return false;
      return true;
    });
    return [...filtered].sort((a, b) => {
      if (sortMode === "cheapest") return a.basePriceEur - b.basePriceEur;
      if (sortMode === "fastest") return a.durationMins - b.durationMins;
      return a.basePriceEur + a.durationMins * 0.25 - (b.basePriceEur + b.durationMins * 0.25);
    });
  }, [checkedBagOnly, directOnly, noSelfTransfer, sortMode]);

  const activeItem = results.find((r) => r.id === selectedId) ?? results[0] ?? null;

  const resetFilters = () => {
    setDirectOnly(false);
    setCheckedBagOnly(false);
    setNoSelfTransfer(false);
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
        {/* Route Summary & Sort Bar */}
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
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ fontFamily: "var(--orb-font-mono)" }}
                  className="text-[14px] font-bold"
                >
                  PRG → NRT
                </span>
                <OrbBadge tone="neutral" mono>
                  14 May · 1 Adult
                </OrbBadge>
              </div>
              <p style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? `共筛选出 ${results.length} 条可订航程（含全部机场税费）`
                  : `Showing ${results.length} bookable itineraries (all airport taxes included)`}
              </p>
            </div>
          </div>

          <OrbSegmented
            ariaLabel={isZh ? "行程排序" : "Sort itineraries"}
            value={sortMode}
            onChange={setSortMode}
            options={[
              { value: "best", label: isZh ? "综合推荐" : "Best", meta: "€428" },
              { value: "cheapest", label: isZh ? "最低总价" : "Cheapest", meta: "€362" },
              { value: "fastest", label: isZh ? "最短耗时" : "Fastest", meta: "12h 25m" },
            ]}
          />
        </header>

        {/* Quick Filter Chips Bar */}
        <div
          style={{
            backgroundColor: "var(--orb-surface)",
            borderColor: "var(--orb-border)",
            borderRadius: "var(--orb-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
        >
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: "var(--orb-ink-muted)" }}
              className="inline-flex items-center gap-1 text-[12px] font-medium"
            >
              <OrbIcon icon={Filter} size="xs" />
              {isZh ? "筛选：" : "Filters:"}
            </span>
            <OrbBadge
              tone={directOnly ? "primary" : "neutral"}
              icon={Plane}
              active={directOnly}
              onClick={() => setDirectOnly((v) => !v)}
            >
              {isZh ? "仅看直飞" : "Direct Only"}
            </OrbBadge>
            <OrbBadge
              tone={checkedBagOnly ? "success" : "neutral"}
              icon={Luggage}
              active={checkedBagOnly}
              onClick={() => setCheckedBagOnly((v) => !v)}
            >
              {isZh ? "含 23kg 托运" : "23kg Bag Included"}
            </OrbBadge>
            <OrbBadge
              tone={noSelfTransfer ? "info" : "neutral"}
              icon={ShieldCheck}
              active={noSelfTransfer}
              onClick={() => setNoSelfTransfer((v) => !v)}
            >
              {isZh ? "不含自理中转" : "No Self-Transfer"}
            </OrbBadge>
          </div>

          {directOnly || checkedBagOnly || noSelfTransfer ? (
            <OrbButton variant="subtle" size="sm" onClick={resetFilters}>
              <OrbIcon icon={RotateCcw} size="xs" />
              {isZh ? "清除筛选" : "Clear"}
            </OrbButton>
          ) : null}
        </div>

        {/* Main Split Layout: Itinerary Cards + Selected Bundle Drawer */}
        <div className="grid gap-4 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-8">
            {results.length === 0 ? (
              <OrbAlert
                tone="warning"
                title={isZh ? "当前筛选条件暂无匹配航班" : "No itineraries match active filters"}
                action={
                  <OrbButton variant="secondary" size="sm" onClick={resetFilters}>
                    <OrbIcon icon={RotateCcw} size="xs" />
                    {isZh ? "重置筛选" : "Reset Filters"}
                  </OrbButton>
                }
              >
                {isZh
                  ? "取消“仅看直飞”或放宽托运行李条件以查看含 Wayfare 联运保障的替代方案。"
                  : "Turn off Direct Only or self-transfer exclusions to reveal protected interlining fares."}
              </OrbAlert>
            ) : (
              results.map((it) => {
                const selected = activeItem?.id === it.id;
                const displayTotal = it.basePriceEur + BUNDLE_DELTA[bundle].eur;
                return (
                  <div
                    key={it.id}
                    onClick={() => setSelectedId(it.id)}
                    style={{
                      backgroundColor: "var(--orb-surface)",
                      borderColor: selected ? "var(--orb-brand-teal)" : "var(--orb-border)",
                      borderRadius: "var(--orb-radius-lg)",
                      boxShadow: selected ? "var(--orb-shadow-elevated)" : "var(--orb-shadow-card)",
                    }}
                    className="orb-btn-motion flex cursor-pointer flex-col overflow-hidden border md:flex-row"
                  >
                    {/* Left Route & Badges Section */}
                    <div className="min-w-0 flex-1 space-y-3 p-4">
                      <div className="flex items-center justify-between gap-3">
                        <div>
                          <div
                            style={{ fontFamily: "var(--orb-font-mono)" }}
                            className="orb-tabular text-[18px] font-bold"
                          >
                            {it.depTime}
                          </div>
                          <div
                            style={{
                              color: "var(--orb-ink-muted)",
                              fontFamily: "var(--orb-font-mono)",
                            }}
                            className="text-[12px] font-semibold"
                          >
                            {it.from}
                          </div>
                        </div>

                        <div className="flex min-w-0 flex-1 flex-col items-center px-2">
                          <span
                            style={{
                              color: "var(--orb-ink-muted)",
                              fontFamily: "var(--orb-font-mono)",
                            }}
                            className="orb-tabular text-[11px]"
                          >
                            {it.durationText}
                          </span>
                          <div className="my-1.5 flex w-full items-center gap-1.5">
                            <span
                              style={{ backgroundColor: "var(--orb-brand-teal)" }}
                              className="h-2 w-2 shrink-0 rounded-full"
                            />
                            <span
                              style={{ borderColor: "var(--orb-brand-teal)" }}
                              className="flex-1 border-t-2 border-dashed"
                            />
                            {it.stops > 0 ? (
                              <span
                                style={{
                                  backgroundColor: "var(--orb-surface)",
                                  borderColor: it.selfTransfer
                                    ? "var(--orb-warning)"
                                    : "var(--orb-brand-teal)",
                                }}
                                className="h-2.5 w-2.5 shrink-0 rounded-full border-2"
                              />
                            ) : null}
                            <span
                              style={{ borderColor: "var(--orb-brand-teal)" }}
                              className="flex-1 border-t-2 border-dashed"
                            />
                            <span
                              style={{ backgroundColor: "var(--orb-brand-teal)" }}
                              className="h-2 w-2 shrink-0 rounded-full"
                            />
                          </div>
                          <span
                            style={{
                              color:
                                it.stops === 0
                                  ? "var(--orb-success-ink)"
                                  : "var(--orb-primary-ink)",
                            }}
                            className="truncate text-[11px] font-semibold"
                          >
                            {it.stops === 0
                              ? isZh
                                ? "直飞"
                                : "Direct"
                              : `${it.stops} ${isZh ? "次中转" : it.stops === 1 ? "stop" : "stops"} · ${it.via}`}
                          </span>
                        </div>

                        <div className="text-right">
                          <div
                            style={{ fontFamily: "var(--orb-font-mono)" }}
                            className="orb-tabular text-[18px] font-bold"
                          >
                            {it.arrTime}
                            {it.dayOffset ? (
                              <sup
                                style={{ color: "var(--orb-warning-ink)" }}
                                className="ml-0.5 text-[10px] font-bold"
                              >
                                {it.dayOffset}
                              </sup>
                            ) : null}
                          </div>
                          <div
                            style={{
                              color: "var(--orb-ink-muted)",
                              fontFamily: "var(--orb-font-mono)",
                            }}
                            className="text-[12px] font-semibold"
                          >
                            {it.to}
                          </div>
                        </div>
                      </div>

                      {/* Carrier & Baggage Pills */}
                      <div className="flex flex-wrap items-center gap-1.5">
                        <OrbBadge
                          tone="neutral"
                          icon={it.mode === "air-rail" ? TrainFront : Plane}
                          mono
                        >
                          {it.carrierLabel}
                        </OrbBadge>
                        {it.cabinBag ? (
                          <OrbBadge tone="primary" icon={Briefcase}>
                            8kg
                          </OrbBadge>
                        ) : null}
                        {it.checkedBagIncluded ? (
                          <OrbBadge tone="success" icon={Luggage}>
                            23kg
                          </OrbBadge>
                        ) : null}
                        {it.selfTransfer ? (
                          <OrbBadge tone="warning" icon={AlertTriangle}>
                            {isZh ? "自理转机" : "Self-Transfer"}
                          </OrbBadge>
                        ) : null}
                        {it.protected ? (
                          <OrbBadge tone="info" icon={ShieldCheck}>
                            {isZh ? "联运保障" : "Protected"}
                          </OrbBadge>
                        ) : null}
                      </div>
                    </div>

                    {/* Right Price & Booking Action Column */}
                    <div
                      style={{
                        backgroundColor: "var(--orb-surface-inset)",
                        borderColor: "var(--orb-divider)",
                      }}
                      className="flex shrink-0 flex-row items-center justify-between gap-3 border-t p-4 md:w-[190px] md:flex-col md:items-stretch md:justify-center md:border-t-0 md:border-l md:border-dashed"
                    >
                      <div className="md:text-right">
                        <div style={{ color: "var(--orb-ink-muted)" }} className="text-[11px]">
                          {isZh ? BUNDLE_DELTA[bundle].zh : BUNDLE_DELTA[bundle].en}
                        </div>
                        <div
                          style={{ color: "var(--orb-ink)", fontFamily: "var(--orb-font-mono)" }}
                          className="orb-tabular text-[22px] font-bold"
                        >
                          €{displayTotal}
                        </div>
                      </div>
                      <OrbButton
                        variant={selected ? "primary" : "secondary"}
                        size="md"
                        onClick={() => setSelectedId(it.id)}
                      >
                        {selected
                          ? isZh
                            ? "已选中行程"
                            : "Selected"
                          : isZh
                            ? "选择此行程"
                            : "Select"}
                      </OrbButton>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Right Fare Bundle Comparison Drawer */}
          <OrbCard
            className="lg:col-span-4"
            highlighted={Boolean(activeItem)}
            title={isZh ? "票档与退改规则选择" : "Fare Bundle & Flexibility"}
            subtitle={activeItem ? activeItem.carrierLabel : undefined}
            bodyClassName="space-y-3 p-4"
          >
            {(["basic", "standard", "plus"] as const).map((tier) => {
              const info = BUNDLE_DELTA[tier];
              const isPicked = bundle === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setBundle(tier)}
                  style={{
                    backgroundColor: isPicked
                      ? "var(--orb-primary-soft)"
                      : "var(--orb-surface-inset)",
                    borderColor: isPicked ? "var(--orb-brand-teal)" : "var(--orb-border)",
                    borderRadius: "var(--orb-radius-md)",
                  }}
                  className="orb-btn-motion orb-focus-ring flex w-full cursor-pointer items-start justify-between gap-2 border p-3 text-left"
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[13px] font-bold">{isZh ? info.zh : info.en}</span>
                      {tier === "plus" ? (
                        <OrbBadge tone="bundle" mono>
                          FLEX
                        </OrbBadge>
                      ) : null}
                    </div>
                    <p
                      style={{ color: "var(--orb-ink-muted)" }}
                      className="mt-1 text-[11px] leading-relaxed"
                    >
                      {tier === "basic"
                        ? isZh
                          ? "含 1 件随身背包，起飞前不可免费改期。"
                          : "Personal item + cabin bag; changes incur carrier fee."
                        : tier === "standard"
                          ? isZh
                            ? "含 23kg 托运行李、优先值机与 Wayfare 联运保障。"
                            : "Includes 23kg checked bag, seat selection & Disruption Guarantee."
                          : isZh
                            ? "含 23kg 托运、起飞前 24h 免费改期与 90% 即时退票积分。"
                            : "Includes 23kg bag, free date changes & 90% instant credit refund."}
                    </p>
                  </div>
                  <span
                    style={{
                      color: isPicked ? "var(--orb-primary-ink)" : "var(--orb-ink)",
                      fontFamily: "var(--orb-font-mono)",
                    }}
                    className="orb-tabular shrink-0 text-[13px] font-bold"
                  >
                    {info.eur === 0 ? "€0" : `+€${info.eur}`}
                  </span>
                </button>
              );
            })}

            {activeItem ? (
              <div
                style={{
                  backgroundColor: "var(--orb-surface-code)",
                  borderColor: "var(--orb-border)",
                  borderRadius: "var(--orb-radius-md)",
                }}
                className="orb-card-in space-y-2 border p-3"
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span style={{ color: "var(--orb-ink-muted)" }}>
                    {isZh ? "最终含税总价" : "Total incl. taxes"}
                  </span>
                  <span
                    style={{ color: "var(--orb-primary-ink)", fontFamily: "var(--orb-font-mono)" }}
                    className="orb-tabular text-[18px] font-bold"
                  >
                    €{activeItem.basePriceEur + BUNDLE_DELTA[bundle].eur}
                  </span>
                </div>
                <div
                  style={{ color: "var(--orb-success-ink)" }}
                  className="flex items-center gap-1.5 text-[11px] font-medium"
                >
                  <OrbIcon icon={CheckCircle2} size="xs" />
                  {isZh ? "包含 24 小时免费冷静期锁价" : "24h Price Lock & Guarantee Included"}
                </div>
              </div>
            ) : null}
          </OrbCard>
        </div>
      </div>
    </div>
  );
}
