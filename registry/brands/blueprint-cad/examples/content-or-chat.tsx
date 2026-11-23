import {
  Check,
  Crosshair,
  DraftingCompass,
  Flag,
  Layers,
  Maximize2,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";
import {
  BLUEPRINT_CALLOUTS,
  BlueprintBadge,
  BlueprintButton,
  BlueprintDimensionLine,
  BlueprintFloorplanSvg,
  BlueprintIcon,
  BlueprintLayerToggle,
  BlueprintSheetFrame,
  BlueprintTabs,
  BlueprintTitleBlock,
  DEFAULT_BLUEPRINT_LAYERS,
  formatCadDimension,
  type BlueprintCalloutId,
  type BlueprintLayerKey,
  type BlueprintLayersState,
  type BlueprintLocale,
  type BlueprintProjectionView,
  type BlueprintUnit,
} from "../primitives";

interface RedlineMemo {
  id: string;
  calloutId: BlueprintCalloutId;
  stamp: string;
  text: string | { zh: string; en: string };
}

export default function BlueprintCadContent({ locale = "zh" }: { locale?: BlueprintLocale }) {
  const isZh = locale === "zh";

  const [view, setView] = React.useState<BlueprintProjectionView>("plan");
  const [unit, setUnit] = React.useState<BlueprintUnit>("mm");
  const [layers, setLayers] = React.useState<BlueprintLayersState>(DEFAULT_BLUEPRINT_LAYERS);
  const [activeCallout, setActiveCallout] = React.useState<BlueprintCalloutId>("D-02");
  const [redlinedCallouts, setRedlinedCallouts] = React.useState<BlueprintCalloutId[]>(["D-03"]);
  const [memoDraft, setMemoDraft] = React.useState("");
  const [memos, setMemos] = React.useState<RedlineMemo[]>([
    {
      id: "rm-1",
      calloutId: "D-03",
      stamp: "VKT-SE-104 · REV C",
      text: {
        zh: "复核北向锯齿桁架屋脊 +5.800 m 节点板焊缝等级为一级熔透焊，冷凝水坡度 ≥ 1.5%。",
        en: "Verify full-penetration weld grade at +5.800 m sawtooth ridge gusset; hold >= 1.5% gutter slope.",
      },
    },
    {
      id: "rm-2",
      calloutId: "D-02",
      stamp: "VKT-PE-056 · REV C",
      text: {
        zh: "1240 mm 声学走廊门洞净宽已核对无误，门扇 90° 开启与轴线 B 柱边保留 120 mm 净距。",
        en: "1240 mm acoustic portal clearance verified; 90° swing maintains 120 mm buffer from Axis B column.",
      },
    },
  ]);

  const activeSpec =
    BLUEPRINT_CALLOUTS.find((item) => item.id === activeCallout) ?? BLUEPRINT_CALLOUTS[0];
  const isActiveRedlined = redlinedCallouts.includes(activeSpec.id);
  const activeLayerCount = Object.values(layers).filter(Boolean).length;

  const toggleLayer = (key: BlueprintLayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleRedlineFlag = (id: BlueprintCalloutId) => {
    setRedlinedCallouts((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleAddMemo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = memoDraft.trim();
    if (!cleaned) return;
    setMemos((prev) => [
      {
        id: `rm-${Date.now()}`,
        calloutId: activeSpec.id,
        stamp: "VKT-PE-056 · LIVE",
        text: cleaned,
      },
      ...prev,
    ]);
    if (!redlinedCallouts.includes(activeSpec.id)) {
      setRedlinedCallouts((prev) => [...prev, activeSpec.id]);
    }
    setMemoDraft("");
  };

  const activeMemos = memos.filter((m) => m.calloutId === activeSpec.id);

  return (
    <div className="bpt-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Header Bar */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <BlueprintBadge tone="cyan">
                <BlueprintIcon icon={Layers} size="xs" />
                <span>
                  {isZh
                    ? `SVG CAD 图层检视台 · ${activeLayerCount}/5 层开启`
                    : `SVG CAD LAYER INSPECTOR · ${activeLayerCount}/5 ACTIVE`}
                </span>
              </BlueprintBadge>
              <BlueprintBadge tone={redlinedCallouts.length > 0 ? "redline" : "muted"}>
                <BlueprintIcon icon={Flag} size="xs" />
                <span>
                  {isZh
                    ? `红线节点：${redlinedCallouts.length}`
                    : `REDLINED NODES: ${redlinedCallouts.length}`}
                </span>
              </BlueprintBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BlueprintTabs
                value={view}
                onChange={setView}
                options={[
                  { value: "plan", code: "PLAN", label: isZh ? "平面总图" : "Floorplan" },
                  { value: "elevation", code: "A–A", label: isZh ? "剖立面" : "Section Elev" },
                ]}
              />
              <BlueprintTabs
                value={unit}
                onChange={setUnit}
                options={[
                  { value: "mm", label: "MM" },
                  { value: "in", label: "IN" },
                ]}
              />
            </div>
          </div>

          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <h1 className="bpt-display text-2xl font-bold text-[var(--bpt-ink)] sm:text-3xl">
                {isZh
                  ? "建筑平面图与剖立面 CAD 图层检视器"
                  : "Architectural Floorplan & Section Elevation Layer Inspector"}
              </h1>
              <p className="mt-1 text-xs text-[var(--bpt-ink-secondary)]">
                {isZh
                  ? "自由独立开关结构墙体、轴线网格、1240 mm 尺寸标注、机电风管与家具图层，点击图面 D-01 至 D-05 节点核验构造公差。"
                  : "Isolate Structural Walls, Grid Axes, 1240 mm Dimension Lines, MEP Conduit, and Furniture layers, and inspect D-01..D-05 structural callouts live."}
              </p>
            </div>
            <span className="bpt-mono text-[11px] text-[var(--bpt-cyan-text)]">
              SCALE 1:50 · REV C · PAVILION K-04
            </span>
          </div>
        </header>

        {/* Main 12-Col Drafting Console: Left Interactive SVG Viewport (8) + Right Layer & Callout Inspector (4) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Framed Architectural Plate + Callout Quick Strip */}
          <section className="min-w-0 space-y-5 lg:col-span-8">
            <BlueprintSheetFrame
              sheetCode={view === "plan" ? "A-101" : "E-401"}
              showCoordinates
              showCrosshairs
            >
              <BlueprintFloorplanSvg
                view={view}
                layers={layers}
                unit={unit}
                activeCallout={activeCallout}
                onSelectCallout={setActiveCallout}
                redlinedCallouts={redlinedCallouts}
              />

              {/* Callout Node Quick Selector Strip (390px touch-friendly mirror of SVG bubbles) */}
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="bpt-mono mr-1 text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "节点气泡：" : "CALLOUTS:"}
                  </span>
                  {BLUEPRINT_CALLOUTS.map((node) => {
                    const selected = node.id === activeCallout;
                    const flagged = redlinedCallouts.includes(node.id);
                    return (
                      <button
                        key={node.id}
                        type="button"
                        aria-pressed={selected}
                        onClick={() => setActiveCallout(node.id)}
                        style={{
                          borderColor: flagged
                            ? "var(--bpt-redline)"
                            : selected
                              ? "var(--bpt-cyan)"
                              : "var(--bpt-rule-strong)",
                          backgroundColor: selected
                            ? flagged
                              ? "var(--bpt-redline-fill)"
                              : "var(--bpt-cyan-fill)"
                            : "var(--bpt-bg-plate)",
                          color: selected
                            ? flagged
                              ? "var(--bpt-on-redline)"
                              : "var(--bpt-on-cyan)"
                            : flagged
                              ? "var(--bpt-redline-text)"
                              : "var(--bpt-ink)",
                        }}
                        className="bpt-transition bpt-mono cursor-pointer border px-2.5 py-1 text-[11px] font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
                      >
                        {node.id}
                        {flagged ? " !" : ""}
                      </button>
                    );
                  })}
                </div>

                <span className="bpt-mono text-[10px] text-[var(--bpt-ink-muted)]">
                  {isZh ? "点击图上圆标或编号切换节点" : "CLICK BUBBLES OR ID TO INSPECT"}
                </span>
              </div>

              <div className="mt-4">
                <BlueprintDimensionLine
                  measurement={formatCadDimension(activeSpec.nominalMm, unit)}
                  label={`${activeSpec.id} · ${activeSpec.sheetRef} · TOL ${activeSpec.tolerance}`}
                  tone={isActiveRedlined ? "amber" : "cyan"}
                />
              </div>
            </BlueprintSheetFrame>

            {/* Bottom Title Block & Tolerance Summary */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-stretch">
              <div
                style={{
                  borderColor: "var(--bpt-rule-strong)",
                  backgroundColor: "var(--bpt-bg-surface)",
                }}
                className="flex min-w-0 flex-col justify-between border p-4 md:col-span-5"
              >
                <div>
                  <div className="bpt-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--bpt-cyan-text)]">
                    <BlueprintIcon icon={Maximize2} size="xs" />
                    <span>{isZh ? "图层快捷预设" : "LAYER PRESETS"}</span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                    {isZh
                      ? "一键隔离主体结构或叠加全部五层专业矢量，便于核查风管与门洞净高碰撞。"
                      : "Isolate structural shells or overlay all five vector layers to check HVAC and lintel clearances."}
                  </p>
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <BlueprintButton
                    size="sm"
                    variant="cyan"
                    onClick={() => setLayers(DEFAULT_BLUEPRINT_LAYERS)}
                  >
                    <BlueprintIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "全部开启" : "Show All"}</span>
                  </BlueprintButton>
                  <BlueprintButton
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setLayers({
                        walls: true,
                        axes: true,
                        dimensions: true,
                        mep: false,
                        furniture: false,
                      })
                    }
                  >
                    <span>{isZh ? "仅结构+尺寸" : "Structure Only"}</span>
                  </BlueprintButton>
                </div>
              </div>

              <div className="min-w-0 md:col-span-7">
                <BlueprintTitleBlock
                  firm="VEKTOR DRAFTING ATELIER"
                  firmZh="维工制图所 · 图层检视板"
                  project="PAVILION K-04 STUDIO"
                  sheetCode={view === "plan" ? "A-101" : "E-401"}
                  scale="1:50"
                  revision="REV C"
                  unit={unit}
                  drawnBy="L. CHEN · VKT-PE-056"
                  date="2026-11-23"
                  locale={locale}
                />
              </div>
            </div>
          </section>

          {/* Right: 5-Layer Toggle Stack + Callout Spec & Redline Review Inspector */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Layer Visibility Control Stack */}
            <div
              style={{
                borderColor: "var(--bpt-rule-strong)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="border-2 p-4"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bpt-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--bpt-cyan-text)]">
                  <BlueprintIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "CAD 专业图层控制" : "CAD LAYER STACK"}</span>
                </span>
                <span className="bpt-mono text-[10px] text-[var(--bpt-ink-muted)]">
                  {activeLayerCount} / 5 ON
                </span>
              </div>

              <div className="space-y-2">
                <BlueprintLayerToggle
                  code="L-STR"
                  label={isZh ? "结构墙体与柱网" : "Structural Walls"}
                  penWeight="0.50mm"
                  swatchVar="--bpt-svg-wall"
                  active={layers.walls}
                  onToggle={() => toggleLayer("walls")}
                />
                <BlueprintLayerToggle
                  code="L-AXS"
                  label={isZh ? "定位轴线与标高" : "Grid Axes & Datums"}
                  penWeight="0.18mm"
                  swatchVar="--bpt-svg-axis"
                  active={layers.axes}
                  onToggle={() => toggleLayer("axes")}
                />
                <BlueprintLayerToggle
                  code="L-DIM"
                  label={isZh ? "尺寸标注 (1240 mm)" : "Dimension Lines"}
                  penWeight="0.25mm"
                  swatchVar="--bpt-svg-dim"
                  active={layers.dimensions}
                  onToggle={() => toggleLayer("dimensions")}
                />
                <BlueprintLayerToggle
                  code="L-MEP"
                  label={isZh ? "电气照明与风管" : "Electrical / HVAC"}
                  penWeight="0.35mm"
                  swatchVar="--bpt-svg-mep"
                  active={layers.mep}
                  onToggle={() => toggleLayer("mep")}
                />
                <BlueprintLayerToggle
                  code="L-FRN"
                  label={isZh ? "制图家具布置层" : "Furniture Plan"}
                  penWeight="0.20mm"
                  swatchVar="--bpt-svg-furn"
                  active={layers.furniture}
                  onToggle={() => toggleLayer("furniture")}
                />
              </div>
            </div>

            {/* Active Structural Callout Spec & Tolerance Panel */}
            <div
              style={{
                borderColor: isActiveRedlined ? "var(--bpt-redline)" : "var(--bpt-cyan)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="border-2 p-4"
            >
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <BlueprintBadge tone={isActiveRedlined ? "redline" : "cyan"}>
                    <BlueprintIcon icon={Crosshair} size="xs" />
                    <span>{activeSpec.id}</span>
                  </BlueprintBadge>
                  <span className="bpt-mono text-[10px] text-[var(--bpt-ink-muted)]">
                    {activeSpec.sheetRef}
                  </span>
                </div>
                <BlueprintBadge tone="amber">{activeSpec.rating}</BlueprintBadge>
              </div>

              <h2 className="bpt-display text-base font-bold text-[var(--bpt-ink)]">
                {isZh ? activeSpec.title.zh : activeSpec.title.en}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh ? activeSpec.spec.zh : activeSpec.spec.en}
              </p>

              {/* Spec Matrix */}
              <div
                style={{
                  borderColor: "var(--bpt-rule)",
                  backgroundColor: "var(--bpt-bg-plate)",
                }}
                className="mt-3 grid grid-cols-2 gap-2.5 border p-3"
              >
                <div className="min-w-0">
                  <div className="bpt-mono text-[9px] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "设计标称尺寸" : "NOMINAL SIZE"}
                  </div>
                  <div className="bpt-mono mt-0.5 text-xs font-bold text-[var(--bpt-cyan-text)]">
                    {formatCadDimension(activeSpec.nominalMm, unit)}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="bpt-mono text-[9px] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "施工允许公差" : "TOLERANCE"}
                  </div>
                  <div className="bpt-mono mt-0.5 text-xs font-bold text-[var(--bpt-amber-text)]">
                    {activeSpec.tolerance}
                  </div>
                </div>
                <div className="col-span-2 min-w-0 border-t border-[var(--bpt-rule)] pt-2">
                  <div className="bpt-mono text-[9px] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "材料构造 SPECIFICATION" : "MATERIAL ASSEMBLY"}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-[var(--bpt-ink)]">
                    {isZh ? activeSpec.material.zh : activeSpec.material.en}
                  </div>
                </div>
              </div>

              <p className="mt-3 text-[11px] leading-relaxed text-[var(--bpt-ink-muted)]">
                <strong className="bpt-mono text-[var(--bpt-ink)]">
                  {isZh ? "现场复核：" : "FIELD NOTE: "}
                </strong>
                {isZh ? activeSpec.note.zh : activeSpec.note.en}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                <BlueprintButton
                  size="sm"
                  variant={isActiveRedlined ? "outline" : "redline"}
                  onClick={() => toggleRedlineFlag(activeSpec.id)}
                >
                  <BlueprintIcon icon={isActiveRedlined ? Check : Flag} size="xs" />
                  <span>
                    {isActiveRedlined
                      ? isZh
                        ? "消除红线标记"
                        : "Clear Redline"
                      : isZh
                        ? "标记红线复核"
                        : "Flag Redline"}
                  </span>
                </BlueprintButton>
              </div>

              {/* Redline Engineer Notes for Active Node */}
              <div style={{ borderColor: "var(--bpt-rule)" }} className="mt-4 border-t pt-4">
                <div className="bpt-mono mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--bpt-ink-muted)]">
                  <BlueprintIcon icon={DraftingCompass} size="xs" />
                  <span>
                    {isZh
                      ? `${activeSpec.id} 节点校审红线记录 (${activeMemos.length})`
                      : `${activeSpec.id} REDLINE NOTES (${activeMemos.length})`}
                  </span>
                </div>

                <form onSubmit={handleAddMemo} className="mb-3 space-y-2">
                  <textarea
                    rows={2}
                    value={memoDraft}
                    onChange={(e) => setMemoDraft(e.target.value)}
                    aria-label={isZh ? "添加节点红线校审批注" : "Add redline engineering note"}
                    placeholder={
                      isZh
                        ? `为 ${activeSpec.id} 补充公差、钢筋或碰撞批注...`
                        : `Add tolerance, weld, or clearance note for ${activeSpec.id}...`
                    }
                    style={{
                      borderColor: "var(--bpt-rule-strong)",
                      backgroundColor: "var(--bpt-bg-plate)",
                      color: "var(--bpt-ink)",
                    }}
                    className="w-full border p-2.5 text-xs leading-relaxed placeholder:text-[var(--bpt-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
                  />
                  <BlueprintButton type="submit" size="sm" variant="cyan" className="w-full">
                    <BlueprintIcon icon={Ruler} size="xs" />
                    <span>{isZh ? "记入节点红线批注" : "Append Redline Note"}</span>
                  </BlueprintButton>
                </form>

                {activeMemos.length === 0 ? (
                  <p className="text-[11px] text-[var(--bpt-ink-muted)]">
                    {isZh ? "该节点暂无红线异常记录。" : "No redline remarks logged on this node."}
                  </p>
                ) : (
                  <div className="space-y-2">
                    {activeMemos.map((memo) => (
                      <div
                        key={memo.id}
                        style={{
                          borderColor: "var(--bpt-rule)",
                          backgroundColor: "var(--bpt-bg-elevated)",
                        }}
                        className="border p-2.5"
                      >
                        <div className="bpt-mono text-[9.5px] font-semibold text-[var(--bpt-amber-text)]">
                          {memo.stamp}
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                          {typeof memo.text === "string"
                            ? memo.text
                            : isZh
                              ? memo.text.zh
                              : memo.text.en}
                        </p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
