import {
  Bookmark,
  BookOpen,
  Check,
  FileText,
  Filter,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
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
} from "../primitives";

type DeskSector = "all" | "sovereign" | "fx" | "energy" | "banking";

interface BriefingMemo {
  id: string;
  code: string;
  sector: Exclude<DeskSector, "all">;
  region: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  metricLabel: string;
  metricValue: string;
  delta: string;
  positive: boolean;
  published: string;
  analyst: { zh: string; en: string };
}

const BRIEFINGS: BriefingMemo[] = [
  {
    id: "br-01",
    code: "ML-2611-A",
    sector: "sovereign",
    region: { zh: "英国 · 伦敦", en: "UK · London" },
    title: {
      zh: "英国债务管理局四季发债计划：长端金边债久期供给评估",
      en: "DMO Q4 issuance schedule: long-dated Gilt duration absorption review",
    },
    excerpt: {
      zh: "通胀挂钩债占比维持 18%，固定收益养老金买盘预计吸收超过六成三十年期新增发行。",
      en: "Linker share holds at 18% while defined-benefit pension desks absorb over 60% of 30-year supply.",
    },
    metricLabel: "UK 30Y",
    metricValue: "4.68%",
    delta: "-3.4 bps",
    positive: true,
    published: "06:35 GMT",
    analyst: { zh: "林澈 · 固收研究组", en: "Che Lin · Rates Desk" },
  },
  {
    id: "br-02",
    code: "ML-2611-B",
    sector: "fx",
    region: { zh: "日本 · 东京", en: "Japan · Tokyo" },
    title: {
      zh: "美元兑日元逼近关键技术位，东京外汇期权隐含波动率抬头",
      en: "USD/JPY approaches key policy zone as 1-month implied volatility firms",
    },
    excerpt: {
      zh: "出口商远期结汇订单在 153.50 附近密集挂单，缓解单边贬值压力并推升风险逆转溢价。",
      en: "Exporter forward hedging clusters near 153.50, tempering one-way momentum and lifting risk reversals.",
    },
    metricLabel: "USD/JPY 1M IV",
    metricValue: "10.42%",
    delta: "+0.85 pts",
    positive: false,
    published: "05:50 GMT",
    analyst: { zh: "Kenji Sato · 外汇策略", en: "Kenji Sato · FX Strategy" },
  },
  {
    id: "br-03",
    code: "ML-2611-C",
    sector: "energy",
    region: { zh: "欧洲 · 鹿特丹", en: "Europe · Rotterdam" },
    title: {
      zh: "北欧水电蓄水率回升至五年均值上方，TTF 冬季天然气溢价收窄",
      en: "Nordic hydro reservoirs exceed 5-year mean, trimming TTF winter premium",
    },
    excerpt: {
      zh: "德国工业电力日内波动收窄 14%，化工与钢铁企业逐步锁定 2027 年一季度远期电价。",
      en: "German intraday power swings narrow 14% as chemicals and steel buyers lock Q1 2027 baseload hedges.",
    },
    metricLabel: "TTF FRONT",
    metricValue: "€37.40",
    delta: "-2.10%",
    positive: true,
    published: "05:10 GMT",
    analyst: { zh: "Helena Lind · 能源商品", en: "Helena Lind · Commodities" },
  },
  {
    id: "br-04",
    code: "ML-2611-D",
    sector: "banking",
    region: { zh: "欧元区 · 法兰克福", en: "Eurozone · Frankfurt" },
    title: {
      zh: "欧洲大型银行净息差见顶后的财富管理费率转型测算",
      en: "European bank fee-income pivot as net interest margins normalize",
    },
    excerpt: {
      zh: "六家核心零售与企业银行在资本充足率 14.2% 的基础上，提高股份回购与分红指引。",
      en: "Six core universal lenders raise buyback guidance atop a 14.2% average CET1 capital buffer.",
    },
    metricLabel: "EURO BANKS",
    metricValue: "154.8",
    delta: "+1.18%",
    positive: true,
    published: "04:42 GMT",
    analyst: { zh: "Clara Lindholm · 金融组", en: "Clara Lindholm · Banking" },
  },
  {
    id: "br-05",
    code: "ML-2611-E",
    sector: "sovereign",
    region: { zh: "美国 · 纽约", en: "US · New York" },
    title: {
      zh: "美债 2s10s 期限利差连续两周走阔，一级交易商库存压力观察",
      en: "US 2s10s spread widens for second week amid primary dealer inventory watch",
    },
    excerpt: {
      zh: "财政部中长期续发拍卖投标倍数维持 2.52 倍，海外官方账户间接获配比例保持稳健。",
      en: "Treasury refunding auctions print a steady 2.52x bid-to-cover with resilient indirect official demand.",
    },
    metricLabel: "US 2s10s",
    metricValue: "+28.4 bps",
    delta: "+4.6 bps",
    positive: false,
    published: "04:05 GMT",
    analyst: { zh: "Eleanor Vance · 华尔街", en: "Eleanor Vance · New York" },
  },
];

