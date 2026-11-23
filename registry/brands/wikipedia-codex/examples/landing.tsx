import * as React from "react";
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Globe,
  Newspaper,
  Search,
  Sparkles,
} from "lucide-react";
import {
  OpenPediaMark,
  WkiButton,
  WkiCitationChip,
  WkiIcon,
  WkiNoticeBanner,
} from "../primitives";

interface PortalTopic {
  id: string;
  zh: string;
  en: string;
  count: string;
}

const PORTAL_TOPICS: PortalTopic[] = [
  { id: "science", zh: "自然科学", en: "Science", count: "1,482,110" },
  { id: "history", zh: "历史编年", en: "History", count: "1,126,405" },
  { id: "geography", zh: "地理制图", en: "Geography", count: "942,880" },
  { id: "math", zh: "数学逻辑", en: "Mathematics", count: "418,290" },
  { id: "tech", zh: "工程技术", en: "Technology", count: "875,640" },
  { id: "arts", zh: "艺术文献", en: "Arts & Letters", count: "694,520" },
];

const EDITIONS = [
  { code: "zh", native: "中文", articles: "1,468,000+" },
  { code: "en", native: "English", articles: "6,842,000+" },
  { code: "de", native: "Deutsch", articles: "2,980,000+" },
  { code: "fr", native: "Français", articles: "2,654,000+" },
  { code: "ja", native: "日本語", articles: "1,442,000+" },
  { code: "es", native: "Español", articles: "2,012,000+" },
  { code: "ar", native: "العربية", articles: "1,250,000+" },
  { code: "ko", native: "한국어", articles: "698,000+" },
];

const QUICK_INDEX = [
  {
    id: "meridian",
    title: { zh: "等角海图投影 (Conformal Projection)", en: "Conformal Map Projection" },
    excerpt: {
      zh: "保持局部角度与微小图形形状不变的地图投影家族，广泛用于航海与航空测绘。",
      en: "Map projections that preserve local angles and infinitesimal shapes across navigation charts.",
    },
    section: { zh: "今日典范条目", en: "Featured Article" },
  },
  {
    id: "codex-paper",
    title: { zh: "开放百科排版与无障碍色阶", en: "Encyclopedic Typography & Contrast" },
    excerpt: {
      zh: "研究长文阅读中 1px 框线、渐进蓝链接与夜间模式对比度的公共规范。",
      en: "Public specification for 1px borders, progressive links, and night-mode contrast in reference prose.",
    },
    section: { zh: "文献专题", en: "Reference Guide" },
  },
  {
    id: "observatory",
    title: { zh: "子午环天体测量仪", en: "Meridian Transit Circle" },
    excerpt: {
      zh: "18 至 20 世纪用于精确测定恒星中天时刻与赤纬的固定式望远镜仪器。",
      en: "Fixed astronomical instrument used from the 18th to 20th centuries to measure star transits.",
    },
    section: { zh: "科学仪器", en: "Instrumentation" },
  },
  {
    id: "tidal-clock",
    title: { zh: "机械潮汐预测机", en: "Harmonic Tide-Predicting Machine" },
    excerpt: {
      zh: "利用滑轮组与谐波齿轮合成多周期潮汐曲线的模拟计算装置。",
      en: "Analog mechanical computer combining tidal harmonics through pulleys and gears.",
    },
    section: { zh: "你知道吗", en: "Did You Know" },
  },
];

/**
 * Clean-room technical SVG diagram of a meridian transit instrument for the Featured Article box.
 */
