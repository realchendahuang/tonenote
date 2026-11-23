import { BarChart3, CheckCircle2, FileText, Lock, RotateCcw, Search, Unlock } from "lucide-react";
import * as React from "react";
import {
  EcnAlert,
  EcnBadge,
  EcnButton,
  EcnDeskTabs,
  EcnIcon,
  EcnInput,
  EcnSectionRule,
  EcnStatRule,
  WeeklyLedgerMark,
} from "../primitives";

type BudgetDesk = "all" | "leaders" | "finance" | "graphic" | "science";
type ProofStatus = "locked" | "chart-audit" | "subbing";

interface BudgetEntry {
  id: string;
  slug: string;
  desk: Exclude<BudgetDesk, "all">;
  title: { zh: string; en: string };
  correspondent: string;
  words: number;
  charts: number;
  status: ProofStatus;
  pageSlot: string;
  notes: { zh: string; en: string };
}

const INITIAL_BUDGET: BudgetEntry[] = [
  {
    id: "st-1",
    slug: "LDR-01",
    desk: "leaders",
    title: {
      zh: "主权供应链的多中心再平衡",
      en: "The polycentric rebalancing of sovereign supply chains",
    },
    correspondent: "E. Vance · London",
    words: 1450,
    charts: 1,
    status: "locked",
    pageSlot: "P.09–10",
    notes: {
      zh: "封面社论正文已终审，钢青折线配图完成右轴刻度校对。",
      en: "Cover leader cleared final sub; steel-teal line exhibit verified for right-axis ticks.",
    },
  },
  {
    id: "st-2",
    slug: "FIN-04",
    desk: "finance",
    title: {
      zh: "中性利率重估与长期主权债溢价",
      en: "Neutral-rate reassessment and long-bond term premia",
    },
    correspondent: "H. Lindholm · Frankfurt",
    words: 1180,
    charts: 2,
    status: "chart-audit",
    pageSlot: "P.58–59",
    notes: {
      zh: "需确认 10 年期实际收益率图表的 OECD 历史基准来源注脚。",
      en: "Confirming OECD baseline Source footnote on the 10-year real-yield chart.",
    },
  },
  {
    id: "st-3",
    slug: "GRD-02",
    desk: "graphic",
    title: {
      zh: "电网储能资本开支跨国十年追踪",
      en: "A decade of cross-border grid-storage capex",
    },
    correspondent: "M. Takahashi · Singapore",
    words: 820,
    charts: 3,
    status: "locked",
    pageSlot: "P.77",
    notes: {
      zh: "全页 Graphic Detail 专题，含三组可比经济体时间序列与预测阴影。",
      en: "Full-page Graphic Detail spread with three regional series and forecast band.",
    },
  },
  {
    id: "st-4",
    slug: "SCI-03",
    desk: "science",
    title: {
      zh: "干法电极工艺的微米级良率竞赛",
      en: "The micrometre yield race in dry-electrode fabrication",
    },
    correspondent: "K. Richter · Munich",
    words: 1320,
    charts: 1,
    status: "subbing",
    pageSlot: "P.68–69",
    notes: {
      zh: "二校中，准备将电池成本曲线从对数纵轴调整为线性纵轴以提升直观度。",
      en: "In second sub; switching battery-cost axis from log to linear for print clarity.",
    },
  },
  {
    id: "st-5",
    slug: "FIN-08",
    desk: "finance",
    title: {
      zh: "港口自动化如何压缩航运保险利差",
      en: "How automated terminals compress marine-insurance spreads",
    },
    correspondent: "R. Menon · Singapore",
    words: 940,
    charts: 2,
    status: "chart-audit",
    pageSlot: "P.62",
    notes: {
      zh: "AIS 卫星周转延迟指标已完成异常值剔除，待核对暗色可读性。",
      en: "AIS turnaround latency outliers scrubbed; awaiting dark-edition ink verification.",
    },
  },
];

