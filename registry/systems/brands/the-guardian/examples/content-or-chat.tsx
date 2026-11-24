import {
  AlertCircle,
  Check,
  Clock,
  MessageSquare,
  Pin,
  Radio,
  RefreshCw,
  Send,
  ThumbsUp,
} from "lucide-react";
import * as React from "react";
import {
  CivicDispatchMark,
  GDN_PILLARS,
  GdnButton,
  GdnIcon,
  GdnPillarBadge,
  GdnPillarCard,
  type GdnPillarId,
} from "../primitives";

interface LiveUpdate {
  id: string;
  time: string;
  pillar: GdnPillarId;
  keyEvent?: boolean;
  isReaderQa?: boolean;
  headline: { zh: string; en: string };
  body: { zh: string; en: string };
  quote?: { zh: string; en: string; speaker: string };
  author: string;
  authorRole: { zh: string; en: string };
  helpfulCount: number;
}

const INITIAL_UPDATES: LiveUpdate[] = [
  {
    id: "u-1426",
    time: "14:26 GMT",
    pillar: "news",
    keyEvent: true,
    headline: {
      zh: "九国能源部长正式落笔签署《北海清洁电网条约》",
      en: "Energy ministers from nine North Sea nations formally sign Clean Grid Treaty",
    },
    body: {
      zh: "签字仪式在布鲁塞尔市政大厅完成。协议确认首批 18 吉瓦海上风电高压直流互联通道将于明年 10 月投入试运行，跨境调度电力优先保障冬季居民用电负荷。",
      en: "The signing concluded in Brussels minutes ago. The treaty commits nine coastal states to bring 18GW of offshore HVDC interconnector capacity online by next October, prioritizing winter residential demand.",
    },
    quote: {
      zh: "“任何单一国家都无法独自平抑极端寒潮下的电价波动，今日签署的互联网络将把风能盈余实时送往最需要的城市。”",
      en: '"No single grid can absorb winter price shocks alone. Today\'s interconnectors route surplus offshore wind directly to cities that need it most."',
      speaker: "Minister Clara Lindholm, Joint Summit Chair",
    },
    author: "Eleanor Vance",
    authorRole: { zh: "布鲁塞尔驻地首席记者", en: "Chief Brussels Correspondent" },
    helpfulCount: 142,
  },
  {
    id: "u-1404",
    time: "14:04 GMT",
    pillar: "opinion",
    keyEvent: true,
    headline: {
      zh: "现场解读：监管审计条款为何比投资总额更值得关注",
      en: "Analysis: Why the open-audit clause matters more than the headline investment figure",
    },
    body: {
      zh: "与过去十年的能源协议不同，本次条约第 14 条要求电网运营商按季度公开批发结算差价与拥堵费用。这意味着独立研究者与消费者组织首次能逐项核对账单构成。",
      en: "Unlike prior infrastructure pacts, Article 14 mandates quarterly public disclosure of wholesale settlement spreads and congestion fees—giving consumer watchdogs line-by-line verification for the first time.",
    },
    author: "Marcus Osei",
    authorRole: { zh: "公共政策首席评论员", en: "Senior Public Policy Columnist" },
    helpfulCount: 96,
  },
  {
    id: "u-1338",
    time: "13:38 GMT",
    pillar: "news",
    keyEvent: true,
    headline: {
      zh: "沿海港口城市获批 24 亿英镑海上风电装配与技工培训基金",
      en: "Coastal port authorities awarded £2.4bn offshore assembly and apprenticeship fund",
    },
    body: {
      zh: "财政部随协议公布的配套清单显示，六座传统造船港将改建为海底电缆与换流站装配基地，预计五年内新增 14,500 个长期工程技工岗位。",
      en: "Treasury schedules published alongside the accord confirm six former shipbuilding docks will convert into subsea cable and converter yards, supporting an estimated 14,500 long-term engineering roles.",
    },
    author: "Lin Wei-Chen",
    authorRole: { zh: "伦敦经济与基础设施记者", en: "Economics & Infrastructure Reporter" },
    helpfulCount: 84,
  },
  {
    id: "u-1312",
    time: "13:12 GMT",
    pillar: "culture",
    headline: {
      zh: "旧港工业遗产保护组织回应：历史船坞风貌将在新建换流站旁完整保留",
      en: "Maritime heritage groups welcome pledge to preserve historic dry docks beside new yards",
    },
    body: {
      zh: "多地建筑遗产委员会确认，十九世纪花岗岩干船坞与吊车轨道将列入不可拆除保护名录，与新一代可再生能源基础设施共存。",
      en: "Regional architectural trusts confirmed nineteenth-century granite dry docks and crane tracks remain protected alongside the new converter halls.",
    },
    author: "Hannah Lindqvist",
    authorRole: { zh: "建筑与城市文化记者", en: "Architecture & Urban Culture Desk" },
    helpfulCount: 51,
  },
  {
    id: "u-1250",
    time: "12:50 GMT",
    pillar: "lifestyle",
    keyEvent: true,
    headline: {
      zh: "居民电价计算器：普通三口之家明年冬季预计节省多少取暖开支？",
      en: "Household bill explainer: what does the treaty mean for an average family next winter?",
    },
    body: {
      zh: "独立能源测算模型显示，若海上风电出力维持五年均值，双燃料标准家庭的冬季峰谷电费支出预计下降 9% 至 13%，具体降幅仍取决于各国配网改革进度。",
      en: "Independent consumer models project a 9% to 13% dip in peak winter electricity charges for a typical household, contingent on domestic distribution tariff reforms.",
    },
    author: "Priya Nair",
    authorRole: { zh: "生活与消费者权益编辑", en: "Consumer & Household Editor" },
    helpfulCount: 118,
  },
];