function MeridianDiagramSvg() {
  return (
    <svg
      viewBox="0 0 180 124"
      fill="none"
      className="h-auto w-full"
      aria-label="Schematic diagram of conformal meridian projection arcs"
    >
      <rect
        x="1"
        y="1"
        width="178"
        height="122"
        rx="2"
        fill="var(--wki-bg)"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
      />
      {/* Graticule grid */}
      <line x1="22" y1="62" x2="158" y2="62" stroke="var(--wki-border-heading)" strokeWidth="1" />
      <line x1="90" y1="14" x2="90" y2="110" stroke="var(--wki-border-heading)" strokeWidth="1" />
      <ellipse
        cx="90"
        cy="62"
        rx="56"
        ry="42"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="1.25"
      />
      <ellipse
        cx="90"
        cy="62"
        rx="32"
        ry="42"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <path
        d="M42 40 C66 48, 114 48, 138 40"
        stroke="var(--wki-progressive)"
        strokeWidth="1.35"
      />
      <path
        d="M42 84 C66 76, 114 76, 138 84"
        stroke="var(--wki-progressive)"
        strokeWidth="1.35"
      />
      {/* Tissot indicatrix circles showing local angle preservation */}
      <circle
        cx="64"
        cy="45"
        r="5"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.2"
      />
      <circle
        cx="116"
        cy="45"
        r="5"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.2"
      />
      <circle
        cx="90"
        cy="62"
        r="4"
        fill="var(--wki-progressive)"
      />
      <text
        x="12"
        y="115"
        fill="var(--wki-ink-muted)"
        fontSize="8"
        fontFamily="monospace"
      >
        FIG. 1 · CONFORMAL GRATICULE (0° / 30°N)
      </text>
    </svg>
  );
}

