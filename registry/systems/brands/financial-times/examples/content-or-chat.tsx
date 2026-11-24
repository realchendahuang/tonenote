import {
  Bookmark,
  Check,
  Headphones,
  MessageSquare,
  Pause,
  Play,
  Send,
  Share2,
} from "lucide-react";
import * as React from "react";
import {
  FtoButton,
  FtoCard,
  FtoIcon,
  FtoKicker,
  FtoMastheadBar,
  type FtoLocale,
} from "../primitives";

type HorizonKey = "today" | "3m" | "1y";
type TenorKey = "2Y" | "5Y" | "10Y" | "30Y";

const TENORS: TenorKey[] = ["2Y", "5Y", "10Y", "30Y"];

const CURVE_DATA: Record<
  HorizonKey,
  {
    label: { zh: string; en: string };
    us: Record<TenorKey, number>;
    uk: Record<TenorKey, number>;
    de: Record<TenorKey, number>;
  }
> = {
  today: {
    label: { zh: "今日盘中", en: "Today Live" },
    us: { "2Y": 4.0, "5Y": 4.12, "10Y": 4.28, "30Y": 4.54 },
    uk: { "2Y": 3.92, "5Y": 4.02, "10Y": 4.16, "30Y": 4.68 },
    de: { "2Y": 2.18, "5Y": 2.29, "10Y": 2.44, "30Y": 2.71 },
  },
  "3m": {
    label: { zh: "三个月前", en: "3 Months Ago" },
    us: { "2Y": 4.22, "5Y": 4.08, "10Y": 4.11, "30Y": 4.35 },
    uk: { "2Y": 4.15, "5Y": 3.98, "10Y": 4.04, "30Y": 4.51 },
    de: { "2Y": 2.41, "5Y": 2.34, "10Y": 2.36, "30Y": 2.58 },
  },
  "1y": {
    label: { zh: "一年前", en: "1 Year Ago" },
    us: { "2Y": 4.68, "5Y": 4.34, "10Y": 4.21, "30Y": 4.38 },
    uk: { "2Y": 4.52, "5Y": 4.18, "10Y": 4.09, "30Y": 4.46 },
    de: { "2Y": 2.86, "5Y": 2.52, "10Y": 2.41, "30Y": 2.61 },
  },
};

const DESK_NOTES = [
  {
    id: 1,
    tag: "[1]",
    title: { zh: "期限溢价（Term Premium）", en: "Term Premium Repricing" },
    body: {
      zh: "纽约联储 ACM 模型显示，10 年期美债期限溢价较去年秋季回升约 38 个基点，反映财政净供给与通胀不确定性补偿。",
      en: "Term premium estimates on 10-year Treasuries have rebuilt roughly 38 bps since last autumn, pricing net fiscal supply and inflation dispersion.",
    },
  },
  {
    id: 2,
    tag: "[2]",
    title: { zh: "2s10s 收益率曲线斜率", en: "2s10s Curve Steepening" },
    body: {
      zh: "当 10 年期国债收益率高于 2 年期时，曲线恢复正斜率（当前美债 +28 bps，德债 +26 bps），通常有利于商业银行传统借短贷长利差。",
      en: "A positive 10Y-minus-2Y slope (currently +28 bps in US Treasuries and +26 bps in Bunds) historically restores traditional bank maturity transformation margins.",
    },
  },
  {
    id: 3,
    tag: "[3]",
    title: { zh: "养老金 LDI 久期对冲", en: "Pension LDI Duration Demand" },
    body: {
      zh: "英国固定收益养老金在利率高于 4.5% 区间持续锁定三十年期金边债，构成长端收益率上行的结构性买盘缓冲。",
      en: "UK defined-benefit schemes steadily lock in 30-year Gilts above 4.50%, forming a structural bid that caps extreme long-end selloffs.",
    },
  },
];

