import { Box, Crosshair, RotateCcw, Search } from "lucide-react";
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

type GeomCategory = "all" | "poly" | "terrain" | "hud";

interface DisplayListItem {
  id: string;
  opcode: string;
  name: { zh: string; en: string };
  category: "poly" | "terrain" | "hud";
  vertices: number;
  edges: number;
  drawUs: string;
  channel: "cyan" | "emerald" | "amber";
  coords: string;
}

const DISPLAY_LIST: DisplayListItem[] = [
  {
    id: "d1",
    opcode: "OBJ_01",
    name: { zh: "正八面体导航信标", en: "Octahedral Beacon Mesh" },
    category: "poly",
    vertices: 6,
    edges: 12,
    drawUs: "48 µs",
    channel: "cyan",
    coords: "X:+000 Y:+042 Z:-120",
  },
  {
    id: "d2",
    opcode: "OBJ_02",
    name: { zh: "地平线山脊线框带", en: "Horizon Ridge Polyline" },
    category: "terrain",
    vertices: 24,
    edges: 23,
    drawUs: "112 µs",
    channel: "emerald",
    coords: "X:-210 Y:+000 Z:-480",
  },
  {
    id: "d3",
    opcode: "OBJ_03",
    name: { zh: "透视正交网格地坪", en: "Perspective Grid Plane" },
    category: "terrain",
    vertices: 64,
    edges: 96,
    drawUs: "240 µs",
    channel: "cyan",
    coords: "X:+000 Y:-064 Z:-300",
  },
  {
    id: "d4",
    opcode: "OBJ_04",
    name: { zh: "环面引力井线框", en: "Orbital Torus Wireframe" },
    category: "poly",
    vertices: 48,
    edges: 96,
    drawUs: "310 µs",
    channel: "amber",
    coords: "X:+084 Y:+018 Z:-190",
  },
  {
    id: "d5",
    opcode: "OBJ_05",
    name: { zh: "示波器十字准星标尺", en: "CRT Reticle Crosshair" },
    category: "hud",
    vertices: 12,
    edges: 8,
    drawUs: "24 µs",
    channel: "emerald",
    coords: "X:+000 Y:+000 Z:+000",
  },
];

