import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Clock,
  Globe,
  Headphones,
  Pause,
  Play,
  Radio,
} from "lucide-react";
import * as React from "react";
import {
  MERIDIAN_RADIO_SHOWS,
  MeridianMasthead,
  MncAlert,
  MncBadge,
  MncBureauStamp,
  MncBureauTabs,
  MncButton,
  MncFolioRule,
  MncIcon,
  MncRadioPlayer,
  MncSectionHeader,
  type MncBadgeTone,
} from "../primitives";

type BureauFilter = "all" | "zurich" | "tokyo" | "lisbon" | "singapore";
type MagazineSection = "affairs" | "business" | "culture" | "design" | "radio" | "shop";
type StudioBureauId = "london" | "zurich" | "tokyo" | "hongkong" | "milan";

interface StudioBureauNode {
  id: StudioBureauId;
  code: string;
  x: number;
  y: number;
  name: { zh: string; en: string };
  studio: { zh: string; en: string };
  coords: string;
  localTime: string;
  deskBeat: { zh: string; en: string };
  onAir?: boolean;
  filterMap: BureauFilter;
}

const STUDIO_BUREAUS: StudioBureauNode[] = [
  {
    id: "london",
    code: "LDN",
    x: 198,
    y: 52,
    name: { zh: "伦敦 · Midori House 总部", en: "London · Midori House" },
    studio: { zh: "马里波恩总演播室 · Studio 1", en: "Marylebone HQ · Studio 1" },
    coords: "51.52°N 0.16°W",
    localTime: "07:15 GMT",
    deskBeat: {
      zh: "《全球早报》主控台与月刊总编室",
      en: "Flagship Radio 24 broadcast & print HQ",
    },
    onAir: true,
    filterMap: "all",
  },
  {
    id: "zurich",
    code: "ZRH",
    x: 238,
    y: 66,
    name: { zh: "苏黎世分社", en: "Zürich Bureau" },
    studio: { zh: "杜福尔街演播室与咖啡亭", en: "Dufourstrasse Bureau & Café" },
    coords: "47.37°N 8.54°E",
    localTime: "08:15 CET",
    deskBeat: {
      zh: "中欧外交、阿尔卑斯轨交与瑞士印刷监制",
      en: "Central Europe diplomacy, rail & Swiss print supervision",
    },
    filterMap: "zurich",
  },
  {
    id: "milan",
    code: "MIL",
    x: 252,
    y: 84,
    name: { zh: "米兰分社", en: "Milan Bureau" },
    studio: { zh: "布雷拉工业设计与建筑分部", en: "Brera Design & Architecture Desk" },
    coords: "45.46°N 9.19°E",
    localTime: "08:15 CET",
    deskBeat: {
      zh: "工业设计、家具工坊与南欧制造业观察",
      en: "Industrial craft, architecture & Mediterranean trade",
    },
    filterMap: "lisbon",
  },
  {
    id: "hongkong",
    code: "HKG",
    x: 416,
    y: 108,
    name: { zh: "香港分社", en: "Hong Kong Bureau" },
    studio: { zh: "湾仔星街分社与书报亭", en: "Wan Chai Bureau & Shop" },
    coords: "22.28°N 114.17°E",
    localTime: "15:15 HKT",
    deskBeat: {
      zh: "亚太航空物流、资本市场与城市商业",
      en: "Asia-Pacific aviation, maritime trade & retail",
    },
    filterMap: "singapore",
  },
  {
    id: "tokyo",
    code: "TYO",
    x: 468,
    y: 78,
    name: { zh: "东京分社", en: "Tokyo Bureau" },
    studio: { zh: "富谷演播室与木构工作室", en: "Tomigaya Studio & Bureau" },
    coords: "35.67°N 139.69°E",
    localTime: "16:15 JST",
    deskBeat: {
      zh: "东亚建筑匠作、城市主义与零售设计",
      en: "East Asian architecture, civic timber & urbanism",
    },
    filterMap: "tokyo",
  },
];

const WAVEFORM_BARS = [
  10, 18, 26, 15, 22, 30, 19, 13, 25, 17, 29, 21, 14, 24, 16, 11, 20, 27, 15, 12, 18, 9,
];

interface PrintDispatchStory {
  id: string;
  bureauKey: Exclude<BureauFilter, "all">;
  bureauLabel: string;
  beat: { zh: string; en: string };
  tone: MncBadgeTone;
  pageCode: string;
  localTime: string;
  headline: { zh: string; en: string };
  deck: { zh: string; en: string };
  correspondent: { zh: string; en: string };
  readMin: number;
}

const BUREAU_CLOCKS = [
  { city: "ZURICH", time: "08:15 CET", temp: "6°C" },
  { city: "TOKYO", time: "16:15 JST", temp: "14°C" },
  { city: "LISBON", time: "07:15 WET", temp: "17°C" },
  { city: "SINGAPORE", time: "15:15 SGT", temp: "30°C" },
];

