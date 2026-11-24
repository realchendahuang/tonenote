import {
  Bookmark,
  BookmarkCheck,
  CheckCircle2,
  Clock,
  FileText,
  Filter,
  RotateCcw,
  Search,
  Star,
  Trash2,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CivicDispatchMark,
  GDN_PILLAR_ORDER,
  GDN_PILLARS,
  GdnButton,
  GdnIcon,
  GdnPillarBadge,
  GdnPillarCard,
  type GdnPillarId,
} from "../primitives";

interface DeskArticle {
  id: string;
  pillar: GdnPillarId;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  byline: string;
  deskSlot: "frontpage" | "breaking" | "long-read";
  readMin: number;
  wordCount: number;
  updatedAt: string;
}

const DESK_ARTICLES: DeskArticle[] = [
  {
    id: "art-101",
    pillar: "news",
    title: {
      zh: "北海九国清洁电网互联条约正式生效，监管审计同步公开",
      en: "North Sea clean grid interconnector treaty takes effect with public audit",
    },
    summary: {
      zh: "覆盖 18 吉瓦海上风电走廊及明年冬季居民电价上限核算细则。",
      en: "Covers the 18GW offshore wind corridor and next winter's household price-cap formula.",
    },
    byline: "Eleanor Vance",
    deskSlot: "breaking",
    readMin: 6,
    wordCount: 1420,
    updatedAt: "14:22 GMT",
  },
  {
    id: "art-102",
    pillar: "opinion",
    title: {
      zh: "为何公共图书馆是数字时代最具韧性的社区避风港",
      en: "Why public libraries remain our most resilient civic refuge in a noisy digital era",
    },
    summary: {
      zh: "十年市政预算跟踪显示，开放阅览空间每投入一镑可减少四倍社会孤立成本。",
      en: "Ten-year municipal tracking shows open reading rooms outperform short-term cuts.",
    },
    byline: "Marcus Osei",
    deskSlot: "frontpage",
    readMin: 5,
    wordCount: 1180,
    updatedAt: "13:55 GMT",
  },
  {
    id: "art-103",
    pillar: "sport",
    title: {
      zh: "青训中卫的暴雨十二分钟：复盘欧陆杯半决赛加时逆转",
      en: "Twelve minutes in the rain: tactical replay of the academy semi-final comeback",
    },
    summary: {
      zh: "解析三中卫临场切换、肋部协防数据与下半场高位逼抢热区。",
      en: "Breaks down the back-three switch, half-space interceptions, and second-half press.",
    },
    byline: "Tomás Herrera",
    deskSlot: "frontpage",
    readMin: 4,
    wordCount: 940,
    updatedAt: "13:40 GMT",
  },
  {
    id: "art-104",
    pillar: "culture",
    title: {
      zh: "干船坞声学音乐厅：保留铆钉与锈迹的当代建筑改造样本",
      en: "Dry-dock concert hall: acoustic architecture that honours riveted industrial steel",
    },
    summary: {
      zh: "走访主创建筑师与乐团首席，拆解云杉木悬吊声学挡板背后的声场设计。",
      en: "Interviews the lead architect and concertmaster on suspended spruce acoustic baffles.",
    },
    byline: "Hannah Lindqvist",
    deskSlot: "long-read",
    readMin: 8,
    wordCount: 2150,
    updatedAt: "12:18 GMT",
  },
  {
    id: "art-105",
    pillar: "lifestyle",
    title: {
      zh: "冬末市集慢炖菜谱：四道根茎蔬果与陈醋的家庭锅物",
      en: "Late-winter market stews: four root-vegetable pots lifted with aged sherry vinegar",
    },
    summary: {
      zh: "从防风草到焦糖红葱，附铸铁锅收汁火候与周末备菜时间表。",
      en: "From roasted parsnips to caramelised shallots, complete with cast-iron timing notes.",
    },
    byline: "Priya Nair",
    deskSlot: "long-read",
    readMin: 5,
    wordCount: 1120,
    updatedAt: "11:45 GMT",
  },
  {
    id: "art-106",
    pillar: "news",
    title: {
      zh: "夜间跨城卧铺列车秋季增开六条线路，票价透明法案进入二读",
      en: "Overnight intercity sleeper network adds six autumn routes ahead of fare transparency vote",
    },
    summary: {
      zh: "铁路运营商须在首页直出公开基础票价，取消隐性订座附加费。",
      en: "Rail operators must display baseline walk-up fares without hidden booking surcharges.",
    },
    byline: "Lin Wei-Chen",
    deskSlot: "frontpage",
    readMin: 4,
    wordCount: 890,
    updatedAt: "11:10 GMT",
  },
  {
    id: "art-107",
    pillar: "opinion",
    title: {
      zh: "开源算法审计为何应当成为市政采购的硬性门槛",
      en: "Why open-source audit trails should be mandatory for every municipal software contract",
    },
    summary: {
      zh: "公共服务自动化不能成为黑箱，可追溯的评分依据是公民申诉权的基石。",
      en: "Automated public benefits cannot remain opaque; traceable weights protect citizen appeal.",
    },
    byline: "Dr. Miriam Al-Mansoor",
    deskSlot: "long-read",
    readMin: 7,
    wordCount: 1760,
    updatedAt: "10:30 GMT",
  },
  {
    id: "art-108",
    pillar: "culture",
    title: {
      zh: "《铅字与街区》书评：重返二十世纪社区独立印刷厂的公共辩论",
      en: "Lead Type & Civic Squares review: revisiting twentieth-century neighborhood presses",
    },
    summary: {
      zh: "一部兼具排字工艺细节与城市社会史视野的年度非虚构力作。",
      en: "Combines letterpress craft with urban social history in a standout nonfiction debut.",
    },
    byline: "Hannah Lindqvist",
    deskSlot: "frontpage",
    readMin: 6,
    wordCount: 1510,
    updatedAt: "09:50 GMT",
  },
];

