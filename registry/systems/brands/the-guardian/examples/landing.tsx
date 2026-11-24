import { ArrowRight, Bookmark, Check, Clock, Globe, Heart, Radio, Sparkles } from "lucide-react";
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

interface FrontpageStory {
  id: string;
  pillar: GdnPillarId;
  kicker: { zh: string; en: string };
  headline: { zh: string; en: string };
  standfirst: { zh: string; en: string };
  byline: string;
  timeAgo: { zh: string; en: string };
  readMin: number;
  bullets?: { zh: string[]; en: string[] };
  live?: boolean;
}

const LEAD_STORIES: Record<GdnPillarId, FrontpageStory> = {
  news: {
    id: "lead-news",
    pillar: "news",
    kicker: { zh: "能源与公共政策 · 突发追踪", en: "Energy & Public Policy · Live" },
    headline: {
      zh: "北海九国签署跨境绿色电网条约，部长承诺明年冬季家庭电费下调",
      en: "Nine North Sea states sign cross-border clean grid treaty as ministers pledge lower winter bills",
    },
    standfirst: {
      zh: "根据最新公开的联合备忘录，18 吉瓦海上风电互联走廊将于明秋并网运行，独立监管机构同步发布家庭电价上限审计报告。",
      en: "Under the newly published accord, an 18GW offshore interconnector corridor goes live next autumn alongside an independent household price-cap audit.",
    },
    byline: "Eleanor Vance & Lin Wei-Chen",
    timeAgo: { zh: "6 分钟前更新", en: "Updated 6m ago" },
    readMin: 6,
    live: true,
    bullets: {
      zh: [
        "港口城市获得 24 亿英镑海上风电装配基础设施专款",
        "实时电传：议会能源委员会听证会问答摘要",
      ],
      en: [
        "Coastal port authorities awarded £2.4bn offshore assembly funding",
        "Live blog: Energy committee hearing key exchanges",
      ],
    },
  },
  opinion: {
    id: "lead-opinion",
    pillar: "opinion",
    kicker: { zh: "社论与专栏 · 公共空间", en: "Editorial Column · Civic Commons" },
    headline: {
      zh: "当算法决定人们看见什么，一座面向公众开放的图书馆为何比以往更珍贵",
      en: "When algorithms ration attention, a free public library is more radical than ever",
    },
    standfirst: {
      zh: "市政预算削减往往先从阅览室开始，但过去十年的地方审计证明，每投入一英镑社区图书服务就能带来四倍以上的社会韧性回报。",
      en: "Municipal cuts often strike reading rooms first, yet a decade of civic audits shows every pound invested in open libraries returns fourfold in local resilience.",
    },
    byline: "Marcus Osei",
    timeAgo: { zh: "22 分钟前", en: "22m ago" },
    readMin: 5,
    bullets: {
      zh: [
        "读者来信：我们需要更多延长至晚九点的社区自习馆",
        "专题分析：欧洲十二座城市的公共文化预算对比",
      ],
      en: [
        "Letters: Why evening library hours matter for shift workers",
        "Analysis: How twelve European cities protected civic space",
      ],
    },
  },
  sport: {
    id: "lead-sport",
    pillar: "sport",
    kicker: { zh: "足球 · 欧陆杯赛战报", en: "Football · Continental Cup Report" },
    headline: {
      zh: "暴雨加时逆转之夜：十九岁中卫领衔青训防线顶住最后十二分钟狂攻",
      en: "Rain-soaked extra-time turnaround: 19-year-old defender anchors academy back four in dramatic finale",
    },
    standfirst: {
      zh: "在三名主力伤缺的困境下，主教练大胆启用梯队小将，下半场高压逼抢彻底扭转中场局势。",
      en: "Missing three senior starters, the manager turned to academy graduates whose second-half press flipped midfield control on its head.",
    },
    byline: "Tomás Herrera",
    timeAgo: { zh: "14 分钟前", en: "14m ago" },
    readMin: 4,
    live: true,
    bullets: {
      zh: ["战术复盘：三中卫切换如何封死边路传中通道", "赛后声音：队长谈青训梯队的十年积累"],
      en: [
        "Tactical breakdown: How the back-three switch sealed the flanks",
        "Post-match reaction: Captain praises decade of youth development",
      ],
    },
  },
  culture: {
    id: "lead-culture",
    pillar: "culture",
    kicker: { zh: "建筑与音乐 · 五星艺评", en: "Architecture & Music · Review" },
    headline: {
      zh: "百年干船坞变身声学音乐厅：裸露铆钉钢梁之间回响当代室内乐",
      en: "From century-old dry dock to acoustic concert hall: chamber music inside riveted steel",
    },
    standfirst: {
      zh: "建筑团队拒绝抹去造船厂的锈迹与混凝土肌理，而是以可调云杉声学挡板构筑出令人屏息的混响空间。",
      en: "Rather than erasing industrial patina, architects suspended adjustable spruce acoustic baffles beneath original crane gantries.",
    },
    byline: "Hannah Lindqvist",
    timeAgo: { zh: "41 分钟前", en: "41m ago" },
    readMin: 7,
    bullets: {
      zh: ["摄影图集：旧船坞改造前后的八处空间细节", "专访总设计师：如何为工业遗迹保留声音记忆"],
      en: [
        "In pictures: Eight structural details inside the restored dock",
        "Interview: Designing acoustics without silencing industrial memory",
      ],
    },
  },
  lifestyle: {
    id: "lead-lifestyle",
    pillar: "lifestyle",
    kicker: { zh: "饮食与城市 · 周末餐桌", en: "Food & City · Weekend Table" },
    headline: {
      zh: "冬末早市的慢炖艺术：四道用根茎蔬果与陈醋唤醒味蕾的温暖炖锅",
      en: "Slow comfort from the late-winter market: four root-vegetable stews lifted with aged vinegar",
    },
    standfirst: {
      zh: "无需昂贵进口食材，防风草、焦糖洋葱与一勺雪莉醋就能在阴雨周末熬出浓郁层次。",
      en: "No rare pantry staples required—parsnips, deeply caramelised shallots, and a spoon of sherry vinegar build rich depth in an hour.",
    },
    byline: "Priya Nair",
    timeAgo: { zh: "1 小时前", en: "1h ago" },
    readMin: 5,
    bullets: {
      zh: ["厨房笔记：铸铁锅收汁的三个火候细节", "城市漫步：六处值得周末早起逛逛的农夫市集"],
      en: [
        "Kitchen notes: Three heat cues for glossy stew reductions",
        "City walk: Six neighborhood farmers markets worth an early train",
      ],
    },
  },
};

