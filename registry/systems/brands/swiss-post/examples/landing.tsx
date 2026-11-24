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
  TrainFront,
  Truck,
  Zap,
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

type SwissLang = "DE" | "FR" | "IT" | "EN";
type NavSection = "send" | "receive" | "track" | "mybox" | "customs";
type HubId = "zurich" | "haerkingen" | "bern" | "basel" | "geneve";

interface CorridorHub {
  id: HubId;
  code: string;
  postal: string;
  name: string;
  cx: number;
  cy: number;
  isNationalHub?: boolean;
  role: { zh: string; en: string };
  dailyVolume: string;
  cutoff: string;
  evShare: string;
  myboxOpen: number;
  note: { zh: string; en: string };
}

const CORRIDOR_HUBS: CorridorHub[] = [
  {
    id: "geneve",
    code: "GE",
    postal: "CH-1201",
    name: "Genève Cornavin",
    cx: 96,
    cy: 204,
    role: { zh: "法语区西部门户与自提枢纽", en: "Romandie Gateway & Rail MyBox" },
    dailyVolume: "62,400",
    cutoff: "18:00 CET",
    evShare: "96%",
    myboxOpen: 34,
    note: {
      zh: "直连日内瓦主站 24/7 MyBox 枢纽与瑞法边境清关快线。",
      en: "Direct rail feeder to Cornavin 24/7 MyBox lockers and French border express.",
    },
  },
  {
    id: "bern",
    code: "BE",
    postal: "CH-3011",
    name: "Bern Bahnhof",
    cx: 268,
    cy: 158,
    role: { zh: "联邦首都集散与城际接驳站", en: "Federal Capital Dispatch Hub" },
    dailyVolume: "78,900",
    cutoff: "18:15 CET",
    evShare: "98%",
    myboxOpen: 42,
    note: {
      zh: "高频电动厢式邮车覆盖老城步行区与联邦政务机构。",
      en: "Zero-emission electric fleet serving the Old Town and federal districts.",
    },
  },
  {
    id: "haerkingen",
    code: "HÄRK",
    postal: "CH-4622",
    name: "Härkingen National Hub",
    cx: 416,
    cy: 112,
    isNationalHub: true,
    role: { zh: "国家级全自动高速分拣中枢", en: "National Automated Sorting Hub" },
    dailyVolume: "215,000",
    cutoff: "22:30 CET",
    evShare: "92%",
    myboxOpen: 18,
    note: {
      zh: "每小时分拣 25,000 件包裹，夜间铁路专列直达巴塞尔、苏黎世与日内瓦。",
      en: "Sorts 25,000 parcels/hour with overnight freight rail trunks to Basel, Zürich, and Genève.",
    },
  },
  {
    id: "basel",
    code: "BS",
    postal: "CH-4051",
    name: "Basel SBB Customs",
    cx: 356,
    cy: 52,
    role: { zh: "欧盟跨境口岸与电子清关中心", en: "EU Cross-Border Customs Gateway" },
    dailyVolume: "94,200",
    cutoff: "19:00 CET",
    evShare: "91%",
    myboxOpen: 29,
    note: {
      zh: "处理德法瑞三国 CN23 电子预报关与 8.1% 瑞士增值税自动核验。",
      en: "Clears tri-border CN23 digital manifests and prepaid 8.1% Swiss import VAT.",
    },
  },
  {
    id: "zurich",
    code: "ZH",
    postal: "CH-8001",
    name: "Zürich HB / Mülligen",
    cx: 618,
    cy: 96,
    role: { zh: "瑞士东部大区总站与 24/7 自提旗舰", en: "Eastern Flagship & 24/7 Station Hub" },
    dailyVolume: "184,500",
    cutoff: "18:30 CET",
    evShare: "99%",
    myboxOpen: 64,
    note: {
      zh: "苏黎世中央车站北翼与南翼配备 180 组全天候 MyBox 扫码格口。",
      en: "180 round-the-clock QR MyBox compartments across Zürich HB North & South wings.",
    },
  },
];