export default function FinancialTimesWorkspaceExample({ locale = "zh" }: { locale?: FtoLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [sector, setSector] = React.useState<DeskSector>("all");
  const [savedOnly, setSavedOnly] = React.useState(false);
  const [savedIds, setSavedIds] = React.useState<string[]>(["br-01", "br-04"]);
  const [selectedId, setSelectedId] = React.useState<string>("br-01");

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const resetFilters = () => {
    setQuery("");
    setSector("all");
    setSavedOnly(false);
  };

  const filteredBriefings = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return BRIEFINGS.filter((b) => {
      if (sector !== "all" && b.sector !== sector) return false;
      if (savedOnly && !savedIds.includes(b.id)) return false;
      if (!q) return true;
      const hay =
        `${b.code} ${b.title.zh} ${b.title.en} ${b.excerpt.zh} ${b.excerpt.en} ${b.region.zh} ${b.region.en} ${b.metricLabel}`.toLowerCase();
      return hay.includes(q);
    });
  }, [query, sector, savedOnly, savedIds]);

  const activeMemo =
    filteredBriefings.find((b) => b.id === selectedId) ?? filteredBriefings[0] ?? null;

  const sectorTabs: { id: DeskSector; label: { zh: string; en: string } }[] = [
    { id: "all", label: { zh: "全部板块", en: "All Desks" } },
    { id: "sovereign", label: { zh: "主权债", en: "Sovereign Debt" } },
    { id: "fx", label: { zh: "外汇利率", en: "FX & Rates" } },
    { id: "energy", label: { zh: "能源商品", en: "Energy" } },
    { id: "banking", label: { zh: "银行信贷", en: "Banking" } },
  ];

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
        editionLabel={isZh ? "机构研究工作台 · MARKETS DESK" : "INSTITUTIONAL MARKETS DESK"}
        rightSlot={
          <span className="fto-tabular text-[11px] font-semibold">
            {isZh ? `已存档 ${savedIds.length} 份研报` : `${savedIds.length} SAVED MEMOS`}
          </span>
        }
      />

      {/* Compact Watchlist Tape */}
      <div
        style={{
          backgroundColor: "var(--fto-bg-tint)",
          borderColor: "var(--fto-border-strong)",
        }}
        className="border-b"
      >
        <div className="mx-auto grid max-w-6xl grid-cols-2 sm:grid-cols-3 lg:grid-cols-6">
          {FTO_MARKET_QUOTES.map((q) => (
            <FtoTickerChip key={q.symbol} quote={q} locale={locale} />
          ))}
        </div>
      </div>

      <main className="mx-auto max-w-6xl space-y-6 px-4 pt-7 sm:px-6">
        {/* Desk Filter Bar */}
        <FtoCard surface="tint" topRule="ink" className="space-y-4 p-4 sm:p-5">
          <div className="flex flex-col justify-between gap-3 md:flex-row md:items-center">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <FtoKicker tone="claret">{isZh ? "研报档案" : "RESEARCH ARCHIVE"}</FtoKicker>
                <span
                  style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                  className="fto-tabular text-xs"
                >
                  {isZh
                    ? `共 ${filteredBriefings.length} / ${BRIEFINGS.length} 条记录`
                    : `${filteredBriefings.length} OF ${BRIEFINGS.length} BRIEFS`}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="mt-1 text-2xl font-bold tracking-[-0.02em]"
              >
                {isZh ? "全球资本市场每日简报台" : "Global Capital Markets Briefing Desk"}
              </h1>
            </div>

            {/* Search Input */}
            <div className="relative w-full md:w-72">
              <label htmlFor="fto-desk-search" className="sr-only">
                {isZh ? "搜索研报标题、地区或代码" : "Search briefings by title, region, or code"}
              </label>
              <FtoIcon
                icon={Search}
                size="sm"
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--fto-ink-muted)]"
              />
              <input
                id="fto-desk-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "筛选债市、日元、TTF 或编号..." : "Filter Gilts, JPY, TTF, code..."
                }
                style={{
                  backgroundColor: "var(--fto-bg-white)",
                  borderColor: "var(--fto-border-strong)",
                  color: "var(--fto-ink-strong)",
                  borderRadius: "var(--fto-radius-none)",
                }}
                className="fto-input-ring w-full border py-2 pr-3 pl-9 text-xs outline-none placeholder:text-[var(--fto-ink-muted)]"
              />
            </div>
          </div>

          {/* Sector Tabs & Saved Toggle */}
          <div
            style={{ borderColor: "var(--fto-border-strong)" }}
            className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--fto-ink-muted)" }}
                className="mr-1 inline-flex items-center gap-1 text-[11px] font-bold uppercase"
              >
                <FtoIcon icon={SlidersHorizontal} size="xs" />
                {isZh ? "板块" : "Desk"}
              </span>
              {sectorTabs.map((tab) => {
                const active = sector === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setSector(tab.id)}
                    style={{
                      backgroundColor: active ? "var(--fto-teal)" : "var(--fto-bg-card)",
                      color: active ? "var(--fto-ink-on-teal)" : "var(--fto-ink-strong)",
                      borderColor: active ? "var(--fto-teal)" : "var(--fto-border-strong)",
                    }}
                    className="fto-press-motion cursor-pointer border px-2.5 py-1 text-xs font-semibold focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                  >
                    {isZh ? tab.label.zh : tab.label.en}
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FtoButton
                variant={savedOnly ? "claret" : "outline"}
                size="sm"
                onClick={() => setSavedOnly((v) => !v)}
              >
                <FtoIcon icon={Bookmark} size="xs" />
                <span>
                  {savedOnly
                    ? isZh
                      ? `仅看已收藏 (${savedIds.length})`
                      : `Saved Only (${savedIds.length})`
                    : isZh
                      ? `我的收藏 (${savedIds.length})`
                      : `Saved (${savedIds.length})`}
                </span>
              </FtoButton>

              {query || sector !== "all" || savedOnly ? (
                <FtoButton variant="ghost" size="sm" onClick={resetFilters}>
                  <FtoIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "清空筛选" : "Reset"}</span>
                </FtoButton>
              ) : null}
            </div>
          </div>
        </FtoCard>

        {/* Empty State Recovery vs Active Split Workbench */}
        {filteredBriefings.length === 0 ? (
          <FtoCard surface="card" topRule="claret" className="p-8 text-center sm:p-10">
            <div className="mx-auto max-w-md space-y-3">
              <div
                style={{
                  backgroundColor: "var(--fto-bg-tint)",
                  borderColor: "var(--fto-border-strong)",
                  color: "var(--fto-claret)",
                }}
                className="mx-auto inline-flex h-11 w-11 items-center justify-center border"
              >
                <FtoIcon icon={Filter} size="md" />
              </div>
              <h2
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-xl font-bold"
              >
                {isZh ? "未找到匹配的金融研报" : "No Market Briefings Match Your Desk Filters"}
              </h2>
              <p
                style={{
                  fontFamily: "var(--fto-font-body-serif)",
                  color: "var(--fto-ink-secondary)",
                }}
                className="text-sm leading-relaxed"
              >
                {isZh
                  ? `当前筛选条件（${query ? `关键词“${query}”` : "特定板块"}${savedOnly ? " + 仅看收藏" : ""}）下暂无简报。点击下方按钮一键恢复完整伦敦早盘档案。`
                  : `No dispatches match your current criteria (${query ? `query "${query}"` : "selected desk"}${savedOnly ? " + saved only" : ""}). Reset filters below to restore the complete London briefing archive.`}
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
                <FtoButton variant="teal" onClick={resetFilters}>
                  <FtoIcon icon={RotateCcw} size="sm" />
                  <span>{isZh ? "重置全部筛选条件" : "Reset All Desk Filters"}</span>
                </FtoButton>
                {savedOnly ? (
                  <FtoButton variant="outline" onClick={() => setSavedOnly(false)}>
                    <span>{isZh ? "查看全部公开简报" : "Show All Briefings"}</span>
                  </FtoButton>
                ) : null}
              </div>
            </div>
          </FtoCard>
        ) : (
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left List: Filterable Briefing Rows (7 cols) */}
            <div className="min-w-0 space-y-3 lg:col-span-7">
              {filteredBriefings.map((memo) => {
                const isSelected = activeMemo?.id === memo.id;
                const isSaved = savedIds.includes(memo.id);
                return (
                  <article
                    key={memo.id}
                    style={{
                      backgroundColor: isSelected ? "var(--fto-bg-tint)" : "var(--fto-bg-card)",
                      borderColor: isSelected ? "var(--fto-teal)" : "var(--fto-border-strong)",
                      borderLeftWidth: isSelected ? "4px" : "1px",
                    }}
                    className="fto-press-motion min-w-0 border p-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-2">
                        <span
                          style={{
                            color: "var(--fto-ink-muted)",
                            fontFamily: "var(--fto-font-mono)",
                          }}
                          className="fto-tabular text-[11px] font-semibold"
                        >
                          {memo.code}
                        </span>
                        <FtoKicker tone={memo.sector === "sovereign" ? "claret" : "teal"}>
                          {isZh ? memo.region.zh : memo.region.en}
                        </FtoKicker>
                      </div>
                      <span
                        style={{
                          color: memo.positive ? "var(--fto-jade)" : "var(--fto-crimson)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular text-xs font-bold"
                      >
                        {memo.metricLabel}: {memo.metricValue} ({memo.delta})
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedId(memo.id)}
                      className="mt-2 block w-full cursor-pointer text-left focus-visible:outline-none focus-visible:shadow-[var(--fto-shadow-focus)]"
                    >
                      <h2
                        style={{
                          fontFamily: "var(--fto-font-serif)",
                          color: "var(--fto-ink-strong)",
                        }}
                        className="text-lg leading-snug font-bold hover:underline"
                      >
                        {isZh ? memo.title.zh : memo.title.en}
                      </h2>
                    </button>

                    <p
                      style={{
                        fontFamily: "var(--fto-font-body-serif)",
                        color: "var(--fto-ink-secondary)",
                      }}
                      className="mt-1.5 text-[13.5px] leading-relaxed"
                    >
                      {isZh ? memo.excerpt.zh : memo.excerpt.en}
                    </p>

                    <div
                      style={{ borderColor: "var(--fto-border)" }}
                      className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-xs"
                    >
                      <span style={{ color: "var(--fto-ink-muted)" }}>
                        {isZh ? memo.analyst.zh : memo.analyst.en} ·{" "}
                        <span style={{ fontFamily: "var(--fto-font-mono)" }}>{memo.published}</span>
                      </span>
                      <div className="flex items-center gap-2">
                        <FtoButton
                          variant={isSaved ? "teal" : "outline"}
                          size="sm"
                          onClick={() => toggleSave(memo.id)}
                        >
                          <FtoIcon icon={isSaved ? Check : Bookmark} size="xs" />
                          <span>
                            {isSaved ? (isZh ? "已存档" : "Saved") : isZh ? "收藏" : "Save"}
                          </span>
                        </FtoButton>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Right Pane: Selected Memo Inspector (5 cols) */}
            {activeMemo ? (
              <aside className="min-w-0 lg:col-span-5">
                <FtoCard surface="card" topRule="teal" className="sticky top-4 space-y-4 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <FtoKicker tone="teal" solid>
                      {isZh ? "研报速览 · DESK DOSSIER" : "DESK DOSSIER"}
                    </FtoKicker>
                    <span
                      style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                      className="fto-tabular text-xs font-semibold"
                    >
                      {activeMemo.code}
                    </span>
                  </div>

                  <h3
                    style={{
                      fontFamily: "var(--fto-font-serif)",
                      color: "var(--fto-ink-strong)",
                    }}
                    className="text-xl leading-snug font-bold"
                  >
                    {isZh ? activeMemo.title.zh : activeMemo.title.en}
                  </h3>

                  <div
                    style={{
                      backgroundColor: "var(--fto-bg-tint)",
                      borderColor: "var(--fto-border-strong)",
                    }}
                    className="grid grid-cols-2 gap-3 border p-3.5"
                  >
                    <div>
                      <div
                        style={{ color: "var(--fto-ink-muted)" }}
                        className="text-[10px] font-bold tracking-[0.06em] uppercase"
                      >
                        {isZh ? "核心基准指标" : "BENCHMARK METRIC"}
                      </div>
                      <div
                        style={{
                          color: "var(--fto-ink-strong)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular mt-0.5 text-base font-bold"
                      >
                        {activeMemo.metricLabel} · {activeMemo.metricValue}
                      </div>
                    </div>
                    <div>
                      <div
                        style={{ color: "var(--fto-ink-muted)" }}
                        className="text-[10px] font-bold tracking-[0.06em] uppercase"
                      >
                        {isZh ? "日内变动" : "SESSION DELTA"}
                      </div>
                      <div
                        style={{
                          color: activeMemo.positive ? "var(--fto-jade)" : "var(--fto-crimson)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular mt-0.5 text-base font-bold"
                      >
                        {activeMemo.delta}
                      </div>
                    </div>
                  </div>

                  <p
                    style={{
                      fontFamily: "var(--fto-font-body-serif)",
                      color: "var(--fto-ink)",
                    }}
                    className="text-sm leading-relaxed"
                  >
                    {isZh ? activeMemo.excerpt.zh : activeMemo.excerpt.en}
                  </p>

                  <div
                    style={{ borderColor: "var(--fto-border)" }}
                    className="space-y-2 border-t pt-3 text-xs"
                  >
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--fto-ink-muted)" }}>
                        {isZh ? "主笔分析师" : "Lead Analyst"}
                      </span>
                      <span style={{ color: "var(--fto-ink-strong)" }} className="font-semibold">
                        {isZh ? activeMemo.analyst.zh : activeMemo.analyst.en}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--fto-ink-muted)" }}>
                        {isZh ? "覆盖市场" : "Desk Coverage"}
                      </span>
                      <span style={{ color: "var(--fto-ink-strong)" }} className="font-semibold">
                        {isZh ? activeMemo.region.zh : activeMemo.region.en}
                      </span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span style={{ color: "var(--fto-ink-muted)" }}>
                        {isZh ? "发布时间" : "Wire Timestamp"}
                      </span>
                      <span
                        style={{
                          color: "var(--fto-ink-strong)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular font-semibold"
                      >
                        {activeMemo.published}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <FtoButton
                      variant="teal"
                      size="sm"
                      className="flex-1"
                      onClick={() => toggleSave(activeMemo.id)}
                    >
                      <FtoIcon icon={BookOpen} size="xs" />
                      <span>
                        {savedIds.includes(activeMemo.id)
                          ? isZh
                            ? "已加入个人简报夹"
                            : "In Reading Portfolio"
                          : isZh
                            ? "加入个人简报夹"
                            : "Add to Portfolio"}
                      </span>
                    </FtoButton>
                    <FtoButton variant="outline" size="sm" onClick={() => setQuery("")}>
                      <FtoIcon icon={FileText} size="xs" />
                      <span>{isZh ? "显示全部研报" : "All Briefings"}</span>
                    </FtoButton>
                  </div>
                </FtoCard>
              </aside>
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
