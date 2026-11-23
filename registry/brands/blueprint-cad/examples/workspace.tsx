import {
  AlertTriangle,
  Check,
  FileText,
  Filter,
  Grid3x3,
  Printer,
  RotateCcw,
  Ruler,
  Search,
  Stamp,
} from "lucide-react";
import * as React from "react";
import {
  BlueprintBadge,
  BlueprintButton,
  BlueprintDimensionLine,
  BlueprintIcon,
  BlueprintInput,
  BlueprintTabs,
  BlueprintTitleBlock,
  type BlueprintLocale,
} from "../primitives";

type DisciplineFilter = "all" | "structural" | "mep" | "elevation" | "detail";
type RevisionFilter = "all" | "REV C" | "REV B" | "REV A";
type SheetStatus = "issued" | "redline" | "hold";

interface DrawingSheetRow {
  code: string;
  discipline: Exclude<DisciplineFilter, "all">;
  revision: Exclude<RevisionFilter, "all">;
  scale: string;
  keyDim: string;
  status: SheetStatus;
  updated: string;
  drafter: string;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  tolerance: string;
}

const INITIAL_SHEETS: DrawingSheetRow[] = [
  {
    code: "A-101",
    discipline: "elevation",
    revision: "REV C",
    scale: "1:50",
    keyDim: "12800 mm",
    status: "issued",
    updated: "2026-11-23",
    drafter: "L. CHEN · VKT-PE-056",
    title: { zh: "一层制图馆建筑平面总图 (+03.600)", en: "Level +03.600 Studio Master Floorplan" },
    summary: {
      zh: "涵盖轴线 A–D 与 1–3 全柱网定位、1240 mm 声学主通道门洞及东翼悬挑钢梯投影。",
      en: "Full A–D × 1–3 column grid layout, 1240 mm acoustic corridor portal, and East stair core.",
    },
    tolerance: "±1.5 mm",
  },
  {
    code: "S-201",
    discipline: "structural",
    revision: "REV C",
    scale: "1:50",
    keyDim: "300 mm RC",
    status: "issued",
    updated: "2026-11-22",
    drafter: "M. LIN · VKT-SE-104",
    title: {
      zh: "现浇剪力墙与基础条形承台配筋图",
      en: "Cast-in-Place Shear Wall & Strip Footing Plan",
    },
    summary: {
      zh: "标注 C40 清水混凝土外墙双排配筋、抗震暗柱加密区及 -1.200 m 独立杯口承台。",
      en: "Specifies C40 concrete rebar grids, seismic corner columns, and -1.200 m concrete pad footings.",
    },
    tolerance: "±2.0 mm",
  },
  {
    code: "S-204",
    discipline: "structural",
    revision: "REV B",
    scale: "1:20",
    keyDim: "6400 mm",
    status: "redline",
    updated: "2026-11-20",
    drafter: "M. LIN · VKT-SE-104",
    title: { zh: "北向锯齿形采光天窗沃伦钢桁架", en: "North-Light Sawtooth Warren Steel Truss" },
    summary: {
      zh: "主跨 6400 mm Q355B 方管焊接节点，红线校审待复核屋脊 +5.800 m 处高强螺栓预紧力。",
      en: "6400 mm Q355B welded box-section truss; redline check pending on +5.800 m ridge gusset bolts.",
    },
    tolerance: "±3.0 mm",
  },
  {
    code: "M-302",
    discipline: "mep",
    revision: "REV C",
    scale: "1:50",
    keyDim: "450×240 mm",
    status: "issued",
    updated: "2026-11-21",
    drafter: "H. KANG · VKT-ME-218",
    title: {
      zh: "吊顶综合暖通送风管网与散流器布置",
      en: "Suspended HVAC Supply Trunk & Diffuser Plan",
    },
    summary: {
      zh: "主送风管底标高 +3.150 m，采用弹簧减震吊架，确保制图区运行噪声低于 28 dBA。",
      en: "Supply plenum hung at +3.150 m on acoustic spring isolators targeting < 28 dBA studio noise.",
    },
    tolerance: "±5.0 mm",
  },
  {
    code: "M-305",
    discipline: "mep",
    revision: "REV A",
    scale: "1:50",
    keyDim: "4000K CRI97",
    status: "hold",
    updated: "2026-11-16",
    drafter: "H. KANG · VKT-ME-218",
    title: {
      zh: "制图台防眩线性照明母线与配电箱 DB-02",
      en: "Linear Drafting Luminaire Busway & DB-02 Panel",
    },
    summary: {
      zh: "暂停出图：等待确认东翼图纸归档区新增应急回路开关容量与桥架防火封堵详图。",
      en: "On hold pending confirmation of East flat-file emergency circuit breaker rating and firestopping.",
    },
    tolerance: "±5.0 mm",
  },
  {
    code: "E-401",
    discipline: "elevation",
    revision: "REV C",
    scale: "1:50",
    keyDim: "+5.800 m",
    status: "issued",
    updated: "2026-11-23",
    drafter: "L. CHEN · VKT-PE-056",
    title: {
      zh: "建筑纵向剖立面图 (SECTION A–A)",
      en: "Longitudinal Section Elevation (Section A–A)",
    },
    summary: {
      zh: "完整剖切三跨北向采光锯齿屋面、+3.600 m 结构转换梁、±0.000 室内外地坪与基础深度。",
      en: "Cuts through 3-bay sawtooth clerestory roof, +3.600 m tie beam, ±0.000 grade, and footings.",
    },
    tolerance: "±2.0 mm",
  },
  {
    code: "D-502",
    discipline: "detail",
    revision: "REV C",
    scale: "1:10",
    keyDim: "1240 mm",
    status: "issued",
    updated: "2026-11-22",
    drafter: "S. ZHOU · VKT-AR-089",
    title: {
      zh: "1240 mm 声学走廊门洞过梁与门框大样",
      en: "1240 mm Acoustic Portal Lintel & Jamb Detail",
    },
    summary: {
      zh: "放大比例 1:10 展示 H200×100 热镀锌过梁锚固、双道硅胶密封条及 90° 门扇开启净距。",
      en: "1:10 detail showing H200×100 steel lintel embed, dual acoustic gaskets, and 90-degree door clearance.",
    },
    tolerance: "±1.5 mm",
  },
  {
    code: "D-508",
    discipline: "detail",
    revision: "REV B",
    scale: "1:10",
    keyDim: "280×165 mm",
    status: "redline",
    updated: "2026-11-19",
    drafter: "S. ZHOU · VKT-AR-089",
    title: {
      zh: "东翼悬挑折板钢梯踏步与扶手预埋详图",
      en: "Cantilevered Steel Stair Tread & Anchor Detail",
    },
    summary: {
      zh: "16 mm 折板碳钢梯梁焊脚厚度校核中，需补充防滑嵌条截面尺寸与底部归档柜避让节点。",
      en: "16 mm folded stringer fillet weld under review; adding nosing section and flat-file clearance detail.",
    },
    tolerance: "±1.5 mm",
  },
];

