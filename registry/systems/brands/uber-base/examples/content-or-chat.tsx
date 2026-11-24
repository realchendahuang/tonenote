import { CheckCircle2, CreditCard, ShieldCheck, Split, Star, Users } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseIcon,
  BaseRouteTimeline,
  BaseSwitch,
  BaseUberNavBar,
  BaseVehicleSilhouette,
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
  const [paymentMethod, setPaymentMethod] = React.useState<"visa" | "business">("visa");
  const [splitFare, setSplitFare] = React.useState(false);
  const [dispatching, setDispatching] = React.useState(false);
  const [bookedCode, setBookedCode] = React.useState<string | null>(null);

  const route = PRESET_ROUTES[routeIdx] ?? PRESET_ROUTES[0];
  const selectedTier = VEHICLE_TIERS.find((t) => t.id === selectedTierId) ?? VEHICLE_TIERS[0];

  const computeFare = (tier: VehicleTierSpec) => {
    return (tier.baseFare + route.distanceKm * 1.18 * tier.multiplier) * route.surge;
  };

  const selectedFare = computeFare(selectedTier);
  const perRiderFare = splitFare ? selectedFare / 2 : selectedFare;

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
      className="min-h-full w-full overflow-x-hidden"
    >
      <BaseUberNavBar activeNav="ride" locale={locale} />

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MetroRideMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-xl font-bold tracking-[-0.025em]"
              >
                {isZh ? "路线时间轴与四档车型估价" : "Route Timeline & Vehicle Tier Fare Picker"}
              </h1>
              <p style={{ color: "var(--ubr-ink-muted)" }} className="text-xs">
                {isZh
                  ? "切换路线查看实时里程、透明一口价、支付方式与分摊费用"
                  : "Switch routes to compare live ETA, upfront pricing, payment profile, and fare splitting"}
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
          {/* Left: Route Timeline + Payment & Split + Live Confirmed Driver Card */}
          <BaseCard elevated className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-bold uppercase tracking-[0.06em]">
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

            {/* Payment Method & Split Fare Controls */}
            <div className="space-y-2.5">
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "visa", label: isZh ? "个人 Visa ••8842" : "Personal ••8842" },
                    { id: "business", label: isZh ? "企业账户自动开票" : "Business Profile" },
                  ] as const
                ).map((pm) => {
                  const active = paymentMethod === pm.id;
                  return (
                    <button
                      key={pm.id}
                      type="button"
                      onClick={() => setPaymentMethod(pm.id)}
                      style={{
                        backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                        color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink)",
                        borderRadius: "var(--ubr-radius-sm)",
                      }}
                      className="ubr-btn-motion ubr-focus-ring inline-flex cursor-pointer items-center justify-center gap-1.5 px-2.5 py-2 text-[11px] font-semibold"
                    >
                      <BaseIcon icon={CreditCard} size="xs" />
                      <span className="truncate">{pm.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <BaseIcon icon={Split} size="xs" className="text-[var(--ubr-ink-muted)]" />
                  <span>
                    {isZh ? "与同行人 AA 分摊车费 (2 人)" : "Split fare evenly (2 riders)"}
                  </span>
                </span>
                <BaseSwitch
                  checked={splitFare}
                  onCheckedChange={setSplitFare}
                  label={isZh ? "AA 分摊车费" : "Split fare"}
                />
              </div>
            </div>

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
                <span className="text-sm font-bold">
                  {splitFare
                    ? isZh
                      ? "你需支付 (AA)"
                      : "Your Share (Split)"
                    : isZh
                      ? "一口价总计"
                      : "Upfront Total"}
                </span>
                <span style={{ fontFamily: "var(--ubr-font-mono)" }} className="text-2xl font-bold">
                  ${perRiderFare.toFixed(2)}
                </span>
              </div>
            </div>

            {bookedCode ? (
              <div
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  border: "1.5px solid var(--ubr-border-strong)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="ubr-card-in space-y-2.5 p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span
                    style={{ color: "var(--ubr-positive-ink)" }}
                    className="inline-flex items-center gap-1.5 font-bold"
                  >
                    <BaseIcon icon={CheckCircle2} size="xs" />
                    <span>{isZh ? `派单成功 · ${bookedCode}` : `Dispatched · ${bookedCode}`}</span>
                  </span>
                  <span
                    style={{
                      backgroundColor: "var(--ubr-primary)",
                      color: "var(--ubr-ink-on-primary)",
                      fontFamily: "var(--ubr-font-mono)",
                    }}
                    className="rounded px-2 py-0.5 text-[11px] font-bold"
                  >
                    PIN 4820
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <div className="font-bold">Lin K. · EV·4829A</div>
                    <div
                      style={{ color: "var(--ubr-ink-muted)" }}
                      className="inline-flex items-center gap-1 text-[11px]"
                    >
                      <BaseIcon icon={Star} size="xs" />
                      <span>4.98 · {selectedTier.name}</span>
                    </div>
                  </div>
                  <span
                    style={{ color: "var(--ubr-route-ink)" }}
                    className="ubr-tabular font-mono font-bold"
                  >
                    {selectedTier.etaMin} min
                  </span>
                </div>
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

          {/* Right: 4-Tier Vehicle Fare Selector with Custom Geometric Silhouettes */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 style={{ fontFamily: "var(--ubr-font-display)" }} className="text-sm font-bold">
                {isZh ? "选择出行车型（点击实时更新报价）" : "Choose a ride tier"}
              </h2>
              <span
                style={{ color: "var(--ubr-ink-muted)" }}
                className="inline-flex items-center gap-1 text-xs"
              >
                <BaseIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "所有报价已含过路与保障费" : "Tolls & safety fee included"}</span>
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
                          backgroundColor: "var(--ubr-bg-well)",
                          borderRadius: "var(--ubr-radius-sm)",
                        }}
                        className="flex h-12 w-20 shrink-0 items-center justify-center px-1.5"
                      >
                        <BaseVehicleSilhouette tierId={tier.id} className="h-9 w-16" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--ubr-font-display)" }}
                            className="text-sm font-bold"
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
                        className="text-base font-bold"
                      >
                        ${(splitFare ? price / 2 : price).toFixed(2)}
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
