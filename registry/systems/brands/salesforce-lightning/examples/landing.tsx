import {
  ArrowRight,
  BarChart3,
  Calendar,
  Check,
  CheckCircle2,
  CheckSquare,
  Mail,
  PhoneCall,
  Plus,
  Sparkles,
  TrendingUp,
  X,
} from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsLightningHeader,
  LdsObjectBadge,
  LdsUtilityBar,
  type LdsNavTabId,
  type LdsObjectType,
} from "../primitives";

interface QuarterMetrics {
  id: string;
  label: string;
  quota: string;
  closed: string;
  openWeighted: string;
  attainment: string;
  winRate: string;
  dealsCount: number;
  curve: number[];
  openCurve: number[];
  months: string[];
  funnel: Array<{ stage: { zh: string; en: string }; pct: number; val: string; count: number }>;
}

const QUARTER_DATA: Record<string, Record<string, QuarterMetrics>> = {
  global: {
    q4: {
      id: "q4",
      label: "FY26 Q4",
      quota: "$4.60M",
      closed: "$3.94M",
      openWeighted: "$1.48M",
      attainment: "85.6%",
      winRate: "36.4%",
      dealsCount: 34,
      curve: [18, 34, 52, 68, 86],
      openCurve: [36, 56, 74, 88, 100],
      months: ["Oct 1", "Oct 20", "Nov 10", "Dec 1", "Dec 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$8.40M", count: 62 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 74, val: "$6.20M", count: 41 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 58, val: "$4.85M", count: 19 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 47, val: "$3.94M", count: 14 },
      ],
    },
    q1: {
      id: "q1",
      label: "FY27 Q1",
      quota: "$5.20M",
      closed: "$1.62M",
      openWeighted: "$3.95M",
      attainment: "31.2%",
      winRate: "38.1%",
      dealsCount: 42,
      curve: [8, 16, 22, 28, 31],
      openCurve: [28, 44, 62, 78, 96],
      months: ["Jan 1", "Jan 20", "Feb 10", "Mar 1", "Mar 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$10.2M", count: 78 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 66, val: "$6.75M", count: 44 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 40, val: "$4.10M", count: 16 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 16, val: "$1.62M", count: 6 },
      ],
    },
  },
  apac: {
    q4: {
      id: "q4",
      label: "FY26 Q4",
      quota: "$1.90M",
      closed: "$1.68M",
      openWeighted: "$640K",
      attainment: "88.4%",
      winRate: "39.2%",
      dealsCount: 15,
      curve: [20, 38, 56, 74, 88],
      openCurve: [40, 60, 78, 90, 100],
      months: ["Oct 1", "Oct 20", "Nov 10", "Dec 1", "Dec 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$3.45M", count: 27 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 76, val: "$2.62M", count: 18 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 60, val: "$2.08M", count: 9 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 49, val: "$1.68M", count: 7 },
      ],
    },
    q1: {
      id: "q1",
      label: "FY27 Q1",
      quota: "$2.20M",
      closed: "$740K",
      openWeighted: "$1.72M",
      attainment: "33.6%",
      winRate: "40.5%",
      dealsCount: 19,
      curve: [10, 18, 25, 30, 34],
      openCurve: [30, 48, 66, 82, 98],
      months: ["Jan 1", "Jan 20", "Feb 10", "Mar 1", "Mar 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$4.30M", count: 31 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 68, val: "$2.92M", count: 19 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 43, val: "$1.85M", count: 8 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 17, val: "$740K", count: 3 },
      ],
    },
  },
  emea: {
    q4: {
      id: "q4",
      label: "FY26 Q4",
      quota: "$1.50M",
      closed: "$1.22M",
      openWeighted: "$520K",
      attainment: "81.3%",
      winRate: "33.8%",
      dealsCount: 11,
      curve: [14, 28, 46, 62, 81],
      openCurve: [32, 50, 68, 84, 96],
      months: ["Oct 1", "Oct 20", "Nov 10", "Dec 1", "Dec 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$2.80M", count: 20 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 70, val: "$1.96M", count: 13 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 55, val: "$1.54M", count: 6 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 44, val: "$1.22M", count: 4 },
      ],
    },
    q1: {
      id: "q1",
      label: "FY27 Q1",
      quota: "$1.70M",
      closed: "$490K",
      openWeighted: "$1.30M",
      attainment: "28.8%",
      winRate: "35.0%",
      dealsCount: 13,
      curve: [6, 12, 18, 24, 29],
      openCurve: [24, 40, 58, 72, 92],
      months: ["Jan 1", "Jan 20", "Feb 10", "Mar 1", "Mar 31"],
      funnel: [
        { stage: { zh: "线索发掘", en: "Prospecting" }, pct: 100, val: "$3.40M", count: 25 },
        { stage: { zh: "方案报价", en: "Proposal" }, pct: 64, val: "$2.18M", count: 14 },
        { stage: { zh: "商务谈判", en: "Negotiation" }, pct: 37, val: "$1.26M", count: 5 },
        { stage: { zh: "赢单成交", en: "Closed Won" }, pct: 14, val: "$490K", count: 2 },
      ],
    },
  },
};

