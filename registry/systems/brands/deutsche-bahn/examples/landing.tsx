import {
  ArrowLeftRight,
  ArrowRight,
  Calendar,
  Clock,
  CreditCard,
  MapPin,
  ShieldCheck,
  Sparkles,
  TrainFront,
  Wifi,
} from "lucide-react";
import * as React from "react";
import {
  DbxButton,
  DbxCard,
  DbxCoachSequence,
  DbxCorridorHeroSvg,
  DbxDelayBadge,
  DbxHeader,
  DbxInfotext,
  DbxNotification,
  DbxOccupancyMeter,
  DbxPlatformBadge,
  DbxTrainClassPill,
} from "../primitives";

const HUBS = [
  "Frankfurt (Main) Hbf",
  "München Hbf",
  "Berlin Hbf",
  "Hamburg Hbf",
  "Köln Hbf",
  "Zürich HB",
];

const SPARPREIS_DEALS = [
  {
    id: "fra-muc",
    from: "Frankfurt (Main) Hbf",
    to: "München Hbf",
    train: "ICE 594",
    duration: "3h 14m",
    price: 17.99,
    platform: "Gl. 7",
    delay: 4,
    occupancy: "medium" as const,
    via: { zh: "经停 Mannheim · Stuttgart", en: "via Mannheim · Stuttgart" },
  },
  {
    id: "ber-ham",
    from: "Berlin Hbf",
    to: "Hamburg Hbf",
    train: "ICE 804",
    duration: "1h 44m",
    price: 19.99,
    platform: "Gl. 5",
    delay: 0,
    occupancy: "low" as const,
    via: { zh: "直达高铁 · 250 km/h", en: "Non-stop Sprinter · 250 km/h" },
  },
  {
    id: "cgn-zrh",
    from: "Köln Hbf",
    to: "Zürich HB",
    train: "ICE 103",
    duration: "4h 38m",
    price: 29.99,
    platform: "Gl. 4",
    delay: 0,
    occupancy: "medium" as const,
    via: { zh: "莱茵河谷跨境高速线", en: "Rhine Valley Cross-Border ICE" },
  },
];

