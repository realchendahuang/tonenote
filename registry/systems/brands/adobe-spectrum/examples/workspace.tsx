import {
  Check,
  Download,
  Eye,
  EyeOff,
  Frame,
  Grid,
  Hand,
  Layers,
  Lock,
  Move,
  PenTool,
  Pipette,
  Redo2,
  RotateCcw,
  SlidersHorizontal,
  Square,
  Type,
  Undo2,
  Unlock,
} from "lucide-react";
import * as React from "react";
import {
  ChromaForgeMark,
  SpectrumActionButton,
  SpectrumBadge,
  SpectrumButton,
  SpectrumIcon,
  SpectrumPanel,
  SpectrumSlider,
} from "../primitives";

type ToolId = "select" | "pen" | "shape" | "frame" | "type" | "eyedropper" | "hand";
type BlendMode = "normal" | "multiply" | "screen" | "overlay";
type ColorSpace = "Display P3" | "sRGB" | "CMYK";

interface CanvasStyleState {
  opacity: number;
  radius: number;
  rotation: number;
  offsetX: number;
  offsetY: number;
  fill: string;
  blend: BlendMode;
  colorSpace: ColorSpace;
}

const DEFAULT_CANVAS: CanvasStyleState = {
  opacity: 92,
  radius: 18,
  rotation: 12,
  offsetX: 0,
  offsetY: 0,
  fill: "#3b63fb",
  blend: "normal",
  colorSpace: "Display P3",
};

const SWATCHES = [
  { hex: "#3b63fb", name: "Cobalt" },
  { hex: "#c9257e", name: "Magenta" },
  { hex: "#077d4d", name: "Emerald" },
  { hex: "#d97706", name: "Amber" },
  { hex: "#7c3aed", name: "Violet" },
  { hex: "#1f2937", name: "Obsidian" },
];

interface LayerItem {
  id: string;
  name: { zh: string; en: string };
  kind: string;
  visible: boolean;
  locked: boolean;
}

const INITIAL_LAYERS: LayerItem[] = [
  {
    id: "prism",
    name: { zh: "主棱镜图形", en: "Prism Core" },
    kind: "Vector",
    visible: true,
    locked: false,
  },
  {
    id: "aura",
    name: { zh: "伴生光环", en: "Aura Ring" },
    kind: "Shape",
    visible: true,
    locked: false,
  },
  {
    id: "type",
    name: { zh: "标题排版层", en: "Title Lockup" },
    kind: "Text",
    visible: true,
    locked: false,
  },
  {
    id: "grid",
    name: { zh: "辅助参考网格", en: "Reference Grid" },
    kind: "Guide",
    visible: true,
    locked: true,
  },
];