const PRINT_STORIES: PrintDispatchStory[] = [
  {
    id: "alpine-night-rail",
    bureauKey: "zurich",
    bureauLabel: "ZURICH",
    beat: { zh: "国际事务 · 轨道交通", en: "AFFAIRS · TRANSIT" },
    tone: "navy",
    pageCode: "P. 024",
    localTime: "08:10 CET",
    headline: {
      zh: "跨阿尔卑斯夜间卧铺走廊回归：中欧商贸与外交的慢速复兴",
      en: "Alpine Night Rail Returns: How Cross-Border Sleeper Corridors Reshape European Trade",
    },
    deck: {
      zh: "从苏黎世中央车站出发的新一代静音卧铺编组，正让外交代表团与精密仪器货运在晨曦抵达米兰与维也纳。",
      en: "Next-generation quiet sleeper consists departing Zurich HB carry both regional envoys and precision freight into Milan and Vienna by dawn.",
    },
    correspondent: { zh: "卢卡斯·迈尔 苏黎世报道", en: "By Lukas Meier in Zurich" },
    readMin: 7,
  },
  {
    id: "kanazawa-timber-halls",
    bureauKey: "tokyo",
    bureauLabel: "TOKYO",
    beat: { zh: "建筑与城市设计", en: "ARCHITECTURE · DESIGN" },
    tone: "forest",
    pageCode: "P. 058",
    localTime: "16:05 JST",
    headline: {
      zh: "百年杉木市民礼堂：日本地方城市如何用匠作建筑留住年轻一代",
      en: "Century-Span Timber Civic Halls: How Regional Japanese Towns Anchor Public Life",
    },
    deck: {
      zh: "在金泽与松本，无需一颗钢钉的榫卯公共图书馆与市民议事厅正取代千篇一律的玻璃综合体。",
      en: "Across Kanazawa and Matsumoto, joinery-built libraries and town halls are replacing generic glass plazas with tactile permanence.",
    },
    correspondent: { zh: "佐藤遥 东京与金泽报道", en: "By Haruka Sato in Tokyo" },
    readMin: 6,
  },
  {
    id: "atlantic-port-renewal",
    bureauKey: "lisbon",
    bureauLabel: "LISBON",
    beat: { zh: "海洋经济 · 港口更新", en: "BUSINESS · MARITIME" },
    tone: "ochre",
    pageCode: "P. 084",
    localTime: "07:02 WET",
    headline: {
      zh: "特茹河口的工业船坞新生：独立印刷工坊、海洋实验室与渡轮码头共存",
      en: "Tejo Shipyards Reborn: Independent Presses, Ocean Labs, and Commuter Ferries Side by Side",
    },
    deck: {
      zh: "里斯本港务局摒弃纯粹商业地产开发，以 25 年长租契约引入造船匠人、海洋数据团队与沿岸轮渡网络。",
      en: "Port planners bypassed luxury condominiums, offering 25-year leases to maritime engineers, letterpress workshops, and electric ferries.",
    },
    correspondent: { zh: "伊内斯·席尔瓦 里斯本报道", en: "By Ines Silva in Lisbon" },
    readMin: 5,
  },
  {
    id: "equatorial-shade-streets",
    bureauKey: "singapore",
    bureauLabel: "SINGAPORE",
    beat: { zh: "热带城市主义", en: "URBANISM · CLIMATE" },
    tone: "forest",
    pageCode: "P. 112",
    localTime: "15:10 SGT",
    headline: {
      zh: "骑楼回归赤道中心区：被动式降温走廊如何重塑步行商业街",
      en: "Five-Foot Ways Reimagined: Passive Cooling Arcades Bring Foot Traffic Back Downtown",
    },
    deck: {
      zh: "结合陶土百叶、雨水微循环与加宽骑楼尺度，东南亚新一代混合街区将午后体感温度降低 4.2 摄氏度。",
      en: "Terracotta louvers, rainwater channels, and generous colonnades cut afternoon street temperatures by 4.2°C across rebuilt retail blocks.",
    },
    correspondent: { zh: "陈家明 新加坡报道", en: "By Jiaming Tan in Singapore" },
    readMin: 6,
  },
];

