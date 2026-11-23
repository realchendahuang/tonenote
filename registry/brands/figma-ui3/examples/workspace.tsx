import * as React from "react";
import {
  Eye,
  EyeOff,
  Lock,
  Play,
  Share2,
  Unlock,
} from "lucide-react";
import {
  FigmaBadge,
  FigmaButton,
  FigmaIcon,
  FigmaLayerGlyph,
  FigmaMultiplayerCursor,
  FigmaScrubInput,
  FigmaSegmented,
  FigmaSelectionFrame,
  FigmaToolDock,
  FigmaVectorMark,
  type FigmaLayerKind,
  type FigmaLocale,
  type FigmaToolId,
} from "../primitives";

interface CanvasNode {
  id: string;
  name: string;
  kind: FigmaLayerKind;
  x: number;
  y: number;
  w: number;
  h: number;
  radius: number;
  opacity: number;
  fill: string;
  gap: number;
  visible: boolean;
  locked: boolean;
}

const INITIAL_NODES: CanvasNode[] = [
  {
    id: "hero-card",
    name: "Checkout / Summary Frame",
    kind: "frame",
    x: 40,
    y: 32,
    w: 280,
    h: 132,
    radius: 12,
    opacity: 100,
    fill: "#2c2c2c",
    gap: 10,
    visible: true,
    locked: false,
  },
  {
    id: "primary-btn",
    name: "Button / Primary · Hover=False",
    kind: "component",
    x: 64,
    y: 196,
    w: 224,
    h: 44,
    radius: 8,
    opacity: 100,
    fill: "#0070e0",
    gap: 8,
    visible: true,
    locked: false,
  },
  {
    id: "status-chip",
    name: "Badge / Token Variant",
    kind: "instance",
    x: 92,
    y: 266,
    w: 176,
    h: 34,
    radius: 99,
    opacity: 96,
    fill: "#8a38f5",
    gap: 6,
    visible: true,
    locked: false,
  },
];

const SWATCH_PRESETS = ["#0070e0", "#8a38f5", "#0b8246", "#c93b14", "#2c2c2c", "#383838"];

const COPY = {
  zh: {
    fileTitle: "VectorCanvas UI Kit · v3",
    pageName: "Page 1 · 组件画板",
    layersTab: "图层",
    assetsTab: "组件库",
    designTab: "设计",
    protoTab: "原型",
    position: "位置与尺寸",
    appearance: "外观与圆角",
    layout: "自动布局间距",
    fill: "填充颜色",
    share: "共享",
    reset: "重置属性",
    hiddenHint: "图层已隐藏，点击左侧眼睛图标恢复",
    lockedTag: "已锁定",
    cardTitle: "订阅升级 · Team Pro",
    cardMeta: "自动同步 148 个语义变量",
    btnText: "确认并发布组件",
    badgeText: "❖ Token Sync Active",
  },
  en: {
    fileTitle: "VectorCanvas UI Kit · v3",
    pageName: "Page 1 · Components",
    layersTab: "Layers",
    assetsTab: "Assets",
    designTab: "Design",
    protoTab: "Prototype",
    position: "Position & Size",
    appearance: "Appearance",
    layout: "Auto Layout Gap",
    fill: "Fill Swatch",
    share: "Share",
    reset: "Reset node",
    hiddenHint: "Layer hidden — toggle the eye icon in Layers",
    lockedTag: "Locked",
    cardTitle: "Upgrade · Team Pro",
    cardMeta: "Syncs 148 semantic variables live",
    btnText: "Confirm & Publish",
    badgeText: "❖ Token Sync Active",
  },
} as const;