const STAGES_ZH = ["线索发掘", "资质确认", "方案报价", "商务谈判", "赢单成交"] as const;
const STAGES_EN = [
  "Prospecting",
  "Qualification",
  "Proposal",
  "Negotiation",
  "Closed Won",
] as const;

function svgPoints(vals: number[]) {
  return vals
    .map((v, i) => {
      const x = 24 + (i / (vals.length - 1)) * 392;
      const y = 128 - (v / 100) * 102;
      return `${x},${y}`;
    })
    .join(" ");
}

function svgArea(vals: number[]) {
  return `24,128 ${svgPoints(vals)} 416,128`;
}

export default function LightningLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const stages = isZh ? STAGES_ZH : STAGES_EN;

  const [activeNav, setActiveNav] = React.useState<LdsNavTabId>("home");
  const [region, setRegion] = React.useState<"global" | "apac" | "emea">("global");
  const [quarter, setQuarter] = React.useState<"q4" | "q1">("q4");
  const [focusedMonth, setFocusedMonth] = React.useState(4);
  const [toast, setToast] = React.useState<string | null>(null);
  const [callDrawerDeal, setCallDrawerDeal] = React.useState<string | null>(null);
  const [callNote, setCallNote] = React.useState("");

  const [assistantItems, setAssistantItems] = React.useState([
    {
      id: "as-1",
      obj: "opportunity" as LdsObjectType,
      deal: "Northstar Logistics FY27 Expansion",
      alert: isZh
        ? "法务 MSA 第 8.2 条数据驻留批注已超 48 小时未复核"
        : "Legal MSA Clause 8.2 redline open for 48h",
      tag: isZh ? "高优先 · $480K" : "Priority · $480K",
    },
    {
      id: "as-2",
      obj: "account" as LdsObjectType,
      deal: "Meridian Diagnostics",
      alert: isZh
        ? "CIO Dr. Hannah Sato 连续 7 天无双向互动记录"
        : "No executive sponsor activity logged in 7 days",
      tag: isZh ? "跟进提醒 · $265K" : "Nudge · $265K",
    },
    {
      id: "as-3",
      obj: "case" as LdsObjectType,
      deal: "Helios Power Corp",
      alert: isZh
        ? "续约签核前需确认 SSO 证书升级工单 CAS-1192 已关闭"
        : "Confirm SSO Case CAS-1192 closed prior to renewal sign-off",
      tag: isZh ? "续约保障 · $610K" : "Renewal · $610K",
    },
  ]);

  const [keyDeals, setKeyDeals] = React.useState([
    {
      id: "OPP-8841",
      name: "Northstar Logistics FY27 Expansion",
      account: "Northstar Global Freight",
      amount: "$480,000",
      closeDate: "2026-12-18",
      stageIdx: 3,
      nextStep: isZh ? "完成法务红线终审与盖章" : "Finalize MSA redline sign-off",
    },
    {
      id: "OPP-8854",
      name: "Meridian BioLabs Multi-Site Seat Upgrade",
      account: "Meridian Diagnostics",
      amount: "$265,000",
      closeDate: "2027-01-12",
      stageIdx: 2,
      nextStep: isZh ? "交付安全架构白皮书与分阶段报价" : "Deliver security brief & phased quote",
    },
    {
      id: "OPP-8872",
      name: "Helios Energy Grid Telemetry Renewal",
      account: "Helios Power Corp",
      amount: "$610,000",
      closeDate: "2026-11-30",
      stageIdx: 4,
      nextStep: isZh ? "安排上线成功团队交接" : "Schedule CSM onboarding kickoff",
    },
    {
      id: "OPP-8890",
      name: "Kestrel Robotics APAC Telemetry Suite",
      account: "Kestrel Automation",
      amount: "$320,000",
      closeDate: "2026-12-28",
      stageIdx: 1,
      nextStep: isZh ? "确认 PoC 测试集群规格" : "Confirm PoC sandbox sizing",
    },
  ]);

  const [tasks, setTasks] = React.useState([
    {
      id: "t1",
      title: isZh
        ? "向 Northstar 采购发送最终 3 年期阶梯报价"
        : "Send final 3-year tiered quote to Northstar",
      due: "11:30",
      done: true,
    },
    {
      id: "t2",
      title: isZh
        ? "与安全架构师复核 Meridian SOC2 报告"
        : "Review Meridian SOC2 packet with SecOps",
      due: "14:00",
      done: false,
    },
    {
      id: "t3",
      title: isZh
        ? "更新 Q4 亚太区高层预测 Commit 清单"
        : "Update Q4 APAC executive Commit forecast",
      due: "17:00",
      done: false,
    },
  ]);
  const [newTask, setNewTask] = React.useState("");

  const active = QUARTER_DATA[region][quarter];

  const advanceDealStage = (id: string) => {
    setKeyDeals((prev) =>
      prev.map((d) => {
        if (d.id !== id) return d;
        const nextIdx = Math.min(stages.length - 1, d.stageIdx + 1);
        setToast(
          isZh ? `${d.id} 已推进至「${stages[nextIdx]}」` : `${d.id} advanced to ${stages[nextIdx]}`
        );
        return { ...d, stageIdx: nextIdx };
      })
    );
  };

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    setTasks((prev) => [
      { id: `t-${Date.now()}`, title: newTask.trim(), due: isZh ? "今日" : "Today", done: false },
      ...prev,
    ]);
    setNewTask("");
  };

  const submitQuickCall = (e: React.FormEvent) => {
    e.preventDefault();
    if (!callNote.trim()) return;
    setToast(
      isZh
        ? `已为 ${callDrawerDeal} 写入通话记录：${callNote.trim()}`
        : `Logged call on ${callDrawerDeal}: ${callNote.trim()}`
    );
    setCallNote("");
    setCallDrawerDeal(null);
  };

  const completedTasks = tasks.filter((t) => t.done).length;

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Authentic Lightning Chrome Header (3x3 Waffle + Search + Global Tabs) */}
      <LdsLightningHeader
        locale={locale}
        activeTab={activeNav}
        onTabChange={(t) => {
          setActiveNav(t);
          setToast(isZh ? `当前视图焦点：${t.toUpperCase()}` : `Focused view: ${t.toUpperCase()}`);
        }}
        onQuickAction={(msg) => setToast(msg)}
        onSelectSearchRecord={(id) =>
          setToast(isZh ? `已定位 CRM 记录 ${id}` : `Focused CRM record ${id}`)
        }
      />

      <div className="mx-auto max-w-6xl space-y-5 px-4 pt-5 sm:px-6 lg:px-8">
        {/* Executive Welcome & Scope Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">
                {isZh ? "营收云销售主页" : "Revenue Cloud Sales Home"}
              </h1>
              <LdsBadge tone="green" dot>
                {active.attainment} {isZh ? "配额达成" : "Attainment"}
              </LdsBadge>
            </div>
            <p style={{ color: "var(--lds-ink-secondary)" }} className="mt-0.5 text-xs">
              {isZh
                ? "上午好，Lin Yue · 实时汇总季度营收曲线、高优先商机助手与今日待办任务。"
                : "Good morning, Lin Yue · Live quarterly forecast trajectory, deal nudges, and today's pipeline actions."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--lds-surface)",
                border: "1px solid var(--lds-border)",
                borderRadius: "var(--lds-radius-xs)",
              }}
              className="inline-flex p-0.5"
            >
              {(
                [
                  { id: "global", label: isZh ? "全球" : "Global" },
                  { id: "apac", label: "APAC" },
                  { id: "emea", label: "EMEA" },
                ] as const
              ).map((r) => (
                <button
                  key={r.id}
                  type="button"
                  onClick={() => setRegion(r.id)}
                  style={{
                    backgroundColor: region === r.id ? "var(--lds-brand)" : "transparent",
                    color: region === r.id ? "var(--lds-ink-on-brand)" : "var(--lds-ink-secondary)",
                    borderRadius: "3px",
                  }}
                  className="lds-btn-motion cursor-pointer px-2.5 py-1 text-[11px] font-bold"
                >
                  {r.label}
                </button>
              ))}
            </div>
            <LdsButton
              variant="outline"
              size="sm"
              onClick={() => setCallDrawerDeal("Northstar Logistics FY27 Expansion")}
            >
              <LdsIcon icon={PhoneCall} size="xs" />
              <span>{isZh ? "快速记录通话" : "Log Account Call"}</span>
            </LdsButton>
          </div>
        </div>

        {/* Live Feedback Banner */}
        {toast ? (
          <div
            style={{
              backgroundColor: "var(--lds-bg-sky)",
              border: "1px solid var(--lds-brand)",
              color: "var(--lds-brand-ink)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-panel-in flex items-center justify-between gap-2 px-3.5 py-2 text-xs font-bold"
          >
            <div className="flex items-center gap-2">
              <LdsIcon icon={CheckCircle2} size="sm" />
              <span>{toast}</span>
            </div>
            <button
              type="button"
              onClick={() => setToast(null)}
              className="cursor-pointer opacity-70 hover:opacity-100"
            >
              <LdsIcon icon={X} size="xs" />
            </button>
          </div>
        ) : null}

        {/* Inline Quick Call Logger Drawer */}
        {callDrawerDeal ? (
          <LdsCard className="lds-panel-in space-y-3 p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <LdsObjectBadge object="contact" size="sm" />
                <span className="text-xs font-bold">
                  {isZh ? `快速记录通话 · ${callDrawerDeal}` : `Log Call · ${callDrawerDeal}`}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setCallDrawerDeal(null)}
                className="cursor-pointer opacity-65 hover:opacity-100"
              >
                <LdsIcon icon={X} size="xs" />
              </button>
            </div>
            <form onSubmit={submitQuickCall} className="flex flex-wrap items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  border: "1px solid var(--lds-border)",
                  borderRadius: "var(--lds-radius-xs)",
                }}
                className="lds-input-shell min-w-0 flex-1 px-3 py-1.5"
              >
                <input
                  type="text"
                  value={callNote}
                  onChange={(e) => setCallNote(e.target.value)}
                  placeholder={
                    isZh
                      ? "输入通话纪要与下一步推进日期…"
                      : "Enter call summary and next step date…"
                  }
                  style={{ color: "var(--lds-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <LdsButton type="submit" variant="brand" size="sm">
                {isZh ? "保存通话" : "Save Call"}
              </LdsButton>
            </form>
          </LdsCard>
        ) : null}

        {/* Row 1: Quarterly Performance Chart (8-col) + Sales Assistant (4-col) */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LdsObjectBadge object="report" size="sm" />
                <div>
                  <h2 className="text-sm font-bold">
                    {isZh ? "季度营收目标与管道曲线" : "Quarterly Performance & Forecast"}
                  </h2>
                  <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                    {isZh ? `季度配额目标 ${active.quota}` : `Quota Target ${active.quota}`}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                {(["q4", "q1"] as const).map((qId) => (
                  <LdsButton
                    key={qId}
                    variant={quarter === qId ? "brand" : "neutral"}
                    size="sm"
                    onClick={() => setQuarter(qId)}
                  >
                    {qId === "q4" ? "FY26 Q4" : "FY27 Q1"}
                  </LdsButton>
                ))}
              </div>
            </div>

            {/* Highlights Metric Strip */}
            <div className="lds-tabular grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  k: isZh ? "已赢单 (Closed)" : "Closed Won",
                  v: active.closed,
                  tone: "var(--lds-green-ink)",
                },
                {
                  k: isZh ? "高概率管道 (>70%)" : "Open (>70%)",
                  v: active.openWeighted,
                  tone: "var(--lds-brand-ink)",
                },
                {
                  k: isZh ? "季度目标 (Goal)" : "Quota Goal",
                  v: active.quota,
                  tone: "var(--lds-ink)",
                },
                { k: isZh ? "赢单转化率" : "Win Rate", v: active.winRate, tone: "var(--lds-ink)" },
              ].map((m) => (
                <div
                  key={m.k}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="p-2.5"
                >
                  <div
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="text-[10px] font-bold uppercase"
                  >
                    {m.k}
                  </div>
                  <div
                    style={{ fontFamily: "var(--lds-font-mono)", color: m.tone }}
                    className="mt-1 text-base font-bold"
                  >
                    {m.v}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive SVG Cumulative Forecast Curve */}
            <div
              style={{
                backgroundColor: "var(--lds-surface-alt)",
                border: "1px solid var(--lds-border-subtle)",
                borderRadius: "var(--lds-radius-sm)",
              }}
              className="p-3"
            >
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <div className="flex items-center gap-3 font-semibold">
                  <span className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: "var(--lds-brand)" }}
                      className="h-2 w-2 rounded-full"
                    />
                    {isZh ? "累计赢单" : "Closed"}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <span
                      style={{ backgroundColor: "var(--lds-green)" }}
                      className="h-2 w-2 rounded-full"
                    />
                    {isZh ? "含承诺预测" : "Closed + Commit"}
                  </span>
                  <span
                    style={{ color: "var(--lds-ink-muted)" }}
                    className="hidden items-center gap-1 sm:flex"
                  >
                    --- {isZh ? "目标配额线" : "Goal Line"}
                  </span>
                </div>
                <span
                  style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-brand-ink)" }}
                  className="font-bold"
                >
                  {active.months[focusedMonth]}: {active.curve[focusedMonth]}%
                </span>
              </div>

              <svg
                viewBox="0 0 440 144"
                className="h-36 w-full"
                role="img"
                aria-label="Quarterly revenue trajectory"
              >
                {/* Horizontal gridlines */}
                {[26, 60, 94, 128].map((y) => (
                  <line
                    key={y}
                    x1="24"
                    y1={y}
                    x2="416"
                    y2={y}
                    stroke="var(--lds-border-subtle)"
                    strokeWidth="1"
                  />
                ))}
                {/* Goal dashed line at 100% */}
                <line
                  x1="24"
                  y1="26"
                  x2="416"
                  y2="26"
                  stroke="var(--lds-amber)"
                  strokeWidth="1.5"
                  strokeDasharray="5 4"
                />
                {/* Closed area fill */}
                <polygon
                  points={svgArea(active.curve)}
                  fill="var(--lds-brand)"
                  fillOpacity="0.12"
                />
                {/* Open + Commit dashed line */}
                <polyline
                  points={svgPoints(active.openCurve)}
                  fill="none"
                  stroke="var(--lds-green)"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                />
                {/* Closed solid line */}
                <polyline
                  points={svgPoints(active.curve)}
                  fill="none"
                  stroke="var(--lds-brand)"
                  strokeWidth="2.5"
                />
                {/* Interactive milestone dots */}
                {active.curve.map((v, i) => {
                  const x = 24 + (i / (active.curve.length - 1)) * 392;
                  const y = 128 - (v / 100) * 102;
                  const isFocused = i === focusedMonth;
                  return (
                    <g
                      key={active.months[i]}
                      className="cursor-pointer"
                      onClick={() => setFocusedMonth(i)}
                    >
                      <circle
                        cx={x}
                        cy={y}
                        r={isFocused ? 6 : 4}
                        fill="var(--lds-surface)"
                        stroke="var(--lds-brand)"
                        strokeWidth={isFocused ? 2.5 : 2}
                      />
                      <text
                        x={x}
                        y="141"
                        textAnchor="middle"
                        fill="var(--lds-ink-muted)"
                        fontSize="9"
                        fontFamily="var(--lds-font-mono)"
                      >
                        {active.months[i]}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* Stage Pipeline Funnel Bars */}
            <div className="grid gap-2.5 sm:grid-cols-2">
              {active.funnel.map((row, idx) => (
                <div
                  key={row.stage.en}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="space-y-1.5 p-2.5"
                >
                  <div className="lds-tabular flex items-center justify-between text-xs">
                    <span className="font-bold">
                      {row.stage[locale]}{" "}
                      <span style={{ color: "var(--lds-ink-muted)" }} className="font-normal">
                        ({row.count})
                      </span>
                    </span>
                    <span
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-brand-ink)" }}
                      className="font-bold"
                    >
                      {row.val}
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--lds-bg-sky)" }}
                    className="h-2 w-full overflow-hidden rounded-full"
                  >
                    <div
                      style={{
                        width: `${row.pct}%`,
                        backgroundColor: idx === 3 ? "var(--lds-green)" : "var(--lds-brand)",
                        transition: "width 200ms cubic-bezier(0.2, 0, 0, 1)",
                      }}
                      className="h-full rounded-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </LdsCard>

          {/* Right: Sales Assistant Priority Feed */}
          <LdsCard className="min-w-0 space-y-3.5 p-4 sm:p-5 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--lds-border-subtle)] pb-3">
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--lds-brand-soft)",
                    color: "var(--lds-brand-ink)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="inline-flex h-7 w-7 items-center justify-center"
                >
                  <LdsIcon icon={Sparkles} size="sm" />
                </span>
                <div>
                  <h2 className="text-sm font-bold">{isZh ? "销售助手" : "Assistant"}</h2>
                  <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                    {isZh ? "待处理高价值商机提醒" : "Actionable deal updates"}
                  </div>
                </div>
              </div>
              <LdsBadge tone="brand">{assistantItems.length}</LdsBadge>
            </div>

            {assistantItems.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--lds-green-soft)",
                  color: "var(--lds-green-ink)",
                  borderRadius: "var(--lds-radius-sm)",
                }}
                className="space-y-1 p-4 text-center text-xs font-bold"
              >
                <div>{isZh ? "全部商机提醒已清零" : "All deal alerts cleared"}</div>
                <div className="text-[11px] font-normal opacity-80">
                  {isZh ? "当前销售管道保持健康推进" : "Pipeline momentum is on track"}
                </div>
              </div>
            ) : (
              <div className="space-y-2.5">
                {assistantItems.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border-subtle)",
                      borderRadius: "var(--lds-radius-sm)",
                    }}
                    className="space-y-2 p-3"
                  >
                    <div className="flex items-start gap-2">
                      <LdsObjectBadge object={item.obj} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div className="truncate text-xs font-bold">{item.deal}</div>
                        <p
                          style={{ color: "var(--lds-ink-secondary)" }}
                          className="mt-0.5 text-[11px] leading-relaxed"
                        >
                          {item.alert}
                        </p>
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-1.5 pt-1">
                      <LdsBadge tone="amber">{item.tag}</LdsBadge>
                      <div className="flex items-center gap-1">
                        <LdsButton
                          variant="outline"
                          size="sm"
                          onClick={() => setCallDrawerDeal(item.deal)}
                        >
                          <LdsIcon icon={PhoneCall} size="xs" />
                          <span>{isZh ? "致电" : "Call"}</span>
                        </LdsButton>
                        <LdsButton
                          variant="neutral"
                          size="sm"
                          onClick={() => {
                            setAssistantItems((prev) => prev.filter((x) => x.id !== item.id));
                            setToast(
                              isZh
                                ? `已发送跟进邮件至 ${item.deal}`
                                : `Follow-up email queued for ${item.deal}`
                            );
                          }}
                        >
                          <LdsIcon icon={Mail} size="xs" />
                          <span>{isZh ? "邮件" : "Email"}</span>
                        </LdsButton>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Quick Multi-Object Suite Counters */}
            <div className="grid grid-cols-2 gap-2 border-t border-[var(--lds-border-subtle)] pt-3">
              {(
                [
                  { obj: "account", label: isZh ? "企业客户" : "Accounts", count: "142" },
                  {
                    obj: "opportunity",
                    label: isZh ? "活跃商机" : "Opps",
                    count: String(active.dealsCount),
                  },
                  { obj: "contact", label: isZh ? "关键联系人" : "Contacts", count: "894" },
                  { obj: "lead", label: isZh ? "待孵化线索" : "Hot Leads", count: "27" },
                ] as const
              ).map((item) => (
                <button
                  key={item.obj}
                  type="button"
                  onClick={() =>
                    setToast(
                      isZh
                        ? `已筛选「${item.label}」对象视图 (${item.count} 条记录)`
                        : `Filtered ${item.label} view (${item.count} records)`
                    )
                  }
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="lds-btn-motion flex cursor-pointer items-center gap-2 p-2 text-left hover:border-[var(--lds-border-focus)]"
                >
                  <LdsObjectBadge object={item.obj} size="sm" />
                  <div className="min-w-0">
                    <div className="truncate text-[11px] font-bold">{item.label}</div>
                    <div
                      style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                      className="lds-tabular text-[10px] font-semibold"
                    >
                      {item.count}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </LdsCard>
        </section>

        {/* Row 2: Key Deals Closing This Month (7-col) + Today's Tasks & Events (5-col) */}
        <section className="grid items-start gap-5 lg:grid-cols-12">
          <LdsCard className="min-w-0 space-y-3 p-4 sm:p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LdsObjectBadge object="opportunity" size="sm" />
                <div>
                  <h2 className="text-sm font-bold">
                    {isZh ? "本月重点冲刺商机" : "Key Deals Closing This Month"}
                  </h2>
                  <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "点击右侧按钮可直接推进阶段进度"
                      : "Advance deal stage directly from Home"}
                  </div>
                </div>
              </div>
              <LdsBadge tone="brand" dot>
                <LdsIcon icon={TrendingUp} size="xs" />
                <span>$1.675M</span>
              </LdsBadge>
            </div>

            <div className="space-y-2">
              {keyDeals.map((deal) => (
                <div
                  key={deal.id}
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-sm)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 p-3"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        style={{ color: "var(--lds-brand-ink)" }}
                        className="truncate text-xs font-bold"
                      >
                        {deal.name}
                      </span>
                      <LdsBadge tone={deal.stageIdx === 4 ? "green" : "brand"}>
                        {stages[deal.stageIdx]}
                      </LdsBadge>
                    </div>
                    <div
                      style={{ color: "var(--lds-ink-muted)" }}
                      className="flex flex-wrap items-center gap-2 text-[11px]"
                    >
                      <span>{deal.account}</span>
                      <span>·</span>
                      <span>{deal.nextStep}</span>
                    </div>
                  </div>
                  <div className="lds-tabular flex shrink-0 items-center gap-2.5">
                    <div className="text-right">
                      <div
                        style={{ fontFamily: "var(--lds-font-mono)" }}
                        className="text-xs font-bold"
                      >
                        {deal.amount}
                      </div>
                      <div
                        style={{
                          fontFamily: "var(--lds-font-mono)",
                          color: "var(--lds-ink-muted)",
                        }}
                        className="text-[10px]"
                      >
                        {deal.closeDate}
                      </div>
                    </div>
                    <LdsButton
                      variant={deal.stageIdx === 4 ? "neutral" : "brand"}
                      size="sm"
                      disabled={deal.stageIdx === 4}
                      onClick={() => advanceDealStage(deal.id)}
                    >
                      <span>
                        {deal.stageIdx === 4
                          ? isZh
                            ? "已赢单"
                            : "Won"
                          : isZh
                            ? "推进"
                            : "Advance"}
                      </span>
                      {deal.stageIdx < 4 ? <LdsIcon icon={ArrowRight} size="xs" /> : null}
                    </LdsButton>
                  </div>
                </div>
              ))}
            </div>
          </LdsCard>

          <LdsCard className="min-w-0 space-y-3.5 p-4 sm:p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <LdsIcon icon={CheckSquare} size="sm" className="text-[var(--lds-brand-ink)]" />
                <h2 className="text-sm font-bold">
                  {isZh ? "今日任务与客户日程" : "Today's Tasks & Events"}
                </h2>
              </div>
              <LdsBadge tone={completedTasks === tasks.length ? "green" : "neutral"}>
                {completedTasks}/{tasks.length}
              </LdsBadge>
            </div>

            <form onSubmit={handleAddTask} className="flex items-center gap-1.5">
              <div
                style={{
                  backgroundColor: "var(--lds-surface-alt)",
                  border: "1px solid var(--lds-border)",
                  borderRadius: "var(--lds-radius-xs)",
                }}
                className="lds-input-shell min-w-0 flex-1 px-2.5 py-1"
              >
                <input
                  type="text"
                  value={newTask}
                  onChange={(e) => setNewTask(e.target.value)}
                  placeholder={isZh ? "新增今日跟进任务…" : "Add a follow-up task…"}
                  style={{ color: "var(--lds-ink)" }}
                  className="w-full bg-transparent text-xs outline-none"
                />
              </div>
              <LdsButton type="submit" variant="outline" size="sm">
                <LdsIcon icon={Plus} size="xs" />
                <span>{isZh ? "添加" : "Add"}</span>
              </LdsButton>
            </form>

            <div className="space-y-1.5">
              {tasks.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() =>
                    setTasks((prev) =>
                      prev.map((item) => (item.id === t.id ? { ...item, done: !item.done } : item))
                    )
                  }
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border-subtle)",
                    borderRadius: "var(--lds-radius-xs)",
                  }}
                  className="lds-btn-motion flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left"
                >
                  <div className="flex min-w-0 items-center gap-2">
                    <span
                      style={{
                        backgroundColor: t.done ? "var(--lds-green)" : "var(--lds-surface)",
                        border: t.done
                          ? "1px solid var(--lds-green)"
                          : "1px solid var(--lds-border)",
                        color: "var(--lds-ink-on-green)",
                      }}
                      className="inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px]"
                    >
                      {t.done ? <Check size={10} /> : null}
                    </span>
                    <span
                      style={{ color: t.done ? "var(--lds-ink-muted)" : "var(--lds-ink)" }}
                      className={`truncate text-xs font-semibold ${t.done ? "line-through" : ""}`}
                    >
                      {t.title}
                    </span>
                  </div>
                  <span
                    style={{ fontFamily: "var(--lds-font-mono)", color: "var(--lds-ink-muted)" }}
                    className="shrink-0 text-[10px]"
                  >
                    {t.due}
                  </span>
                </button>
              ))}
            </div>

            {/* Upcoming Event Strip */}
            <div
              style={{
                backgroundColor: "var(--lds-bg-sky)",
                border: "1px solid var(--lds-border-subtle)",
                borderRadius: "var(--lds-radius-sm)",
              }}
              className="flex items-center justify-between gap-2 p-3"
            >
              <div className="flex min-w-0 items-center gap-2">
                <LdsIcon icon={Calendar} size="sm" className="text-[var(--lds-brand-ink)]" />
                <div className="min-w-0">
                  <div
                    style={{ color: "var(--lds-brand-ink)" }}
                    className="truncate text-xs font-bold"
                  >
                    {isZh
                      ? "15:30 · Northstar 高层续约复盘会"
                      : "15:30 · Northstar Exec Deal Review"}
                  </div>
                  <div style={{ color: "var(--lds-ink-muted)" }} className="text-[10px]">
                    {isZh
                      ? "参会人：Elena Vance, David Park"
                      : "Attendees: Elena Vance, David Park"}
                  </div>
                </div>
              </div>
              <LdsBadge tone="brand">
                <LdsIcon icon={BarChart3} size="xs" />
                <span>Zoom</span>
              </LdsBadge>
            </div>
          </LdsCard>
        </section>
      </div>

      {/* Docked Bottom Lightning Utility Bar */}
      <LdsUtilityBar
        locale={locale}
        onSelectRecord={(id) =>
          setToast(isZh ? `从浏览历史打开 ${id}` : `Opened ${id} from Utility History`)
        }
      />
    </div>
  );
}
