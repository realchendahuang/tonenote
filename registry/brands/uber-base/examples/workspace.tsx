import { Car, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  BaseBadge,
  BaseButton,
  BaseCard,
  BaseIcon,
  BaseInputWell,
  MetroRideMark,
} from "../primitives";

type TripStatus = "all" | "en-route" | "arriving" | "completed";

interface DispatchTrip {
  id: string;
  rider: string;
  driver: string;
  plate: string;
  tier: string;
  pickup: { zh: string; en: string };
  dropoff: { zh: string; en: string };
  etaMin: number;
  fareUsd: number;
  status: Exclude<TripStatus, "all">;
}

const DISPATCH_TRIPS: DispatchTrip[] = [
  {
    id: "MR-8841",
    rider: "Chen M.",
    driver: "Lin K.",
    plate: "EV·4829A",
    tier: "MetroGreen",
    pickup: { zh: "陆家嘴环路 100 号", en: "100 Harbor Loop" },
    dropoff: { zh: "虹桥机场 T2", en: "Airport Terminal 2" },
    etaMin: 2,
    fareUsd: 26.4,
    status: "arriving",
  },
  {
    id: "MR-8842",
    rider: "S. Patel",
    driver: "Marcus D.",
    plate: "BX·9104K",
    tier: "MetroBlack",
    pickup: { zh: "中央商务区西门", en: "Financial Plaza West" },
    dropoff: { zh: "科技园 4 号楼", en: "Tech Park Building 4" },
    etaMin: 9,
    fareUsd: 41.2,
    status: "en-route",
  },
  {
    id: "MR-8843",
    rider: "H. Sato",
    driver: "Elena R.",
    plate: "MX·3318J",
    tier: "MetroX",
    pickup: { zh: "北站东广场", en: "North Rail Concourse" },
    dropoff: { zh: "美术馆南路", en: "Museum Ave South" },
    etaMin: 14,
    fareUsd: 14.8,
    status: "en-route",
  },
  {
    id: "MR-8844",
    rider: "A. Kim",
    driver: "Zhou W.",
    plate: "MC·7750P",
    tier: "MetroComfort",
    pickup: { zh: "湾畔会展中心", en: "Bayfront Convention Ctr" },
    dropoff: { zh: "静安酒店大堂", en: "Grand Central Hotel" },
    etaMin: 0,
    fareUsd: 19.5,
    status: "completed",
  },
];

export default function BaseWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<TripStatus>("all");
  const [query, setQuery] = React.useState("");

  const q = query.trim().toLowerCase();
  const visible = DISPATCH_TRIPS.filter((t) => {
    if (status !== "all" && t.status !== status) return false;
    if (!q) return true;
    return `${t.id} ${t.driver} ${t.plate} ${t.tier} ${t.pickup.zh} ${t.pickup.en} ${t.dropoff.zh} ${t.dropoff.en}`
      .toLowerCase()
      .includes(q);
  });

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
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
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
              className="text-xl font-extrabold tracking-[-0.025em] sm:text-2xl"
            >
              {isZh ? "城市行程队列与车辆状态" : "Active Trip Queue & Driver Status"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BaseBadge tone="route" dot pulse>
              {isZh ? "4 辆车在线" : "4 Trips Live"}
            </BaseBadge>
            <BaseButton variant="secondary" size="sm" onClick={() => setQuery("ZZ-9999-EMPTY")}>
              <span>{isZh ? "测试空状态" : "Preview Empty State"}</span>
            </BaseButton>
          </div>
        </header>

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

        {/* Trip Cards or Empty-State Recovery */}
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
              <h2
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-base font-extrabold"
              >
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
          <div className="grid gap-3.5 md:grid-cols-2">
            {visible.map((trip) => {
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
                <BaseCard key={trip.id} className="min-w-0 space-y-3.5 p-4">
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

                  {/* Mini pickup-dropoff rail */}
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
                      <span style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink)" }}>
                        {trip.plate}
                      </span>
                    </div>
                    <div
                      style={{ fontFamily: "var(--ubr-font-mono)" }}
                      className="text-sm font-extrabold"
                    >
                      ${trip.fareUsd.toFixed(2)}
                    </div>
                  </div>
                </BaseCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
