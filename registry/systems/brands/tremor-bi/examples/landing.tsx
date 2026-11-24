import { Download, TrendingUp } from "lucide-react";
import * as React from "react";
import {
  MeridianPulseMark,
  TremorBadge,
  TremorBarList,
  TremorButton,
  TremorCard,
  TremorDeltaBadge,
  TremorSegmented,
  TremorSparkline,
  TremorTracker,
  type TrackerSlot,
} from "../primitives";

type WindowKey = "Q2" | "Q3" | "Q4";

interface SeriesPoint {
  month: string;
  revenue: number;
  grossProfit: number;
  plan: number;
}

const CHART_WINDOWS: Record<WindowKey, SeriesPoint[]> = {
  Q2: [
    { month: "Apr", revenue: 3.1, grossProfit: 2.38, plan: 2.95 },
    { month: "May", revenue: 3.35, grossProfit: 2.58, plan: 3.15 },
    { month: "Jun", revenue: 3.62, grossProfit: 2.81, plan: 3.4 },
    { month: "Jul", revenue: 3.74, grossProfit: 2.91, plan: 3.55 },
    { month: "Aug", revenue: 3.92, grossProfit: 3.06, plan: 3.72 },
    { month: "Sep", revenue: 4.18, grossProfit: 3.29, plan: 3.95 },
  ],
  Q3: [
    { month: "Jul", revenue: 3.74, grossProfit: 2.91, plan: 3.55 },
    { month: "Aug", revenue: 3.92, grossProfit: 3.06, plan: 3.72 },
    { month: "Sep", revenue: 4.18, grossProfit: 3.29, plan: 3.95 },
    { month: "Oct", revenue: 4.34, grossProfit: 3.42, plan: 4.1 },
    { month: "Nov", revenue: 4.58, grossProfit: 3.64, plan: 4.32 },
    { month: "Dec", revenue: 4.92, grossProfit: 3.91, plan: 4.55 },
  ],
  Q4: [
    { month: "Jul", revenue: 3.82, grossProfit: 2.98, plan: 3.6 },
    { month: "Aug", revenue: 4.08, grossProfit: 3.21, plan: 3.84 },
    { month: "Sep", revenue: 4.31, grossProfit: 3.41, plan: 4.05 },
    { month: "Oct", revenue: 4.62, grossProfit: 3.68, plan: 4.28 },
    { month: "Nov", revenue: 4.89, grossProfit: 3.91, plan: 4.52 },
    { month: "Dec", revenue: 5.26, grossProfit: 4.22, plan: 4.8 },
  ],
};

const SETTLEMENT_SLOTS: TrackerSlot[] = Array.from({ length: 20 }, (_, i) => ({
  date: `Dec ${String(i + 1).padStart(2, "0")}`,
  status: i === 6 ? "watch" : i === 13 ? "incident" : "ok",
  note:
    i === 6
      ? "EUR wire batch latency +3m"
      : i === 13
        ? "Reconciliation retry cleared in 92s"
        : "99.98% reconciled · 0 exceptions",
}));

