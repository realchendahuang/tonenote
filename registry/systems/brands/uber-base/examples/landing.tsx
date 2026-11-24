import {
  ArrowRight,
  ArrowUpDown,
  Briefcase,
  CalendarClock,
  Car,
  CheckCircle2,
  Clock,
  MapPin,
  Package,
  ShieldCheck,
} from "lucide-react";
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
  VEHICLE_TIERS,
} from "../primitives";

type BookingMode = "ride" | "package" | "reserve" | "hourly";

export default function BaseLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<BookingMode>("ride");
  const [pickup, setPickup] = React.useState(
    isZh ? "静安嘉里中心南门" : "Midtown Transit Hub Gate 3"
  );
  const [dropoff, setDropoff] = React.useState(
    isZh ? "浦东国际机场 T2 出发层" : "International Airport Terminal 2"
  );
  const [timing, setTiming] = React.useState<"now" | "later">("now");
  const [quoted, setQuoted] = React.useState(true);
  const [selectedTierIdx, setSelectedTierIdx] = React.useState(0);
  const [routeVariant, setRouteVariant] = React.useState(0);

  const handleQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoted(true);
    setRouteVariant((v) => v + 1);
  };

  const handleSwap = () => {
    setPickup(dropoff);
    setDropoff(pickup);
    setRouteVariant((v) => v + 1);
  };

  const modeTabs: Array<{
    id: BookingMode;
    icon: typeof Car;
    label: { zh: string; en: string };
    headline: { zh: string; en: string };
  }> = [
    {
      id: "ride",
      icon: Car,
      label: { zh: "即刻出行", en: "Ride" },
      headline: {
        zh: "城市即行，随叫随到",
        en: "Go anywhere with MetroRide",
      },
    },
    {
      id: "package",
      icon: Package,
      label: { zh: "同城闪送", en: "Package" },
      headline: {
        zh: "全城文件与包裹即时直达",
        en: "Send packages across town in minutes",
      },
    },
    {
      id: "reserve",
      icon: CalendarClock,
      label: { zh: "提前预约", en: "Reserve" },
      headline: {
        zh: "提前锁定机场与早班专车",
        en: "Reserve your airport ride in advance",
      },
    },
    {
      id: "hourly",
      icon: Briefcase,
      label: { zh: "包车日程", en: "Hourly" },
      headline: {
        zh: "多站商务行程按小时随行",
        en: "Keep a driver on standby by the hour",
      },
    },
  ];

  const activeTab = modeTabs.find((m) => m.id === mode) ?? modeTabs[0];

  const suggestions = [
    {
      id: "ride" as BookingMode,
      title: { zh: "快车 Ride", en: "Ride" },
      desc: {
        zh: "随时随地一键叫车，全天候透明一口价出发。",
        en: "Go anywhere with MetroRide. Request a ride, hop in, and go.",
      },
      tier: "metro-x" as const,
    },
    {
      id: "reserve" as BookingMode,
      title: { zh: "预约 Reserve", en: "Reserve" },
      desc: {
        zh: "最多提前 90 天锁定接送机与清晨出发时间。",
        en: "Reserve your ride in advance so you can relax on travel day.",
      },
      tier: "metro-comfort" as const,
    },
    {
      id: "package" as BookingMode,
      title: { zh: "纯电 Green", en: "MetroGreen EV" },
      desc: {
        zh: "100% 零排放纯电车队，静音舒适穿梭城市核心区。",
        en: "All-electric zero-emission rides across major downtown corridors.",
      },
      tier: "metro-green" as const,
    },
    {
      id: "hourly" as BookingMode,
      title: { zh: "礼宾 Black", en: "MetroBlack" },
      desc: {
        zh: "高分专业礼宾司机与行政级座舱，支持静音偏好。",
        en: "Executive sedans with top-rated drivers and quiet-cabin defaults.",
      },
      tier: "metro-black" as const,
    },
  ];

  const modeMultiplier =
    mode === "package" ? 0.72 : mode === "reserve" ? 1.12 : mode === "hourly" ? 2.4 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-canvas)",
        color: "var(--ubr-ink)",
        fontFamily: "var(--ubr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Full-Bleed Pure Black Top Navigation Bar */}
      <BaseUberNavBar activeNav="ride" locale={locale} />

      <div className="mx-auto max-w-6xl space-y-14 px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        {/* Split Booking Hero + Live Architectural Street Map */}
        <section className="grid items-start gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            {/* Uber.com Mode Switcher Tabs with 2px Sharp Active Rule */}
            <div
              style={{ borderBottom: "1px solid var(--ubr-border)" }}
              className="flex flex-wrap items-center gap-5"
            >
              {modeTabs.map((tab) => {
                const active = tab.id === mode;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setMode(tab.id);
                      setQuoted(true);
                    }}
                    style={{
                      color: active ? "var(--ubr-ink)" : "var(--ubr-ink-muted)",
                      borderBottom: active
                        ? "2.5px solid var(--ubr-ink)"
                        : "2.5px solid transparent",
                    }}
                    className="ubr-btn-motion -mb-[1px] inline-flex cursor-pointer items-center gap-1.5 pb-3 text-xs font-bold"
                  >
                    <BaseIcon icon={tab.icon} size="sm" />
                    <span>{tab.label[locale]}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-2.5">
              <h1
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-3xl leading-[1.06] font-bold tracking-[-0.04em] sm:text-5xl"
              >
                {activeTab.headline[locale]}
              </h1>
              <p
                style={{ color: "var(--ubr-ink-secondary)" }}
                className="max-w-lg text-sm leading-relaxed"
              >
                {isZh
                  ? "输入上车地点与目的地，立即预览实时路网、透明一口价与最近纯电车队接驾时间。"
                  : "Enter pickup and dropoff to see live street routing, upfront pricing, and nearest EV pickup ETA."}
              </p>
            </div>

            {/* Pickup / Dropoff Soft Gray Recessed Input Wells */}
            <form onSubmit={handleQuote} className="space-y-3">
              <div className="relative space-y-2.5">
                <BaseInputWell
                  value={pickup}
                  onChange={(e) => setPickup(e.target.value)}
                  aria-label={isZh ? "上车地点" : "Pickup location"}
                  placeholder={isZh ? "输入上车地点" : "Pickup location"}
                  leading={
                    <span
                      style={{ backgroundColor: "var(--ubr-ink)" }}
                      className="block h-2.5 w-2.5 rounded-full"
                    />
                  }
                  trailing={
                    <button
                      type="button"
                      onClick={handleSwap}
                      title={isZh ? "互换起终点" : "Swap pickup and dropoff"}
                      aria-label={isZh ? "互换起终点" : "Swap locations"}
                      style={{ color: "var(--ubr-ink-muted)" }}
                      className="cursor-pointer rounded p-1 hover:text-[var(--ubr-ink)]"
                    >
                      <BaseIcon icon={ArrowUpDown} size="xs" />
                    </button>
                  }
                />
                <BaseInputWell
                  value={dropoff}
                  onChange={(e) => setDropoff(e.target.value)}
                  aria-label={isZh ? "目的地" : "Dropoff destination"}
                  placeholder={isZh ? "输入目的地" : "Dropoff location"}
                  leading={
                    <span
                      style={{ backgroundColor: "var(--ubr-ink)" }}
                      className="block h-2.5 w-2.5 rounded-[1px]"
                    />
                  }
                />
              </div>

              {/* Pickup Now vs Schedule Pill Strip */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {(
                  [
                    { id: "now", label: isZh ? "现在出发" : "Pickup now" },
                    { id: "later", label: isZh ? "预约出发" : "Schedule later" },
                  ] as const
                ).map((t) => {
                  const active = timing === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setTiming(t.id)}
                      style={{
                        backgroundColor: active ? "var(--ubr-primary)" : "var(--ubr-bg-well)",
                        color: active ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink)",
                        borderRadius: "var(--ubr-radius-pill)",
                      }}
                      className="ubr-btn-motion ubr-focus-ring inline-flex cursor-pointer items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold"
                    >
                      <BaseIcon icon={Clock} size="xs" />
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <BaseButton type="submit" variant="primary" size="lg">
                  <span>{isZh ? "查看实时价格" : "See prices"}</span>
                  <BaseIcon icon={ArrowRight} size="sm" />
                </BaseButton>
                <BaseButton variant="secondary" size="lg" onClick={() => setMode("reserve")}>
                  <span>{isZh ? "登录查看常用地址" : "Log in for saved places"}</span>
                </BaseButton>
              </div>
            </form>

            {/* Instant Interactive Upfront Fare Selector Strip */}
            {quoted ? (
              <div className="ubr-card-in grid grid-cols-2 gap-2 pt-1">
                {VEHICLE_TIERS.slice(0, 4).map((tier, idx) => {
                  const active = idx === selectedTierIdx;
                  const price = (tier.baseFare + 19.4 * 0.95 * tier.multiplier) * modeMultiplier;
                  return (
                    <button
                      key={tier.id}
                      type="button"
                      onClick={() => setSelectedTierIdx(idx)}
                      style={{
                        backgroundColor: "var(--ubr-bg-card)",
                        border: active
                          ? "2px solid var(--ubr-border-strong)"
                          : "1px solid var(--ubr-border)",
                        borderRadius: "var(--ubr-radius-sm)",
                      }}
                      className="ubr-btn-motion ubr-focus-ring flex min-w-0 cursor-pointer items-center justify-between gap-2 p-2.5 text-left"
                    >
                      <div className="min-w-0">
                        <div className="truncate text-xs font-bold">{tier.name}</div>
                        <div
                          style={{ color: "var(--ubr-route-ink)" }}
                          className="text-[10px] font-semibold"
                        >
                          {tier.etaMin} {isZh ? "分钟接驾" : "min"}
                        </div>
                      </div>
                      <span
                        style={{ fontFamily: "var(--ubr-font-mono)" }}
                        className="ubr-tabular shrink-0 text-xs font-bold"
                      >
                        ${price.toFixed(2)}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}
          </div>

          {/* Right Column: Live Architectural City Route Map */}
          <div className="min-w-0 space-y-3 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-bold">
                <BaseIcon icon={MapPin} size="xs" className="text-[var(--ubr-route)]" />
                <span>{isZh ? "实时路网与派单轨迹" : "Live Route & Fleet Coverage"}</span>
              </span>
              <BaseBadge tone="route" dot pulse>
                {isZh ? "附近 14 辆纯电车在线" : "14 EV cars nearby"}
              </BaseBadge>
            </div>

            <BaseCityMapCanvas
              pickup={pickup}
              dropoff={dropoff}
              etaMin={timing === "later" ? 26 : 24}
              distanceKm={19.4}
              routeVariant={routeVariant}
              locale={locale}
            />

            {/* Dispatched Driver ETA Strip */}
            <BaseCard className="flex flex-wrap items-center justify-between gap-3 p-3.5">
              <div className="flex min-w-0 items-center gap-3">
                <BaseVehicleSilhouette
                  tierId={(VEHICLE_TIERS[selectedTierIdx] ?? VEHICLE_TIERS[0]).id}
                  className="h-8 w-16"
                />
                <div className="min-w-0">
                  <div className="text-xs font-bold">
                    {(VEHICLE_TIERS[selectedTierIdx] ?? VEHICLE_TIERS[0]).name} ·{" "}
                    <span style={{ color: "var(--ubr-route-ink)" }}>
                      {(VEHICLE_TIERS[selectedTierIdx] ?? VEHICLE_TIERS[0]).etaMin}{" "}
                      {isZh ? "分钟到达" : "min away"}
                    </span>
                  </div>
                  <div style={{ color: "var(--ubr-ink-muted)" }} className="truncate text-[11px]">
                    {(VEHICLE_TIERS[selectedTierIdx] ?? VEHICLE_TIERS[0]).tagline[locale]}
                  </div>
                </div>
              </div>
              <BaseBadge tone="positive" dot>
                {isZh ? "4 位安全码护航" : "PIN Verified"}
              </BaseBadge>
            </BaseCard>
          </div>
        </section>

        {/* Authentic Uber.com "Suggestions" Flat #f6f6f6 4-Tile Section */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-2xl font-bold tracking-[-0.03em]"
            >
              {isZh ? "出行推荐" : "Suggestions"}
            </h2>
            <span style={{ color: "var(--ubr-ink-muted)" }} className="text-xs">
              {isZh ? "点击卡片切换上方预订模式" : "Select a service to switch booking mode"}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {suggestions.map((card) => (
              <div
                key={card.title.en}
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  borderRadius: "var(--ubr-radius-md)",
                }}
                className="flex min-w-0 flex-col justify-between gap-4 p-4"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0 space-y-1.5">
                    <h3
                      style={{ fontFamily: "var(--ubr-font-display)" }}
                      className="text-sm font-bold"
                    >
                      {card.title[locale]}
                    </h3>
                    <p
                      style={{ color: "var(--ubr-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {card.desc[locale]}
                    </p>
                  </div>
                  <BaseVehicleSilhouette tierId={card.tier} className="h-9 w-16 shrink-0" />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setMode(card.id)}
                    style={{
                      backgroundColor: "var(--ubr-bg-card)",
                      color: "var(--ubr-ink)",
                      borderRadius: "var(--ubr-radius-pill)",
                    }}
                    className="ubr-btn-motion ubr-focus-ring cursor-pointer px-3.5 py-1.5 text-xs font-semibold shadow-2xs"
                  >
                    {isZh ? "查看详情" : "Details"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Drive & Business High-Contrast Editorial Split */}
        <section
          style={{ borderTop: "1px solid var(--ubr-border)" }}
          className="grid items-center gap-8 pt-10 lg:grid-cols-12"
        >
          <div className="min-w-0 space-y-4 lg:col-span-6">
            <BaseBadge tone="neutral">
              {isZh ? "企业出行与合作车队" : "METRORIDE FOR BUSINESS"}
            </BaseBadge>
            <h2
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-2xl leading-[1.1] font-bold tracking-[-0.03em] sm:text-4xl"
            >
              {isZh
                ? "全球 10,000+ 城市一致的商旅与车队管理"
                : "The MetroRide platform, reimagined for business"}
            </h2>
            <p style={{ color: "var(--ubr-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "统一的差旅报销策略、自动月度电子发票、机场优先调度与全天候安全监控面板，让团队全球出行零摩擦。"
                : "Manage global employee travel policies, automated expense receipts, airport priority dispatch, and 24/7 RideCheck safety from one monochrome console."}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <BaseButton variant="primary" size="md">
                <span>{isZh ? "开通企业账户" : "Get started"}</span>
                <BaseIcon icon={ArrowRight} size="xs" />
              </BaseButton>
              <BaseButton variant="tertiary" size="md">
                <span>{isZh ? "了解司机招募" : "Drive with us"}</span>
              </BaseButton>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:col-span-6">
            {[
              {
                val: "3.2 min",
                title: isZh ? "核心区平均接驾" : "Avg. downtown pickup",
                sub: isZh ? "覆盖 72 座国际枢纽机场" : "Across 72 major airport hubs",
              },
              {
                val: "100%",
                title: isZh ? "一口价透明账单" : "Upfront fare certainty",
                sub: isZh ? "含过路费与电子报销凭证" : "Tolls & auto receipts included",
              },
              {
                val: "4-Digit",
                title: isZh ? "上车安全码核验" : "PIN RideCheck",
                sub: isZh ? "核对后方可开启行程计费" : "Verified before every trip begins",
              },
              {
                val: "64% EV",
                title: isZh ? "纯电静音车队占比" : "Zero-emission EV share",
                sub: isZh ? "支持碳排月度核算导出" : "Monthly ESG emissions ledger",
              },
            ].map((item) => (
              <BaseCard key={item.val} className="min-w-0 space-y-1.5 p-4">
                <div
                  style={{ fontFamily: "var(--ubr-font-mono)" }}
                  className="ubr-tabular text-2xl font-bold tracking-tight"
                >
                  {item.val}
                </div>
                <div className="text-xs font-bold">{item.title}</div>
                <div style={{ color: "var(--ubr-ink-muted)" }} className="text-[11px]">
                  {item.sub}
                </div>
              </BaseCard>
            ))}
          </div>
        </section>
      </div>

      {/* Signature Pure Black Official Footer Band */}
      <footer
        style={{
          backgroundColor: "var(--ubr-nav-bg)",
          color: "var(--ubr-nav-ink)",
        }}
        className="mt-8 w-full px-4 py-10 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <div
                style={{ fontFamily: "var(--ubr-font-display)" }}
                className="text-xl font-bold tracking-[-0.03em]"
              >
                MetroRide
              </div>
              <div style={{ color: "var(--ubr-nav-muted)" }} className="text-xs">
                {isZh ? "访问帮助中心 · 24/7 行程安全支持" : "Visit Help Center · 24/7 Trip Safety"}
              </div>
            </div>
            <div className="inline-flex items-center gap-2 text-xs text-white/80">
              <BaseIcon icon={ShieldCheck} size="sm" />
              <span>
                {isZh ? "全程加密定位与异常停留监测" : "Encrypted GPS & RideCheck Active"}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 border-t border-white/12 pt-6 text-xs sm:grid-cols-4">
            {[
              {
                heading: isZh ? "公司" : "Company",
                links: isZh
                  ? ["关于我们", "新闻中心", "投资者关系", "加入团队"]
                  : ["About us", "Newsroom", "Investors", "Careers"],
              },
              {
                heading: isZh ? "出行产品" : "Products",
                links: isZh
                  ? ["即刻出行", "预约专车", "同城闪送", "企业差旅"]
                  : ["Ride", "Reserve", "Package", "MetroRide for Business"],
              },
              {
                heading: isZh ? "城市与安全" : "Global Citizenship",
                links: isZh
                  ? ["安全守护", "零排放承诺", "无障碍出行", "机场指南"]
                  : ["Safety", "Sustainability", "Accessibility", "Airports"],
              },
              {
                heading: isZh ? "技术与规范" : "Platform",
                links: isZh
                  ? ["调度开放接口", "车队合作伙伴", "实时路况", "帮助中心"]
                  : ["Dispatch API", "Fleet Partners", "Live Traffic", "Help Center"],
              },
            ].map((col) => (
              <div key={col.heading} className="space-y-2.5">
                <div className="font-bold text-white">{col.heading}</div>
                <ul className="space-y-1.5" style={{ color: "var(--ubr-nav-muted)" }}>
                  {col.links.map((lnk) => (
                    <li key={lnk} className="cursor-pointer hover:text-white">
                      {lnk}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ color: "var(--ubr-nav-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t border-white/12 pt-5 text-[11px]"
          >
            <span>© 2026 MetroRide Technologies Inc.</span>
            <div className="flex items-center gap-4">
              <span className="inline-flex items-center gap-1">
                <BaseIcon icon={CheckCircle2} size="xs" />
                <span>{isZh ? "隐私条款 · 服务协议" : "Privacy · Terms · Accessibility"}</span>
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