const SWISS_LANG_SUBTITLE: Record<SwissLang, { badge: string; nav: Record<NavSection, string> }> = {
  DE: {
    badge: "SCHWEIZER PAKETNETZ · 98.9% PÜNKTLICH",
    nav: {
      send: "Versenden",
      receive: "Empfangen",
      track: "Sendungen verfolgen",
      mybox: "MyBox 24/7",
      customs: "Zoll & Tarife",
    },
  },
  FR: {
    badge: "RÉSEAU SUISSE · 98.9% PONCTUALITÉ",
    nav: {
      send: "Expédier",
      receive: "Recevoir",
      track: "Suivre un envoi",
      mybox: "MyBox 24/7",
      customs: "Douane & Tarifs",
    },
  },
  IT: {
    badge: "RETE SVIZZERA · 98.9% PUNTUALITÀ",
    nav: {
      send: "Spedire",
      receive: "Ricevere",
      track: "Tracciare",
      mybox: "MyBox 24/7",
      customs: "Dogana & Tariffe",
    },
  },
  EN: {
    badge: "NEXT-DAY SWISS NETWORK · 98.9% ON-TIME",
    nav: {
      send: "Send",
      receive: "Receive",
      track: "Track",
      mybox: "MyBox 24/7",
      customs: "Customs",
    },
  },
};

