import {
  ArrowRight,
  Bookmark,
  Clock,
  Globe,
  Headphones,
  Pause,
  Play,
  TrendingUp,
} from "lucide-react";
import * as React from "react";
import {
  EcnAlert,
  EcnBadge,
  EcnButton,
  EcnChartPlate,
  EcnDeskTabs,
  EcnIcon,
  EcnSectionRule,
  WeeklyLedgerMark,
} from "../primitives";

type DeskFilter = "all" | "leaders" | "finance" | "science" | "graphic";

interface FrontStory {
  id: string;
  desk: Exclude<DeskFilter, "all">;
  kicker: { zh: string; en: string };
  headline: { zh: string; en: string };
  standfirst: { zh: string; en: string };
  readMin: number;
  dateline: { zh: string; en: string };
  tone: "red" | "teal" | "cobalt" | "ochre";
}

const FRONT_STORIES: FrontStory[] = [
  {
    id: "sovereign-grids",
    desk: "leaders",
    kicker: { zh: "社论 · 能源政治", en: "LEADERS · ENERGY POLITICS" },
    headline: {
      zh: "高压直流输电线如何重塑二十一世纪的产业地缘版图",
      en: "How ultra-high-voltage grids are redrawing industrial geopolitics",
    },
    standfirst: {
      zh: "从北海风电走廊到亚洲沙漠光伏集群，决定制造业竞争力的不再是廉价化石燃料，而是电网调度速度与资本成本。",
      en: "From North Sea wind corridors to Asian solar basins, manufacturing dominance now hinges on grid dispatch speed and cost of capital.",
    },
    readMin: 6,
    dateline: { zh: "伦敦", en: "LONDON" },
    tone: "red",
  },
  {
    id: "central-bank-yields",
    desk: "finance",
    kicker: { zh: "财经与经济 · 债券市场", en: "FINANCE & ECONOMICS · BONDS" },
    headline: {
      zh: "中性利率的漫长回归：为什么 3.5% 正成为新常态锚点",
      en: "The long return of neutral rates: why 3.5% is becoming the new anchor",
    },
    standfirst: {
      zh: "人口老龄化并未压低长期借贷成本，庞大的电网与防务财政赤字正在改写主要央行的宽松边界。",
      en: "Ageing populations have not kept borrowing cheap; heavy grid and defence deficits are rewriting central-bank easing limits.",
    },
    readMin: 5,
    dateline: { zh: "法兰克福", en: "FRANKFURT" },
    tone: "cobalt",
  },
  {
    id: "solid-state-scale",
    desk: "science",
    kicker: { zh: "科技 · 材料工程", en: "SCIENCE & TECHNOLOGY · MATERIALS" },
    headline: {
      zh: "固态电池走出实验室之后，真正卡住产能的是干法电极良品率",
      en: "Beyond the lab bench: dry-electrode yields are the real solid-state bottleneck",
    },
    standfirst: {
      zh: "能源密度指标早已达标，决定车企能否在 2028 年规模装车的关键是涂布产线的微米级一致性。",
      en: "Energy-density milestones have fallen; micrometre coating uniformity now separates pilot runs from 2028 mass adoption.",
    },
    readMin: 7,
    dateline: { zh: "东京与慕尼黑", en: "TOKYO & MUNICH" },
    tone: "teal",
  },
  {
    id: "maritime-rerouting",
    desk: "graphic",
    kicker: { zh: "数据新闻 · 航运物流", en: "GRAPHIC DETAIL · SHIPPING" },
    headline: {
      zh: "港口自动化与航线重构让集装箱周转波动收窄三成",
      en: "Port automation and corridor shifts have trimmed container volatility by a third",
    },
    standfirst: {
      zh: "追踪全球 42 座深水枢纽的卫星 AIS 数据显示，自动化岸桥与近岸转运中心正在吸收红海绕行冲击。",
      en: "Satellite AIS traces across 42 deep-water hubs reveal automated cranes and nearshore relays absorbing longer sea routes.",
    },
    readMin: 4,
    dateline: { zh: "新加坡", en: "SINGAPORE" },
    tone: "ochre",
  },
];