export default function DeutscheBahnLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState("search");
  const [origin, setOrigin] = React.useState("Frankfurt (Main) Hbf");
  const [dest, setDest] = React.useState("München Hbf");
  const [bahncard, setBahncard] = React.useState<"none" | "bc25" | "bc50">("bc25");
  const [directOnly, setDirectOnly] = React.useState(true);
  const [searching, setSearching] = React.useState(false);
  const [selectedDealId, setSelectedDealId] = React.useState("fra-muc");
  const [quickResult, setQuickResult] = React.useState<{
    train: string;
    dep: string;
    arr: string;
    platform: string;
    fare: string;
  } | null>(null);

  const discountFactor = bahncard === "bc50" ? 0.5 : bahncard === "bc25" ? 0.75 : 1;

  const handleSwap = () => {
    setOrigin(dest);
    setDest(origin);
    setQuickResult(null);
  };

  const handleQuickLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearching(true);
    setQuickResult(null);
    window.setTimeout(() => {
      setSearching(false);
      const baseFare = origin === dest ? 14.9 : directOnly ? 49.9 : 37.9;
      setQuickResult({
        train: directOnly ? "ICE 594" : "ICE 772 + ICE 611",
        dep: "14:28",
        arr: directOnly ? "17:42" : "18:05",
        platform: "Gl. 7",
        fare: `€${(baseFare * discountFactor).toFixed(2)}`,
      });
    }, 480);
  };

  const applyDeal = (deal: (typeof SPARPREIS_DEALS)[number]) => {
    setSelectedDealId(deal.id);
    setOrigin(deal.from);
    setDest(deal.to);
    setQuickResult({
      train: deal.train,
      dep: "14:28",
      arr: "17:42",
      platform: deal.platform,
      fare: `€${(deal.price * discountFactor).toFixed(2)}`,
    });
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
      {/* Official DB UX Header with 4px Pulse Red top beam */}
      <DbxHeader locale={locale} activeNav={activeNav} onNavChange={setActiveNav} />

      {/* Architectural High-Speed Corridor Hero Band */}
      <section
        style={{
          backgroundColor: "var(--dbx-bg-hero)",
          color: "var(--dbx-hero-ink)",
        }}
        className="w-full px-4 pt-8 pb-16 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl items-center gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3.5 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-[4px] bg-white/10 px-2.5 py-1 font-mono text-[11px] font-bold tracking-[0.08em] text-[#ff828c] uppercase">
              <TrainFront size={13} />
              <span>
                {isZh ? "欧陆高铁枢纽 · 实时全网调度" : "EURORAIL EXPRESS · LIVE NETWORK"}
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--dbx-font-display)" }}
              className="text-2xl leading-[1.12] font-extrabold tracking-[-0.025em] sm:text-4xl"
            >
              {isZh
                ? "清晰每一分钟发车、股道变更与站台编组。"
                : "Clarity for every departure, track change, and coach sector."}
            </h1>
            <p
              style={{ color: "var(--dbx-hero-muted)" }}
              className="max-w-xl text-sm leading-relaxed"
            >
              {isZh
                ? "连接德国及中欧 5,400 余座铁路枢纽：一站查询高速直达与联程换乘、即时掌握 Gl. 股道变更与 A–F 站台车厢停靠位置。"
                : "Connecting 5,400+ stations across Germany and Central Europe with live high-speed timetables, real-time platform updates, and coach sector guidance."}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-1 font-mono text-xs text-[#c8d1dc]">
              <span>5,400+ {isZh ? "联网枢纽站" : "Connected Stations"}</span>
              <span>·</span>
              <span>94.2% {isZh ? "干线准点率" : "Corridor On-Time"}</span>
              <span>·</span>
              <span>300 km/h ICE</span>
            </div>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="rounded-[8px] border border-white/12 bg-white/5 p-3">
              <DbxCorridorHeroSvg />
            </div>
          </div>
        </div>
      </section>

      <main className="mx-auto -mt-10 max-w-6xl space-y-6 px-4 pb-8 sm:px-6">
        {/* Elevated bahn.de Floating Journey Search Widget */}
        <DbxCard pulseBar className="p-5 sm:p-6">
          <form onSubmit={handleQuickLookup} className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-base font-extrabold text-[var(--dbx-ink)]"
              >
                {isZh ? "快速联程时刻与票价查询" : "Quick Journey & Fare Finder"}
              </h2>
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "none", label: isZh ? "无折扣卡" : "Standard" },
                    { id: "bc25", label: "BahnCard 25" },
                    { id: "bc50", label: "BahnCard 50" },
                  ] as const
                ).map((bc) => {
                  const active = bahncard === bc.id;
                  return (
                    <button
                      key={bc.id}
                      type="button"
                      onClick={() => setBahncard(bc.id)}
                      style={{
                        backgroundColor: active
                          ? "var(--dbx-platform-bg)"
                          : "var(--dbx-bg-elevated)",
                        color: active ? "var(--dbx-platform-fg)" : "var(--dbx-ink-secondary)",
                        borderColor: active ? "var(--dbx-platform-bg)" : "var(--dbx-border)",
                        borderRadius: "var(--dbx-radius-sm)",
                      }}
                      className="dbx-motion cursor-pointer border px-2.5 py-1 text-[11px] font-bold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
                    >
                      {bc.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="grid gap-3 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 lg:col-span-4">
                <label
                  htmlFor="dbx-origin"
                  className="mb-1 block text-xs font-bold text-[var(--dbx-ink-secondary)]"
                >
                  {isZh ? "出发车站 (Von)" : "From (Von)"}
                </label>
                <select
                  id="dbx-origin"
                  value={origin}
                  onChange={(e) => setOrigin(e.target.value)}
                  style={{
                    backgroundColor: "var(--dbx-bg-surface)",
                    borderColor: "var(--dbx-border-strong)",
                    borderRadius: "var(--dbx-radius-sm)",
                    color: "var(--dbx-ink)",
                  }}
                  className="dbx-input-ring w-full border px-3 py-2.5 text-sm font-semibold outline-none"
                >
                  {HUBS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-center lg:col-span-1">
                <button
                  type="button"
                  onClick={handleSwap}
                  aria-label={isZh ? "互换出发与到达车站" : "Swap origin and destination"}
                  style={{
                    backgroundColor: "var(--dbx-bg-elevated)",
                    borderColor: "var(--dbx-border-strong)",
                    borderRadius: "var(--dbx-radius-sm)",
                    color: "var(--dbx-ink)",
                  }}
                  className="dbx-motion flex h-10 w-10 cursor-pointer items-center justify-center border hover:bg-[var(--dbx-bg-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
                >
                  <ArrowLeftRight size={15} />
                </button>
              </div>

              <div className="min-w-0 lg:col-span-4">
                <label
                  htmlFor="dbx-dest"
                  className="mb-1 block text-xs font-bold text-[var(--dbx-ink-secondary)]"
                >
                  {isZh ? "到达车站 (Nach)" : "To (Nach)"}
                </label>
                <select
                  id="dbx-dest"
                  value={dest}
                  onChange={(e) => setDest(e.target.value)}
                  style={{
                    backgroundColor: "var(--dbx-bg-surface)",
                    borderColor: "var(--dbx-border-strong)",
                    borderRadius: "var(--dbx-radius-sm)",
                    color: "var(--dbx-ink)",
                  }}
                  className="dbx-input-ring w-full border px-3 py-2.5 text-sm font-semibold outline-none"
                >
                  {HUBS.map((h) => (
                    <option key={h} value={h}>
                      {h}
                    </option>
                  ))}
                </select>
              </div>

              <div className="min-w-0 lg:col-span-3">
                <DbxButton
                  type="submit"
                  variant="primary"
                  loading={searching}
                  className="w-full py-2.5"
                >
                  <span>
                    {searching
                      ? isZh
                        ? "检索时刻表…"
                        : "Searching…"
                      : isZh
                        ? "查询车次 (Suchen)"
                        : "Search Trains"}
                  </span>
                  <ArrowRight size={15} />
                </DbxButton>
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--dbx-border)] pt-3 text-xs">
              <div className="flex flex-wrap items-center gap-4">
                <label className="inline-flex cursor-pointer items-center gap-2 font-semibold text-[var(--dbx-ink)]">
                  <input
                    type="checkbox"
                    checked={directOnly}
                    onChange={(e) => setDirectOnly(e.target.checked)}
                    className="h-4 w-4 accent-[#ec0016]"
                  />
                  <span>{isZh ? "仅直达高速列车" : "Direct connections only"}</span>
                </label>
                <span className="inline-flex items-center gap-1.5 text-[var(--dbx-ink-muted)]">
                  <Calendar size={13} />
                  <span>{isZh ? "今日 · 14:25 后出发" : "Today · Departing after 14:25"}</span>
                </span>
              </div>
              <DbxInfotext tone="info">
                {bahncard === "none"
                  ? isZh
                    ? "当前显示标准 2 等座票价"
                    : "Showing standard 2nd class fares"
                  : isZh
                    ? `已自动应用 ${bahncard.toUpperCase()} 铁路折扣`
                    : `${bahncard.toUpperCase()} rail discount applied`}
              </DbxInfotext>
            </div>

            {quickResult ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-pulse-bar)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="dbx-arrive flex flex-wrap items-center justify-between gap-3 border border-l-4 px-4 py-3"
              >
                <div className="flex flex-wrap items-center gap-2.5">
                  <DbxTrainClassPill
                    trainClass="ICE"
                    number={quickResult.train.replace("ICE ", "")}
                  />
                  <span className="dbx-tabular font-mono text-sm font-extrabold text-[var(--dbx-ink)]">
                    {quickResult.dep} → {quickResult.arr}
                  </span>
                  <span className="text-xs font-semibold text-[var(--dbx-ink-secondary)]">
                    {origin} → {dest}
                  </span>
                  <DbxPlatformBadge platform={quickResult.platform} />
                </div>
                <div className="flex items-center gap-3">
                  <span className="dbx-tabular font-mono text-lg font-extrabold text-[var(--dbx-pulse-ink)]">
                    {quickResult.fare}
                  </span>
                  <DbxDelayBadge delayMin={0} locale={locale} />
                </div>
              </div>
            ) : null}
          </form>
        </DbxCard>

        {/* Live Corridor Advisory Notification */}
        <DbxNotification
          tone="info"
          headline={
            isZh
              ? "莱茵-美因高速走廊运行通告（实时更新）"
              : "Rhine-Main High-Speed Corridor Advisory (Live)"
          }
        >
          {isZh
            ? "法兰克福至斯图加特干线全线畅通，ICE 594 今日以双联编组运行，A–F 全区段开放免费 Wi-Fi 与静音工作区。"
            : "Frankfurt-Stuttgart high-speed corridor running smoothly; ICE 594 operates in double-traction across platform sectors A-F with onboard Wi-Fi."}
        </DbxNotification>

        {/* Super Sparpreis Featured Corridor Cards */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-[var(--dbx-pulse-ink)]" />
              <h2
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-base font-extrabold text-[var(--dbx-ink)]"
              >
                {isZh ? "Super Sparpreis 今日热门高速走廊" : "Super Sparpreis Featured Corridors"}
              </h2>
            </div>
            <span className="font-mono text-xs text-[var(--dbx-ink-muted)]">
              {isZh ? "点击卡片即时带入检索" : "Select corridor to preview fare"}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {SPARPREIS_DEALS.map((deal) => {
              const isSelected = deal.id === selectedDealId;
              const finalPrice = (deal.price * discountFactor).toFixed(2);
              return (
                <button
                  key={deal.id}
                  type="button"
                  onClick={() => applyDeal(deal)}
                  style={{
                    backgroundColor: "var(--dbx-bg-surface)",
                    borderColor: isSelected ? "var(--dbx-pulse-bar)" : "var(--dbx-border)",
                    borderRadius: "var(--dbx-radius-md)",
                    boxShadow: isSelected ? "var(--dbx-shadow-elevated)" : "var(--dbx-shadow-card)",
                  }}
                  className="dbx-motion cursor-pointer space-y-3 border p-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <DbxTrainClassPill trainClass="ICE" number={deal.train.replace("ICE ", "")} />
                    <DbxPlatformBadge platform={deal.platform} />
                  </div>
                  <div>
                    <div className="text-sm font-extrabold text-[var(--dbx-ink)]">
                      {deal.from} → {deal.to}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--dbx-ink-muted)]">
                      {isZh ? deal.via.zh : deal.via.en}
                    </div>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--dbx-border)] pt-2.5">
                    <div className="space-y-1">
                      <span className="dbx-tabular inline-flex items-center gap-1 font-mono text-xs font-bold text-[var(--dbx-ink-secondary)]">
                        <Clock size={12} />
                        {deal.duration}
                      </span>
                      <div>
                        <DbxOccupancyMeter level={deal.occupancy} locale={locale} />
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-[10px] font-bold text-[var(--dbx-ink-muted)] uppercase">
                        {isZh ? "特惠起" : "FROM"}
                      </div>
                      <div className="dbx-tabular font-mono text-xl font-extrabold text-[var(--dbx-pulse-ink)]">
                        €{finalPrice}
                      </div>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Interactive Wagenreihung Platform Preview */}
        <DbxCard className="space-y-3 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2
                style={{ fontFamily: "var(--dbx-font-display)" }}
                className="text-base font-extrabold text-[var(--dbx-ink)]"
              >
                {isZh
                  ? "出发前确认站台区段（Wagenreihung A–F）"
                  : "Know Your Platform Sector Before Boarding (Wagenreihung A-F)"}
              </h2>
              <p className="text-xs text-[var(--dbx-ink-muted)]">
                {isZh
                  ? "点击任意车厢查看 1 等座、Bordbistro 餐车、静音工作区（Ruhebereich）与实时载客预测。"
                  : "Click any coach to inspect 1st Class, Bordbistro dining, Quiet Zone (Ruhebereich), and live occupancy."}
              </p>
            </div>
            <DbxDelayBadge delayMin={4} locale={locale} />
          </div>
          <DbxCoachSequence trainLabel="ICE 594" platform="Gl. 7" locale={locale} />
        </DbxCard>

        {/* Civic Wayfinding Standards Footer */}
        <footer
          style={{
            backgroundColor: "var(--dbx-bg-surface)",
            borderColor: "var(--dbx-border)",
            borderRadius: "var(--dbx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-5 py-4 text-xs text-[var(--dbx-ink-muted)]"
        >
          <div className="flex flex-wrap items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--dbx-ink)]">
              <MapPin size={14} className="text-[var(--dbx-pulse-ink)]" />
              <span>EuroRail Express · Frankfurt Hbf</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <Wifi size={13} />
              <span>ICE Portal Wi-Fi</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CreditCard size={13} />
              <span>BahnCard 25 / 50 / 100</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 font-mono text-[11px]">
            <ShieldCheck size={14} className="text-[var(--dbx-ontime-ink)]" />
            <span>
              {isZh
                ? "全天候乘客保障 · 100% 绿色牵引电力"
                : "PASSENGER RIGHTS · 100% GREEN TRACTION"}
            </span>
          </span>
        </footer>
      </main>
    </div>
  );
}
