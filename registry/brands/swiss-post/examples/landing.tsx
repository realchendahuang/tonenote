import {
  ArrowRight,
  Box,
  Calculator,
  CheckCircle2,
  Clock,
  Globe,
  MapPin,
  Package,
  ScanLine,
  Truck,
} from "lucide-react";
import * as React from "react";
import {
  computeSwpTariff,
  HelvetiaParcelMark,
  SwpBadge,
  SwpButton,
  SwpCard,
  SwpIcon,
  SwpSwitch,
  type SwpWeightTier,
  type SwpZone,
} from "../primitives";

export default function SwissPostLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Quick Consignment Lookup State
  const [quickCode, setQuickCode] = React.useState("HP-99.40.8214.03");
  const [lookupResult, setLookupResult] = React.useState<{
    code: string;
    hub: { zh: string; en: string };
    eta: { zh: string; en: string };
    status: { zh: string; en: string };
  } | null>({
    code: "HP-99.40.8214.03",
    hub: {
      zh: "Härkingen 区域分拣中心 → 苏黎世 CH-8001",
      en: "Härkingen Sorting Hub → Zürich CH-8001",
    },
    eta: { zh: "今日 15:30 前入柜", en: "Locker drop today before 15:30" },
    status: { zh: "派送中 · 优先件", en: "OUT FOR DELIVERY · PRIORITY" },
  });

  // Interactive Customs Tariff & Postage Calculator State
  const [zone, setZone] = React.useState<SwpZone>("eu");
  const [weightTier, setWeightTier] = React.useState<SwpWeightTier>("2kg");
  const [priority, setPriority] = React.useState(true);
  const [declaredInput, setDeclaredInput] = React.useState("240");

  const declaredChf = Number.parseFloat(declaredInput) || 0;
  const quote = computeSwpTariff(zone, weightTier, priority, declaredChf);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = quickCode.trim().toUpperCase() || "HP-99.40.8214.03";
    setLookupResult({
      code: cleaned,
      hub: {
        zh: "Basel SBB 跨境口岸已放行 → 伯尔尼分拨中心",
        en: "Cleared Basel SBB Customs → Bern Regional Hub",
      },
      eta: { zh: "预计明日 11:00 送达", en: "Expected tomorrow by 11:00" },
      status: { zh: "已清关放行", en: "CUSTOMS CLEARED" },
    });
  };

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Swiss Signal Yellow Header Bar (#ffcc00 + #050505 ONLY) */}
      <header className="swp-signage-band border-b-2 border-[#050505] px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-[#050505]">
              <HelvetiaParcelMark className="h-6 w-6" />
            </span>
            <div className="min-w-0">
              <div className="text-base leading-none font-black tracking-[-0.02em] text-[#050505]">
                {isZh ? "Helvetia Parcel · 瑞士速递网络" : "Helvetia Parcel Network"}
              </div>
              <div className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.08em] text-[#292824]">
                CH-NATIONAL · EU · GLOBAL LOGISTICS
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-[2px] border-2 border-[#050505] px-2.5 py-1 font-mono text-xs font-extrabold text-[#050505]">
              CH · 24/7 MYBOX
            </span>
            <SwpButton variant="black" size="sm">
              <span>{isZh ? "寄件与打单" : "Ship a Parcel"}</span>
              <SwpIcon icon={ArrowRight} size="xs" />
            </SwpButton>
          </div>
        </div>
      </header>

      {/* Bold Modernist Signage Hero Band */}
      <section className="swp-signage-band border-b-2 border-[#050505] px-4 py-8 sm:px-6 sm:py-10 lg:px-10">
        <div className="mx-auto grid max-w-6xl items-center gap-7 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-[2px] bg-[#050505] px-2.5 py-1 font-mono text-[11px] font-bold text-[#ffcc00]">
              <Truck size={13} strokeWidth={2.2} />
              <span>
                {isZh ? "全境次日达 · 98.9% 准点率" : "NEXT-DAY SWISS NETWORK · 98.9% ON-TIME"}
              </span>
            </div>
            <h1 className="text-3xl leading-[1.05] font-black tracking-[-0.03em] text-[#050505] sm:text-5xl">
              {isZh
                ? "如瑞士列车般准点，每一件包裹实时透明可控。"
                : "Swiss timetable precision for every parcel and customs border."}
            </h1>
            <p className="max-w-xl text-sm leading-relaxed font-semibold text-[#292824] sm:text-base">
              {isZh
                ? "即时追踪境内与欧盟跨境运单、透明测算 8.1% 瑞士增值税与清关费，并随时改派至全境 24/7 MyBox 自提柜。"
                : "Track domestic and cross-border consignments live, calculate 8.1% Swiss VAT and customs fees upfront, and redirect to 24/7 MyBox lockers."}
            </p>

            {/* Quick Consignment Lookup Form */}
            <form onSubmit={handleLookup} className="space-y-2 pt-1">
              <label
                htmlFor="swp-hero-track"
                className="block font-mono text-xs font-extrabold tracking-[0.04em] text-[#050505] uppercase"
              >
                {isZh ? "快速运单追踪（Consignment ID）" : "Instant Consignment Lookup"}
              </label>
              <div className="flex flex-col gap-2 sm:flex-row">
                <input
                  id="swp-hero-track"
                  type="text"
                  value={quickCode}
                  onChange={(e) => setQuickCode(e.target.value.toUpperCase())}
                  placeholder="HP-99.40.8214.03"
                  className="swp-snap min-h-[46px] min-w-0 flex-1 rounded-[2px] border-2 border-[#050505] bg-[#ffffff] px-3.5 font-mono text-sm font-bold text-[#050505] outline-none"
                />
                <SwpButton type="submit" variant="black" size="lg">
                  <SwpIcon icon={ScanLine} size="sm" />
                  <span>{isZh ? "立即追踪" : "Track Now"}</span>
                </SwpButton>
              </div>
            </form>
          </div>

          {/* Live Consignment Snapshot Card */}
          <div className="min-w-0 lg:col-span-5">
            {lookupResult ? (
              <div className="swp-scan-slide rounded-[2px] border-2 border-[#050505] bg-[#ffffff] p-5 text-[#050505]">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#e4e3df] pb-3">
                  <div>
                    <div className="font-mono text-[10px] font-bold tracking-[0.08em] text-[#666560]">
                      CONSIGNMENT
                    </div>
                    <div className="swp-tabular font-mono text-base font-black text-[#050505]">
                      {lookupResult.code}
                    </div>
                  </div>
                  <span className="rounded-[2px] bg-[#ffcc00] px-2 py-1 font-mono text-[10px] font-extrabold text-[#050505]">
                    {lookupResult.status[locale]}
                  </span>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="flex items-start gap-2.5">
                    <MapPin
                      size={16}
                      strokeWidth={2.2}
                      className="mt-0.5 shrink-0 text-[#050505]"
                    />
                    <div className="min-w-0 text-xs font-bold text-[#050505]">
                      {lookupResult.hub[locale]}
                    </div>
                  </div>

                  {/* Swiss 4-Segment Progress Bar */}
                  <div className="grid grid-cols-4 gap-1.5" aria-hidden="true">
                    <span className="h-2 rounded-[1px] bg-[#050505]" />
                    <span className="h-2 rounded-[1px] bg-[#050505]" />
                    <span className="h-2 rounded-[1px] bg-[#ffcc00]" />
                    <span className="h-2 rounded-[1px] bg-[#e4e3df]" />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-1 font-mono text-xs">
                    <span className="inline-flex items-center gap-1.5 font-bold text-[#146b3a]">
                      <CheckCircle2 size={14} strokeWidth={2.2} />
                      <span>{lookupResult.eta[locale]}</span>
                    </span>
                    <span className="font-bold text-[#474642]">2.40 kg</span>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-6xl space-y-9 px-4 py-8 sm:px-6 lg:px-10">
        {/* Interactive Customs Tariff & Postage Calculator */}
        <section className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <SwpBadge tone="black">
              <SwpIcon icon={Calculator} size="xs" />
              <span>{isZh ? "邮资与清关关税计算器" : "POSTAGE & CUSTOMS TARIFF"}</span>
            </SwpBadge>
            <h2 className="text-2xl leading-tight font-black tracking-[-0.02em] sm:text-3xl">
              {isZh
                ? "跨境关税与瑞士 8.1% 增值税，寄件前逐项算清。"
                : "Transparent CHF postage, customs clearance, and 8.1% Swiss VAT."}
            </h2>
            <p style={{ color: "var(--swp-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "根据寄达区域、包裹重量档位与申报货值实时估算总费用；跨境申报额超过 CHF 65 时自动列出清关手续费与 8.1% 增值税。"
                : "Select destination zone, weight class, and declared value to preview exact CHF postage. Cross-border parcels above CHF 65 itemize clearance and 8.1% VAT."}
            </p>
            <div className="swp-tabular grid grid-cols-2 gap-3 pt-2">
              <SwpCard subtle className="p-3.5">
                <div className="font-mono text-lg font-black">8.1%</div>
                <div style={{ color: "var(--swp-ink-muted)" }} className="text-xs font-semibold">
                  {isZh ? "瑞士标准增值税率" : "Standard Swiss VAT"}
                </div>
              </SwpCard>
              <SwpCard subtle className="p-3.5">
                <div className="font-mono text-lg font-black">CHF 65</div>
                <div style={{ color: "var(--swp-ink-muted)" }} className="text-xs font-semibold">
                  {isZh ? "免税申报门槛" : "Duty-Free Threshold"}
                </div>
              </SwpCard>
            </div>
          </div>

          <SwpCard accentTop elevated className="space-y-5 p-5 sm:p-6 lg:col-span-7">
            {/* Zone & Weight Controls */}
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-[0.04em]">
                  {isZh ? "寄达区域 Zone" : "Destination Zone"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "domestic", zh: "瑞士境内", en: "CH" },
                      { id: "eu", zh: "欧盟 EU", en: "EU" },
                      { id: "intl", zh: "国际优先", en: "Global" },
                    ] as const
                  ).map((z) => {
                    const active = zone === z.id;
                    return (
                      <button
                        key={z.id}
                        type="button"
                        onClick={() => setZone(z.id)}
                        style={{
                          backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                          color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                          borderColor: active ? "#050505" : "var(--swp-border)",
                          borderRadius: "var(--swp-radius-sm)",
                        }}
                        className="swp-snap min-h-[40px] cursor-pointer border-2 px-2 text-xs font-extrabold"
                      >
                        {isZh ? z.zh : z.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-extrabold uppercase tracking-[0.04em]">
                  {isZh ? "重量档位 Weight" : "Weight Class"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(["2kg", "10kg", "30kg"] as const).map((tier) => {
                    const active = weightTier === tier;
                    return (
                      <button
                        key={tier}
                        type="button"
                        onClick={() => setWeightTier(tier)}
                        style={{
                          backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                          color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                          borderColor: active ? "#050505" : "var(--swp-border)",
                          borderRadius: "var(--swp-radius-sm)",
                        }}
                        className="swp-snap swp-tabular min-h-[40px] cursor-pointer border-2 px-2 font-mono text-xs font-extrabold"
                      >
                        ≤ {tier}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
              <div className="space-y-1.5">
                <label
                  htmlFor="swp-declared-chf"
                  className="block text-xs font-extrabold uppercase tracking-[0.04em]"
                >
                  {isZh ? "申报货值 (CHF)" : "Declared Goods Value (CHF)"}
                </label>
                <input
                  id="swp-declared-chf"
                  type="number"
                  min={0}
                  max={10000}
                  value={declaredInput}
                  onChange={(e) => setDeclaredInput(e.target.value)}
                  style={{
                    backgroundColor: "var(--swp-bg-card)",
                    borderColor: "var(--swp-border-strong)",
                    borderRadius: "var(--swp-radius-sm)",
                    color: "var(--swp-ink)",
                  }}
                  className="swp-snap swp-tabular min-h-[42px] w-full border-2 px-3 font-mono text-sm font-bold outline-none"
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--swp-bg-subtle)",
                  borderColor: "var(--swp-border)",
                  borderRadius: "var(--swp-radius-sm)",
                }}
                className="flex min-h-[42px] items-center justify-between gap-3 border px-3 py-2"
              >
                <span className="text-xs font-extrabold">
                  {isZh ? "Priority 次日优先航空线" : "Priority Express Dispatch"}
                </span>
                <SwpSwitch
                  checked={priority}
                  onChange={setPriority}
                  ariaLabel={isZh ? "切换优先件" : "Toggle priority dispatch"}
                />
              </div>
            </div>

            {/* Itemized Tabular Breakdown */}
            <div
              style={{
                backgroundColor: "var(--swp-bg-subtle)",
                borderColor: "var(--swp-border)",
                borderRadius: "var(--swp-radius-sm)",
              }}
              className="swp-tabular space-y-2 border p-4 font-mono text-xs"
            >
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-secondary)" }}>
                  {isZh ? "基础邮资" : "Base Postage"}
                </span>
                <span className="font-bold">CHF {quote.basePostage.toFixed(2)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-secondary)" }}>
                  {isZh ? "优先加急费" : "Priority Surcharge"}
                </span>
                <span className="font-bold">CHF {quote.priorityAddon.toFixed(2)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-secondary)" }}>
                  {isZh ? "海关清关处理费" : "Customs Clearance Fee"}
                </span>
                <span className="font-bold">CHF {quote.customsClearance.toFixed(2)}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span style={{ color: "var(--swp-ink-secondary)" }}>
                  {isZh ? "瑞士进口增值税 (8.1%)" : "Swiss Import VAT (8.1%)"}
                </span>
                <span className="font-bold">CHF {quote.vatChf.toFixed(2)}</span>
              </div>
              <div
                style={{ borderColor: "var(--swp-border-strong)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t-2 pt-3 text-base font-black"
              >
                <span className="inline-flex items-center gap-1.5">
                  <SwpIcon icon={Clock} size="sm" />
                  <span>
                    {isZh
                      ? `预计 ${quote.etaDays} 工作日送达`
                      : `ETA ${quote.etaDays} business day(s)`}
                  </span>
                </span>
                <span className="rounded-[2px] bg-[#ffcc00] px-2.5 py-1 text-[#050505]">
                  CHF {quote.totalChf.toFixed(2)}
                </span>
              </div>
            </div>
          </SwpCard>
        </section>

        {/* Crisp 2px Swiss Postal Service Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-black tracking-[-0.02em]">
              {isZh ? "核心瑞士速递服务网格" : "Core Helvetia Parcel Services"}
            </h2>
            <SwpBadge tone="neutral">3 SERVICES · 2PX GRID</SwpBadge>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {[
              {
                icon: Truck,
                tag: "PRIORITY",
                title: { zh: "全境次日优先达", en: "Swiss Priority Next-Day" },
                desc: {
                  zh: "18:00 前投递至任一邮局或自提柜，次日全瑞 26 州全境签收，全程零碳电动派送车承运。",
                  en: "Drop off before 18:00 for next-day delivery across all 26 cantons via electric postal fleet.",
                },
                price: "CHF 10.50",
              },
              {
                icon: Box,
                tag: "MYBOX 24/7",
                title: { zh: "24/7 车站自提柜", en: "MyBox 24/7 Station Lockers" },
                desc: {
                  zh: "覆盖苏黎世、伯尔尼、巴塞尔与日内瓦枢纽车站，手机扫码 5 秒取寄，包裹免费保留 7 天。",
                  en: "Located at Zürich, Bern, Basel, and Genève rail hubs. Scan QR to collect or dispatch in 5 seconds.",
                },
                price: "CHF 0.00",
              },
              {
                icon: Globe,
                tag: "CUSTOMS DIRECT",
                title: { zh: "欧盟与全球清关直邮", en: "EU & Global Customs Direct" },
                desc: {
                  zh: "电子预报关单（CN23）在线预缴 8.1% 增值税，消除收件人滞留口岸补税烦恼。",
                  en: "Digital CN23 declarations with prepaid 8.1% VAT eliminate border clearance holds.",
                },
                price: "CHF 24.00",
              },
            ].map((svc) => (
              <SwpCard key={svc.tag} accentTop className="flex flex-col justify-between gap-4 p-5">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] bg-[#ffcc00] text-[#050505]">
                      <SwpIcon icon={svc.icon} size="md" />
                    </span>
                    <SwpBadge tone="black">{svc.tag}</SwpBadge>
                  </div>
                  <h3 className="text-base font-black">{svc.title[locale]}</h3>
                  <p
                    style={{ color: "var(--swp-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {svc.desc[locale]}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--swp-border-subtle)" }}
                  className="swp-tabular flex items-center justify-between border-t pt-3 font-mono text-xs font-extrabold"
                >
                  <span style={{ color: "var(--swp-ink-muted)" }}>
                    {isZh ? "起步资费" : "From"}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <SwpIcon icon={Package} size="xs" />
                    <span>{svc.price}</span>
                  </span>
                </div>
              </SwpCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