const INITIAL_SAVED = ["art-101", "art-102", "art-104"];

export default function GuardianWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [viewMode, setViewMode] = React.useState<"desk" | "queue">("desk");
  const [pillarFilter, setPillarFilter] = React.useState<GdnPillarId | "all">("all");
  const [query, setQuery] = React.useState("");
  const [savedIds, setSavedIds] = React.useState<string[]>(INITIAL_SAVED);
  const [pinnedIds, setPinnedIds] = React.useState<string[]>(["art-101", "art-103"]);

  const toggleSaved = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const togglePinned = (id: string) => {
    setPinnedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setPillarFilter("all");
    setQuery("");
    if (viewMode === "queue" && savedIds.length === 0) {
      setSavedIds(INITIAL_SAVED);
    }
  };

  const filteredArticles = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return DESK_ARTICLES.filter((article) => {
      if (viewMode === "queue" && !savedIds.includes(article.id)) return false;
      if (pillarFilter !== "all" && article.pillar !== pillarFilter) return false;
      if (!q) return true;
      return (
        article.title.zh.toLowerCase().includes(q) ||
        article.title.en.toLowerCase().includes(q) ||
        article.summary.zh.toLowerCase().includes(q) ||
        article.summary.en.toLowerCase().includes(q) ||
        article.byline.toLowerCase().includes(q)
      );
    });
  }, [viewMode, savedIds, pillarFilter, query]);

  const savedArticles = React.useMemo(
    () => DESK_ARTICLES.filter((a) => savedIds.includes(a.id)),
    [savedIds]
  );

  const totalQueueMinutes = savedArticles.reduce((sum, a) => sum + a.readMin, 0);

  const slotLabel = (slot: DeskArticle["deskSlot"]) => {
    if (slot === "breaking") return isZh ? "突发快讯" : "Breaking";
    if (slot === "long-read") return isZh ? "深度长文" : "Long Read";
    return isZh ? "头版编排" : "Frontpage";
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gdn-bg-canvas)",
        color: "var(--gdn-ink)",
        fontFamily: "var(--gdn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Compact Navy Newsroom Desk Header */}
      <header className="gdn-masthead border-b border-[var(--gdn-border-on-navy)] px-4 py-4 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <CivicDispatchMark className="h-9 w-9" inverted />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink-on-navy)" }}
                className="text-lg font-bold tracking-[-0.02em] sm:text-xl"
              >
                {isZh
                  ? "公民邮报 · 编排工作台与阅读队列"
                  : "The Civic Dispatch · Edition Desk & Reading Queue"}
              </div>
              <p style={{ color: "var(--gdn-ink-on-navy-muted)" }} className="text-xs">
                {isZh
                  ? "按五大支柱编排今日大报版面，并管理个人稍后阅读书签队列"
                  : "Curate today's multi-pillar broadsheet edition and manage your saved reading queue"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.12)",
                color: "var(--gdn-ink-on-navy)",
              }}
              className="gdn-tabular px-3 py-1.5 text-xs font-bold"
            >
              {isZh
                ? `头版置顶 ${pinnedIds.length} · 队列 ${savedIds.length}`
                : `Pinned ${pinnedIds.length} · Queue ${savedIds.length}`}
            </span>
            <GdnButton
              variant="yellow"
              size="sm"
              onClick={() => setViewMode(viewMode === "desk" ? "queue" : "desk")}
            >
              <GdnIcon icon={Bookmark} size="xs" />
              <span>
                {viewMode === "desk"
                  ? isZh
                    ? `查看阅读队列 (${savedIds.length})`
                    : `Reading queue (${savedIds.length})`
                  : isZh
                    ? "返回全部编排稿件"
                    : "Back to all desk"}
              </span>
            </GdnButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 lg:px-8">
        {/* Controls Bar: Mode Tabs, 5-Pillar Filter & Search */}
        <section
          style={{
            backgroundColor: "var(--gdn-bg-card)",
            borderColor: "var(--gdn-border)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            {/* Desk vs Queue Mode Toggle */}
            <div className="flex flex-wrap items-center gap-2">
              <GdnButton
                variant={viewMode === "desk" ? "navy" : "outline"}
                size="sm"
                onClick={() => setViewMode("desk")}
              >
                <GdnIcon icon={FileText} size="xs" />
                <span>
                  {isZh
                    ? `编辑台全库 (${DESK_ARTICLES.length})`
                    : `All Desk (${DESK_ARTICLES.length})`}
                </span>
              </GdnButton>
              <GdnButton
                variant={viewMode === "queue" ? "navy" : "outline"}
                size="sm"
                onClick={() => setViewMode("queue")}
              >
                <GdnIcon icon={BookmarkCheck} size="xs" />
                <span>
                  {isZh ? `稍后阅读队列 (${savedIds.length})` : `Saved Queue (${savedIds.length})`}
                </span>
              </GdnButton>
            </div>

            {/* Search Input */}
            <div className="relative min-w-0 flex-1 md:max-w-sm">
              <span
                aria-hidden="true"
                style={{ color: "var(--gdn-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              >
                <GdnIcon icon={Search} size="sm" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "按标题、摘要或记者搜索" : "Search stories or reporters"}
                placeholder={
                  isZh ? "搜索标题、摘要或署名记者…" : "Search headlines, summaries, or bylines…"
                }
                style={{
                  backgroundColor: "var(--gdn-bg)",
                  borderColor: "var(--gdn-border-strong)",
                  borderRadius: "var(--gdn-radius-sm)",
                  color: "var(--gdn-ink)",
                }}
                className="gdn-input-field w-full border py-2 pr-8 pl-9 text-xs font-medium"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label={isZh ? "清除搜索关键词" : "Clear search"}
                  style={{ color: "var(--gdn-ink-muted)" }}
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 cursor-pointer p-0.5 hover:text-[var(--gdn-ink)]"
                >
                  <GdnIcon icon={X} size="xs" />
                </button>
              ) : null}
            </div>
          </div>

          {/* 5-Pillar Filter Pills */}
          <div className="flex flex-wrap items-center gap-2 border-t border-[var(--gdn-border)] pt-3.5">
            <span
              style={{ color: "var(--gdn-ink-muted)" }}
              className="inline-flex items-center gap-1 text-[11px] font-bold tracking-[0.04em] uppercase"
            >
              <GdnIcon icon={Filter} size="xs" />
              <span>{isZh ? "支柱筛选：" : "Pillar:"}</span>
            </span>

            <button
              type="button"
              onClick={() => setPillarFilter("all")}
              style={{
                backgroundColor:
                  pillarFilter === "all" ? "var(--gdn-navy)" : "var(--gdn-bg-subtle)",
                color:
                  pillarFilter === "all" ? "var(--gdn-ink-on-navy)" : "var(--gdn-ink-secondary)",
              }}
              className="gdn-control-motion cursor-pointer rounded-full px-3 py-1 text-xs font-bold"
            >
              {isZh ? "全部五大支柱" : "All 5 Pillars"}
            </button>

            {GDN_PILLAR_ORDER.map((id) => {
              const p = GDN_PILLARS[id];
              const active = pillarFilter === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setPillarFilter(id)}
                  style={{
                    backgroundColor: active ? p.fillVar : p.softVar,
                    color: active ? p.onFillVar : p.inkVar,
                    borderBottom: `2px solid ${p.barVar}`,
                  }}
                  className="gdn-control-motion cursor-pointer px-3 py-1 text-xs font-bold"
                >
                  {p.label[locale]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Main 12-Col Layout */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Filtered Stories OR Empty-State Recovery */}
          <section className="min-w-0 space-y-4 lg:col-span-8">
            <div className="flex items-center justify-between text-xs">
              <span className="font-bold text-[var(--gdn-ink)]">
                {isZh
                  ? `显示 ${filteredArticles.length} 篇稿件`
                  : `Showing ${filteredArticles.length} dispatches`}
              </span>
              {pillarFilter !== "all" || query ? (
                <button
                  type="button"
                  onClick={resetFilters}
                  style={{ color: "var(--gdn-navy-ink)" }}
                  className="cursor-pointer font-bold underline underline-offset-2"
                >
                  {isZh ? "重置筛选条件" : "Reset filters"}
                </button>
              ) : null}
            </div>

            {filteredArticles.length === 0 ? (
              /* Genuine Empty-State Recovery Panel */
              <div
                style={{
                  backgroundColor: "var(--gdn-bg-card)",
                  borderColor: "var(--gdn-border-strong)",
                }}
                className="flex flex-col items-start gap-4 border border-dashed p-6 sm:p-8"
              >
                <div className="space-y-1.5">
                  <GdnPillarBadge tone="neutral">
                    {isZh ? "0 条匹配结果" : "0 MATCHES"}
                  </GdnPillarBadge>
                  <h2
                    style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                    className="text-xl font-bold"
                  >
                    {viewMode === "queue" && savedIds.length === 0
                      ? isZh
                        ? "你的稍后阅读队列目前为空"
                        : "Your saved reading queue is empty"
                      : isZh
                        ? "没有符合当前支柱或关键词的稿件"
                        : "No stories match the active pillar or search query"}
                  </h2>
                  <p
                    style={{ color: "var(--gdn-ink-secondary)" }}
                    className="text-sm leading-relaxed"
                  >
                    {viewMode === "queue" && savedIds.length === 0
                      ? isZh
                        ? "你可以恢复编辑部推荐的初始必读队列，或切回编辑台全库继续挑选稿件。"
                        : "Restore the editors' starter queue with one click, or switch back to the full newsroom desk."
                      : isZh
                        ? `当前筛选条件（${query ? `“${query}”` : pillarFilter}）未命中当日编排稿件，点击下方按钮立即重置恢复。`
                        : "Clear the active search term and pillar filter below to restore the full edition slate."}
                  </p>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <GdnButton variant="yellow" size="sm" onClick={resetFilters}>
                    <GdnIcon icon={RotateCcw} size="xs" />
                    <span>
                      {viewMode === "queue" && savedIds.length === 0
                        ? isZh
                          ? "恢复推荐阅读队列"
                          : "Restore starter queue"
                        : isZh
                          ? "重置全部筛选"
                          : "Reset all filters"}
                    </span>
                  </GdnButton>
                  {viewMode === "queue" ? (
                    <GdnButton
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setViewMode("desk");
                        setPillarFilter("all");
                        setQuery("");
                      }}
                    >
                      <span>{isZh ? "浏览编辑台全部稿件" : "Browse all desk stories"}</span>
                    </GdnButton>
                  ) : null}
                </div>
              </div>
            ) : (
              <div className="space-y-3.5">
                {filteredArticles.map((article) => {
                  const pm = GDN_PILLARS[article.pillar];
                  const isSaved = savedIds.includes(article.id);
                  const isPinned = pinnedIds.includes(article.id);
                  return (
                    <GdnPillarCard key={article.id} pillar={article.pillar} className="p-4 sm:p-5">
                      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
                        <div className="min-w-0 space-y-2">
                          <div className="flex flex-wrap items-center gap-2">
                            <GdnPillarBadge pillar={article.pillar} solid>
                              {pm.label[locale]}
                            </GdnPillarBadge>
                            <GdnPillarBadge
                              tone={article.deskSlot === "breaking" ? "live" : "neutral"}
                              live={article.deskSlot === "breaking"}
                            >
                              {slotLabel(article.deskSlot)}
                            </GdnPillarBadge>
                            {isPinned ? (
                              <GdnPillarBadge tone="yellow">
                                {isZh ? "头版置顶" : "PINNED LEAD"}
                              </GdnPillarBadge>
                            ) : null}
                          </div>

                          <h3
                            style={{ color: "var(--gdn-ink)" }}
                            className="gdn-headline text-lg font-bold sm:text-xl"
                          >
                            {article.title[locale]}
                          </h3>

                          <p
                            style={{ color: "var(--gdn-ink-secondary)" }}
                            className="text-xs leading-relaxed sm:text-sm"
                          >
                            {article.summary[locale]}
                          </p>
                        </div>
                      </div>

                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gdn-border)] pt-3">
                        <div
                          style={{ color: "var(--gdn-ink-muted)" }}
                          className="gdn-tabular flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-semibold"
                        >
                          <span className="text-[var(--gdn-ink)]">{article.byline}</span>
                          <span style={{ fontFamily: "var(--gdn-font-mono)" }}>
                            {article.updatedAt}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <GdnIcon icon={Clock} size="xs" />
                            <span>
                              {article.readMin} {isZh ? "分钟" : "min"} ·{" "}
                              {article.wordCount.toLocaleString("en-US")} {isZh ? "字" : "words"}
                            </span>
                          </span>
                        </div>

                        <div className="flex shrink-0 flex-wrap items-center gap-2">
                          <GdnButton
                            variant={isPinned ? "navy" : "outline"}
                            size="sm"
                            onClick={() => togglePinned(article.id)}
                          >
                            <GdnIcon icon={Star} size="xs" />
                            <span>
                              {isPinned
                                ? isZh
                                  ? "已置顶头版"
                                  : "Pinned"
                                : isZh
                                  ? "推上头版"
                                  : "Pin lead"}
                            </span>
                          </GdnButton>
                          <GdnButton
                            variant={isSaved ? "pillar" : "outline"}
                            pillar={article.pillar}
                            size="sm"
                            onClick={() => toggleSaved(article.id)}
                          >
                            <GdnIcon icon={isSaved ? CheckCircle2 : Bookmark} size="xs" />
                            <span>
                              {isSaved
                                ? isZh
                                  ? "已在队列"
                                  : "In queue"
                                : isZh
                                  ? "加入队列"
                                  : "Save"}
                            </span>
                          </GdnButton>
                        </div>
                      </div>
                    </GdnPillarCard>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right 4 Columns: Saved Reading Queue Rail & 5-Pillar Balance */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="gdn-rule-double space-y-3.5 border p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2
                    style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                    className="text-base font-bold"
                  >
                    {isZh ? "稍后阅读队列" : "Saved Reading Queue"}
                  </h2>
                  <p
                    style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                    className="gdn-tabular text-[11px]"
                  >
                    {isZh
                      ? `${savedArticles.length} 篇 · 预计 ${totalQueueMinutes} 分钟读完`
                      : `${savedArticles.length} saved · ${totalQueueMinutes} min total`}
                  </p>
                </div>
                {savedArticles.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSavedIds([])}
                    style={{ color: "var(--gdn-error-ink)" }}
                    className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold hover:underline"
                  >
                    <GdnIcon icon={Trash2} size="xs" />
                    <span>{isZh ? "清空" : "Clear"}</span>
                  </button>
                ) : null}
              </div>

              {savedArticles.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--gdn-bg-subtle)",
                    borderColor: "var(--gdn-border)",
                  }}
                  className="space-y-2.5 border border-dashed p-3.5 text-xs"
                >
                  <p style={{ color: "var(--gdn-ink-secondary)" }}>
                    {isZh
                      ? "队列已清空。恢复初始必读清单以便稍后离线阅读。"
                      : "Queue cleared. Restore starter picks for offline reading."}
                  </p>
                  <GdnButton variant="navy" size="sm" onClick={() => setSavedIds(INITIAL_SAVED)}>
                    <GdnIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复默认队列" : "Restore defaults"}</span>
                  </GdnButton>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--gdn-border)]">
                  {savedArticles.map((art) => {
                    const pm = GDN_PILLARS[art.pillar];
                    return (
                      <li key={art.id} className="flex items-start justify-between gap-2.5 py-2.5">
                        <div className="min-w-0 space-y-1">
                          <span
                            style={{ color: pm.inkVar }}
                            className="block text-[10px] font-extrabold tracking-[0.04em] uppercase"
                          >
                            {pm.label[locale]} · {art.readMin}m
                          </span>
                          <p
                            style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                            className="text-xs leading-snug font-bold"
                          >
                            {art.title[locale]}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleSaved(art.id)}
                          aria-label={isZh ? `移除 ${art.title.zh}` : `Remove ${art.title.en}`}
                          style={{ color: "var(--gdn-ink-muted)" }}
                          className="shrink-0 cursor-pointer p-1 hover:text-[var(--gdn-error-ink)]"
                        >
                          <GdnIcon icon={X} size="xs" />
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>

            {/* 5-Pillar Edition Balance */}
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="space-y-3 border p-4 sm:p-5"
            >
              <h2
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                className="text-base font-bold"
              >
                {isZh ? "今日五支柱配比" : "Edition Pillar Balance"}
              </h2>
              <div className="space-y-2.5">
                {GDN_PILLAR_ORDER.map((id) => {
                  const p = GDN_PILLARS[id];
                  const count = DESK_ARTICLES.filter((a) => a.pillar === id).length;
                  const pct = Math.round((count / DESK_ARTICLES.length) * 100);
                  return (
                    <div key={id} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span style={{ color: p.inkVar }} className="font-bold">
                          {p.label[locale]}
                        </span>
                        <span
                          style={{
                            fontFamily: "var(--gdn-font-mono)",
                            color: "var(--gdn-ink-muted)",
                          }}
                          className="gdn-tabular text-[11px]"
                        >
                          {count} ({pct}%)
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--gdn-bg-subtle)" }}
                        className="h-2 w-full overflow-hidden"
                      >
                        <div
                          style={{ width: `${pct}%`, backgroundColor: p.barVar }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
}
