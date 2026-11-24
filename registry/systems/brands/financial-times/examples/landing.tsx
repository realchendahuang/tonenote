import { ArrowRight, Bookmark, Check, Clock, RefreshCw, TrendingUp } from "lucide-react";
import * as React from "react";
import {
  FTO_MARKET_QUOTES,
  FtoButton,
  FtoCard,
  FtoIcon,
  FtoKicker,
  FtoMastheadBar,
  FtoTickerChip,
  type FtoLocale,
  type FtoMarketQuote,
} from "../primitives";

type SectionKey = "all" | "markets" | "world" | "opinion" | "companies";

interface FrontStory {
  id: string;
  section: Exclude<SectionKey, "all">;
  kicker: { zh: string; en: string };
  headline: { zh: string; en: string };
  standfirst: { zh: string; en: string };
  byline: { zh: string; en: string };
  readTime: { zh: string; en: string };
  updated: string;
  isLead?: boolean;
}

const STORIES: FrontStory[] = [
  {
    id: "lead-gilts",
    section: "markets",
    isLead: true,
    kicker: { zh: "全球债市 · 头版头条", en: "SOVEREIGN DEBT · LEAD" },
    headline: {
      zh: "全球主权债收益率曲线重启陡峭化，欧美央行释放审慎降息信号",
      en: "Global sovereign curves steepen as central banks signal measured rate path",
    },
    standfirst: {
      zh: "长端国债发行规模攀升叠加养老金配置再平衡，十年期美债与英债收益率在伦敦早盘双双测试季度区间上限，机构策略师重新评估久期敞口。",
      en: "Heavier long-dated issuance and pension rebalancing lift 10-year Treasuries and Gilts in early London trade as asset managers reassess duration risk.",
    },
    byline: {
      zh: "林澈、Eleanor Vance · 伦敦与纽约",
      en: "Che Lin & Eleanor Vance · London / New York",
    },
    readTime: { zh: "6 分钟阅读", en: "6 min read" },
    updated: "06:40 GMT",
  },
  {
    id: "sec-euro-industry",
    section: "world",
    kicker: { zh: "欧洲宏观", en: "EUROPEAN ECONOMY" },
    headline: {
      zh: "德国电网与工业转型基金落地，法兰克福资本支出预期回暖",
      en: "German grid modernisation fund lifts Frankfurt industrial capex outlook",
    },
    standfirst: {
      zh: "新一批跨区域输电与储能招标向私人基础设施基金开放，制造业 PMI 新订单分项连续三个月改善。",
      en: "New cross-regional transmission tenders open to private infrastructure funds as manufacturing order books strengthen for a third month.",
    },
    byline: { zh: "Marcus Weber · 法兰克福", en: "Marcus Weber · Frankfurt" },
    readTime: { zh: "4 分钟阅读", en: "4 min read" },
    updated: "06:12 GMT",
  },
  {
    id: "sec-shipping",
    section: "companies",
    kicker: { zh: "能源与航运", en: "ENERGY & SHIPPING" },
    headline: {
      zh: "液化天然气船队运费回落，欧洲冬季储气库覆盖率升至 94%",
      en: "LNG carrier charter rates ease as European winter storage climbs to 94%",
    },
    standfirst: {
      zh: "亚洲现货采购节奏放缓叠加新船集中交付，令大西洋航线即期日租金较秋季高点回落近两成。",
      en: "Softer Asian spot buying and fresh vessel deliveries trim Atlantic spot charter rates nearly a fifth from autumn peaks.",
    },
    byline: { zh: "周明远 · 新加坡", en: "Mingyuan Zhou · Singapore" },
    readTime: { zh: "5 分钟阅读", en: "5 min read" },
    updated: "05:55 GMT",
  },
  {
    id: "sec-private-credit",
    section: "markets",
    kicker: { zh: "信贷市场", en: "PRIVATE CREDIT" },
    headline: {
      zh: "私募信贷二级份额交易额创新高，保险资金寻求流动性折价机会",
      en: "Secondary private credit trading hits record as insurers bid for liquidity discounts",
    },
    standfirst: {
      zh: "银行银团贷款回归竞争格局，迫使直接放贷机构在条款保护与利差定价之间寻找新平衡。",
      en: "Resurgent syndicated bank loans push direct lenders to balance covenant protection against tighter credit spreads.",
    },
    byline: { zh: "Clara Lindholm · 伦敦", en: "Clara Lindholm · London" },
    readTime: { zh: "5 分钟阅读", en: "5 min read" },
    updated: "05:18 GMT",
  },
];

