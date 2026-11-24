import { Bookmark, Clock, Headphones, Pause, Play, Share2 } from "lucide-react";
import * as React from "react";
import {
  EcnBadge,
  EcnButton,
  EcnChartPlate,
  EcnIcon,
  EcnSectionRule,
  EcnStatRule,
  WeeklyLedgerMark,
} from "../primitives";

type Horizon = "full" | "recent";
type SeriesKey = "asia" | "europe" | "us";

interface DataPoint {
  year: string;
  asia: number;
  europe: number;
  us: number;
}

const CAPEX_SERIES: DataPoint[] = [
  { year: "2020", asia: 0.9, europe: 0.7, us: 0.6 },
  { year: "2021", asia: 1.2, europe: 0.9, us: 0.7 },
  { year: "2022", asia: 1.6, europe: 1.2, us: 0.9 },
  { year: "2023", asia: 2.1, europe: 1.5, us: 1.3 },
  { year: "2024", asia: 2.5, europe: 1.8, us: 1.9 },
  { year: "2025", asia: 2.9, europe: 2.1, us: 2.3 },
  { year: "2026*", asia: 3.3, europe: 2.4, us: 2.7 },
];

function toX(idx: number, count: number): number {
  return count <= 1 ? 20 : 18 + (idx / (count - 1)) * 412;
}

function toY(val: number): number {
  return 154 - (val / 3.6) * 134;
}

