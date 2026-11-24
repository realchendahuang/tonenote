import {
  ArrowRight,
  Bookmark,
  Clock,
  Globe,
  Headphones,
  Pause,
  Play,
  Radio,
  Share2,
} from "lucide-react";
import * as React from "react";
import {
  ChronicleMasthead,
  NytAlert,
  NytBadge,
  NytButton,
  NytDeskTabs,
  NytDoubleRule,
  NytIcon,
  NytSectionHeader,
} from "../primitives";

type FrontDesk = "all" | "politics" | "metro" | "data" | "opinion";

interface BroadsheetStory {
  id: string;
  desk: Exclude<FrontDesk, "all">;
  kicker: { zh: string; en: string };
  headline: { zh: string; en: string };
  summary: { zh: string; en: string };
  byline: { zh: string; en: string };
  readMin: number;
  isLive?: boolean;
  isOpinion?: boolean;
}

const LEAD_BULLETS = [
  {
    id: "lb1",
    time: "2m",
    zh: "哈德逊河谷三大郊区县提前邮寄选票清点达 91%，公共交通增税案支持率领先 3.4 个百分点。",
    en: "Three Hudson Valley suburban counties reach 91% mail-in count; regional transit levy leads by 3.4 points.",
  },
  {
    id: "lb2",
    time: "14m",
    zh: "市议会预算委员会发布跨城轨隧道十年融资修正案，州府承诺补足 18 亿美元缺口。",
    en: "City Council budget panel releases ten-year rail tunnel financing amendment with $1.8B state backstop.",
  },
  {
    id: "lb3",
    time: "29m",
    zh: "数据新闻台模型将州长竞选胜率指针微调至 68% 偏向民盟蓝方，剩余 16% 未计票集中于北部港市。",
    en: "Data Desk model nudges Governor forecast needle to 68% Civic Blue with 16% outstanding in northern port wards.",
  },
];

const FRONT_STORIES: BroadsheetStory[] = [
  {
    id: "rail-corridor",
    desk: "metro",
    kicker: { zh: "大都会 · 基础设施", en: "METRO · INFRASTRUCTURE" },
    headline: {
      zh: "跨港海底轨交扩容敲定夜间贯通方案，通勤早高峰运力拟增四成",
      en: "Harbor Rail Expansion Locks Overnight Tunneling Plan, Aiming for 40% Peak Capacity Gain",
    },
    summary: {
      zh: "经过三轮听证会与独立地质复核，交通局放弃单线停运改造，改用盾构平行掘进以保住每日四十二万跨城通勤客流。",
      en: "Following three public hearings and independent soil audits, transit engineers rejected single-track shutdowns in favor of parallel boring.",
    },
    byline: { zh: "林致远、海伦·帕克 联合报道", en: "By Marcus Lin and Helen Park" },
    readMin: 6,
    isLive: true,
  },
  {
    id: "civic-budget",
    desk: "politics",
    kicker: { zh: "政治 · 地方财政", en: "POLITICS · FISCAL POLICY" },
    headline: {
      zh: "市政债收益率走稳之际，中西部六州联手设立跨区气候保险池",
      en: "As Municipal Yields Steady, Six Midwest States Form Joint Climate Risk Pool",
    },
    summary: {
      zh: "州财政官员希望借助跨流域风险分散机制，将极端洪涝再保险溢价压低至 2021 年水平附近。",
      en: "State treasurers expect pooled watershed underwriting to trim severe-flood reinsurance spreads back toward 2021 levels.",
    },
    byline: { zh: "克莱尔·温斯顿 华盛顿报道", en: "By Claire Winston" },
    readMin: 5,
  },
  {
    id: "precinct-shift",
    desk: "data",
    kicker: { zh: "数据新闻台 · 选民画像", en: "THE DATA DESK · PRECINCTS" },
    headline: {
      zh: "拆解 1,400 个选区票箱：住房可负担性如何改写郊区传统摇摆带",
      en: "Inside 1,400 Precincts: How Housing Costs Realigned the Suburban Swing Belt",
    },
    summary: {
      zh: "交叉比对租金涨幅与分时段投票率显示，首次购房群体在混合居住区的投票率较四年前高出 11.6 个百分点。",
      en: "Cross-referencing rent indices with turnout logs reveals first-time buyers in mixed-zoning wards voted 11.6 points above 2022.",
    },
    byline: { zh: "周明轩、大卫·科恩 数据分析", en: "By Mingxuan Zhou and David Cohen" },
    readMin: 7,
  },
  {
    id: "opinion-libraries",
    desk: "opinion",
    kicker: { zh: "客座专栏 · 城市生活", en: "GUEST ESSAY · CIVIC SPACE" },
    headline: {
      zh: "为什么延长社区图书馆夜间开放时间，是最划算的公共基建投资",
      en: "Why Keeping Neighborhood Libraries Open Past Dusk Is Our Smartest Civic Investment",
    },
    summary: {
      zh: "当商业空间日益按小时计费，灯火通明的公共阅览室正重新成为城市里少数无需消费即可停留的民主客厅。",
      en: "As commercial third places price out casual lingering, lit public reading rooms remain the city's last free civic living room.",
    },
    byline: { zh: "娜奥米·阿尔瓦雷斯", en: "By Naomi Alvarez" },
    readMin: 4,
    isOpinion: true,
  },
  {
    id: "opinion-grid",
    desk: "opinion",
    kicker: { zh: "社论委员会", en: "THE EDITORIAL BOARD" },
    headline: {
      zh: "别让配电网审批积压拖慢清洁电力的最后一公里",
      en: "Permitting Backlogs Must Not Stall the Last Mile of Clean Power",
    },
    summary: {
      zh: "储能与风电项目早已排队等待并网，简化跨州环评时限与公开排队序列刻不容缓。",
      en: "Storage and wind capacity sits ready in interconnection queues; transparent timelines and interstate review reform are overdue.",
    },
    byline: { zh: "大都会纪事报社论委员会", en: "By The Editorial Board" },
    readMin: 5,
    isOpinion: true,
  },
];

