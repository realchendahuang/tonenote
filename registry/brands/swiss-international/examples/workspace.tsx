import * as React from "react";
import { ArrowUpDown, Grid, Search } from "lucide-react";
import {
  SwissButton,
  SwissGeometricAnchor,
  SwissGridOverlay,
  SwissIcon,
  SwissIndexBadge,
  SwissSegmentedTabs,
  type SwissAnchorKind,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type ArchiveKind = "all" | "poster" | "monograph" | "system";

interface ArchiveRecord {
  no: string;
  catalogId: string;
  kind: Exclude<ArchiveKind, "all">;
  year: number;
  ratio: string;
  format: string;
  plates: string;
  anchor: SwissAnchorKind;
  onView: boolean;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const INITIAL_RECORDS: ArchiveRecord[] = [
  {
    no: "01",
    catalogId: "ZH-1958-A1",
    kind: "poster",
    year: 1958,
    ratio: "5 : 7",
    format: "DIN A1 · 594×841mm",
    plates: "K100 + PMS 485C",
    anchor: "quarter-arc",
    onView: true,
    title: { zh: "苏黎世音乐厅室内乐系列海报", en: "Tonhalle Chamber Series Poster" },
    author: { zh: "苏黎世排印工坊", en: "Zürich Print Atelier" },
    notes: {
      zh: "以四分之一圆弧对应乐章节拍，12 栏非对称文字沿左轴垂直下沉，零装饰边框。",
      en: "Quarter-arc geometry maps musical tempo while flush-left neo-grotesque typography locks to column 05.",
    },
  },
  {
    no: "02",
    catalogId: "BS-1961-M4",
    kind: "monograph",
    year: 1961,
    ratio: "3 : 6 : 3",
    format: "DIN A4 · 210×297mm",
    plates: "K100 + COBALT 286C",
    anchor: "split-circle",
    onView: true,
    title: { zh: "平面设计中的栅格系统专著", en: "Grid Systems & Modular Columns" },
    author: { zh: "巴塞尔现代出版部", en: "Basel Modernist Press" },
    notes: {
      zh: "示范 8 栏与 12 栏组合网格如何在双语学术版面中稳定维持 1:1.68 行高韵律。",
      en: "Demonstrates 8- and 12-column composite grids sustaining bilingual clarity across dense marginalia.",
    },
  },
  {
    no: "03",
    catalogId: "NY-1970-S2",
    kind: "system",
    year: 1970,
    ratio: "4 : 8",
    format: "DIN A3 · 297×420mm",
    plates: "K100 + PMS 485C + OCHRE",
    anchor: "offset-bars",
    onView: false,
    title: { zh: "大都会轨道交通导视视觉手册", en: "Metropolitan Transit Signage Manual" },
    author: { zh: "国际导视工程组", en: "Civic Signage Group" },
    notes: {
      zh: "确立零阴影黑底白字导视条与严格等距线路编码徽标，消除站台远距识别歧义。",
      en: "Establishes high-contrast horizontal rule bars and uniform geometric route tags for rapid wayfinding.",
    },
  },
  {
    no: "04",
    catalogId: "DS-1929-A2",
    kind: "poster",
    year: 1929,
    ratio: "1 : 1.414",
    format: "DIN A2 · 420×594mm",
    plates: "K100 + RED + OCHRE",
    anchor: "diagonal-truss",
    onView: true,
    title: { zh: "德绍构成主义建筑工坊特展", en: "Dessau Constructivist Workshop Plate" },
    author: { zh: "德绍几何视觉科", en: "Dessau Visual Workshop" },
    notes: {
      zh: "45 度对角桁架打破静态水平线，三原色严格限制在不到 10% 的面积配比内。",
      en: "45-degree diagonal truss breaks horizontal stasis while keeping primary colors under 10% area coverage.",
    },
  },
  {
    no: "05",
    catalogId: "GN-1967-S9",
    kind: "system",
    year: 1967,
    ratio: "12 : 12",
    format: "DIN A4 · 210×297mm",
    plates: "K100 + COBALT",
    anchor: "grid-matrix",
    onView: false,
    title: { zh: "精密仪器仪表盘等宽排印规范", en: "Precision Instrument Dial Spec" },
    author: { zh: "日内瓦工业标尺局", en: "Geneva Metric Studio" },
    notes: {
      zh: "所有刻度与读数采用 tabular-nums 等宽字体与 1.5px 方头制图符号。",
      en: "Standardizes tabular monospace telemetry readouts paired with 1.5px square-cap technical notation.",
    },
  },
  {
    no: "06",
    catalogId: "ZH-1974-M8",
    kind: "monograph",
    year: 1974,
    ratio: "3 : 9",
    format: "DIN A3 · 297×420mm",
    plates: "K100 + PMS 485C",
    anchor: "signal-target",
    onView: true,
    title: { zh: "客观摄影与无衬线标题张力图册", en: "Objective Photography & Type Tension" },
    author: { zh: "阿尔卑斯视觉档案馆", en: "Alpine Visual Archive" },
    notes: {
      zh: "以纯几何十字靶标校准视觉中心，左栏编目与主图区通过清晰纵线利落分隔。",
      en: "Uses geometric crosshair anchors and a crisp vertical dividing rule separating left catalog indices from primary plates.",
    },
  },
];

export default function SwissWorkspaceExample({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [records, setRecords] = React.useState<ArchiveRecord[]>(INITIAL_RECORDS);
  const [gridOn, setGridOn] = React.useState(false);
  const [kindFilter, setKindFilter] = React.useState<ArchiveKind>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_RECORDS[0].catalogId);

  const visibleRecords = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return records
      .filter((r) => (kindFilter === "all" ? true : r.kind === kindFilter))
      .filter((r) => {
        if (!q) return true;
        return (
          r.catalogId.toLowerCase().includes(q) ||
          r.title.zh.toLowerCase().includes(q) ||
          r.title.en.toLowerCase().includes(q) ||
          String(r.year).includes(q)
        );
      })
      .sort((a, b) => (sortAsc ? a.year - b.year : b.year - a.year));
  }, [records, kindFilter, query, sortAsc]);

  const activeRecord =
    records.find((r) => r.catalogId === selectedId) ?? visibleRecords[0] ?? records[0];

  const onViewCount = records.filter((r) => r.onView).length;

  const toggleOnView = (catalogId: string) => {
    setRecords((prev) =>
      prev.map((r) => (r.catalogId === catalogId ? { ...r, onView: !r.onView } : r))
    );
  };

  return (
    <div className="sws-root relative min-h-full w-full overflow-x-hidden">
      <SwissGridOverlay visible={gridOn} columns={12} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
        {/* Top Architectural Workspace Bar */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-6 border-t-2 border-b-2 py-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <SwissIndexBadge index="ARCHIVE MATRIX" tone="ink" />
              <h1 className="text-lg font-black uppercase tracking-[-0.02em] sm:text-xl">
                {isZh ? "编目档案与展陈调度矩阵" : "EDITORIAL ARCHIVE & EXHIBITION MATRIX"}
              </h1>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="sws-mono text-[11px] font-semibold text-[var(--sws-ink-muted)]">
                {isZh ? `在展 ${onViewCount} / ${records.length}` : `ON VIEW ${onViewCount} / ${records.length}`}
              </span>
              <SwissButton
                size="sm"
                variant={gridOn ? "signal" : "outline"}
                onClick={() => setGridOn((v) => !v)}
              >
                <SwissIcon icon={Grid} size="xs" />
                <span>{gridOn ? "GRID 12: ON" : "SHOW 12-COL GRID"}</span>
              </SwissButton>
            </div>
          </div>
        </header>

        {/* Filter & Search Rule Strip */}
        <div
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-6 grid grid-cols-1 gap-4 border-b pb-5 md:grid-cols-12 md:items-center"
        >
          <div className="min-w-0 md:col-span-6">
            <SwissSegmentedTabs
              value={kindFilter}
              onChange={(v) => setKindFilter(v as ArchiveKind)}
              options={[
                { value: "all", label: isZh ? "全部" : "ALL" },
                { value: "poster", label: isZh ? "海报" : "POSTER" },
                { value: "monograph", label: isZh ? "专著" : "MONOGRAPH" },
                { value: "system", label: isZh ? "导视" : "SYSTEM" },
              ]}
            />
          </div>

          <div className="flex min-w-0 flex-wrap items-center gap-2 md:col-span-6 md:justify-end">
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-elevated)",
              }}
              className="flex h-8 min-w-0 flex-1 items-center gap-2 border px-2.5 sm:max-w-[240px]"
            >
              <SwissIcon icon={Search} size="xs" className="text-[var(--sws-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "筛选编号或年份..." : "Filter ID or year..."}
                aria-label={isZh ? "筛选档案" : "Filter archive"}
                className="sws-mono w-full min-w-0 bg-transparent text-xs text-[var(--sws-ink)] outline-none placeholder:text-[var(--sws-ink-muted)]"
              />
            </div>
            <SwissButton
              size="sm"
              variant="outline"
              onClick={() => setSortAsc((v) => !v)}
            >
              <SwissIcon icon={ArrowUpDown} size="xs" />
              <span>{sortAsc ? (isZh ? "年份 ↑" : "YEAR ↑") : (isZh ? "年份 ↓" : "YEAR ↓")}</span>
            </SwissButton>
          </div>
        </div>

        {/* Main 12-Col Asymmetrical Split: 8-Col Index Table + 4-Col Specimen Detail Pane */}
        <div
          style={{ borderColor: "var(--sws-rule)" }}
          className="grid grid-cols-1 border-2 lg:grid-cols-12"
        >
          {/* Left 8-Col Filterable Index Table */}
          <div
            style={{ borderColor: "var(--sws-rule)" }}
            className="min-w-0 border-b lg:col-span-8 lg:border-r lg:border-b-0"
          >
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[560px] border-collapse text-left">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--sws-bg-surface)",
                      borderColor: "var(--sws-rule)",
                    }}
                    className="sws-mono border-b text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]"
                  >
                    <th className="px-3 py-2.5">NO.</th>
                    <th className="px-3 py-2.5">{isZh ? "编目号" : "CATALOG ID"}</th>
                    <th className="px-3 py-2.5">{isZh ? "展品标题" : "TITLE"}</th>
                    <th className="px-3 py-2.5">{isZh ? "年份" : "YEAR"}</th>
                    <th className="px-3 py-2.5">{isZh ? "比例" : "GRID"}</th>
                    <th className="px-3 py-2.5 text-right">{isZh ? "状态" : "STATE"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--sws-rule-subtle)" }}>
                  {visibleRecords.map((rec) => {
                    const selected = activeRecord?.catalogId === rec.catalogId;
                    return (
                      <tr
                        key={rec.catalogId}
                        onClick={() => setSelectedId(rec.catalogId)}
                        style={{ borderColor: "var(--sws-rule-subtle)" }}
                        className={[
                          "sws-snap cursor-pointer",
                          selected
                            ? "bg-[var(--sws-ink)] text-[var(--sws-bg)]"
                            : "bg-[var(--sws-bg-elevated)] text-[var(--sws-ink)] hover:bg-[var(--sws-bg-surface)]",
                        ].join(" ")}
                      >
                        <td className="sws-mono px-3 py-3 text-xs font-bold">
                          <span style={{ color: "var(--sws-red)" }}>{rec.no}</span>
                        </td>
                        <td className="sws-mono px-3 py-3 text-xs font-semibold whitespace-nowrap">
                          {rec.catalogId}
                        </td>
                        <td className="px-3 py-3 text-xs font-bold">
                          {rec.title[locale]}
                        </td>
                        <td className="sws-mono px-3 py-3 text-xs">{rec.year}</td>
                        <td className="sws-mono px-3 py-3 text-xs whitespace-nowrap">
                          {rec.ratio}
                        </td>
                        <td className="px-3 py-3 text-right">
                          <SwissIndexBadge
                            index={
                              rec.onView
                                ? isZh
                                  ? "在展"
                                  : "ON VIEW"
                                : isZh
                                  ? "库藏"
                                  : "ARCHIVED"
                            }
                            tone={rec.onView ? "red" : selected ? "ochre" : "outline"}
                          />
                        </td>
                      </tr>
                    );
                  })}
                  {visibleRecords.length === 0 ? (
                    <tr>
                      <td
                        colSpan={6}
                        className="sws-mono px-4 py-10 text-center text-xs text-[var(--sws-ink-muted)]"
                      >
                        {isZh ? "无匹配编目记录 // 0 RESULTS" : "NO MATCHING RECORDS // 0 RESULTS"}
                      </td>
                    </tr>
                  ) : null}
                </tbody>
              </table>
            </div>
          </div>

          {/* Right 4-Col Specimen Detail Pane */}
          {activeRecord ? (
            <aside
              style={{ backgroundColor: "var(--sws-bg-surface)" }}
              className="flex min-w-0 flex-col justify-between p-5 lg:col-span-4"
            >
              <div>
                <div className="mb-4 flex items-center justify-between gap-2">
                  <SwissIndexBadge index={activeRecord.catalogId} tone="red" />
                  <span className="sws-mono text-[11px] font-bold uppercase text-[var(--sws-ink-muted)]">
                    {activeRecord.kind.toUpperCase()} · {activeRecord.year}
                  </span>
                </div>

                <div
                  style={{
                    borderColor: "var(--sws-rule)",
                    backgroundColor: "var(--sws-bg-elevated)",
                  }}
                  className="mb-4 flex items-center justify-center border py-6"
                >
                  <SwissGeometricAnchor kind={activeRecord.anchor} className="h-32 w-32" />
                </div>

                <h2 className="text-lg font-black leading-tight tracking-[-0.02em]">
                  {activeRecord.title[locale]}
                </h2>
                <div className="sws-mono mt-1 text-[11px] font-semibold text-[var(--sws-ink-muted)]">
                  {activeRecord.author[locale]}
                </div>
                <p className="mt-3 text-xs leading-relaxed text-[var(--sws-ink-secondary)]">
                  {activeRecord.notes[locale]}
                </p>

                <dl
                  style={{ borderColor: "var(--sws-rule-subtle)" }}
                  className="mt-5 divide-y border-t border-b"
                >
                  {[
                    { k: isZh ? "印制规格" : "FORMAT", v: activeRecord.format },
                    { k: isZh ? "栅格比例" : "GRID RATIO", v: activeRecord.ratio },
                    { k: isZh ? "专色油墨" : "INK PLATES", v: activeRecord.plates },
                  ].map((spec) => (
                    <div
                      key={spec.k}
                      style={{ borderColor: "var(--sws-rule-subtle)" }}
                      className="flex items-center justify-between gap-2 py-2"
                    >
                      <dt className="sws-mono text-[10px] font-semibold uppercase text-[var(--sws-ink-muted)]">
                        {spec.k}
                      </dt>
                      <dd className="sws-mono text-right text-[11px] font-bold text-[var(--sws-ink)]">
                        {spec.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                <SwissButton
                  variant={activeRecord.onView ? "outline" : "signal"}
                  size="sm"
                  className="flex-1"
                  onClick={() => toggleOnView(activeRecord.catalogId)}
                >
                  <span>
                    {activeRecord.onView
                      ? isZh
                        ? "撤回至库藏"
                        : "RETURN TO ARCHIVE"
                      : isZh
                        ? "调入主展厅"
                        : "PUT ON VIEW"}
                  </span>
                </SwissButton>
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