const OPINION_COLUMNS = [
  {
    id: "op-1",
    author: { zh: "社论委员会", en: "THE EDITORIAL BOARD" },
    title: {
      zh: "财政纪律与长期基建投资并非零和博弈",
      en: "Fiscal credibility and public infrastructure are not mutually exclusive",
    },
    summary: {
      zh: "国债市场奖励的是透明的中期赤字路径，而非短视地削减电网与科研资本开支。",
      en: "Bond vigilantes reward transparent medium-term frameworks, not abrupt cuts to productive capital spending.",
    },
  },
  {
    id: "op-2",
    author: { zh: "夏岚 · 首席市场评论员", en: "LAN XIA · MARKETS COMMENTATOR" },
    title: {
      zh: "为什么“低波动幻觉”正在重返外汇套息交易",
      en: "Why the illusion of low volatility is creeping back into FX carry trades",
    },
    summary: {
      zh: "日元与瑞郎融资利差仍具诱惑力，但期权偏度指标已提前发出尾部风险警示。",
      en: "Funding spreads in yen and franc remain tempting, yet option skew already prices sharper tail reversals.",
    },
  },
  {
    id: "op-3",
    author: { zh: "Arthur Pendelton · 产业专栏", en: "ARTHUR PENDELTON · LEX NOTE" },
    title: {
      zh: "算力数据中心电力合约：公用事业股的新定价锚",
      en: "Power-purchase contracts are rewriting the valuation anchor for European utilities",
    },
    summary: {
      zh: "十年期固定电价协议将传统防御板块推向成长估值，但并网排队周期仍是最大变量。",
      en: "Long-term baseload agreements re-rate defensive grid operators, though interconnection queues remain the bottleneck.",
    },
  },
];

const MOST_READ = [
  {
    rank: "01",
    title: {
      zh: "央行资产负债表正常化的下一阶段：流动性缓冲底线在哪？",
      en: "The next phase of central bank balance sheets: where is the reserve floor?",
    },
  },
  {
    rank: "02",
    title: {
      zh: "欧洲半导体设备供应链为何押注模块化封装产线",
      en: "Why European lithography suppliers are betting on modular packaging hubs",
    },
  },
  {
    rank: "03",
    title: {
      zh: "主权财富基金如何重构 2027 年新兴市场本币债配置",
      en: "How sovereign wealth funds are rebuilding local-currency emerging bond books",
    },
  },
  {
    rank: "04",
    title: {
      zh: "伦敦金融城商业地产租金分化：甲级绿色写字楼溢价扩大",
      en: "City of London office divide widens as net-zero Grade A rents hit highs",
    },
  },
];

