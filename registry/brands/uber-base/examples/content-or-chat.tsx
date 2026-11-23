import { Car, CheckCircle2, Leaf, Users } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseIcon,
  BaseRouteTimeline,
  MetroRideMark,
  VEHICLE_TIERS,
  type VehicleTierSpec,
} from "../primitives";

const PRESET_ROUTES = [
  {
    id: "r-airport",
    label: { zh: "机场快线", en: "Airport Express" },
    pickup: { zh: "静安嘉里中心南门", en: "Midtown Plaza Gate A" },
    dropoff: { zh: "国际机场 T2 出发层", en: "Intl Airport Terminal 2" },
    distanceKm: 19.4,
    durationMin: 28,
    surge: 1.0,
  },
  {
    id: "r-harbor",
    label: { zh: "滨江商务", en: "Harbor Commute" },
    pickup: { zh: "中央火车站北出口", en: "Central Station North Exit" },
    dropoff: { zh: "港湾科技码头 4 号", en: "Harbor Tech Pier 4" },
    distanceKm: 8.2,
    durationMin: 15,
    surge: 1.15,
  },
  {
    id: "r-crosstown",
    label: { zh: "跨城直达", en: "Crosstown Direct" },
    pickup: { zh: "西岸艺术中心", en: "Westbank Arts Pavilion" },
    dropoff: { zh: "金融城双子塔东座", en: "Civic Twin Towers East" },
    distanceKm: 12.8,
    durationMin: 21,
    surge: 1.0,
  },
];

