import { Car, CheckCircle2, Phone, RotateCcw, Search, ShieldCheck, Star } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseCityMapCanvas,
  BaseIcon,
  BaseInputWell,
  BaseUberNavBar,
  BaseVehicleSilhouette,
  MetroRideMark,
  type VehicleTierSpec,
} from "../primitives";

type TripStatus = "all" | "en-route" | "arriving" | "completed";

interface DispatchTrip {
  id: string;
  rider: string;
  driver: string;
  rating: string;
  plate: string;
  tier: string;
  tierId: VehicleTierSpec["id"];
  pickup: { zh: string; en: string };
  dropoff: { zh: string; en: string };
  etaMin: number;
  distanceKm: number;
  fareUsd: number;
  pinCode: string;
  status: Exclude<TripStatus, "all">;
}

const DISPATCH_TRIPS: DispatchTrip[] = [
  {
    id: "MR-8841",
    rider: "Chen M.",
    driver: "Lin K.",
    rating: "4.98",
    plate: "EV·4829A",
    tier: "MetroGreen",
    tierId: "metro-green",
    pickup: { zh: "陆家嘴环路 100 号", en: "100 Harbor Loop" },
    dropoff: { zh: "虹桥机场 T2", en: "Airport Terminal 2" },
    etaMin: 2,
    distanceKm: 18.2,
    fareUsd: 26.4,
    pinCode: "4820",
    status: "arriving",
  },
  {
    id: "MR-8842",
    rider: "S. Patel",
    driver: "Marcus D.",
    rating: "4.96",
    plate: "BX·9104K",
    tier: "MetroBlack",
    tierId: "metro-black",
    pickup: { zh: "中央商务区西门", en: "Financial Plaza West" },
    dropoff: { zh: "科技园 4 号楼", en: "Tech Park Building 4" },
    etaMin: 9,
    distanceKm: 11.4,
    fareUsd: 41.2,
    pinCode: "9031",
    status: "en-route",
  },
  {
    id: "MR-8843",
    rider: "H. Sato",
    driver: "Elena R.",
    rating: "4.94",
    plate: "MX·3318J",
    tier: "MetroX",
    tierId: "metro-x",
    pickup: { zh: "北站东广场", en: "North Rail Concourse" },
    dropoff: { zh: "美术馆南路", en: "Museum Ave South" },
    etaMin: 14,
    distanceKm: 7.6,
    fareUsd: 14.8,
    pinCode: "1744",
    status: "en-route",
  },
  {
    id: "MR-8844",
    rider: "A. Kim",
    driver: "Zhou W.",
    rating: "4.99",
    plate: "MC·7750P",
    tier: "MetroComfort",
    tierId: "metro-comfort",
    pickup: { zh: "湾畔会展中心", en: "Bayfront Convention Ctr" },
    dropoff: { zh: "静安酒店大堂", en: "Grand Central Hotel" },
    etaMin: 0,
    distanceKm: 9.1,
    fareUsd: 19.5,
    pinCode: "6205",
    status: "completed",
  },
];

