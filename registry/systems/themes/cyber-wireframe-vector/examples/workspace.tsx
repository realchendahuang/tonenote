import { Box, Crosshair, Eye, EyeOff, RotateCw, RotateCcw, Search, Terminal } from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctIcon,
  VctInput,
  VctTabs,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctLocale,
} from "../primitives";

type GeomCategory = "all" | "poly" | "terrain" | "hud" | "scope";
type SchematicKind = "octa" | "ridge" | "grid" | "torus" | "reticle" | "canyon" | "cube" | "wave";

interface DisplayListItem {
  id: string;
  opcode: string;
  name: { zh: string; en: string };
  category: Exclude<GeomCategory, "all">;
  schematic: SchematicKind;
  vertices: number;
  edges: number;
  drawUs: number;
  channel: "cyan" | "emerald" | "amber";
  coords: string;
  opcodes: string[];
}

const INITIAL_DISPLAY_LIST: DisplayListItem[] = [
  {
    id: "d1",
    opcode: "VEC_01",
    name: { zh: "正八面体导航信标", en: "Octahedral Beacon Mesh" },
    category: "poly",
    schematic: "octa",
    vertices: 6,
    edges: 12,
    drawUs: 48,
    channel: "cyan",
    coords: "X:+000 Y:+042 Z:-120",
    opcodes: ["MOVE_ABS +000,+042", "DRAW_POLY OCTA_6V", "RET_BEAM ZERO"],
  },
  {
    id: "d2",
    opcode: "VEC_02",
    name: { zh: "地平线山脊线框带", en: "Horizon Ridge Polyline" },
    category: "terrain",
    schematic: "ridge",
    vertices: 24,
    edges: 23,
    drawUs: 112,
    channel: "emerald",
    coords: "X:-210 Y:+000 Z:-480",
    opcodes: ["MOVE_ABS -210,+000", "DRAW_STRP RIDGE_24", "BLANK_BEAM 8us"],
  },
  {
    id: "d3",
    opcode: "VEC_03",
    name: { zh: "透视正交网格地坪", en: "Perspective Grid Plane" },
    category: "terrain",
    schematic: "grid",
    vertices: 64,
    edges: 96,
    drawUs: 240,
    channel: "cyan",
    coords: "X:+000 Y:-064 Z:-300",
    opcodes: ["SET_PROJ FOV=64", "DRAW_GRID 8x12", "SYNC_HORIZ"],
  },
  {
    id: "d4",
    opcode: "VEC_04",
    name: { zh: "环面引力井线框", en: "Orbital Torus Wireframe" },
    category: "poly",
    schematic: "torus",
    vertices: 48,
    edges: 96,
    drawUs: 310,
    channel: "amber",
    coords: "X:+084 Y:+018 Z:-190",
    opcodes: ["MOVE_ABS +084,+018", "DRAW_RING R=64,r=28", "DRAW_MERID 6"],
  },
  {
    id: "d5",
    opcode: "VEC_05",
    name: { zh: "示波器十字准星标尺", en: "CRT Reticle Crosshair" },
    category: "hud",
    schematic: "reticle",
    vertices: 12,
    edges: 8,
    drawUs: 24,
    channel: "emerald",
    coords: "X:+000 Y:+000 Z:+000",
    opcodes: ["MOVE_ABS +000,+000", "DRAW_CROSS 120px", "MARK_TICK [+]"],
  },
  {
    id: "d6",
    opcode: "VEC_06",
    name: { zh: "矢量峡谷纵深走廊", en: "Vector Canyon Trench" },
    category: "terrain",
    schematic: "canyon",
    vertices: 74,
    edges: 118,
    drawUs: 382,
    channel: "cyan",
    coords: "X:+000 Y:-024 Z:-420",
    opcodes: ["MOVE_ABS -200,+080", "DRAW_TRENCH 4_RIBS", "DRAW_GATE AMBER"],
  },
  {
    id: "d7",
    opcode: "VEC_07",
    name: { zh: "等轴测线框立方体", en: "Isometric Calibration Cube" },
    category: "poly",
    schematic: "cube",
    vertices: 8,
    edges: 12,
    drawUs: 54,
    channel: "cyan",
    coords: "X:-048 Y:+030 Z:-140",
    opcodes: ["MOVE_ABS -048,+030", "DRAW_CUBE 32u", "DASH_BACK_FACE"],
  },
  {
    id: "d8",
    opcode: "VEC_08",
    name: { zh: "利萨如 3:4 校准波形", en: "Lissajous 3:4 Calibration" },
    category: "scope",
    schematic: "wave",
    vertices: 160,
    edges: 160,
    drawUs: 295,
    channel: "emerald",
    coords: "X:+000 Y:+000 PHASE:45°",
    opcodes: ["LOCK_OSC 600Hz/800Hz", "PHASE_SHIFT +45DEG", "DRAW_LOOP 160"],
  },
];