export default function CodexLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedEdition, setSelectedEdition] = React.useState(isZh ? "zh" : "en");
  const [selectedTopic, setSelectedTopic] = React.useState<string>("science");
  const [showCiteNote, setShowCiteNote] = React.useState(false);

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? QUICK_INDEX.filter(
        (item) =>
          item.title.zh.toLowerCase().includes(normalized) ||
          item.title.en.toLowerCase().includes(normalized) ||
          item.excerpt.zh.toLowerCase().includes(normalized) ||
          item.excerpt.en.toLowerCase().includes(normalized)
      )
    : [];

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Encyclopedic Masthead Bar */}
      <header className="border-b border-[var(--wki-border)] bg-[var(--wki-bg)] px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <OpenPediaMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-xl leading-tight font-semibold tracking-[0.01em] text-[var(--wki-ink-emphasized)]"
              >
                {isZh ? "开放百科" : "OpenPedia Commons"}
              </div>
              <div className="text-xs text-[var(--wki-ink-subtle)]">
                {isZh ? "人人可查证的自由公共百科全书" : "The Free Reference Encyclopedia"}
              </div>
            </div>
          </div>

          {/* Search bar + submit */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex min-w-0 flex-1 items-center gap-1.5 md:max-w-md"
          >
            <div className="relative min-w-0 flex-1">
              <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--wki-ink-subtle)]">
                <WkiIcon icon={Search} size="sm" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索开放百科条目" : "Search OpenPedia articles"}
                placeholder={
                  isZh
                    ? "搜索条目，例如：等角海图、潮汐预测机..."
                    : "Search OpenPedia, e.g. Conformal, Tide, Meridian..."
                }
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="wki-control-transition wki-input-ring w-full border border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] py-1.5 pr-3 pl-8 text-[13px] text-[var(--wki-ink)] placeholder:text-[var(--wki-ink-muted)] outline-none"
              />
            </div>
            <WkiButton variant="progressive" type="submit">
              {isZh ? "搜索" : "Search"}
            </WkiButton>
          </form>
        </div>

        {/* Instant search suggestion tray */}
        {normalized ? (
          <div className="mx-auto mt-2.5 max-w-6xl">
            <div
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-3"
            >
              {matches.length > 0 ? (
                <ul className="divide-y divide-[var(--wki-border)]">
                  {matches.map((item) => (
                    <li key={item.id} className="flex flex-wrap items-baseline justify-between gap-2 py-2 first:pt-0 last:pb-0">
                      <div className="min-w-0">
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => e.preventDefault()}
                          className="wki-link text-[13px] font-semibold"
                        >
                          {isZh ? item.title.zh : item.title.en}
                        </a>
                        <p className="text-xs text-[var(--wki-ink-subtle)]">
                          {isZh ? item.excerpt.zh : item.excerpt.en}
                        </p>
                      </div>
                      <span className="text-[11px] text-[var(--wki-ink-muted)]">
                        {isZh ? item.section.zh : item.section.en}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--wki-ink-subtle)]">
                  <span>
                    {isZh
                      ? `未找到包含“${query}”的条目，你可以创建新词条红链或清除关键词。`
                      : `No article matched "${query}". You may start a new draft or clear the search.`}
                  </span>
                  <WkiButton variant="normal" size="sm" onClick={() => setQuery("")}>
                    {isZh ? "清除搜索" : "Clear search"}
                  </WkiButton>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 lg:px-8">
        {/* Classic Encyclopedic Welcome Portal Strip */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-4 py-4 sm:px-6"
        >
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <div className="min-w-0 space-y-1 md:col-span-6">
              <h1
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-2xl font-normal text-[var(--wki-ink-emphasized)] sm:text-[26px]"
              >
                {isZh ? "欢迎来到开放百科" : "Welcome to OpenPedia Commons"}
              </h1>
              <p className="text-[13px] text-[var(--wki-ink-subtle)]">
                {isZh ? (
                  <>
                    开放协作、中立可查证的公共知识库。当前中文版已收录{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-progressive)]">
                      1,468,912
                    </strong>{" "}
                    篇条目，全球多语种共{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-ink)]">
                      6,842,910
                    </strong>{" "}
                    篇可溯源词条。
                  </>
                ) : (
                  <>
                    The open, verifiable encyclopedia that anyone can review. Currently indexing{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-progressive)]">
                      6,842,910
                    </strong>{" "}
                    articles across active volunteer communities.
                  </>
                )}
              </p>
            </div>

            <div className="min-w-0 md:col-span-6">
              <div className="flex flex-wrap gap-1.5 md:justify-end">
                {PORTAL_TOPICS.map((topic) => {
                  const active = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      style={{ borderRadius: "var(--wki-radius-base)" }}
                      className={[
                        "wki-control-transition cursor-pointer border px-2.5 py-1 text-xs font-medium",
                        "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                        active
                          ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)] text-[var(--wki-progressive)]"
                          : "border-[var(--wki-border)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                      ].join(" ")}
                    >
                      {isZh ? topic.zh : topic.en}
                    </button>
                  );
                })}
              </div>
              <div className="wki-tabular mt-2 text-xs text-[var(--wki-ink-muted)] md:text-right">
                {(() => {
                  const t = PORTAL_TOPICS.find((item) => item.id === selectedTopic) ?? PORTAL_TOPICS[0];
                  return isZh
                    ? `当前学科索引：${t.zh} · 收录 ${t.count} 篇交叉引用词条`
                    : `Selected portal: ${t.en} · ${t.count} cross-referenced entries`;
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* Two-Column Encyclopedic Main Page Boxes */}
        <section className="grid gap-4 lg:grid-cols-12">
          {/* LEFT COLUMN: Today's Featured Article + Did You Know */}
          <div
            style={{
              backgroundColor: "var(--wki-bg-portal-a)",
              borderColor: "var(--wki-bg-portal-a-border)",
              borderRadius: "var(--wki-radius-base)",
            }}
            className="min-w-0 space-y-5 border p-4 sm:p-5 lg:col-span-7"
          >
            {/* Today's Featured Article */}
            <article className="space-y-3">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-a-head)",
                  borderColor: "var(--wki-bg-portal-a-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-1.5"
              >
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  <WkiIcon icon={BookOpen} size="sm" />
                  <span>{isZh ? "今日典范条目" : "From today's featured article"}</span>
                </h2>
                <span className="text-[11px] font-medium text-[var(--wki-ink-subtle)]">
                  {isZh ? "已同行核验" : "Peer reviewed"}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-12">
                <div className="min-w-0 space-y-2.5 text-[13.5px] leading-relaxed text-[var(--wki-ink)] sm:col-span-7">
                  <p>
                    {isZh ? (
                      <>
                        <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                          等角海图投影
                        </strong>
                        （Conformal Map Projection）是一类在局部范围内严格保持角度与微小形状不变的
                        <a href="#cartography" onClick={(e) => e.preventDefault()} className="wki-link">
                          数学地图投影
                        </a>
                        体系。自 1569 年以来，航海家依赖恒向线直线化特性进行远洋罗盘定航，而现代卫星大地测量则借助
                        <a href="#tissot" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                          底索变形椭圆
                        </a>
                        量化高纬区域的比例尺畸变
                        <WkiCitationChip
                          index={1}
                          active={showCiteNote}
                          onClick={() => setShowCiteNote((v) => !v)}
                        />
                        。
                      </>
                    ) : (
                      <>
                        A{" "}
                        <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                          conformal map projection
                        </strong>{" "}
                        preserves every local angle and infinitesimal shape across a curved planetary
                        surface through{" "}
                        <a href="#cartography" onClick={(e) => e.preventDefault()} className="wki-link">
                          analytic geometry
                        </a>
                        . First popularized for compass navigation in 1569, modern geodesy audits
                        high-latitude scale stretch using{" "}
                        <a href="#tissot" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                          Tissot&apos;s indicatrix
                        </a>{" "}
                        and composite equal-area atlases
                        <WkiCitationChip
                          index={1}
                          active={showCiteNote}
                          onClick={() => setShowCiteNote((v) => !v)}
                        />
                        .
                      </>
                    )}
                  </p>

                  {showCiteNote ? (
                    <WkiNoticeBanner
                      tone="notice"
                      onDismiss={() => setShowCiteNote(false)}
                      dismissLabel={isZh ? "收起脚注" : "Close note"}
                    >
                      <span className="text-xs">
                        {isZh
                          ? "[1] 约翰·P·斯奈德 (1987). 《地图投影实用手册》(Map Projections: A Working Manual), USGS 专业论文 1395 号。"
                          : "[1] Snyder, J. P. (1987). Map Projections: A Working Manual, USGS Professional Paper 1395."}
                      </span>
                    </WkiNoticeBanner>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs">
                    <a
                      href="#read-full"
                      onClick={(e) => e.preventDefault()}
                      className="wki-link inline-flex items-center gap-1 font-semibold"
                    >
                      <span>{isZh ? "阅读完整条目" : "Full article"}</span>
                      <WkiIcon icon={ArrowRight} size="xs" />
                    </a>
                    <span className="text-[var(--wki-border-heading)]">·</span>
                    <a href="#archive" onClick={(e) => e.preventDefault()} className="wki-link">
                      {isZh ? "典范条目存档" : "Archive"}
                    </a>
                    <span className="text-[var(--wki-border-heading)]">·</span>
                    <a href="#missing" onClick={(e) => e.preventDefault()} className="wki-link-red">
                      {isZh ? "提报新候选" : "Nominate draft"}
                    </a>
                  </div>
                </div>

                <figure className="min-w-0 space-y-1.5 sm:col-span-5">
                  <MeridianDiagramSvg />
                  <figcaption className="text-[11px] leading-snug text-[var(--wki-ink-subtle)]">
                    {isZh
                      ? "图：经纬网格上的等角局部圆形保持示意（公共领域矢量图）"
                      : "Schematic conformal graticule preserving circular indicatrices (Public Domain SVG)"}
                  </figcaption>
                </figure>
              </div>
            </article>

            {/* Did You Know... */}
            <section className="space-y-3 border-t border-[var(--wki-bg-portal-a-border)] pt-4">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-a-head)",
                  borderColor: "var(--wki-bg-portal-a-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center gap-2 border px-3 py-1.5"
              >
                <WkiIcon icon={Sparkles} size="sm" />
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  {isZh ? "你知道吗……" : "Did you know..."}
                </h2>
              </div>

              <ul className="list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                <li>
                  {isZh ? (
                    <>
                      ……1873 年建成的第一台
                      <a href="#tide" onClick={(e) => e.preventDefault()} className="wki-link font-semibold">
                        机械潮汐预测机
                      </a>
                      仅依靠黄铜滑轮与十组谐波齿轮，即可在四小时内绘制全年港口潮汐曲线？
                    </>
                  ) : (
                    <>
                      ... that the first{" "}
                      <a href="#tide" onClick={(e) => e.preventDefault()} className="wki-link font-semibold">
                        harmonic tide-predicting machine
                      </a>{" "}
                      (1873) plotted a full year of harbor tides in four hours using ten geared pulleys?
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      ……在官方夜间模式中，百科差异视图以琥珀黄与冰蓝色取代红绿配色，以照顾
                      <a href="#cvd" onClick={(e) => e.preventDefault()} className="wki-link">
                        色觉障碍巡查员
                      </a>
                      的对比辨识？
                    </>
                  ) : (
                    <>
                      ... that encyclopedic revision diffs pair amber deletions with ice-blue additions so{" "}
                      <a href="#cvd" onClick={(e) => e.preventDefault()} className="wki-link">
                        color-vision-deficient patrollers
                      </a>{" "}
                      can audit changes accurately?
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      ……中世纪手抄本页边注（Gloss）是现代超文本
                      <a href="#footnote" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                        悬浮脚注引用
                      </a>
                      最早的视觉结构雏形？
                    </>
                  ) : (
                    <>
                      ... that medieval marginalia and glosses provided the structural blueprint for modern{" "}
                      <a href="#footnote" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                        inline footnote popovers
                      </a>
                      ?
                    </>
                  )}
                </li>
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN: In the News + On This Day */}
          <div
            style={{
              backgroundColor: "var(--wki-bg-portal-b)",
              borderColor: "var(--wki-bg-portal-b-border)",
              borderRadius: "var(--wki-radius-base)",
            }}
            className="min-w-0 space-y-5 border p-4 sm:p-5 lg:col-span-5"
          >
            {/* In the News */}
            <section className="space-y-3">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-b-head)",
                  borderColor: "var(--wki-bg-portal-b-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center gap-2 border px-3 py-1.5"
              >
                <WkiIcon icon={Newspaper} size="sm" />
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  {isZh ? "新闻动态" : "In the news"}
                </h2>
              </div>

              <ul className="list-disc space-y-2.5 pl-5 text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                <li>
                  {isZh ? (
                    <>
                      国际数字档案馆联盟发布{" "}
                      <a href="#news1" onClick={(e) => e.preventDefault()} className="wki-link font-semibold">
                        2026 开放语料长期保存协议
                      </a>
                      ，将 140 种濒危语言词典纳入公共领域镜像。
                    </>
                  ) : (
                    <>
                      The International Digital Preservation Consortium adopts the{" "}
                      <a href="#news1" onClick={(e) => e.preventDefault()} className="wki-link font-semibold">
                        2026 Open Corpus Archival Protocol
                      </a>
                      , mirroring 140 endangered-language lexicons.
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      南极冰芯测年团队在{" "}
                      <a href="#news2" onClick={(e) => e.preventDefault()} className="wki-link">
                        多姆 C 冰川钻孔
                      </a>
                      完成 150 万年古大气二氧化碳连续记录校验。
                    </>
                  ) : (
                    <>
                      Glaciologists at{" "}
                      <a href="#news2" onClick={(e) => e.preventDefault()} className="wki-link">
                        Dome C Ice Core Station
                      </a>{" "}
                      validate a continuous 1.5-million-year paleoclimate record.
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      开放百科多语言社区达成{" "}
                      <a href="#news3" onClick={(e) => e.preventDefault()} className="wki-link">
                        第 10 亿次公开可追溯修订
                      </a>
                      ，所有历史差异均保持开放授权访问。
                    </>
                  ) : (
                    <>
                      Volunteer editors across OpenPedia editions pass{" "}
                      <a href="#news3" onClick={(e) => e.preventDefault()} className="wki-link">
                        one billion verifiable revisions
                      </a>{" "}
                      under open documentation licenses.
                    </>
                  )}
                </li>
              </ul>
            </section>

            {/* On This Day */}
            <section className="space-y-3 border-t border-[var(--wki-bg-portal-b-border)] pt-4">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-b-head)",
                  borderColor: "var(--wki-bg-portal-b-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-1.5"
              >
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  <WkiIcon icon={Calendar} size="sm" />
                  <span>{isZh ? "历史上的今天" : "On this day"}</span>
                </h2>
                <span className="wki-tabular text-[11px] font-medium text-[var(--wki-ink-subtle)]">
                  {isZh ? "11 月 23 日" : "November 23"}
                </span>
              </div>

              <ul className="space-y-2 text-[13px] leading-relaxed text-[var(--wki-ink)]">
                <li className="flex items-baseline gap-2">
                  <span
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="wki-tabular shrink-0 font-semibold text-[var(--wki-ink-subtle)]"
                  >
                    1644
                  </span>
                  <span>
                    {isZh ? (
                      <>
                        约翰·弥尔顿发表{" "}
                        <a href="#otd1" onClick={(e) => e.preventDefault()} className="wki-link">
                          《论出版自由》
                        </a>
                        ，成为公共知识开放传播史上的里程碑文献。
                      </>
                    ) : (
                      <>
                        John Milton publishes{" "}
                        <a href="#otd1" onClick={(e) => e.preventDefault()} className="wki-link">
                          Areopagitica
                        </a>
                        , arguing for open public inquiry and unencumbered printing.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="wki-tabular shrink-0 font-semibold text-[var(--wki-ink-subtle)]"
                  >
                    1889
                  </span>
                  <span>
                    {isZh ? (
                      <>
                        天文学家完成首套全天照相星表（
                        <a href="#otd2" onClick={(e) => e.preventDefault()} className="wki-link">
                          Carte du Ciel
                        </a>
                        ）协同观测分区协议。
                      </>
                    ) : (
                      <>
                        International observatories ratify coordinate zones for the{" "}
                        <a href="#otd2" onClick={(e) => e.preventDefault()} className="wki-link">
                          Carte du Ciel
                        </a>{" "}
                        photographic star atlas.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </section>

        {/* Multilingual Edition Strip */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2">
            <h2
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="inline-flex items-center gap-2 text-lg font-normal text-[var(--wki-ink-emphasized)]"
            >
              <WkiIcon icon={Globe} size="sm" />
              <span>{isZh ? "开放百科多语言版本" : "OpenPedia Commons Languages"}</span>
            </h2>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--wki-ink-subtle)]">
              <WkiIcon icon={Compass} size="xs" />
              <span>{isZh ? "全球 310+ 语言社区协作" : "310+ active language editions"}</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {EDITIONS.map((ed) => {
              const active = selectedEdition === ed.code;
              return (
                <button
                  key={ed.code}
                  type="button"
                  onClick={() => setSelectedEdition(ed.code)}
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className={[
                    "wki-control-transition cursor-pointer border px-2.5 py-2 text-left",
                    "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                    active
                      ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)]"
                      : "border-[var(--wki-border)] bg-[var(--wki-bg)] hover:bg-[var(--wki-bg-hover)]",
                  ].join(" ")}
                >
                  <div className="text-[13px] font-semibold text-[var(--wki-progressive)]">
                    {ed.native}
                  </div>
                  <div className="wki-tabular text-[11px] text-[var(--wki-ink-subtle)]">
                    {ed.articles}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
