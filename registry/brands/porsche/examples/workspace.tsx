import * as React from "react";
import { Check, FileText, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import {
  PorscheButton,
  PorscheCard,
  PorscheTag,
  type PorscheTagTone,
  StuttgartMark,
} from "../primitives";

interface BuildAllocation {
  commissionId: string;
  model: string;
  series: "GT-91" | "Carrera" | "Touring";
  paint: { zh: string; en: string };
  paintHex: string;
  stage: "scheduled" | "paint-shop" | "qa-track" | "hold";
  eta: string;
  dealer: string;
  options: string[];
  totalEur: string;
}

const ALLOCATIONS: BuildAllocation[] = [
  {
    commissionId: "SD91-2026-0418",
    model: "SD-91 Turbo S Track",
    series: "GT-91",
    paint: { zh: "冰川蜡灰", en: "Chalk Gray" },
    paintHex: "#d2d5dc",
    stage: "qa-track",
    eta: "2026-12-04",
    dealer: "Stuttgart Zentrum",
    options: ["M-450 Ceramic Brakes", "M-630 Chrono Package", "M-082 90L Tank"],
    totalEur: "€264,120",
  },
  {
    commissionId: "SD91-2026-0529",
    model: "SD-91 GT Touring",
    series: "Touring",
    paint: { zh: "龙胆深蓝", en: "Gentian Blue" },
    paintHex: "#1c335e",
    stage: "paint-shop",
    eta: "2026-12-18",
    dealer: "Munich South",
    options: ["M-250 7-Speed Manual", "M-P11 Carbon Buckets", "M-8LH Front Lift"],
    totalEur: "€211,850",
  },
  {
    commissionId: "SD91-2026-0611",
    model: "SD-91 Carrera",
    series: "Carrera",
    paint: { zh: "卡拉拉纯白", en: "Carrara White" },
    paintHex: "#f4f5f7",
    stage: "scheduled",
    eta: "2027-01-14",
    dealer: "Zurich Airport",
    options: ["M-0P9 Sport Exhaust", "M-1N3 Power Steering Plus"],
    totalEur: "€142,400",
  },
  {
    commissionId: "SD91-2026-0704",
    model: "SD-91 Turbo S Track",
    series: "GT-91",
    paint: { zh: "曜石金属黑", en: "Agate Obsidian" },
    paintHex: "#202228",
    stage: "hold",
    eta: "TBD",
    dealer: "Shanghai West",
    options: ["M-450 Ceramic Brakes", "M-PTS Custom Paint Hold"],
    totalEur: "€279,900",
  },
];

const STAGE_META: Record<
  BuildAllocation["stage"],
  { tone: PorscheTagTone; zh: string; en: string }
> = {
  scheduled: { tone: "info", zh: "已排产", en: "Scheduled" },
  "paint-shop": { tone: "warning", zh: "涂装车间", en: "Paint Shop" },
  "qa-track": { tone: "success", zh: "赛道终检", en: "Track QA" },
  hold: { tone: "error", zh: "定制复核", en: "Spec Hold" },
};

export default function PorscheWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [seriesFilter, setSeriesFilter] = React.useState<"ALL" | BuildAllocation["series"]>("ALL");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(ALLOCATIONS[0].commissionId);
  const [locking, setLocking] = React.useState(false);
  const [lockedMap, setLockedMap] = React.useState<Record<string, boolean>>({});

  const visible = ALLOCATIONS.filter((row) => {
    if (seriesFilter !== "ALL" && row.series !== seriesFilter) return false;
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return (
      row.commissionId.toLowerCase().includes(q) ||
      row.model.toLowerCase().includes(q) ||
      row.dealer.toLowerCase().includes(q) ||
      row.paint.en.toLowerCase().includes(q) ||
      row.paint.zh.includes(q)
    );
  });

  const activeBuild =
    visible.find((r) => r.commissionId === selectedId) ?? visible[0] ?? ALLOCATIONS[0];

  const resetFilters = () => {
    setSeriesFilter("ALL");
    setSearch("");
  };

  const handleFreezeSpec = () => {
    setLocking(true);
    window.setTimeout(() => {
      setLockedMap((prev) => ({ ...prev, [activeBuild.commissionId]: true }));
      setLocking(false);
    }, 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--prs-border)] pb-4">
          <div className="flex items-center gap-3">
            <StuttgartMark className="h-7 w-7" />
            <div>
              <h1
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-lg font-bold tracking-[-0.02em]"
              >
                {isZh ? "斯图加特工厂排产与配额工作台" : "Factory Allocation & Build Workbench"}
              </h1>
              <p className="text-xs text-[var(--prs-ink-muted)]">
                {isZh
                  ? `当前筛选命中 ${visible.length} / ${ALLOCATIONS.length} 份定制车单`
                  : `Showing ${visible.length} of ${ALLOCATIONS.length} commissioned allocations`}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {(["ALL", "GT-91", "Touring", "Carrera"] as const).map((s) => (
              <button
                key={s}
                type="button"
                onClick={() => setSeriesFilter(s)}
                style={{
                  backgroundColor:
                    seriesFilter === s ? "var(--prs-cta-bg)" : "var(--prs-bg-surface)",
                  color: seriesFilter === s ? "var(--prs-cta-fg)" : "var(--prs-ink-secondary)",
                  borderRadius: "var(--prs-radius-sm)",
                }}
                className="prs-motion cursor-pointer px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
              >
                {s === "ALL" ? (isZh ? "全部车系" : "All Series") : s}
              </button>
            ))}
          </div>
        </div>

        {/* Search Strip */}
        <div className="relative max-w-sm">
          <Search
            size={14}
            className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--prs-ink-muted)]"
          />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              isZh ? "检索排产单号、中心或车漆…" : "Search commission ID, dealer, paint…"
            }
            aria-label={isZh ? "检索工厂排产单" : "Search allocations"}
            style={{
              backgroundColor: "var(--prs-bg-canvas)",
              borderColor: "var(--prs-border-strong)",
              borderRadius: "var(--prs-radius-sm)",
              color: "var(--prs-ink)",
            }}
            className="prs-input-ring w-full border py-2 pr-3 pl-9 text-xs outline-none"
          />
        </div>

        {/* Split Table + Build Sheet Inspector */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <PorscheCard surface="canvas" className="overflow-hidden">
              {visible.length === 0 ? (
                <div className="flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <SlidersHorizontal size={22} className="text-[var(--prs-ink-muted)]" />
                  <div>
                    <div className="text-sm font-bold text-[var(--prs-ink)]">
                      {isZh ? "暂无匹配的工厂配额订单" : "No Matching Factory Allocations"}
                    </div>
                    <p className="mt-1 text-xs text-[var(--prs-ink-muted)]">
                      {isZh
                        ? "当前车系过滤或搜索条件未命中排产记录，可一键恢复完整配额列表。"
                        : "Your current series filter or search query returned zero build slots."}
                    </p>
                  </div>
                  <PorscheButton variant="primary" size="sm" onClick={resetFilters}>
                    <RotateCcw size={13} />
                    <span>{isZh ? "恢复全部排产单" : "Reset Allocation Filters"}</span>
                  </PorscheButton>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="border-b border-[var(--prs-border)] bg-[var(--prs-bg-surface)] text-[11px] font-semibold text-[var(--prs-ink-muted)]">
                        <th className="px-4 py-3">{isZh ? "排产编号" : "Commission"}</th>
                        <th className="px-4 py-3">{isZh ? "车型与车漆" : "Model & Paint"}</th>
                        <th className="px-4 py-3">{isZh ? "工位阶段" : "Stage"}</th>
                        <th className="px-4 py-3 text-right">{isZh ? "交付总价" : "Total"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--prs-border)]">
                      {visible.map((row) => {
                        const isSel = row.commissionId === activeBuild.commissionId;
                        const st = STAGE_META[row.stage];
                        return (
                          <tr
                            key={row.commissionId}
                            onClick={() => setSelectedId(row.commissionId)}
                            style={{
                              backgroundColor: isSel ? "var(--prs-bg-surface)" : "transparent",
                            }}
                            className="prs-motion cursor-pointer hover:bg-[var(--prs-bg-hover)]"
                          >
                            <td className="px-4 py-3.5 font-mono font-semibold text-[var(--prs-ink)]">
                              {row.commissionId}
                              <div className="mt-0.5 font-sans text-[11px] font-normal text-[var(--prs-ink-muted)]">
                                {row.dealer}
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="font-semibold text-[var(--prs-ink)]">{row.model}</div>
                              <div className="mt-1 inline-flex items-center gap-1.5 text-[11px] text-[var(--prs-ink-muted)]">
                                <span
                                  style={{ backgroundColor: row.paintHex }}
                                  className="h-2.5 w-2.5 rounded-full border border-[var(--prs-border-strong)]"
                                />
                                <span>{isZh ? row.paint.zh : row.paint.en}</span>
                              </div>
                            </td>
                            <td className="px-4 py-3.5">
                              <PorscheTag tone={st.tone}>{isZh ? st.zh : st.en}</PorscheTag>
                            </td>
                            <td className="prs-tabular px-4 py-3.5 text-right font-mono font-semibold text-[var(--prs-ink)]">
                              {row.totalEur}
                              <div className="mt-0.5 text-[10px] font-normal text-[var(--prs-ink-muted)]">
                                ETA {row.eta}
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </PorscheCard>
          </div>

          {/* Right: Build Sheet Inspector */}
          <div className="min-w-0 lg:col-span-4">
            <PorscheCard surface="surface" className="space-y-4 p-5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-mono text-[11px] text-[var(--prs-ink-muted)]">
                    {activeBuild.commissionId}
                  </div>
                  <h2
                    style={{ fontFamily: "var(--prs-font-display)" }}
                    className="mt-0.5 text-base font-bold"
                  >
                    {activeBuild.model}
                  </h2>
                </div>
                <PorscheTag tone={STAGE_META[activeBuild.stage].tone}>
                  {isZh ? STAGE_META[activeBuild.stage].zh : STAGE_META[activeBuild.stage].en}
                </PorscheTag>
              </div>

              <div
                style={{
                  backgroundColor: "var(--prs-bg-canvas)",
                  borderColor: "var(--prs-border)",
                  borderRadius: "var(--prs-radius-sm)",
                }}
                className="space-y-2 border p-3.5 text-xs"
              >
                <div className="flex items-center gap-1.5 font-semibold text-[var(--prs-ink)]">
                  <FileText size={13} />
                  <span>{isZh ? "工厂选装代码清单" : "Factory Option Codes"}</span>
                </div>
                <ul className="space-y-1.5 font-mono text-[11px] text-[var(--prs-ink-secondary)]">
                  {activeBuild.options.map((opt) => (
                    <li key={opt} className="flex items-center gap-2">
                      <span className="h-1 w-1 rounded-full bg-[var(--prs-ink)]" />
                      <span>{opt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="prs-tabular flex items-baseline justify-between border-t border-[var(--prs-border)] pt-3">
                <span className="text-xs text-[var(--prs-ink-muted)]">
                  {isZh ? "含选装交付总额" : "Configured Total"}
                </span>
                <span className="font-mono text-lg font-bold text-[var(--prs-ink)]">
                  {activeBuild.totalEur}
                </span>
              </div>

              {lockedMap[activeBuild.commissionId] ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--prs-success-soft)",
                    color: "var(--prs-success-ink)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="flex items-center justify-center gap-1.5 px-3 py-2.5 text-xs font-semibold"
                >
                  <Check size={14} />
                  <span>{isZh ? "生产规格已冻结" : "Production Spec Frozen"}</span>
                </div>
              ) : (
                <PorscheButton
                  variant="primary"
                  loading={locking}
                  onClick={handleFreezeSpec}
                  className="w-full"
                >
                  <span>
                    {locking
                      ? isZh
                        ? "正在提交锁单…"
                        : "Freezing Allocation…"
                      : isZh
                        ? "确认并冻结排产配置"
                        : "Freeze Production Spec"}
                  </span>
                </PorscheButton>
              )}
            </PorscheCard>
          </div>
        </div>
      </div>
    </div>
  );
}