export default function NytEditorialLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [desk, setDesk] = React.useState<FrontDesk>("all");
  const [savedIds, setSavedIds] = React.useState<string[]>(["rail-corridor", "precinct-shift"]);
  const [showLiveStrip, setShowLiveStrip] = React.useState(true);
  const [audioPlaying, setAudioPlaying] = React.useState(false);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const newsStories = FRONT_STORIES.filter(
    (s) => !s.isOpinion && (desk === "all" || s.desk === desk)
  );
  const opinionStories = FRONT_STORIES.filter(
    (s) => s.isOpinion && (desk === "all" || desk === "opinion")
  );

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-bg)",
        color: "var(--nyt-ink)",
        fontFamily: "var(--nyt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Subscriber & Audio Strip */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <NytBadge tone="slate">
              {isZh ? "晨间大报版 · 已更新" : "MORNING EDITION · UPDATED"}
            </NytBadge>
            <span
              style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
              className="nyt-tabular text-[11px]"
            >
              {isZh ? `已收藏 ${savedIds.length} 篇` : `${savedIds.length} SAVED`}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NytButton
              variant="default"
              size="sm"
              leftIcon={<NytIcon icon={audioPlaying ? Pause : Play} size="xs" />}
              onClick={() => setAudioPlaying((v) => !v)}
            >
              {audioPlaying
                ? isZh
                  ? "暂停早报音频 03:12"
                  : "Pause Audio 03:12"
                : isZh
                  ? "收听 8 分钟早报"
                  : "Listen · 8 min"}
            </NytButton>
            <NytButton variant="primary" size="sm">
              {isZh ? "订阅数字版" : "Subscribe"}
            </NytButton>
          </div>
        </div>

        {/* Double-Rule Broadsheet Masthead */}
        <ChronicleMasthead
          editionLabel={
            isZh ? "2026年11月23日 星期一 · 纽约大都会版" : "Monday, Nov. 23, 2026 · Today's Paper"
          }
          weatherLabel={isZh ? "晴 12°C · 市政指数 +0.42%" : "54°F CLEAR · MUNI INDEX +0.42%"}
        />

        {/* Authentic Broadsheet Section Navigation Bar */}
        <nav
          aria-label={isZh ? "大报主栏目导航" : "Broadsheet sections"}
          style={{
            borderBottomColor: "var(--nyt-rule-double)",
          }}
          className="nyt-double-rule-bottom flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pb-2.5 text-[12px] font-medium"
        >
          {(
            [
              { id: "us", deskMap: "politics" as FrontDesk, zh: "国内", en: "U.S." },
              { id: "world", deskMap: "all" as FrontDesk, zh: "国际", en: "World" },
              { id: "business", deskMap: "metro" as FrontDesk, zh: "商业与市政", en: "Business" },
              { id: "arts", deskMap: "all" as FrontDesk, zh: "艺文", en: "Arts" },
              { id: "opinion", deskMap: "opinion" as FrontDesk, zh: "评论", en: "Opinion" },
              { id: "upshot", deskMap: "data" as FrontDesk, zh: "数据台", en: "Upshot" },
            ] as const
          ).map((navItem) => {
            const active =
              (navItem.id === "us" && desk === "politics") ||
              (navItem.id === "business" && desk === "metro") ||
              (navItem.id === "opinion" && desk === "opinion") ||
              (navItem.id === "upshot" && desk === "data") ||
              (navItem.id === "world" && desk === "all");
            return (
              <button
                key={navItem.id}
                type="button"
                onClick={() => setDesk(navItem.deskMap)}
                style={{
                  color: active ? "var(--nyt-ink)" : "var(--nyt-ink-secondary)",
                  borderBottomColor: active ? "var(--nyt-ink)" : "transparent",
                }}
                className="nyt-ctrl nyt-focus cursor-pointer border-b-2 pb-0.5 tracking-[0.02em]"
              >
                {isZh ? navItem.zh : navItem.en}
              </button>
            );
          })}
        </nav>

        {/* Desk Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <NytDeskTabs
            ariaLabel={isZh ? "大报版块筛选" : "Broadsheet section filter"}
            value={desk}
            onChange={setDesk}
            tabs={[
              {
                id: "all",
                label: isZh ? "全部头版" : "All Front Page",
                count: FRONT_STORIES.length,
              },
              { id: "politics", label: isZh ? "政治" : "Politics", count: 1 },
              { id: "metro", label: isZh ? "大都会" : "Metro", count: 1 },
              { id: "data", label: isZh ? "数据新闻台" : "Data Desk", count: 1 },
              { id: "opinion", label: isZh ? "评论" : "Opinion", count: 2 },
            ]}
          />
          <NytButton
            variant="ghost"
            size="sm"
            leftIcon={<NytIcon icon={Radio} size="xs" />}
            onClick={() => setShowLiveStrip((v) => !v)}
          >
            {showLiveStrip
              ? isZh
                ? "收起突发快讯条"
                : "Hide Live Strip"
              : isZh
                ? "展开突发快讯条"
                : "Show Live Strip"}
          </NytButton>
        </div>

        {/* Toggleable Live Breaking Ticker */}
        {showLiveStrip ? (
          <NytAlert
            tone="live"
            title={
              isZh
                ? "实时选情快报 · 哈德逊选区开票已过 84%"
                : "LIVE BRIEFING · HUDSON COUNTIES AT 84% IN"
            }
            action={
              <NytButton
                variant="live"
                size="sm"
                leftIcon={<NytIcon icon={ArrowRight} size="xs" />}
              >
                {isZh ? "进入数据台" : "Open Tracker"}
              </NytButton>
            }
          >
            {isZh
              ? "数据新闻台模型维持民盟蓝色 68% 领先预测，剩余 16% 邮寄票预计于今晚 22:30 前完成清点。"
              : "Data Desk model holds 68% Civic Blue forecast as remaining 16% mail-in ballots clear before 10:30 p.m."}
          </NytAlert>
        ) : null}

        {/* Asymmetric Vertical-Hairline Broadsheet Front-Page Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Dominant A1 Package + Secondary News Grid */}
          <div
            style={{ borderColor: "var(--nyt-rule-column)" }}
            className="min-w-0 space-y-6 lg:col-span-8 lg:border-r lg:pr-6"
          >
            {/* A1 Lead Story Package */}
            <article
              style={{ borderBottomColor: "var(--nyt-border)" }}
              className="grid grid-cols-1 gap-5 border-b pb-6 md:grid-cols-12"
            >
              <div className="min-w-0 space-y-3 md:col-span-7">
                <div className="flex flex-wrap items-center gap-2">
                  <NytBadge tone="live" dot>
                    {isZh ? "实时追踪" : "LIVE"}
                  </NytBadge>
                  <span
                    style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                    className="nyt-tabular text-[11px]"
                  >
                    {isZh ? "2 分钟前更新" : "UPDATED 2M AGO"}
                  </span>
                </div>

                <h1 className="nyt-headline text-[26px] font-bold sm:text-[32px]">
                  {isZh
                    ? "郊区邮寄选票收窄乡县优势，大都会州长竞选进入最后清点阶段"
                    : "Suburban Mail-In Tallies Narrow Rural Margin as Governor Race Enters Final Count"}
                </h1>

                <p
                  style={{ color: "var(--nyt-ink-secondary)", fontFamily: "var(--nyt-font-serif)" }}
                  className="text-[15.5px] leading-[1.68]"
                >
                  {isZh
                    ? "随着哈德逊河谷与沿岸通勤带的大批提前选票汇入计票中心，两党选票差缩小至 1.8 个百分点。选务部门称今晚将公布最后三座港市区的完整结果。"
                    : "As early ballots from the Hudson Valley and commuter rail wards arrive at central tabulation halls, the statewide gap narrows to 1.8 points ahead of final northern port releases."}
                </p>

                <ul className="space-y-2 pt-1">
                  {LEAD_BULLETS.map((b) => (
                    <li
                      key={b.id}
                      style={{ borderLeftColor: "var(--nyt-border-strong)" }}
                      className="border-l-2 pl-3 text-[13px] leading-relaxed"
                    >
                      <span
                        style={{ color: "var(--nyt-live-ink)", fontFamily: "var(--nyt-font-mono)" }}
                        className="nyt-tabular mr-1.5 text-[11px] font-bold"
                      >
                        {b.time}
                      </span>
                      <span style={{ color: "var(--nyt-ink-secondary)" }}>
                        {isZh ? b.zh : b.en}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right Side of Lead Package: Crisp Broadsheet Precinct Snapshot */}
              <div
                style={{
                  backgroundColor: "var(--nyt-surface)",
                  borderColor: "var(--nyt-border)",
                }}
                className="flex min-w-0 flex-col justify-between border p-4 md:col-span-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: "var(--nyt-primary-ink)" }}
                      className="text-[11px] font-bold tracking-[0.09em] uppercase"
                    >
                      {isZh ? "数据台即时票数" : "LIVE VOTE SNAPSHOT"}
                    </span>
                    <span
                      style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                      className="nyt-tabular text-[11px]"
                    >
                      84% IN
                    </span>
                  </div>

                  {/* Two-Candidate Split Bar */}
                  <div className="space-y-2.5">
                    <div>
                      <div className="flex items-baseline justify-between text-[13px]">
                        <span className="font-bold">
                          {isZh ? "伊莲·陈（民盟蓝）" : "Elena Chen (Civic Blue)"}
                        </span>
                        <span
                          style={{
                            color: "var(--nyt-party-blue-ink)",
                            fontFamily: "var(--nyt-font-mono)",
                          }}
                          className="nyt-tabular font-bold"
                        >
                          50.9%
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--nyt-surface-elevated)" }}
                        className="mt-1 h-2 w-full"
                      >
                        <div
                          style={{ backgroundColor: "var(--nyt-party-blue)", width: "50.9%" }}
                          className="h-full"
                        />
                      </div>
                      <div
                        style={{
                          color: "var(--nyt-ink-muted)",
                          fontFamily: "var(--nyt-font-mono)",
                        }}
                        className="nyt-tabular mt-0.5 text-[11px]"
                      >
                        1,482,910 {isZh ? "票" : "votes"}
                      </div>
                    </div>

                    <div>
                      <div className="flex items-baseline justify-between text-[13px]">
                        <span className="font-bold">
                          {isZh ? "罗伯特·黑尔（联盟红）" : "Robert Hale (Crimson)"}
                        </span>
                        <span
                          style={{
                            color: "var(--nyt-party-red-ink)",
                            fontFamily: "var(--nyt-font-mono)",
                          }}
                          className="nyt-tabular font-bold"
                        >
                          49.1%
                        </span>
                      </div>
                      <div
                        style={{ backgroundColor: "var(--nyt-surface-elevated)" }}
                        className="mt-1 h-2 w-full"
                      >
                        <div
                          style={{ backgroundColor: "var(--nyt-party-red)", width: "49.1%" }}
                          className="h-full"
                        />
                      </div>
                      <div
                        style={{
                          color: "var(--nyt-ink-muted)",
                          fontFamily: "var(--nyt-font-mono)",
                        }}
                        className="nyt-tabular mt-0.5 text-[11px]"
                      >
                        1,430,440 {isZh ? "票" : "votes"}
                      </div>
                    </div>
                  </div>

                  {/* Upshot-Style Clean Precinct Margin Trajectory SVG */}
                  <div style={{ borderTopColor: "var(--nyt-border)" }} className="border-t pt-3">
                    <div className="mb-1.5 flex items-center justify-between text-[10.5px]">
                      <span
                        style={{ color: "var(--nyt-ink)" }}
                        className="font-bold tracking-[0.04em]"
                      >
                        {isZh
                          ? "近郊选区领先率走势（2018–2026）"
                          : "Suburban margin shift, 2018–26"}
                      </span>
                      <span
                        style={{
                          color: "var(--nyt-party-blue-ink)",
                          fontFamily: "var(--nyt-font-mono)",
                        }}
                        className="nyt-tabular font-semibold"
                      >
                        +3.8 pts
                      </span>
                    </div>
                    <svg
                      viewBox="0 0 260 92"
                      className="h-[88px] w-full"
                      role="img"
                      aria-label={
                        isZh
                          ? "近郊通勤县 2018 至 2026 投票倾向折线图"
                          : "Suburban commuter county vote margin shift from 2018 to 2026"
                      }
                    >
                      {/* Horizontal Hairline Grid */}
                      <line
                        x1="22"
                        y1="14"
                        x2="246"
                        y2="14"
                        stroke="var(--nyt-chart-grid)"
                        strokeWidth="1"
                      />
                      <line
                        x1="22"
                        y1="44"
                        x2="246"
                        y2="44"
                        stroke="var(--nyt-border-strong)"
                        strokeWidth="1"
                        strokeDasharray="3 2"
                      />
                      <line
                        x1="22"
                        y1="74"
                        x2="246"
                        y2="74"
                        stroke="var(--nyt-chart-grid)"
                        strokeWidth="1"
                      />
                      {/* Y-axis micro labels */}
                      <text
                        x="18"
                        y="17"
                        textAnchor="end"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        +6
                      </text>
                      <text
                        x="18"
                        y="47"
                        textAnchor="end"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        0
                      </text>
                      <text
                        x="18"
                        y="77"
                        textAnchor="end"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        -6
                      </text>
                      {/* Rural baseline (muted crimson) */}
                      <polyline
                        fill="none"
                        stroke="var(--nyt-party-red)"
                        strokeWidth="1.6"
                        strokeOpacity="0.72"
                        points="34,54 104,58 174,63 236,61"
                      />
                      {/* Suburban commuter trajectory (Civic Blue) */}
                      <polyline
                        fill="none"
                        stroke="var(--nyt-party-blue)"
                        strokeWidth="2.2"
                        points="34,47 104,39 174,31 236,21"
                      />
                      <circle cx="34" cy="47" r="2.5" fill="var(--nyt-party-blue)" />
                      <circle cx="104" cy="39" r="2.5" fill="var(--nyt-party-blue)" />
                      <circle cx="174" cy="31" r="2.5" fill="var(--nyt-party-blue)" />
                      <circle
                        cx="236"
                        cy="21"
                        r="3.4"
                        fill="var(--nyt-party-blue)"
                        stroke="var(--nyt-surface)"
                        strokeWidth="1.2"
                      />
                      <circle cx="236" cy="61" r="2.6" fill="var(--nyt-party-red)" />
                      {/* Direct Series Labels */}
                      <text
                        x="232"
                        y="12"
                        textAnchor="end"
                        fill="var(--nyt-party-blue-ink)"
                        fontSize="8"
                        fontWeight="700"
                      >
                        {isZh ? "近郊通勤带" : "Suburbs"}
                      </text>
                      <text
                        x="232"
                        y="71"
                        textAnchor="end"
                        fill="var(--nyt-party-red-ink)"
                        fontSize="8"
                        fontWeight="600"
                      >
                        {isZh ? "北部乡县" : "Rural"}
                      </text>
                      {/* X-axis ticks */}
                      <text
                        x="34"
                        y="88"
                        textAnchor="middle"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        2018
                      </text>
                      <text
                        x="104"
                        y="88"
                        textAnchor="middle"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        2020
                      </text>
                      <text
                        x="174"
                        y="88"
                        textAnchor="middle"
                        fill="var(--nyt-chart-axis)"
                        fontSize="8"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        2022
                      </text>
                      <text
                        x="236"
                        y="88"
                        textAnchor="middle"
                        fill="var(--nyt-ink)"
                        fontSize="8"
                        fontWeight="700"
                        fontFamily="var(--nyt-font-mono)"
                      >
                        2026
                      </text>
                    </svg>
                  </div>
                </div>

                <div
                  style={{ borderTopColor: "var(--nyt-border)", color: "var(--nyt-ink-muted)" }}
                  className="mt-4 border-t pt-2.5 text-[11.5px] leading-snug"
                >
                  {isZh
                    ? "数据来源：大都会纪事报选举数据新闻台实时汇总 · 每 90 秒校核。"
                    : "Source: Metropolitan Chronicle Data Desk live tally · verified every 90s."}
                </div>
              </div>
            </article>

            {/* Secondary Multi-Column Reporting Stream */}
            {newsStories.length > 0 ? (
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                {newsStories.map((story, idx) => {
                  const isSaved = savedIds.includes(story.id);
                  return (
                    <article
                      key={story.id}
                      style={{ borderColor: "var(--nyt-rule-column)" }}
                      className={`min-w-0 space-y-2 pb-4 ${
                        idx % 2 === 0 ? "md:border-r md:pr-5" : ""
                      } border-b md:border-b-0`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: "var(--nyt-primary-ink)" }}
                          className="text-[10.5px] font-bold tracking-[0.09em] uppercase"
                        >
                          {isZh ? story.kicker.zh : story.kicker.en}
                        </span>
                        {story.isLive ? (
                          <NytBadge tone="live" dot>
                            LIVE
                          </NytBadge>
                        ) : null}
                      </div>
                      <h3 className="nyt-headline text-[19px] font-bold">
                        {isZh ? story.headline.zh : story.headline.en}
                      </h3>
                      <p
                        style={{
                          color: "var(--nyt-ink-secondary)",
                          fontFamily: "var(--nyt-font-serif)",
                        }}
                        className="text-[14.5px] leading-[1.65]"
                      >
                        {isZh ? story.summary.zh : story.summary.en}
                      </p>
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1.5">
                        <div style={{ color: "var(--nyt-ink-muted)" }} className="text-[11.5px]">
                          <span>{isZh ? story.byline.zh : story.byline.en}</span>
                          <span className="mx-1.5">·</span>
                          <span
                            style={{ fontFamily: "var(--nyt-font-mono)" }}
                            className="nyt-tabular"
                          >
                            {story.readMin} {isZh ? "分钟" : "min"}
                          </span>
                        </div>
                        <NytButton
                          variant={isSaved ? "primary" : "ghost"}
                          size="sm"
                          leftIcon={<NytIcon icon={Bookmark} size="xs" />}
                          onClick={() => toggleSave(story.id)}
                        >
                          {isSaved ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}
                        </NytButton>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div
                style={{ backgroundColor: "var(--nyt-surface)", borderColor: "var(--nyt-border)" }}
                className="border p-5 text-center"
              >
                <p style={{ color: "var(--nyt-ink-secondary)" }} className="text-[13.5px]">
                  {isZh
                    ? "当前仅筛选“评论”版块，右侧栏已展示今日全部专栏与社论。"
                    : "Filtered to Opinion — view all essays and editorial commentary in the right column."}
                </p>
                <div className="mt-3">
                  <NytButton variant="default" size="sm" onClick={() => setDesk("all")}>
                    {isZh ? "恢复全部头版" : "Show All Front Page"}
                  </NytButton>
                </div>
              </div>
            )}
          </div>

          {/* Right 4 Columns: Italic Opinion Column & Daily Audio Briefing */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <NytSectionHeader
              withDoubleRule={false}
              kicker={isZh ? "评论与客座专栏" : "OPINION & ESSAYS"}
              title={isZh ? "今日观点" : "Today's Commentary"}
            />

            <div className="space-y-4">
              {(opinionStories.length > 0
                ? opinionStories
                : FRONT_STORIES.filter((s) => s.isOpinion)
              ).map((item) => {
                const isSaved = savedIds.includes(item.id);
                return (
                  <article
                    key={item.id}
                    style={{ borderBottomColor: "var(--nyt-border)" }}
                    className="space-y-1.5 border-b pb-4"
                  >
                    <div
                      style={{ color: "var(--nyt-ink-muted)" }}
                      className="text-[10.5px] font-bold tracking-[0.08em] uppercase"
                    >
                      {isZh ? item.byline.zh : item.byline.en}
                    </div>
                    <h3
                      style={{ fontFamily: "var(--nyt-font-serif)", color: "var(--nyt-ink)" }}
                      className="text-[18px] leading-[1.22] font-semibold italic"
                    >
                      {isZh ? item.headline.zh : item.headline.en}
                    </h3>
                    <p
                      style={{ color: "var(--nyt-ink-secondary)" }}
                      className="text-[13px] leading-relaxed"
                    >
                      {isZh ? item.summary.zh : item.summary.en}
                    </p>
                    <div className="flex items-center justify-between pt-1">
                      <span
                        style={{
                          color: "var(--nyt-ink-muted)",
                          fontFamily: "var(--nyt-font-mono)",
                        }}
                        className="nyt-tabular flex items-center gap-1 text-[11px]"
                      >
                        <NytIcon icon={Clock} size="xs" />
                        {item.readMin} {isZh ? "分钟读完" : "min read"}
                      </span>
                      <NytButton
                        variant={isSaved ? "ink" : "ghost"}
                        size="sm"
                        onClick={() => toggleSave(item.id)}
                      >
                        {isSaved ? (isZh ? "已存" : "Saved") : isZh ? "收藏" : "Save"}
                      </NytButton>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Audio & Gift-Article Box */}
            <div
              style={{
                backgroundColor: "var(--nyt-surface)",
                borderColor: "var(--nyt-border)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="flex items-center gap-2">
                <NytIcon icon={Headphones} size="sm" />
                <span className="text-[12px] font-bold tracking-[0.07em] uppercase">
                  {isZh ? "早间音频简报" : "THE MORNING AUDIO"}
                </span>
              </div>
              <p
                style={{ color: "var(--nyt-ink-secondary)" }}
                className="text-[12.5px] leading-relaxed"
              >
                {isZh
                  ? "由数据新闻台与市政记者联合录制的 8 分钟晨间速览，支持离线缓存与字幕同步。"
                  : "Eight-minute daily briefing by our Data Desk and Metro reporters with synced transcript."}
              </p>
              <div className="flex flex-wrap gap-2">
                <NytButton
                  variant="ink"
                  size="sm"
                  leftIcon={<NytIcon icon={audioPlaying ? Pause : Play} size="xs" />}
                  onClick={() => setAudioPlaying((v) => !v)}
                >
                  {audioPlaying
                    ? isZh
                      ? "正在播放"
                      : "Playing"
                    : isZh
                      ? "立即收听"
                      : "Play Episode"}
                </NytButton>
                <NytButton
                  variant="default"
                  size="sm"
                  leftIcon={<NytIcon icon={Share2} size="xs" />}
                >
                  {isZh ? "赠阅本文" : "Gift Article"}
                </NytButton>
              </div>
            </div>
          </aside>
        </div>

        <NytDoubleRule />

        {/* Authentic Multi-Column Broadsheet Footer */}
        <footer className="space-y-5 pt-1">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <div
              style={{ fontFamily: "var(--nyt-font-serif)", color: "var(--nyt-ink)" }}
              className="text-[20px] leading-none font-bold tracking-[-0.02em]"
            >
              The Metropolitan Chronicle
            </div>
            <span
              style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
              className="nyt-tabular text-[11px]"
            >
              {isZh ? `当前版块：${desk.toUpperCase()}` : `SECTION: ${desk.toUpperCase()}`}
            </span>
          </div>

          <div
            style={{ borderBottomColor: "var(--nyt-border)" }}
            className="grid grid-cols-2 gap-5 border-b pb-5 text-[12px] sm:grid-cols-4"
          >
            {(
              [
                {
                  heading: { zh: "新闻版块", en: "NEWS" },
                  links: isZh
                    ? ["今日头版", "国内政治", "国际专电", "大都会市政", "气候与能源"]
                    : ["Home Page", "U.S. Politics", "World", "Metro", "Climate"],
                },
                {
                  heading: { zh: "评论专栏", en: "OPINION" },
                  links: isZh
                    ? ["今日社论", "客座评论", "专栏作家", "读者来信", "周日评析"]
                    : ["Today's Opinion", "Guest Essays", "Columnists", "Letters", "Sunday Review"],
                },
                {
                  heading: { zh: "数据与艺文", en: "UPSHOT & ARTS" },
                  links: isZh
                    ? ["选举数据新闻台", "交互图表库", "书评周刊", "建筑与设计", "早间音频简报"]
                    : [
                        "The Data Desk",
                        "Interactive Graphics",
                        "Book Review",
                        "Architecture",
                        "Morning Audio",
                      ],
                },
                {
                  heading: { zh: "订户服务", en: "SUBSCRIBER" },
                  links: isZh
                    ? [
                        "数字全库订阅",
                        "周日纸媒直投",
                        "好友赠阅通道",
                        "1851 历史报库",
                        "编辑部更正记录",
                      ]
                    : [
                        "All-Access Pass",
                        "Sunday Home Delivery",
                        "Gift Articles",
                        "1851 Archive",
                        "Corrections",
                      ],
                },
              ] as const
            ).map((col) => (
              <div key={col.heading.en} className="min-w-0 space-y-2">
                <div
                  style={{ color: "var(--nyt-ink)" }}
                  className="text-[11px] font-bold tracking-[0.08em] uppercase"
                >
                  {isZh ? col.heading.zh : col.heading.en}
                </div>
                <ul className="space-y-1.5">
                  {col.links.map((label) => (
                    <li key={label} style={{ color: "var(--nyt-ink-secondary)" }}>
                      {label}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div
            style={{ color: "var(--nyt-ink-muted)" }}
            className="flex flex-wrap items-center justify-between gap-2 text-[11px]"
          >
            <div className="flex items-center gap-2">
              <NytIcon icon={Globe} size="xs" />
              <span>
                {isZh
                  ? "© 2026 《大都会纪事报》· 1851 年创刊 · 纽约大都会印刷与数字版"
                  : "© 2026 The Metropolitan Chronicle Company · Est. 1851 · New York"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span>{isZh ? "隐私声明" : "Privacy Policy"}</span>
              <span>{isZh ? "订阅条款" : "Terms of Service"}</span>
              <span>{isZh ? "采编准则" : "Standards & Ethics"}</span>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
