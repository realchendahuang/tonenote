import { RotateCcw, Ruler, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  DstGridFrame,
  DstIcon,
  DstNeoplasticMark,
  DstOrthoInput,
  DstOrthoPlate,
  DstOrthoTabs,
  DstPlaneBadge,
  DstPlaneButton,
  type DstPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type Discipline = "all" | "painting" | "architecture" | "furniture" | "typography";
type PlaneTone = "all" | "red" | "blue" | "yellow";

interface ArchiveItem {
  id: string;
  year: string;
  discipline: Exclude<Discipline, "all">;
  dominantPlane: Exclude<PlaneTone, "all">;
  plate: DstPlateId;
  beamPx: "3px" | "4px";
  ratio: string;
  nonColorPct: number;
  title: { zh: string; en: string };
  notes: { zh: string; en: string };
  dimensions: string;
}

const ARCHIVE_ITEMS: ArchiveItem[] = [
  {
    id: "LN17-001",
    year: "1921",
    discipline: "painting",
    dominantPlane: "red",
    plate: "tableau-01",
    beamPx: "4px",
    ratio: "3:5:8",
    nonColorPct: 72,
    title: { zh: "大红平面与黑梁构图", en: "Composition with Large Red Plane" },
    notes: {
      zh: "右上大型镉红矩形由底部群青与铬黄小块精确平衡，黑线止于画布外框前 2mm。",
      en: "A commanding upper cadmium red field counterbalanced by compact bottom ultramarine and chrome yellow planes.",
    },
    dimensions: "595 × 595 MM",
  },
  {
    id: "LN17-004",
    year: "1918",
    discipline: "furniture",
    dominantPlane: "blue",
    plate: "rietveld-chair",
    beamPx: "4px",
    ratio: "2:3:5",
    nonColorPct: 58,
    title: { zh: "正交榫接红蓝扶手椅", en: "Orthogonal Dowel Planar Chair" },
    notes: {
      zh: "15 根碳黑方木构件以纯直角搭接，端面涂覆铬黄，红背板与蓝座面悬浮于空间网格之上。",
      en: "Fifteen square carbon-black battens joined orthogonally with chrome yellow end-grain caps supporting red and blue planes.",
    },
    dimensions: "880 × 660 × 830 MM",
  },
  {
    id: "LN17-009",
    year: "1924",
    discipline: "architecture",
    dominantPlane: "blue",
    plate: "schroder-facade",
    beamPx: "3px",
    ratio: "4:6:5",
    nonColorPct: 78,
    title: { zh: "乌得勒支可变隔断住宅", en: "Utrecht Sliding-Partition Residence" },
    notes: {
      zh: "二层无固定承重隔墙，住户可沿天花板正交滑轨推拉木板，实时重组居住平面。",
      en: "Upper floor eliminates fixed interior partitions; sliding planes travel along orthogonal ceiling tracks.",
    },
    dimensions: "11.4 × 7.2 × 6.8 M",
  },
  {
    id: "LN17-012",
    year: "1922",
    discipline: "typography",
    dominantPlane: "yellow",
    plate: "yellow-beam",
    beamPx: "3px",
    ratio: "1:4:7",
    nonColorPct: 75,
    title: { zh: "风格派第 V 卷封面网格", en: "De Stijl Vol. V Monograph Grid" },
    notes: {
      zh: "全部字形拆解为等宽垂直竖杆与水平横杆，取消斜笔与弧笔，页眉以铬黄通栏锚定。",
      en: "Block-constructed masthead letterforms composed exclusively of vertical and horizontal strokes below a chrome yellow lintel.",
    },
    dimensions: "210 × 275 MM",
  },
  {
    id: "LN17-016",
    year: "1926",
    discipline: "painting",
    dominantPlane: "red",
    plate: "red-corner",
    beamPx: "4px",
    ratio: "5:4:3",
    nonColorPct: 68,
    title: { zh: "角隅镉红与双灰平衡", en: "Corner Cadmium & Dual-Plaster Balance" },
    notes: {
      zh: "在纯白与石膏灰双非色阶梯之间切入 4px 梁线，右下群青与铬黄形成紧凑双联压舱。",
      en: "Steps between canvas white and gallery plaster using 4px gridlines anchored by a paired blue-yellow lower ballast.",
    },
    dimensions: "750 × 600 MM",
  },
  {
    id: "LN17-019",
    year: "1928",
    discipline: "architecture",
    dominantPlane: "yellow",
    plate: "counter-plane",
    beamPx: "4px",
    ratio: "2:5:4",
    nonColorPct: 71,
    title: { zh: "莱顿色彩空间展亭方案", en: "Leiden Chromatic Space Pavilion" },
    notes: {
      zh: "垂直铬黄立面引导访客动线，内廊通过 90° 采光井向地坪投射矩形日光色块。",
      en: "A vertical chrome yellow entry plane guides circulation into orthogonal lightwells casting rectangular daylight planes.",
    },
    dimensions: "16.0 × 9.5 × 4.2 M",
  },
];

export default function DeStijlWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [discipline, setDiscipline] = React.useState<Discipline>("all");
  const [planeTone, setPlaneTone] = React.useState<PlaneTone>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(ARCHIVE_ITEMS[0].id);

  const filtered = ARCHIVE_ITEMS.filter((item) => {
    if (discipline !== "all" && item.discipline !== discipline) return false;
    if (planeTone !== "all" && item.dominantPlane !== planeTone) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${item.id} ${item.title.zh} ${item.title.en} ${item.ratio} ${item.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeItem =
    filtered.find((item) => item.id === selectedId) ?? filtered[0] ?? ARCHIVE_ITEMS[0];

  const resetFilters = () => {
    setDiscipline("all");
    setPlaneTone("all");
    setQuery("");
  };

  return (
    <div className="dst-root dst-ortho-mesh min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Header Bar */}
        <header
          style={{
            borderColor: "var(--dst-grid)",
            borderWidth: "var(--dst-grid-thick)",
            backgroundColor: "var(--dst-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <DstNeoplasticMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="dst-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--dst-blue-text)]">
                ATELIER LIJN 17 · {isZh ? "馆藏比例台账" : "PROPORTION ARCHIVE"}
              </div>
              <h1 className="dst-display text-2xl font-extrabold uppercase sm:text-3xl">
                {isZh ? "正交平面与构筑索引" : "ORTHOGONAL CATALOG WORKSPACE"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DstPlaneBadge tone="ink">
              {isZh
                ? `匹配 ${filtered.length} / ${ARCHIVE_ITEMS.length} 件`
                : `${filtered.length} / ${ARCHIVE_ITEMS.length} UNITS`}
            </DstPlaneBadge>
            <DstPlaneButton variant="surface" size="sm" onClick={resetFilters}>
              <DstIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </DstPlaneButton>
          </div>
        </header>

        {/* Filter Controls Strip */}
        <DstGridFrame
          code="FILTER · 0°/90°"
          title={isZh ? "学科与主导原色筛选" : "DISCIPLINE & PRIMARY PLANE FILTER"}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <DstOrthoInput
                label={isZh ? "检索编号、标题或比例" : "SEARCH CODE, TITLE OR RATIO"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "例如 LN17-004、3:5:8 或 乌得勒支..." : "e.g. LN17-004, 3:5:8, Utrecht..."
                }
              />
            </div>
            <div className="min-w-0 space-y-2 lg:col-span-7">
              <div className="dst-mono flex items-center gap-1.5 text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--dst-ink)]">
                <DstIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "学科分类" : "DISCIPLINE"}</span>
              </div>
              <DstOrthoTabs
                value={discipline}
                onChange={setDiscipline}
                accent="ink"
                items={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "painting", label: isZh ? "绘画" : "Painting" },
                  { value: "architecture", label: isZh ? "建筑" : "Arch" },
                  { value: "furniture", label: isZh ? "家具" : "Furniture" },
                  { value: "typography", label: isZh ? "排印" : "Type" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="dst-mono text-[10px] font-bold uppercase text-[var(--dst-ink-muted)]">
                  {isZh ? "主导色面：" : "DOMINANT PLANE:"}
                </span>
                {(["all", "red", "blue", "yellow"] as PlaneTone[]).map((tone) => (
                  <DstPlaneButton
                    key={tone}
                    size="sm"
                    variant={planeTone === tone ? (tone === "all" ? "ink" : tone) : "surface"}
                    onClick={() => setPlaneTone(tone)}
                  >
                    {tone === "all"
                      ? isZh
                        ? "全部原色"
                        : "ALL"
                      : tone === "red"
                        ? isZh
                          ? "镉红"
                          : "RED"
                        : tone === "blue"
                          ? isZh
                            ? "群青"
                            : "BLUE"
                          : isZh
                            ? "铬黄"
                            : "YELLOW"}
                  </DstPlaneButton>
                ))}
              </div>
            </div>
          </div>
        </DstGridFrame>

        {/* Main Asymmetric Workspace: Table Ledger (7 cols) + Inspector (5 cols) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <DstGridFrame
              accent="blue"
              code="LEDGER · SPEC"
              title={isZh ? "馆藏规格清单" : "COLLECTION SPECIFICATION LEDGER"}
              shadow
            >
              {filtered.length === 0 ? (
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="border-[3px] p-6 text-center"
                >
                  <div className="mx-auto mb-3 grid h-3 w-36 grid-cols-3 border-2 border-[var(--dst-grid)]">
                    <div style={{ backgroundColor: "var(--dst-red-fill)" }} />
                    <div style={{ backgroundColor: "var(--dst-blue-fill)" }} />
                    <div style={{ backgroundColor: "var(--dst-yellow-fill)" }} />
                  </div>
                  <div className="dst-display flex items-center justify-center gap-2 text-base font-extrabold uppercase">
                    <DstIcon icon={Search} size="sm" />
                    <span>{isZh ? "未检出匹配的正交档案" : "NO MATCHING ORTHOGONAL RECORDS"}</span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--dst-ink-secondary)]">
                    {isZh
                      ? "当前关键词或原色平面条件为空集，点击下方按钮一键恢复完整莱顿馆藏。"
                      : "Your current query and primary-plane filter returned zero units. Restore the full Leiden archive below."}
                  </p>
                  <div className="mt-4">
                    <DstPlaneButton variant="yellow" size="sm" onClick={resetFilters}>
                      <DstIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "一键重置全部筛选" : "Restore All Archive Units"}</span>
                    </DstPlaneButton>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr
                        style={{
                          borderBottomColor: "var(--dst-grid)",
                          backgroundColor: "var(--dst-bg-surface)",
                        }}
                        className="dst-mono border-b-[3px] text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--dst-ink-muted)]"
                      >
                        <th className="px-3 py-2.5">{isZh ? "编号" : "CODE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "作品标题" : "TITLE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "原色" : "PLANE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "比例 / 梁" : "RATIO"}</th>
                        <th className="px-3 py-2.5 text-right">
                          {isZh ? "非色占比" : "NON-COLOR"}
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((item) => {
                        const selected = item.id === activeItem.id;
                        return (
                          <tr
                            key={item.id}
                            onClick={() => setSelectedId(item.id)}
                            style={{
                              borderBottomColor: "var(--dst-grid-subtle)",
                              backgroundColor: selected
                                ? "var(--dst-blue-soft)"
                                : "var(--dst-bg-elevated)",
                            }}
                            className="dst-transition cursor-pointer border-b-2 text-xs hover:bg-[var(--dst-bg-surface)]"
                          >
                            <td className="dst-mono px-3 py-3 font-bold text-[var(--dst-blue-text)]">
                              {item.id}
                            </td>
                            <td className="px-3 py-3 font-bold text-[var(--dst-ink)]">
                              <div>{item.title[locale]}</div>
                              <div className="dst-mono text-[10px] text-[var(--dst-ink-muted)]">
                                {item.year} · {item.dimensions}
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <DstPlaneBadge tone={item.dominantPlane}>
                                {item.dominantPlane.toUpperCase()}
                              </DstPlaneBadge>
                            </td>
                            <td className="dst-mono px-3 py-3 font-semibold">
                              {item.ratio} · {item.beamPx}
                            </td>
                            <td className="dst-mono px-3 py-3 text-right font-bold">
                              {item.nonColorPct}%
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </DstGridFrame>
          </div>

          {/* Right Live Proportion Inspector (5 cols) */}
          <div className="min-w-0 lg:col-span-5">
            <DstGridFrame
              accent={activeItem.dominantPlane}
              code={activeItem.id}
              title={isZh ? "正交比例检视器" : "PROPORTION INSPECTOR"}
              shadow
            >
              <DstOrthoPlate plate={activeItem.plate} className="h-44 w-full" />
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="dst-display text-lg font-extrabold uppercase">
                    {activeItem.title[locale]}
                  </h2>
                  <DstPlaneBadge tone={activeItem.dominantPlane}>{activeItem.year}</DstPlaneBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--dst-ink-secondary)]">
                  {activeItem.notes[locale]}
                </p>
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-bg-surface)",
                  }}
                  className="grid grid-cols-2 gap-3 border-2 p-3"
                >
                  <div>
                    <div className="dst-mono text-[10px] font-bold uppercase text-[var(--dst-ink-muted)]">
                      {isZh ? "模数比例" : "GRID RATIO"}
                    </div>
                    <div className="dst-mono mt-0.5 flex items-center gap-1.5 text-sm font-bold">
                      <DstIcon icon={Ruler} size="xs" />
                      <span>{activeItem.ratio}</span>
                    </div>
                  </div>
                  <div>
                    <div className="dst-mono text-[10px] font-bold uppercase text-[var(--dst-ink-muted)]">
                      {isZh ? "梁线宽度" : "BEAM WEIGHT"}
                    </div>
                    <div className="dst-mono mt-0.5 text-sm font-bold uppercase">
                      {activeItem.beamPx} · 0PX
                    </div>
                  </div>
                  <div className="col-span-2">
                    <div className="dst-mono mb-1 flex justify-between text-[10px] font-bold uppercase">
                      <span>{isZh ? "非色留白平衡度" : "NON-COLOR CANVAS BALANCE"}</span>
                      <span>{activeItem.nonColorPct}%</span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--dst-grid)",
                        backgroundColor: "var(--dst-bg-elevated)",
                      }}
                      className="h-4 w-full border-2"
                    >
                      <div
                        style={{
                          width: `${activeItem.nonColorPct}%`,
                          backgroundColor: "var(--dst-ink)",
                        }}
                        className="h-full"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </DstGridFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