const BRIEF_ITEMS = [
  {
    id: "b1",
    region: { zh: "欧盟", en: "EU" },
    text: {
      zh: "跨境碳边境核算细则扩展至特种合金与工业氢衍生品，2027 年起按季申报。",
      en: "Cross-border carbon accounting widens to speciality alloys and industrial hydrogen derivatives from 2027.",
    },
  },
  {
    id: "b2",
    region: { zh: "印度", en: "INDIA" },
    text: {
      zh: "季度制造业采购经理指数维持在 57.4 高位，电子整机出口同比增长 24%。",
      en: "Quarterly manufacturing PMI holds at 57.4 as assembled electronics exports rise 24% year-on-year.",
    },
  },
  {
    id: "b3",
    region: { zh: "拉美", en: "LATAM" },
    text: {
      zh: "安第斯锂盐提纯联合体启用闭环卤水回注标准，单吨淡水消耗下降 41%。",
      en: "Andean lithium refiners adopt closed-loop brine reinjection, cutting freshwater intensity per tonne by 41%.",
    },
  },
];

export default function EconomistPrintLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [desk, setDesk] = React.useState<DeskFilter>("all");
  const [savedIds, setSavedIds] = React.useState<string[]>(["sovereign-grids"]);
  const [playingBrief, setPlayingBrief] = React.useState(false);

  const visibleStories =
    desk === "all" ? FRONT_STORIES : FRONT_STORIES.filter((item) => item.desk === desk);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ecn-bg)",
        color: "var(--ecn-ink)",
        fontFamily: "var(--ecn-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Masthead Bar */}
        <header
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3.5">
            <WeeklyLedgerMark />
            <div className="min-w-0">
              <div
                style={{
                  color: "var(--ecn-ink-muted)",
                  fontFamily: "var(--ecn-font-mono)",
                }}
                className="ecn-tabular text-[11px] font-medium tracking-[0.06em] uppercase"
              >
                {isZh
                  ? "第 441 卷 · 第 9418 期 · 周刊封面版"
                  : "VOL. 441 · NO. 9418 · WEEKLY EDITION"}
              </div>
              <div
                style={{ color: "var(--ecn-ink-secondary)" }}
                className="mt-0.5 text-[12px] font-medium"
              >
                {isZh
                  ? "独立全球政经分析与数据新闻周刊"
                  : "Independent global analysis & data journalism"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EcnButton
              variant="default"
              size="sm"
              leftIcon={<EcnIcon icon={playingBrief ? Pause : Play} size="xs" />}
              onClick={() => setPlayingBrief((v) => !v)}
            >
              {playingBrief
                ? isZh
                  ? "暂停有声导览 (03:12)"
                  : "Pause Audio (03:12)"
                : isZh
                  ? "收听本期导览"
                  : "Listen to Issue"}
            </EcnButton>
            <EcnButton variant="ink" size="sm">
              {isZh ? `已收藏 (${savedIds.length})` : `Saved (${savedIds.length})`}
            </EcnButton>
          </div>
        </header>

        {/* Authentic Weekly-Edition Primary Navigation Bar */}
        <nav
          aria-label={isZh ? "周刊主栏目导航" : "Weekly edition sections"}
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center gap-x-5 gap-y-2 border-b pb-2.5 text-[12.5px] font-semibold"
        >
          {(
            [
              {
                id: "world-week",
                deskMap: "all" as DeskFilter,
                zh: "本周要闻",
                en: "The world this week",
              },
              { id: "leaders", deskMap: "leaders" as DeskFilter, zh: "社论", en: "Leaders" },
              { id: "briefing", deskMap: "science" as DeskFilter, zh: "深度简报", en: "Briefing" },
              {
                id: "finance",
                deskMap: "finance" as DeskFilter,
                zh: "财经与经济",
                en: "Finance & economics",
              },
              {
                id: "graphic",
                deskMap: "graphic" as DeskFilter,
                zh: "数据新闻",
                en: "Graphic detail",
              },
            ] as const
          ).map((item) => {
            const active = desk === item.deskMap;
            return (
              <button
                key={item.id}
                type="button"
                aria-current={active ? "page" : undefined}
                onClick={() => setDesk(item.deskMap)}
                style={{
                  color: active ? "var(--ecn-primary-ink)" : "var(--ecn-ink-secondary)",
                  borderBottomColor: active ? "var(--ecn-rule-accent)" : "transparent",
                }}
                className="ecn-ctrl ecn-focus cursor-pointer border-b-2 pb-1"
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </nav>

        {playingBrief ? (
          <EcnAlert
            tone="info"
            title={
              isZh ? "正在播放：第 9418 期编辑部导览" : "Now Playing: Issue 9418 Editors' Briefing"
            }
            action={
              <EcnButton
                variant="ghost"
                size="sm"
                leftIcon={<EcnIcon icon={Headphones} size="xs" />}
                onClick={() => setPlayingBrief(false)}
              >
                {isZh ? "关闭播放器" : "Dismiss"}
              </EcnButton>
            }
          >
            {isZh
              ? "主播正在播报封面社论《高压直流输电线如何重塑产业地缘版图》· 语速 1.0x · 全长 11:40。"
              : "Narrating the cover leader on ultra-high-voltage grids and capital cost · 1.0x speed · 11:40 total."}
          </EcnAlert>
        ) : null}

        {/* Desk Filter Strip */}
        <EcnDeskTabs
          value={desk}
          onChange={setDesk}
          tabs={[
            { id: "all", label: isZh ? "全部要闻" : "All Sections", count: FRONT_STORIES.length },
            { id: "leaders", label: isZh ? "社论 Leaders" : "Leaders", count: 1 },
            { id: "finance", label: isZh ? "财经 Finance" : "Finance", count: 1 },
            { id: "science", label: isZh ? "科技 Science" : "Science", count: 1 },
            { id: "graphic", label: isZh ? "数据 Graphic" : "Graphic Detail", count: 1 },
          ]}
        />

        {/* Cover Leader + World in Brief Asymmetric Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Cols: Cover Leader & Filtered Stories */}
          <div className="min-w-0 space-y-6 lg:col-span-8">
            <article
              style={{
                borderTopWidth: "var(--ecn-top-rule-w)",
                borderTopStyle: "solid",
                borderTopColor: "var(--ecn-rule-accent)",
              }}
              className="pt-3"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <EcnBadge tone="red">{isZh ? "本周封面社论" : "COVER LEADER"}</EcnBadge>
                <span
                  style={{
                    color: "var(--ecn-ink-muted)",
                    fontFamily: "var(--ecn-font-mono)",
                  }}
                  className="ecn-tabular inline-flex items-center gap-1 text-[11px]"
                >
                  <EcnIcon icon={Clock} size="xs" />
                  <span>{isZh ? "8 分钟精读 · 伦敦" : "8 min read · LONDON"}</span>
                </span>
              </div>

              <h1
                style={{ color: "var(--ecn-ink)" }}
                className="ecn-serif-heading mt-3 text-[28px] font-bold sm:text-[34px]"
              >
                {isZh
                  ? "主权供应链的静默重构：全球化并未终结，而是转向多中心韧性网络"
                  : "The quiet rewiring of sovereign supply chains: globalisation has not ended, it has multiplied"}
              </h1>

              <p
                style={{
                  color: "var(--ecn-ink-secondary)",
                  fontFamily: "var(--ecn-font-serif)",
                }}
                className="mt-3 text-[16px] leading-[1.68]"
              >
                {isZh
                  ? "跨国资本并没有退回孤立的国内市场。相反，过去五年间中间品贸易的地理路径变长了 14%，越南、墨西哥、波兰与摩洛哥成为连接东西方工业集群的枢纽节点。"
                  : "Cross-border capital is not retreating behind domestic walls. Instead, intermediate-goods trade routes have lengthened by 14% over five years, elevating Mexico, Poland, Vietnam and Morocco into indispensable industrial connectors."}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <EcnButton
                  variant="primary"
                  size="md"
                  leftIcon={<EcnIcon icon={ArrowRight} size="sm" />}
                >
                  {isZh ? "阅读完整社论" : "Read Cover Leader"}
                </EcnButton>
                <EcnButton
                  variant="default"
                  size="md"
                  leftIcon={<EcnIcon icon={Bookmark} size="sm" />}
                  onClick={() => toggleSave("cover-leader")}
                >
                  {savedIds.includes("cover-leader")
                    ? isZh
                      ? "已入阅读单"
                      : "In Reading List"
                    : isZh
                      ? "收藏社论"
                      : "Save Leader"}
                </EcnButton>
              </div>
            </article>

            {/* Analytical Desk Stories Grid */}
            <div className="space-y-4">
              <EcnSectionRule
                kicker={isZh ? "本期重点报道" : "IN THIS ISSUE"}
                title={
                  desk === "all"
                    ? isZh
                      ? "政经、财经与科技精析"
                      : "Politics, Finance & Science Analysis"
                    : isZh
                      ? `已筛选栏目：${desk.toUpperCase()}`
                      : `Filtered Desk: ${desk.toUpperCase()}`
                }
              />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visibleStories.map((story) => {
                  const saved = savedIds.includes(story.id);
                  return (
                    <article
                      key={story.id}
                      style={{
                        backgroundColor: "var(--ecn-surface-card)",
                        borderTopColor: "var(--ecn-border-strong)",
                        borderBottomColor: "var(--ecn-rule-hairline)",
                      }}
                      className="flex min-w-0 flex-col justify-between border-t border-b py-3.5"
                    >
                      <div className="space-y-2">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <EcnBadge tone={story.tone}>
                            {isZh ? story.kicker.zh : story.kicker.en}
                          </EcnBadge>
                          <span
                            style={{
                              color: "var(--ecn-ink-muted)",
                              fontFamily: "var(--ecn-font-mono)",
                            }}
                            className="ecn-tabular text-[11px]"
                          >
                            {story.readMin}m
                          </span>
                        </div>
                        <h3
                          style={{ color: "var(--ecn-ink)" }}
                          className="ecn-serif-heading text-[18px] font-bold"
                        >
                          {isZh ? story.headline.zh : story.headline.en}
                        </h3>
                        <p
                          style={{ color: "var(--ecn-ink-secondary)" }}
                          className="text-[13px] leading-[1.6]"
                        >
                          {isZh ? story.standfirst.zh : story.standfirst.en}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-2 pt-2">
                        <span
                          style={{
                            color: "var(--ecn-ink-muted)",
                            fontFamily: "var(--ecn-font-mono)",
                          }}
                          className="text-[11px] font-medium"
                        >
                          {isZh ? story.dateline.zh : story.dateline.en}
                        </span>
                        <EcnButton
                          variant={saved ? "teal" : "ghost"}
                          size="sm"
                          leftIcon={<EcnIcon icon={Bookmark} size="xs" />}
                          onClick={() => toggleSave(story.id)}
                        >
                          {saved ? (isZh ? "已存" : "Saved") : isZh ? "收藏" : "Save"}
                        </EcnButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Graphic Detail Mini-Chart + World in Brief */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <div style={{ borderTop: "4px solid var(--ecn-rule-accent)" }}>
              <EcnChartPlate
                title={isZh ? "新兴枢纽中间品贸易份额" : "Connector-hub trade share"}
                subtitle={
                  isZh ? "占全球制造业中间品出口 %" : "% of global intermediate-goods exports"
                }
                source={isZh ? "来源：每周评论周刊统计库" : "Source: Weekly Ledger Data Desk"}
              >
                <div className="mb-2 flex items-center gap-3 text-[11px] font-bold">
                  <span style={{ color: "var(--ecn-teal-ink)" }}>
                    ■ {isZh ? "五大枢纽国" : "Top 5 hubs"}
                  </span>
                  <span style={{ color: "var(--ecn-cobalt-ink)" }}>
                    ■ {isZh ? "传统通道" : "Legacy routes"}
                  </span>
                </div>
                <svg
                  viewBox="0 0 264 118"
                  className="h-auto w-full"
                  role="img"
                  aria-label={
                    isZh ? "新兴枢纽中间品贸易折线图" : "Connector-hub trade share line chart"
                  }
                >
                  {[18, 52, 86].map((y, idx) => (
                    <g key={y}>
                      <line
                        x1="0"
                        y1={y}
                        x2="226"
                        y2={y}
                        stroke={idx === 2 ? "var(--ecn-chart-axis)" : "var(--ecn-chart-grid)"}
                        strokeDasharray={idx === 2 ? undefined : "2 2"}
                      />
                      <text
                        x="262"
                        y={y + 3.5}
                        textAnchor="end"
                        fill="var(--ecn-chart-axis)"
                        fontSize="9.5"
                        style={{ fontFamily: "var(--ecn-font-mono)" }}
                      >
                        {["30%", "20%", "10%"][idx]}
                      </text>
                    </g>
                  ))}
                  <polyline
                    fill="none"
                    stroke="var(--ecn-teal)"
                    strokeWidth="2.4"
                    points="6,74 58,66 112,53 168,36 222,22"
                  />
                  <polyline
                    fill="none"
                    stroke="var(--ecn-cobalt)"
                    strokeWidth="2.2"
                    points="6,36 58,41 112,48 168,54 222,60"
                  />
                  <circle cx="222" cy="22" r="3.2" fill="var(--ecn-teal)" />
                  <circle cx="222" cy="60" r="3.2" fill="var(--ecn-cobalt)" />
                  {/* Direct Economist-style inline end callouts */}
                  <text
                    x="216"
                    y="15"
                    textAnchor="end"
                    fill="var(--ecn-teal-ink)"
                    fontSize="9"
                    fontWeight="700"
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                  >
                    28.8%
                  </text>
                  <text
                    x="216"
                    y="72"
                    textAnchor="end"
                    fill="var(--ecn-cobalt-ink)"
                    fontSize="9"
                    fontWeight="700"
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                  >
                    17.6%
                  </text>
                  <text
                    x="6"
                    y="108"
                    fill="var(--ecn-ink-muted)"
                    fontSize="9.5"
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                  >
                    2019
                  </text>
                  <text
                    x="112"
                    y="108"
                    textAnchor="middle"
                    fill="var(--ecn-ink-muted)"
                    fontSize="9.5"
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                  >
                    2022
                  </text>
                  <text
                    x="222"
                    y="108"
                    textAnchor="end"
                    fill="var(--ecn-ink)"
                    fontWeight="700"
                    fontSize="9.5"
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                  >
                    2026
                  </text>
                </svg>
              </EcnChartPlate>
            </div>

            {/* World in Brief Column */}
            <section
              style={{
                backgroundColor: "var(--ecn-surface)",
                borderTopWidth: "var(--ecn-top-rule-w)",
                borderTopStyle: "solid",
                borderTopColor: "var(--ecn-rule-accent)",
              }}
              className="space-y-3 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <span style={{ color: "var(--ecn-primary-ink)" }}>
                    <EcnIcon icon={Globe} size="sm" />
                  </span>
                  <h2 className="ecn-serif-heading text-[17px] font-bold">
                    {isZh ? "全球简报" : "The World in Brief"}
                  </h2>
                </div>
                <span
                  style={{
                    color: "var(--ecn-teal-ink)",
                    fontFamily: "var(--ecn-font-mono)",
                  }}
                  className="inline-flex items-center gap-1 text-[10.5px] font-bold"
                >
                  <EcnIcon icon={TrendingUp} size="xs" />
                  <span>UTC 08:00</span>
                </span>
              </div>

              <ul className="space-y-3">
                {BRIEF_ITEMS.map((item) => (
                  <li
                    key={item.id}
                    style={{ borderTopColor: "var(--ecn-rule-hairline)" }}
                    className="border-t pt-2.5 text-[12.5px] leading-[1.58]"
                  >
                    <span
                      style={{ color: "var(--ecn-primary-ink)" }}
                      className="mr-1.5 font-bold uppercase"
                    >
                      {isZh ? item.region.zh : item.region.en}
                    </span>
                    <span style={{ color: "var(--ecn-ink-secondary)" }}>
                      {isZh ? item.text.zh : item.text.en}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          </aside>
        </div>

        {/* Authentic Weekly-Edition Multi-Column Colophon Footer */}
        <footer
          style={{
            borderTopWidth: "4px",
            borderTopStyle: "solid",
            borderTopColor: "var(--ecn-rule-accent)",
            backgroundColor: "var(--ecn-surface)",
            borderBottomColor: "var(--ecn-border)",
          }}
          className="space-y-5 border-b p-5 sm:p-6"
        >
          <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
            {(
              [
                {
                  title: { zh: "周刊栏目", en: "SECTIONS" },
                  items: isZh
                    ? ["本周要闻", "封面社论", "深度简报", "财经与经济", "数据新闻"]
                    : [
                        "The world this week",
                        "Leaders",
                        "Briefing",
                        "Finance & economics",
                        "Graphic detail",
                      ],
                },
                {
                  title: { zh: "订阅与发行", en: "SUBSCRIBE" },
                  items: isZh
                    ? [
                        "数字全库订阅",
                        "纸刊全球直邮",
                        "高校与机构授权",
                        "有声周刊订阅",
                        "赠阅订阅卡",
                      ]
                    : [
                        "Digital access",
                        "Print & digital",
                        "Group subscriptions",
                        "Audio edition",
                        "Gift a subscription",
                      ],
                },
                {
                  title: { zh: "编辑部", en: "THE WEEKLY LEDGER" },
                  items: isZh
                    ? [
                        "关于每周评论周刊",
                        "采编独立原则",
                        "数据新闻方法论",
                        "勘误与澄清",
                        "历史刊期档案",
                      ]
                    : [
                        "About us",
                        "Editorial independence",
                        "Graphic Detail archive",
                        "Corrections",
                        "Back issues",
                      ],
                },
                {
                  title: { zh: "读者服务", en: "KEEP UPDATED" },
                  items: isZh
                    ? [
                        "每周四发刊邮件",
                        "全球简报日报",
                        "播客与评论节目",
                        "订户帮助中心",
                        "伦敦总部联络",
                      ]
                    : [
                        "Weekly edition email",
                        "World in Brief",
                        "Podcasts",
                        "Subscriber help",
                        "London desk",
                      ],
                },
              ] as const
            ).map((col) => (
              <div key={col.title.en} className="min-w-0 space-y-2">
                <div
                  style={{ color: "var(--ecn-primary-ink)" }}
                  className="text-[11px] font-bold tracking-[0.08em] uppercase"
                >
                  {isZh ? col.title.zh : col.title.en}
                </div>
                <ul className="space-y-1.5 text-[12px]">
                  {col.items.map((label) => (
                    <li key={label} style={{ color: "var(--ecn-ink-secondary)" }}>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ borderTopColor: "var(--ecn-border)", color: "var(--ecn-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-[11px]"
          >
            <span>
              {isZh
                ? "© 2026 每周评论周刊有限公司 · 伦敦威斯敏斯特出版 · 1843 年创刊"
                : "© 2026 The Weekly Ledger Limited · Published in London since 1843"}
            </span>
            <span style={{ fontFamily: "var(--ecn-font-mono)" }} className="ecn-tabular">
              VOL. 441 · NO. 9418
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
