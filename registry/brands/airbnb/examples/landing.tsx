import * as React from "react";
import {
  Building2,
  Compass,
  Globe,
  Home,
  Minus,
  Mountain,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
  Sun,
  Trees,
  Waves,
} from "lucide-react";
import {
  AbbBadge,
  AbbHeartButton,
  AbbIcon,
  AbbPriceBreakdownCard,
  AbbRoofMark,
  AbbStayArtwork,
  type AbbArtworkKind,
} from "../primitives";

type Locale = "zh" | "en";
type CategoryId = "all" | "courtyard" | "coastal" | "cabins" | "desert" | "design";
type SearchTab = "where" | "dates" | "guests" | null;

interface StayListing {
  id: string;
  category: Exclude<CategoryId, "all">;
  artwork: AbbArtworkKind;
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  datesZh: string;
  datesEn: string;
  nightlyUsd: number;
  rating: string;
  reviews: number;
  badgeZh?: string;
  badgeEn?: string;
}

const LISTINGS: StayListing[] = [
  {
    id: "st-kyoto",
    category: "courtyard",
    artwork: "kyoto",
    titleZh: "日本京都 · 岚山雪松庭院",
    titleEn: "Arashiyama, Kyoto",
    subtitleZh: "百年町屋修复 · 私人枯山水",
    subtitleEn: "Restored cedar machiya · Private garden",
    datesZh: "11月14日 – 18日",
    datesEn: "Nov 14 – 18",
    nightlyUsd: 240,
    rating: "4.97",
    reviews: 128,
    badgeZh: "房客口碑",
    badgeEn: "Guest favorite",
  },
  {
    id: "st-amalfi",
    category: "coastal",
    artwork: "amalfi",
    titleZh: "意大利阿马尔菲 · 悬崖白墙露台",
    titleEn: "Ravello, Amalfi Coast",
    subtitleZh: "全景地中海拱廊 · 柠檬园露台",
    subtitleEn: "Cliffside whitewashed arches · Lemon terrace",
    datesZh: "11月21日 – 25日",
    datesEn: "Nov 21 – 25",
    nightlyUsd: 310,
    rating: "4.95",
    reviews: 94,
    badgeZh: "超赞房东",
    badgeEn: "Superhost",
  },
  {
    id: "st-nordic",
    category: "cabins",
    artwork: "nordic",
    titleZh: "挪威特罗姆瑟 · 松林三角木屋",
    titleEn: "Tromsø, Norway",
    subtitleZh: "全景极光玻璃窗 · 柴火壁炉",
    subtitleEn: "A-frame pine cabin · Fireplace & skylight",
    datesZh: "12月2日 – 6日",
    datesEn: "Dec 2 – 6",
    nightlyUsd: 215,
    rating: "4.98",
    reviews: 162,
    badgeZh: "房客口碑",
    badgeEn: "Guest favorite",
  },
  {
    id: "st-desert",
    category: "desert",
    artwork: "desert",
    titleZh: "美国塞多纳 · 红岩极简土坯别墅",
    titleEn: "Sedona, Arizona",
    subtitleZh: "落日峡谷镜面泡池 · 观星露台",
    subtitleEn: "Minimalist adobe villa · Plunge pool",
    datesZh: "11月28日 – 12月2日",
    datesEn: "Nov 28 – Dec 2",
    nightlyUsd: 275,
    rating: "4.93",
    reviews: 81,
  },
  {
    id: "st-lisbon",
    category: "design",
    artwork: "lisbon",
    titleZh: "葡萄牙里斯本 · 瓷砖采光复式",
    titleEn: "Alfama, Lisbon",
    subtitleZh: "建筑师改造 · 铁艺法式阳台",
    subtitleEn: "Architect-designed loft · Azulejo facade",
    datesZh: "12月8日 – 12日",
    datesEn: "Dec 8 – 12",
    nightlyUsd: 168,
    rating: "4.94",
    reviews: 112,
    badgeZh: "超赞房东",
    badgeEn: "Superhost",
  },
  {
    id: "st-alpine",
    category: "cabins",
    artwork: "alpine",
    titleZh: "瑞士采尔马特 · 雪峰全景玻璃木屋",
    titleEn: "Zermatt, Switzerland",
    subtitleZh: "直面雪山晨光 · 地暖雪松起居室",
    subtitleEn: "Alpine glass chalet · Mountain views",
    datesZh: "12月14日 – 18日",
    datesEn: "Dec 14 – 18",
    nightlyUsd: 350,
    rating: "4.99",
    reviews: 73,
    badgeZh: "房客口碑",
    badgeEn: "Guest favorite",
  },
];

