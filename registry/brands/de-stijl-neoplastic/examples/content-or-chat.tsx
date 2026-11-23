import { Columns3, Grid2x2, RotateCcw, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  DstGridFrame,
  DstIcon,
  DstNeoplasticMark,
  DstPlaneBadge,
  DstPlaneButton,
} from "../primitives";

type ComposerLocale = "zh" | "en";
type CellPigment = "white" | "plaster" | "red" | "blue" | "yellow" | "ink";

const PIGMENT_CYCLE: CellPigment[] = ["white", "red", "blue", "yellow", "plaster", "ink"];

const PIGMENT_STYLES: Record<
  CellPigment,
  { bg: string; fg: string; labelZh: string; labelEn: string }
> = {
  white: {
    bg: "var(--dst-bg-elevated)",
    fg: "var(--dst-ink)",
    labelZh: "画布白",
    labelEn: "WHITE",
  },
  plaster: {
    bg: "var(--dst-bg-surface)",
    fg: "var(--dst-ink)",
    labelZh: "石膏灰",
    labelEn: "PLASTER",
  },
  red: {
    bg: "var(--dst-red-fill)",
    fg: "var(--dst-on-red)",
    labelZh: "镉红",
    labelEn: "CADMIUM",
  },
  blue: {
    bg: "var(--dst-blue-fill)",
    fg: "var(--dst-on-blue)",
    labelZh: "群青",
    labelEn: "ULTRAMARINE",
  },
  yellow: {
    bg: "var(--dst-yellow-fill)",
    fg: "var(--dst-on-yellow)",
    labelZh: "铬黄",
    labelEn: "CHROME",
  },
  ink: {
    bg: "var(--dst-ink)",
    fg: "var(--dst-on-ink)",
    labelZh: "碳黑",
    labelEn: "CARBON",
  },
};

const INITIAL_CELLS: CellPigment[] = [
  "red",
  "white",
  "plaster",
  "white",
  "white",
  "yellow",
  "blue",
  "plaster",
  "ink",
];

interface SplitPreset {
  id: string;
  label: string;
  cols: string;
  rows: string;
  weights: number[];
}

const SPLIT_PRESETS: SplitPreset[] = [
  {
    id: "golden",
    label: "3 : 5 : 2",
    cols: "3fr 5fr 2fr",
    rows: "4fr 3fr 2fr",
    weights: [12, 20, 8, 9, 15, 6, 6, 10, 4],
  },
  {
    id: "utrecht",
    label: "2 : 4 : 4",
    cols: "2fr 4fr 4fr",
    rows: "2fr 5fr 3fr",
    weights: [4, 8, 8, 10, 20, 20, 6, 12, 12],
  },
  {
    id: "monolith",
    label: "5 : 2 : 3",
    cols: "5fr 2fr 3fr",
    rows: "3fr 4fr 3fr",
    weights: [15, 6, 9, 20, 8, 12, 15, 6, 9],
  },
];