export default function CyberWireframeVectorWorkspace({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [cat, setCat] = React.useState<GeomCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("d1");

  const filtered = DISPLAY_LIST.filter((item) => {
    const matchesCat = cat === "all" || item.category === cat;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      item.opcode.toLowerCase().includes(q) ||
      item.name.zh.toLowerCase().includes(q) ||
      item.name.en.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const activeObj = filtered.find((row) => row.id === selectedId) ?? filtered[0] ?? DISPLAY_LIST[0];

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        <VctWireframeBox active className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="vct-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--vct-beam-text)]">
                VECTRA-82 · VECTOR DISPLAY-LIST BUFFER
              </div>
              <h1 className="vct-display mt-1 text-2xl font-bold text-[var(--vct-ink)]">
                {isZh ? "矢量显示列表与顶点矩阵" : "Vector Display-List & Vertex Matrix"}
              </h1>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0 flex-1 basis-64">
              <VctInput
                label={isZh ? "检索矢量对象编号或几何名" : "SEARCH DISPLAY-LIST OBJECT OR OPCODE"}
                placeholder={isZh ? "输入 OBJ_01、环面 或 Grid..." : "Type OBJ_01, Torus, Grid..."}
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
              ]}
            />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Left Vector Matrix Table */}
            <div className="min-w-0 lg:col-span-8">
              {filtered.length === 0 ? (
                <div className="vct-chamber flex flex-col items-center justify-center gap-3 px-4 py-10 text-center">
                  <VctIcon icon={Search} size="lg" className="text-[var(--vct-ink-muted)]" />
                  <div className="vct-mono text-xs font-semibold text-[var(--vct-ink)]">
                    {isZh ? "显示列表缓冲为空" : "NO VECTOR OBJECTS MATCH FILTER"}
                  </div>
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
                  <table className="w-full min-w-[560px] border-collapse text-left text-xs">
                    <thead>
                      <tr className="vct-mono border-b border-[var(--vct-border-strong)] text-[11px] text-[var(--vct-ink-muted)]">
                        <th className="px-3.5 py-2.5">{isZh ? "编号" : "OBJ"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "线框几何体" : "WIREFRAME"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "顶点/边" : "V / E"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "偏转耗时" : "BEAM TIME"}</th>
                        <th className="px-3.5 py-2.5">{isZh ? "通道" : "CHANNEL"}</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--vct-border)]">
                      {filtered.map((row) => {
                        const isSelected = row.id === activeObj.id;
                        return (
                          <tr
                            key={row.id}
                            onClick={() => setSelectedId(row.id)}
                            className={`vct-transition cursor-pointer ${
                              isSelected
                                ? "bg-[var(--vct-bg-active)] text-[var(--vct-ink)]"
                                : "text-[var(--vct-ink-sub)] hover:bg-[var(--vct-bg-surface)]"
                            }`}
                          >
                            <td className="vct-mono px-3.5 py-3 font-semibold text-[var(--vct-beam-text)]">
                              {row.opcode}
                            </td>
                            <td className="px-3.5 py-3 font-medium text-[var(--vct-ink)]">
                              {isZh ? row.name.zh : row.name.en}
                            </td>
                            <td className="vct-mono px-3.5 py-3">
                              {row.vertices} / {row.edges}
                            </td>
                            <td className="vct-mono px-3.5 py-3">{row.drawUs}</td>
                            <td className="px-3.5 py-3">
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

            {/* Right Pure-Outline Vertex Inspector */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="vct-chamber flex h-full flex-col justify-between gap-4 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="vct-mono text-[11px] font-semibold text-[var(--vct-beam-text)]">
                    {activeObj.opcode} · VERTEX INSPECTOR
                  </span>
                  <VctIcon icon={Box} size="sm" className="text-[var(--vct-emerald-text)]" />
                </div>

                {/* Inline Pure-Outline SVG Schematic Preview */}
                <div className="flex items-center justify-center border border-[var(--vct-border)] py-4">
                  <svg viewBox="0 0 140 90" fill="none" className="h-24 w-36" aria-hidden="true">
                    <polygon
                      points="70,10 116,45 70,80 24,45"
                      stroke="var(--vct-beam)"
                      strokeWidth="1.2"
                    />
                    <polyline points="70,10 70,80" stroke="var(--vct-emerald)" strokeWidth="0.95" />
                    <polyline
                      points="24,45 70,34 116,45"
                      stroke="var(--vct-beam)"
                      strokeWidth="0.9"
                    />
                    <polyline
                      points="24,45 70,56 116,45"
                      stroke="var(--vct-emerald)"
                      strokeWidth="0.85"
                      strokeDasharray="3 3"
                    />
                    <circle cx="70" cy="10" r="2" stroke="var(--vct-emerald)" strokeWidth="1" />
                    <circle cx="116" cy="45" r="2" stroke="var(--vct-beam)" strokeWidth="1" />
                    <circle cx="24" cy="45" r="2" stroke="var(--vct-beam)" strokeWidth="1" />
                  </svg>
                </div>

                <div className="space-y-2">
                  <div className="vct-display text-sm font-bold text-[var(--vct-ink)]">
                    {isZh ? activeObj.name.zh : activeObj.name.en}
                  </div>
                  <div className="vct-mono text-xs text-[var(--vct-emerald-text)]">
                    {activeObj.coords}
                  </div>
                  <div className="vct-mono flex items-center justify-between border-t border-[var(--vct-border)] pt-2 text-[11px] text-[var(--vct-ink-muted)]">
                    <span className="inline-flex items-center gap-1">
                      <VctIcon icon={Crosshair} size="xs" />
                      {activeObj.edges} {isZh ? "条矢量边" : "EDGES"}
                    </span>
                    <span className="text-[var(--vct-beam-text)]">{activeObj.drawUs}</span>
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