export default function FigmaWorkspaceExample({ locale = "zh" }: { locale?: FigmaLocale }) {
  const t = COPY[locale];
  const [nodes, setNodes] = React.useState<CanvasNode[]>(INITIAL_NODES);
  const [selectedId, setSelectedId] = React.useState<string>("primary-btn");
  const [leftTab, setLeftTab] = React.useState<"layers" | "assets">("layers");
  const [rightTab, setRightTab] = React.useState<"design" | "proto">("design");
  const [activeTool, setActiveTool] = React.useState<FigmaToolId>("move");
  const [devMode, setDevMode] = React.useState(false);

  const selectedNode = nodes.find((n) => n.id === selectedId) ?? nodes[0];

  const updateSelected = (patch: Partial<CanvasNode>) => {
    if (selectedNode.locked) return;
    setNodes((prev) => prev.map((n) => (n.id === selectedNode.id ? { ...n, ...patch } : n)));
  };

  const toggleNodeFlag = (id: string, key: "visible" | "locked") => {
    setNodes((prev) => prev.map((n) => (n.id === id ? { ...n, [key]: !n[key] } : n)));
  };

  const resetSelected = () => {
    const initial = INITIAL_NODES.find((n) => n.id === selectedNode.id);
    if (!initial) return;
    setNodes((prev) => prev.map((n) => (n.id === initial.id ? { ...initial } : n)));
  };

  return (
    <div className="fig-root fig-canvas min-h-[700px] p-3 sm:p-4">
      {/* Main 3-Column Floating UI3 Layout (Stacks cleanly on mobile 390px) */}
      <div className="mx-auto grid max-w-[1280px] gap-3 lg:grid-cols-[240px_1fr_240px]">
        {/* ================================================================
         * Floating 240px Left Layers Panel
         * ================================================================ */}
        <aside className="fig-panel flex min-w-0 flex-col justify-between gap-3 p-3">
          <div className="space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2">
                <FigmaVectorMark className="h-4 w-4 shrink-0" />
                <span className="truncate text-xs font-semibold text-[var(--fig-ink)]">
                  {t.fileTitle}
                </span>
              </div>
              <FigmaBadge tone="purple">UI3</FigmaBadge>
            </div>

            <FigmaSegmented
              value={leftTab}
              onChange={(v) => setLeftTab(v as "layers" | "assets")}
              options={[
                { value: "layers", label: t.layersTab },
                { value: "assets", label: t.assetsTab },
              ]}
            />

            <div className="space-y-1">
              <div className="px-1.5 py-1 text-[10.5px] font-semibold text-[var(--fig-ink-muted)]">
                {t.pageName}
              </div>

              {nodes.map((node) => {
                const active = node.id === selectedNode.id;
                const isComp = node.kind === "component" || node.kind === "instance";
                return (
                  <div
                    key={node.id}
                    onClick={() => setSelectedId(node.id)}
                    style={{
                      backgroundColor: active
                        ? isComp
                          ? "var(--fig-purple-soft)"
                          : "var(--fig-blue-soft)"
                        : "transparent",
                      color: active
                        ? isComp
                          ? "var(--fig-purple-fg)"
                          : "var(--fig-blue-fg)"
                        : isComp
                          ? "var(--fig-purple-fg)"
                          : "var(--fig-ink-secondary)",
                    }}
                    className="fig-snap flex cursor-pointer items-center justify-between gap-1.5 rounded-[5px] px-2 py-1.5 text-[11.5px] hover:bg-[var(--fig-hover)]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-1.5">
                      <FigmaLayerGlyph kind={node.kind} size={12} />
                      <span
                        className={`truncate font-medium ${!node.visible ? "opacity-45 line-through" : ""}`}
                      >
                        {node.name}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleNodeFlag(node.id, "locked");
                        }}
                        className="rounded p-1 text-[var(--fig-ink-muted)] hover:bg-[var(--fig-active)] hover:text-[var(--fig-ink)]"
                        aria-label="Toggle lock"
                      >
                        <FigmaIcon icon={node.locked ? Lock : Unlock} size="xs" />
                      </button>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleNodeFlag(node.id, "visible");
                        }}
                        className="rounded p-1 text-[var(--fig-ink-muted)] hover:bg-[var(--fig-active)] hover:text-[var(--fig-ink)]"
                        aria-label="Toggle visibility"
                      >
                        <FigmaIcon icon={node.visible ? Eye : EyeOff} size="xs" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div
            style={{ borderColor: "var(--fig-divider)" }}
            className="flex items-center justify-between border-t pt-2.5 text-[10.5px] text-[var(--fig-ink-muted)]"
          >
            <span>{nodes.length} layers</span>
            <span style={{ fontFamily: "var(--fig-font-mono)" }}>100%</span>
          </div>
        </aside>

        {/* ================================================================
         * Center Interactive Dot-Grid Canvas Stage + Bottom Island Tool Dock
         * ================================================================ */}
        <main className="relative flex min-h-[540px] min-w-0 flex-col justify-between gap-5 overflow-hidden rounded-[14px] border border-[var(--fig-border)] p-4 sm:p-6">
          {/* Top Canvas Mini Status Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <FigmaBadge tone={selectedNode.kind === "frame" ? "blue" : "purple"}>
                {selectedNode.name}
              </FigmaBadge>
              {selectedNode.locked ? (
                <FigmaBadge tone="neutral">{t.lockedTag}</FigmaBadge>
              ) : null}
            </div>
            <div className="flex items-center gap-1.5">
              <FigmaMultiplayerCursor name="Lin" color="#9747ff" className="hidden sm:inline-flex" />
              <FigmaButton variant="blue" size="xs">
                <FigmaIcon icon={Share2} size="xs" />
                <span>{t.share}</span>
              </FigmaButton>
              <FigmaButton variant="secondary" size="xs" aria-label="Present">
                <FigmaIcon icon={Play} size="xs" />
              </FigmaButton>
            </div>
          </div>

          {/* Interactive Artboard Objects Stack */}
          <div className="mx-auto flex w-full max-w-sm flex-col items-center justify-center gap-6 py-4">
            {nodes.map((node) => {
              const isSelected = node.id === selectedNode.id;
              const isComp = node.kind === "component" || node.kind === "instance";

              if (!node.visible) {
                return isSelected ? (
                  <div
                    key={node.id}
                    className="rounded-[8px] border border-dashed border-[var(--fig-border-strong)] px-4 py-3 text-center text-[11px] text-[var(--fig-ink-muted)]"
                  >
                    {t.hiddenHint}
                  </div>
                ) : null;
              }

              const initNode = INITIAL_NODES.find((i) => i.id === node.id)!;
              const dx = Math.max(-18, Math.min(18, Math.round((node.x - initNode.x) * 0.2)));
              const dy = Math.max(-14, Math.min(14, Math.round((node.y - initNode.y) * 0.15)));

              return (
                <div
                  key={node.id}
                  style={{
                    transform: `translate(${dx}px, ${dy}px)`,
                    transition: "transform 120ms var(--fig-ease-snap)",
                  }}
                  className="w-full max-w-[300px]"
                >
                  <FigmaSelectionFrame
                    label={node.name}
                    dimensions={`${node.w} × ${node.h} · R${node.radius}`}
                    mode={isComp ? "component" : "selection"}
                    selected={isSelected}
                    onClick={() => setSelectedId(node.id)}
                  >
                    {node.id === "hero-card" ? (
                      <div
                        style={{
                          backgroundColor: node.fill,
                          borderRadius: `${node.radius}px`,
                          opacity: node.opacity / 100,
                          gap: `${node.gap}px`,
                          borderColor: "var(--fig-border-strong)",
                        }}
                        className="flex flex-col border p-4 text-[var(--fig-on-color)] shadow-md"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-semibold">{t.cardTitle}</span>
                          <span
                            style={{
                              fontFamily: "var(--fig-font-mono)",
                              backgroundColor: "var(--fig-card-badge-bg)",
                            }}
                            className="rounded px-1.5 py-0.5 text-[10px]"
                          >
                            $15/mo
                          </span>
                        </div>
                        <p className="text-[11px] text-[var(--fig-card-meta-fg)]">{t.cardMeta}</p>
                        {devMode ? (
                          <code
                            style={{ fontFamily: "var(--fig-font-mono)" }}
                            className="rounded bg-[var(--fig-dev-code-bg)] px-2 py-1 text-[10px] text-[var(--fig-dev-code-fg)]"
                          >
                            radius: {node.radius}px; gap: {node.gap}px;
                          </code>
                        ) : null}
                      </div>
                    ) : node.id === "primary-btn" ? (
                      <div
                        style={{
                          backgroundColor: node.fill,
                          borderRadius: `${node.radius}px`,
                          opacity: node.opacity / 100,
                          gap: `${node.gap}px`,
                        }}
                        className="flex h-11 w-full items-center justify-center px-4 text-xs font-semibold text-[var(--fig-on-color)] shadow-sm"
                      >
                        <FigmaLayerGlyph kind="component" size={12} />
                        <span>{t.btnText}</span>
                      </div>
                    ) : (
                      <div className="flex justify-center">
                        <div
                          style={{
                            backgroundColor: node.fill,
                            borderRadius: `${node.radius}px`,
                            opacity: node.opacity / 100,
                            gap: `${node.gap}px`,
                          }}
                          className="inline-flex h-8 items-center px-3.5 text-[11px] font-semibold text-[var(--fig-on-color)]"
                        >
                          <span>{t.badgeText}</span>
                        </div>
                      </div>
                    )}
                  </FigmaSelectionFrame>
                </div>
              );
            })}
          </div>

          {/* Floating Centered Bottom Island Tool Dock */}
          <div className="flex justify-center pt-2">
            <FigmaToolDock
              activeTool={activeTool}
              onSelectTool={setActiveTool}
              devMode={devMode}
              onToggleDevMode={() => setDevMode((v) => !v)}
              locale={locale}
            />
          </div>
        </main>

        {/* ================================================================
         * Floating 240px Right Properties Inspector (Live Canvas Updates!)
         * ================================================================ */}
        <aside className="fig-panel flex min-w-0 flex-col justify-between gap-4 p-3">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <FigmaSegmented
                value={rightTab}
                onChange={(v) => setRightTab(v as "design" | "proto")}
                options={[
                  { value: "design", label: t.designTab },
                  { value: "proto", label: t.protoTab },
                ]}
              />
              <FigmaButton variant="ghost" size="xs" onClick={resetSelected}>
                {t.reset}
              </FigmaButton>
            </div>

            {/* Position & Size 2×2 Scrubbable Grid */}
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="text-[11px] font-semibold text-[var(--fig-ink)]">{t.position}</div>
              <div className="grid grid-cols-2 gap-1.5">
                <FigmaScrubInput
                  label="X"
                  value={selectedNode.x}
                  onChange={(x) => updateSelected({ x })}
                  min={0}
                  max={400}
                />
                <FigmaScrubInput
                  label="Y"
                  value={selectedNode.y}
                  onChange={(y) => updateSelected({ y })}
                  min={0}
                  max={400}
                />
                <FigmaScrubInput
                  label="W"
                  value={selectedNode.w}
                  onChange={(w) => updateSelected({ w })}
                  min={120}
                  max={480}
                />
                <FigmaScrubInput
                  label="H"
                  value={selectedNode.h}
                  onChange={(h) => updateSelected({ h })}
                  min={28}
                  max={280}
                />
              </div>
            </div>

            {/* Appearance: Corner Radius & Opacity */}
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="text-[11px] font-semibold text-[var(--fig-ink)]">{t.appearance}</div>
              <div className="grid grid-cols-2 gap-1.5">
                <FigmaScrubInput
                  label="R"
                  value={selectedNode.radius}
                  onChange={(radius) => updateSelected({ radius })}
                  min={0}
                  max={99}
                  suffix="px"
                />
                <FigmaScrubInput
                  label="%"
                  value={selectedNode.opacity}
                  onChange={(opacity) => updateSelected({ opacity })}
                  min={20}
                  max={100}
                  suffix="%"
                />
              </div>
            </div>

            {/* Auto Layout Gap */}
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="text-[11px] font-semibold text-[var(--fig-ink)]">{t.layout}</div>
              <FigmaScrubInput
                label="↕"
                value={selectedNode.gap}
                onChange={(gap) => updateSelected({ gap })}
                min={0}
                max={32}
                suffix="px"
              />
            </div>

            {/* Fill Color Swatches + Hex Readout */}
            <div
              style={{ borderColor: "var(--fig-divider)" }}
              className="space-y-2 border-t pt-3"
            >
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-semibold text-[var(--fig-ink)]">{t.fill}</span>
                <span
                  style={{ fontFamily: "var(--fig-font-mono)" }}
                  className="text-[10.5px] text-[var(--fig-ink-muted)]"
                >
                  {selectedNode.fill.toUpperCase()}
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                {SWATCH_PRESETS.map((hex) => {
                  const active = selectedNode.fill === hex;
                  return (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => updateSelected({ fill: hex })}
                      style={{
                        backgroundColor: hex,
                        boxShadow: active
                          ? "0 0 0 2px var(--fig-panel), 0 0 0 3.5px var(--fig-blue)"
                          : "inset 0 0 0 1px rgba(255,255,255,0.18)",
                      }}
                      className="fig-snap h-6 w-6 rounded-[5px]"
                      aria-label={hex}
                    />
                  );
                })}
              </div>
            </div>
          </div>

          {/* Live Token Export Readout */}
          <div
            style={{
              backgroundColor: "var(--fig-well)",
              fontFamily: "var(--fig-font-mono)",
            }}
            className="rounded-[6px] p-2.5 text-[10px] leading-relaxed text-[var(--fig-ink-secondary)]"
          >
            <div>radius: {selectedNode.radius}px</div>
            <div>opacity: {(selectedNode.opacity / 100).toFixed(2)}</div>
            <div>fill: {selectedNode.fill}</div>
          </div>
        </aside>
      </div>
    </div>
  );
}
