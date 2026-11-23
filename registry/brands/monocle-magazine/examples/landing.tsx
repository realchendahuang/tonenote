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
  const [savedIds, setSavedIds] = React.useState<string[]>(["alpine-night-rail"]);
  const [radioOpen, setRadioOpen] = React.useState(false);
  const [quickPlaying, setQuickPlaying] = React.useState(false);
  const [notice, setNotice] = React.useState<string | null>(null);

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

        {/* Embedded 24/7 Radio Quick Strip */}
        <div
          style={{
            backgroundColor: "var(--mnc-surface-card)",
            borderColor: "var(--mnc-border)",
            borderLeftColor: "var(--mnc-crimson)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border border-l-[3px] px-4 py-3"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-2.5">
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

        <footer
          style={{ color: "var(--mnc-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <div className="flex items-center gap-2">
            <MncIcon icon={Globe} size="xs" />
            <span>
              {isZh
                ? "《子午线画报》Meridian Dispatch · 驻外分社直发"
                : "Meridian Dispatch · Filed Across Four Global Bureaus"}
            </span>
          </div>
          <span style={{ fontFamily: "var(--mnc-font-mono)" }} className="mnc-tabular">
            SAVED FOLIO: {savedIds.length} · EDITION 188
          </span>
        </footer>
      </div>
    </div>
  );
}