export default function BaseWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<TripStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(DISPATCH_TRIPS[0].id);
  const [dispatchAction, setDispatchAction] = React.useState<string | null>(null);

  const q = query.trim().toLowerCase();
  const visible = DISPATCH_TRIPS.filter((t) => {
    if (status !== "all" && t.status !== status) return false;
    if (!q) return true;
    return `${t.id} ${t.driver} ${t.plate} ${t.tier} ${t.pickup.zh} ${t.pickup.en} ${t.dropoff.zh} ${t.dropoff.en}`
      .toLowerCase()
      .includes(q);
  });

  const selectedTrip = visible.find((t) => t.id === selectedId) ?? visible[0] ?? DISPATCH_TRIPS[0];
  const selectedIdx = DISPATCH_TRIPS.findIndex((t) => t.id === selectedTrip.id);

  const resetAll = () => {
    setStatus("all");
    setQuery("");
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
      <BaseUberNavBar activeNav="business" locale={locale} />

      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Header */}
        <header className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="min-w-0 space-y-1">
            <div className="flex items-center gap-2">
              <MetroRideMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                {isZh ? "都市即行 · 实时车队调度台" : "METRORIDE · LIVE FLEET DISPATCH"}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-xl font-bold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh ? "城市行程队列与车辆实时遥测" : "Active Trip Queue & Live Driver Telemetry"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BaseBadge tone="route" dot pulse>
              {isZh ? "3 辆车执行中" : "3 Trips Active"}
            </BaseBadge>
            <BaseButton variant="secondary" size="sm" onClick={() => setQuery("ZZ-9999-EMPTY")}>
              <span>{isZh ? "测试空状态" : "Preview Empty State"}</span>
            </BaseButton>
          </div>
        </header>

        {/* Operational Dispatch Telemetry Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {[
            {
              label: isZh ? "在线车辆" : "Active Vehicles",
              value: "148",
              note: isZh ? "核心区 96% 可用" : "96% downtown availability",
            },
            {
              label: isZh ? "平均接驾 ETA" : "Avg Pickup ETA",
              value: "3.2 min",
              note: isZh ? "较昨日快 18 秒" : "18s faster than yesterday",
            },
            {
              label: isZh ? "准点送达率" : "On-Time Rate",
              value: "98.6%",
              note: isZh ? "机场专线 99.4%" : "Airport corridor 99.4%",
            },
            {
              label: isZh ? "纯电车队占比" : "EV Fleet Share",
              value: "64%",
              note: isZh ? "今日减排 1.4 吨 CO₂" : "1.4t CO₂ saved today",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                backgroundColor: "var(--ubr-bg-well)",
                borderRadius: "var(--ubr-radius-sm)",
              }}
              className="min-w-0 space-y-1 p-3.5"
            >
              <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[11px] font-semibold">
                {stat.label}
              </div>
              <div
                style={{ fontFamily: "var(--ubr-font-mono)" }}
                className="ubr-tabular text-xl font-bold"
              >
                {stat.value}
              </div>
              <div style={{ color: "var(--ubr-ink-secondary)" }} className="truncate text-[11px]">
                {stat.note}
              </div>
            </div>
          ))}
        </div>

        {/* Filter Bar */}
        <BaseCard className="p-4">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部行程" : "All Trips" },
                  { id: "arriving", label: isZh ? "即将抵达" : "Arriving" },
                  { id: "en-route", label: isZh ? "行程中" : "En Route" },
                  { id: "completed", label: isZh ? "已完成" : "Completed" },
                ] as const
              ).map((tab) => {
                const active = status === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setStatus(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                      color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink-secondary)",
                      borderRadius: "var(--ubr-radius-sm)",
                    }}
                    className="ubr-btn-motion ubr-focus-ring cursor-pointer px-3 py-1.5 text-xs font-semibold"
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="w-full min-w-0 md:w-72">
              <BaseInputWell
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索单号、车牌或地点…" : "Search trip ID, plate, or street…"}
                aria-label={isZh ? "搜索行程" : "Search trips"}
                leading={
                  <BaseIcon icon={Search} size="xs" className="text-[var(--ubr-ink-muted)]" />
                }
              />
            </div>
          </div>
        </BaseCard>

        {/* Split Workbench: Trip Queue Left + Selected Trip Live Map & Inspector Right */}
        {visible.length === 0 ? (
          <BaseCard className="flex flex-col items-center justify-center gap-3 px-6 py-14 text-center">
            <div
              style={{
                backgroundColor: "var(--ubr-bg-well)",
                borderRadius: "var(--ubr-radius-md)",
              }}
              className="flex h-12 w-12 items-center justify-center"
            >
              <BaseIcon icon={Car} size="lg" className="text-[var(--ubr-ink-muted)]" />
            </div>
            <div className="space-y-1">
              <h2 style={{ fontFamily: "var(--ubr-font-display)" }} className="text-base font-bold">
                {isZh ? "当前筛选下无匹配行程" : "No trips match your dispatch filter"}
              </h2>
              <p style={{ color: "var(--ubr-ink-secondary)" }} className="max-w-md text-xs">
                {isZh
                  ? `未找到与 “${query}” 关联的车辆或行程记录。重置筛选条件即可恢复实时车队视图。`
                  : `No vehicles or active trips matched "${query}". Reset filters to restore the live fleet queue.`}
              </p>
            </div>
            <BaseButton variant="primary" size="sm" onClick={resetAll}>
              <BaseIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置调度筛选" : "Reset Dispatch Filters"}</span>
            </BaseButton>
          </BaseCard>
        ) : (
          <div className="grid items-start gap-5 lg:grid-cols-12">
            {/* Left: Selectable Trip Queue */}
            <div className="min-w-0 space-y-3 lg:col-span-7">
              {visible.map((trip) => {
                const isSelected = trip.id === selectedTrip.id;
                const badgeTone =
                  trip.status === "arriving"
                    ? "route"
                    : trip.status === "completed"
                      ? "positive"
                      : "neutral";
                const statusLabel =
                  trip.status === "arriving"
                    ? isZh
                      ? `即将抵达 · ${trip.etaMin} 分钟`
                      : `Arriving · ${trip.etaMin}m`
                    : trip.status === "en-route"
                      ? isZh
                        ? `行程中 · 剩 ${trip.etaMin} 分钟`
                        : `En Route · ${trip.etaMin}m`
                      : isZh
                        ? "已送达"
                        : "Completed";

                return (
                  <button
                    key={trip.id}
                    type="button"
                    onClick={() => {
                      setSelectedId(trip.id);
                      setDispatchAction(null);
                    }}
                    style={{
                      backgroundColor: "var(--ubr-bg-card)",
                      border: isSelected
                        ? "2px solid var(--ubr-border-strong)"
                        : "1px solid var(--ubr-border)",
                      borderRadius: "var(--ubr-radius-md)",
                    }}
                    className="ubr-focus-ring block w-full cursor-pointer space-y-3 p-4 text-left transition-colors"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--ubr-font-mono)" }}
                          className="text-xs font-bold"
                        >
                          {trip.id}
                        </span>
                        <BaseBadge tone="neutral">{trip.tier}</BaseBadge>
                      </div>
                      <BaseBadge tone={badgeTone} dot pulse={trip.status === "arriving"}>
                        {statusLabel}
                      </BaseBadge>
                    </div>

                    <div
                      style={{
                        backgroundColor: "var(--ubr-bg-well)",
                        borderRadius: "var(--ubr-radius-sm)",
                      }}
                      className="flex items-stretch gap-2.5 p-3"
                    >
                      <div className="flex flex-col items-center py-1" aria-hidden="true">
                        <span
                          style={{ backgroundColor: "var(--ubr-ink)" }}
                          className="h-2 w-2 rounded-full"
                        />
                        <span
                          style={{ backgroundColor: "var(--ubr-route)" }}
                          className="my-0.5 w-[2px] flex-1"
                        />
                        <span
                          style={{ backgroundColor: "var(--ubr-ink)" }}
                          className="h-2 w-2 rounded-[1px]"
                        />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5 text-xs">
                        <div className="truncate font-semibold">{trip.pickup[locale]}</div>
                        <div style={{ color: "var(--ubr-ink-secondary)" }} className="truncate">
                          {trip.dropoff[locale]}
                        </div>
                      </div>
                    </div>

                    <div className="ubr-tabular flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div style={{ color: "var(--ubr-ink-secondary)" }}>
                        <span>{trip.driver}</span> ·{" "}
                        <span
                          style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink)" }}
                        >
                          {trip.plate}
                        </span>
                      </div>
                      <div
                        style={{ fontFamily: "var(--ubr-font-mono)" }}
                        className="text-sm font-bold"
                      >
                        ${trip.fareUsd.toFixed(2)}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Right: Live Selected-Trip Map & Driver Telemetry Drawer */}
            <BaseCard elevated className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div
                    style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink-muted)" }}
                    className="text-[10px] font-semibold uppercase"
                  >
                    {isZh ? "选中行程详情" : "SELECTED DISPATCH"} · {selectedTrip.id}
                  </div>
                  <div className="text-sm font-bold">
                    {selectedTrip.driver} · {selectedTrip.tier}
                  </div>
                </div>
                <BaseVehicleSilhouette tierId={selectedTrip.tierId} className="h-8 w-16" />
              </div>

              <BaseCityMapCanvas
                pickup={selectedTrip.pickup[locale]}
                dropoff={selectedTrip.dropoff[locale]}
                etaMin={Math.max(2, selectedTrip.etaMin)}
                distanceKm={selectedTrip.distanceKm}
                routeVariant={selectedIdx >= 0 ? selectedIdx : 0}
                locale={locale}
              />

              <div
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="ubr-tabular grid grid-cols-3 gap-2 p-3 text-center text-xs"
              >
                <div>
                  <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[10px]">
                    {isZh ? "车牌号" : "Plate"}
                  </div>
                  <div style={{ fontFamily: "var(--ubr-font-mono)" }} className="mt-0.5 font-bold">
                    {selectedTrip.plate}
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[10px]">
                    {isZh ? "司机评分" : "Rating"}
                  </div>
                  <div className="mt-0.5 inline-flex items-center gap-0.5 font-bold">
                    <BaseIcon icon={Star} size="xs" />
                    <span>{selectedTrip.rating}</span>
                  </div>
                </div>
                <div>
                  <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[10px]">
                    {isZh ? "上车安全码" : "Safety PIN"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-route-ink)" }}
                    className="mt-0.5 font-bold"
                  >
                    {selectedTrip.pinCode}
                  </div>
                </div>
              </div>

              {dispatchAction ? (
                <div
                  style={{
                    backgroundColor: "var(--ubr-positive-soft)",
                    color: "var(--ubr-positive-ink)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="ubr-card-in flex items-center gap-2 px-3 py-2 text-xs font-semibold"
                >
                  <BaseIcon icon={CheckCircle2} size="xs" />
                  <span>{dispatchAction}</span>
                </div>
              ) : null}

              <div className="grid grid-cols-2 gap-2">
                <BaseButton
                  variant="primary"
                  size="sm"
                  onClick={() =>
                    setDispatchAction(
                      isZh
                        ? `已向乘客 ${selectedTrip.rider} 推送精准上车点引导。`
                        : `Sent curb pickup guidance to rider ${selectedTrip.rider}.`
                    )
                  }
                >
                  <BaseIcon icon={Phone} size="xs" />
                  <span>{isZh ? "推送上车引导" : "Ping Rider"}</span>
                </BaseButton>
                <BaseButton
                  variant="secondary"
                  size="sm"
                  onClick={() =>
                    setDispatchAction(
                      isZh
                        ? `已为行程 ${selectedTrip.id} 开启 RideCheck 安全追踪。`
                        : `RideCheck live monitoring armed for ${selectedTrip.id}.`
                    )
                  }
                >
                  <BaseIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "安全核查" : "RideCheck"}</span>
                </BaseButton>
              </div>
            </BaseCard>
          </div>
        )}
      </div>
    </div>
  );
}