export default function FinancialTimesLandingExample({ locale = "zh" }: { locale?: FtoLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<SectionKey>("all");
  const [session, setSession] = React.useState<"london" | "ny" | "tokyo">("london");
  const [tickPulse, setTickPulse] = React.useState(0);
  const [savedIds, setSavedIds] = React.useState<string[]>(["lead-gilts"]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const sessionQuotes: FtoMarketQuote[] = React.useMemo(() => {
    if (session === "ny") {
      return [
        { ...FTO_MARKET_QUOTES[0], value: "4.31%", delta: "+5.8 bps", direction: "up" },
        { ...FTO_MARKET_QUOTES[3], value: "1.0819", delta: "-0.18%", direction: "down" },
        { ...FTO_MARKET_QUOTES[4], value: "1.2740", delta: "+0.16%", direction: "up" },
        { ...FTO_MARKET_QUOTES[5], value: "$82.10", delta: "+1.12%", direction: "up" },
      ];
    }
    if (session === "tokyo") {
      return [
        {
          symbol: "JP 10Y",
          label: { zh: "日债10年", en: "JGB 10Y" },
          value: "1.06%",
          delta: "+2.4 bps",
          direction: "up",
        },
        {
          symbol: "USD/JPY",
          label: { zh: "美元/日元", en: "USD / JPY" },
          value: "152.84",
          delta: "-0.34%",
          direction: "down",
        },
        { ...FTO_MARKET_QUOTES[0], value: "4.26%", delta: "+2.0 bps", direction: "up" },
        { ...FTO_MARKET_QUOTES[5], value: "$81.25", delta: "+0.38%", direction: "up" },
      ];
    }
    return FTO_MARKET_QUOTES.slice(0, 4);
  }, [session]);

  const sections: { id: SectionKey; label: { zh: string; en: string } }[] = [
    { id: "all", label: { zh: "全部头版", en: "Frontpage" } },
    { id: "markets", label: { zh: "全球市场", en: "Markets" } },
    { id: "world", label: { zh: "世界经济", en: "World" } },
    { id: "companies", label: { zh: "公司与能源", en: "Companies" } },
    { id: "opinion", label: { zh: "深度评论", en: "Opinion" } },
  ];

  const leadStory = STORIES[0];
  const secondaryStories = STORIES.slice(1).filter(
    (s) => section === "all" || section === "opinion" || s.section === section
  );

  return (
    <div
      style={{
        backgroundColor: "var(--fto-bg)",
        color: "var(--fto-ink)",
        fontFamily: "var(--fto-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <FtoMastheadBar
        locale={locale}
        editionLabel={
          session === "london"
            ? isZh
              ? "伦敦 · 欧洲早盘版"
              : "LONDON · EUROPEAN EDITION"
            : session === "ny"
              ? isZh
                ? "纽约 · 美洲盘中版"
                : "NEW YORK · US EDITION"
              : isZh
                ? "东京 · 亚太开盘版"
                : "TOKYO · ASIA EDITION"
        }
        rightSlot={
          <div className="flex items-center gap-1.5">
            {(["london", "ny", "tokyo"] as const).map((sKey) => {
              const active = session === sKey;
              return (
                <button
                  key={sKey}
                  type="button"
                  onClick={() => {
                    setSession(sKey);
                    setTickPulse((n) => n + 1);
                  }}
                  style={{
                    backgroundColor: active ? "var(--fto-teal)" : "transparent",
                    color: active ? "var(--fto-ink-on-teal)" : "var(--fto-ink-on-slate-muted)",
                    borderColor: active ? "var(--fto-teal)" : "rgba(255,241,229,0.25)",
                  }}
                  className="cursor-pointer border px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--fto-teal)]"
                >
                  {sKey === "london" ? "LDN" : sKey === "ny" ? "NYC" : "TYO"}
                </button>
              );
            })}
          </div>
        }
      />

      {/* Section Navigation Bar */}
      <nav
        aria-label={isZh ? "版面导航" : "Broadsheet sections"}
        style={{
          backgroundColor: "var(--fto-bg-paper)",
          borderColor: "var(--fto-border-strong)",
        }}
        className="border-b px-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1">
            {sections.map((tab) => {
              const active = section === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSection(tab.id)}
                  style={{
                    color: active ? "var(--fto-ink-strong)" : "var(--fto-ink-secondary)",
                    borderBottomColor: active ? "var(--fto-teal)" : "transparent",
                  }}
                  className="fto-press-motion cursor-pointer border-b-2 px-3 py-2.5 text-xs font-bold tracking-[0.05em] uppercase hover:text-[var(--fto-ink-strong)] focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                >
                  {isZh ? tab.label.zh : tab.label.en}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 py-1.5">
            <FtoButton variant="outline" size="sm" onClick={() => setTickPulse((n) => n + 1)}>
              <FtoIcon icon={RefreshCw} size="xs" />
              <span>{isZh ? "刷新债汇" : "Refresh Tape"}</span>
            </FtoButton>
            <FtoButton variant="teal" size="sm">
              <span>{isZh ? "立即订阅" : "Subscribe"}</span>
            </FtoButton>
          </div>
        </div>
      </nav>

      {/* Live Bond & FX Ticker Ribbon */}
      <section
        aria-label={isZh ? "实时债券与外汇行情" : "Live Bond and FX Tape"}
        style={{
          backgroundColor: "var(--fto-bg-tint)",
          borderColor: "var(--fto-border-strong)",
        }}
        className="border-b"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-4">
          {sessionQuotes.map((q) => (
            <FtoTickerChip key={q.symbol} quote={q} locale={locale} flashKey={tickPulse} />
          ))}
        </div>
      </section>

      {/* Main Multi-Column Broadsheet Grid */}
      <main className="mx-auto max-w-6xl px-4 pt-7 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left + Center: Lead Story & Secondary Dispatches (8 cols) */}
          <div
            style={{ borderColor: "var(--fto-border-strong)" }}
            className="min-w-0 space-y-6 lg:col-span-8 lg:border-r lg:pr-6"
          >
            {/* Frontpage Lead Story */}
            <article className="grid gap-5 md:grid-cols-12">
              <div className="min-w-0 space-y-3 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <FtoKicker tone="claret" live>
                    {isZh ? leadStory.kicker.zh : leadStory.kicker.en}
                  </FtoKicker>
                  <span
                    style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-[11px]"
                  >
                    {leadStory.updated}
                  </span>
                </div>

                <h1
                  style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                  className="text-2xl leading-[1.12] font-bold tracking-[-0.02em] sm:text-[34px]"
                >
                  {isZh ? leadStory.headline.zh : leadStory.headline.en}
                </h1>

                <p
                  style={{
                    fontFamily: "var(--fto-font-body-serif)",
                    color: "var(--fto-ink-secondary)",
                  }}
                  className="text-[15px] leading-relaxed"
                >
                  {isZh ? leadStory.standfirst.zh : leadStory.standfirst.en}
                </p>

                <div
                  style={{ color: "var(--fto-ink-muted)" }}
                  className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs"
                >
                  <span className="font-medium">
                    {isZh ? leadStory.byline.zh : leadStory.byline.en}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1">
                      <FtoIcon icon={Clock} size="xs" />
                      {isZh ? leadStory.readTime.zh : leadStory.readTime.en}
                    </span>
                    <FtoButton
                      variant={savedIds.includes(leadStory.id) ? "teal" : "outline"}
                      size="sm"
                      onClick={() => toggleSave(leadStory.id)}
                    >
                      <FtoIcon
                        icon={savedIds.includes(leadStory.id) ? Check : Bookmark}
                        size="xs"
                      />
                      <span>
                        {savedIds.includes(leadStory.id)
                          ? isZh
                            ? "已收藏"
                            : "Saved"
                          : isZh
                            ? "收藏"
                            : "Save"}
                      </span>
                    </FtoButton>
                  </div>
                </div>
              </div>

              {/* Broadsheet Sovereign Curve SVG Plate */}
              <div className="min-w-0 md:col-span-5">
                <FtoCard surface="white" topRule="teal" className="p-3.5">
                  <div className="flex items-center justify-between gap-2 pb-2">
                    <span
                      style={{ color: "var(--fto-ink-strong)" }}
                      className="text-[11px] font-bold tracking-[0.06em] uppercase"
                    >
                      {isZh ? "10年期主权债收益率 (%)" : "10Y Sovereign Yields (%)"}
                    </span>
                    <span
                      style={{ color: "var(--fto-teal)", fontFamily: "var(--fto-font-mono)" }}
                      className="fto-tabular text-[10px] font-semibold"
                    >
                      Q4 2026
                    </span>
                  </div>

                  <svg
                    viewBox="0 0 240 132"
                    className="h-auto w-full"
                    role="img"
                    aria-label={isZh ? "欧美10年期主权债收益率趋势图" : "US UK DE 10Y yield chart"}
                  >
                    {[24, 52, 80, 108].map((y) => (
                      <line
                        key={y}
                        x1="28"
                        y1={y}
                        x2="232"
                        y2={y}
                        stroke="var(--fto-border-strong)"
                        strokeWidth="0.75"
                        strokeDasharray="2 2"
                      />
                    ))}
                    <text
                      x="2"
                      y="27"
                      fill="var(--fto-ink-muted)"
                      fontSize="8.5"
                      fontFamily="var(--fto-font-mono)"
                    >
                      4.5%
                    </text>
                    <text
                      x="2"
                      y="55"
                      fill="var(--fto-ink-muted)"
                      fontSize="8.5"
                      fontFamily="var(--fto-font-mono)"
                    >
                      3.8%
                    </text>
                    <text
                      x="2"
                      y="83"
                      fill="var(--fto-ink-muted)"
                      fontSize="8.5"
                      fontFamily="var(--fto-font-mono)"
                    >
                      3.0%
                    </text>
                    <text
                      x="2"
                      y="111"
                      fill="var(--fto-ink-muted)"
                      fontSize="8.5"
                      fontFamily="var(--fto-font-mono)"
                    >
                      2.2%
                    </text>
                    {/* US 10Y Claret line */}
                    <polyline
                      fill="none"
                      stroke="var(--fto-claret)"
                      strokeWidth="2.2"
                      points="32,48 72,44 112,50 152,38 192,35 228,31"
                    />
                    {/* UK 10Y Teal line */}
                    <polyline
                      fill="none"
                      stroke="var(--fto-teal)"
                      strokeWidth="2"
                      points="32,54 72,56 112,48 152,44 192,40 228,38"
                    />
                    {/* DE 10Y Oxford line */}
                    <polyline
                      fill="none"
                      stroke="var(--fto-oxford)"
                      strokeWidth="1.8"
                      strokeDasharray="4 2"
                      points="32,102 72,98 112,95 152,96 192,92 228,90"
                    />
                    <circle cx="228" cy="31" r="3" fill="var(--fto-claret)" />
                    <circle cx="228" cy="38" r="3" fill="var(--fto-teal)" />
                    <circle cx="228" cy="90" r="3" fill="var(--fto-oxford)" />
                  </svg>

                  <div
                    style={{
                      borderColor: "var(--fto-border)",
                      fontFamily: "var(--fto-font-mono)",
                    }}
                    className="fto-tabular mt-2 flex flex-wrap items-center justify-between gap-2 border-t pt-2 text-[10px]"
                  >
                    <span style={{ color: "var(--fto-claret)" }} className="font-semibold">
                      ● US 4.28%
                    </span>
                    <span style={{ color: "var(--fto-teal)" }} className="font-semibold">
                      ● UK 4.16%
                    </span>
                    <span style={{ color: "var(--fto-oxford)" }} className="font-semibold">
                      ● DE 2.44%
                    </span>
                  </div>
                </FtoCard>
              </div>
            </article>

            {/* Hairline Secondary Dispatches */}
            <div
              style={{ borderColor: "var(--fto-border-strong)" }}
              className="grid gap-5 border-t pt-6 sm:grid-cols-2 lg:grid-cols-3"
            >
              {secondaryStories.map((story) => {
                const saved = savedIds.includes(story.id);
                return (
                  <article
                    key={story.id}
                    style={{ borderColor: "var(--fto-border)" }}
                    className="flex min-w-0 flex-col justify-between space-y-3 border-b pb-4 sm:border-b-0 sm:pb-0"
                  >
                    <div className="space-y-2">
                      <FtoKicker tone="teal">{isZh ? story.kicker.zh : story.kicker.en}</FtoKicker>
                      <h2
                        style={{
                          fontFamily: "var(--fto-font-serif)",
                          color: "var(--fto-ink-strong)",
                        }}
                        className="text-lg leading-snug font-bold"
                      >
                        {isZh ? story.headline.zh : story.headline.en}
                      </h2>
                      <p
                        style={{
                          fontFamily: "var(--fto-font-body-serif)",
                          color: "var(--fto-ink-secondary)",
                        }}
                        className="text-[13.5px] leading-relaxed"
                      >
                        {isZh ? story.standfirst.zh : story.standfirst.en}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 pt-2">
                      <span
                        style={{
                          color: "var(--fto-ink-muted)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular truncate text-[11px]"
                      >
                        {story.updated}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(story.id)}
                        style={{ color: saved ? "var(--fto-teal)" : "var(--fto-ink-muted)" }}
                        className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold hover:underline focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                      >
                        <FtoIcon icon={saved ? Check : Bookmark} size="xs" />
                        <span>{saved ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Rail: Claret Opinion & Lex Analysis (4 cols) */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <FtoCard surface="tint" topRule="claret" className="p-5">
              <div className="flex items-center justify-between gap-2 pb-3">
                <FtoKicker tone="claret" solid>
                  {isZh ? "深度评论 · OPINION" : "OPINION & ANALYSIS"}
                </FtoKicker>
                <FtoIcon icon={TrendingUp} size="sm" className="text-[var(--fto-claret)]" />
              </div>

              <div
                style={{ borderColor: "var(--fto-border-strong)" }}
                className="divide-y divide-[var(--fto-border-strong)]"
              >
                {OPINION_COLUMNS.map((col) => (
                  <article key={col.id} className="space-y-1.5 py-3.5 first:pt-1 last:pb-0">
                    <div
                      style={{ color: "var(--fto-claret)" }}
                      className="text-[11px] font-bold tracking-[0.06em] uppercase"
                    >
                      {isZh ? col.author.zh : col.author.en}
                    </div>
                    <h3
                      style={{
                        fontFamily: "var(--fto-font-serif)",
                        color: "var(--fto-ink-strong)",
                      }}
                      className="text-base leading-snug font-bold italic"
                    >
                      {isZh ? col.title.zh : col.title.en}
                    </h3>
                    <p
                      style={{
                        fontFamily: "var(--fto-font-body-serif)",
                        color: "var(--fto-ink-secondary)",
                      }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh ? col.summary.zh : col.summary.en}
                    </p>
                  </article>
                ))}
              </div>
            </FtoCard>

            {/* Dark Slate Institutional Briefing Callout */}
            <FtoCard surface="slate" className="space-y-3 p-5">
              <FtoKicker tone="claret" solid>
                {isZh ? "每日早报 · FIRST LEDGER" : "FIRST LEDGER BRIEFING"}
              </FtoKicker>
              <h3
                style={{
                  fontFamily: "var(--fto-font-serif)",
                  color: "var(--fto-ink-on-slate)",
                }}
                className="text-lg leading-snug font-bold"
              >
                {isZh
                  ? "每个交易日 06:00，用五分钟读懂全球主权债、汇率与央行动态。"
                  : "Every trading day at 06:00 GMT: global sovereign debt, FX, and policy in five minutes."}
              </h3>
              <FtoButton variant="teal" size="sm" className="w-full justify-between">
                <span>{isZh ? "免费试读今日早报" : "Read Today's Morning Brief"}</span>
                <FtoIcon icon={ArrowRight} size="xs" />
              </FtoButton>
            </FtoCard>
          </aside>
        </div>

        {/* Bottom Most-Read 4-Column Numbered Strip */}
        <section style={{ borderColor: "var(--fto-border-ink)" }} className="mt-8 border-t-2 pt-5">
          <div className="mb-4 flex items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
              className="text-lg font-bold"
            >
              {isZh ? "金融城最多阅读" : "Most Read Across Markets"}
            </h2>
            <span
              style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
              className="text-[11px] uppercase"
            >
              {isZh ? `已收藏 ${savedIds.length} 篇` : `${savedIds.length} SAVED`}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {MOST_READ.map((item) => (
              <div
                key={item.rank}
                style={{
                  backgroundColor: "var(--fto-bg-card)",
                  borderColor: "var(--fto-border-strong)",
                }}
                className="flex min-w-0 items-start gap-3 border p-3.5"
              >
                <span
                  style={{
                    fontFamily: "var(--fto-font-serif)",
                    color: "var(--fto-claret)",
                  }}
                  className="fto-tabular text-2xl leading-none font-bold"
                >
                  {item.rank}
                </span>
                <p
                  style={{
                    fontFamily: "var(--fto-font-serif)",
                    color: "var(--fto-ink-strong)",
                  }}
                  className="text-sm leading-snug font-semibold"
                >
                  {isZh ? item.title.zh : item.title.en}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Authentic Broadsheet Multi-Column Footer */}
      <footer
        style={{
          backgroundColor: "var(--fto-bg-slate)",
          color: "var(--fto-ink-on-slate)",
          borderColor: "var(--fto-border-strong)",
        }}
        className="mt-10 border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-6 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div style={{ fontFamily: "var(--fto-font-serif)" }} className="text-base font-bold">
              {isZh ? "子午财经报" : "The Meridian Ledger"}
            </div>
            <p style={{ color: "var(--fto-ink-on-slate-muted)" }} className="leading-relaxed">
              {isZh
                ? "全球主权债、宏观政策与产业资本每日伦敦/纽约/东京三地联印。"
                : "Global sovereign markets, policy, and capital dispatches printed across London, New York, and Tokyo."}
            </p>
          </div>
          {[
            {
              heading: isZh ? "新闻版面" : "Sections",
              links: isZh
                ? ["全球市场", "世界经济", "公司与能源", "深度评论"]
                : ["Markets", "World", "Companies", "Opinion & Lex"],
            },
            {
              heading: isZh ? "数据与研究" : "Data & Desks",
              links: isZh
                ? ["主权债曲线", "外汇行情带", "每日早报", "机构研报库"]
                : ["Sovereign Curves", "FX Tape", "First Ledger", "Markets Desk"],
            },
            {
              heading: isZh ? "订阅与服务" : "Subscriptions",
              links: isZh
                ? ["标准数字大报", "机构研究席位", "印刷晚报归档", "联系编辑部"]
                : ["Standard Digital", "Institutional Desk", "Print Replica", "Newsroom Support"],
            },
          ].map((col) => (
            <div key={col.heading} className="space-y-2">
              <div className="text-[11px] font-bold tracking-[0.08em] uppercase">{col.heading}</div>
              <ul style={{ color: "var(--fto-ink-on-slate-muted)" }} className="space-y-1.5">
                {col.links.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>
    </div>
  );
}