const ISSUE_188_FOLIO = [
  {
    page: "014",
    bureau: "ZURICH",
    zh: "编者手记：印刷纸张与全球驻外网络",
    en: "Editorial Note: Paper Stock & Bureau Craft",
  },
  {
    page: "024",
    bureau: "ZURICH",
    zh: "封面专题：跨阿尔卑斯夜间轨交复兴",
    en: "Cover Dossier: Alpine Night Rail Revival",
  },
  {
    page: "058",
    bureau: "TOKYO",
    zh: "设计专访：百年杉木公共礼堂建造记",
    en: "Design Profile: Century Timber Civic Halls",
  },
  {
    page: "084",
    bureau: "LISBON",
    zh: "港务纪实：特茹河岸的慢制造生态",
    en: "Port Essay: Tejo Slow-Manufacturing Wharf",
  },
  {
    page: "112",
    bureau: "SINGAPORE",
    zh: "城市调研：赤道步行廊道降温实测",
    en: "City Survey: Equatorial Shade Corridors",
  },
];

export default function MonocleMagazineLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [bureau, setBureau] = React.useState<BureauFilter>("all");
  const [section, setSection] = React.useState<MagazineSection>("affairs");
  const [activeStudioId, setActiveStudioId] = React.useState<StudioBureauId>("london");
  const [savedIds, setSavedIds] = React.useState<string[]>(["alpine-night-rail"]);
  const [radioOpen, setRadioOpen] = React.useState(false);
  const [quickPlaying, setQuickPlaying] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

  const activeStudio = STUDIO_BUREAUS.find((b) => b.id === activeStudioId) ?? STUDIO_BUREAUS[0];

  const visibleStories =
    bureau === "all" ? PRINT_STORIES : PRINT_STORIES.filter((s) => s.bureauKey === bureau);
  const leadStory = visibleStories[0] ?? PRINT_STORIES[0];
  const secondaryStories = visibleStories.slice(1);
  const currentShow = MERIDIAN_RADIO_SHOWS[0];

  const toggleSave = (id: string, title: string) => {
    setSavedIds((prev) => {
      const exists = prev.includes(id);
      setNotice(
        exists
          ? isZh
            ? `已从个人阅读辑移出：《${title}》`
            : `Removed from reading folio: ${title}`
          : isZh
            ? `已收录至个人阅读辑：《${title}》`
            : `Saved to reading folio: ${title}`
      );
      return exists ? prev.filter((item) => item !== id) : [...prev, id];
    });
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnc-bg)",
        color: "var(--mnc-ink)",
        fontFamily: "var(--mnc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Global Bureau Clock Strip */}
        <div
          style={{
            backgroundColor: "var(--mnc-surface)",
            borderColor: "var(--mnc-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[11px]"
        >
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            {BUREAU_CLOCKS.map((c) => (
              <div key={c.city} className="flex items-center gap-1.5">
                <span style={{ color: "var(--mnc-ink)" }} className="font-bold tracking-[0.08em]">
                  {c.city}
                </span>
                <span
                  style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                  className="mnc-tabular"
                >
                  {c.time} · {c.temp}
                </span>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <MncBadge tone="ochre">
              {isZh ? `已收藏 ${savedIds.length} 篇` : `${savedIds.length} SAVED`}
            </MncBadge>
          </div>
        </div>

        {/* Masthead */}
        <MeridianMasthead
          issueLabel={isZh ? "ISSUE 188 · 2026年11月号" : "ISSUE 188 · NOVEMBER 2026"}
          bureauSummary={
            isZh
              ? "《子午线画报》全球事务、商业、文化与城市设计月刊"
              : "MERIDIAN DISPATCH · PRINT MONTHLY & 24/7 BROADCAST"
          }
        />

        {/* Authentic Print-Magazine Primary Section Navigation */}
        <nav
          aria-label={isZh ? "画报主栏目导航" : "Magazine primary sections"}
          style={{
            borderBottomColor: "var(--mnc-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-2.5 text-[12.5px] font-semibold"
        >
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            {(
              [
                {
                  id: "affairs",
                  zh: "国际事务",
                  en: "Affairs",
                  bureauMap: "zurich" as BureauFilter,
                },
                {
                  id: "business",
                  zh: "商业与贸易",
                  en: "Business",
                  bureauMap: "lisbon" as BureauFilter,
                },
                {
                  id: "culture",
                  zh: "文化与城邦",
                  en: "Culture",
                  bureauMap: "singapore" as BureauFilter,
                },
                {
                  id: "design",
                  zh: "建筑与设计",
                  en: "Design",
                  bureauMap: "tokyo" as BureauFilter,
                },
                { id: "radio", zh: "24/7 广播", en: "Radio", bureauMap: "all" as BureauFilter },
                { id: "shop", zh: "印刷书报亭", en: "Shop", bureauMap: "all" as BureauFilter },
              ] as const
            ).map((navItem) => {
              const active = section === navItem.id;
              return (
                <button
                  key={navItem.id}
                  type="button"
                  aria-current={active ? "page" : undefined}
                  onClick={() => {
                    setSection(navItem.id);
                    if (navItem.id === "radio") {
                      setRadioOpen(true);
                    } else {
                      setBureau(navItem.bureauMap);
                    }
                  }}
                  style={{
                    color: active ? "var(--mnc-ink)" : "var(--mnc-ink-muted)",
                    borderBottomColor: active ? "var(--mnc-primary)" : "transparent",
                  }}
                  className="mnc-ctrl mnc-focus cursor-pointer border-b-2 pb-1 tracking-[0.04em] uppercase"
                >
                  {isZh ? navItem.zh : navItem.en}
                </button>
              );
            })}
          </div>
          <span
            style={{ color: "var(--mnc-primary-ink)", fontFamily: "var(--mnc-font-mono)" }}
            className="mnc-tabular text-[11px] font-semibold"
          >
            {isZh ? "印刷版 + 24/7 电台" : "PRINT + RADIO 24"}
          </span>
        </nav>

        {/* Embedded 24/7 Radio Quick Strip with Bespoke Live Waveform SVG */}
        <div
          style={{
            backgroundColor: "var(--mnc-surface-card)",
            borderColor: "var(--mnc-border)",
            borderLeftColor: "var(--mnc-crimson)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border border-l-[3px] px-4 py-3"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-3">
            <MncBadge tone="crimson" solid dot>
              {quickPlaying ? (isZh ? "直播收听中" : "ON AIR · PLAYING") : "ON AIR · 24/7"}
            </MncBadge>
            <div className="min-w-0">
              <span className="text-[13px] font-bold">
                {isZh ? currentShow.title.zh : currentShow.title.en}
              </span>
              <span style={{ color: "var(--mnc-ink-muted)" }} className="ml-2 text-[12px]">
                {isZh ? currentShow.host.zh : currentShow.host.en}
              </span>
            </div>
            {/* Live Monocle 24 Radio Waveform SVG */}
            <svg
              viewBox="0 0 136 32"
              className="hidden h-[26px] w-[124px] shrink-0 sm:block"
              role="img"
              aria-label={isZh ? "24/7 广播实时音频波形" : "Live Radio 24 broadcast waveform"}
            >
              {WAVEFORM_BARS.map((h, i) => (
                <rect
                  key={i}
                  x={i * 6 + 2}
                  y={31 - h}
                  width="3.6"
                  height={h}
                  className={quickPlaying ? "mnc-eq-bar" : undefined}
                  style={quickPlaying ? { animationDelay: `${(i % 5) * 110}ms` } : undefined}
                  fill={i < 13 ? "var(--mnc-wave-bar)" : "var(--mnc-wave-track)"}
                />
              ))}
            </svg>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <MncButton
              variant={quickPlaying ? "crimson" : "ink"}
              size="sm"
              leftIcon={<MncIcon icon={quickPlaying ? Pause : Play} size="xs" />}
              onClick={() => setQuickPlaying((prev) => !prev)}
            >
              {quickPlaying
                ? isZh
                  ? "暂停直播"
                  : "Pause Stream"
                : isZh
                  ? "即刻收听"
                  : "Listen Live"}
            </MncButton>
            <MncButton
              variant="default"
              size="sm"
              leftIcon={<MncIcon icon={Headphones} size="xs" />}
              onClick={() => setRadioOpen((prev) => !prev)}
            >
              {radioOpen
                ? isZh
                  ? "收起演播控制台"
                  : "Hide Studio Player"
                : isZh
                  ? "展开 24/7 控制台"
                  : "Open 24/7 Console"}
            </MncButton>
          </div>
        </div>

        {radioOpen ? (
          <div className="mnc-panel-in">
            <MncRadioPlayer locale={locale} compact />
          </div>
        ) : null}

        {notice ? (
          <MncAlert
            tone="ochre"
            title={isZh ? "阅读辑已更新" : "Reading Folio Updated"}
            action={
              <MncButton variant="ghost" size="sm" onClick={() => setNotice(null)}>
                {isZh ? "关闭" : "Dismiss"}
              </MncButton>
            }
          >
            {notice}
          </MncAlert>
        ) : null}

        {/* Bureau Filter Navigation */}
        <MncBureauTabs
          ariaLabel={isZh ? "按驻外分社筛选特稿" : "Filter dispatches by bureau"}
          value={bureau}
          onChange={setBureau}
          tabs={[
            { id: "all", label: isZh ? "全部分社" : "All Bureaus", count: PRINT_STORIES.length },
            { id: "zurich", label: isZh ? "苏黎世 ZURICH" : "Zurich", count: 1 },
            { id: "tokyo", label: isZh ? "东京 TOKYO" : "Tokyo", count: 1 },
            { id: "lisbon", label: isZh ? "里斯本 LISBON" : "Lisbon", count: 1 },
            { id: "singapore", label: isZh ? "新加坡 SINGAPORE" : "Singapore", count: 1 },
          ]}
        />

        {/* Main 12-Col Asymmetric Print-Plate Spread */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Cover Print Plate + Bureau Dispatch Cards */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <article
              style={{
                backgroundColor: "var(--mnc-surface-card)",
                borderColor: "var(--mnc-border)",
                borderTopColor: "var(--mnc-rule-heavy)",
                boxShadow: "var(--mnc-shadow-plate)",
              }}
              className="min-w-0 space-y-4 border border-t-2 p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <MncBureauStamp
                  bureau={leadStory.bureauLabel}
                  beat={isZh ? leadStory.beat.zh : leadStory.beat.en}
                  tone={leadStory.tone}
                />
                <div className="flex items-center gap-2">
                  <MncBadge tone="ochre" solid>
                    {leadStory.pageCode} · ISSUE 188
                  </MncBadge>
                  <span
                    style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                    className="mnc-tabular text-[11px]"
                  >
                    {leadStory.localTime}
                  </span>
                </div>
              </div>

              <h1 className="mnc-headline text-[25px] font-bold sm:text-[31px]">
                {isZh ? leadStory.headline.zh : leadStory.headline.en}
              </h1>

              <p
                style={{ color: "var(--mnc-ink-secondary)" }}
                className="max-w-prose text-[15px] leading-[1.72]"
              >
                {isZh ? leadStory.deck.zh : leadStory.deck.en}
              </p>

              <div
                style={{ borderTopColor: "var(--mnc-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              >
                <div className="flex flex-wrap items-center gap-3 text-[12px]">
                  <span style={{ color: "var(--mnc-ink)" }} className="font-semibold">
                    {isZh ? leadStory.correspondent.zh : leadStory.correspondent.en}
                  </span>
                  <span
                    style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                    className="mnc-tabular inline-flex items-center gap-1"
                  >
                    <MncIcon icon={Clock} size="xs" />
                    {leadStory.readMin} {isZh ? "分钟精读" : "min read"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <MncButton
                    variant={savedIds.includes(leadStory.id) ? "primary" : "default"}
                    size="sm"
                    leftIcon={<MncIcon icon={Bookmark} size="xs" />}
                    onClick={() =>
                      toggleSave(leadStory.id, isZh ? leadStory.headline.zh : leadStory.headline.en)
                    }
                  >
                    {savedIds.includes(leadStory.id)
                      ? isZh
                        ? "已入阅读辑"
                        : "In Reading Folio"
                      : isZh
                        ? "加入阅读辑"
                        : "Save Dispatch"}
                  </MncButton>
                  <MncButton
                    variant="ink"
                    size="sm"
                    leftIcon={<MncIcon icon={BookOpen} size="xs" />}
                    onClick={() =>
                      setNotice(
                        isZh
                          ? `已展开第 188 期印版特稿《${leadStory.headline.zh}》`
                          : `Opened Issue 188 print plate: ${leadStory.headline.en}`
                      )
                    }
                  >
                    {isZh ? "阅读印版全文" : "Read Print Plate"}
                  </MncButton>
                </div>
              </div>
            </article>

            {/* Secondary Print-Dispatch Plates */}
            {secondaryStories.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {secondaryStories.map((story) => {
                  const isSaved = savedIds.includes(story.id);
                  return (
                    <article
                      key={story.id}
                      style={{
                        backgroundColor: "var(--mnc-surface-card)",
                        borderColor: "var(--mnc-border)",
                        boxShadow: "var(--mnc-shadow-plate)",
                      }}
                      className="flex min-w-0 flex-col justify-between gap-3 border p-4"
                    >
                      <div className="space-y-2.5">
                        <MncBureauStamp
                          bureau={story.bureauLabel}
                          beat={isZh ? story.beat.zh : story.beat.en}
                          timestamp={story.pageCode}
                          tone={story.tone}
                        />
                        <h2 className="mnc-headline text-[18px] leading-[1.22] font-bold">
                          {isZh ? story.headline.zh : story.headline.en}
                        </h2>
                        <p
                          style={{ color: "var(--mnc-ink-secondary)" }}
                          className="text-[13px] leading-[1.65]"
                        >
                          {isZh ? story.deck.zh : story.deck.en}
                        </p>
                      </div>

                      <div
                        style={{ borderTopColor: "var(--mnc-border)" }}
                        className="flex items-center justify-between gap-2 border-t pt-3 text-[11.5px]"
                      >
                        <span
                          style={{ color: "var(--mnc-ink-muted)" }}
                          className="min-w-0 truncate"
                        >
                          {isZh ? story.correspondent.zh : story.correspondent.en}
                        </span>
                        <MncButton
                          variant={isSaved ? "primary" : "ghost"}
                          size="sm"
                          leftIcon={<MncIcon icon={Bookmark} size="xs" />}
                          onClick={() =>
                            toggleSave(story.id, isZh ? story.headline.zh : story.headline.en)
                          }
                        >
                          {isSaved ? (isZh ? "已藏" : "Saved") : isZh ? "收藏" : "Save"}
                        </MncButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}

            {/* Interactive Global Correspondents Bureau Meridian Map SVG */}
            <section
              style={{
                backgroundColor: "var(--mnc-surface-card)",
                borderColor: "var(--mnc-border)",
                borderTopColor: "var(--mnc-rule-heavy)",
                boxShadow: "var(--mnc-shadow-plate)",
              }}
              className="space-y-4 border border-t-2 p-4 sm:p-5"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <div>
                  <div
                    style={{ color: "var(--mnc-primary-ink)" }}
                    className="text-[10.5px] font-bold tracking-[0.1em] uppercase"
                  >
                    {isZh ? "全球驻外演播室与分社网络" : "GLOBAL CORRESPONDENTS MERIDIAN NETWORK"}
                  </div>
                  <h2 className="mnc-headline mt-0.5 text-[19px] font-bold">
                    {isZh
                      ? "点击分社坐标连线 Midori House 与五大演播室"
                      : "Select a Studio Bureau Across London, Zürich, Milan, Hong Kong & Tokyo"}
                  </h2>
                </div>
                <span
                  style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                  className="mnc-tabular text-[11px]"
                >
                  {activeStudio.coords} · {activeStudio.localTime}
                </span>
              </div>

              <div
                style={{ backgroundColor: "var(--mnc-surface)", borderColor: "var(--mnc-border)" }}
                className="border p-3"
              >
                <svg
                  viewBox="0 0 540 164"
                  className="h-auto w-full"
                  role="img"
                  aria-label={
                    isZh
                      ? "全球五大驻外演播室经纬连线地图"
                      : "Global studio bureau meridian map spanning London, Zürich, Milan, Hong Kong, and Tokyo"
                  }
                >
                  {/* Cartographic Latitude & Longitude Hairlines */}
                  {[30, 62, 94, 126].map((y) => (
                    <line
                      key={y}
                      x1="12"
                      y1={y}
                      x2="528"
                      y2={y}
                      stroke="var(--mnc-border)"
                      strokeWidth="0.8"
                      strokeDasharray={y === 94 ? undefined : "2 3"}
                    />
                  ))}
                  {[70, 160, 250, 340, 430, 500].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="14"
                      x2={x}
                      y2="146"
                      stroke="var(--mnc-border)"
                      strokeWidth="0.7"
                    />
                  ))}
                  {/* Elliptical Global Meridian Framing */}
                  <ellipse
                    cx="270"
                    cy="80"
                    rx="246"
                    ry="66"
                    fill="none"
                    stroke="var(--mnc-border-strong)"
                    strokeWidth="0.9"
                    opacity="0.6"
                  />
                  {/* Editorial Broadcast Relay Arcs Connecting Midori House to Global Bureaus */}
                  <path
                    d="M 198 52 Q 218 42 238 66 Q 246 75 252 84"
                    fill="none"
                    stroke="var(--mnc-primary)"
                    strokeWidth="1.6"
                  />
                  <path
                    d="M 238 66 Q 332 42 416 108 Q 446 92 468 78"
                    fill="none"
                    stroke="var(--mnc-primary)"
                    strokeWidth="1.5"
                    strokeDasharray="4 3"
                  />
                  <path
                    d="M 198 52 Q 336 16 468 78"
                    fill="none"
                    stroke="var(--mnc-crimson)"
                    strokeWidth="1.2"
                    strokeDasharray="2 3"
                    opacity="0.72"
                  />
                  {/* Interactive Clickable Bureau Nodes */}
                  {STUDIO_BUREAUS.map((node) => {
                    const isSelected = node.id === activeStudio.id;
                    return (
                      <g
                        key={node.id}
                        onClick={() => {
                          setActiveStudioId(node.id);
                          setBureau(node.filterMap);
                        }}
                        className="cursor-pointer"
                      >
                        {isSelected ? (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r="12"
                            fill="var(--mnc-primary-soft)"
                            stroke="var(--mnc-primary)"
                            strokeWidth="1.2"
                          />
                        ) : null}
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={isSelected ? "5.2" : "4"}
                          fill={
                            node.onAir
                              ? "var(--mnc-crimson)"
                              : isSelected
                                ? "var(--mnc-primary)"
                                : "var(--mnc-ink)"
                          }
                          stroke="var(--mnc-surface-card)"
                          strokeWidth="1.4"
                        />
                        <text
                          x={node.x}
                          y={node.y - 10}
                          textAnchor="middle"
                          fill={isSelected ? "var(--mnc-ink)" : "var(--mnc-ink-muted)"}
                          fontSize="9.5"
                          fontWeight={isSelected ? "700" : "600"}
                          style={{ fontFamily: "var(--mnc-font-mono)" }}
                        >
                          {node.code}
                        </text>
                      </g>
                    );
                  })}
                  {/* Meridian Longitude Markers */}
                  <text
                    x="16"
                    y="156"
                    fill="var(--mnc-ink-muted)"
                    fontSize="8.5"
                    style={{ fontFamily: "var(--mnc-font-mono)" }}
                  >
                    0° GREENWICH
                  </text>
                  <text
                    x="270"
                    y="156"
                    textAnchor="middle"
                    fill="var(--mnc-ink-muted)"
                    fontSize="8.5"
                    style={{ fontFamily: "var(--mnc-font-mono)" }}
                  >
                    MERIDIAN RADIO 24 · LIVE STUDIO RELAY
                  </text>
                  <text
                    x="524"
                    y="156"
                    textAnchor="end"
                    fill="var(--mnc-ink-muted)"
                    fontSize="8.5"
                    style={{ fontFamily: "var(--mnc-font-mono)" }}
                  >
                    140°E PACIFIC
                  </text>
                </svg>
              </div>

              {/* Clickable Studio Bureau Switcher Buttons + Active Bureau Detail */}
              <div className="flex flex-wrap gap-1.5">
                {STUDIO_BUREAUS.map((node) => (
                  <MncButton
                    key={node.id}
                    variant={activeStudio.id === node.id ? "ink" : "default"}
                    size="sm"
                    onClick={() => {
                      setActiveStudioId(node.id);
                      setBureau(node.filterMap);
                    }}
                  >
                    {node.code} ·{" "}
                    {isZh ? node.name.zh.split(" · ")[0] : node.name.en.split(" · ")[0]}
                  </MncButton>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--mnc-surface-inset)",
                  borderColor: "var(--mnc-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5 text-[12px]"
              >
                <div className="min-w-0">
                  <span className="font-bold">
                    {isZh ? activeStudio.name.zh : activeStudio.name.en}
                  </span>
                  <span style={{ color: "var(--mnc-ink-muted)" }} className="mx-1.5">
                    ·
                  </span>
                  <span style={{ color: "var(--mnc-ink-secondary)" }}>
                    {isZh ? activeStudio.deskBeat.zh : activeStudio.deskBeat.en}
                  </span>
                </div>
                <span
                  style={{ color: "var(--mnc-primary-ink)", fontFamily: "var(--mnc-font-mono)" }}
                  className="mnc-tabular shrink-0 text-[11px] font-semibold"
                >
                  {isZh ? activeStudio.studio.zh : activeStudio.studio.en}
                </span>
              </div>
            </section>
          </div>

          {/* Right 4 Columns: Numbered Print Issue 188 Colophon Index */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div
              style={{
                backgroundColor: "var(--mnc-surface)",
                borderColor: "var(--mnc-border)",
                borderTopColor: "var(--mnc-primary)",
              }}
              className="space-y-4 border border-t-2 p-4"
            >
              <MncSectionHeader
                withFolioRule={false}
                kicker={isZh ? "印刷刊号目录" : "PRINT EDITION INDEX"}
                title={isZh ? "ISSUE 188 版权与卷目" : "Issue 188 Colophon"}
              />

              <div
                style={{ borderColor: "var(--mnc-border)" }}
                className="divide-y border-t border-b"
              >
                {ISSUE_188_FOLIO.map((item) => (
                  <div
                    key={item.page}
                    style={{ borderColor: "var(--mnc-border)" }}
                    className="flex items-start justify-between gap-3 py-2.5"
                  >
                    <div className="min-w-0 space-y-0.5">
                      <div
                        style={{ color: "var(--mnc-primary-ink)" }}
                        className="text-[10px] font-bold tracking-[0.1em] uppercase"
                      >
                        {item.bureau}
                      </div>
                      <div className="text-[13px] leading-[1.4] font-semibold">
                        {isZh ? item.zh : item.en}
                      </div>
                    </div>
                    <span
                      style={{
                        color: "var(--mnc-ink-muted)",
                        fontFamily: "var(--mnc-font-mono)",
                      }}
                      className="mnc-tabular shrink-0 text-[11.5px] font-semibold"
                    >
                      P.{item.page}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 pt-1">
                <div
                  style={{ color: "var(--mnc-ink-secondary)" }}
                  className="text-[12.5px] leading-[1.6]"
                >
                  {isZh
                    ? "采用 115g 瑞士无涂布档案馆米白纸印制，随刊附赠 Meridian Radio 24 全年无损广播通行证。"
                    : "Printed on 115gsm uncoated Swiss archival stock with complimentary full-year Meridian Radio 24 broadcast access."}
                </div>
                <MncButton
                  variant="primary"
                  className="w-full"
                  leftIcon={<MncIcon icon={ArrowRight} size="sm" />}
                  onClick={() =>
                    setNotice(
                      isZh
                        ? "已预约第 188 期纸质月刊直邮配送（含苏黎世/东京特辑）。"
                        : "Reserved Issue 188 print courier delivery with Zurich & Tokyo supplement."
                    )
                  }
                >
                  {isZh ? "订阅纸质月刊 · ISSUE 188" : "Order Print Issue 188"}
                </MncButton>
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--mnc-surface-card)",
                borderColor: "var(--mnc-border)",
              }}
              className="space-y-2.5 border p-4"
            >
              <div className="flex items-center justify-between">
                <span
                  style={{ color: "var(--mnc-crimson-ink)" }}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] uppercase"
                >
                  <MncIcon icon={Radio} size="xs" />
                  <span>{isZh ? "下档演播室预告" : "NEXT ON RADIO 24"}</span>
                </span>
                <span
                  style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                  className="mnc-tabular text-[11px]"
                >
                  09:00 CET
                </span>
              </div>
              <div className="mnc-headline text-[16px] font-bold">
                {isZh
                  ? "城市主义与街区观察：东京木构礼堂"
                  : "The Urbanist Hour: Timber Civic Halls"}
              </div>
              <p
                style={{ color: "var(--mnc-ink-secondary)" }}
                className="text-[12.5px] leading-[1.55]"
              >
                {isZh
                  ? "东京分社主播高桥健司连线金泽工坊建筑师，拆解公共空间如何兼顾耐久与日常温度。"
                  : "Tokyo host Kenji Takahashi speaks with Kanazawa architects on designing public spaces built to age gracefully."}
              </p>
            </div>
          </aside>
        </div>

        <MncFolioRule label="MERIDIAN DISPATCH · PRINTED IN ZURICH · ISSUE 188" />

        {/* Authentic Print-Journal Multi-Column Footer */}
        <footer
          style={{
            backgroundColor: "var(--mnc-surface)",
            borderColor: "var(--mnc-border)",
          }}
          className="space-y-5 border p-5 sm:p-6"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {(
              [
                {
                  title: { zh: "杂志栏目", en: "SECTIONS" },
                  items: isZh
                    ? ["国际事务", "全球商业", "文化与媒体", "建筑与设计", "城市主义"]
                    : ["Affairs", "Business", "Culture", "Design", "Urbanism"],
                },
                {
                  title: { zh: "驻外分社", en: "BUREAUS" },
                  items: isZh
                    ? [
                        "伦敦 Midori House",
                        "苏黎世分社",
                        "东京富谷分社",
                        "香港湾仔分社",
                        "米兰布雷拉分社",
                      ]
                    : ["London · Midori House", "Zürich", "Tokyo", "Hong Kong", "Milan"],
                },
                {
                  title: { zh: "电台与出版", en: "RADIO & PRINT" },
                  items: isZh
                    ? [
                        "24/7 直播演播室",
                        "《全球早报》节目单",
                        "月刊纸质订阅",
                        "年度特刊合辑",
                        "历史刊期档案",
                      ]
                    : [
                        "Radio 24 Live",
                        "The Globalist",
                        "Print Subscriptions",
                        "Annual Seasonal Issues",
                        "Back Issues",
                      ],
                },
                {
                  title: { zh: "书报亭与商店", en: "SHOP & CAFÉS" },
                  items: isZh
                    ? [
                        "伦敦咖啡与报亭",
                        "东京代官山书屋",
                        "苏黎世咖啡馆",
                        "联名旅行器物",
                        "订户联络处",
                      ]
                    : [
                        "London Café & Shop",
                        "Tokyo Shop",
                        "Zürich Café",
                        "Travel Collaborations",
                        "Subscriber Desk",
                      ],
                },
              ] as const
            ).map((col) => (
              <div key={col.title.en} className="min-w-0 space-y-2">
                <div
                  style={{ color: "var(--mnc-primary-ink)" }}
                  className="text-[11px] font-bold tracking-[0.09em] uppercase"
                >
                  {isZh ? col.title.zh : col.title.en}
                </div>
                <ul className="space-y-1.5 text-[12px]">
                  {col.items.map((label) => (
                    <li key={label} style={{ color: "var(--mnc-ink-secondary)" }}>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderTopColor: "var(--mnc-border)", color: "var(--mnc-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-[11px]"
          >
            <div className="flex items-center gap-2">
              <MncIcon icon={Globe} size="xs" />
              <span>
                {isZh
                  ? "© 2026 《子午线画报》Meridian Dispatch · 伦敦 Midori House 编辑总部 · 瑞士印制"
                  : "© 2026 Meridian Dispatch · Midori House, London · Printed in Switzerland"}
              </span>
            </div>
            <span style={{ fontFamily: "var(--mnc-font-mono)" }} className="mnc-tabular">
              SAVED FOLIO: {savedIds.length} · ISSUE 188
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