const EXTRA_DISPATCH: LiveUpdate = {
  id: "u-1434",
  time: "14:34 GMT",
  pillar: "news",
  keyEvent: true,
  headline: {
    zh: "最新快讯：独立监管联盟公布首批跨境电价透明度监测面板上线日期",
    en: "Just in: Independent grid regulators set launch date for public cross-border tariff dashboard",
  },
  body: {
    zh: "九国监管机构宣布公开数据接口将于下月 1 日同步开放，任何市民与地方媒体均可实时下载各互联节点的电价与弃风率曲线。",
    en: "Regulators confirmed an open public data feed goes live on the 1st of next month, enabling citizens and local newsrooms to inspect interconnector flows and curtailment live.",
  },
  author: "Eleanor Vance",
  authorRole: { zh: "布鲁塞尔驻地首席记者", en: "Chief Brussels Correspondent" },
  helpfulCount: 19,
};

export default function GuardianLiveBlogExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [updates, setUpdates] = React.useState<LiveUpdate[]>(INITIAL_UPDATES);
  const [filterMode, setFilterMode] = React.useState<"all" | "key" | GdnPillarId>("all");
  const [selectedKeyId, setSelectedKeyId] = React.useState<string | null>(null);
  const [helpfulIds, setHelpfulIds] = React.useState<string[]>([]);
  const [refreshing, setRefreshing] = React.useState(false);
  const [hasPulledExtra, setHasPulledExtra] = React.useState(false);
  const [questionText, setQuestionText] = React.useState("");
  const [questionError, setQuestionError] = React.useState<string | null>(null);
  const [qaSubmitted, setQaSubmitted] = React.useState(false);

  const keyEvents = React.useMemo(() => updates.filter((u) => u.keyEvent), [updates]);

  const visibleUpdates = React.useMemo(() => {
    return updates.filter((u) => {
      if (filterMode === "key") return Boolean(u.keyEvent);
      if (filterMode !== "all") return u.pillar === filterMode;
      return true;
    });
  }, [updates, filterMode]);

  const toggleHelpful = (id: string) => {
    const already = helpfulIds.includes(id);
    setHelpfulIds((prev) => (already ? prev.filter((item) => item !== id) : [...prev, id]));
    setUpdates((prev) =>
      prev.map((u) =>
        u.id === id ? { ...u, helpfulCount: u.helpfulCount + (already ? -1 : 1) } : u
      )
    );
  };

  const handleRefreshWire = () => {
    if (refreshing) return;
    setRefreshing(true);
    window.setTimeout(() => {
      if (!hasPulledExtra) {
        setUpdates((prev) => [EXTRA_DISPATCH, ...prev]);
        setHasPulledExtra(true);
      }
      setRefreshing(false);
    }, 450);
  };

  const handleQuestionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = questionText.trim();
    if (trimmed.length < 6) {
      setQuestionError(
        isZh
          ? "请输入至少 6 个字的提问，以便前线记者核实并回复。"
          : "Please enter a question of at least 6 characters for our live desk."
      );
      return;
    }
    setQuestionError(null);
    const readerEntry: LiveUpdate = {
      id: `qa-${Date.now()}`,
      time: "14:36 GMT",
      pillar: "opinion",
      isReaderQa: true,
      headline: {
        zh: `读者连线提问：${trimmed}`,
        en: `Reader Q&A: ${trimmed}`,
      },
      body: {
        zh: "直播台已收悉并转交布鲁塞尔与伦敦值班记者。根据条约附件三的公开细则，跨国电网运维成本将由各国监管机构独立审计后按季公示。",
        en: "Received by the live desk and routed to Brussels & London correspondents. Under Annex III of the treaty, cross-border maintenance costs undergo independent quarterly audit.",
      },
      author: "Civic Dispatch Live Desk",
      authorRole: { zh: "读者互动值班编辑", en: "Live Q&A Desk Editor" },
      helpfulCount: 1,
    };
    setUpdates((prev) => [readerEntry, ...prev]);
    setQuestionText("");
    setQaSubmitted(true);
    setFilterMode("all");
  };

  const filterPillars: GdnPillarId[] = ["news", "opinion", "culture", "lifestyle"];

  return (
    <div
      style={{
        backgroundColor: "var(--gdn-bg-canvas)",
        color: "var(--gdn-ink)",
        fontFamily: "var(--gdn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Breaking Live Blog Masthead */}
      <header
        style={{ borderTop: "4px solid var(--gdn-pillar-news)" }}
        className="gdn-masthead border-b border-[var(--gdn-border-on-navy)] px-4 py-5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto max-w-6xl space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <CivicDispatchMark className="h-8 w-8" inverted />
              <GdnPillarBadge tone="live" solid live>
                {isZh ? "LIVE 实时电传" : "LIVE BLOG"}
              </GdnPillarBadge>
              <span
                style={{
                  fontFamily: "var(--gdn-font-mono)",
                  color: "var(--gdn-ink-on-navy-muted)",
                }}
                className="gdn-tabular text-xs font-semibold"
              >
                {isZh ? `共 ${updates.length} 条滚动播报` : `${updates.length} dispatches`}
              </span>
            </div>

            <GdnButton variant="yellow" size="sm" loading={refreshing} onClick={handleRefreshWire}>
              {!refreshing ? <GdnIcon icon={RefreshCw} size="xs" /> : null}
              <span>
                {refreshing
                  ? isZh
                    ? "正在拉取电传…"
                    : "Checking wire…"
                  : hasPulledExtra
                    ? isZh
                      ? "已是最新电传"
                      : "Wire up to date"
                    : isZh
                      ? "拉取 1 条新快讯"
                      : "Load 1 new update"}
              </span>
            </GdnButton>
          </div>

          <div className="max-w-4xl space-y-2">
            <h1
              style={{ color: "var(--gdn-ink-on-navy)" }}
              className="gdn-headline text-2xl font-bold sm:text-4xl"
            >
              {isZh
                ? "北海九国清洁电网条约签字与电价改革听证会 — 突发直播"
                : "North Sea clean grid treaty signed & energy tariff hearing — as it happened"}
            </h1>
            <p
              style={{ color: "var(--gdn-ink-on-navy-muted)" }}
              className="text-xs leading-relaxed sm:text-sm"
            >
              {isZh
                ? "前线记者 Eleanor Vance（布鲁塞尔）、Lin Wei-Chen（伦敦）与专栏评论团队实时滚动更新协议文本、市场影响与读者提问。"
                : "Live updates from Eleanor Vance in Brussels, Lin Wei-Chen in London, and our policy desk covering treaty clauses, grid audits, and reader Q&A."}
            </p>
          </div>
        </div>
      </header>

      {/* Main Live Blog Split Grid */}
      <main className="mx-auto max-w-6xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 4 Columns: Pinned Key Events Strip */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
                borderTopColor: "var(--gdn-pillar-news)",
              }}
              className="border border-t-4 p-4 sm:p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                  className="inline-flex items-center gap-1.5 text-lg font-bold"
                >
                  <GdnIcon icon={Pin} size="sm" className="text-[var(--gdn-pillar-news-ink)]" />
                  <span>{isZh ? "核心要闻 · Key Events" : "Key Events"}</span>
                </h2>
                <span
                  style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                  className="gdn-tabular text-[11px] font-semibold"
                >
                  {keyEvents.length}
                </span>
              </div>

              <ol className="divide-y divide-[var(--gdn-border)]">
                {keyEvents.map((ev) => {
                  const pm = GDN_PILLARS[ev.pillar];
                  const active = selectedKeyId === ev.id;
                  return (
                    <li key={ev.id} className="py-2.5 first:pt-1 last:pb-0">
                      <button
                        type="button"
                        onClick={() => {
                          setSelectedKeyId(ev.id);
                          setFilterMode("all");
                        }}
                        style={{
                          backgroundColor: active ? pm.softVar : "transparent",
                        }}
                        className="gdn-control-motion block w-full cursor-pointer p-1.5 text-left hover:bg-[var(--gdn-bg-subtle)]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span
                            style={{ fontFamily: "var(--gdn-font-mono)", color: pm.inkVar }}
                            className="gdn-tabular text-[11px] font-bold"
                          >
                            {ev.time}
                          </span>
                          <span
                            style={{ color: pm.inkVar }}
                            className="text-[10px] font-extrabold uppercase"
                          >
                            {pm.label[locale]}
                          </span>
                        </div>
                        <div
                          style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                          className="mt-1 text-xs leading-snug font-bold"
                        >
                          {ev.headline[locale]}
                        </div>
                      </button>
                    </li>
                  );
                })}
              </ol>
            </section>

            {/* Interactive Reader Q&A Dispatch Box */}
            <section
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
                borderTopColor: "var(--gdn-navy)",
              }}
              className="space-y-3 border border-t-4 p-4 sm:p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                  className="inline-flex items-center gap-1.5 text-base font-bold"
                >
                  <GdnIcon icon={MessageSquare} size="sm" />
                  <span>{isZh ? "向直播记者提问" : "Ask the Live Desk"}</span>
                </h2>
                <GdnPillarBadge tone="navy">Q&A</GdnPillarBadge>
              </div>
              <p style={{ color: "var(--gdn-ink-secondary)" }} className="text-xs leading-relaxed">
                {isZh
                  ? "对电网条约条款或家庭电费测算有疑问？提交问题后将即时进入右侧电传流。"
                  : "Questions about treaty clauses or winter bills? Submit to join the live wire timeline."}
              </p>

              <form onSubmit={handleQuestionSubmit} noValidate className="space-y-2.5">
                <label htmlFor="gdn-qa-input" className="sr-only">
                  {isZh ? "输入你的问题" : "Enter your question"}
                </label>
                <textarea
                  id="gdn-qa-input"
                  rows={3}
                  value={questionText}
                  onChange={(e) => {
                    setQuestionText(e.target.value);
                    if (questionError) setQuestionError(null);
                  }}
                  aria-invalid={questionError ? true : undefined}
                  aria-describedby={questionError ? "gdn-qa-err" : undefined}
                  placeholder={
                    isZh
                      ? "例如：老旧公寓电表是否需要更换才能享受峰谷降价？"
                      : "e.g. Will older apartment meters automatically receive peak-hour savings?"
                  }
                  style={{
                    backgroundColor: "var(--gdn-bg)",
                    borderColor: questionError
                      ? "var(--gdn-border-error)"
                      : "var(--gdn-border-strong)",
                    borderRadius: "var(--gdn-radius-sm)",
                    color: "var(--gdn-ink)",
                  }}
                  className={`gdn-input-field w-full resize-none border p-2.5 text-xs font-medium ${
                    questionError ? "gdn-input-error" : ""
                  }`}
                />
                {questionError ? (
                  <p
                    id="gdn-qa-err"
                    role="alert"
                    style={{ color: "var(--gdn-error-ink)" }}
                    className="inline-flex items-start gap-1.5 text-xs font-bold"
                  >
                    <GdnIcon icon={AlertCircle} size="xs" className="mt-0.5" />
                    <span>{questionError}</span>
                  </p>
                ) : null}
                {qaSubmitted && !questionError ? (
                  <p
                    style={{ color: "var(--gdn-positive-ink)" }}
                    className="inline-flex items-center gap-1.5 text-xs font-bold"
                  >
                    <GdnIcon icon={Check} size="xs" />
                    <span>
                      {isZh
                        ? "问题已发布至实时直播流顶部。"
                        : "Posted to the top of the live timeline."}
                    </span>
                  </p>
                ) : null}
                <GdnButton type="submit" variant="navy" size="sm" className="w-full">
                  <GdnIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送至直播台" : "Send to live desk"}</span>
                </GdnButton>
              </form>
            </section>
          </aside>

          {/* Right 8 Columns: Filter Strip & Timestamped Live Timeline */}
          <section className="min-w-0 space-y-4 lg:col-span-8">
            {/* Filter Controls */}
            <div
              style={{
                backgroundColor: "var(--gdn-bg-card)",
                borderColor: "var(--gdn-border)",
              }}
              className="flex flex-wrap items-center gap-2 border p-3.5"
            >
              <button
                type="button"
                onClick={() => setFilterMode("all")}
                style={{
                  backgroundColor:
                    filterMode === "all" ? "var(--gdn-navy)" : "var(--gdn-bg-subtle)",
                  color:
                    filterMode === "all" ? "var(--gdn-ink-on-navy)" : "var(--gdn-ink-secondary)",
                }}
                className="gdn-control-motion cursor-pointer rounded-full px-3 py-1 text-xs font-bold"
              >
                {isZh ? `全部更新 (${updates.length})` : `All updates (${updates.length})`}
              </button>
              <button
                type="button"
                onClick={() => setFilterMode("key")}
                style={{
                  backgroundColor:
                    filterMode === "key" ? "var(--gdn-pillar-news-fill)" : "var(--gdn-live-soft)",
                  color:
                    filterMode === "key" ? "var(--gdn-pillar-news-on-fill)" : "var(--gdn-live-ink)",
                }}
                className="gdn-control-motion inline-flex cursor-pointer items-center gap-1 rounded-full px-3 py-1 text-xs font-bold"
              >
                <GdnIcon icon={Radio} size="xs" />
                <span>
                  {isZh ? `仅看要闻 (${keyEvents.length})` : `Key events (${keyEvents.length})`}
                </span>
              </button>
              {filterPillars.map((pid) => {
                const p = GDN_PILLARS[pid];
                const active = filterMode === pid;
                return (
                  <button
                    key={pid}
                    type="button"
                    onClick={() => setFilterMode(pid)}
                    style={{
                      backgroundColor: active ? p.fillVar : p.softVar,
                      color: active ? p.onFillVar : p.inkVar,
                    }}
                    className="gdn-control-motion cursor-pointer px-2.5 py-1 text-xs font-bold"
                  >
                    {p.label[locale]}
                  </button>
                );
              })}
            </div>

            {/* Timestamped Wire Cards */}
            <div
              style={{ borderColor: "var(--gdn-border-strong)" }}
              className="space-y-4 border-l-2 pl-4 sm:pl-5"
            >
              {visibleUpdates.map((item) => {
                const pm = GDN_PILLARS[item.pillar];
                const isSelected = selectedKeyId === item.id;
                const voted = helpfulIds.includes(item.id);
                return (
                  <div key={item.id} className="gdn-dispatch-in relative">
                    {/* Timeline Node Dot */}
                    <span
                      aria-hidden="true"
                      style={{
                        backgroundColor: item.keyEvent ? pm.barVar : "var(--gdn-bg-card)",
                        borderColor: pm.barVar,
                      }}
                      className="absolute top-5 -left-[23px] h-3 w-3 rounded-full border-2 sm:-left-[27px]"
                    />

                    <GdnPillarCard
                      pillar={item.pillar}
                      className={`space-y-3 p-4 sm:p-5 ${
                        isSelected ? "ring-2 ring-[var(--gdn-border-focus)]" : ""
                      }`}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--gdn-font-mono)", color: pm.inkVar }}
                            className="gdn-tabular inline-flex items-center gap-1 text-xs font-bold"
                          >
                            <GdnIcon icon={Clock} size="xs" />
                            <span>{item.time}</span>
                          </span>
                          <GdnPillarBadge pillar={item.pillar}>{pm.label[locale]}</GdnPillarBadge>
                          {item.keyEvent ? (
                            <GdnPillarBadge tone="live" solid>
                              {isZh ? "要闻 KEY EVENT" : "KEY EVENT"}
                            </GdnPillarBadge>
                          ) : null}
                          {item.isReaderQa ? (
                            <GdnPillarBadge tone="yellow">
                              {isZh ? "读者连线" : "READER Q&A"}
                            </GdnPillarBadge>
                          ) : null}
                        </div>
                      </div>

                      <h3
                        style={{ color: "var(--gdn-ink)" }}
                        className="gdn-headline text-lg font-bold sm:text-xl"
                      >
                        {item.headline[locale]}
                      </h3>

                      <p
                        style={{ color: "var(--gdn-ink-secondary)" }}
                        className="text-sm leading-relaxed"
                      >
                        {item.body[locale]}
                      </p>

                      {item.quote ? (
                        <blockquote
                          style={{
                            borderLeftColor: pm.barVar,
                            backgroundColor: "var(--gdn-bg-subtle)",
                          }}
                          className="space-y-1.5 border-l-4 px-4 py-3"
                        >
                          <p
                            style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                            className="text-sm leading-relaxed italic"
                          >
                            {item.quote[locale]}
                          </p>
                          <footer
                            style={{ color: "var(--gdn-ink-muted)" }}
                            className="text-[11px] font-bold"
                          >
                            — {item.quote.speaker}
                          </footer>
                        </blockquote>
                      ) : null}

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gdn-border)] pt-3 text-xs">
                        <div className="min-w-0">
                          <span className="font-bold text-[var(--gdn-ink)]">{item.author}</span>
                          <span style={{ color: "var(--gdn-ink-muted)" }} className="ml-2">
                            {item.authorRole[locale]}
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => toggleHelpful(item.id)}
                          style={{
                            backgroundColor: voted ? pm.softVar : "var(--gdn-bg-subtle)",
                            color: voted ? pm.inkVar : "var(--gdn-ink-secondary)",
                          }}
                          className="gdn-control-motion gdn-tabular inline-flex cursor-pointer items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold"
                        >
                          <GdnIcon icon={ThumbsUp} size="xs" />
                          <span>
                            {isZh ? "有帮助" : "Helpful"} ({item.helpfulCount})
                          </span>
                        </button>
                      </div>
                    </GdnPillarCard>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