const SECONDARY_STORIES: FrontpageStory[] = [
  {
    id: "sec-news",
    pillar: "news",
    kicker: { zh: "城市交通", en: "Transit" },
    headline: {
      zh: "夜间跨城铁路恢复直达班次，票价透明化法案下周提交审议",
      en: "Overnight intercity sleeper services expand as fare transparency bill reaches floor",
    },
    standfirst: {
      zh: "新规要求所有跨区域联程车票在首页直接展示最低公开票价。",
      en: "Operators will be required to display lowest walk-up fares on initial search screens.",
    },
    byline: "Lin Wei-Chen",
    timeAgo: { zh: "35 分钟前", en: "35m ago" },
    readMin: 4,
  },
  {
    id: "sec-opinion",
    pillar: "opinion",
    kicker: { zh: "评论 · 气候经济", en: "Opinion · Climate" },
    headline: {
      zh: "别再把绿色转型描绘成苦行，它正重塑欧洲中小城镇的制造业岗位",
      en: "Stop framing green transition as austerity—it is reviving skilled town manufacturing",
    },
    standfirst: {
      zh: "热泵与电网储能供应链带来的稳定技工岗位正在填补工业空心化。",
      en: "Heat-pump and grid-storage workshops are rebuilding long-term apprenticeships.",
    },
    byline: "Dr. Miriam Al-Mansoor",
    timeAgo: { zh: "1 小时前", en: "1h ago" },
    readMin: 5,
  },
  {
    id: "sec-sport",
    pillar: "sport",
    kicker: { zh: "田径 · 赛季前瞻", en: "Athletics · Preview" },
    headline: {
      zh: "马拉松配速技术革新之后，赛道纪录究竟由体能还是战术主导",
      en: "Beyond pacing technology: why tactical discipline still decides major city marathons",
    },
    standfirst: {
      zh: "对比近五届大满贯分段配速曲线，35 公里后的补给策略仍是胜负手。",
      en: "Split data across five majors points to fueling execution after kilometre 35.",
    },
    byline: "Tomás Herrera",
    timeAgo: { zh: "2 小时前", en: "2h ago" },
    readMin: 4,
  },
  {
    id: "sec-culture",
    pillar: "culture",
    kicker: { zh: "书评 · 历史", en: "Books · History" },
    headline: {
      zh: "《铅字与街区》书评：重绘二十世纪独立小报的印刷与公共讨论史",
      en: "Lead Type & Civic Squares review: a vivid history of twentieth-century independent presses",
    },
    standfirst: {
      zh: "从地下排字房到社区广播站，一部写给纸媒工艺与公共辩论的档案之书。",
      en: "From cramped composing rooms to town-hall broadsheets, an engrossing archival portrait.",
    },
    byline: "Hannah Lindqvist",
    timeAgo: { zh: "3 小时前", en: "3h ago" },
    readMin: 6,
  },
  {
    id: "sec-lifestyle",
    pillar: "lifestyle",
    kicker: { zh: "居家与阅读", en: "Home & Craft" },
    headline: {
      zh: "如何打造一处不插电的晚间阅读角：暖光色温与纸本收纳指南",
      en: "Designing a screen-free evening reading corner: warm lighting and archival shelving",
    },
    standfirst: {
      zh: "2700K 漫射台灯与恰到好处的椅背倾角，让睡前四十分钟真正安静下来。",
      en: "Diffused 2700K task lighting and low-glare textiles bring calm back to evening reading.",
    },
    byline: "Priya Nair",
    timeAgo: { zh: "4 小时前", en: "4h ago" },
    readMin: 3,
  },
  {
    id: "sec-news-2",
    pillar: "news",
    kicker: { zh: "科技治理", en: "Tech Policy" },
    headline: {
      zh: "公共机构采购开源审计工具指南正式落地，要求算法决策留痕可查",
      en: "Public-sector open-source audit guidelines take effect, mandating traceable scoring logs",
    },
    standfirst: {
      zh: "公民申诉机制将首次允许申请人查阅自动化福利初审的关键权重说明。",
      en: "Citizens gain statutory access to plain-language explanations of automated eligibility checks.",
    },
    byline: "Eleanor Vance",
    timeAgo: { zh: "4 小时前", en: "4h ago" },
    readMin: 5,
  },
];