export default function DeStijlComposer({ locale = "zh" }: { locale?: ComposerLocale }) {
  const isZh = locale === "zh";
  const [cells, setCells] = React.useState<CellPigment[]>(INITIAL_CELLS);
  const [beamPx, setBeamPx] = React.useState<3 | 4>(4);
  const [presetId, setPresetId] = React.useState<string>(SPLIT_PRESETS[0].id);
  const [showCoords, setShowCoords] = React.useState(true);

  const activePreset = SPLIT_PRESETS.find((p) => p.id === presetId) ?? SPLIT_PRESETS[0];

  const cycleCell = (index: number) => {
    setCells((prev) =>
      prev.map((pigment, idx) => {
        if (idx !== index) return pigment;
        const nextIdx = (PIGMENT_CYCLE.indexOf(pigment) + 1) % PIGMENT_CYCLE.length;
        return PIGMENT_CYCLE[nextIdx];
      })
    );
  };

  const totalWeight = activePreset.weights.reduce((acc, w) => acc + w, 0);
  const areaByPigment = cells.reduce(
    (acc, pigment, idx) => {
      const pct = (activePreset.weights[idx] / totalWeight) * 100;
      if (pigment === "red" || pigment === "blue" || pigment === "yellow") {
        acc[pigment] += pct;
      } else {
        acc.nonColor += pct;
      }
      return acc;
    },
    { red: 0, blue: 0, yellow: 0, nonColor: 0 }
  );

  const balanced = areaByPigment.nonColor >= 50 && areaByPigment.nonColor <= 85;

  return (
    <div className="dst-root dst-ortho-mesh min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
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
              <div className="dst-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--dst-red-text)]">
                {isZh ? "交互式蒙德里安平面工坊" : "INTERACTIVE NEOPLASTIC STUDIO"}
              </div>
              <h1 className="dst-display text-2xl font-extrabold uppercase sm:text-3xl">
                {isZh ? "新造型主义正交构图台" : "NEOPLASTIC GRID COMPOSER"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DstPlaneBadge tone={balanced ? "blue" : "red"}>
              {balanced
                ? isZh
                  ? "色面均势：合格"
                  : "EQUILIBRIUM: BALANCED"
                : isZh
                  ? "非色留白偏低"
                  : "ADJUST NON-COLOR"}
            </DstPlaneBadge>
            <DstPlaneButton variant="surface" size="sm" onClick={() => setCells(INITIAL_CELLS)}>
              <DstIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复原初构图" : "Reset Tableau"}</span>
            </DstPlaneButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Orthogonal Canvas (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <DstGridFrame
              code={`BEAM ${beamPx}PX · ${activePreset.label}`}
              title={
                isZh ? "点击任意矩形单元切换原色平面" : "CLICK ANY CELL TO CYCLE PIGMENT PLANE"
              }
              thick
              shadow
            >
              <div
                style={{
                  display: "grid",
                  gridTemplateColumns: activePreset.cols,
                  gridTemplateRows: activePreset.rows,
                  gap: `${beamPx}px`,
                  backgroundColor: "var(--dst-grid)",
                  borderColor: "var(--dst-grid)",
                  borderWidth: `${beamPx}px`,
                }}
                className="aspect-[4/3] w-full border-solid"
              >
                {cells.map((pigment, idx) => {
                  const s = PIGMENT_STYLES[pigment];
                  const cellCode = `R${Math.floor(idx / 3) + 1}C${(idx % 3) + 1}`;
                  return (
                    <button
                      key={cellCode}
                      type="button"
                      onClick={() => cycleCell(idx)}
                      style={{
                        backgroundColor: s.bg,
                        color: s.fg,
                        borderRadius: "var(--dst-radius-none)",
                      }}
                      className="dst-transition flex min-h-[64px] cursor-pointer flex-col justify-between p-2 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--dst-blue)]"
                      aria-label={`${cellCode} ${s.labelEn}`}
                    >
                      {showCoords ? (
                        <>
                          <span className="dst-mono text-[10px] font-bold opacity-85">
                            {cellCode}
                          </span>
                          <span className="dst-mono text-[10px] font-bold tracking-[0.08em] uppercase">
                            {isZh ? s.labelZh : s.labelEn}
                          </span>
                        </>
                      ) : (
                        <span className="sr-only">{`${cellCode} ${s.labelEn}`}</span>
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="dst-mono mt-3 text-[11px] font-bold text-[var(--dst-ink-muted)]">
                {isZh
                  ? "循环顺序：画布白 → 镉红 → 群青 → 铬黄 → 石膏灰 → 碳黑（严格 0° / 90° 无圆角）"
                  : "CYCLE ORDER: WHITE -> RED -> BLUE -> YELLOW -> PLASTER -> CARBON (STRICT 0°/90°)"}
              </p>
            </DstGridFrame>
          </div>

          {/* Control & Live Area Telemetry Column (5 cols) */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <DstGridFrame
              accent="blue"
              code="CONTROLS"
              title={isZh ? "梁线宽度与正交分割" : "BEAM WEIGHT & AXIS SPLITS"}
              shadow
            >
              <div className="space-y-4">
                <div>
                  <div className="dst-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <DstIcon icon={Columns3} size="xs" />
                    <span>{isZh ? "结构梁线宽度" : "GRID BEAM WEIGHT"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <DstPlaneButton
                      size="sm"
                      variant={beamPx === 3 ? "ink" : "surface"}
                      onClick={() => setBeamPx(3)}
                    >
                      3PX · {isZh ? "细梁" : "FINE"}
                    </DstPlaneButton>
                    <DstPlaneButton
                      size="sm"
                      variant={beamPx === 4 ? "ink" : "surface"}
                      onClick={() => setBeamPx(4)}
                    >
                      4PX · {isZh ? "重梁" : "MONUMENTAL"}
                    </DstPlaneButton>
                  </div>
                </div>

                <div>
                  <div className="dst-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <DstIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "行列比例预设" : "COLUMN/ROW RATIO PRESET"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {SPLIT_PRESETS.map((preset) => (
                      <DstPlaneButton
                        key={preset.id}
                        size="sm"
                        variant={preset.id === presetId ? "blue" : "surface"}
                        onClick={() => setPresetId(preset.id)}
                      >
                        {preset.label}
                      </DstPlaneButton>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <DstPlaneButton
                    size="sm"
                    variant={showCoords ? "yellow" : "surface"}
                    onClick={() => setShowCoords((v) => !v)}
                  >
                    <DstIcon icon={Grid2x2} size="xs" />
                    <span>
                      {showCoords
                        ? isZh
                          ? "隐藏单元格坐标"
                          : "Hide Cell Coords"
                        : isZh
                          ? "显示单元格坐标"
                          : "Show Cell Coords"}
                    </span>
                  </DstPlaneButton>
                </div>
              </div>
            </DstGridFrame>

            <DstGridFrame
              accent="yellow"
              code="AUDIT · AREA"
              title={isZh ? "实时色域面积均衡表" : "LIVE PIGMENT EQUILIBRIUM"}
              shadow
            >
              <div className="space-y-3">
                {[
                  {
                    label: isZh ? "非色空间（白/灰/黑）" : "Non-Color Space",
                    pct: Math.round(areaByPigment.nonColor),
                    bar: "var(--dst-ink)",
                  },
                  {
                    label: isZh ? "镉红平面" : "Cadmium Red",
                    pct: Math.round(areaByPigment.red),
                    bar: "var(--dst-red-fill)",
                  },
                  {
                    label: isZh ? "群青平面" : "Ultramarine Blue",
                    pct: Math.round(areaByPigment.blue),
                    bar: "var(--dst-blue-fill)",
                  },
                  {
                    label: isZh ? "铬黄平面" : "Chrome Yellow",
                    pct: Math.round(areaByPigment.yellow),
                    bar: "var(--dst-yellow-fill)",
                  },
                ].map((row) => (
                  <div key={row.label} className="min-w-0">
                    <div className="dst-mono mb-1 flex justify-between text-xs font-bold">
                      <span>{row.label}</span>
                      <span>{row.pct}%</span>
                    </div>
                    <div
                      style={{
                        borderColor: "var(--dst-grid)",
                        backgroundColor: "var(--dst-bg-surface)",
                      }}
                      className="h-3.5 w-full border-2"
                    >
                      <div
                        style={{ width: `${row.pct}%`, backgroundColor: row.bar }}
                        className="dst-transition h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </DstGridFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