export default function BaseRouteFareExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [routeIdx, setRouteIdx] = React.useState(0);
  const [selectedTierId, setSelectedTierId] = React.useState<VehicleTierSpec["id"]>("metro-x");
  const [dispatching, setDispatching] = React.useState(false);
  const [bookedCode, setBookedCode] = React.useState<string | null>(null);

  const route = PRESET_ROUTES[routeIdx];
  const selectedTier = VEHICLE_TIERS.find((t) => t.id === selectedTierId) ?? VEHICLE_TIERS[0];

  const computeFare = (tier: VehicleTierSpec) => {
    const raw = (tier.baseFare + route.distanceKm * 1.18 * tier.multiplier) * route.surge;
    return raw;
  };

  const selectedFare = computeFare(selectedTier);

  const handleConfirm = () => {
    setDispatching(true);
    setBookedCode(null);
    window.setTimeout(() => {
      setDispatching(false);
      setBookedCode(`MR-${Math.floor(4100 + Math.random() * 5000)}`);
    }, 420);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-canvas)",
        color: "var(--ubr-ink)",
        fontFamily: "var(--ubr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MetroRideMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.025em]"
              >
                {isZh
                  ? "路线时间轴与车型估价选择器"
                  : "Pickup-Dropoff Timeline & Vehicle Tier Fare"}
              </h1>
              <p style={{ color: "var(--ubr-ink-muted)" }} className="text-xs">
                {isZh
                  ? "切换路线查看实时里程与四档车型一口价"
                  : "Switch routes to compare live ETA and upfront fares across four vehicle tiers"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {PRESET_ROUTES.map((r, idx) => {
              const active = idx === routeIdx;
              return (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => {
                    setRouteIdx(idx);
                    setBookedCode(null);
                  }}
                  style={{
                    backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                    color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink-secondary)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="ubr-btn-motion ubr-focus-ring cursor-pointer px-3 py-1.5 text-xs font-semibold"
                >
                  {r.label[locale]}
                </button>
              );
            })}
          </div>
        </header>

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left: Route Timeline + Fare Summary + Confirm CTA */}
          <BaseCard elevated className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-[0.06em]">
                {isZh ? "行程路线" : "TRIP ROUTE"}
              </span>
              {route.surge > 1 ? (
                <BaseBadge tone="warning" dot>
                  {isZh ? `需求波动 ${route.surge}x` : `${route.surge}x Busy`}
                </BaseBadge>
              ) : (
                <BaseBadge tone="positive" dot>
                  {isZh ? "标准平峰计价" : "Standard Fare"}
                </BaseBadge>
              )}
            </div>

            <BaseRouteTimeline
              pickup={route.pickup[locale]}
              dropoff={route.dropoff[locale]}
              distanceKm={route.distanceKm}
              durationMin={route.durationMin}
              locale={locale}
            />

            {/* Upfront Fare Itemization */}
            <div
              style={{ borderTop: "1px solid var(--ubr-border)" }}
              className="ubr-tabular space-y-2 pt-3 text-xs"
            >
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--ubr-ink-secondary)" }}>
                  {isZh ? "已选车型" : "Selected Tier"}
                </span>
                <span className="font-bold">{selectedTier.name}</span>
              </div>
              <div className="flex items-center justify-between">
                <span style={{ color: "var(--ubr-ink-secondary)" }}>
                  {isZh ? "预计接驾时间" : "Pickup ETA"}
                </span>
                <span style={{ color: "var(--ubr-route-ink)" }} className="font-bold">
                  {selectedTier.etaMin} {isZh ? "分钟后到达" : "min away"}
                </span>
              </div>
              <div
                style={{ borderTop: "1px solid var(--ubr-border)" }}
                className="flex items-baseline justify-between pt-2.5"
              >
                <span className="text-sm font-extrabold">
                  {isZh ? "一口价总计" : "Upfront Total"}
                </span>
                <span
                  style={{ fontFamily: "var(--ubr-font-mono)" }}
                  className="text-2xl font-extrabold"
                >
                  ${selectedFare.toFixed(2)}
                </span>
              </div>
            </div>

            {bookedCode ? (
              <div
                style={{
                  backgroundColor: "var(--ubr-positive-soft)",
                  color: "var(--ubr-positive-ink)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="ubr-card-in flex items-center gap-2 p-3 text-xs font-semibold"
              >
                <BaseIcon icon={CheckCircle2} size="sm" />
                <span>
                  {isZh
                    ? `派单成功（${bookedCode}）：${selectedTier.name} 将于 ${selectedTier.etaMin} 分钟内抵达。`
                    : `Dispatched (${bookedCode}): ${selectedTier.name} arriving in ${selectedTier.etaMin} min.`}
                </span>
              </div>
            ) : null}

            <BaseButton
              variant="primary"
              size="lg"
              loading={dispatching}
              onClick={handleConfirm}
              className="w-full"
            >
              <span>
                {dispatching
                  ? isZh
                    ? "正在匹配最近车辆…"
                    : "Matching nearest driver…"
                  : isZh
                    ? `确认呼叫 ${selectedTier.name}`
                    : `Confirm ${selectedTier.name}`}
              </span>
            </BaseButton>
          </BaseCard>

          {/* Right: 4-Tier Vehicle Fare Selector */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex items-center justify-between">
              <h2
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-sm font-extrabold"
              >
                {isZh ? "选择出行车型（点击实时更新报价）" : "Choose a ride tier"}
              </h2>
              <span style={{ color: "var(--ubr-ink-muted)" }} className="text-xs">
                {isZh ? "所有报价已含过路与保障费" : "Tolls & safety fee included"}
              </span>
            </div>

            <div className="space-y-2.5">
              {VEHICLE_TIERS.map((tier) => {
                const active = tier.id === selectedTier.id;
                const price = computeFare(tier);
                return (
                  <button
                    key={tier.id}
                    type="button"
                    onClick={() => {
                      setSelectedTierId(tier.id);
                      setBookedCode(null);
                    }}
                    style={{
                      backgroundColor: "var(--ubr-bg-card)",
                      border: active
                        ? "2px solid var(--ubr-border-strong)"
                        : "1px solid var(--ubr-border)",
                      borderRadius: "var(--ubr-radius-md)",
                      transition: "border-color var(--ubr-dur-tier) var(--ubr-ease-snap)",
                    }}
                    className="ubr-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 p-4 text-left"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div
                        style={{
                          backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                          color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink)",
                          borderRadius: "var(--ubr-radius-sm)",
                        }}
                        className="flex h-11 w-11 shrink-0 items-center justify-center"
                      >
                        <BaseIcon icon={tier.ev ? Leaf : Car} size="md" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--ubr-font-display)" }}
                            className="text-sm font-extrabold"
                          >
                            {tier.name}
                          </span>
                          <span
                            style={{ color: "var(--ubr-ink-muted)" }}
                            className="inline-flex items-center gap-0.5 text-[11px] font-semibold"
                          >
                            <BaseIcon icon={Users} size="xs" />
                            <span>{tier.seats}</span>
                          </span>
                          {tier.ev ? <BaseBadge tone="positive">EV</BaseBadge> : null}
                        </div>
                        <div
                          style={{ color: "var(--ubr-ink-secondary)" }}
                          className="mt-0.5 truncate text-xs"
                        >
                          {tier.tagline[locale]}
                        </div>
                      </div>
                    </div>

                    <div className="ubr-tabular shrink-0 text-right">
                      <div
                        style={{ fontFamily: "var(--ubr-font-mono)" }}
                        className="text-base font-extrabold"
                      >
                        ${price.toFixed(2)}
                      </div>
                      <div
                        style={{ color: "var(--ubr-route-ink)" }}
                        className="text-[11px] font-semibold"
                      >
                        {tier.etaMin} {isZh ? "分钟到达" : "min"}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