export default function EconomistPrintWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [entries, setEntries] = React.useState<BudgetEntry[]>(INITIAL_BUDGET);
  const [deskFilter, setDeskFilter] = React.useState<BudgetDesk>("all");
  const [statusFilter, setStatusFilter] = React.useState<"all" | ProofStatus>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_BUDGET[0].id);
  const [lockingId, setLockingId] = React.useState<string | null>(null);

  const filtered = entries.filter((item) => {
    if (deskFilter !== "all" && item.desk !== deskFilter) return false;
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      item.slug.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.correspondent.toLowerCase().includes(q)
    );
  });

  const selectedEntry = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? entries[0];

  const lockedCount = entries.filter((e) => e.status === "locked").length;
  const totalWords = entries.reduce((sum, e) => sum + e.words, 0);
  const totalCharts = entries.reduce((sum, e) => sum + e.charts, 0);

  const togglePrintLock = (id: string) => {
    setLockingId(id);
    window.setTimeout(() => {
      setEntries((prev) =>
        prev.map((item) =>
          item.id === id
            ? {
                ...item,
                status: item.status === "locked" ? "chart-audit" : "locked",
              }
            : item
        )
      );
      setLockingId(null);
    }, 360);
  };

  const resetFilters = () => {
    setDeskFilter("all");
    setStatusFilter("all");
    setQuery("");
  };

  const statusMeta = (status: ProofStatus) => {
    if (status === "locked") {
      return {
        tone: "success" as const,
        label: isZh ? "已定稿锁印" : "Print Locked",
      };
    }
    if (status === "chart-audit") {
      return {
        tone: "teal" as const,
        label: isZh ? "图表复核" : "Chart Audit",
      };
    }
    return {
      tone: "ochre" as const,
      label: isZh ? "文字校对" : "Sub-Editing",
    };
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
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Desk Masthead */}
        <header
          style={{ borderBottomColor: "var(--ecn-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex items-center gap-3">
            <WeeklyLedgerMark compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--ecn-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "编辑部印次调度台 · NO. 9418" : "EDITION DESK LEDGER · NO. 9418"}
              </div>
              <h1 className="ecn-serif-heading text-[22px] font-bold sm:text-[25px]">
                {isZh
                  ? "周刊发稿预算与数据图表校对台账"
                  : "Weekly Story Budget & Chart Proof Ledger"}
              </h1>
            </div>
          </div>

          <EcnBadge tone={lockedCount === entries.length ? "success" : "red"}>
            {isZh
              ? `锁印进度 ${lockedCount}/${entries.length}`
              : `LOCKED ${lockedCount}/${entries.length}`}
          </EcnBadge>
        </header>

        {/* Key Budget Metrics */}
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          <EcnStatRule
            label={isZh ? "计划篇目" : "SCHEDULED PIECES"}
            value={String(entries.length)}
            delta="VOL. 441"
            tone="cobalt"
          />
          <EcnStatRule
            label={isZh ? "已锁印定稿" : "PRINT LOCKED"}
            value={`${lockedCount}/${entries.length}`}
            delta={`${Math.round((lockedCount / entries.length) * 100)}%`}
            tone="teal"
          />
          <EcnStatRule
            label={isZh ? "总字数预算" : "WORD BUDGET"}
            value={totalWords.toLocaleString()}
            delta="EN/ZH"
            tone="ochre"
          />
          <EcnStatRule
            label={isZh ? "数据图表" : "DATA EXHIBITS"}
            value={String(totalCharts)}
            delta="SVG/PRINT"
            tone="red"
          />
        </div>

        {/* Desk Tabs + Search + Proof Status Chips */}
        <div className="space-y-3">
          <EcnDeskTabs
            value={deskFilter}
            onChange={setDeskFilter}
            tabs={[
              { id: "all", label: isZh ? "全部版块" : "All Desks", count: entries.length },
              { id: "leaders", label: isZh ? "社论" : "Leaders", count: 1 },
              { id: "finance", label: isZh ? "财经" : "Finance", count: 2 },
              { id: "graphic", label: isZh ? "数据" : "Graphic Detail", count: 1 },
              { id: "science", label: isZh ? "科技" : "Science", count: 1 },
            ]}
          />

          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div className="w-full sm:max-w-xs">
              <EcnInput
                id="ecn-ws-search"
                value={query}
                onChange={setQuery}
                placeholder={
                  isZh ? "搜索稿号、标题或驻外记者…" : "Search slug, headline, or bureau…"
                }
                leftIcon={<EcnIcon icon={Search} size="sm" />}
              />
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "all", label: isZh ? "全部状态" : "All States" },
                  { id: "locked", label: isZh ? "已锁印" : "Locked" },
                  { id: "chart-audit", label: isZh ? "图表复核" : "Chart Audit" },
                  { id: "subbing", label: isZh ? "校对中" : "Subbing" },
                ] as const
              ).map((chip) => (
                <EcnButton
                  key={chip.id}
                  variant={statusFilter === chip.id ? "ink" : "default"}
                  size="sm"
                  onClick={() => setStatusFilter(chip.id)}
                >
                  {chip.label}
                </EcnButton>
              ))}
            </div>
          </div>
        </div>

        {/* Main Responsive Table + Story Proof Inspector */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <EcnSectionRule
              kicker={isZh ? "印刷排期表" : "PRINT BUDGET TABLE"}
              title={
                isZh
                  ? `显示 ${filtered.length} / ${entries.length} 篇稿件`
                  : `Showing ${filtered.length} of ${entries.length} stories`
              }
            />

            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--ecn-surface)",
                  borderColor: "var(--ecn-border)",
                }}
                className="mt-3 space-y-3 border p-6 text-center"
              >
                <div className="ecn-serif-heading text-[18px] font-bold">
                  {isZh ? "当前筛选条件下没有匹配稿件" : "No stories match the active desk filters"}
                </div>
                <p style={{ color: "var(--ecn-ink-muted)" }} className="text-[13px]">
                  {isZh
                    ? "请清空关键词或重置栏目与状态筛选，以恢复完整发稿预算表。"
                    : "Clear the search query or reset desk and proof-state filters to restore the weekly ledger."}
                </p>
                <EcnButton
                  variant="primary"
                  size="sm"
                  leftIcon={<EcnIcon icon={RotateCcw} size="xs" />}
                  onClick={resetFilters}
                >
                  {isZh ? "重置全部筛选" : "Reset Desk Filters"}
                </EcnButton>
              </div>
            ) : (
              <div
                style={{ borderColor: "var(--ecn-border)" }}
                className="mt-3 overflow-x-auto border"
              >
                <table className="w-full min-w-[560px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--ecn-surface-elevated)",
                        borderBottomColor: "var(--ecn-border)",
                        color: "var(--ecn-ink-muted)",
                      }}
                      className="border-b text-[11px] font-bold tracking-[0.06em] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "稿号" : "Slug"}</th>
                      <th className="px-3 py-2.5">{isZh ? "标题与记者" : "Story & Bureau"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "字数" : "Words"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "图表" : "Charts"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((item) => {
                      const active = selectedEntry.id === item.id;
                      const st = statusMeta(item.status);
                      return (
                        <tr
                          key={item.id}
                          onClick={() => setSelectedId(item.id)}
                          style={{
                            backgroundColor: active
                              ? "var(--ecn-surface)"
                              : "var(--ecn-surface-card)",
                            borderBottomColor: "var(--ecn-rule-hairline)",
                          }}
                          className="ecn-ctrl cursor-pointer border-b"
                        >
                          <td
                            style={{
                              color: active ? "var(--ecn-primary-ink)" : "var(--ecn-ink-muted)",
                              fontFamily: "var(--ecn-font-mono)",
                            }}
                            className="ecn-tabular px-3 py-3 text-[12px] font-semibold whitespace-nowrap"
                          >
                            {item.slug}
                          </td>
                          <td className="px-3 py-3">
                            <div
                              style={{
                                color: "var(--ecn-ink)",
                                fontFamily: "var(--ecn-font-serif)",
                              }}
                              className="text-[14px] leading-[1.35] font-bold"
                            >
                              {isZh ? item.title.zh : item.title.en}
                            </div>
                            <div
                              style={{ color: "var(--ecn-ink-muted)" }}
                              className="mt-0.5 text-[11.5px]"
                            >
                              {item.correspondent} · {item.pageSlot}
                            </div>
                          </td>
                          <td
                            style={{
                              color: "var(--ecn-ink)",
                              fontFamily: "var(--ecn-font-mono)",
                            }}
                            className="ecn-tabular px-3 py-3 text-right text-[12px]"
                          >
                            {item.words.toLocaleString()}
                          </td>
                          <td
                            style={{
                              color: "var(--ecn-teal-ink)",
                              fontFamily: "var(--ecn-font-mono)",
                            }}
                            className="ecn-tabular px-3 py-3 text-right text-[12px] font-semibold"
                          >
                            {item.charts}
                          </td>
                          <td className="px-3 py-3 whitespace-nowrap">
                            <EcnBadge tone={st.tone}>{st.label}</EcnBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </div>

          {/* Right 4 Cols: Selected Story Proof Inspector */}
          <aside className="min-w-0 lg:col-span-4">
            <div
              style={{
                backgroundColor: "var(--ecn-surface)",
                borderTopWidth: "var(--ecn-top-rule-w)",
                borderTopStyle: "solid",
                borderTopColor: "var(--ecn-rule-accent)",
                borderBottomColor: "var(--ecn-border)",
              }}
              className="ecn-panel-in space-y-4 border-b p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{
                    color: "var(--ecn-primary-ink)",
                    fontFamily: "var(--ecn-font-mono)",
                  }}
                  className="text-[11px] font-bold tracking-[0.06em]"
                >
                  {selectedEntry.slug} · {selectedEntry.pageSlot}
                </span>
                <EcnBadge tone={statusMeta(selectedEntry.status).tone}>
                  {statusMeta(selectedEntry.status).label}
                </EcnBadge>
              </div>

              <h3 className="ecn-serif-heading text-[19px] font-bold">
                {isZh ? selectedEntry.title.zh : selectedEntry.title.en}
              </h3>

              <p
                style={{ color: "var(--ecn-ink-secondary)" }}
                className="text-[13px] leading-[1.6]"
              >
                {isZh ? selectedEntry.notes.zh : selectedEntry.notes.en}
              </p>

              <div
                style={{ borderTopColor: "var(--ecn-rule-hairline)" }}
                className="grid grid-cols-2 gap-3 border-t pt-3 text-[12px]"
              >
                <div>
                  <div style={{ color: "var(--ecn-ink-muted)" }}>
                    {isZh ? "驻外记者" : "Correspondent"}
                  </div>
                  <div className="mt-0.5 font-semibold">{selectedEntry.correspondent}</div>
                </div>
                <div>
                  <div style={{ color: "var(--ecn-ink-muted)" }}>
                    {isZh ? "字数 / 配图" : "Length / Charts"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ecn-font-mono)" }}
                    className="ecn-tabular mt-0.5 font-semibold"
                  >
                    {selectedEntry.words}w · {selectedEntry.charts} SVG
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <EcnButton
                  variant={selectedEntry.status === "locked" ? "default" : "primary"}
                  size="md"
                  loading={lockingId === selectedEntry.id}
                  leftIcon={
                    <EcnIcon icon={selectedEntry.status === "locked" ? Unlock : Lock} size="sm" />
                  }
                  onClick={() => togglePrintLock(selectedEntry.id)}
                >
                  {selectedEntry.status === "locked"
                    ? isZh
                      ? "解锁复审"
                      : "Reopen Proof"
                    : isZh
                      ? "批准锁印"
                      : "Lock for Print"}
                </EcnButton>
                <EcnButton
                  variant="ghost"
                  size="md"
                  leftIcon={<EcnIcon icon={BarChart3} size="sm" />}
                >
                  {isZh ? "核验图表" : "Inspect Charts"}
                </EcnButton>
              </div>

              {selectedEntry.status === "locked" ? (
                <EcnAlert
                  tone="success"
                  title={isZh ? "已进入周四截稿印版" : "Cleared for Thursday Press Lock"}
                >
                  <span className="inline-flex items-center gap-1">
                    <EcnIcon icon={CheckCircle2} size="xs" />
                    <span>
                      {isZh
                        ? "印刷版与数字有声版均已完成同步。"
                        : "Synced across print plates and narrated audio."}
                    </span>
                  </span>
                </EcnAlert>
              ) : (
                <div
                  style={{ color: "var(--ecn-ink-muted)" }}
                  className="flex items-center gap-1.5 text-[11.5px]"
                >
                  <EcnIcon icon={FileText} size="xs" />
                  <span>
                    {isZh
                      ? "截稿窗口：周四 16:00 UTC 前完成图表溯源确认。"
                      : "Deadline: confirm Source footnotes prior to Thu 16:00 UTC."}
                  </span>
                </div>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
