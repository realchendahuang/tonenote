import { Activity, AlertTriangle, MessageSquare, Radio, Send, TrendingUp } from "lucide-react";
import * as React from "react";
import {
  BbgBadge,
  BbgButton,
  BbgIcon,
  BbgInput,
  BbgPanel,
  BbgTabs,
  BbgYieldCurveChart,
  QuantWireMark,
  type BbgLocale,
} from "../primitives";

type WireCategory = "ALL" | "MACRO" | "RATES" | "EQUITY" | "ALERT";

interface WireStory {
  id: string;
  time: string;
  category: Exclude<WireCategory, "ALL">;
  ticker: string;
  impact: "POS" | "NEG" | "NEU";
  headline: { zh: string; en: string };
  brief: { zh: string; en: string };
  deskMetric: string;
}

const WIRE_STORIES: WireStory[] = [
  {
    id: "w1",
    time: "16:41:52",
    category: "RATES",
    ticker: "US10Y",
    impact: "POS",
    headline: {
      zh: "【闪讯】美国 10 年期国债拍卖投标倍数升至 2.64x，海外买盘创年内新高",
      en: "FLASH: US 10Y Treasury auction bid-to-cover hits 2.64x; indirect demand surges",
    },
    brief: {
      zh: "拍卖截标收益率较发行前市场低 1.8 个基点，2s10s 曲线迅速走陡至 +18.4bp，机构久期空头回补明显。",
      en: "Auction stopped through WI by 1.8 bps; 2s10s steepened cleanly to +18.4 bps as systematic shorts covered duration.",
    },
    deskMetric: "US10Y 4.286% (-2.4bp)",
  },
  {
    id: "w2",
    time: "16:38:14",
    category: "EQUITY",
    ticker: "NVQ",
    impact: "POS",
    headline: {
      zh: "算脉微电子（NVQ）数据中心互联芯片季度出货量超一致预期 14%",
      en: "NeuroVec Silicon (NVQ) datacenter interconnect shipments beat street consensus by 14%",
    },
    brief: {
      zh: "暗池大宗买盘连续三笔突破 180 万股，期权隐含波动率维持低位，量化动量因子权重上调。",
      en: "Three consecutive dark-pool blocks cleared 1.8M shares while front-month IV remained compressed.",
    },
    deskMetric: "NVQ 142.86 (+2.84%)",
  },
  {
    id: "w3",
    time: "16:31:09",
    category: "ALERT",
    ticker: "CL1",
    impact: "NEG",
    headline: {
      zh: "【风控预警】WTI 原油主力合约 5 分钟成交量飙升 3.2σ，跌破 70.00 整数位",
      en: "RISK ALERT: WTI Crude front-month volume spikes 3.2σ as bids break below 70.00 handle",
    },
    brief: {
      zh: "CTA 趋势策略触发止损卖单，能源板块 ETF 同步走弱；建议复核大宗商品组合 Gamma 敞口。",
      en: "CTA trend models tripped stop-loss levels; review energy desk delta-gamma limits immediately.",
    },
    deskMetric: "CL1 69.44 (-1.25%)",
  },
  {
    id: "w4",
    time: "16:22:45",
    category: "MACRO",
    ticker: "EURUSD",
    impact: "NEU",
    headline: {
      zh: "欧洲央行流动性报告：隔夜回购抵押品稀缺指数回落至 18 个月均值",
      en: "ECB Liquidity Review: Overnight repo collateral scarcity eases to 18-month mean",
    },
    brief: {
      zh: "跨境欧元美元基差小幅收窄 1.2bp，法兰克福与伦敦掉期台交投平稳。",
      en: "Cross-currency EUR/USD basis tightened 1.2 bps with orderly two-way flow across LD4 desks.",
    },
    deskMetric: "EURUSD 1.0618 (+0.40%)",
  },
];

interface DeskMessage {
  id: string;
  sender: string;
  desk: string;
  time: string;
  commandRef?: string;
  body: string;
}

