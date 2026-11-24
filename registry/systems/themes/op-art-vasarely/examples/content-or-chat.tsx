import { Eye, Grid3x3, RotateCcw, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  OpaBadge,
  OpaButton,
  OpaChamberFrame,
  OpaIcon,
  OpaIllusionPlate,
  OpaInput,
  OpaPhaseScaleBar,
  OpaSwitch,
  type OpaDensity,
  type OpaPlateId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const STUDIO_PLATES: ReadonlyArray<{ id: OpaPlateId; zh: string; en: string }> = [
  { id: "vega-sphere", zh: "维加球面", en: "Vega Sphere" },
  { id: "riley-wave", zh: "赖利波浪", en: "Riley Wave" },
  { id: "checker-vortex", zh: "棋盘漩涡", en: "Checker Vortex" },
  { id: "axon-cubes", zh: "轴测立方", en: "Axon Cubes" },
  { id: "diamond-parity", zh: "菱形奇偶", en: "Diamond Parity" },
  { id: "moire-grating", zh: "双角摩尔", en: "Moire Grating" },
];

export default function OpArtVasarelyStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [plateId, setPlateId] = React.useState<OpaPlateId>("vega-sphere");
  const [density, setDensity] = React.useState<OpaDensity>("medium");
  const [phaseShift, setPhaseShift] = React.useState<number>(0);
  const [inverted, setInverted] = React.useState(false);
  const [showCobaltFocal, setShowCobaltFocal] = React.useState(true);
  const [showVermilionFocal, setShowVermilionFocal] = React.useState(true);
  const [diptychMode, setDiptychMode] = React.useState(false);
  const [caption, setCaption] = React.useState(
    isZh ? "ACL-65 · 相位校准试样" : "ACL-65 · PHASE CALIBRATION PROOF"
  );

  const resetStudio = () => {
    setPlateId("vega-sphere");
    setDensity("medium");
    setPhaseShift(0);
    setInverted(false);
    setShowCobaltFocal(true);
    setShowVermilionFocal(true);
    setDiptychMode(false);
    setCaption(isZh ? "ACL-65 · 相位校准试样" : "ACL-65 · PHASE CALIBRATION PROOF");
  };

  return (
    <div className="opa-root opa-moire-wave min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Optical Plate Stage */}
          <OpaChamberFrame
            code="KINETIC MOIRE STUDIO · LIVE SVG"
            phase={`PHASE ${phaseShift}° · ${density.toUpperCase()}`}
            title={isZh ? "欧普光栅与摩尔波纹实验室" : "Kinetic Moire & Vega Matrix Studio"}
            band="ink"
            className="lg:col-span-7"
          >
            {/* Plate Selector */}
            <div className="flex flex-wrap gap-2">
              {STUDIO_PLATES.map((p) => (
                <OpaButton
                  key={p.id}
                  variant={plateId === p.id ? "cobalt" : "chamber"}
                  size="sm"
                  onClick={() => setPlateId(p.id)}
                >
                  {isZh ? p.zh : p.en}
                </OpaButton>
              ))}
            </div>

            {/* Live Viewport */}
            <div className="mt-5">
              {diptychMode ? (
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <OpaIllusionPlate
                    plate={plateId}
                    density={density}
                    phaseShift={phaseShift}
                    inverted={false}
                    showCobaltFocal={showCobaltFocal}
                    showVermilionFocal={showVermilionFocal}
                    caption="PARITY +1"
                    className="h-56 w-full"
                  />
                  <OpaIllusionPlate
                    plate={plateId}
                    density={density}
                    phaseShift={phaseShift + 15}
                    inverted={true}
                    showCobaltFocal={showCobaltFocal}
                    showVermilionFocal={showVermilionFocal}
                    caption="PARITY -1"
                    className="h-56 w-full"
                  />
                </div>
              ) : (
                <div style={{ boxShadow: "var(--opa-shadow-focal)" }}>
                  <OpaIllusionPlate
                    plate={plateId}
                    density={density}
                    phaseShift={phaseShift}
                    inverted={inverted}
                    showCobaltFocal={showCobaltFocal}
                    showVermilionFocal={showVermilionFocal}
                    caption={caption || "ACL-65"}
                    className="h-72 w-full sm:h-80"
                  />
                </div>
              )}
            </div>

            <div className="mt-5">
              <OpaPhaseScaleBar
                phaseLabel={`PHASE ${phaseShift}° · ${diptychMode ? "DIPTYCH" : "SINGLE PLATE"}`}
                parityLabel={
                  [showCobaltFocal ? "COBALT" : null, showVermilionFocal ? "VERMILION" : null]
                    .filter(Boolean)
                    .join(" + ") || "PURE MONOCHROME"
                }
              />
            </div>
          </OpaChamberFrame>

          {/* Right Optical Parameter Controls */}
          <OpaChamberFrame
            code="CALIBRATION CONSOLE"
            phase="ZERO STROBE · STEP CONTROL"
            title={isZh ? "光学相位与焦点控制台" : "Optical Phase & Focal Controls"}
            band="band"
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Grating Density */}
              <div>
                <div className="opa-mono mb-2 text-[11px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase">
                  {isZh ? "光栅密度（每单元级数）" : "Grating Frequency Density"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "low", zh: "低频 7 阶", en: "LOW · 7" },
                      { id: "medium", zh: "中频 9 阶", en: "MED · 9" },
                      { id: "high", zh: "高频 11 阶", en: "HIGH · 11" },
                    ] as const
                  ).map((d) => (
                    <OpaButton
                      key={d.id}
                      variant={density === d.id ? "gold" : "chamber"}
                      size="sm"
                      onClick={() => setDensity(d.id)}
                    >
                      {isZh ? d.zh : d.en}
                    </OpaButton>
                  ))}
                </div>
              </div>

              {/* Phase Angle Step */}
              <div>
                <div className="opa-mono mb-2 text-[11px] font-bold tracking-[0.1em] text-[var(--opa-ink)] uppercase">
                  {isZh ? "相位偏转步进角度" : "Discrete Phase Angle Step"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {[0, 15, 30, 45, 60].map((deg) => (
                    <OpaButton
                      key={deg}
                      variant={phaseShift === deg ? "cobalt" : "chamber"}
                      size="sm"
                      onClick={() => setPhaseShift(deg)}
                    >
                      {deg}°
                    </OpaButton>
                  ))}
                </div>
              </div>

              {/* Toggles */}
              <div className="space-y-3.5 border-t-2 border-[var(--opa-border-strong)] pt-4">
                <OpaSwitch
                  checked={showCobaltFocal}
                  onChange={setShowCobaltFocal}
                  label={isZh ? "瓦萨雷利钴蓝焦点方块" : "Vasarely Cobalt Focal Square"}
                  description={
                    isZh
                      ? "在几何中心层嵌入高饱和光学钴蓝基准块。"
                      : "Embed precision cobalt focal square inside monochrome geometry."
                  }
                />
                <OpaSwitch
                  checked={showVermilionFocal}
                  onChange={setShowVermilionFocal}
                  label={isZh ? "动感朱红视网膜靶心" : "Kinetic Vermilion Core Target"}
                  description={
                    isZh
                      ? "叠加动感朱红焦点方阵以强化视差汇聚感。"
                      : "Layer vermilion optical target to sharpen visual convergence."
                  }
                />
                <OpaSwitch
                  checked={inverted}
                  onChange={setInverted}
                  label={isZh ? "单色奇偶图底反相" : "Monochrome Parity Inversion"}
                  description={
                    isZh
                      ? "反转图版黑白基面关系（双联模式下并行展示正反两面）。"
                      : "Flip plate figure-ground rhythm across black and white cells."
                  }
                />
                <OpaSwitch
                  checked={diptychMode}
                  onChange={setDiptychMode}
                  label={isZh ? "双联正反图底对比排布" : "Side-by-Side Parity Diptych"}
                  description={
                    isZh
                      ? "并置展示 +1 与 -1 双联欧普视错觉对照板。"
                      : "Render +1 and -1 inverted optical proofs side by side."
                  }
                />
              </div>

              {/* Caption Input */}
              <div className="border-t-2 border-[var(--opa-border-strong)] pt-4">
                <OpaInput
                  label={isZh ? "展厅题签铭文" : "Wall Plaque Caption"}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                />
              </div>

              {/* Footer Actions */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--opa-border-strong)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  <OpaBadge tone="emerald">
                    <OpaIcon icon={Eye} size="xs" />
                    <span>SAFE OPTICS</span>
                  </OpaBadge>
                  <OpaBadge tone="cobalt">
                    <OpaIcon icon={Grid3x3} size="xs" />
                    <span>SVG</span>
                  </OpaBadge>
                </div>
                <OpaButton variant="vermilion" size="sm" onClick={resetStudio}>
                  <OpaIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "恢复初始相位" : "Reset Phase"}</span>
                </OpaButton>
              </div>
            </div>
          </OpaChamberFrame>
        </div>

        {/* Technical Summary Strip */}
        <div
          style={{
            backgroundColor: "var(--opa-bg-elevated)",
            borderColor: "var(--opa-border-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-2 px-4 py-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--opa-ink)]">
            <OpaIcon icon={SlidersHorizontal} size="sm" />
            <span>
              {isZh
                ? "当前参数均由纯 SVG 数学坐标实时计算，无外部图像依赖。"
                : "All illusions compute live via mathematical SVG coordinates with zero raster dependencies."}
            </span>
          </div>
          <OpaBadge tone="gold">OPTICAL GOLD · 1965</OpaBadge>
        </div>
      </div>
    </div>
  );
}
