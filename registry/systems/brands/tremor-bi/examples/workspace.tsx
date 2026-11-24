import { BarChart3, RotateCcw, Search, X } from "lucide-react";
import * as React from "react";
import {
  MeridianPulseMark,
  TremorBadge,
  TremorButton,
  TremorCard,
  TremorDeltaBadge,
  TremorSegmented,
  type TremorDeltaType,
} from "../primitives";

type RegionFilter = "all" | "na" | "apac" | "emea";

interface CohortLedgerRow {
  id: string;
  account: { zh: string; en: string };
  region: Exclude<RegionFilter, "all">;
  segment: string;
  actualM: number;
  planM: number;
  marginPct: string;
  delta: string;
  deltaType: TremorDeltaType;
  reconciled: boolean;
}

const INITIAL_LEDGER: CohortLedgerRow[] = [
  {
    id: "ACC-4012",
    account: { zh: "北美金融核心集群", en: "NA FinServ Core Cohort" },
    region: "na",
    segment: "Enterprise",
    actualM: 12.4,
    planM: 11.2,
    marginPct: "82.4%",
    delta: "+10.7%",
    deltaType: "increase",
    reconciled: true,
  },
  {
    id: "ACC-4019",
    account: { zh: "亚太跨境制造客户群", en: "APAC Manufacturing Tier" },
    region: "apac",
    segment: "Enterprise",
    actualM: 9.8,
    planM: 9.1,
    marginPct: "79.8%",
    delta: "+7.7%",
    deltaType: "moderateIncrease",
    reconciled: true,
  },
  {
    id: "ACC-4024",
    account: { zh: "欧洲零售 SaaS 客户群", en: "EMEA Retail Cloud Cohort" },
    region: "emea",
    segment: "Mid-Market",
    actualM: 6.2,
    planM: 6.4,
    marginPct: "74.5%",
    delta: "-3.1%",
    deltaType: "decrease",
    reconciled: false,
  },
  {
    id: "ACC-4031",
    account: { zh: "新加坡医疗数据账套", en: "SG Healthcare Analytics" },
    region: "apac",
    segment: "Mid-Market",
    actualM: 5.4,
    planM: 5.1,
    marginPct: "81.1%",
    delta: "+5.9%",
    deltaType: "increase",
    reconciled: false,
  },
  {
    id: "ACC-4038",
    account: { zh: "北美自助研发团队包", en: "NA Self-Serve Dev Teams" },
    region: "na",
    segment: "Growth",
    actualM: 7.9,
    planM: 7.9,
    marginPct: "84.0%",
    delta: "0.0%",
    deltaType: "unchanged",
    reconciled: true,
  },
];

