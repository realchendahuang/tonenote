import { Crosshair, RotateCcw, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  OpaBadge,
  OpaButton,
  OpaChamberFrame,
  OpaFocalPlaque,
  OpaIcon,
  OpaIllusionPlate,
  OpaInput,
  OpaPhaseScaleBar,
  type OpaPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface OpticalArchiveRecord {
  id: string;
  code: string;
  topologyGroup: "moire" | "checker" | "axon" | "focal";
  state: "exhibited" | "vault" | "study";
  plate: OpaPlateId;
  title: { zh: string; en: string };
  topology: { zh: string; en: string };
  frequency: string;
  phase: string;
  dimensions: string;
  gridPitch: string;
}

const OPTICAL_RECORDS: OpticalArchiveRecord[] = [
  {
    id: "r1",
    code: "ACL-65-01",
    topologyGroup: "checker",
    state: "exhibited",
    plate: "vega-sphere",
    title: { zh: "维加球面棋盘一号", en: "Vega Sphere Checker I" },
    topology: { zh: "径向膨胀棋盘矩阵", en: "Radial Bulge Checker Matrix" },
    frequency: "18 HZ",
    phase: "0°",
    dimensions: "120 × 120 CM",
    gridPitch: "16×16 CELLS",
  },
  {
    id: "r2",
    code: "ACL-65-04",
    topologyGroup: "moire",
    state: "exhibited",
    plate: "riley-wave",
    title: { zh: "赖利单色正弦波四号", en: "Riley Monochrome Sine IV" },
    topology: { zh: "交替线宽正弦摩尔波", en: "Modulated Sine Moire Ribbons" },
    frequency: "24 HZ",
    phase: "30°",
    dimensions: "145 × 112 CM",
    gridPitch: "28 LPI WAVE",
  },
  {
    id: "r3",
    code: "ACL-65-09",
    topologyGroup: "checker",
    state: "vault",
    plate: "checker-vortex",
    title: { zh: "阶梯棋盘渐旋光井九号", en: "Stepped Checker Vortex IX" },
    topology: { zh: "奇偶交替渐旋方框", en: "Parity-Stepped Nested Vortex" },
    frequency: "12 HZ",
    phase: "45°",
    dimensions: "100 × 100 CM",
    gridPitch: "9-STEP RING",
  },
  {
    id: "r4",
    code: "ACL-65-12",
    topologyGroup: "axon",
    state: "exhibited",
    plate: "axon-cubes",
    title: { zh: "轴测六角立方体阵十二号", en: "Axonometric Cube Field XII" },
    topology: { zh: "三面光学立体密铺", en: "Tri-Tone Isometric Cube Tessellation" },
    frequency: "16 HZ",
    phase: "15°",
    dimensions: "132 × 96 CM",
    gridPitch: "24×18 HEX",
  },
  {
    id: "r5",
    code: "ACL-65-15",
    topologyGroup: "focal",
    state: "study",
    plate: "diamond-parity",
    title: { zh: "菱形奇偶钴蓝焦点十五号", en: "Diamond Parity Cobalt XV" },
    topology: { zh: "45° 内嵌菱形奇偶阵", en: "Nested 45-Degree Parity Diamonds" },
    frequency: "20 HZ",
    phase: "45°",
    dimensions: "90 × 90 CM",
    gridPitch: "14×14 DIAG",
  },
  {
    id: "r6",
    code: "ACL-65-19",
    topologyGroup: "moire",
    state: "vault",
    plate: "moire-grating",
    title: { zh: "双角相干摩尔光栅十九号", en: "Dual-Angle Moire Grating XIX" },
    topology: { zh: "8° 偏角相干光栅 + 朱红靶心", en: "8-Degree Crossed Grating & Vermilion Core" },
    frequency: "28 HZ",
    phase: "12°",
    dimensions: "110 × 110 CM",
    gridPitch: "32 LPI DUAL",
  },
];

export default function OpArtVasarelyWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [topologyFilter, setTopologyFilter] = React.useState<
    "all" | OpticalArchiveRecord["topologyGroup"]
  >("all");
  const [stateFilter, setStateFilter] = React.useState<"all" | OpticalArchiveRecord["state"]>(
    "all"
  );
  const [selectedId, setSelectedId] = React.useState(OPTICAL_RECORDS[0].id);

  const filtered = OPTICAL_RECORDS.filter((rec) => {
    if (topologyFilter !== "all" && rec.topologyGroup !== topologyFilter) return false;
    if (stateFilter !== "all" && rec.state !== stateFilter) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${rec.code} ${rec.title.zh} ${rec.title.en} ${rec.topology.zh} ${rec.topology.en}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const active = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? OPTICAL_RECORDS[0];

  const resetFilters = () => {
    setQuery("");
    setTopologyFilter("all");
    setStateFilter("all");
  };

  const stateBadge = (s: OpticalArchiveRecord["state"]) => {
    if (s === "exhibited") return { tone: "emerald" as const, zh: "展厅在展", en: "EXHIBITED" };
    if (s === "vault") return { tone: "cobalt" as const, zh: "恒温馆藏", en: "IN VAULT" };
    return { tone: "gold" as const, zh: "相位试样", en: "STUDY" };
  };

  return (
    <div className="opa-root opa-axon-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Archive Filter Bar */}
        <OpaChamberFrame
          code="ACL-65 ARCHIVE LEDGER"
          phase={`${filtered.length} / ${OPTICAL_RECORDS.length} PLATES`}
          title={isZh ? "欧普视错觉图版与光学参数库" : "Optical Plate & Phase Parameter Archive"}
          band="band"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
            <div className="min-w-0 md:col-span-5">
              <OpaInput
                label={isZh ? "检索编号或拓扑结构" : "Search Code or Topology"}
                placeholder={
                  isZh ? "例如 ACL-65-04 / 维加 / 摩尔..." : "e.g. ACL-65-04, Vega, Moire..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div className="min-w-0 md:col-span-7">
              <div className="opa-mono mb-1.5 text-[11px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase">
                {isZh ? "按几何拓扑筛选" : "Filter by Geometric Topology"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "moire", zh: "摩尔波纹", en: "Moire" },
                    { id: "checker", zh: "阶梯棋盘", en: "Checker" },
                    { id: "axon", zh: "轴测立方", en: "Axonometric" },
                    { id: "focal", zh: "焦点方块", en: "Focal Grid" },
                  ] as const
                ).map((opt) => (
                  <OpaButton
                    key={opt.id}
                    variant={topologyFilter === opt.id ? "cobalt" : "chamber"}
                    size="sm"
                    onClick={() => setTopologyFilter(opt.id)}
                  >
                    {isZh ? opt.zh : opt.en}
                  </OpaButton>
                ))}
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--opa-border-strong)] pt-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="opa-mono text-[10px] font-bold tracking-[0.1em] text-[var(--opa-ink-muted)] uppercase">
                {isZh ? "馆藏状态：" : "STATUS:"}
              </span>
              {(
                [
                  { id: "all", zh: "全部状态", en: "ALL" },
                  { id: "exhibited", zh: "在展", en: "EXHIBITED" },
                  { id: "vault", zh: "馆藏", en: "VAULT" },
                  { id: "study", zh: "试样", en: "STUDY" },
                ] as const
              ).map((st) => (
                <OpaButton
                  key={st.id}
                  variant={stateFilter === st.id ? "ink" : "ghost"}
                  size="sm"
                  onClick={() => setStateFilter(st.id)}
                >
                  {isZh ? st.zh : st.en}
                </OpaButton>
              ))}
            </div>
            <OpaButton variant="chamber" size="sm" onClick={resetFilters}>
              <OpaIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset"}</span>
            </OpaButton>
          </div>
        </OpaChamberFrame>

        {/* Ledger Table & Plate Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <OpaChamberFrame
            code="PARAMETER LEDGER · TABULAR"
            phase="1965 ARCHIVE INDEX"
            title={isZh ? "光学相位参数台账" : "Optical Parameter Ledger"}
            band="surface"
            className="lg:col-span-7"
          >
            {filtered.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--opa-bg-recess)",
                  borderColor: "var(--opa-border-strong)",
                }}
                className="opa-checker-field border-2 p-8 text-center"
              >
                <div
                  style={{
                    backgroundColor: "var(--opa-bg-elevated)",
                    borderColor: "var(--opa-border-strong)",
                  }}
                  className="mx-auto max-w-sm border-2 p-5"
                >
                  <div className="mx-auto flex h-10 w-10 items-center justify-center border-2 border-[var(--opa-border-strong)] bg-[var(--opa-cobalt)] text-[var(--opa-on-cobalt)]">
                    <OpaIcon icon={Crosshair} size="md" />
                  </div>
                  <div className="opa-display mt-3 text-base font-extrabold text-[var(--opa-ink)] uppercase">
                    {isZh ? "未检出匹配的光学图版" : "No Matching Optical Plates"}
                  </div>
                  <p className="mt-1.5 text-xs text-[var(--opa-ink-muted)]">
                    {isZh
                      ? "当前检索词与几何拓扑条件无交集，点击下方按钮一键恢复全部馆藏记录。"
                      : "Your filter combination returned zero plates. Restore the full ACL-65 archive with one click."}
                  </p>
                  <div className="mt-4">
                    <OpaButton variant="cobalt" size="sm" onClick={resetFilters}>
                      <OpaIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "恢复全部 6 幅图版" : "Restore All 6 Plates"}</span>
                    </OpaButton>
                  </div>
                </div>
              </div>
            ) : (
              <div className="overflow-x-auto border-2 border-[var(--opa-border-strong)]">
                <table className="w-full min-w-[600px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--opa-bg-surface)",
                        borderColor: "var(--opa-border-strong)",
                      }}
                      className="opa-mono border-b-2 text-[10px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "编号" : "Code"}</th>
                      <th className="px-3 py-2.5">{isZh ? "图版题名" : "Plate Title"}</th>
                      <th className="px-3 py-2.5">{isZh ? "频率/相位" : "Freq / Phase"}</th>
                      <th className="px-3 py-2.5">{isZh ? "栅距" : "Pitch"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => {
                      const isSel = rec.id === active.id;
                      const badge = stateBadge(rec.state);
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: isSel
                              ? "var(--opa-bg-band)"
                              : "var(--opa-bg-elevated)",
                            borderColor: "var(--opa-border)",
                          }}
                          className="opa-transition cursor-pointer border-b"
                        >
                          <td className="opa-mono px-3 py-3 text-xs font-bold text-[var(--opa-cobalt-text)]">
                            {rec.code}
                          </td>
                          <td className="px-3 py-3">
                            <div className="text-xs font-bold text-[var(--opa-ink)]">
                              {isZh ? rec.title.zh : rec.title.en}
                            </div>
                            <div className="text-[11px] text-[var(--opa-ink-muted)]">
                              {isZh ? rec.topology.zh : rec.topology.en}
                            </div>
                          </td>
                          <td className="opa-mono px-3 py-3 text-xs font-semibold text-[var(--opa-ink)]">
                            {rec.frequency} · {rec.phase}
                          </td>
                          <td className="opa-mono px-3 py-3 text-xs font-bold text-[var(--opa-ink)]">
                            {rec.gridPitch}
                          </td>
                          <td className="px-3 py-3">
                            <OpaBadge tone={badge.tone}>{isZh ? badge.zh : badge.en}</OpaBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </OpaChamberFrame>

          {/* Right Live Inspector */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <OpaChamberFrame
              code={active.code}
              phase={`${active.frequency} · ${active.phase}`}
              title={isZh ? "实时图版检视器" : "Live Plate Inspector"}
              band="cobalt"
            >
              <OpaIllusionPlate
                plate={active.plate}
                caption={`${active.code} · ${active.gridPitch}`}
                className="h-56 w-full"
              />
              <div className="mt-4">
                <OpaFocalPlaque
                  code={active.code}
                  title={isZh ? active.title.zh : active.title.en}
                  topology={isZh ? active.topology.zh : active.topology.en}
                  frequency={`${active.frequency} · PHASE ${active.phase}`}
                  dimensions={active.dimensions}
                />
              </div>
              <div className="mt-4">
                <OpaPhaseScaleBar
                  phaseLabel={`PITCH ${active.gridPitch}`}
                  parityLabel={active.dimensions}
                />
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                <OpaButton
                  variant="gold"
                  size="sm"
                  onClick={() => {
                    const idx = OPTICAL_RECORDS.findIndex((r) => r.id === active.id);
                    const next = OPTICAL_RECORDS[(idx + 1) % OPTICAL_RECORDS.length];
                    setSelectedId(next.id);
                  }}
                >
                  <OpaIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "检视下一幅" : "Inspect Next Plate"}</span>
                </OpaButton>
              </div>
            </OpaChamberFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