interface ReaderRemark {
  id: string;
  author: string;
  role: { zh: string; en: string };
  text: { zh: string; en: string };
  time: string;
}

const INITIAL_REMARKS: ReaderRemark[] = [
  {
    id: "rem-1",
    author: "H. Lindqvist",
    role: { zh: "斯德哥尔摩固定收益基金经理", en: "Fixed Income PM · Stockholm" },
    text: {
      zh: "德债与英债长端的分化更值得关注：如果欧洲制造业资本开支如期启动，德债 10Y 的定价中枢可能温和上移。",
      en: "The Bund–Gilt divergence at the 10-year belly deserves closer focus: if European industrial capex accelerates, Bund fair value edges higher.",
    },
    time: "06:28 GMT",
  },
  {
    id: "rem-2",
    author: "陈牧之",
    role: { zh: "香港跨市场宏观策略师", en: "Cross-Asset Strategist · Hong Kong" },
    text: {
      zh: "正斜率回归意味着现金类货基不再拥有无风险倒挂红利，机构资金重新回到中久期主权债只是时间问题。",
      en: "Positive curve slopes end the free lunch of inverted cash yields—institutional allocation back into intermediate sovereign duration is already underway.",
    },
    time: "06:14 GMT",
  },
];

// Map yield 1.8%..5.0% into SVG y 145..18
const yForYield = (val: number) => {
  const min = 1.8;
  const max = 5.0;
  const pct = (val - min) / (max - min);
  return Math.round(145 - pct * 127);
};

const xForIdx = (idx: number) => 48 + idx * 88;

const polylinePoints = (series: Record<TenorKey, number>) =>
  TENORS.map((t, i) => `${xForIdx(i)},${yForYield(series[t])}`).join(" ");