export default function BloombergQuantContent({ locale = "zh" }: { locale?: BbgLocale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<WireCategory>("ALL");
  const [selectedId, setSelectedId] = React.useState("w1");
  const [draft, setDraft] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | undefined>(undefined);
  const [messages, setMessages] = React.useState<DeskMessage[]>([
    {
      id: "m1",
      sender: "LIN.Z (NY4)",
      desk: "RATES-DESK",
      time: "16:41:58",
      commandRef: "US10Y YCRV <GO>",
      body: isZh
        ? "10Y 拍卖截标强于预期 -1.8bp，正在把 5s10s 陡峭化仓位止盈 40%。"
        : "10Y stopped through 1.8bp — scaling out 40% of our 5s10s steepener leg here.",
    },
    {
      id: "m2",
      sender: "K.PATEL (LD4)",
      desk: "VOL-ARB",
      time: "16:42:04",
      commandRef: "NVQ DEPTH <GO>",
      body: isZh
        ? "收到。半导体动量因子回撤已修复，NVQ 买一 142.84 挂单厚度充足。"
        : "Copy. Semi momentum factor recovered; NVQ top-of-book bid at 142.84 is deep.",
    },
  ]);

  const filteredStories =
    category === "ALL" ? WIRE_STORIES : WIRE_STORIES.filter((s) => s.category === category);
  const activeStory =
    filteredStories.find((s) => s.id === selectedId) ?? filteredStories[0] ?? WIRE_STORIES[0];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (text.length < 2) {
      setDraftError(
        isZh
          ? "请输入至少 2 个字符的交易台电文或指令。"
          : "ENTER AT LEAST 2 CHARACTERS FOR DESK IB."
      );
      return;
    }
    setDraftError(undefined);
    const detectedCmd = text.match(/\b([A-Z0-9]{2,6})\s*<GO>/i)?.[0]?.toUpperCase();
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${prev.length + 1}`,
        sender: isZh ? "CHEN.Q (HK1)" : "M.CHEN (HK1)",
        desk: "QUANT-PM",
        time: `16:42:${String(15 + prev.length).padStart(2, "0")}`,
        commandRef: detectedCmd,
        body: text,
      },
    ]);
    setDraft("");
  };

  return (
    <div className="bbg-root min-h-full w-full overflow-x-hidden p-3 sm:p-5">
      <div className="mx-auto max-w-7xl space-y-3">
        {/* Top Wire Header */}
        <header
          style={{
            backgroundColor: "var(--bbg-bg-panel)",
            borderColor: "var(--bbg-rule-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <QuantWireMark className="h-6 w-6 shrink-0" />
            <div className="bbg-mono flex flex-wrap items-center gap-2 text-xs font-bold tracking-[0.08em] uppercase">
              <span>{isZh ? "实时快讯电报与交易台专线" : "REAL-TIME MARKET WIRE & DESK IB"}</span>
              <BbgBadge tone="amber">TOP / IB &lt;GO&gt;</BbgBadge>
            </div>
          </div>
          <div className="bbg-mono flex items-center gap-2 text-[10px] text-[var(--bbg-bid-text)]">
            <BbgIcon icon={Radio} size="xs" />
            <span>{isZh ? "电报流同步中 · 0 丢包" : "WIRE STREAM SYNCED · 0 DROPS"}</span>
          </div>
        </header>

        {/* Split Wire + Desk IB Layout */}
        <div className="grid grid-cols-1 gap-3 lg:grid-cols-12">
          {/* Left: Market News Wire & Selected Story Analytics */}
          <div className="min-w-0 space-y-3 lg:col-span-7">
            <BbgPanel
              code="QW 301"
              title={isZh ? "实时金融电报流 (TOP)" : "LIVE MARKET WIRE (TOP)"}
              rightSlot={
                <BbgTabs
                  value={category}
                  onChange={setCategory}
                  items={[
                    { id: "ALL", label: isZh ? "全部" : "ALL" },
                    { id: "RATES", label: isZh ? "利率" : "RATES" },
                    { id: "EQUITY", label: isZh ? "股票" : "EQ" },
                    { id: "MACRO", label: isZh ? "宏观" : "MACRO" },
                    { id: "ALERT", label: isZh ? "风控" : "ALERT" },
                  ]}
                  className="border-b-0"
                />
              }
              bodyClassName="p-0"
            >
              <div className="divide-y divide-[var(--bbg-rule)]">
                {filteredStories.map((story) => {
                  const isSel = story.id === activeStory.id;
                  return (
                    <button
                      key={story.id}
                      type="button"
                      onClick={() => setSelectedId(story.id)}
                      style={{
                        backgroundColor: isSel ? "var(--bbg-amber-soft)" : undefined,
                      }}
                      className="bbg-transition flex w-full cursor-pointer items-start gap-2.5 px-3 py-2.5 text-left hover:bg-[var(--bbg-bg-hover)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--bbg-amber)]"
                    >
                      <span className="bbg-mono shrink-0 pt-0.5 text-[10px] text-[var(--bbg-ink-muted)]">
                        {story.time}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <BbgBadge
                            tone={
                              story.category === "ALERT"
                                ? "ask"
                                : story.impact === "POS"
                                  ? "bid"
                                  : "amber"
                            }
                          >
                            {story.category}
                          </BbgBadge>
                          <span className="bbg-mono text-[10px] font-bold text-[var(--bbg-amber-text)]">
                            {story.ticker}
                          </span>
                          <span className="bbg-mono text-[10px] text-[var(--bbg-cyan-text)]">
                            {story.deskMetric}
                          </span>
                        </div>
                        <div className="mt-1 text-xs font-semibold leading-snug text-[var(--bbg-ink)]">
                          {isZh ? story.headline.zh : story.headline.en}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </BbgPanel>

            {/* Selected Story Detail + Embedded Yield Curve Telemetry */}
            <BbgPanel
              code={`BRIEF · ${activeStory.ticker}`}
              title={isZh ? "电报深度拆解与曲线遥测" : "WIRE DISPATCH & CURVE TELEMETRY"}
              accentHeader
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="text-sm font-bold text-[var(--bbg-ink)]">
                    {isZh ? activeStory.headline.zh : activeStory.headline.en}
                  </h2>
                  <BbgBadge
                    tone={
                      activeStory.impact === "POS"
                        ? "bid"
                        : activeStory.impact === "NEG"
                          ? "ask"
                          : "cyan"
                    }
                  >
                    <BbgIcon
                      icon={activeStory.impact === "NEG" ? AlertTriangle : TrendingUp}
                      size="xs"
                    />
                    <span>{activeStory.deskMetric}</span>
                  </BbgBadge>
                </div>
                <p className="text-xs leading-relaxed text-[var(--bbg-ink-secondary)]">
                  {isZh ? activeStory.brief.zh : activeStory.brief.en}
                </p>
                <BbgYieldCurveChart locale={locale} />
              </div>
            </BbgPanel>
          </div>

          {/* Right: Quant Desk Instant Messaging (IB Chat) */}
          <BbgPanel
            code="IB #04"
            title={isZh ? "量化交易台专线 (DESK IB)" : "QUANT DESK INSTANT CHAT (IB)"}
            rightSlot={
              <BbgBadge tone="bid">
                <BbgIcon icon={Activity} size="xs" />
                <span>3 {isZh ? "在线" : "ONLINE"}</span>
              </BbgBadge>
            }
            className="flex flex-col lg:col-span-5"
            bodyClassName="flex flex-1 flex-col justify-between gap-3"
          >
            <div className="space-y-2.5">
              {messages.map((msg) => (
                <article
                  key={msg.id}
                  style={{
                    backgroundColor: "var(--bbg-bg-surface)",
                    borderColor: "var(--bbg-rule)",
                  }}
                  className="border p-2.5"
                >
                  <div className="bbg-mono flex flex-wrap items-center justify-between gap-2 text-[10px]">
                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[var(--bbg-amber-text)]">{msg.sender}</span>
                      <span className="text-[var(--bbg-ink-muted)]">[{msg.desk}]</span>
                    </div>
                    <span className="text-[var(--bbg-ink-muted)]">{msg.time}</span>
                  </div>
                  {msg.commandRef ? (
                    <div className="mt-1.5">
                      <BbgBadge tone="cyan">{msg.commandRef}</BbgBadge>
                    </div>
                  ) : null}
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--bbg-ink)]">{msg.body}</p>
                </article>
              ))}
            </div>

            <form
              onSubmit={handleSend}
              style={{ borderColor: "var(--bbg-rule)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="bbg-mono text-[10px] uppercase text-[var(--bbg-ink-muted)]">
                  {isZh ? "快速引用:" : "INSERT:"}
                </span>
                {["US10Y <GO>", "NVQ <GO>", "CL1 <GO>"].map((tag) => (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => setDraft((prev) => `${prev ? `${prev} ` : ""}${tag} `)}
                    style={{
                      backgroundColor: "var(--bbg-key-bg)",
                      borderColor: "var(--bbg-key-border)",
                    }}
                    className="bbg-mono cursor-pointer border px-1.5 py-0.5 text-[10px] font-semibold text-[var(--bbg-amber-text)] hover:border-[var(--bbg-amber)]"
                  >
                    + {tag}
                  </button>
                ))}
              </div>

              <BbgInput
                label={isZh ? "发送交易台电文" : "SEND DESK DISPATCH"}
                prefixCode="IB>"
                mono={false}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                error={draftError}
                placeholder={
                  isZh
                    ? "输入协作指令，例如：US10Y <GO> 关注 4.28 买盘支撑..."
                    : "Type desk note, e.g. US10Y <GO> watch 4.28 bid support..."
                }
              />

              <BbgButton type="submit" variant="go" className="w-full">
                <BbgIcon icon={Send} size="xs" />
                <span>{isZh ? "发送至专线频道 <GO>" : "DISPATCH TO IB ROOM <GO>"}</span>
              </BbgButton>

              <div className="bbg-mono flex items-center gap-1.5 text-[10px] text-[var(--bbg-ink-muted)]">
                <BbgIcon icon={MessageSquare} size="xs" />
                <span>
                  {isZh
                    ? "所有交易台通信已开启合规留痕与时间戳签名。"
                    : "All desk IB logs are archived with microsecond compliance timestamps."}
                </span>
              </div>
            </form>
          </BbgPanel>
        </div>
      </div>
    </div>
  );
}