function WireframeObjectSvg({ kind, rotDeg }: { kind: SchematicKind; rotDeg: number }) {
  return (
    <svg viewBox="0 0 180 110" fill="none" className="h-32 w-full" aria-hidden="true">
      {/* Subtle coordinate crosshair */}
      <line x1="90" y1="6" x2="90" y2="104" stroke="var(--vct-border-faint)" strokeWidth="0.8" />
      <line x1="12" y1="55" x2="168" y2="55" stroke="var(--vct-border-faint)" strokeWidth="0.8" />

      <g transform={`rotate(${rotDeg} 90 55)`}>
        {kind === "octa" ? (
          <>
            <polygon
              points="90,12 138,55 90,98 42,55"
              stroke="var(--vct-beam)"
              strokeWidth="1.25"
            />
            <polyline points="90,12 90,98" stroke="var(--vct-emerald)" strokeWidth="0.95" />
            <polyline points="42,55 90,42 138,55" stroke="var(--vct-beam)" strokeWidth="0.95" />
            <polyline
              points="42,55 90,68 138,55"
              stroke="var(--vct-emerald)"
              strokeWidth="0.85"
              strokeDasharray="3 3"
            />
            <circle cx="90" cy="12" r="2.2" stroke="var(--vct-amber)" strokeWidth="1" />
          </>
        ) : null}

        {kind === "ridge" ? (
          <>
            <polyline
              points="14,82 38,44 62,64 90,24 118,58 144,36 166,76"
              stroke="var(--vct-emerald)"
              strokeWidth="1.25"
            />
            <polyline
              points="14,88 52,66 90,74 132,60 166,88"
              stroke="var(--vct-beam)"
              strokeWidth="0.9"
              strokeDasharray="3 2"
            />
            <line x1="14" y1="88" x2="166" y2="88" stroke="var(--vct-beam)" strokeWidth="1" />
          </>
        ) : null}

        {kind === "grid" ? (
          <>
            <polygon
              points="50,30 130,30 164,92 16,92"
              stroke="var(--vct-beam)"
              strokeWidth="1.2"
            />
            <line x1="70" y1="30" x2="52" y2="92" stroke="var(--vct-emerald)" strokeWidth="0.9" />
            <line x1="90" y1="30" x2="90" y2="92" stroke="var(--vct-emerald)" strokeWidth="0.9" />
            <line x1="110" y1="30" x2="128" y2="92" stroke="var(--vct-emerald)" strokeWidth="0.9" />
            <line x1="39" y1="50" x2="141" y2="50" stroke="var(--vct-beam)" strokeWidth="0.85" />
            <line x1="28" y1="70" x2="152" y2="70" stroke="var(--vct-beam)" strokeWidth="0.85" />
          </>
        ) : null}

        {kind === "torus" ? (
          <>
            <ellipse cx="90" cy="55" rx="58" ry="26" stroke="var(--vct-amber)" strokeWidth="1.25" />
            <ellipse
              cx="90"
              cy="55"
              rx="30"
              ry="12"
              stroke="var(--vct-emerald)"
              strokeWidth="1.1"
            />
            <ellipse
              cx="90"
              cy="55"
              rx="44"
              ry="19"
              stroke="var(--vct-beam)"
              strokeWidth="0.85"
              strokeDasharray="3 3"
            />
            <ellipse cx="90" cy="55" rx="18" ry="26" stroke="var(--vct-beam)" strokeWidth="0.9" />
          </>
        ) : null}

        {kind === "reticle" ? (
          <>
            <circle cx="90" cy="55" r="34" stroke="var(--vct-emerald)" strokeWidth="1.2" />
            <circle
              cx="90"
              cy="55"
              r="14"
              stroke="var(--vct-beam)"
              strokeWidth="1"
              strokeDasharray="3 3"
            />
            <line x1="38" y1="55" x2="72" y2="55" stroke="var(--vct-beam)" strokeWidth="1.2" />
            <line x1="108" y1="55" x2="142" y2="55" stroke="var(--vct-beam)" strokeWidth="1.2" />
            <line x1="90" y1="12" x2="90" y2="38" stroke="var(--vct-beam)" strokeWidth="1.2" />
            <line x1="90" y1="72" x2="90" y2="98" stroke="var(--vct-beam)" strokeWidth="1.2" />
          </>
        ) : null}

        {kind === "canyon" ? (
          <>
            <polyline
              points="14,22 64,46 90,62 116,46 166,22"
              stroke="var(--vct-beam)"
              strokeWidth="1.2"
            />
            <polyline
              points="14,88 64,68 90,62 116,68 166,88"
              stroke="var(--vct-emerald)"
              strokeWidth="1"
            />
            <line x1="36" y1="33" x2="36" y2="79" stroke="var(--vct-beam)" strokeWidth="0.9" />
            <line x1="144" y1="33" x2="144" y2="79" stroke="var(--vct-beam)" strokeWidth="0.9" />
            <polygon
              points="74,40 106,40 102,74 78,74"
              stroke="var(--vct-amber)"
              strokeWidth="1.15"
            />
          </>
        ) : null}

        {kind === "cube" ? (
          <>
            <rect x="52" y="34" width="54" height="54" stroke="var(--vct-beam)" strokeWidth="1.2" />
            <rect
              x="74"
              y="18"
              width="54"
              height="54"
              stroke="var(--vct-emerald)"
              strokeWidth="1"
              strokeDasharray="3 2"
            />
            <line x1="52" y1="34" x2="74" y2="18" stroke="var(--vct-beam)" strokeWidth="1" />
            <line x1="106" y1="34" x2="128" y2="18" stroke="var(--vct-beam)" strokeWidth="1" />
            <line x1="52" y1="88" x2="74" y2="72" stroke="var(--vct-emerald)" strokeWidth="0.9" />
            <line x1="106" y1="88" x2="128" y2="72" stroke="var(--vct-beam)" strokeWidth="1" />
          </>
        ) : null}

        {kind === "wave" ? (
          <>
            <path
              d="M36,55 C44,16 74,16 90,55 C106,94 136,94 144,55 C136,16 106,16 90,55 C74,94 44,94 36,55 Z"
              stroke="var(--vct-emerald)"
              strokeWidth="1.25"
            />
            <path
              d="M46,55 C56,24 124,24 134,55 C124,86 56,86 46,55 Z"
              stroke="var(--vct-beam)"
              strokeWidth="0.9"
              strokeDasharray="3 3"
            />
          </>
        ) : null}
      </g>
    </svg>
  );
}