export default function BlueprintCadWorkspace({ locale = "zh" }: { locale?: BlueprintLocale }) {
  const isZh = locale === "zh";

  const [sheets, setSheets] = React.useState<DrawingSheetRow[]>(INITIAL_SHEETS);
  const [discipline, setDiscipline] = React.useState<DisciplineFilter>("all");
  const [revision, setRevision] = React.useState<RevisionFilter>("all");
  const [query, setQuery] = React.useState("");
  const [selectedCode, setSelectedCode] = React.useState<string>("A-101");
  const [plotQueued, setPlotQueued] = React.useState<string[]>(["A-101", "D-502"]);

  const filteredSheets = sheets.filter((row) => {
    if (discipline !== "all" && row.discipline !== discipline) return false;
    if (revision !== "all" && row.revision !== revision) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay =
        `${row.code} ${row.title.zh} ${row.title.en} ${row.keyDim} ${row.drafter}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeSheet = sheets.find((s) => s.code === selectedCode) ?? filteredSheets[0] ?? sheets[0];

  const resetFilters = () => {
    setDiscipline("all");
    setRevision("all");
    setQuery("");
  };

  const cycleSheetStatus = (code: string) => {
    setSheets((prev) =>
      prev.map((row) => {
        if (row.code !== code) return row;
        const nextStatus: SheetStatus =
          row.status === "issued" ? "redline" : row.status === "redline" ? "hold" : "issued";
        return { ...row, status: nextStatus };
      })
    );
  };

  const togglePlotQueue = (code: string) => {
    setPlotQueued((prev) =>
      prev.includes(code) ? prev.filter((c) => c !== code) : [...prev, code]
    );
  };

  const disciplineLabel = (d: Exclude<DisciplineFilter, "all">) => {
    switch (d) {
      case "structural":
        return isZh ? "结构 STR" : "STRUCTURAL";
      case "mep":
        return isZh ? "机电 MEP" : "MEP";
      case "elevation":
        return isZh ? "平立面 ARCH" : "ELEVATION";
      case "detail":
        return isZh ? "详图 DET" : "DETAIL";
    }
  };

  const statusBadge = (status: SheetStatus) => {
    if (status === "issued") {
      return (
        <BlueprintBadge tone="cyan">
          <span>{isZh ? "已签发 ISSUED" : "ISSUED"}</span>
        </BlueprintBadge>
      );
    }
    if (status === "redline") {
      return (
        <BlueprintBadge tone="amber">
          <span>{isZh ? "红线校审" : "REDLINE"}</span>
        </BlueprintBadge>
      );
    }
    return (
      <BlueprintBadge tone="redline">
        <span>{isZh ? "暂缓 HOLD" : "ON HOLD"}</span>
      </BlueprintBadge>
    );
  };

  return (
    <div className="bpt-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Header */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <BlueprintBadge tone="cyan">
                  <BlueprintIcon icon={Grid3x3} size="xs" />
                  <span>
                    {isZh
                      ? "CAD 图纸目录台账 · PAVILION K-04"
                      : "CAD SHEET REGISTRY · PAVILION K-04"}
                  </span>
                </BlueprintBadge>
                <BlueprintBadge tone="plate">
                  <BlueprintIcon icon={Printer} size="xs" />
                  <span>
                    {isZh
                      ? `待晒蓝图：${plotQueued.length} 张`
                      : `PLOT QUEUE: ${plotQueued.length} SHEETS`}
                  </span>
                </BlueprintBadge>
              </div>
              <h1 className="bpt-display mt-2 text-2xl font-bold text-[var(--bpt-ink)] sm:text-3xl">
                {isZh
                  ? "工程图纸目录与结构明细表"
                  : "CAD Drawing Sheet & Structural Schedule Registry"}
              </h1>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BlueprintBadge tone="amber">
                <span>
                  {isZh
                    ? `红线待审：${sheets.filter((s) => s.status === "redline").length}`
                    : `REDLINES: ${sheets.filter((s) => s.status === "redline").length}`}
                </span>
              </BlueprintBadge>
              <BlueprintBadge tone="muted">
                <span>SCALE 1:10 – 1:50</span>
              </BlueprintBadge>
            </div>
          </div>

          {/* Filter & Search Bar */}
          <div
            style={{
              borderColor: "var(--bpt-rule-strong)",
              backgroundColor: "var(--bpt-bg-surface)",
            }}
            className="grid grid-cols-1 gap-4 border p-4 lg:grid-cols-12 lg:items-end"
          >
            <div className="min-w-0 lg:col-span-5">
              <div className="bpt-mono mb-1.5 flex items-center gap-1.5 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                <BlueprintIcon icon={Filter} size="xs" />
                <span>{isZh ? "按专业筛选 DISCIPLINE" : "DISCIPLINE FILTER"}</span>
              </div>
              <BlueprintTabs
                value={discipline}
                onChange={setDiscipline}
                options={[
                  { value: "all", code: "08", label: isZh ? "全部" : "All" },
                  { value: "structural", label: isZh ? "结构" : "Structural" },
                  { value: "mep", label: isZh ? "机电" : "MEP" },
                  { value: "elevation", label: isZh ? "立面" : "Elevation" },
                  { value: "detail", label: isZh ? "详图" : "Detail" },
                ]}
              />
            </div>

            <div className="min-w-0 lg:col-span-3">
              <div className="bpt-mono mb-1.5 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                {isZh ? "按版次筛选 REVISION" : "REVISION FILTER"}
              </div>
              <BlueprintTabs
                value={revision}
                onChange={setRevision}
                options={[
                  { value: "all", label: isZh ? "全版" : "All" },
                  { value: "REV C", label: "REV C" },
                  { value: "REV B", label: "REV B" },
                  { value: "REV A", label: "REV A" },
                ]}
              />
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="relative">
                <BlueprintInput
                  label={
                    isZh
                      ? "检索图号或关键词（如 A-101 / 1240）"
                      : "SEARCH SHEET CODE OR TITLE (E.G. A-101)"
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  mono
                  placeholder={isZh ? "输入 A-101、S-204、天窗..." : "Type A-101, S-204, Truss..."}
                  className="pr-9"
                />
                <BlueprintIcon
                  icon={Search}
                  size="sm"
                  className="pointer-events-none absolute right-3 bottom-3 text-[var(--bpt-ink-muted)]"
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main 12-Col Layout: Sheet Register Table (7) + Selected Plate Specification & Title Block (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Interactive Drawing Schedule */}
          <section className="min-w-0 lg:col-span-7">
            {filteredSheets.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--bpt-rule-strong)",
                  backgroundColor: "var(--bpt-bg-surface)",
                }}
                className="bpt-grid border-2 p-8 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center border border-[var(--bpt-amber)] bg-[var(--bpt-amber-soft)] text-[var(--bpt-amber-text)]">
                  <BlueprintIcon icon={AlertTriangle} size="md" />
                </div>
                <p className="bpt-mono text-xs font-bold tracking-[0.12em] uppercase text-[var(--bpt-ink)]">
                  {isZh
                    ? "未检出匹配图纸 · ZERO MATCHING PLATES"
                    : "NO DRAWINGS MATCH CURRENT FILTER"}
                </p>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                  {isZh
                    ? `当前筛选条件（${discipline.toUpperCase()} / ${revision} / "${query || "—"}"）下无施工图记录。点击下方按钮复位全部专业与版次条件。`
                    : `Zero sheets matched (${discipline.toUpperCase()} / ${revision} / "${query || "—"}"). Reset all filters to restore the full 8-sheet registry.`}
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                  <BlueprintButton size="sm" variant="cyan" onClick={resetFilters}>
                    <BlueprintIcon icon={RotateCcw} size="xs" />
                    <span>
                      {isZh ? "复位筛选并显示全部 8 张图纸" : "Reset Filters & Show All 8 Sheets"}
                    </span>
                  </BlueprintButton>
                </div>
              </div>
            ) : (
              <div
                style={{
                  borderColor: "var(--bpt-rule-strong)",
                  backgroundColor: "var(--bpt-bg-surface)",
                }}
                className="divide-y border-2"
              >
                {/* Schedule Column Header */}
                <div
                  style={{
                    borderColor: "var(--bpt-rule-strong)",
                    backgroundColor: "var(--bpt-bg-plate)",
                  }}
                  className="bpt-mono flex items-center justify-between gap-2 px-4 py-2 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--bpt-ink-muted)]"
                >
                  <span>
                    {isZh
                      ? `图纸明细 SCHEDULE (${filteredSheets.length} / ${sheets.length})`
                      : `SHEET SCHEDULE (${filteredSheets.length} / ${sheets.length})`}
                  </span>
                  <span>{isZh ? "比例 · 关键尺寸 · 状态" : "SCALE · KEY DIM · STATUS"}</span>
                </div>

                {filteredSheets.map((row) => {
                  const isSelected = row.code === activeSheet.code;
                  const isQueued = plotQueued.includes(row.code);
                  return (
                    <div
                      key={row.code}
                      style={{
                        borderColor: "var(--bpt-rule)",
                        backgroundColor: isSelected
                          ? "var(--bpt-bg-elevated)"
                          : "var(--bpt-bg-surface)",
                      }}
                      className="bpt-transition flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedCode(row.code)}
                        className="min-w-0 flex-1 cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{
                              borderColor: isSelected
                                ? "var(--bpt-cyan)"
                                : "var(--bpt-rule-strong)",
                              backgroundColor: isSelected
                                ? "var(--bpt-cyan-fill)"
                                : "var(--bpt-bg-plate)",
                              color: isSelected ? "var(--bpt-on-cyan)" : "var(--bpt-cyan-text)",
                            }}
                            className="bpt-mono border px-2 py-0.5 text-xs font-bold"
                          >
                            {row.code}
                          </span>
                          <span className="bpt-mono text-[10px] text-[var(--bpt-ink-muted)]">
                            {disciplineLabel(row.discipline)} · {row.revision}
                          </span>
                          {statusBadge(row.status)}
                        </div>
                        <div className="mt-1.5 text-sm font-bold text-[var(--bpt-ink)]">
                          {isZh ? row.title.zh : row.title.en}
                        </div>
                        <div className="bpt-mono mt-1 flex flex-wrap items-center gap-3 text-[11px] text-[var(--bpt-ink-muted)]">
                          <span>SCALE {row.scale}</span>
                          <span className="text-[var(--bpt-cyan-text)]">{row.keyDim}</span>
                          <span>{row.updated}</span>
                        </div>
                      </button>

                      <div className="flex shrink-0 items-center gap-2">
                        <BlueprintButton
                          size="sm"
                          variant={isQueued ? "cyan" : "outline"}
                          onClick={() => togglePlotQueue(row.code)}
                        >
                          <BlueprintIcon icon={isQueued ? Check : Printer} size="xs" />
                          <span>
                            {isQueued ? (isZh ? "已入晒图" : "Queued") : isZh ? "晒图" : "Plot"}
                          </span>
                        </BlueprintButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Right: Active Sheet Specification & Live Title Block */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{
                borderColor: "var(--bpt-cyan)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="border-2 p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="bpt-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--bpt-cyan-text)]">
                  <BlueprintIcon icon={FileText} size="xs" />
                  <span>
                    {isZh
                      ? `选中图纸详规 · ${activeSheet.code}`
                      : `SELECTED PLATE · ${activeSheet.code}`}
                  </span>
                </span>
                {statusBadge(activeSheet.status)}
              </div>

              <h2 className="bpt-display text-lg font-bold text-[var(--bpt-ink)]">
                {isZh ? activeSheet.title.zh : activeSheet.title.en}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh ? activeSheet.summary.zh : activeSheet.summary.en}
              </p>

              <div
                style={{
                  borderColor: "var(--bpt-rule)",
                  backgroundColor: "var(--bpt-bg-plate)",
                }}
                className="bpt-grid-dense my-4 border p-3.5"
              >
                <BlueprintDimensionLine
                  measurement={activeSheet.keyDim}
                  label={`TOL ${activeSheet.tolerance}`}
                  tone="cyan"
                />
              </div>

              <div className="mb-4 grid grid-cols-2 gap-2.5">
                {[
                  { k: isZh ? "图纸比例" : "DRAWING SCALE", v: `SCALE ${activeSheet.scale}` },
                  { k: isZh ? "当前版次" : "REVISION", v: activeSheet.revision },
                  { k: isZh ? "允许公差" : "TOLERANCE", v: activeSheet.tolerance },
                  { k: isZh ? "签发日期" : "ISSUE DATE", v: activeSheet.updated },
                ].map((cell) => (
                  <div
                    key={cell.k}
                    style={{
                      borderColor: "var(--bpt-rule)",
                      backgroundColor: "var(--bpt-bg-elevated)",
                    }}
                    className="min-w-0 border px-3 py-2"
                  >
                    <div className="bpt-mono text-[9px] uppercase text-[var(--bpt-ink-muted)]">
                      {cell.k}
                    </div>
                    <div className="bpt-mono mt-0.5 text-xs font-bold text-[var(--bpt-ink)]">
                      {cell.v}
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2">
                <BlueprintButton
                  size="sm"
                  variant="outline"
                  onClick={() => cycleSheetStatus(activeSheet.code)}
                >
                  <BlueprintIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "切换校审状态" : "Cycle Review Status"}</span>
                </BlueprintButton>
                <BlueprintButton
                  size="sm"
                  variant="cyan"
                  onClick={() => togglePlotQueue(activeSheet.code)}
                >
                  <BlueprintIcon icon={Ruler} size="xs" />
                  <span>
                    {plotQueued.includes(activeSheet.code)
                      ? isZh
                        ? "移出晒图队列"
                        : "Remove from Plot"
                      : isZh
                        ? "加入晒图队列"
                        : "Add to Plot Queue"}
                  </span>
                </BlueprintButton>
              </div>
            </div>

            <BlueprintTitleBlock
              firm="VEKTOR DRAFTING ATELIER"
              firmZh="维工制图所 · 施工图签"
              project="PAVILION K-04 STUDIO"
              sheetCode={activeSheet.code}
              scale={activeSheet.scale}
              revision={activeSheet.revision}
              unit="mm"
              drawnBy={activeSheet.drafter}
              date={activeSheet.updated}
              statusLabel={
                activeSheet.status === "issued"
                  ? isZh
                    ? "施工出图 · ISSUED"
                    : "ISSUED FOR CONSTRUCTION"
                  : activeSheet.status === "redline"
                    ? isZh
                      ? "红线校审 · REDLINE"
                      : "REDLINE REVIEW"
                    : isZh
                      ? "暂缓签发 · ON HOLD"
                      : "HOLD FOR COORDINATION"
              }
              locale={locale}
            />
          </aside>
        </div>
      </div>
    </div>
  );
}