export default function SwissPostLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Official post.ch 4-language header switcher & navigation state
  const [swissLang, setSwissLang] = React.useState<SwissLang>("DE");
  const [activeNav, setActiveNav] = React.useState<NavSection>("track");
  const [selectedHubId, setSelectedHubId] = React.useState<HubId>("haerkingen");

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
  const selectedHub = CORRIDOR_HUBS.find((h) => h.id === selectedHubId) ?? CORRIDOR_HUBS[2];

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
    setSelectedHubId("basel");
  };

  const navOrder: { id: NavSection; zh: string }[] = [
    { id: "send", zh: "寄件" },
    { id: "receive", zh: "收件" },
    { id: "track", zh: "运单追踪" },
    { id: "mybox", zh: "MyBox 24/7" },
    { id: "customs", zh: "清关与关税" },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--swp-bg-canvas)",
        color: "var(--swp-ink)",
        fontFamily: "var(--swp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature post.ch Swiss Signal Yellow Utility & Navigation Header (#ffcc00 + #050505 ONLY) */}
      <header className="swp-signage-band border-b-2 border-[#050505]">
        {/* Top Swiss 4-Language & Segment Strip */}
        <div className="border-b border-[#050505]/20 px-4 py-1.5 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-[11px] font-bold text-[#050505]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="underline decoration-2 underline-offset-4">
                {isZh ? "个人客户" : "Private Customers"}
              </span>
              <span className="text-[#292824]">{isZh ? "企业物流" : "Business Customers"}</span>
              <span className="hidden text-[#292824] sm:inline">
                {isZh ? "全瑞 26 州网点" : "26 Cantons Network"}
              </span>
            </div>

            {/* Official Swiss 4-Language Switcher (DE · FR · IT · EN) */}
            <div
              role="group"
              aria-label={isZh ? "瑞士联邦四语切换" : "Swiss federal language switcher"}
              className="inline-flex items-center gap-1 font-mono"
            >
              {(["DE", "FR", "IT", "EN"] as const).map((code) => {
                const active = swissLang === code;
                return (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSwissLang(code)}
                    className={`swp-snap cursor-pointer rounded-[2px] px-1.5 py-0.5 text-[10px] font-extrabold ${
                      active
                        ? "bg-[#050505] text-[#ffcc00]"
                        : "text-[#050505] hover:bg-[#050505]/12"
                    }`}
                  >
                    {code}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Main Postal Brand + Primary <nav> + Ship CTA */}
        <div className="px-4 py-3 sm:px-6 lg:px-10">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[2px] bg-[#050505]">
                <HelvetiaParcelMark className="h-6 w-6" />
              </span>
              <div className="min-w-0">
                <div className="text-base leading-none font-black tracking-[-0.025em] text-[#050505]">
                  {isZh ? "Helvetia Parcel · 瑞士速递" : "Helvetia Parcel"}
                </div>
                <div className="mt-0.5 font-mono text-[10px] font-bold tracking-[0.08em] text-[#292824]">
                  CH-NATIONAL · EU · GLOBAL
                </div>
              </div>
            </div>

            <nav
              aria-label={isZh ? "瑞士速递主导航" : "Swiss postal navigation"}
              className="flex flex-wrap items-center gap-1 sm:gap-2"
            >
              {navOrder.map((item) => {
                const active = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    className={`swp-snap cursor-pointer border-b-[3px] px-2 py-1.5 text-xs font-extrabold text-[#050505] sm:px-2.5 sm:text-[13px] ${
                      active
                        ? "border-[#050505]"
                        : "border-transparent text-[#292824] hover:border-[#050505]/45"
                    }`}
                  >
                    {isZh ? item.zh : SWISS_LANG_SUBTITLE[swissLang].nav[item.id]}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <SwpButton
                variant="black"
                size="sm"
                onClick={() => {
                  setActiveNav("customs");
                  setZone("eu");
                }}
              >
                <span>{isZh ? "寄件与打单" : "Ship a Parcel"}</span>
                <SwpIcon icon={ArrowRight} size="xs" />
              </SwpButton>
            </div>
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
                {isZh
                  ? `${swissLang} · 全境次日达 · 98.9% 准点率`
                  : SWISS_LANG_SUBTITLE[swissLang].badge}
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

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-8 sm:px-6 lg:px-10">
        {/* Swiss National Sorting Corridor Interactive SVG Map */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div className="space-y-1">
              <SwpBadge tone="yellow">
                <SwpIcon icon={TrainFront} size="xs" />
                <span>
                  {isZh ? "瑞士国家级铁路包裹分拣走廊" : "SWISS NATIONAL SORTING CORRIDOR"}
                </span>
              </SwpBadge>
              <h2 className="text-2xl leading-tight font-black tracking-[-0.02em] sm:text-3xl">
                {isZh
                  ? "日内瓦 → 伯尔尼 → Härkingen 中枢 → 巴塞尔 / 苏黎世"
                  : "Genève → Bern → Härkingen Hub → Basel SBB & Zürich HB"}
              </h2>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {CORRIDOR_HUBS.map((hub) => {
                const active = hub.id === selectedHub.id;
                return (
                  <button
                    key={hub.id}
                    type="button"
                    onClick={() => setSelectedHubId(hub.id)}
                    style={{
                      backgroundColor: active ? "var(--swp-yellow)" : "var(--swp-bg-subtle)",
                      color: active ? "var(--swp-ink-on-yellow)" : "var(--swp-ink)",
                      borderColor: active ? "#050505" : "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="swp-snap cursor-pointer border-2 px-2.5 py-1 font-mono text-[11px] font-extrabold"
                  >
                    {hub.code}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid items-stretch gap-5 lg:grid-cols-12">
            {/* Vector Corridor Map */}
            <SwpCard className="relative overflow-hidden p-4 sm:p-5 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] font-bold">
                <span style={{ color: "var(--swp-ink-muted)" }}>
                  {isZh
                    ? "点击干线枢纽节点查看实时分拣吞吐与截单时刻"
                    : "SELECT A CORRIDOR HUB FOR LIVE THROUGHPUT & CUT-OFF TIMES"}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <span className="h-2.5 w-2.5 rounded-[1px] bg-[#ffcc00] ring-1 ring-[#050505]" />
                  <span>{isZh ? "电气化铁路主干" : "RAIL TRUNK"}</span>
                </span>
              </div>

              <svg
                viewBox="0 0 720 260"
                role="img"
                aria-label={
                  isZh
                    ? "瑞士国家级包裹分拣走廊路线图：日内瓦、伯尔尼、Härkingen 分拣中心、巴塞尔 SBB 与苏黎世主站"
                    : "Swiss National Sorting Corridor map linking Genève, Bern, Härkingen Hub, Basel SBB, and Zürich HB"
                }
                className="h-auto w-full"
              >
                {/* Swiss Modular Cartographic Grid */}
                <g stroke="var(--swp-border-subtle)" strokeWidth="1">
                  <line x1="0" y1="65" x2="720" y2="65" />
                  <line x1="0" y1="130" x2="720" y2="130" />
                  <line x1="0" y1="195" x2="720" y2="195" />
                  <line x1="144" y1="0" x2="144" y2="260" />
                  <line x1="288" y1="0" x2="288" y2="260" />
                  <line x1="432" y1="0" x2="432" y2="260" />
                  <line x1="576" y1="0" x2="576" y2="260" />
                </g>

                {/* Abstract Alpine Topographic Contours (Jura & Alps) */}
                <path
                  d="M28 118 C110 86, 210 64, 344 38 C462 18, 580 42, 692 60"
                  fill="none"
                  stroke="var(--swp-border)"
                  strokeWidth="1.25"
                  strokeDasharray="4 4"
                />
                <path
                  d="M44 236 C160 224, 290 198, 430 192 C544 188, 632 162, 704 148"
                  fill="none"
                  stroke="var(--swp-border)"
                  strokeWidth="1.5"
                />
                <path
                  d="M170 248 C275 232, 385 218, 520 218 C610 218, 668 198, 708 186"
                  fill="none"
                  stroke="var(--swp-border-subtle)"
                  strokeWidth="1.25"
                />

                {/* Signal Yellow Active Trunk Underlay */}
                <path
                  d="M96 204 L268 158 L416 112 L618 96"
                  fill="none"
                  stroke="#ffcc00"
                  strokeWidth="10"
                  strokeLinecap="square"
                  strokeOpacity="0.48"
                />
                <path
                  d="M416 112 L356 52"
                  fill="none"
                  stroke="#ffcc00"
                  strokeWidth="8"
                  strokeLinecap="square"
                  strokeOpacity="0.48"
                />

                {/* Core Rail-Parcel Corridors */}
                <path
                  d="M96 204 L268 158 L416 112 L618 96"
                  fill="none"
                  stroke="var(--swp-ink)"
                  strokeWidth="2.8"
                />
                <path d="M416 112 L356 52" fill="none" stroke="var(--swp-ink)" strokeWidth="2.5" />

                {/* Cross-Border Customs Arrow North of Basel */}
                <path
                  d="M356 52 L356 20"
                  fill="none"
                  stroke="var(--swp-ink-muted)"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />
                <text
                  x="368"
                  y="24"
                  fill="var(--swp-ink-muted)"
                  fontSize="9.5"
                  fontFamily="var(--swp-font-mono)"
                  fontWeight="700"
                >
                  EU / DE / FR CUSTOMS
                </text>

                {/* Distance & Transit Tags along Corridor */}
                <g fontFamily="var(--swp-font-mono)" fontSize="9" fontWeight="700">
                  <rect
                    x="148"
                    y="162"
                    width="54"
                    height="16"
                    rx="2"
                    fill="var(--swp-bg-subtle)"
                    stroke="var(--swp-border)"
                  />
                  <text x="155" y="173" fill="var(--swp-ink-secondary)">
                    1h 45m
                  </text>
                  <rect
                    x="314"
                    y="122"
                    width="48"
                    height="16"
                    rx="2"
                    fill="var(--swp-bg-subtle)"
                    stroke="var(--swp-border)"
                  />
                  <text x="321" y="133" fill="var(--swp-ink-secondary)">
                    42 min
                  </text>
                  <rect
                    x="492"
                    y="84"
                    width="48"
                    height="16"
                    rx="2"
                    fill="var(--swp-bg-subtle)"
                    stroke="var(--swp-border)"
                  />
                  <text x="499" y="95" fill="var(--swp-ink-secondary)">
                    38 min
                  </text>
                </g>

                {/* Interactive Corridor Hub Nodes */}
                {CORRIDOR_HUBS.map((hub) => {
                  const active = hub.id === selectedHub.id;
                  const labelAbove = hub.id === "basel" || hub.id === "zurich";
                  return (
                    <g
                      key={hub.id}
                      onClick={() => setSelectedHubId(hub.id)}
                      className="cursor-pointer"
                    >
                      {active ? (
                        <circle
                          cx={hub.cx}
                          cy={hub.cy}
                          r={hub.isNationalHub ? 18 : 15}
                          fill="#ffcc00"
                          fillOpacity="0.35"
                        />
                      ) : null}
                      {hub.isNationalHub ? (
                        <rect
                          x={hub.cx - 10}
                          y={hub.cy - 10}
                          width="20"
                          height="20"
                          rx="2"
                          fill={active ? "#ffcc00" : "var(--swp-bg-card)"}
                          stroke={active ? "#050505" : "var(--swp-ink)"}
                          strokeWidth="2.6"
                        />
                      ) : (
                        <circle
                          cx={hub.cx}
                          cy={hub.cy}
                          r="8.5"
                          fill={active ? "#ffcc00" : "var(--swp-bg-card)"}
                          stroke={active ? "#050505" : "var(--swp-ink)"}
                          strokeWidth="2.5"
                        />
                      )}
                      <circle
                        cx={hub.cx}
                        cy={hub.cy}
                        r="2.8"
                        fill={active ? "#050505" : "var(--swp-ink)"}
                      />

                      {/* Station Code & Postal Plate */}
                      <g
                        transform={`translate(${hub.cx}, ${labelAbove ? hub.cy - 22 : hub.cy + 26})`}
                      >
                        <rect
                          x="-44"
                          y="-11"
                          width="88"
                          height="20"
                          rx="2"
                          fill={active ? "#050505" : "var(--swp-bg-card)"}
                          stroke={active ? "#050505" : "var(--swp-border-strong)"}
                          strokeWidth="1.4"
                        />
                        <text
                          x="0"
                          y="2"
                          textAnchor="middle"
                          fill={active ? "#ffcc00" : "var(--swp-ink)"}
                          fontSize="9.5"
                          fontFamily="var(--swp-font-mono)"
                          fontWeight="800"
                        >
                          {hub.postal} {hub.code}
                        </text>
                      </g>
                    </g>
                  );
                })}
              </svg>
            </SwpCard>

            {/* Selected Hub Live Operational Readout */}
            <SwpCard
              accentTop
              elevated
              className="flex flex-col justify-between gap-4 p-5 lg:col-span-4"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <SwpBadge tone="black">{selectedHub.postal}</SwpBadge>
                  <SwpBadge tone="success" dot>
                    {isZh ? "干线畅通" : "ON SCHEDULE"}
                  </SwpBadge>
                </div>
                <div>
                  <h3 className="text-lg font-black tracking-[-0.02em]">{selectedHub.name}</h3>
                  <div
                    style={{ color: "var(--swp-ink-muted)" }}
                    className="mt-0.5 text-xs font-bold"
                  >
                    {selectedHub.role[locale]}
                  </div>
                </div>
                <p
                  style={{ color: "var(--swp-ink-secondary)" }}
                  className="text-xs leading-relaxed"
                >
                  {selectedHub.note[locale]}
                </p>

                <dl className="swp-tabular grid grid-cols-2 gap-2.5 pt-1 font-mono">
                  <div
                    style={{
                      backgroundColor: "var(--swp-bg-subtle)",
                      borderColor: "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <dt style={{ color: "var(--swp-ink-muted)" }} className="text-[10px] font-bold">
                      {isZh ? "日均分拣" : "PARCELS / DAY"}
                    </dt>
                    <dd className="mt-0.5 text-sm font-black">{selectedHub.dailyVolume}</dd>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--swp-bg-subtle)",
                      borderColor: "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <dt style={{ color: "var(--swp-ink-muted)" }} className="text-[10px] font-bold">
                      {isZh ? "次日达截单" : "PRIORITY CUT-OFF"}
                    </dt>
                    <dd className="mt-0.5 text-sm font-black">{selectedHub.cutoff}</dd>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--swp-bg-subtle)",
                      borderColor: "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <dt style={{ color: "var(--swp-ink-muted)" }} className="text-[10px] font-bold">
                      {isZh ? "电动邮车占比" : "ELECTRIC FLEET"}
                    </dt>
                    <dd className="mt-0.5 inline-flex items-center gap-1 text-sm font-black text-[var(--swp-success-ink)]">
                      <Zap size={12} />
                      <span>{selectedHub.evShare}</span>
                    </dd>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--swp-bg-subtle)",
                      borderColor: "var(--swp-border)",
                      borderRadius: "var(--swp-radius-sm)",
                    }}
                    className="border p-2.5"
                  >
                    <dt style={{ color: "var(--swp-ink-muted)" }} className="text-[10px] font-bold">
                      {isZh ? "MyBox 空余" : "MYBOX FREE"}
                    </dt>
                    <dd className="mt-0.5 text-sm font-black">{selectedHub.myboxOpen}</dd>
                  </div>
                </dl>
              </div>

              <SwpButton
                variant="yellow"
                size="sm"
                className="w-full"
                onClick={() => {
                  setQuickCode(`HP-99.40.${selectedHub.postal.slice(3)}.01`);
                  setLookupResult({
                    code: `HP-99.40.${selectedHub.postal.slice(3)}.01`,
                    hub: {
                      zh: `${selectedHub.name} (${selectedHub.postal}) 正在高速分拣`,
                      en: `Processing at ${selectedHub.name} (${selectedHub.postal})`,
                    },
                    eta: {
                      zh: `截单 ${selectedHub.cutoff} · 次日达`,
                      en: `Cut-off ${selectedHub.cutoff} · Next-Day`,
                    },
                    status: { zh: "枢纽实时在线", en: "HUB ACTIVE" },
                  });
                }}
              >
                <SwpIcon icon={MapPin} size="xs" />
                <span>
                  {isZh
                    ? `查看 ${selectedHub.code} 枢纽实时运单`
                    : `Inspect ${selectedHub.code} Dispatch`}
                </span>
              </SwpButton>
            </SwpCard>
          </div>
        </section>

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

        {/* Core Helvetia Parcel Service Directory */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-2">
            <h2 className="text-xl font-black tracking-[-0.02em]">
              {isZh ? "核心瑞士速递服务" : "Core Helvetia Parcel Services"}
            </h2>
            <SwpBadge tone="neutral">
              {isZh ? "覆盖全瑞 26 州 · 电动派送" : "26 CANTONS · ELECTRIC FLEET"}
            </SwpBadge>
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

      {/* Authentic Multi-Column Swiss Post Footer */}
      <footer
        style={{
          backgroundColor: "var(--swp-bg-subtle)",
          borderColor: "var(--swp-border-strong)",
        }}
        className="mt-8 border-t-2"
      >
        <div className="h-1.5 w-full bg-[#ffcc00]" aria-hidden="true" />
        <div className="mx-auto max-w-6xl space-y-8 px-4 py-10 sm:px-6 lg:px-10">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <HelvetiaParcelMark className="h-7 w-7" />
                <span className="text-sm font-black tracking-[-0.02em]">Helvetia Parcel CH</span>
              </div>
              <p style={{ color: "var(--swp-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "瑞士全境次日包裹网络、铁路高速干线分拣与 24/7 MyBox 自提柜服务。"
                  : "Swiss nationwide next-day parcel delivery, rail sorting hubs, and 24/7 MyBox station lockers."}
              </p>
              <div className="font-mono text-[11px] font-bold text-[var(--swp-ink-muted)]">
                CH-3030 BERN · +41 848 888 000
              </div>
            </div>

            {[
              {
                heading: { zh: "寄件与收件", en: "Send & Receive" },
                links: isZh
                  ? [
                      "创建国内包裹面单",
                      "查询全境邮编 (CH-PLZ)",
                      "收件改派与代收授权",
                      "MyBox 24/7 车站网点",
                    ]
                  : [
                      "Create Domestic Label",
                      "Swiss Postal Code Lookup",
                      "Delivery Redirection",
                      "MyBox 24/7 Locations",
                    ],
              },
              {
                heading: { zh: "跨境与企业物流", en: "Customs & Business" },
                links: isZh
                  ? [
                      "CN23 电子预报关",
                      "8.1% 瑞士进口税率表",
                      "Härkingen 大宗托运",
                      "电商 API 对接文档",
                    ]
                  : [
                      "CN23 Digital Customs",
                      "8.1% Swiss VAT Guide",
                      "Härkingen Bulk Dispatch",
                      "Merchant Shipping API",
                    ],
              },
              {
                heading: { zh: "客户支持与网络", en: "Support & Network" },
                links: isZh
                  ? ["遗失与破损理赔", "电动派送零碳报告", "节假日派送时刻表", "联系多语种客服"]
                  : [
                      "Claims & Parcel Protection",
                      "Zero-Emission Fleet Report",
                      "Cantonal Holiday Timetable",
                      "Contact Multilingual Help",
                    ],
              },
            ].map((col) => (
              <div key={col.heading.en} className="space-y-2.5">
                <h3 className="font-mono text-xs font-black tracking-[0.06em] uppercase">
                  {col.heading[locale]}
                </h3>
                <ul className="space-y-2 text-xs font-semibold text-[var(--swp-ink-secondary)]">
                  {col.links.map((label) => (
                    <li key={label} className="hover:underline">
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderColor: "var(--swp-border)" }}
            className="flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[11px] font-semibold text-[var(--swp-ink-muted)]"
          >
            <div className="flex flex-wrap items-center gap-4">
              <span>© 2026 Helvetia Parcel CH</span>
              <span>{isZh ? "法律声明" : "Imprint"}</span>
              <span>{isZh ? "隐私与数据保护" : "Data Protection"}</span>
              <span>{isZh ? "无障碍声明" : "Accessibility"}</span>
              <span>{isZh ? "通用承运条款" : "General Terms"}</span>
            </div>
            <div className="flex items-center gap-2 font-mono font-bold">
              {(["DE", "FR", "IT", "EN"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setSwissLang(code)}
                  className={`cursor-pointer rounded-[2px] px-1.5 py-0.5 ${
                    swissLang === code
                      ? "bg-[#ffcc00] text-[#050505]"
                      : "text-[var(--swp-ink-muted)] hover:text-[var(--swp-ink)]"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