export default function TremorBIWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rows, setRows] = React.useState<CohortLedgerRow[]>(INITIAL_LEDGER);
  const [region, setRegion] = React.useState<RegionFilter>("all");
  const [query, setQuery] = React.useState("");
  const [onlyPending, setOnlyPending] = React.useState(false);
  const [inspectId, setInspectId] = React.useState<string | null>("ACC-4024");

  const filtered = rows.filter((r) => {
    const matchRegion = region === "all" || r.region === region;
    const matchPending = !onlyPending || !r.reconciled;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      r.id.toLowerCase().includes(q) ||
      r.account.zh.toLowerCase().includes(q) ||
      r.account.en.toLowerCase().includes(q) ||
      r.segment.toLowerCase().includes(q);
    return matchRegion && matchPending && matchQuery;
  });

  const maxBarVal = Math.max(1, ...rows.map((r) => Math.max(r.actualM, r.planM)));
  const inspected = rows.find((r) => r.id === inspectId) ?? null;

  const markReconciled = (id: string) => {
    setRows((prev) => prev.map((r) => (r.id === id ? { ...r, reconciled: true } : r)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--trm-bg-canvas)",
        color: "var(--trm-ink)",
        fontFamily: "var(--trm-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Bar */}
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
                {isZh ? "分区域营收实绩与账目下钻台" : "Regional Actuals vs. Plan Drilldown"}
              </h1>
              <p className="text-xs text-[var(--trm-ink-muted)]">
                {isZh
                  ? "分组柱状图对比实绩与预算，并支持按区域筛选、复核封账与明细检查"
                  : "Compare grouped actual vs. plan bars alongside filterable cohort ledger reconciliation"}
              </p>
            </div>
          </div>

          <TremorSegmented
            ariaLabel={isZh ? "区域筛选" : "Region Filter"}
            value={region}
            onChange={setRegion}
            items={[
              { id: "all", label: isZh ? "全球" : "Global" },
              { id: "na", label: "NA" },
              { id: "apac", label: "APAC" },
              { id: "emea", label: "EMEA" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {/* Grouped SVG BarChart: Actual vs Plan */}
        <TremorCard className="space-y-3 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold">
              <BarChart3 size={15} style={{ color: "var(--trm-primary-ink)" }} />
              <span>
                {isZh ? "各客户群实绩 vs 预算 ($M USD)" : "Cohort Actual vs. Plan ($M USD)"}
              </span>
            </h2>
            <div className="flex items-center gap-3 text-xs text-[var(--trm-ink-secondary)]">
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--trm-series-1)" }}
                  className="h-2.5 w-2.5 rounded-[2px]"
                />
                <span>{isZh ? "实绩 Actual" : "Actual"}</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span
                  style={{ backgroundColor: "var(--trm-bg-muted)" }}
                  className="h-2.5 w-2.5 rounded-[2px]"
                />
                <span>{isZh ? "预算 Plan" : "Plan"}</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-5">
            {rows.map((item) => {
              const actualPct = Math.round((item.actualM / maxBarVal) * 100);
              const planPct = Math.round((item.planM / maxBarVal) * 100);
              const active = inspectId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setInspectId(item.id)}
                  style={{
                    backgroundColor: active ? "var(--trm-primary-soft)" : "var(--trm-bg-subtle)",
                    borderColor: active ? "var(--trm-primary-border)" : "var(--trm-border)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="trm-ctrl trm-focus flex cursor-pointer flex-col justify-between border p-2.5 text-left"
                >
                  <div className="flex h-24 items-end justify-center gap-2 pt-2">
                    <div
                      style={{
                        height: `${actualPct}%`,
                        backgroundColor:
                          item.actualM < item.planM ? "var(--trm-rose)" : "var(--trm-series-1)",
                        borderRadius: "3px 3px 0 0",
                      }}
                      className="trm-bar-grow w-5"
                    />
                    <div
                      style={{
                        height: `${planPct}%`,
                        backgroundColor: "var(--trm-bg-muted)",
                        borderRadius: "3px 3px 0 0",
                      }}
                      className="trm-bar-grow w-5"
                    />
                  </div>
                  <div className="mt-2 border-t border-[var(--trm-border)] pt-1.5">
                    <div
                      style={{ fontFamily: "var(--trm-font-mono)" }}
                      className="trm-tabular text-[11px] font-bold text-[var(--trm-ink)]"
                    >
                      ${item.actualM.toFixed(1)}M
                    </div>
                    <div className="truncate text-[10.5px] text-[var(--trm-ink-muted)]">
                      {item.id} · {item.region.toUpperCase()}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </TremorCard>

        {/* Search & Pending Filter Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative min-w-0 flex-1 sm:max-w-sm">
            <Search
              size={14}
              className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--trm-ink-muted)]"
            />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label={isZh ? "搜索账套编号或客户群" : "Search account ID or cohort"}
              placeholder={
                isZh ? "按账套编号、区域或层级搜索..." : "Filter by ID, cohort, or segment..."
              }
              style={{
                backgroundColor: "var(--trm-bg-surface)",
                color: "var(--trm-ink)",
                borderColor: "var(--trm-border-strong)",
                borderRadius: "var(--trm-radius-sm)",
              }}
              className="trm-ctrl trm-focus w-full border py-1.5 pr-3 pl-8 text-xs placeholder:text-[var(--trm-ink-muted)] sm:text-sm"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <TremorButton
              variant={onlyPending ? "light" : "secondary"}
              size="sm"
              onClick={() => setOnlyPending((v) => !v)}
            >
              {isZh ? "仅看未核销账套" : "Unreconciled Only"}
            </TremorButton>
            {region !== "all" || query || onlyPending ? (
              <TremorButton
                variant="secondary"
                size="sm"
                onClick={() => {
                  setRegion("all");
                  setQuery("");
                  setOnlyPending(false);
                }}
              >
                <RotateCcw size={12} />
                <span>{isZh ? "重置筛选" : "Reset"}</span>
              </TremorButton>
            ) : null}
          </div>
        </div>

        {/* Ledger Table + Inspection Drawer */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <TremorCard
            className={
              inspected ? "overflow-hidden lg:col-span-8" : "overflow-hidden lg:col-span-12"
            }
          >
            {filtered.length === 0 ? (
              <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                <div className="text-sm font-semibold text-[var(--trm-ink)]">
                  {isZh ? "当前筛选条件下无匹配账套" : "No matching cohort accounts"}
                </div>
                <p className="max-w-sm text-xs text-[var(--trm-ink-muted)]">
                  {isZh
                    ? "清空区域或核销筛选即可重新加载全部季度营收明细。"
                    : "Reset region or reconciliation filters to restore the full quarterly ledger."}
                </p>
                <TremorButton
                  variant="light"
                  size="sm"
                  onClick={() => {
                    setRegion("all");
                    setQuery("");
                    setOnlyPending(false);
                  }}
                >
                  <RotateCcw size={12} />
                  <span>{isZh ? "一键重置条件" : "Reset All Filters"}</span>
                </TremorButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--trm-bg-subtle)",
                        borderColor: "var(--trm-border)",
                      }}
                      className="border-b text-[11px] font-semibold text-[var(--trm-ink-muted)]"
                    >
                      <th className="px-3.5 py-2.5">{isZh ? "账套 / 客户群" : "Account Cohort"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "实绩" : "Actual"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "毛利率" : "Margin"}</th>
                      <th className="px-3 py-2.5">{isZh ? "预算偏差" : "Variance"}</th>
                      <th className="px-3 py-2.5">{isZh ? "复核状态" : "Audit"}</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--trm-border)]">
                    {filtered.map((row) => (
                      <tr
                        key={row.id}
                        style={{
                          backgroundColor:
                            inspectId === row.id ? "var(--trm-primary-soft)" : "transparent",
                        }}
                        className="trm-ctrl"
                      >
                        <td className="px-3.5 py-3">
                          <button
                            type="button"
                            onClick={() => setInspectId(row.id)}
                            className="trm-focus cursor-pointer text-left"
                          >
                            <div className="font-semibold text-[var(--trm-ink)]">
                              {row.account[locale]}
                            </div>
                            <div
                              style={{ fontFamily: "var(--trm-font-mono)" }}
                              className="mt-0.5 text-[11px] text-[var(--trm-ink-muted)]"
                            >
                              {row.id} · {row.region.toUpperCase()} · {row.segment}
                            </div>
                          </button>
                        </td>
                        <td
                          style={{ fontFamily: "var(--trm-font-mono)" }}
                          className="trm-tabular px-3 py-3 text-right font-semibold text-[var(--trm-ink)]"
                        >
                          ${row.actualM.toFixed(2)}M
                        </td>
                        <td
                          style={{ fontFamily: "var(--trm-font-mono)" }}
                          className="trm-tabular px-3 py-3 text-right text-[var(--trm-ink-secondary)]"
                        >
                          {row.marginPct}
                        </td>
                        <td className="px-3 py-3">
                          <TremorDeltaBadge type={row.deltaType} label={row.delta} />
                        </td>
                        <td className="px-3 py-3">
                          <TremorBadge tone={row.reconciled ? "emerald" : "amber"}>
                            {row.reconciled
                              ? isZh
                                ? "已核销"
                                : "Reconciled"
                              : isZh
                                ? "待复核"
                                : "Pending"}
                          </TremorBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </TremorCard>

          {inspected ? (
            <TremorCard key={inspected.id} className="trm-slide-in space-y-4 p-4 lg:col-span-4">
              <div className="flex items-start justify-between gap-2 border-b border-[var(--trm-border)] pb-3">
                <div className="min-w-0">
                  <div
                    style={{ fontFamily: "var(--trm-font-mono)" }}
                    className="text-[11px] font-semibold text-[var(--trm-primary-ink)]"
                  >
                    {inspected.id}
                  </div>
                  <h2 className="mt-0.5 truncate text-sm font-bold text-[var(--trm-ink)]">
                    {inspected.account[locale]}
                  </h2>
                </div>
                <button
                  type="button"
                  aria-label={isZh ? "关闭账套抽屉" : "Close account drawer"}
                  onClick={() => setInspectId(null)}
                  style={{
                    backgroundColor: "var(--trm-bg-subtle)",
                    borderRadius: "var(--trm-radius-sm)",
                  }}
                  className="trm-ctrl trm-focus cursor-pointer p-1.5 text-[var(--trm-ink-secondary)]"
                >
                  <X size={14} />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                {[
                  { label: isZh ? "实绩营收" : "Actual", val: `$${inspected.actualM.toFixed(2)}M` },
                  { label: isZh ? "季度预算" : "Plan", val: `$${inspected.planM.toFixed(2)}M` },
                  { label: isZh ? "综合毛利" : "Gross Margin", val: inspected.marginPct },
                  { label: isZh ? "偏差率" : "Variance", val: inspected.delta },
                ].map((kv) => (
                  <div
                    key={kv.label}
                    style={{
                      backgroundColor: "var(--trm-bg-subtle)",
                      borderRadius: "var(--trm-radius-sm)",
                    }}
                    className="p-2.5"
                  >
                    <div className="text-[11px] text-[var(--trm-ink-muted)]">{kv.label}</div>
                    <div
                      style={{ fontFamily: "var(--trm-font-mono)" }}
                      className="trm-tabular mt-0.5 font-bold text-[var(--trm-ink)]"
                    >
                      {kv.val}
                    </div>
                  </div>
                ))}
              </div>

              <TremorButton
                variant={inspected.reconciled ? "secondary" : "primary"}
                size="sm"
                className="w-full"
                disabled={inspected.reconciled}
                onClick={() => markReconciled(inspected.id)}
              >
                {inspected.reconciled
                  ? isZh
                    ? "已完成财务封账复核"
                    : "Reconciliation Signed Off"
                  : isZh
                    ? "确认并标记已核销"
                    : "Approve & Mark Reconciled"}
              </TremorButton>
            </TremorCard>
          ) : null}
        </div>
      </main>
    </div>
  );
}