const MOST_VIEWED: Array<{
  rank: number;
  pillar: GdnPillarId;
  title: { zh: string; en: string };
}> = [
  {
    rank: 1,
    pillar: "news",
    title: {
      zh: "北海九国绿色电网条约核心条款一图读懂",
      en: "North Sea clean grid treaty: the five clauses that change household energy bills",
    },
  },
  {
    rank: 2,
    pillar: "opinion",
    title: {
      zh: "免费公共图书馆为何仍是城市最坚固的民主基础设施",
      en: "Why the free public library remains our sturdiest democratic infrastructure",
    },
  },
  {
    rank: 3,
    pillar: "culture",
    title: {
      zh: "百年干船坞改造音乐厅首演实录：工业钢架里的完美混响",
      en: "Inside the dry-dock symphony hall: perfection inside riveted steel",
    },
  },
  {
    rank: 4,
    pillar: "sport",
    title: {
      zh: "雨战加时逆转全纪录：十九岁中卫的十二分钟防守集锦",
      en: "Twelve minutes in the rain: the academy defender who swung a cup classic",
    },
  },
  {
    rank: 5,
    pillar: "lifestyle",
    title: {
      zh: "冬末农夫市集四道慢炖食谱与铸铁锅火候笔记",
      en: "Four late-winter root-vegetable stews for grey Sunday afternoons",
    },
  },
];