export default function SpectrumWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tool, setTool] = React.useState<ToolId>("select");
  const [zoom, setZoom] = React.useState<50 | 100 | 200>(100);
  const [showLayers, setShowLayers] = React.useState(true);
  const [layers, setLayers] = React.useState<LayerItem[]>(INITIAL_LAYERS);
  const [selectedLayerId, setSelectedLayerId] = React.useState("prism");

  const [history, setHistory] = React.useState<CanvasStyleState[]>([DEFAULT_CANVAS]);
  const [histIdx, setHistIdx] = React.useState(0);
  const [exporting, setExporting] = React.useState(false);
  const [exportToast, setExportToast] = React.useState<string | null>(null);

  const canvas = history[histIdx];
  const selectedLayer = layers.find((l) => l.id === selectedLayerId) ?? layers[0];

  const commitStyle = (patch: Partial<CanvasStyleState>) => {
    if (selectedLayer.locked) return;
    const next: CanvasStyleState = { ...canvas, ...patch };
    const trimmed = history.slice(0, histIdx + 1);
    setHistory([...trimmed, next]);
    setHistIdx(trimmed.length);
  };

  const canUndo = histIdx > 0;
  const canRedo = histIdx < history.length - 1;

  const toggleLayerVis = (id: string) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, visible: !l.visible } : l)));
  };

  const toggleLayerLock = (id: string) => {
    setLayers((prev) => prev.map((l) => (l.id === id ? { ...l, locked: !l.locked } : l)));
  };

  const handleExport = () => {
    setExporting(true);
    window.setTimeout(() => {
      setExporting(false);
      const msg = isZh
        ? `已导出 Prism_Launch_KeyArt.svg (${canvas.colorSpace} · ${zoom}%)`
        : `Exported Prism_Launch_KeyArt.svg (${canvas.colorSpace} · ${zoom}%)`;
      setExportToast(msg);
      window.setTimeout(() => setExportToast((p) => (p === msg ? null : p)), 2400);
    }, 550);
  };

  const toolItems: Array<{
    id: ToolId;
    key: string;
    label: { zh: string; en: string };
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }> = [
    { id: "select", key: "V", label: { zh: "选择工具", en: "Select" }, icon: Move },
    { id: "pen", key: "P", label: { zh: "钢笔路径", en: "Pen" }, icon: PenTool },
    { id: "shape", key: "R", label: { zh: "几何图形", en: "Shape" }, icon: Square },
    { id: "frame", key: "F", label: { zh: "画板框选", en: "Frame" }, icon: Frame },
    { id: "type", key: "T", label: { zh: "排版文字", en: "Type" }, icon: Type },
    { id: "eyedropper", key: "I", label: { zh: "吸管取色", en: "Eyedropper" }, icon: Pipette },
    { id: "hand", key: "H", label: { zh: "抓手平移", en: "Hand" }, icon: Hand },
  ];

  const activeToolObj = toolItems.find((t) => t.id === tool) ?? toolItems[0];
  const prismVisible = layers.find((l) => l.id === "prism")?.visible ?? true;
  const auraVisible = layers.find((l) => l.id === "aura")?.visible ?? true;
  const typeVisible = layers.find((l) => l.id === "type")?.visible ?? true;
  const gridVisible = layers.find((l) => l.id === "grid")?.visible ?? true;

  const scaleFactor = zoom === 50 ? 0.72 : zoom === 200 ? 1.24 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--spc-bg)",
        color: "var(--spc-ink)",
        fontFamily: "var(--spc-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      {/* Top Document Toolbar */}
      <header
        style={{
          backgroundColor: "var(--spc-layer-1)",
          borderBottom: "1px solid var(--spc-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6"
      >
        <div className="flex flex-wrap items-center gap-2">
          <ChromaForgeMark className="h-6 w-6" />
          <div>
            <div className="text-xs font-bold">Prism_Launch_KeyArt.cfx</div>
            <div
              style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
              className="text-[10px]"
            >
              1920×1080 · {canvas.colorSpace}
            </div>
          </div>

          <div className="flex items-center gap-1 pl-2">
            <SpectrumActionButton
              disabled={!canUndo}
              onClick={() => canUndo && setHistIdx((i) => i - 1)}
              aria-label={isZh ? "撤销" : "Undo"}
              className="h-7 w-7 px-0"
            >
              <SpectrumIcon icon={Undo2} size="xs" />
            </SpectrumActionButton>
            <SpectrumActionButton
              disabled={!canRedo}
              onClick={() => canRedo && setHistIdx((i) => i + 1)}
              aria-label={isZh ? "重做" : "Redo"}
              className="h-7 w-7 px-0"
            >
              <SpectrumIcon icon={Redo2} size="xs" />
            </SpectrumActionButton>
            <SpectrumActionButton
              selected={showLayers}
              onClick={() => setShowLayers((v) => !v)}
              className="h-7 px-2 text-[11px]"
            >
              <SpectrumIcon icon={Layers} size="xs" />
              <span>{isZh ? "图层" : "Layers"}</span>
            </SpectrumActionButton>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {/* Zoom Controls */}
          <div className="flex items-center gap-1">
            {([50, 100, 200] as const).map((z) => (
              <SpectrumActionButton
                key={z}
                selected={zoom === z}
                onClick={() => setZoom(z)}
                className="spc-tabular h-7 px-2 font-mono text-[10.5px]"
              >
                {z}%
              </SpectrumActionButton>
            ))}
          </div>

          <SpectrumButton variant="accent" size="sm" loading={exporting} onClick={handleExport}>
            <SpectrumIcon icon={Download} size="xs" />
            <span>
              {exporting ? (isZh ? "导出中…" : "Exporting…") : isZh ? "导出画板" : "Export"}
            </span>
          </SpectrumButton>
        </div>
      </header>

      <div className="mx-auto max-w-6xl space-y-3 px-4 pt-3.5 sm:px-6 lg:px-8">
        {exportToast ? (
          <div
            role="status"
            style={{
              backgroundColor: "var(--spc-positive-soft)",
              border: "1px solid var(--spc-positive)",
              color: "var(--spc-positive-ink)",
              borderRadius: "var(--spc-radius-md)",
            }}
            className="spc-popover-in flex items-center gap-2 px-3 py-2 text-xs font-semibold"
          >
            <SpectrumIcon icon={Check} size="xs" />
            <span>{exportToast}</span>
          </div>
        ) : null}

        {/* 3-Pane Creative Studio Shell */}
        <div className="grid items-start gap-3.5 lg:grid-cols-12">
          {/* Left Creative Tool Rail + Collapsible Layers Drawer */}
          <div className="flex min-w-0 flex-col gap-3 sm:flex-row lg:col-span-3 lg:flex-row">
            {/* Vertical Tool Rail */}
            <SpectrumPanel
              level={2}
              className="flex flex-row flex-wrap items-center justify-center gap-1.5 p-2 lg:flex-col lg:justify-start"
            >
              {toolItems.map((t) => (
                <SpectrumActionButton
                  key={t.id}
                  selected={tool === t.id}
                  onClick={() => setTool(t.id)}
                  title={`${t.label[locale]} (${t.key})`}
                  aria-label={`${t.label[locale]} (${t.key})`}
                  className="h-8 w-8 px-0"
                >
                  <SpectrumIcon icon={t.icon} size="sm" />
                </SpectrumActionButton>
              ))}
            </SpectrumPanel>

            {/* Collapsible Layers Panel */}
            {showLayers ? (
              <SpectrumPanel level={1} className="min-w-0 flex-1 space-y-2.5 p-3">
                <div className="flex items-center justify-between border-b border-[var(--spc-border)] pb-2">
                  <span className="text-xs font-bold">{isZh ? "画板图层" : "Layers"}</span>
                  <span
                    style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                    className="text-[10px]"
                  >
                    {layers.filter((l) => l.visible).length}/{layers.length}
                  </span>
                </div>
                <div className="space-y-1.5">
                  {layers.map((layer) => {
                    const isSel = layer.id === selectedLayer.id;
                    return (
                      <div
                        key={layer.id}
                        style={{
                          backgroundColor: isSel ? "var(--spc-accent-soft)" : "var(--spc-layer-2)",
                          border: isSel
                            ? "1px solid var(--spc-border-focus)"
                            : "1px solid var(--spc-border)",
                          borderRadius: "var(--spc-radius-sm)",
                        }}
                        className="flex items-center justify-between gap-1.5 px-2 py-1.5"
                      >
                        <button
                          type="button"
                          onClick={() => setSelectedLayerId(layer.id)}
                          className="min-w-0 flex-1 cursor-pointer text-left"
                        >
                          <div className="truncate text-[11px] font-bold">{layer.name[locale]}</div>
                          <div
                            style={{
                              fontFamily: "var(--spc-font-mono)",
                              color: "var(--spc-ink-muted)",
                            }}
                            className="text-[9.5px]"
                          >
                            {layer.kind}
                          </div>
                        </button>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <button
                            type="button"
                            onClick={() => toggleLayerVis(layer.id)}
                            aria-label={layer.visible ? "Hide layer" : "Show layer"}
                            style={{ color: "var(--spc-ink-secondary)" }}
                            className="spc-focus-ring cursor-pointer rounded-[4px] p-1 hover:opacity-75"
                          >
                            <SpectrumIcon icon={layer.visible ? Eye : EyeOff} size="xs" />
                          </button>
                          <button
                            type="button"
                            onClick={() => toggleLayerLock(layer.id)}
                            aria-label={layer.locked ? "Unlock layer" : "Lock layer"}
                            style={{
                              color: layer.locked
                                ? "var(--spc-accent-ink)"
                                : "var(--spc-ink-muted)",
                            }}
                            className="spc-focus-ring cursor-pointer rounded-[4px] p-1 hover:opacity-75"
                          >
                            <SpectrumIcon icon={layer.locked ? Lock : Unlock} size="xs" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </SpectrumPanel>
            ) : null}
          </div>

          {/* Center Artboard Stage */}
          <SpectrumPanel level={1} className="min-w-0 space-y-3 p-3.5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-1.5">
                <SpectrumBadge tone="accent" dot>
                  {activeToolObj.label[locale]} ({activeToolObj.key})
                </SpectrumBadge>
                {selectedLayer.locked ? (
                  <SpectrumBadge tone="notice">{isZh ? "已锁定" : "Locked"}</SpectrumBadge>
                ) : null}
              </div>
              <span
                style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                className="spc-tabular text-[11px]"
              >
                {canvas.colorSpace} · {zoom}%
              </span>
            </div>

            {/* Live Reactive Pasteboard & Vector Composition */}
            <div
              style={{
                backgroundColor: "var(--spc-bg-artboard)",
                border: "1px solid var(--spc-border)",
                borderRadius: "var(--spc-radius-md)",
              }}
              className="relative flex h-80 items-center justify-center overflow-hidden sm:h-96"
            >
              {/* Soft-proof indicator strip */}
              <div
                style={{
                  backgroundColor: "var(--spc-layer-1)",
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-md)",
                  transform: `scale(${scaleFactor})`,
                  transition: "transform 200ms cubic-bezier(0.2, 0, 0, 1)",
                  filter:
                    canvas.colorSpace === "CMYK"
                      ? "saturate(0.76) contrast(0.95)"
                      : canvas.colorSpace === "sRGB"
                        ? "saturate(0.92)"
                        : "none",
                }}
                className="relative flex h-60 w-72 flex-col items-center justify-center overflow-hidden shadow-sm"
              >
                {/* Reference Grid Layer */}
                {gridVisible ? (
                  <div
                    aria-hidden="true"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, var(--spc-border) 1px, transparent 1px), linear-gradient(to bottom, var(--spc-border) 1px, transparent 1px)",
                      backgroundSize: "24px 24px",
                      opacity: 0.45,
                    }}
                    className="pointer-events-none absolute inset-0"
                  />
                ) : null}

                {/* Aura Ring Layer */}
                {auraVisible ? (
                  <div
                    aria-hidden="true"
                    style={{
                      borderColor: "var(--spc-magenta)",
                      opacity: 0.72,
                    }}
                    className="pointer-events-none absolute h-36 w-36 rounded-full border-4 border-dashed"
                  />
                ) : null}

                {/* Interactive Editable Primary Prism Layer */}
                {prismVisible ? (
                  <div
                    style={{
                      backgroundColor: canvas.fill,
                      opacity: canvas.opacity / 100,
                      borderRadius: `${canvas.radius}px`,
                      mixBlendMode: canvas.blend,
                      transform: `translate(${canvas.offsetX}px, ${canvas.offsetY}px) rotate(${canvas.rotation}deg)`,
                      transition: "all 150ms cubic-bezier(0.2, 0, 0, 1)",
                    }}
                    className="relative flex h-28 w-28 items-center justify-center shadow-md"
                  >
                    <div className="h-12 w-12 rounded-full bg-white/25 backdrop-blur-[1px]" />
                  </div>
                ) : null}

                {/* Typography Lockup Layer */}
                {typeVisible ? (
                  <div className="pointer-events-none absolute right-3 bottom-2.5 left-3 flex items-center justify-between text-[10px]">
                    <span className="font-bold tracking-[0.06em] uppercase">CHROMAFORGE · 01</span>
                    <span
                      style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                    >
                      {canvas.blend.toUpperCase()}
                    </span>
                  </div>
                ) : null}
              </div>

              {/* Bottom Canvas Coordinate Readout */}
              <div
                style={{
                  backgroundColor: "var(--spc-layer-1)",
                  border: "1px solid var(--spc-border)",
                  borderRadius: "var(--spc-radius-pill)",
                  fontFamily: "var(--spc-font-mono)",
                  color: "var(--spc-ink-secondary)",
                }}
                className="spc-tabular absolute bottom-2.5 left-2.5 flex items-center gap-2 px-2.5 py-0.5 text-[10px] font-semibold"
              >
                <SpectrumIcon icon={Grid} size="xs" />
                <span>
                  X {canvas.offsetX >= 0 ? `+${canvas.offsetX}` : canvas.offsetX} · Y{" "}
                  {canvas.offsetY >= 0 ? `+${canvas.offsetY}` : canvas.offsetY} · {canvas.rotation}°
                </span>
              </div>
            </div>
          </SpectrumPanel>

          {/* Right Properties Inspector */}
          <SpectrumPanel level={1} className="min-w-0 space-y-4 p-4 lg:col-span-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--spc-border)] pb-2.5">
              <div className="flex items-center gap-1.5">
                <SpectrumIcon icon={SlidersHorizontal} size="sm" />
                <h2 className="text-xs font-bold">
                  {isZh ? "属性检视器" : "Properties Inspector"}
                </h2>
              </div>
              <SpectrumButton variant="quiet" size="sm" onClick={() => commitStyle(DEFAULT_CANVAS)}>
                <SpectrumIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </SpectrumButton>
            </div>

            {/* Live Sliders */}
            <div className="space-y-3">
              <SpectrumSlider
                id="spc-live-opacity"
                label={isZh ? "不透明度" : "Opacity"}
                value={canvas.opacity}
                min={10}
                max={100}
                unit="%"
                onChange={(v) => commitStyle({ opacity: v })}
              />
              <SpectrumSlider
                id="spc-live-radius"
                label={isZh ? "圆角半径" : "Corner Radius"}
                value={canvas.radius}
                min={0}
                max={56}
                unit="px"
                onChange={(v) => commitStyle({ radius: v })}
              />
              <SpectrumSlider
                id="spc-live-rot"
                label={isZh ? "旋转角度" : "Rotation"}
                value={canvas.rotation}
                min={-45}
                max={45}
                unit="°"
                onChange={(v) => commitStyle({ rotation: v })}
              />
              <div className="grid grid-cols-2 gap-2.5">
                <SpectrumSlider
                  id="spc-live-x"
                  label="X"
                  value={canvas.offsetX}
                  min={-48}
                  max={48}
                  unit="px"
                  onChange={(v) => commitStyle({ offsetX: v })}
                />
                <SpectrumSlider
                  id="spc-live-y"
                  label="Y"
                  value={canvas.offsetY}
                  min={-48}
                  max={48}
                  unit="px"
                  onChange={(v) => commitStyle({ offsetY: v })}
                />
              </div>
            </div>

            {/* Fill Swatch Picker */}
            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <div className="flex items-center justify-between text-xs">
                <span style={{ color: "var(--spc-ink-secondary)" }} className="font-semibold">
                  {isZh ? "填充色板" : "Fill Swatch"}
                </span>
                <span
                  style={{ fontFamily: "var(--spc-font-mono)", color: "var(--spc-ink-muted)" }}
                  className="text-[11px] uppercase"
                >
                  {canvas.fill}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                {SWATCHES.map((sw) => {
                  const active = canvas.fill === sw.hex;
                  return (
                    <button
                      key={sw.hex}
                      type="button"
                      onClick={() => commitStyle({ fill: sw.hex })}
                      aria-label={sw.name}
                      style={{
                        backgroundColor: sw.hex,
                        boxShadow: active ? "var(--spc-shadow-focus)" : "none",
                      }}
                      className="spc-btn-motion spc-focus-ring h-6 w-6 cursor-pointer rounded-[6px] border border-[var(--spc-border-strong)]"
                    />
                  );
                })}
              </div>
            </div>

            {/* Blend Mode Selector */}
            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <div style={{ color: "var(--spc-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "混合模式" : "Blend Mode"}
              </div>
              <div className="grid grid-cols-2 gap-1.5">
                {(
                  [
                    { id: "normal", label: "Normal" },
                    { id: "multiply", label: "Multiply" },
                    { id: "screen", label: "Screen" },
                    { id: "overlay", label: "Overlay" },
                  ] as const
                ).map((mode) => (
                  <SpectrumActionButton
                    key={mode.id}
                    selected={canvas.blend === mode.id}
                    disabled={selectedLayer.locked}
                    onClick={() => commitStyle({ blend: mode.id })}
                    className="h-7 text-[11px]"
                  >
                    {mode.label}
                  </SpectrumActionButton>
                ))}
              </div>
            </div>

            {/* Color Space Selector */}
            <div className="space-y-2 border-t border-[var(--spc-border)] pt-3">
              <div style={{ color: "var(--spc-ink-secondary)" }} className="text-xs font-semibold">
                {isZh ? "工作色彩空间" : "Working Color Space"}
              </div>
              <div className="grid grid-cols-3 gap-1.5">
                {(["Display P3", "sRGB", "CMYK"] as const).map((cs) => (
                  <SpectrumActionButton
                    key={cs}
                    selected={canvas.colorSpace === cs}
                    onClick={() => commitStyle({ colorSpace: cs })}
                    className="h-7 px-1.5 text-[10.5px]"
                  >
                    {cs}
                  </SpectrumActionButton>
                ))}
              </div>
            </div>
          </SpectrumPanel>
        </div>
      </div>
    </div>
  );
}