export default function CyberWireframeVectorWorkspace({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [cat, setCat] = React.useState<GeomCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("d1");
  const [enabledMap, setEnabledMap] = React.useState<Record<string, boolean>>(() =>
    Object.fromEntries(INITIAL_DISPLAY_LIST.map((item) => [item.id, true]))
  );
  const [rotDeg, setRotDeg] = React.useState(0);

  const filtered = INITIAL_DISPLAY_LIST.filter((item) => {
    const matchesCat = cat === "all" || item.category === cat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.opcode.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q) ||
      item.coords.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const activeObj =
    filtered.find((row) => row.id === selectedId) ?? filtered[0] ?? INITIAL_DISPLAY_LIST[0];

  const activeDrawCalls = INITIAL_DISPLAY_LIST.filter((i) => enabledMap[i.id]);
  const totalVertices = activeDrawCalls.reduce((sum, i) => sum + i.vertices, 0);
  const totalEdges = activeDrawCalls.reduce((sum, i) => sum + i.edges, 0);
  const totalDrawUs = activeDrawCalls.reduce((sum, i) => sum + i.drawUs, 0);
  const frameBudgetUs = 2400;
  const budgetPct = Math.min(100, Math.round((totalDrawUs / frameBudgetUs) * 100));

  function toggleRowEnabled(id: string) {
    setEnabledMap((prev) => ({ ...prev, [id]: !prev[id] }));
  }

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        <VctWireframeBox active className="p-5 sm:p-6">
          {/* Header & Beam Channel Switcher */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="vct-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--vct-beam-text)]">
                VECTRA-82 · CALLIGRAPHIC DRAW-LIST WORKBENCH
              </div>
              <h1 className="vct-display mt-1 text-2xl font-bold text-[var(--vct-ink)]">
                {isZh
                  ? "矢量网格与显示列表工作台"
                  : "Vector Mesh & Calligraphic Draw-List Workbench"}
              </h1>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          {/* Live 60Hz Deflection Budget Telemetry Bar */}
          <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div className="vct-chamber p-3">
              <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                {isZh ? "启用绘制调用" : "ACTIVE DRAW CALLS"}
              </div>
              <div className="vct-mono mt-1 text-lg font-bold text-[var(--vct-beam-text)]">
                {activeDrawCalls.length} / {INITIAL_DISPLAY_LIST.length}
              </div>
            </div>
            <div className="vct-chamber p-3">
              <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                {isZh ? "总顶点 / 矢量边" : "TOTAL VERTICES / EDGES"}
              </div>
              <div className="vct-mono mt-1 text-lg font-bold text-[var(--vct-ink)]">
                {totalVertices} / {totalEdges}
              </div>
            </div>
            <div className="vct-chamber p-3">
              <div className="vct-mono text-[10px] text-[var(--vct-ink-muted)]">
                {isZh ? "单帧偏转耗时" : "FRAME DEFLECTION"}
              </div>
              <div className="vct-mono mt-1 text-lg font-bold text-[var(--vct-emerald-text)]">
                {totalDrawUs} µs
              </div>
            </div>
            <div className="vct-chamber p-3">
              <div className="vct-mono flex items-center justify-between text-[10px] text-[var(--vct-ink-muted)]">
                <span>{isZh ? "扫描预算占比" : "STROKE BUDGET"}</span>
                <span className="text-[var(--vct-amber-text)]">{budgetPct}%</span>
              </div>
              <div className="mt-2 h-2.5 w-full border border-[var(--vct-border-strong)] p-[2px]">
                <div
                  style={{ width: `${budgetPct}%` }}
                  className="h-full border border-[var(--vct-beam)] bg-[var(--vct-beam-soft)]"
                />
              </div>
            </div>
          </div>

          {/* Search & Category Filter Bar */}
          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 flex-1 basis-64">
              <VctInput
                label={isZh ? "检索矢量对象编号、名称或坐标" : "SEARCH VECTOR PRIMITIVE OR OPCODE"}
                placeholder={
                  isZh ? "输入 VEC_04、峡谷 或 Torus..." : "Type VEC_04, Canyon, Torus..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <VctTabs
              value={cat}
              onChange={setCat}
              ariaLabel={isZh ? "按几何类别筛选" : "Filter vector geometry class"}
              items={[
                { id: "all", label: isZh ? "全部" : "ALL" },
                { id: "poly", label: isZh ? "多面体" : "POLY" },
                { id: "terrain", label: isZh ? "地形网" : "TERRAIN" },
                { id: "hud", label: isZh ? "准星" : "RETICLE" },
                { id: "scope", label: isZh ? "示波" : "SCOPE" },
              ]}
            />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Left Vector Draw-List Matrix Table */}
            <div className="min-w-0 lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="vct-chamber flex flex-col items-center justify-center gap-3 px-4 py-12 text-center">
                  <VctIcon icon={Search} size="lg" className="text-[var(--vct-ink-muted)]" />
                  <div className="vct-mono text-xs font-semibold text-[var(--vct-ink)]">
                    {isZh ? "显示列表缓冲未匹配到对象" : "NO VECTOR PRIMITIVES MATCH FILTER"}
                  </div>
                  <p className="max-w-sm text-xs text-[var(--vct-ink-muted)]">
                    {isZh
                      ? "清空过滤词与分类页签即可恢复全部 8 组矢量调用。"
                      : "Reset query and category tabs to restore all 8 display-list primitives."}
                  </p>
                  <VctButton
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setQuery("");
                      setCat("all");
                    }}
                  >
                    <VctIcon icon={RotateCcw} size="xs" />
                    {isZh ? "重置缓冲检索" : "RESET BUFFER FILTER"}
                  </VctButton>
                </div>
              ) : (
                <div className="vct-chamber overflow-x-auto">
                  <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="vct-mono border-b border-[var(--vct-border-strong)] text-[11px] text-[var(--vct-ink-muted)]">
                        <th className="px-3 py-2.5">{isZh ? "光束" : "BEAM"}</th>
                        <th className="px-3 py-2.5">{isZh ? "编号" : "OBJ"}</th>
                        <th className="px-3 py-2.5">{isZh ? "线框对象" : "PRIMITIVE"}</th>
                        <th className="px-3 py-2.5">{isZh ? "顶点/边" : "V / E"}</th>
                        <th className="px-3 py-2.5">{isZh ? "偏转耗时" : "TIME"}</th>
                        <th className="px-3 py-2.5">{isZh ? "通道" : "CH"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--vct-border)]">
                      {filtered.map((row) => {
                        const isSelected = row.id === activeObj.id;
                        const enabled = enabledMap[row.id];
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            className={`vct-transition cursor-pointer ${
                              isSelected
                                ? "bg-[var(--vct-bg-active)] text-[var(--vct-ink)]"
                                : "text-[var(--vct-ink-sub)] hover:bg-[var(--vct-bg-surface)]"
                            } ${enabled ? "" : "opacity-50"}`}
                          >
                            <td className="px-3 py-2.5">
                              <button
                                type="button"
                                aria-label={enabled ? "Mute draw call" : "Enable draw call"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleRowEnabled(row.id);
                                }}
                                className="inline-flex h-6 w-6 cursor-pointer items-center justify-center border border-[var(--vct-border-strong)] text-[var(--vct-beam-text)] hover:border-[var(--vct-beam)]"
                              >
                                <VctIcon icon={enabled ? Eye : EyeOff} size="xs" />
                              </button>
                            </td>
                            <td className="vct-mono px-3 py-2.5 font-semibold text-[var(--vct-beam-text)]">
                              {row.opcode}
                            </td>
                            <td className="px-3 py-2.5 font-medium text-[var(--vct-ink)]">
                              {isZh ? row.name.zh : row.name.en}
                            </td>
                            <td className="vct-mono px-3 py-2.5">
                              {row.vertices} / {row.edges}
                            </td>
                            <td className="vct-mono px-3 py-2.5">{row.drawUs} µs</td>
                            <td className="px-3 py-2.5">
                              <VctBadge tone={row.channel}>{row.channel.toUpperCase()}</VctBadge>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}
            </div>

            {/* Right Interactive Wireframe Viewport Inspector */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="vct-chamber flex h-full flex-col justify-between gap-4 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="vct-mono text-[11px] font-semibold text-[var(--vct-beam-text)]">
                    {activeObj.opcode} · VIEWPORT INSPECTOR
                  </span>
                  <VctIcon icon={Box} size="sm" className="text-[var(--vct-emerald-text)]" />
                </div>

                {/* Live Object-Specific Pure-Outline SVG Schematic */}
                <div className="border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-2">
                  <WireframeObjectSvg kind={activeObj.schematic} rotDeg={rotDeg} />
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <VctButton
                    size="sm"
                    variant="outline"
                    onClick={() => setRotDeg((r) => (r + 15) % 360)}
                  >
                    <VctIcon icon={RotateCw} size="xs" />
                    {isZh ? `旋转 +15° (${rotDeg}°)` : `ROTATE +15° (${rotDeg}°)`}
                  </VctButton>
                  <VctButton
                    size="sm"
                    variant="muted"
                    onClick={() => toggleRowEnabled(activeObj.id)}
                  >
                    {enabledMap[activeObj.id]
                      ? isZh
                        ? "屏蔽该对象"
                        : "MUTE CALL"
                      : isZh
                        ? "恢复绘制"
                        : "ENABLE CALL"}
                  </VctButton>
                </div>

                <div className="space-y-2">
                  <div className="vct-display text-sm font-bold text-[var(--vct-ink)]">
                    {isZh ? activeObj.name.zh : activeObj.name.en}
                  </div>
                  <div className="vct-mono text-xs text-[var(--vct-emerald-text)]">
                    {activeObj.coords}
                  </div>
                  <div className="vct-mono flex items-center justify-between border-y border-[var(--vct-border)] py-2 text-[11px] text-[var(--vct-ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <VctIcon icon={Crosshair} size="xs" />
                      {activeObj.vertices}V / {activeObj.edges}E
                    </span>
                    <span className="text-[var(--vct-beam-text)]">
                      {activeObj.drawUs} µs ({Math.round((activeObj.drawUs / frameBudgetUs) * 100)}
                      %)
                    </span>
                  </div>

                  {/* Calligraphic Opcodes for Selected Primitive */}
                  <div className="space-y-1">
                    <div className="vct-mono flex items-center gap-1 text-[10px] text-[var(--vct-ink-muted)]">
                      <VctIcon icon={Terminal} size="xs" />
                      <span>DRAW_LIST OPCODES</span>
                    </div>
                    <pre className="vct-mono overflow-x-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-2.5 text-[11px] leading-relaxed text-[var(--vct-ink-sub)]">
                      <code>{activeObj.opcodes.join("\n")}</code>
                    </pre>
                  </div>
                </div>
              </div>
            </aside>
          </div>
        </VctWireframeBox>
      </div>
    </div>
  );
}