export default function GuardianLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activePillar, setActivePillar] = React.useState<GdnPillarId>("news");
  const [edition, setEdition] = React.useState<"uk" | "eu" | "intl">("intl");
  const [savedIds, setSavedIds] = React.useState<string[]>(["sec-opinion"]);
  const [supportAmount, setSupportAmount] = React.useState<number>(10);
  const [pledged, setPledged] = React.useState(false);

  const pillarMeta = GDN_PILLARS[activePillar];
  const lead = LEAD_STORIES[activePillar];

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const orderedSecondary = React.useMemo(() => {
    const matching = SECONDARY_STORIES.filter((s) => s.pillar === activePillar);
    const others = SECONDARY_STORIES.filter((s) => s.pillar !== activePillar);
    return [...matching, ...others];
  }, [activePillar]);

  return (
    <div
      style={{
        backgroundColor: "var(--gdn-bg-canvas)",
        color: "var(--gdn-ink)",
        fontFamily: "var(--gdn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Dark-Navy Supporter Strip */}
      <div className="gdn-masthead-band border-b border-[var(--gdn-border-on-navy)] px-4 py-2 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <span
              style={{ color: "var(--gdn-yellow)" }}
              className="font-extrabold tracking-[0.02em]"
            >
              {isZh ? "支持独立公共新闻" : "Support independent journalism"}
            </span>
            <span style={{ color: "var(--gdn-ink-on-navy-muted)" }} className="hidden sm:inline">
              {isZh
                ? "无资本股东干预 · 面向全球读者免费开放"
                : "No billionaire owner · Open to all readers worldwide"}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            {(
              [
                { id: "intl", zh: "国际版", en: "International" },
                { id: "uk", zh: "英国版", en: "UK" },
                { id: "eu", zh: "欧洲版", en: "Europe" },
              ] as const
            ).map((ed) => (
              <button
                key={ed.id}
                type="button"
                onClick={() => setEdition(ed.id)}
                style={{
                  color: edition === ed.id ? "var(--gdn-yellow)" : "var(--gdn-ink-on-navy-muted)",
                  borderBottom:
                    edition === ed.id ? "2px solid var(--gdn-yellow)" : "2px solid transparent",
                }}
                className="gdn-control-motion cursor-pointer px-1.5 py-0.5 text-[11px] font-bold"
              >
                {isZh ? ed.zh : ed.en}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Iconic Guardian Navy Masthead (#052962) */}
      <header className="gdn-masthead px-4 pt-5 pb-0 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <CivicDispatchMark className="h-11 w-11" inverted />
              <div className="min-w-0">
                <div
                  style={{
                    fontFamily: "var(--gdn-font-mono)",
                    color: "var(--gdn-ink-on-navy-muted)",
                  }}
                  className="gdn-tabular text-[10px] font-semibold tracking-[0.14em] uppercase"
                >
                  {isZh ? "第 14,820 期 · 创刊于 1821" : "EDITION NO. 14,820 · EST. 1821"}
                </div>
                <h1
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink-on-navy)" }}
                  className="text-3xl leading-none font-bold tracking-[-0.03em] sm:text-5xl"
                >
                  {isZh ? "公民邮报" : "The Civic Dispatch"}
                </h1>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <span
                style={{ color: "var(--gdn-ink-on-navy-muted)" }}
                className="hidden items-center gap-1.5 text-xs font-semibold md:inline-flex"
              >
                <GdnIcon icon={Globe} size="sm" />
                <span>{isZh ? `已收藏 ${savedIds.length} 篇` : `${savedIds.length} saved`}</span>
              </span>
              <GdnButton variant="yellow" size="sm" onClick={() => setPledged(true)}>
                <GdnIcon icon={Heart} size="xs" />
                <span>
                  {pledged
                    ? isZh
                      ? "感谢支持独立新闻"
                      : "Thank you, supporter"
                    : isZh
                      ? "立即支持我们"
                      : "Support us"}
                </span>
                <GdnIcon icon={ArrowRight} size="xs" />
              </GdnButton>
            </div>
          </div>

          {/* 5-Pillar Interactive Navigation Tabs */}
          <nav
            aria-label={isZh ? "五大新闻支柱导航" : "Five editorial pillars"}
            className="grid grid-cols-5 border-t border-[var(--gdn-border-on-navy)]"
          >
            {GDN_PILLAR_ORDER.map((id) => {
              const p = GDN_PILLARS[id];
              const isActive = activePillar === id;
              return (
                <button
                  key={id}
                  type="button"
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setActivePillar(id)}
                  style={{
                    borderTop: `4px solid ${isActive ? p.barVar : "transparent"}`,
                    backgroundColor: isActive ? "rgba(255, 255, 255, 0.1)" : "transparent",
                    color: "var(--gdn-ink-on-navy)",
                  }}
                  className="gdn-control-motion min-w-0 cursor-pointer border-r border-[var(--gdn-border-on-navy)] px-2 py-2.5 text-left text-xs font-bold last:border-r-0 hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--gdn-yellow)] focus-visible:outline-none sm:px-4 sm:text-sm"
                >
                  <span className="flex items-center gap-1.5 truncate">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: p.barVar }}
                      className="h-2 w-2 shrink-0 rounded-full"
                    />
                    <span className="truncate">{p.label[locale]}</span>
                  </span>
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Breaking News Live Ticker Strip */}
      <div
        style={{
          backgroundColor: "var(--gdn-bg-card)",
          borderColor: "var(--gdn-border)",
        }}
        className="border-b px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex min-w-0 items-center gap-2.5">
            <GdnPillarBadge tone="live" solid live>
              LIVE
            </GdnPillarBadge>
            <span
              style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
              className="truncate font-bold"
            >
              {isZh
                ? "正在直播：北海绿色电网条约签字仪式暨能源部长联合记者会"
                : "Live wire: North Sea clean grid treaty signing & joint energy ministers briefing"}
            </span>
          </div>
          <span
            style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
            className="gdn-tabular shrink-0 text-[11px] font-semibold"
          >
            14:28 GMT
          </span>
        </div>
      </div>

      {/* Broadsheet Multi-Column Frontpage */}
      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* Signature 4-Line Parallel Hairline Source Divider */}
        <div className="gdn-lines-four" aria-hidden="true" />

        {/* Active Pillar Section Header */}
        <div
          style={{ borderBottomColor: pillarMeta.barVar }}
          className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 pb-2"
        >
          <div className="flex items-center gap-2.5">
            <h2
              style={{ fontFamily: "var(--gdn-font-serif)", color: pillarMeta.inkVar }}
              className="text-xl font-bold tracking-[-0.02em] sm:text-2xl"
            >
              {isZh ? `${pillarMeta.label.zh}头版精选` : `${pillarMeta.label.en} Headlines`}
            </h2>
            <GdnPillarBadge pillar={activePillar}>{pillarMeta.kicker[locale]}</GdnPillarBadge>
          </div>
          <span
            style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
            className="gdn-tabular text-[11px]"
          >
            {isZh ? "伦敦编辑部 · 全天候滚动更新" : "London Desk · Updated continuously"}
          </span>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Lead Story + 3-Col Broadsheet Grid */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            {/* Lead Story Card */}
            <GdnPillarCard pillar={activePillar} className="overflow-hidden">
              <div className="grid gap-0 md:grid-cols-12">
                <div className="min-w-0 space-y-3.5 p-5 md:col-span-7">
                  <div className="flex flex-wrap items-center gap-2">
                    {lead.live ? (
                      <GdnPillarBadge tone="live" solid live>
                        LIVE
                      </GdnPillarBadge>
                    ) : null}
                    <span
                      style={{ color: pillarMeta.inkVar }}
                      className="text-xs font-extrabold tracking-[0.04em] uppercase"
                    >
                      {lead.kicker[locale]}
                    </span>
                  </div>

                  <h3
                    style={{ color: "var(--gdn-ink)" }}
                    className="gdn-headline text-2xl font-bold sm:text-[30px]"
                  >
                    {lead.headline[locale]}
                  </h3>

                  <p
                    style={{ color: "var(--gdn-ink-secondary)" }}
                    className="text-sm leading-relaxed"
                  >
                    {lead.standfirst[locale]}
                  </p>

                  {lead.bullets ? (
                    <ul className="space-y-1.5 border-t border-[var(--gdn-border)] pt-3">
                      {lead.bullets[locale].map((b) => (
                        <li
                          key={b}
                          className="flex items-start gap-2 text-xs font-semibold text-[var(--gdn-ink)]"
                        >
                          <span
                            aria-hidden="true"
                            style={{ backgroundColor: pillarMeta.barVar }}
                            className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                          />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  ) : null}

                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--gdn-border)] pt-3 text-xs">
                    <div className="min-w-0 space-x-2">
                      <span className="font-bold text-[var(--gdn-ink)]">{lead.byline}</span>
                      <span style={{ color: "var(--gdn-ink-muted)" }}>
                        · {lead.timeAgo[locale]} · {lead.readMin} {isZh ? "分钟阅读" : "min read"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => toggleSave(lead.id)}
                      style={{ color: pillarMeta.inkVar }}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold hover:underline"
                    >
                      <GdnIcon icon={savedIds.includes(lead.id) ? Check : Bookmark} size="xs" />
                      <span>
                        {savedIds.includes(lead.id)
                          ? isZh
                            ? "已入队列"
                            : "Saved"
                          : isZh
                            ? "稍后阅读"
                            : "Save"}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Editorial Broadsheet Data Graphic Plate */}
                <div
                  style={{
                    backgroundColor: "var(--gdn-bg-subtle)",
                    borderColor: "var(--gdn-border)",
                  }}
                  className="flex min-w-0 flex-col justify-between border-t p-5 md:col-span-5 md:border-t-0 md:border-l"
                >
                  <div className="flex items-center justify-between text-[10px] font-bold tracking-[0.08em] uppercase">
                    <span style={{ color: pillarMeta.inkVar }}>
                      {isZh ? "数据简图 · 头版焦点" : "DISPATCH GRAPHIC"}
                    </span>
                    <span
                      style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                      className="gdn-tabular"
                    >
                      FIG. 01
                    </span>
                  </div>

                  {/* Pillar-aligned editorial data visualization */}
                  <svg
                    viewBox="0 0 250 146"
                    className="my-3.5 h-auto w-full"
                    role="img"
                    aria-label={
                      isZh
                        ? "北海海上风电互联容量 2026 至 2030 年增长柱状图"
                        : "North Sea offshore grid interconnector capacity growth 2026 to 2030"
                    }
                  >
                    <line
                      x1="0"
                      y1="24"
                      x2="250"
                      y2="24"
                      stroke="var(--gdn-border)"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="56"
                      x2="250"
                      y2="56"
                      stroke="var(--gdn-border)"
                      strokeWidth="1"
                    />
                    <line
                      x1="0"
                      y1="88"
                      x2="250"
                      y2="88"
                      stroke="var(--gdn-border)"
                      strokeWidth="1"
                    />
                    {/* Target threshold dashed hairline */}
                    <line
                      x1="0"
                      y1="38"
                      x2="250"
                      y2="38"
                      stroke={pillarMeta.barVar}
                      strokeWidth="1"
                      strokeDasharray="3 2"
                      opacity="0.7"
                    />
                    <text
                      x="248"
                      y="34"
                      textAnchor="end"
                      fill={pillarMeta.inkVar}
                      fontSize="8"
                      fontWeight="700"
                      fontFamily="var(--gdn-font-mono)"
                    >
                      15 GW {isZh ? "目标" : "TARGET"}
                    </text>

                    {[
                      { yr: "2026", val: "4.8", x: 14, y: 84, h: 36, op: 0.3 },
                      { yr: "2027", val: "7.9", x: 61, y: 69, h: 51, op: 0.48 },
                      { yr: "2028", val: "11.4", x: 108, y: 52, h: 68, op: 0.66 },
                      { yr: "2029", val: "14.9", x: 155, y: 36, h: 84, op: 0.84 },
                      { yr: "2030", val: "18.4", x: 202, y: 18, h: 102, op: 1 },
                    ].map((bar, i) => (
                      <g key={bar.yr}>
                        <rect
                          x={bar.x}
                          y={bar.y}
                          width="32"
                          height={bar.h}
                          fill={i === 4 ? pillarMeta.barVar : "var(--gdn-navy)"}
                          opacity={bar.op}
                        />
                        <text
                          x={bar.x + 16}
                          y={bar.y - 4}
                          textAnchor="middle"
                          fill={i === 4 ? pillarMeta.inkVar : "var(--gdn-ink-muted)"}
                          fontSize="8.5"
                          fontWeight={i === 4 ? "700" : "600"}
                          fontFamily="var(--gdn-font-mono)"
                        >
                          {bar.val}
                        </text>
                        <text
                          x={bar.x + 16}
                          y="136"
                          textAnchor="middle"
                          fill={i === 4 ? "var(--gdn-ink)" : "var(--gdn-ink-muted)"}
                          fontSize="8.5"
                          fontWeight={i === 4 ? "700" : "500"}
                          fontFamily="var(--gdn-font-mono)"
                        >
                          {bar.yr}
                        </text>
                      </g>
                    ))}
                    <line
                      x1="0"
                      y1="120"
                      x2="250"
                      y2="120"
                      stroke="var(--gdn-ink)"
                      strokeWidth="1.5"
                    />
                  </svg>

                  <div className="space-y-1 border-t border-[var(--gdn-border)] pt-2.5">
                    <div
                      style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink)" }}
                      className="gdn-tabular text-lg font-bold"
                    >
                      +18.4 GW · 2026–2030
                    </div>
                    <p
                      style={{ color: "var(--gdn-ink-muted)" }}
                      className="text-[11px] leading-snug"
                    >
                      {isZh
                        ? "公民邮报数据新闻部制图 · 来源：公开公共能源年报"
                        : "Civic Dispatch Data Desk · Source: Public Civic Grid Registry"}
                    </p>
                  </div>
                </div>
              </div>
            </GdnPillarCard>

            {/* Signature 4-Line Parallel Hairline Source Divider */}
            <div className="space-y-2">
              <div className="gdn-lines-four" aria-hidden="true" />
              <div className="flex items-center justify-between">
                <h3
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                  className="text-lg font-bold tracking-[-0.015em]"
                >
                  {isZh ? "跨支柱要闻总览" : "Across the Pillars"}
                </h3>
                <span
                  style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                  className="gdn-tabular text-[11px]"
                >
                  {isZh ? "精选 6 篇深度报道" : "6 FEATURED REPORTS"}
                </span>
              </div>
            </div>

            {/* 3-Column Multi-Pillar Broadsheet Grid */}
            <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
              {orderedSecondary.map((story) => {
                const sm = GDN_PILLARS[story.pillar];
                const saved = savedIds.includes(story.id);
                return (
                  <GdnPillarCard
                    key={story.id}
                    pillar={story.pillar}
                    className="flex flex-col justify-between p-4"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: sm.inkVar }}
                          className="truncate text-[11px] font-extrabold tracking-[0.04em] uppercase"
                        >
                          {sm.label[locale]} · {story.kicker[locale]}
                        </span>
                      </div>
                      <h4
                        style={{ color: "var(--gdn-ink)" }}
                        className="gdn-headline text-base font-bold"
                      >
                        {story.headline[locale]}
                      </h4>
                      <p
                        style={{ color: "var(--gdn-ink-secondary)" }}
                        className="text-xs leading-relaxed"
                      >
                        {story.standfirst[locale]}
                      </p>
                    </div>

                    <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--gdn-border)] pt-2.5 text-[11px]">
                      <span
                        style={{ color: "var(--gdn-ink-muted)" }}
                        className="inline-flex min-w-0 items-center gap-1 truncate"
                      >
                        <GdnIcon icon={Clock} size="xs" />
                        <span className="truncate">{story.timeAgo[locale]}</span>
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleSave(story.id)}
                        style={{ color: sm.inkVar }}
                        className="shrink-0 cursor-pointer font-bold hover:underline"
                      >
                        {saved ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}
                      </button>
                    </div>
                  </GdnPillarCard>
                );
              })}
            </div>
          </div>

          {/* Right 4 Columns: Most Viewed Rail & Signature Yellow Support Box */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Most Viewed Broadsheet Rail */}
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="gdn-rule-double border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h3
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                  className="text-lg font-bold"
                >
                  {isZh ? "最多阅读 · Most Viewed" : "Most Viewed"}
                </h3>
                <GdnPillarBadge tone="neutral">
                  <GdnIcon icon={Radio} size="xs" />
                  <span>24H</span>
                </GdnPillarBadge>
              </div>

              <ol className="divide-y divide-[var(--gdn-border)]">
                {MOST_VIEWED.map((item) => {
                  const pm = GDN_PILLARS[item.pillar];
                  return (
                    <li
                      key={item.rank}
                      className="flex items-start gap-3 py-3 first:pt-1 last:pb-0"
                    >
                      <span
                        style={{
                          fontFamily: "var(--gdn-font-serif)",
                          color: pm.inkVar,
                        }}
                        className="gdn-tabular w-6 shrink-0 text-2xl leading-none font-bold"
                      >
                        {item.rank}
                      </span>
                      <div className="min-w-0 space-y-1">
                        <span
                          style={{ color: pm.inkVar }}
                          className="block text-[10px] font-extrabold tracking-[0.05em] uppercase"
                        >
                          {pm.label[locale]}
                        </span>
                        <p
                          style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                          className="text-sm leading-snug font-bold"
                        >
                          {item.title[locale]}
                        </p>
                      </div>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Signature Support Yellow Reader Appeal */}
            <section
              style={{
                backgroundColor: "var(--gdn-yellow)",
                color: "var(--gdn-ink-on-yellow-dark)",
              }}
              className="space-y-3.5 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--gdn-navy)",
                    color: "var(--gdn-ink-on-navy)",
                  }}
                  className="inline-flex items-center gap-1 px-2 py-0.5 text-[10px] font-extrabold tracking-[0.06em] uppercase"
                >
                  <GdnIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "读者资助计划" : "READER-FUNDED"}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-on-yellow)" }}
                  className="gdn-tabular text-[11px] font-bold"
                >
                  {isZh ? "创刊于 1821" : "EST. 1821"}
                </span>
              </div>

              <h3
                style={{
                  fontFamily: "var(--gdn-font-serif)",
                  color: "var(--gdn-ink-on-yellow)",
                }}
                className="text-xl leading-tight font-bold"
              >
                {isZh
                  ? "每一份小额支持，都守护着免付费墙的独立调查报道"
                  : "Keep open, independent reporting free from paywalls"}
              </h3>

              <p
                style={{ color: "var(--gdn-ink-on-yellow-dark)" }}
                className="text-xs leading-relaxed font-medium"
              >
                {isZh
                  ? "我们不设股东分红，所有调查经费来自全球读者点滴资助。选择你的月度支持档位："
                  : "We have no billionaire owner. Every investigative desk is sustained directly by readers like you."}
              </p>

              <div className="grid grid-cols-3 gap-2">
                {[5, 10, 20].map((amt) => {
                  const active = supportAmount === amt;
                  return (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => {
                        setSupportAmount(amt);
                        setPledged(false);
                      }}
                      style={{
                        backgroundColor: active ? "var(--gdn-navy)" : "rgba(5, 41, 98, 0.1)",
                        color: active ? "var(--gdn-ink-on-navy)" : "var(--gdn-ink-on-yellow)",
                        borderColor: "var(--gdn-navy)",
                      }}
                      className="gdn-control-motion gdn-tabular cursor-pointer rounded-full border py-1.5 text-xs font-extrabold"
                    >
                      £{amt}/{isZh ? "月" : "mo"}
                    </button>
                  );
                })}
              </div>

              <GdnButton variant="navy" className="w-full" onClick={() => setPledged(true)}>
                <span>
                  {pledged
                    ? isZh
                      ? `已选定 £${supportAmount}/月 · 感谢同行`
                      : `Pledged £${supportAmount}/mo — Thank you`
                    : isZh
                      ? `每月资助 £${supportAmount}`
                      : `Support £${supportAmount} monthly`}
                </span>
                <GdnIcon icon={ArrowRight} size="sm" />
              </GdnButton>
            </section>
          </aside>
        </div>

        {/* Bottom 4-Line Parallel Hairline Divider before Navy Footer */}
        <div className="gdn-lines-four pt-2" aria-hidden="true" />
      </main>

      {/* Authentic Multi-Column Guardian Navy Footer */}
      <footer className="gdn-masthead mt-4">
        {/* 5-Pillar Top Spectrum Bar */}
        <div aria-hidden="true" className="grid h-1.5 w-full grid-cols-5">
          <span style={{ backgroundColor: "var(--gdn-pillar-news)" }} />
          <span style={{ backgroundColor: "var(--gdn-pillar-opinion)" }} />
          <span style={{ backgroundColor: "var(--gdn-pillar-sport)" }} />
          <span style={{ backgroundColor: "var(--gdn-pillar-culture)" }} />
          <span style={{ backgroundColor: "var(--gdn-pillar-lifestyle)" }} />
        </div>

        <div className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
          <div className="grid gap-6 border-b border-[var(--gdn-border-on-navy)] pb-6 sm:grid-cols-2 lg:grid-cols-5">
            {(
              [
                {
                  title: { zh: "五大新闻支柱", en: "Pillars" },
                  items: isZh
                    ? ["新闻要闻", "社论与观点", "体育赛事", "艺文与书评", "生活与设计"]
                    : ["News", "Opinion", "Sport", "Culture", "Lifestyle"],
                },
                {
                  title: { zh: "全球版本", en: "Editions" },
                  items: isZh
                    ? ["英国版", "国际版", "美洲版", "欧洲版", "周末特刊"]
                    : [
                        "UK Edition",
                        "International",
                        "US Edition",
                        "Europe Edition",
                        "Weekly Print",
                      ],
                },
                {
                  title: { zh: "编辑部与公信", en: "About Us" },
                  items: isZh
                    ? [
                        "关于公民邮报",
                        "读者编辑专栏",
                        "更正与澄清记录",
                        "编辑独立宪章",
                        "联络记者线索",
                      ]
                    : [
                        "About The Dispatch",
                        "Readers' Editor",
                        "Corrections",
                        "Editorial Charter",
                        "Secure Tips",
                      ],
                },
                {
                  title: { zh: "订阅与服务", en: "Services" },
                  items: isZh
                    ? [
                        "每日邮件简报",
                        "播客与音频电传",
                        "移动客户端",
                        "纸刊订阅中心",
                        "校园与图书馆授权",
                      ]
                    : [
                        "Newsletters",
                        "Audio Dispatches",
                        "Mobile Editions",
                        "Print Subscriptions",
                        "Institutional Access",
                      ],
                },
              ] as const
            ).map((col) => (
              <div key={col.title.en} className="min-w-0 space-y-2.5">
                <div
                  style={{ color: "var(--gdn-yellow)" }}
                  className="text-[11px] font-extrabold tracking-[0.08em] uppercase"
                >
                  {isZh ? col.title.zh : col.title.en}
                </div>
                <ul className="space-y-1.5 text-xs">
                  {col.items.map((item) => (
                    <li key={item} style={{ color: "var(--gdn-ink-on-navy-muted)" }}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* Footer Support Yellow Appeal CTA */}
            <div className="min-w-0 space-y-3 border-t border-[var(--gdn-border-on-navy)] pt-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-5">
              <div
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink-on-navy)" }}
                className="text-lg leading-snug font-bold"
              >
                {isZh ? "支持开放、无付费墙的独立新闻" : "Support independent, open journalism"}
              </div>
              <p
                style={{ color: "var(--gdn-ink-on-navy-muted)" }}
                className="text-xs leading-relaxed"
              >
                {isZh
                  ? "每一笔小额支持都直接投入公共调查与国际驻地报道。"
                  : "Available for everyone, funded directly by readers worldwide."}
              </p>
              <GdnButton variant="yellow" size="sm" onClick={() => setPledged(true)}>
                <span>{isZh ? "成为支持者" : "Support us"}</span>
                <GdnIcon icon={ArrowRight} size="xs" />
              </GdnButton>
            </div>
          </div>

          <div
            style={{ color: "var(--gdn-ink-on-navy-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 text-[11px]"
          >
            <span>
              {isZh
                ? "© 2026 公民邮报传媒集团 · 伦敦国王十字新闻总部 · 保留所有权利"
                : "© 2026 The Civic Dispatch Media Group · Kings Place, London · All rights reserved"}
            </span>
            <span style={{ fontFamily: "var(--gdn-font-mono)" }} className="gdn-tabular">
              {isZh ? "版本：" : "EDITION: "}
              {edition.toUpperCase()}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