export default function FinancialTimesContentExample({ locale = "zh" }: { locale?: FtoLocale }) {
  const isZh = locale === "zh";
  const [horizon, setHorizon] = React.useState<HorizonKey>("today");
  const [selectedTenor, setSelectedTenor] = React.useState<TenorKey>("10Y");
  const [showDe, setShowDe] = React.useState(true);
  const [activeNote, setActiveNote] = React.useState<number>(1);
  const [playingAudio, setPlayingAudio] = React.useState(false);
  const [saved, setSaved] = React.useState(false);
  const [copiedGift, setCopiedGift] = React.useState(false);

  const [remarks, setRemarks] = React.useState<ReaderRemark[]>(INITIAL_REMARKS);
  const [draftRemark, setDraftRemark] = React.useState("");

  const curve = CURVE_DATA[horizon];
  const us2s10s = Math.round((curve.us["10Y"] - curve.us["2Y"]) * 100);
  const uk2s10s = Math.round((curve.uk["10Y"] - curve.uk["2Y"]) * 100);
  const de2s10s = Math.round((curve.de["10Y"] - curve.de["2Y"]) * 100);

  const handlePostRemark = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftRemark.trim();
    if (!cleaned) return;
    setRemarks((prev) => [
      {
        id: `rem-${Date.now()}`,
        author: isZh ? "读者订阅号" : "Subscriber Desk",
        role: { zh: "认证读者", en: "Verified Subscriber" },
        text: { zh: cleaned, en: cleaned },
        time: "JUST NOW",
      },
      ...prev,
    ]);
    setDraftRemark("");
  };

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
        editionLabel={isZh ? "深度专题 · THE BIG READ" : "THE BIG READ · MARKETS ANALYSIS"}
        rightSlot={
          <span className="fto-tabular text-[11px] font-semibold">
            {isZh ? "深度长文 · 8 分钟" : "FEATURE · 8 MIN READ"}
          </span>
        }
      />

      <main className="mx-auto max-w-6xl px-4 pt-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Primary Long-Form Editorial Column (8 cols) */}
          <article className="min-w-0 space-y-6 lg:col-span-8">
            <header
              style={{ borderColor: "var(--fto-border-strong)" }}
              className="space-y-3 border-b pb-5"
            >
              <div className="flex flex-wrap items-center gap-2">
                <FtoKicker tone="claret" solid>
                  {isZh ? "主权债与央行政策" : "SOVEREIGN DEBT & POLICY"}
                </FtoKicker>
                <span
                  style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                  className="fto-tabular text-xs"
                >
                  23 NOV 2026 · LONDON
                </span>
              </div>

              <h1
                style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                className="text-2xl leading-[1.1] font-bold tracking-[-0.02em] sm:text-4xl"
              >
                {isZh
                  ? "告别倒挂时代：欧美主权债收益率曲线陡峭化如何重塑万亿配置逻辑"
                  : "After inversion: how steepening sovereign curves are reshaping trillion-dollar portfolios"}
              </h1>

              <p
                style={{
                  fontFamily: "var(--fto-font-body-serif)",
                  color: "var(--fto-ink-secondary)",
                }}
                className="text-base leading-relaxed sm:text-lg"
              >
                {isZh
                  ? "在经历了近两年的短长端倒挂之后，美债、英债与德债集体回归正斜率。当现金红利褪去，全球养老金与主权基金正在重新为十年期风险定价。"
                  : "Following nearly two years of inverted yield curves, US Treasuries, UK Gilts, and German Bunds have returned to positive slopes—forcing global pensions and asset managers to reprice duration."}
              </p>

              {/* Byline & Editorial Utility Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
                <div className="text-xs">
                  <span style={{ color: "var(--fto-ink-strong)" }} className="font-bold">
                    {isZh ? "林澈、Eleanor Vance" : "Che Lin & Eleanor Vance"}
                  </span>
                  <span style={{ color: "var(--fto-ink-muted)" }}>
                    {" "}
                    · {isZh ? "伦敦与纽约债券记者" : "Bond Correspondents, London & NY"}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <FtoButton
                    variant={playingAudio ? "claret" : "outline"}
                    size="sm"
                    onClick={() => setPlayingAudio((v) => !v)}
                  >
                    <FtoIcon icon={playingAudio ? Pause : Play} size="xs" />
                    <FtoIcon icon={Headphones} size="xs" />
                    <span className="fto-tabular">
                      {playingAudio
                        ? isZh
                          ? "朗读中 01:42 / 08:15"
                          : "Playing 01:42 / 08:15"
                        : isZh
                          ? "收听本文 (8分钟)"
                          : "Listen (8 min)"}
                    </span>
                  </FtoButton>

                  <FtoButton
                    variant={saved ? "teal" : "outline"}
                    size="sm"
                    onClick={() => setSaved((v) => !v)}
                  >
                    <FtoIcon icon={saved ? Check : Bookmark} size="xs" />
                    <span>{saved ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}</span>
                  </FtoButton>

                  <FtoButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setCopiedGift(true);
                      window.setTimeout(() => setCopiedGift(false), 1800);
                    }}
                  >
                    <FtoIcon icon={copiedGift ? Check : Share2} size="xs" />
                    <span>
                      {copiedGift
                        ? isZh
                          ? "赠阅链接已复制"
                          : "Gift Link Copied"
                        : isZh
                          ? "赠阅本文"
                          : "Gift Article"}
                    </span>
                  </FtoButton>
                </div>
              </div>
            </header>

            {/* Opening Broadsheet Prose with Interactive Inline Footnote Triggers */}
            <div
              style={{ fontFamily: "var(--fto-font-body-serif)", color: "var(--fto-ink)" }}
              className="space-y-4 text-[16px] leading-[1.76]"
            >
              <p>
                {isZh ? (
                  <>
                    伦敦金融城清晨六点的债券交易室里，最受关注的不再只是隔夜政策利率的下次降息时点，而是长端
                    <button
                      type="button"
                      onClick={() => setActiveNote(1)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [1] 期限溢价
                    </button>
                    的持续重建。随着欧美财政部披露新一轮中长期国债拍卖计划，长端收益率不再单纯跟随短期央行前瞻指引波动。
                  </>
                ) : (
                  <>
                    On London fixed-income desks at 6am, the focus has shifted beyond the timing of
                    the next overnight rate cut toward the persistent rebuilding of
                    <button
                      type="button"
                      onClick={() => setActiveNote(1)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [1] term premia
                    </button>
                    . As treasuries publish heavier medium- and long-dated auction calendars, long
                    yields no longer move in lockstep with central bank guidance.
                  </>
                )}
              </p>

              <p>
                {isZh ? (
                  <>
                    更具象征意义的变化发生在
                    <button
                      type="button"
                      onClick={() => setActiveNote(2)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [2] 2s10s 斜率
                    </button>
                    指标上。下方交互式收益率曲线实验室对比了美债、英债与德债在今日、三个月前与一年前的期限结构演变：你可以点击不同期限节点，实时核对利差变化。
                  </>
                ) : (
                  <>
                    The clearest structural shift sits in the
                    <button
                      type="button"
                      onClick={() => setActiveNote(2)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [2] 2s10s slope
                    </button>
                    . Use the interactive sovereign curve workbench below to compare US Treasuries,
                    UK Gilts, and German Bunds across today, three months ago, and one year ago.
                  </>
                )}
              </p>
            </div>

            {/* Signature Interactive Mechanic: Multi-Tenor Sovereign Yield Curve Comparator */}
            <FtoCard surface="white" topRule="claret" className="space-y-4 p-4 sm:p-6">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                  <FtoKicker tone="claret">
                    {isZh ? "交互式数据实验室 · 收益率曲线" : "INTERACTIVE DATA LAB · YIELD CURVE"}
                  </FtoKicker>
                  <h2
                    style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                    className="mt-1 text-lg font-bold"
                  >
                    {isZh
                      ? "欧美主权债期限结构对比 (2Y – 30Y)"
                      : "G3 Sovereign Term Structure (2Y – 30Y)"}
                  </h2>
                </div>

                <div className="flex flex-wrap items-center gap-1.5">
                  {(["today", "3m", "1y"] as const).map((hKey) => {
                    const active = horizon === hKey;
                    return (
                      <button
                        key={hKey}
                        type="button"
                        onClick={() => setHorizon(hKey)}
                        style={{
                          backgroundColor: active ? "var(--fto-teal)" : "var(--fto-bg-tint)",
                          color: active ? "var(--fto-ink-on-teal)" : "var(--fto-ink-strong)",
                          borderColor: active ? "var(--fto-teal)" : "var(--fto-border-strong)",
                        }}
                        className="fto-press-motion cursor-pointer border px-2.5 py-1 text-xs font-semibold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                      >
                        {isZh ? CURVE_DATA[hKey].label.zh : CURVE_DATA[hKey].label.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Interactive Sovereign Yield Curve SVG */}
              <div className="overflow-x-auto">
                <svg
                  viewBox="0 0 360 172"
                  className="h-auto w-full min-w-[300px]"
                  role="img"
                  aria-label={
                    isZh ? "主权债2Y至30Y收益率曲线对比图" : "Sovereign 2Y to 30Y yield curve"
                  }
                >
                  {[2.0, 3.0, 4.0, 5.0].map((tick) => {
                    const y = yForYield(tick);
                    return (
                      <g key={tick}>
                        <line
                          x1="38"
                          y1={y}
                          x2="338"
                          y2={y}
                          stroke="var(--fto-border-strong)"
                          strokeWidth="0.75"
                          strokeDasharray="2 2"
                        />
                        <text
                          x="4"
                          y={y + 3}
                          fill="var(--fto-ink-muted)"
                          fontSize="9"
                          fontFamily="var(--fto-font-mono)"
                        >
                          {tick.toFixed(1)}%
                        </text>
                      </g>
                    );
                  })}

                  {/* Active Tenor Vertical Hairline */}
                  <line
                    x1={xForIdx(TENORS.indexOf(selectedTenor))}
                    y1="14"
                    x2={xForIdx(TENORS.indexOf(selectedTenor))}
                    y2="152"
                    stroke="var(--fto-teal)"
                    strokeWidth="1.2"
                    strokeDasharray="3 2"
                  />

                  {/* Curves */}
                  <polyline
                    fill="none"
                    stroke="var(--fto-claret)"
                    strokeWidth="2.4"
                    points={polylinePoints(curve.us)}
                  />
                  <polyline
                    fill="none"
                    stroke="var(--fto-teal)"
                    strokeWidth="2.2"
                    points={polylinePoints(curve.uk)}
                  />
                  {showDe ? (
                    <polyline
                      fill="none"
                      stroke="var(--fto-oxford)"
                      strokeWidth="2"
                      strokeDasharray="5 2.5"
                      points={polylinePoints(curve.de)}
                    />
                  ) : null}

                  {/* Clickable Tenor Nodes */}
                  {TENORS.map((tenor, i) => {
                    const cx = xForIdx(i);
                    const isSel = selectedTenor === tenor;
                    return (
                      <g
                        key={tenor}
                        onClick={() => setSelectedTenor(tenor)}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={cx}
                          cy={yForYield(curve.us[tenor])}
                          r={isSel ? 5 : 3.4}
                          fill="var(--fto-claret)"
                        />
                        <circle
                          cx={cx}
                          cy={yForYield(curve.uk[tenor])}
                          r={isSel ? 5 : 3.4}
                          fill="var(--fto-teal)"
                        />
                        {showDe ? (
                          <circle
                            cx={cx}
                            cy={yForYield(curve.de[tenor])}
                            r={isSel ? 5 : 3.4}
                            fill="var(--fto-oxford)"
                          />
                        ) : null}
                        <text
                          x={cx}
                          y="167"
                          textAnchor="middle"
                          fill={isSel ? "var(--fto-ink-strong)" : "var(--fto-ink-muted)"}
                          fontWeight={isSel ? "700" : "500"}
                          fontSize="10"
                          fontFamily="var(--fto-font-mono)"
                        >
                          {tenor}
                        </text>
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Tenor Selector Pills + Tabular Spread Readout */}
              <div
                style={{ borderColor: "var(--fto-border)" }}
                className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {TENORS.map((tenor) => (
                    <button
                      key={tenor}
                      type="button"
                      onClick={() => setSelectedTenor(tenor)}
                      style={{
                        backgroundColor:
                          selectedTenor === tenor ? "var(--fto-bg-slate)" : "var(--fto-bg-tint)",
                        color:
                          selectedTenor === tenor
                            ? "var(--fto-ink-on-slate)"
                            : "var(--fto-ink-strong)",
                        borderColor: "var(--fto-border-strong)",
                        fontFamily: "var(--fto-font-mono)",
                      }}
                      className="fto-tabular cursor-pointer border px-2.5 py-1 text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      {tenor}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={() => setShowDe((v) => !v)}
                  style={{ color: "var(--fto-oxford)" }}
                  className="cursor-pointer text-xs font-semibold underline underline-offset-2 focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                >
                  {showDe
                    ? isZh
                      ? "隐藏德国国债 (Bund)"
                      : "Hide German Bunds"
                    : isZh
                      ? "显示德国国债 (Bund)"
                      : "Show German Bunds"}
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div
                  style={{
                    backgroundColor: "var(--fto-bg-tint)",
                    borderColor: "var(--fto-claret)",
                  }}
                  className="border-l-3 p-3"
                >
                  <div style={{ color: "var(--fto-claret)" }} className="text-[11px] font-bold">
                    US TREASURY · {selectedTenor}
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-lg font-bold"
                  >
                    {curve.us[selectedTenor].toFixed(2)}%
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-[11px]"
                  >
                    2s10s: {us2s10s >= 0 ? `+${us2s10s}` : us2s10s} bps
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--fto-bg-tint)",
                    borderColor: "var(--fto-teal)",
                  }}
                  className="border-l-3 p-3"
                >
                  <div style={{ color: "var(--fto-teal)" }} className="text-[11px] font-bold">
                    UK GILT · {selectedTenor}
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-lg font-bold"
                  >
                    {curve.uk[selectedTenor].toFixed(2)}%
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-[11px]"
                  >
                    2s10s: {uk2s10s >= 0 ? `+${uk2s10s}` : uk2s10s} bps
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--fto-bg-tint)",
                    borderColor: "var(--fto-oxford)",
                  }}
                  className="border-l-3 p-3"
                >
                  <div style={{ color: "var(--fto-oxford)" }} className="text-[11px] font-bold">
                    GERMAN BUND · {selectedTenor}
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-strong)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-lg font-bold"
                  >
                    {curve.de[selectedTenor].toFixed(2)}%
                  </div>
                  <div
                    style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                    className="fto-tabular text-[11px]"
                  >
                    2s10s: {de2s10s >= 0 ? `+${de2s10s}` : de2s10s} bps
                  </div>
                </div>
              </div>
            </FtoCard>

            {/* Closing Analysis Paragraph */}
            <div
              style={{ fontFamily: "var(--fto-font-body-serif)", color: "var(--fto-ink)" }}
              className="space-y-4 text-[16px] leading-[1.76]"
            >
              <p>
                {isZh ? (
                  <>
                    在伦敦与苏黎世，大型机构对长端利率的容忍度依然受到
                    <button
                      type="button"
                      onClick={() => setActiveNote(3)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [3] 养老金 LDI 对冲盘
                    </button>
                    的支撑。只要实际收益率维持在正区间，高评级主权债仍将承担跨资产组合的压舱石角色。
                  </>
                ) : (
                  <>
                    Across London and Zurich, institutional appetite at the 30-year maturity remains
                    anchored by
                    <button
                      type="button"
                      onClick={() => setActiveNote(3)}
                      style={{
                        color: "var(--fto-teal)",
                        borderBottomColor: "var(--fto-teal)",
                      }}
                      className="mx-1 inline cursor-pointer border-b font-mono text-xs font-bold focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      [3] pension LDI hedging flows
                    </button>
                    . As long as real yields remain comfortably positive, core sovereign paper
                    retains its ballast role inside multi-asset mandates.
                  </>
                )}
              </p>
            </div>

            {/* Subscriber Institutional Commentary */}
            <section
              style={{ borderColor: "var(--fto-border-ink)" }}
              className="space-y-4 border-t-2 pt-6"
            >
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--fto-font-serif)", color: "var(--fto-ink-strong)" }}
                  className="inline-flex items-center gap-2 text-xl font-bold"
                >
                  <FtoIcon icon={MessageSquare} size="md" />
                  <span>
                    {isZh
                      ? `订阅读者圆桌 (${remarks.length})`
                      : `Subscriber Commentary (${remarks.length})`}
                  </span>
                </h2>
              </div>

              <form onSubmit={handlePostRemark} className="space-y-2.5">
                <label htmlFor="fto-remark-input" className="sr-only">
                  {isZh ? "发表机构读者观点" : "Add subscriber commentary"}
                </label>
                <textarea
                  id="fto-remark-input"
                  rows={2}
                  value={draftRemark}
                  onChange={(e) => setDraftRemark(e.target.value)}
                  placeholder={
                    isZh
                      ? "分享您对主权债期限利差与久期配置的判断..."
                      : "Share your desk perspective on sovereign slopes and duration..."
                  }
                  style={{
                    backgroundColor: "var(--fto-bg-white)",
                    borderColor: "var(--fto-border-strong)",
                    color: "var(--fto-ink-strong)",
                    borderRadius: "var(--fto-radius-none)",
                  }}
                  className="fto-input-ring w-full border p-3 text-sm outline-none placeholder:text-[var(--fto-ink-muted)]"
                />
                <div className="flex justify-end">
                  <FtoButton type="submit" variant="teal" size="sm" disabled={!draftRemark.trim()}>
                    <FtoIcon icon={Send} size="xs" />
                    <span>{isZh ? "发布观点" : "Post Remark"}</span>
                  </FtoButton>
                </div>
              </form>

              <div className="space-y-3">
                {remarks.map((rem) => (
                  <FtoCard key={rem.id} surface="card" className="space-y-1.5 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div>
                        <span style={{ color: "var(--fto-ink-strong)" }} className="font-bold">
                          {rem.author}
                        </span>
                        <span style={{ color: "var(--fto-ink-muted)" }}>
                          {" "}
                          · {isZh ? rem.role.zh : rem.role.en}
                        </span>
                      </div>
                      <span
                        style={{
                          color: "var(--fto-ink-muted)",
                          fontFamily: "var(--fto-font-mono)",
                        }}
                        className="fto-tabular text-[11px]"
                      >
                        {rem.time}
                      </span>
                    </div>
                    <p
                      style={{
                        fontFamily: "var(--fto-font-body-serif)",
                        color: "var(--fto-ink)",
                      }}
                      className="text-sm leading-relaxed"
                    >
                      {isZh ? rem.text.zh : rem.text.en}
                    </p>
                  </FtoCard>
                ))}
              </div>
            </section>
          </article>

          {/* Right Rail: Interactive Editorial Footnotes & Margin Glossary (4 cols) */}
          <aside className="min-w-0 space-y-4 lg:col-span-4">
            <FtoCard surface="tint" topRule="teal" className="sticky top-4 space-y-4 p-5">
              <div className="flex items-center justify-between">
                <FtoKicker tone="teal" solid>
                  {isZh ? "编辑部注记 · DESK NOTES" : "EDITORIAL DESK NOTES"}
                </FtoKicker>
                <span
                  style={{ color: "var(--fto-ink-muted)", fontFamily: "var(--fto-font-mono)" }}
                  className="text-[11px]"
                >
                  {activeNote} / 3
                </span>
              </div>

              <div className="space-y-3">
                {DESK_NOTES.map((note) => {
                  const isActive = activeNote === note.id;
                  return (
                    <button
                      key={note.id}
                      type="button"
                      onClick={() => setActiveNote(note.id)}
                      style={{
                        backgroundColor: isActive ? "var(--fto-bg-card)" : "transparent",
                        borderColor: isActive ? "var(--fto-teal)" : "var(--fto-border-strong)",
                        borderLeftWidth: isActive ? "3px" : "1px",
                      }}
                      className="fto-press-motion block w-full cursor-pointer border p-3.5 text-left focus-visible:shadow-[var(--fto-shadow-focus)] focus-visible:outline-none"
                    >
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            color: "var(--fto-claret)",
                            fontFamily: "var(--fto-font-mono)",
                          }}
                          className="text-xs font-bold"
                        >
                          {note.tag}
                        </span>
                        <span
                          style={{ color: "var(--fto-ink-strong)" }}
                          className="text-xs font-bold"
                        >
                          {isZh ? note.title.zh : note.title.en}
                        </span>
                      </div>
                      <p
                        style={{
                          fontFamily: "var(--fto-font-body-serif)",
                          color: "var(--fto-ink-secondary)",
                        }}
                        className="mt-1.5 text-xs leading-relaxed"
                      >
                        {isZh ? note.body.zh : note.body.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </FtoCard>
          </aside>
        </div>
      </main>
    </div>
  );
}
