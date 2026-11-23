import { Code2, MessageSquare, PieChart, Send } from "lucide-react";
import * as React from "react";
import {
  MeridianPulseMark,
  TremorBadge,
  TremorButton,
  TremorCard,
  TremorDeltaBadge,
  TremorSegmented,
} from "../primitives";

interface AnalystNote {
  id: string;
  author: string;
  role: { zh: string; en: string };
  time: string;
  text: { zh: string; en: string };
}

const INITIAL_NOTES: AnalystNote[] = [
  {
    id: "an-1",
    author: "Claire Wu",
    role: { zh: "财务规划总监 · FP&A", en: "VP FP&A" },
    time: "09:18",
    text: {
      zh: "Q4 云基础设施占比由 14.8% 降至 12.6%，带动综合毛利率提升 180 bps 至 80.2%。",
      en: "Q4 cloud hosting share dropped from 14.8% to 12.6%, lifting consolidated gross margin +180 bps to 80.2%.",
    },
  },
  {
    id: "an-2",
    author: "Meridian Analyst",
    role: { zh: "SQL 指标问数助手", en: "Metric SQL Assistant" },
    time: "09:22",
    text: {
      zh: "欧洲零售 SaaS 客户群 (ACC-4024) 受汇率折算与 2 笔延期续约影响，较预算低 $0.20M，预计 1 月回补。",
      en: "EMEA Retail Cloud (ACC-4024) trails plan by $0.20M due to FX translation and 2 renewals shifting into January.",
    },
  },
];

const COST_SLICES = [
  {
    key: "rd",
    label: { zh: "研发与平台工程", en: "R&D & Platform" },
    pct: 38,
    amt: "$14.6M",
    color: "var(--trm-series-1)",
  },
  {
    key: "sales",
    label: { zh: "全球销售与渠道", en: "Sales & Channels" },
    pct: 29,
    amt: "$11.1M",
    color: "var(--trm-series-2)",
  },
  {
    key: "infra",
    label: { zh: "云算力与托管", en: "Cloud Hosting" },
    pct: 18,
    amt: "$6.9M",
    color: "var(--trm-series-3)",
  },
  {
    key: "ga",
    label: { zh: "财务法务与行政", en: "G&A & Compliance" },
    pct: 15,
    amt: "$5.8M",
    color: "var(--trm-series-4)",
  },
];