export default function EconomistPrintContentEssay({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [horizon, setHorizon] = React.useState<Horizon>("full");
  const [visibleSeries, setVisibleSeries] = React.useState<Record<SeriesKey, boolean>>({
    asia: true,
    europe: true,
    us: true,
  });
  const [activeYear, setActiveYear] = React.useState<string>("2026*");
  const [audioPlaying, setAudioPlaying] = React.useState(false);
  const [bookmarked, setBookmarked] = React.useState(false);
  const [copiedNotice, setCopiedNotice] = React.useState(false);

  const plotted = horizon === "full" ? CAPEX_SERIES : CAPEX_SERIES.slice(3);
  const inspected = plotted.find((p) => p.year === activeYear) ?? plotted[plotted.length - 1];

  const toggleSeries = (key: SeriesKey) => {
    setVisibleSeries((prev) => {
      const next = { ...prev, [key]: !prev[key] };
      if (!next.asia && !next.europe && !next.us) return prev;
      return next;
    });
  };

  const polylinePoints = (key: SeriesKey) =>
    plotted
      .map((pt, i) => `${toX(i, plotted.length).toFixed(1)},${toY(pt[key]).toFixed(1)}`)
      .join(" ");

  const triggerShare = () => {
    setCopiedNotice(true);
    window.setTimeout(() => setCopiedNotice(false), 1800);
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
      <article className="mx-auto max-w-4xl space-y-6">
        {/* Masthead Return Strip */}
        <header
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-3.5"
        >
          <div className="flex items-center gap-3">
            <WeeklyLedgerMark compact />
            <div className="flex flex-wrap items-center gap-2">
              <EcnBadge tone="teal">GRAPHIC DETAIL</EcnBadge>
              <span
                style={{
                  color: "var(--ecn-ink-muted)",
                  fontFamily: "var(--ecn-font-mono)",
                }}
                className="ecn-tabular text-[11px]"
              >
                {isZh ? "2026 年 11 月刊 · 统计深度" : "NOV 2026 EDITION · DATA ESSAY"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <EcnButton
              variant={bookmarked ? "teal" : "default"}
              size="sm"
              leftIcon={<EcnIcon icon={Bookmark} size="xs" />}
              onClick={() => setBookmarked((v) => !v)}
            >
              {bookmarked ? (isZh ? "已收藏" : "Saved") : isZh ? "收藏" : "Save"}
            </EcnButton>
            <EcnButton
              variant="ghost"
              size="sm"
              leftIcon={<EcnIcon icon={Share2} size="xs" />}
              onClick={triggerShare}
            >
              {copiedNotice ? (isZh ? "已复制引文" : "Citation Copied") : isZh ? "引用" : "Cite"}
            </EcnButton>
          </div>
        </header>

        {/* Headline Block with 2px Red Top-Rule */}
        <div
          style={{
            borderTopWidth: "var(--ecn-top-rule-w)",
            borderTopStyle: "solid",
            borderTopColor: "var(--ecn-rule-accent)",
          }}
          className="space-y-3 pt-3"
        >
          <div
            style={{ color: "var(--ecn-primary-ink)" }}
            className="text-[11.5px] font-bold tracking-[0.08em] uppercase"
          >
            {isZh
              ? "数据新闻 · 全球电网与宏观资本开支"
              : "GRAPHIC DETAIL · GRID INVESTMENT & MACRO CAPEX"}
          </div>
          <h1 className="ecn-serif-heading text-[28px] font-bold sm:text-[36px]">
            {isZh
              ? "高压电网投资突破 GDP 3%：谁在赢得下一代工业电力红利？"
              : "Grid investment crosses 3% of GDP: who is winning the next industrial power dividend?"}
          </h1>
          <p
            style={{
              color: "var(--ecn-ink-secondary)",
              fontFamily: "var(--ecn-font-serif)",
            }}
            className="text-[17px] leading-[1.6]"
          >
            {isZh
              ? "对全球三大工业板块 2020–2026 年资本开支的追踪显示，亚洲电网升级速度领跑，而北美借政策激励在 2024 年后实现陡峭追赶。"
              : "Tracking capital spending across three industrial blocs from 2020 to 2026 reveals Asia leading grid upgrades while North America closed half the gap after 2024."}
          </p>

          {/* Audio Narration Bar */}
          <div
            style={{
              backgroundColor: "var(--ecn-surface)",
              borderColor: "var(--ecn-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5"
          >
            <div className="flex items-center gap-2.5">
              <EcnButton
                variant="ink"
                size="sm"
                leftIcon={<EcnIcon icon={audioPlaying ? Pause : Play} size="xs" />}
                onClick={() => setAudioPlaying((v) => !v)}
              >
                {audioPlaying
                  ? isZh
                    ? "暂停朗读"
                    : "Pause"
                  : isZh
                    ? "听本文有声版"
                    : "Listen to Article"}
              </EcnButton>
              <span
                style={{
                  color: "var(--ecn-ink-secondary)",
                  fontFamily: "var(--ecn-font-mono)",
                }}
                className="ecn-tabular inline-flex items-center gap-1.5 text-[11.5px]"
              >
                <EcnIcon icon={Headphones} size="xs" />
                <span>{audioPlaying ? "02:44 / 06:15" : "06:15"}</span>
              </span>
            </div>
            <span
              style={{
                color: "var(--ecn-ink-muted)",
                fontFamily: "var(--ecn-font-mono)",
              }}
              className="ecn-tabular inline-flex items-center gap-1 text-[11px]"
            >
              <EcnIcon icon={Clock} size="xs" />
              <span>{isZh ? "6 分钟精读 · 数据部" : "6 min read · Data Team"}</span>
            </span>
          </div>
        </div>

        {/* Signature Interactive Graphic Detail SVG Multi-Series Chart Plate */}
        <div style={{ borderTop: "4px solid var(--ecn-rule-accent)" }}>
          <EcnChartPlate
            title={
              isZh
                ? "清洁输电与电网储能年度资本开支"
                : "Annual clean-transmission & grid-storage capex"
            }
            subtitle={
              isZh
                ? "占区域 GDP 百分比（%），2020–2026*（*为 2026 全年预测）"
                : "% of regional GDP, 2020–26* (*full-year forecast)"
            }
            source={
              isZh
                ? "数据来源：每周评论周刊数据部；各国能源监管署及电网运营商年报汇总"
                : "Source: Weekly Ledger Data Desk; national grid regulators & utility filings"
            }
            headerRight={
              <div className="flex flex-wrap items-center gap-1.5">
                <EcnButton
                  variant={horizon === "full" ? "ink" : "default"}
                  size="sm"
                  onClick={() => setHorizon("full")}
                >
                  2020–26*
                </EcnButton>
                <EcnButton
                  variant={horizon === "recent" ? "ink" : "default"}
                  size="sm"
                  onClick={() => setHorizon("recent")}
                >
                  2023–26*
                </EcnButton>
              </div>
            }
          >
            {/* Interactive Series Toggles */}
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                {(
                  [
                    {
                      key: "asia",
                      label: isZh ? "亚太工业区" : "Asia-Pacific",
                      swatch: "var(--ecn-teal)",
                      ink: "var(--ecn-teal-ink)",
                    },
                    {
                      key: "us",
                      label: isZh ? "北美电网" : "North America",
                      swatch: "var(--ecn-primary)",
                      ink: "var(--ecn-primary-ink)",
                    },
                    {
                      key: "europe",
                      label: isZh ? "欧洲互联区" : "Europe",
                      swatch: "var(--ecn-cobalt)",
                      ink: "var(--ecn-cobalt-ink)",
                    },
                  ] as const
                ).map((s) => {
                  const active = visibleSeries[s.key];
                  return (
                    <button
                      key={s.key}
                      type="button"
                      aria-pressed={active}
                      onClick={() => toggleSeries(s.key)}
                      style={{
                        backgroundColor: active ? "var(--ecn-surface-card)" : "transparent",
                        borderColor: active ? "var(--ecn-border-strong)" : "var(--ecn-border)",
                        color: active ? s.ink : "var(--ecn-ink-muted)",
                        borderRadius: "var(--ecn-radius-xs)",
                      }}
                      className="ecn-ctrl ecn-focus inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11.5px] font-bold"
                    >
                      <span
                        style={{
                          backgroundColor: active ? s.swatch : "var(--ecn-border-strong)",
                        }}
                        className="h-2.5 w-2.5"
                      />
                      <span>{s.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Year Readout Chip */}
              <div
                style={{
                  backgroundColor: "var(--ecn-surface-inset)",
                  borderColor: "var(--ecn-border)",
                  fontFamily: "var(--ecn-font-mono)",
                }}
                className="ecn-tabular flex flex-wrap items-center gap-2.5 border px-2.5 py-1 text-[11px]"
              >
                <span className="font-bold">{inspected.year}</span>
                {visibleSeries.asia ? (
                  <span style={{ color: "var(--ecn-teal-ink)" }} className="font-semibold">
                    APAC {inspected.asia.toFixed(1)}%
                  </span>
                ) : null}
                {visibleSeries.us ? (
                  <span style={{ color: "var(--ecn-primary-ink)" }} className="font-semibold">
                    NA {inspected.us.toFixed(1)}%
                  </span>
                ) : null}
                {visibleSeries.europe ? (
                  <span style={{ color: "var(--ecn-cobalt-ink)" }} className="font-semibold">
                    EU {inspected.europe.toFixed(1)}%
                  </span>
                ) : null}
              </div>
            </div>

            {/* Inline SVG Analytical Chart (Horizontal-Only Gridlines + Right-Aligned Y-Axis) */}
            <svg
              viewBox="0 0 480 182"
              className="h-auto w-full"
              role="img"
              aria-label={
                isZh
                  ? "三大工业区清洁电网资本开支占 GDP 百分比折线图"
                  : "Clean-grid capital expenditure as percentage of GDP across three blocs"
              }
            >
              {[3.6, 2.4, 1.2, 0.0].map((tick, idx) => {
                const y = toY(tick);
                return (
                  <g key={tick}>
                    <line
                      x1="12"
                      y1={y}
                      x2="438"
                      y2={y}
                      stroke={idx === 3 ? "var(--ecn-chart-axis)" : "var(--ecn-chart-grid)"}
                      strokeWidth={idx === 3 ? 1.2 : 1}
                      strokeDasharray={idx === 3 ? undefined : "2 3"}
                    />
                    <text
                      x="474"
                      y={y + 3.5}
                      textAnchor="end"
                      fill="var(--ecn-chart-axis)"
                      fontSize="10.5"
                      style={{ fontFamily: "var(--ecn-font-mono)" }}
                    >
                      {tick.toFixed(1)}
                    </text>
                  </g>
                );
              })}

              {visibleSeries.asia ? (
                <polyline
                  fill="none"
                  stroke="var(--ecn-teal)"
                  strokeWidth="2.6"
                  points={polylinePoints("asia")}
                />
              ) : null}
              {visibleSeries.europe ? (
                <polyline
                  fill="none"
                  stroke="var(--ecn-cobalt)"
                  strokeWidth="2.4"
                  points={polylinePoints("europe")}
                />
              ) : null}
              {visibleSeries.us ? (
                <polyline
                  fill="none"
                  stroke="var(--ecn-primary)"
                  strokeWidth="2.4"
                  points={polylinePoints("us")}
                />
              ) : null}

              {plotted.map((pt, idx) => {
                const x = toX(idx, plotted.length);
                const isSelected = pt.year === inspected.year;
                return (
                  <g key={pt.year}>
                    {isSelected ? (
                      <line
                        x1={x}
                        y1="16"
                        x2={x}
                        y2="154"
                        stroke="var(--ecn-border-strong)"
                        strokeWidth="1"
                        strokeDasharray="2 2"
                      />
                    ) : null}
                    {visibleSeries.asia ? (
                      <circle
                        cx={x}
                        cy={toY(pt.asia)}
                        r={isSelected ? 4.5 : 3}
                        fill="var(--ecn-teal)"
                      />
                    ) : null}
                    {visibleSeries.europe ? (
                      <circle
                        cx={x}
                        cy={toY(pt.europe)}
                        r={isSelected ? 4.5 : 3}
                        fill="var(--ecn-cobalt)"
                      />
                    ) : null}
                    {visibleSeries.us ? (
                      <circle
                        cx={x}
                        cy={toY(pt.us)}
                        r={isSelected ? 4.5 : 3}
                        fill="var(--ecn-primary)"
                      />
                    ) : null}
                    <text
                      x={x}
                      y="173"
                      textAnchor="middle"
                      fill={isSelected ? "var(--ecn-ink)" : "var(--ecn-ink-muted)"}
                      fontWeight={isSelected ? "700" : "500"}
                      fontSize="10.5"
                      style={{ fontFamily: "var(--ecn-font-mono)" }}
                    >
                      {pt.year}
                    </text>
                  </g>
                );
              })}

              {/* Direct Economist-Style Terminal Series Annotations */}
              {plotted.length > 0 ? (
                <g>
                  {visibleSeries.asia ? (
                    <text
                      x={toX(plotted.length - 1, plotted.length) - 6}
                      y={toY(plotted[plotted.length - 1].asia) - 8}
                      textAnchor="end"
                      fill="var(--ecn-teal-ink)"
                      fontSize="9.5"
                      fontWeight="700"
                      style={{ fontFamily: "var(--ecn-font-sans)" }}
                    >
                      {isZh ? "亚太 3.3%" : "Asia 3.3%"}
                    </text>
                  ) : null}
                  {visibleSeries.us ? (
                    <text
                      x={toX(plotted.length - 1, plotted.length) - 6}
                      y={toY(plotted[plotted.length - 1].us) - 7}
                      textAnchor="end"
                      fill="var(--ecn-primary-ink)"
                      fontSize="9.5"
                      fontWeight="700"
                      style={{ fontFamily: "var(--ecn-font-sans)" }}
                    >
                      {isZh ? "北美 2.7%" : "US 2.7%"}
                    </text>
                  ) : null}
                  {visibleSeries.europe ? (
                    <text
                      x={toX(plotted.length - 1, plotted.length) - 6}
                      y={toY(plotted[plotted.length - 1].europe) + 14}
                      textAnchor="end"
                      fill="var(--ecn-cobalt-ink)"
                      fontSize="9.5"
                      fontWeight="700"
                      style={{ fontFamily: "var(--ecn-font-sans)" }}
                    >
                      {isZh ? "欧洲 2.4%" : "Europe 2.4%"}
                    </text>
                  ) : null}
                </g>
              ) : null}
            </svg>

            {/* Accessible Year Inspector Buttons */}
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--ecn-ink-muted)" }}
                className="mr-1 text-[11px] font-semibold"
              >
                {isZh ? "检视年份：" : "Inspect year:"}
              </span>
              {plotted.map((pt) => (
                <button
                  key={pt.year}
                  type="button"
                  onClick={() => setActiveYear(pt.year)}
                  style={{
                    backgroundColor:
                      inspected.year === pt.year
                        ? "var(--ecn-ink-btn-bg)"
                        : "var(--ecn-surface-elevated)",
                    color: inspected.year === pt.year ? "var(--ecn-ink-btn-fg)" : "var(--ecn-ink)",
                    borderRadius: "var(--ecn-radius-xs)",
                    fontFamily: "var(--ecn-font-mono)",
                  }}
                  className="ecn-ctrl ecn-focus ecn-tabular cursor-pointer px-2 py-0.5 text-[11px] font-semibold"
                >
                  {pt.year}
                </button>
              ))}
            </div>
          </EcnChartPlate>
        </div>

        {/* Analytical Essay Body + Pull Quote */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
          <div
            style={{
              color: "var(--ecn-ink)",
              fontFamily: "var(--ecn-font-serif)",
            }}
            className="min-w-0 space-y-4 text-[16px] leading-[1.72] md:col-span-8"
          >
            <p>
              {isZh
                ? "在过去半个世纪里，电力基础设施往往被宏观经济学家视作增长曲线背后的安静常量。然而过去六年的资本开支账本改写了这一常识：高密度算力集群、电炉炼钢与热泵电气化同时推高了电网峰谷差，迫使三大工业板块把输配电与长时储能推至财政优先级的顶端。"
                : "For half a century macroeconomists treated power transmission as a quiet constant humming behind growth models. Six years of utility filings have overturned that assumption: AI compute clusters, electric-arc furnaces and industrial heat pumps are widening peak loads simultaneously, forcing grids to the top of fiscal agendas."}
            </p>
            <p style={{ color: "var(--ecn-ink-secondary)" }}>
              {isZh
                ? "数据清晰地呈现出两条截然不同的融资轨迹。亚太经济体依靠跨省特高压通道与国有电网长期债券，早在 2023 年就将年度投入推升至 GDP 的 2.1%；北美则在税收抵免与州际并网审批简化生效后，于 2024–2026 年间录得最陡峭的边际增幅（+1.4 个百分点）。"
                : "The numbers expose two distinct financing trajectories. Asian industrial hubs leaned on long-dated grid bonds and inter-provincial corridors to cross 2.1% of GDP by 2023, whereas North America logged the steepest marginal acceleration (+1.4 percentage points) once federal tax credits and siting reforms kicked in after 2024."}
            </p>
          </div>

          <aside className="min-w-0 space-y-4 md:col-span-4">
            <blockquote
              style={{
                borderTopWidth: "var(--ecn-top-rule-w)",
                borderTopStyle: "solid",
                borderTopColor: "var(--ecn-rule-accent)",
                backgroundColor: "var(--ecn-surface)",
              }}
              className="p-4"
            >
              <p className="ecn-serif-heading text-[18px] font-bold">
                {isZh
                  ? "“决定 2030 年代工厂选址的，不是单一电价表，而是 18 个月内能否拿到可靠的高压并网批文。”"
                  : "“Industrial siting in the 2030s hinges less on headline tariffs than on securing a high-voltage interconnection permit inside 18 months.”"}
              </p>
              <footer
                style={{ color: "var(--ecn-ink-muted)" }}
                className="mt-2.5 text-[11.5px] font-semibold"
              >
                — {isZh ? "每周评论周刊能源分析栏" : "The Weekly Ledger Energy Desk"}
              </footer>
            </blockquote>

            <EcnSectionRule
              kicker={isZh ? "关键变化" : "KEY DELTA"}
              title={isZh ? "2020 → 2026* 增幅" : "2020 → 2026* Shift"}
            />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-1">
              <EcnStatRule
                label={isZh ? "亚太增幅" : "APAC EXPANSION"}
                value="+2.4 pp"
                delta="0.9% → 3.3%"
                tone="teal"
              />
              <EcnStatRule
                label={isZh ? "北美追赶" : "N. AMERICA CATCH-UP"}
                value="+2.1 pp"
                delta="0.6% → 2.7%"
                tone="red"
              />
            </div>
          </aside>
        </div>
      </article>
    </div>
  );
}