export default function TremorBILandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [quarter, setQuarter] = React.useState<WindowKey>("Q4");
  const [showProfit, setShowProfit] = React.useState(true);
  const [showPlan, setShowPlan] = React.useState(true);
  const [activeIdx, setActiveIdx] = React.useState(5);
  const [trackerIdx, setTrackerIdx] = React.useState(19);
  const [exported, setExported] = React.useState(false);

  const series = CHART_WINDOWS[quarter];
  const focused = series[Math.min(activeIdx, series.length - 1)];

  const w = 520;
  const h = 190;
  const padX = 36;
  const padTop = 16;
  const padBot = 28;
  const maxY = 5.6;
  const minY = 2.0;

  const toX = (i: number) => padX + (i / (series.length - 1)) * (w - padX * 2);
  const toY = (val: number) => padTop + ((maxY - val) / (maxY - minY)) * (h - padTop - padBot);

  const buildLine = (key: "revenue" | "grossProfit" | "plan") =>
    series
      .map((d, i) => `${i === 0 ? "M" : "L"}${toX(i).toFixed(1)} ${toY(d[key]).toFixed(1)}`)
      .join(" ");

  const revLine = buildLine("revenue");
  const revArea = `${revLine} L${toX(series.length - 1).toFixed(1)} ${(h - padBot).toFixed(1)} L${toX(0).toFixed(1)} ${(h - padBot).toFixed(1)} Z`;

  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-canvas)",
        color: "var(--trm-ink)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Executive BI Header */}
      <header
        style={{
          backgroundColor: "var(--trm-bg-surface)",
          borderColor: "var(--trm-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianPulseMark className="h-7 w-7" />
            <div>
              <h1 className="text-sm font-bold text-[var(--trm-ink)] sm:text-base">
                {isZh
                  ? "子午财务分析平台 · Meridian Ledger BI"
                  : "Meridian Ledger BI · Executive Pulse"}
              </h1>
              <p className="text-xs text-[var(--trm-ink-muted)]">
                {isZh
                  ? "全球 SaaS 营收、毛利与现金流实时总览"
                  : "Global SaaS ARR, gross margin & treasury overview"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TremorSegmented
              ariaLabel={isZh ? "季度窗口" : "Quarter Window"}
              value={quarter}
              onChange={setQuarter}
              items={[
                { id: "Q2", label: "Q2 FY26" },
                { id: "Q3", label: "Q3 FY26" },
                { id: "Q4", label: "Q4 FY26" },
              ]}
            />
            <TremorButton
              variant="primary"
              size="sm"
              onClick={() => {
                setExported(true);
                window.setTimeout(() => setExported(false), 1800);
              }}
            >
              <Download size={13} />
              <span>
                {exported
                  ? isZh
                    ? "已导出 CSV"
                    : "Exported CSV"
                  : isZh
                    ? "导出简报"
                    : "Export Pack"}
              </span>
            </TremorButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* 4-Up Hairline KPI Cards with Inline Sparklines */}
        <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              title: { zh: "年度经常性收入 (ARR)", en: "Annual Recurring Rev" },
              value: quarter === "Q4" ? "$48.62M" : quarter === "Q3" ? "$44.18M" : "$39.84M",
              delta: "+14.2%",
              type: "increase" as const,
              spark: [34, 37, 39, 42, 45, 48.6],
              stroke: "var(--trm-series-1)",
            },
            {
              title: { zh: "综合毛利率 (Gross Margin)", en: "Gross Margin" },
              value: quarter === "Q4" ? "80.2%" : quarter === "Q3" ? "79.4%" : "78.1%",
              delta: "+180 bps",
              type: "moderateIncrease" as const,
              spark: [76.8, 77.4, 78.1, 78.9, 79.4, 80.2],
              stroke: "var(--trm-series-2)",
            },
            {
              title: { zh: "净美元留存率 (NDR)", en: "Net Dollar Retention" },
              value: "118.4%",
              delta: "0.0%",
              type: "unchanged" as const,
              spark: [117, 118, 118.2, 118.5, 118.3, 118.4],
              stroke: "var(--trm-series-4)",
            },
            {
              title: { zh: "回本周期 (CAC Payback)", en: "CAC Payback" },
              value: "11.4 mo",
              delta: "-1.2 mo",
              type: "increase" as const,
              spark: [13.2, 12.8, 12.4, 12.1, 11.7, 11.4],
              stroke: "var(--trm-series-3)",
            },
          ].map((kpi) => (
            <TremorCard key={kpi.title.en} className="space-y-2.5 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs font-medium text-[var(--trm-ink-muted)]">
                  {kpi.title[locale]}
                </span>
                <TremorDeltaBadge type={kpi.type} label={kpi.delta} />
              </div>
              <div
                style={{ fontFamily: "var(--trm-font-mono)" }}
                className="trm-tabular text-2xl font-bold text-[var(--trm-ink)]"
              >
                {kpi.value}
              </div>
              <TremorSparkline values={kpi.spark} strokeVar={kpi.stroke} className="h-9 w-full" />
            </TremorCard>
          ))}
        </section>

        {/* Main Analytical Split: Multi-Series SVG AreaChart (8 cols) + Revenue BarList (4 cols) */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <TremorCard className="space-y-4 p-5 lg:col-span-8">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold sm:text-base">
                  <TrendingUp size={15} style={{ color: "var(--trm-primary-ink)" }} />
                  <span>
                    {isZh
                      ? `月度营收、毛利与预算走势 (${quarter})`
                      : `Monthly Revenue, Gross Profit & Plan (${quarter})`}
                  </span>
                </h2>
                <p className="mt-0.5 text-xs text-[var(--trm-ink-muted)]">
                  {isZh
                    ? "点击下方数据节点或图例胶囊，实时对比实际营收与预算基线（单位：$M USD）。"
                    : "Click any month node or legend chip to inspect actuals versus plan ($M USD)."}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5 text-xs">
                <span
                  style={{
                    backgroundColor: "var(--trm-primary-soft)",
                    color: "var(--trm-primary-ink-soft)",
                    borderColor: "var(--trm-primary-border)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="inline-flex items-center gap-1.5 border px-2 py-1 font-medium"
                >
                  <span
                    style={{ backgroundColor: "var(--trm-series-1)" }}
                    className="h-2 w-2 rounded-full"
                  />
                  <span>{isZh ? "实际营收" : "Revenue"}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setShowProfit((v) => !v)}
                  style={{
                    backgroundColor: showProfit
                      ? "var(--trm-emerald-soft)"
                      : "var(--trm-bg-subtle)",
                    color: showProfit ? "var(--trm-emerald-ink)" : "var(--trm-ink-muted)",
                    borderColor: showProfit ? "var(--trm-emerald-border)" : "var(--trm-border)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="trm-ctrl trm-focus inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 font-medium"
                >
                  <span
                    style={{ backgroundColor: "var(--trm-series-2)" }}
                    className="h-2 w-2 rounded-full"
                  />
                  <span>{isZh ? "毛利" : "Gross Profit"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShowPlan((v) => !v)}
                  style={{
                    backgroundColor: showPlan ? "var(--trm-amber-soft)" : "var(--trm-bg-subtle)",
                    color: showPlan ? "var(--trm-amber-ink)" : "var(--trm-ink-muted)",
                    borderColor: showPlan ? "var(--trm-amber-border)" : "var(--trm-border)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="trm-ctrl trm-focus inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 font-medium"
                >
                  <span
                    style={{ backgroundColor: "var(--trm-series-3)" }}
                    className="h-2 w-2 rounded-full"
                  />
                  <span>{isZh ? "预算线" : "Plan"}</span>
                </button>
              </div>
            </div>

            {/* Active Month Callout Strip */}
            <div
              style={{
                backgroundColor: "var(--trm-bg-subtle)",
                borderColor: "var(--trm-border)",
                borderRadius: "var(--trm-radius-sm)",
                fontFamily: "var(--trm-font-mono)",
              }}
              className="trm-tabular flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs"
            >
              <span className="font-semibold text-[var(--trm-ink)]">
                {focused.month} · {quarter}
              </span>
              <div className="flex flex-wrap items-center gap-4">
                <span style={{ color: "var(--trm-primary-ink)" }}>
                  Rev: ${focused.revenue.toFixed(2)}M
                </span>
                {showProfit ? (
                  <span style={{ color: "var(--trm-emerald-ink)" }}>
                    GP: ${focused.grossProfit.toFixed(2)}M
                  </span>
                ) : null}
                {showPlan ? (
                  <span style={{ color: "var(--trm-amber-ink)" }}>
                    Plan: ${focused.plan.toFixed(2)}M
                  </span>
                ) : null}
              </div>
            </div>

            {/* Multi-Series Responsive SVG AreaChart */}
            <div className="w-full overflow-x-auto">
              <svg
                viewBox={`0 0 ${w} ${h}`}
                className="h-auto w-full min-w-[340px]"
                role="img"
                aria-label={
                  isZh ? "月度营收多序列面积图" : "Monthly multi-series revenue area chart"
                }
              >
                {[2.5, 3.5, 4.5, 5.5].map((tick) => {
                  const y = toY(tick);
                  return (
                    <g key={tick}>
                      <line
                        x1={padX}
                        y1={y}
                        x2={w - padX}
                        y2={y}
                        stroke="var(--trm-border)"
                        strokeDasharray="3 3"
                      />
                      <text
                        x={4}
                        y={y + 3}
                        fill="var(--trm-ink-muted)"
                        fontSize="10"
                        fontFamily="var(--trm-font-mono)"
                      >
                        ${tick.toFixed(1)}
                      </text>
                    </g>
                  );
                })}

                <path d={revArea} fill="var(--trm-series-1)" fillOpacity="0.12" />
                <path
                  d={revLine}
                  fill="none"
                  stroke="var(--trm-series-1)"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {showProfit ? (
                  <path
                    d={buildLine("grossProfit")}
                    fill="none"
                    stroke="var(--trm-series-2)"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                ) : null}

                {showPlan ? (
                  <path
                    d={buildLine("plan")}
                    fill="none"
                    stroke="var(--trm-series-3)"
                    strokeWidth="1.8"
                    strokeDasharray="5 4"
                    strokeLinecap="round"
                  />
                ) : null}

                {series.map((pt, i) => {
                  const cx = toX(i);
                  const cy = toY(pt.revenue);
                  const selected = i === activeIdx;
                  return (
                    <g key={pt.month} className="cursor-pointer" onClick={() => setActiveIdx(i)}>
                      <circle
                        cx={cx}
                        cy={cy}
                        r={selected ? 5 : 3.5}
                        fill="var(--trm-series-1)"
                        stroke="var(--trm-bg-surface)"
                        strokeWidth="2"
                      />
                      <text
                        x={cx}
                        y={h - 6}
                        textAnchor="middle"
                        fill={selected ? "var(--trm-ink)" : "var(--trm-ink-muted)"}
                        fontSize="10.5"
                        fontWeight={selected ? "700" : "500"}
                        fontFamily="var(--trm-font-mono)"
                      >
                        {pt.month}
                      </text>
                    </g>
                  );
                })}
              </svg>
            </div>
          </TremorCard>

          {/* Right Column: Ranked BarList + Treasury SLA Tracker */}
          <div className="space-y-4 lg:col-span-4">
            <TremorCard className="space-y-3.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">
                  {isZh ? "营收渠道贡献 (BarList)" : "Revenue by Channel"}
                </h2>
                <TremorBadge tone="primary">{quarter}</TremorBadge>
              </div>
              <TremorBarList
                items={[
                  {
                    name: isZh ? "北美企业直签" : "North America Direct",
                    value: 21800,
                    displayValue: "$21.8M",
                  },
                  {
                    name: isZh ? "亚太渠道生态" : "APAC Partner Channel",
                    value: 14600,
                    displayValue: "$14.6M",
                  },
                  {
                    name: isZh ? "欧洲自助订阅" : "EMEA Self-Serve",
                    value: 8420,
                    displayValue: "$8.4M",
                  },
                  {
                    name: isZh ? "全球用量计费" : "Usage API Overages",
                    value: 3800,
                    displayValue: "$3.8M",
                  },
                ]}
              />
            </TremorCard>

            <TremorCard className="space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold">
                  {isZh ? "资金清结算健康度" : "Treasury Settlement SLA"}
                </h2>
                <TremorBadge tone="emerald">99.96%</TremorBadge>
              </div>
              <TremorTracker
                slots={SETTLEMENT_SLOTS}
                selectedIndex={trackerIdx}
                onSelect={setTrackerIdx}
              />
              <div
                style={{
                  backgroundColor: "var(--trm-bg-subtle)",
                  borderRadius: "var(--trm-radius-sm)",
                  fontFamily: "var(--trm-font-mono)",
                }}
                className="trm-tabular flex items-center justify-between gap-2 px-2.5 py-1.5 text-[11px] text-[var(--trm-ink-secondary)]"
              >
                <span>{SETTLEMENT_SLOTS[trackerIdx].date}</span>
                <span className="truncate">{SETTLEMENT_SLOTS[trackerIdx].note}</span>
              </div>
            </TremorCard>
          </div>
        </section>
      </main>
    </div>
  );
}