const CATEGORIES = [
  { id: "all" as CategoryId, zh: "全部精选", en: "All stays", icon: Compass },
  { id: "courtyard" as CategoryId, zh: "庭院建筑", en: "Courtyards", icon: Home },
  { id: "coastal" as CategoryId, zh: "海岸露台", en: "Coastal", icon: Waves },
  { id: "cabins" as CategoryId, zh: "山林木屋", en: "Cabins", icon: Trees },
  { id: "desert" as CategoryId, zh: "沙漠美学", en: "Desert", icon: Sun },
  { id: "design" as CategoryId, zh: "设计公寓", en: "Design", icon: Building2 },
];

const DESTINATIONS = [
  { id: "any", zh: "探索全球精选", en: "I'm flexible" },
  { id: "kyoto", zh: "日本 · 京都", en: "Kyoto, Japan" },
  { id: "amalfi", zh: "意大利 · 阿马尔菲", en: "Amalfi Coast" },
  { id: "nordic", zh: "挪威 · 特罗姆瑟", en: "Tromsø, Norway" },
];

export default function AirbnbLandingExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  const [activeVertical, setActiveVertical] = React.useState<"homes" | "experiences" | "services">("homes");
  const [activeCat, setActiveCat] = React.useState<CategoryId>("all");
  const [openSegment, setOpenSegment] = React.useState<SearchTab>(null);
  const [destination, setDestination] = React.useState("any");
  const [dateRange, setDateRange] = React.useState(isZh ? "11月14–18日" : "Nov 14 – 18");
  const [guests, setGuests] = React.useState(2);
  const [savedIds, setSavedIds] = React.useState<string[]>(["st-kyoto", "st-nordic"]);
  const [showTotal, setShowTotal] = React.useState(false);
  const [selectedStayId, setSelectedStayId] = React.useState<string>("st-kyoto");

  const filtered = LISTINGS.filter((item) => {
    if (activeCat !== "all" && item.category !== activeCat) return false;
    if (destination !== "any" && item.artwork !== destination) return false;
    return true;
  });

  const selectedStay =
    LISTINGS.find((l) => l.id === selectedStayId) ?? LISTINGS[0]!;

  const toggleSave = (id: string) => {
    setSavedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const currency = isZh ? "¥" : "$";
  const formatPrice = (usd: number) => {
    const base = isZh ? Math.round(usd * 7.2) : usd;
    const val = showTotal ? Math.round(base * 4 * 1.11 + (isZh ? 280 : 40)) : base;
    return `${currency}${val.toLocaleString()}`;
  };

  const destLabel =
    DESTINATIONS.find((d) => d.id === destination)?.[isZh ? "zh" : "en"] ??
    (isZh ? "搜索目的地" : "Search destinations");

  return (
    <div className="abb-canvas min-h-full w-full">
      {/* Gallery Header with Iconic 3-Segment Floating Search Pill */}
      <header className="sticky top-0 z-20 border-b border-[var(--abb-border)] bg-[var(--abb-bg)]/95 backdrop-blur-xs">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-3 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            {/* Clean-Room Brand Mark */}
            <div className="flex items-center gap-2">
              <AbbRoofMark className="h-8 w-8 shrink-0" />
              <span
                style={{ fontFamily: "var(--abb-font-display)", color: "var(--abb-rausch)" }}
                className="text-lg font-extrabold tracking-[-0.03em]"
              >
                havenstay
              </span>
            </div>

            {/* 2025 Icon-Paired Homes / Experiences / Services Top Navigation */}
            <nav className="hidden items-center gap-6 text-sm font-medium md:flex" aria-label="Primary">
              {(
                [
                  { id: "homes", icon: Home, zh: "房源", en: "Homes" },
                  { id: "experiences", icon: Compass, zh: "体验", en: "Experiences" },
                  { id: "services", icon: Sparkles, zh: "礼宾服务", en: "Services" },
                ] as const
              ).map((tab) => {
                const active = activeVertical === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    data-active={active}
                    onClick={() => setActiveVertical(tab.id)}
                    className="abb-cat-tab inline-flex cursor-pointer items-center gap-1.5 pb-1.5 text-sm font-semibold"
                  >
                    <AbbIcon icon={tab.icon} size="sm" />
                    <span>{isZh ? tab.zh : tab.en}</span>
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              <span className="hidden rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--abb-ink)] hover:bg-[var(--abb-surface-hover)] sm:inline-block">
                {isZh ? "成为房东" : "Become a host"}
              </span>
              <span className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)]">
                <AbbIcon icon={Globe} size="sm" />
              </span>
            </div>
          </div>

          {/* Signature Floating 3-Segment Search Pill */}
          <div className="relative mx-auto max-w-2xl">
            <div className="abb-search-pill flex items-center justify-between gap-1 p-1.5">
              <button
                type="button"
                onClick={() => setOpenSegment((s) => (s === "where" ? null : "where"))}
                style={{
                  backgroundColor:
                    openSegment === "where" ? "var(--abb-surface-hover)" : "transparent",
                }}
                className="min-w-0 flex-1 cursor-pointer rounded-full px-3 py-1.5 text-left transition-colors sm:px-4"
              >
                <div className="text-[11px] font-semibold text-[var(--abb-ink)]">
                  {isZh ? "地点" : "Where"}
                </div>
                <div className="truncate text-xs text-[var(--abb-ink-muted)]">
                  {destLabel}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOpenSegment((s) => (s === "dates" ? null : "dates"))}
                style={{
                  backgroundColor:
                    openSegment === "dates" ? "var(--abb-surface-hover)" : "transparent",
                }}
                className="min-w-0 flex-1 cursor-pointer border-l border-[var(--abb-border)] px-3 py-1.5 text-left transition-colors sm:px-4"
              >
                <div className="text-[11px] font-semibold text-[var(--abb-ink)]">
                  {isZh ? "日期" : "Dates"}
                </div>
                <div className="truncate text-xs text-[var(--abb-ink-muted)]">
                  {dateRange}
                </div>
              </button>

              <button
                type="button"
                onClick={() => setOpenSegment((s) => (s === "guests" ? null : "guests"))}
                style={{
                  backgroundColor:
                    openSegment === "guests" ? "var(--abb-surface-hover)" : "transparent",
                }}
                className="min-w-0 flex-1 cursor-pointer border-l border-[var(--abb-border)] px-3 py-1.5 text-left transition-colors sm:px-4"
              >
                <div className="text-[11px] font-semibold text-[var(--abb-ink)]">
                  {isZh ? "人数" : "Who"}
                </div>
                <div className="truncate text-xs text-[var(--abb-ink-muted)] tabular-nums">
                  {guests} {isZh ? "位房客" : guests === 1 ? "guest" : "guests"}
                </div>
              </button>

              <button
                type="button"
                aria-label={isZh ? "搜索房源" : "Search stays"}
                onClick={() => setOpenSegment(null)}
                style={{ backgroundColor: "var(--abb-rausch)" }}
                className="flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full text-white transition-transform hover:scale-105 active:scale-95 sm:w-auto sm:gap-1.5 sm:px-4"
              >
                <AbbIcon icon={Search} size="sm" strokeWidth={2.4} />
                <span className="hidden text-xs font-semibold sm:inline">
                  {isZh ? "搜索" : "Search"}
                </span>
              </button>
            </div>

            {/* Interactive Search Segment Dropdown */}
            {openSegment ? (
              <div className="abb-floating-card abb-fade-up mt-2.5 p-4">
                {openSegment === "where" ? (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-[var(--abb-ink)]">
                      {isZh ? "热门建筑旅居目的地" : "Suggested destinations"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {DESTINATIONS.map((d) => {
                        const active = destination === d.id;
                        return (
                          <button
                            key={d.id}
                            type="button"
                            onClick={() => {
                              setDestination(d.id);
                              setOpenSegment(null);
                            }}
                            style={{
                              borderColor: active
                                ? "var(--abb-border-strong)"
                                : "var(--abb-border)",
                              backgroundColor: active
                                ? "var(--abb-surface-soft)"
                                : "var(--abb-surface)",
                            }}
                            className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium text-[var(--abb-ink)] transition-colors"
                          >
                            {isZh ? d.zh : d.en}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : null}

                {openSegment === "dates" ? (
                  <div className="space-y-2.5">
                    <div className="text-xs font-semibold text-[var(--abb-ink)]">
                      {isZh ? "选择 4 晚灵活档期" : "Choose a 4-night stay window"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(isZh
                        ? ["11月14–18日", "11月21–25日", "12月2–6日", "灵活周末"]
                        : ["Nov 14 – 18", "Nov 21 – 25", "Dec 2 – 6", "Flexible weekend"]
                      ).map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            setDateRange(opt);
                            setOpenSegment(null);
                          }}
                          style={{
                            borderColor:
                              dateRange === opt
                                ? "var(--abb-border-strong)"
                                : "var(--abb-border)",
                          }}
                          className="cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-medium text-[var(--abb-ink)] hover:bg-[var(--abb-surface-soft)]"
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : null}

                {openSegment === "guests" ? (
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <div className="text-sm font-semibold text-[var(--abb-ink)]">
                        {isZh ? "成人房客" : "Adults"}
                      </div>
                      <div className="text-xs text-[var(--abb-ink-muted)]">
                        {isZh ? "年满 13 周岁" : "Ages 13 or above"}
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label="Decrease guests"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
                      >
                        <Minus size={14} />
                      </button>
                      <span
                        style={{ fontFamily: "var(--abb-font-mono)" }}
                        className="w-5 text-center text-sm font-semibold tabular-nums"
                      >
                        {guests}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase guests"
                        onClick={() => setGuests((g) => Math.min(8, g + 1))}
                        className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--abb-border)] text-[var(--abb-ink)] hover:border-[var(--abb-ink)]"
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
        </div>

        {/* Horizontal Category Icon Filter Rail with Crisp 2px Active Underline */}
        <div className="border-t border-[var(--abb-border-subtle)]">
          <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
            <div className="abb-no-scrollbar flex min-w-0 flex-1 items-center gap-6 overflow-x-auto pt-2.5">
              {CATEGORIES.map((cat) => {
                const active = activeCat === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    data-active={active}
                    onClick={() => setActiveCat(cat.id)}
                    className="abb-cat-tab flex shrink-0 cursor-pointer flex-col items-center gap-1.5 pb-2.5"
                  >
                    <AbbIcon icon={cat.icon} size="md" />
                    <span className="text-[11px] font-semibold whitespace-nowrap">
                      {isZh ? cat.zh : cat.en}
                    </span>
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setShowTotal((v) => !v)}
              style={{
                borderColor: showTotal ? "var(--abb-border-strong)" : "var(--abb-border)",
                backgroundColor: showTotal ? "var(--abb-surface-soft)" : "var(--abb-surface)",
              }}
              className="hidden shrink-0 cursor-pointer items-center gap-2 rounded-[10px] border px-3 py-2 text-xs font-semibold text-[var(--abb-ink)] transition-colors md:inline-flex"
            >
              <AbbIcon icon={SlidersHorizontal} size="xs" />
              <span>
                {showTotal
                  ? isZh
                    ? "已展示 4 晚总价"
                    : "4-night total on"
                  : isZh
                    ? "展示税前总价"
                    : "Display total"}
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Discovery Grid + Sticky Price Breakdown Sidebar */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6">
        <div className="grid gap-7 lg:grid-cols-12 lg:items-start">
          {/* Frameless 12px Rounded Listing Grid */}
          <section className="min-w-0 lg:col-span-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs font-medium text-[var(--abb-ink-muted)]">
                {isZh
                  ? `精选 ${filtered.length} 套建筑旅居 · 点击卡片同步右侧价格明细`
                  : `${filtered.length} editorial stays · Tap any stay to inspect booking math`}
              </div>
              <button
                type="button"
                onClick={() => setShowTotal((v) => !v)}
                className="cursor-pointer text-xs font-semibold text-[var(--abb-ink)] underline md:hidden"
              >
                {showTotal
                  ? isZh
                    ? "切换每晚单价"
                    : "Show nightly"
                  : isZh
                    ? "显示 4 晚总价"
                    : "Show 4-night total"}
              </button>
            </div>

            <div className="grid gap-x-5 gap-y-7 sm:grid-cols-2">
              {filtered.map((stay) => {
                const isSaved = savedIds.includes(stay.id);
                const isSelected = selectedStay.id === stay.id;

                return (
                  <article
                    key={stay.id}
                    onClick={() => setSelectedStayId(stay.id)}
                    className="group min-w-0 cursor-pointer space-y-2.5"
                  >
                    {/* Frameless 12px Rounded Media Frame (Zero Outer Box Shadow) */}
                    <div
                      style={{
                        outline: isSelected ? "2px solid var(--abb-ink)" : "none",
                        outlineOffset: "3px",
                      }}
                      className="abb-media-frame relative aspect-[20/15] w-full"
                    >
                      <AbbStayArtwork
                        kind={stay.artwork}
                        className="abb-media-zoom h-full w-full"
                      />

                      {stay.badgeZh ? (
                        <div className="absolute top-3 left-3">
                          <AbbBadge variant="overlay">
                            {isZh ? stay.badgeZh : stay.badgeEn}
                          </AbbBadge>
                        </div>
                      ) : null}

                      <div className="absolute top-2 right-2">
                        <AbbHeartButton
                          saved={isSaved}
                          ariaLabel={isZh ? "收藏房源" : "Save listing"}
                          onToggle={() => toggleSave(stay.id)}
                        />
                      </div>
                    </div>

                    {/* Crisp Editorial Listing Meta */}
                    <div className="space-y-0.5">
                      <div className="flex items-start justify-between gap-2">
                        <h2 className="truncate text-[14px] font-semibold text-[var(--abb-ink)]">
                          {isZh ? stay.titleZh : stay.titleEn}
                        </h2>
                        <span className="inline-flex shrink-0 items-center gap-1 text-[13px] font-medium text-[var(--abb-ink)]">
                          <Star size={12} fill="currentColor" strokeWidth={1.5} />
                          <span style={{ fontFamily: "var(--abb-font-mono)" }} className="tabular-nums">
                            {stay.rating}
                          </span>
                        </span>
                      </div>

                      <div className="truncate text-[13px] text-[var(--abb-ink-muted)]">
                        {isZh ? stay.subtitleZh : stay.subtitleEn}
                      </div>
                      <div className="text-[13px] text-[var(--abb-ink-muted)]">
                        {isZh ? stay.datesZh : stay.datesEn}
                      </div>

                      <div className="pt-1 text-[14px] text-[var(--abb-ink)]">
                        <span
                          style={{ fontFamily: "var(--abb-font-mono)" }}
                          className="font-bold underline tabular-nums"
                        >
                          {formatPrice(stay.nightlyUsd)}
                        </span>{" "}
                        <span className="text-xs text-[var(--abb-ink-muted)]">
                          {showTotal
                            ? isZh
                              ? "4 晚税前总价"
                              : "total before taxes"
                            : isZh
                              ? "/ 晚"
                              : "night"}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>

          {/* Sticky Booking Price Breakdown Card */}
          <aside className="min-w-0 space-y-3 lg:sticky lg:top-[168px] lg:col-span-4">
            <div className="flex items-center justify-between gap-2 px-1">
              <div className="min-w-0">
                <div className="text-[11px] font-semibold tracking-wider text-[var(--abb-ink-muted)] uppercase">
                  {isZh ? "当前选中房源" : "SELECTED STAY"}
                </div>
                <div className="truncate text-sm font-bold text-[var(--abb-ink)]">
                  {isZh ? selectedStay.titleZh : selectedStay.titleEn}
                </div>
              </div>
              <AbbIcon icon={Mountain} size="sm" className="text-[var(--abb-ink-muted)]" />
            </div>

            <AbbPriceBreakdownCard
              key={selectedStay.id}
              locale={locale}
              nightlyRate={selectedStay.nightlyUsd}
              nights={4}
              guests={guests}
              rating={selectedStay.rating}
              reviewCount={selectedStay.reviews}
            />
          </aside>
        </div>
      </main>
    </div>
  );
}