export default function TremorBIContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rightTab, setRightTab] = React.useState<"analyst" | "sql">("analyst");
  const [selectedSlice, setSelectedSlice] = React.useState(0);
  const [notes, setNotes] = React.useState<AnalystNote[]>(INITIAL_NOTES);
  const [question, setQuestion] = React.useState("");

  const r = 52;
  const circ = 2 * Math.PI * r;
  const sliceOffsets = COST_SLICES.map((_, idx) =>
    COST_SLICES.slice(0, idx).reduce((sum, item) => sum + item.pct, 0)
  );

  const handleAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = question.trim();
    if (!q) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        author: isZh ? "财务复核员" : "Finance Reviewer",
        role: { zh: "高管看板", en: "Executive Desk" },
        time: "09:30",
        text: { zh: q, en: q },
      },
      {
        id: `b-${Date.now() + 1}`,
        author: "Meridian Analyst",
        role: { zh: "指标口径引擎", en: "Metric Engine" },
        time: "09:30",
        text: {
          zh: "已按 GAAP 权责发生制口径核验：当前季度净现金流入 $9.42M，自由现金流利润率 19.4% (+2.1 pts)。",
          en: "Verified under GAAP accrual rules: quarterly free cash flow reached $9.42M at a 19.4% FCF margin (+2.1 pts).",
        },
      },
    ]);
    setQuestion("");
  };

  const activeSlice = COST_SLICES[selectedSlice];

  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-canvas)",
        color: "var(--trm-ink)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Executive Briefing Bar */}
      <header
        style={{
          backgroundColor: "var(--trm-bg-surface)",
          borderColor: "var(--trm-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianPulseMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "CFO 季度经营简报与指标问数台" : "CFO Quarterly Briefing & Metric Analyst"}
              </h1>
              <p className="text-xs text-[var(--trm-ink-muted)]">
                {isZh
                  ? "交互式成本结构环形图 · 高管批注流 · 标准化 SQL 指标口径"
                  : "Interactive cost-structure donut chart · Executive Q&A stream · Verified SQL definitions"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <TremorDeltaBadge type="increase" label="+180 bps GM" />
            <TremorBadge tone="violet">GAAP · Q4</TremorBadge>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Executive Narrative + Interactive SVG Donut Chart */}
          <TremorCard className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--trm-border)] pb-3">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                <PieChart size={15} style={{ color: "var(--trm-primary-ink)" }} />
                <span>
                  {isZh ? "运营费用结构分析 ($38.4M)" : "Operating Expense Breakdown ($38.4M)"}
                </span>
              </h2>
              <TremorBadge tone="cyan">
                {activeSlice.label[locale]} · {activeSlice.pct}%
              </TremorBadge>
            </div>

            <div className="flex flex-col items-center gap-5 sm:flex-row">
              <div className="relative h-36 w-36 shrink-0">
                <svg
                  viewBox="0 0 140 140"
                  className="h-full w-full -rotate-90"
                  role="img"
                  aria-label="Operating expense donut chart"
                >
                  {COST_SLICES.map((slice, idx) => {
                    const dash = (slice.pct / 100) * circ;
                    const offset = -(sliceOffsets[idx] / 100) * circ;
                    const active = idx === selectedSlice;
                    return (
                      <circle
                        key={slice.key}
                        cx="70"
                        cy="70"
                        r={r}
                        fill="none"
                        stroke={slice.color}
                        strokeWidth={active ? 19 : 15}
                        strokeDasharray={`${dash - 2} ${circ - dash + 2}`}
                        strokeDashoffset={offset}
                        className="trm-ctrl cursor-pointer"
                        onClick={() => setSelectedSlice(idx)}
                      />
                    );
                  })}
                </svg>
                <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span
                    style={{ fontFamily: "var(--trm-font-mono)" }}
                    className="trm-tabular text-base font-bold text-[var(--trm-ink)]"
                  >
                    {activeSlice.amt}
                  </span>
                  <span className="text-[10.5px] text-[var(--trm-ink-muted)]">
                    {activeSlice.pct}% OpEx
                  </span>
                </div>
              </div>

              <div className="w-full min-w-0 flex-1 space-y-2">
                {COST_SLICES.map((slice, idx) => {
                  const active = idx === selectedSlice;
                  return (
                    <button
                      key={slice.key}
                      type="button"
                      onClick={() => setSelectedSlice(idx)}
                      style={{
                        backgroundColor: active
                          ? "var(--trm-primary-soft)"
                          : "var(--trm-bg-subtle)",
                        borderColor: active ? "var(--trm-primary-border)" : "var(--trm-border)",
                        borderRadius: "var(--trm-radius-sm)",
                      }}
                      className="trm-ctrl trm-focus flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-xs"
                    >
                      <span className="flex min-w-0 items-center gap-2">
                        <span
                          style={{ backgroundColor: slice.color }}
                          className="h-2.5 w-2.5 shrink-0 rounded-full"
                        />
                        <span className="truncate font-medium text-[var(--trm-ink)]">
                          {slice.label[locale]}
                        </span>
                      </span>
                      <span
                        style={{ fontFamily: "var(--trm-font-mono)" }}
                        className="trm-tabular shrink-0 font-semibold text-[var(--trm-ink)]"
                      >
                        {slice.amt} ({slice.pct}%)
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--trm-bg-subtle)",
                borderColor: "var(--trm-border)",
                borderRadius: "var(--trm-radius-sm)",
              }}
              className="space-y-1.5 border p-3.5 text-xs leading-relaxed text-[var(--trm-ink-secondary)]"
            >
              <div className="font-semibold text-[var(--trm-ink)]">
                {isZh ? "管理层摘要 · Executive Note" : "Executive Summary"}
              </div>
              <p>
                {isZh
                  ? "本季度 Rule of 40 综合得分达到 54.6（营收同比 +35.2%，自由现金流利润率 19.4%）。北美与亚太企业大客户续约率维持在 97.8%，建议将 Q1 营销预算向高回报率的渠道伙伴倾斜。"
                  : "Consolidated Rule of 40 reached 54.6 (+35.2% YoY growth, 19.4% FCF margin). Enterprise gross retention held at 97.8%, supporting incremental Q1 allocation toward APAC partner channels."}
              </p>
            </div>
          </TremorCard>

          {/* Right Live BI Metric Q&A & SQL Definition Panel */}
          <TremorCard className="flex flex-col justify-between space-y-4 p-5 lg:col-span-6">
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--trm-border)] pb-3">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  {rightTab === "analyst" ? (
                    <MessageSquare size={15} style={{ color: "var(--trm-primary-ink)" }} />
                  ) : (
                    <Code2 size={15} style={{ color: "var(--trm-primary-ink)" }} />
                  )}
                  <span>
                    {rightTab === "analyst"
                      ? isZh
                        ? "指标问数与高管批注"
                        : "Metric Analyst Q&A"
                      : isZh
                        ? "指标 SQL 语义口径"
                        : "Metric SQL Definition"}
                  </span>
                </h2>
                <TremorSegmented
                  ariaLabel={isZh ? "右侧视图切换" : "Right Panel Tab"}
                  value={rightTab}
                  onChange={setRightTab}
                  items={[
                    { id: "analyst", label: isZh ? "问数批注" : "Analyst" },
                    { id: "sql", label: "SQL Spec" },
                  ]}
                />
              </div>

              {rightTab === "analyst" ? (
                <div className="space-y-2.5">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      style={{
                        backgroundColor: "var(--trm-bg-subtle)",
                        borderColor: "var(--trm-border)",
                        borderRadius: "var(--trm-radius-sm)",
                      }}
                      className="trm-fade-in space-y-1.5 border p-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                        <div className="flex items-center gap-1.5">
                          <span className="font-semibold text-[var(--trm-ink)]">{n.author}</span>
                          <TremorBadge tone="neutral">{n.role[locale]}</TremorBadge>
                        </div>
                        <span
                          style={{ fontFamily: "var(--trm-font-mono)" }}
                          className="trm-tabular text-[var(--trm-ink-muted)]"
                        >
                          {n.time}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--trm-ink-secondary)]">
                        {n.text[locale]}
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <pre
                  style={{
                    backgroundColor: "var(--trm-bg-subtle)",
                    borderColor: "var(--trm-border)",
                    borderRadius: "var(--trm-radius-sm)",
                    fontFamily: "var(--trm-font-mono)",
                  }}
                  className="overflow-x-auto border p-3.5 text-[11.5px] leading-relaxed text-[var(--trm-ink-secondary)]"
                >{`SELECT
  fiscal_quarter,
  SUM(recognized_arr_usd) / 1e6 AS arr_m,
  ROUND(
    SUM(gross_profit_usd) * 100.0
    / NULLIF(SUM(revenue_usd), 0), 2
  ) AS gross_margin_pct
FROM finance_mart.gl_cohort_rollup
WHERE accounting_basis = 'GAAP_ACCRUAL'
  AND fiscal_year = 2026
GROUP BY 1
ORDER BY 1;`}</pre>
              )}
            </div>

            {rightTab === "analyst" ? (
              <form onSubmit={handleAsk} className="flex flex-col gap-2 sm:flex-row">
                <input
                  type="text"
                  value={question}
                  onChange={(e) => setQuestion(e.target.value)}
                  aria-label={isZh ? "向指标助手提问" : "Ask metric analyst"}
                  placeholder={
                    isZh
                      ? "提问指标口径（例如：查询 Q4 自由现金流利润率）..."
                      : "Ask a financial metric question (e.g. Q4 FCF margin)..."
                  }
                  style={{
                    backgroundColor: "var(--trm-bg-surface)",
                    color: "var(--trm-ink)",
                    borderColor: "var(--trm-border-strong)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="trm-ctrl trm-focus min-w-0 flex-1 border px-3 py-2 text-xs placeholder:text-[var(--trm-ink-muted)] sm:text-sm"
                />
                <TremorButton type="submit" variant="primary" size="md">
                  <Send size={13} />
                  <span>{isZh ? "提交查询" : "Ask BI"}</span>
                </TremorButton>
              </form>
            ) : null}
          </TremorCard>
        </div>
      </main>
    </div>
  );
}
