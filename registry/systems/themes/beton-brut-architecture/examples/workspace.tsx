import { Building2, RotateCcw, Ruler, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  BtnBadge,
  BtnButton,
  BtnConcretePlate,
  BtnIcon,
  BtnInput,
  BtnMonolithMark,
  BtnMonolithSlab,
  BtnTabs,
  type BtnLintelTone,
  type BtnPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type Typology = "all" | "cultural" | "sacred" | "housing" | "civic";
type Finish = "all" | "pine-board" | "tie-rod" | "bush-hammered";

interface MonolithRecord {
  id: string;
  year: string;
  typology: Exclude<Typology, "all">;
  finish: Exclude<Finish, "all">;
  plate: BtnPlateId;
  lintel: Exclude<BtnLintelTone, "none">;
  elevation: string;
  mix: string;
  title: { zh: string; en: string };
  notes: { zh: string; en: string };
}

const RECORDS: MonolithRecord[] = [
  {
    id: "FB54-001",
    year: "1952",
    typology: "housing",
    finish: "pine-board",
    plate: "board-form-facade",
    lintel: "umber",
    elevation: "EL. +22.60M",
    mix: "C35 · PINE 120MM",
    title: { zh: "地中海垂直社区巨构住宅", en: "Mediterranean Vertical Housing Slab" },
    notes: {
      zh: "18 层架空柱廊与双层跃层挑廊，松木模板粗犷接缝完整保留于山墙与遮阳格栅。",
      en: "Elevated on monumental pilotis with interlocking duplex loggias and rough-sawn 120mm pine formwork imprints.",
    },
  },
  {
    id: "FB54-004",
    year: "1969",
    typology: "cultural",
    finish: "bush-hammered",
    plate: "coffer-vault",
    lintel: "steel",
    elevation: "EL. +16.20M",
    mix: "C40 · GRANITE AGG",
    title: { zh: "伦敦城墙文化中心高台", en: "City-Wall Cultural Arts Podium" },
    notes: {
      zh: "采用手工气动剁斧凿毛暴露花岗岩粗骨料，配以宽阔的深井密肋混凝土屋顶。",
      en: "Pneumatically pick-hammered granite aggregate concrete crowned by deep structural roof coffers.",
    },
  },
  {
    id: "FB54-009",
    year: "1976",
    typology: "sacred",
    finish: "tie-rod",
    plate: "light-cross-wall",
    lintel: "ochre",
    elevation: "EL. +08.60M",
    mix: "C45 · SILK CONE",
    title: { zh: "十字光缝清水静思礼堂", en: "Cross-Aperture Meditation Chapel" },
    notes: {
      zh: "采用 900×1800mm 覆膜模板精确排列六个对拉螺栓锥孔，墙面触感如温润石膏。",
      en: "Cast with precision 900×1800mm phenolic panels leaving six symmetrical tie-rod cones per module.",
    },
  },
  {
    id: "FB54-013",
    year: "1964",
    typology: "civic",
    finish: "pine-board",
    plate: "cantilever-tower",
    lintel: "monolith",
    elevation: "EL. +34.50M",
    mix: "C40 · VERTICAL PINE",
    title: { zh: "悬挑市政档案塔楼", en: "Cantilevered Civic Archive Tower" },
    notes: {
      zh: "逐层向外悬挑 2.4 米的混凝土档案库楼层，以深重建筑阴影替代外部百叶遮阳。",
      en: "Progressively cantilevered archive floors casting deep self-shading overhangs across lower galleries.",
    },
  },
  {
    id: "FB54-017",
    year: "1972",
    typology: "cultural",
    finish: "tie-rod",
    plate: "sun-shaft-atrium",
    lintel: "ochre",
    elevation: "EL. +18.00M",
    mix: "C45 · WHITE CEMENT",
    title: { zh: "窄缝天窗雕塑中庭馆", en: "Linear Skylight Sculpture Atrium" },
    notes: {
      zh: "两道 18 米高清水剪力墙之间仅留 640mm 顶光缝，正午日光如刀锋般斜劈入地下展厅。",
      en: "A 640mm zenithal light slit between twin 18-meter shear walls slices diagonal sunlight into the subterranean hall.",
    },
  },
  {
    id: "FB54-021",
    year: "1958",
    typology: "housing",
    finish: "bush-hammered",
    plate: "modulor-section",
    lintel: "umber",
    elevation: "EL. +12.40M",
    mix: "C35 · MODULOR 2260",
    title: { zh: "2260mm 模度实验工作室", en: "Modulor 2260 Experimental Studio" },
    notes: {
      zh: "全部层高、楼梯踏步与窗洞比例严格遵循 2260mm 人体尺度模度，室内不设任何石膏吊顶。",
      en: "Every ceiling datum, stair tread, and sill strictly follows the 2260mm harmonic scale with zero suspended ceilings.",
    },
  },
];

export default function BetonBrutWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [typology, setTypology] = React.useState<Typology>("all");
  const [finish, setFinish] = React.useState<Finish>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(RECORDS[0].id);

  const filtered = RECORDS.filter((rec) => {
    if (typology !== "all" && rec.typology !== typology) return false;
    if (finish !== "all" && rec.finish !== finish) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.id} ${rec.title.zh} ${rec.title.en} ${rec.mix} ${rec.elevation} ${rec.year}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeRec = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? RECORDS[0];

  const resetAll = () => {
    setTypology("all");
    setFinish("all");
    setQuery("");
  };

  return (
    <div className="btn-root btn-board-formed min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border border-t-[4px] p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <BtnMonolithMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="btn-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--btn-steel-text)]">
                FONDATION BRUT · {isZh ? "建筑巨构与模板档案库" : "MONOLITH ARCHIVE"}
              </div>
              <h1 className="btn-display text-2xl font-bold uppercase sm:text-3xl">
                {isZh ? "清水混凝土标高台账" : "ARCHITECTURAL ARCHIVE WORKSPACE"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BtnBadge tone="monolith">
              {isZh
                ? `检索 ${filtered.length} / ${RECORDS.length} 座`
                : `${filtered.length} / ${RECORDS.length} WORKS`}
            </BtnBadge>
            <BtnButton variant="concrete" size="sm" onClick={resetAll}>
              <BtnIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </BtnButton>
          </div>
        </header>

        <BtnMonolithSlab
          lintel="none"
          elevation="FILTER · TYPOLOGY"
          title={isZh ? "建筑类型与模板工艺筛选" : "TYPOLOGY & FORMWORK FINISH"}
        >
          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5">
              <BtnInput
                label={isZh ? "检索档案号、项目或配比" : "SEARCH ARCHIVE ID, TITLE OR MIX"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "例如 FB54-009、C45 或 模度..." : "e.g. FB54-009, C45, Modulor..."
                }
              />
            </div>
            <div className="min-w-0 space-y-2.5 lg:col-span-7">
              <div className="btn-mono flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                <BtnIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "建筑类型" : "TYPOLOGY"}</span>
              </div>
              <BtnTabs
                value={typology}
                onChange={setTypology}
                items={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "cultural", label: isZh ? "文化" : "Cultural" },
                  { value: "sacred", label: isZh ? "静思" : "Sacred" },
                  { value: "housing", label: isZh ? "住宅" : "Housing" },
                  { value: "civic", label: isZh ? "市政" : "Civic" },
                ]}
              />
              <div className="flex flex-wrap items-center gap-2">
                <span className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                  {isZh ? "模板饰面：" : "FORMWORK:"}
                </span>
                {(["all", "pine-board", "tie-rod", "bush-hammered"] as Finish[]).map((f) => (
                  <BtnButton
                    key={f}
                    size="sm"
                    variant={finish === f ? "steel" : "concrete"}
                    onClick={() => setFinish(f)}
                  >
                    {f === "all"
                      ? isZh
                        ? "全部饰面"
                        : "ALL"
                      : f === "pine-board"
                        ? isZh
                          ? "松木模板"
                          : "PINE BOARD"
                        : f === "tie-rod"
                          ? isZh
                            ? "对拉螺栓"
                            : "TIE-ROD"
                          : isZh
                            ? "剁斧粗面"
                            : "BUSH-HAMMERED"}
                  </BtnButton>
                ))}
              </div>
            </div>
          </div>
        </BtnMonolithSlab>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <BtnMonolithSlab
              lintel="monolith"
              elevation="LEDGER · METRIC"
              title={isZh ? "标高与混凝土配比台账" : "ELEVATION & MIX LEDGER"}
            >
              {filtered.length === 0 ? (
                <div
                  style={{ borderColor: "var(--btn-seam-strong)" }}
                  className="btn-recess border p-6 text-center"
                >
                  <BtnMonolithMark className="mx-auto mb-3 h-10 w-10" />
                  <div className="btn-display flex items-center justify-center gap-2 text-lg font-bold uppercase">
                    <BtnIcon icon={Search} size="sm" />
                    <span>
                      {isZh ? "未检出符合条件的建筑档案" : "NO MATCHING MONOLITH RECORDS"}
                    </span>
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--btn-ink-secondary)]">
                    {isZh
                      ? "请重置类型或模板饰面条件，恢复 Fondation Brut 完整历史档案。"
                      : "Reset typology or formwork filters to restore the full Fondation Brut architectural catalog."}
                  </p>
                  <div className="mt-4">
                    <BtnButton variant="monolith" size="sm" onClick={resetAll}>
                      <BtnIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部建筑档案" : "Restore Archive"}</span>
                    </BtnButton>
                  </div>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[540px] border-collapse text-left">
                    <thead>
                      <tr
                        style={{
                          borderBottomColor: "var(--btn-seam-strong)",
                          backgroundColor: "var(--btn-bg-surface)",
                        }}
                        className="btn-mono border-b text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--btn-ink-muted)]"
                      >
                        <th className="px-3 py-2.5">{isZh ? "档案号" : "ID"}</th>
                        <th className="px-3 py-2.5">{isZh ? "建筑项目" : "STRUCTURE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "模板饰面" : "FINISH"}</th>
                        <th className="px-3 py-2.5 text-right">{isZh ? "标高" : "DATUM"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filtered.map((row) => {
                        const isSelected = row.id === activeRec.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            style={{
                              borderBottomColor: "var(--btn-seam)",
                              backgroundColor: isSelected
                                ? "var(--btn-steel-soft)"
                                : "var(--btn-bg-elevated)",
                            }}
                            className="btn-transition cursor-pointer border-b text-xs hover:bg-[var(--btn-bg-surface)]"
                          >
                            <td className="btn-mono px-3 py-3 font-semibold text-[var(--btn-steel-text)]">
                              {row.id}
                            </td>
                            <td className="px-3 py-3 font-semibold text-[var(--btn-ink)]">
                              <div>{row.title[locale]}</div>
                              <div className="btn-mono text-[10px] font-normal text-[var(--btn-ink-muted)]">
                                {row.year} · {row.mix}
                              </div>
                            </td>
                            <td className="px-3 py-3">
                              <BtnBadge tone={row.lintel}>{row.finish}</BtnBadge>
                            </td>
                            <td className="btn-mono px-3 py-3 text-right font-semibold">
                              {row.elevation}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </BtnMonolithSlab>
          </div>

          <div className="min-w-0 lg:col-span-5">
            <BtnMonolithSlab
              lintel={activeRec.lintel}
              elevation={activeRec.elevation}
              title={isZh ? "结构剖面图纸检视" : "SECTION DRAWING INSPECTOR"}
            >
              <BtnConcretePlate plate={activeRec.plate} className="h-44 w-full" />
              <div className="mt-4 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="btn-display text-xl font-bold uppercase">
                    {activeRec.title[locale]}
                  </h2>
                  <BtnBadge tone={activeRec.lintel}>{activeRec.year}</BtnBadge>
                </div>
                <p className="text-sm leading-relaxed text-[var(--btn-ink-secondary)]">
                  {activeRec.notes[locale]}
                </p>
                <div
                  style={{ borderColor: "var(--btn-seam)" }}
                  className="btn-recess grid grid-cols-2 gap-3 border p-3.5"
                >
                  <div>
                    <div className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                      {isZh ? "混凝土配比" : "CONCRETE MIX"}
                    </div>
                    <div className="btn-mono mt-0.5 flex items-center gap-1 text-xs font-semibold">
                      <BtnIcon icon={Building2} size="xs" />
                      <span>{activeRec.mix}</span>
                    </div>
                  </div>
                  <div>
                    <div className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                      {isZh ? "控制标高" : "CONTROL DATUM"}
                    </div>
                    <div className="btn-mono mt-0.5 flex items-center gap-1 text-xs font-semibold text-[var(--btn-ochre-text)]">
                      <BtnIcon icon={Ruler} size="xs" />
                      <span>{activeRec.elevation}</span>
                    </div>
                  </div>
                </div>
              </div>
            </BtnMonolithSlab>
          </div>
        </div>
      </div>
    </div>
  );
}
