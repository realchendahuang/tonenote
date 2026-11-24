import { Grid2x2, Orbit, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import {
  SvmBadge,
  SvmBrassFrieze,
  SvmButton,
  SvmIcon,
  SvmInput,
  SvmMonumentFrame,
  SvmMosaicMural,
  SvmSwitch,
  type SvmMuralId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const STUDIO_MURALS: ReadonlyArray<{ id: SvmMuralId; zh: string; en: string }> = [
  { id: "sputnik-orbit-arc", zh: "伴星椭圆轨", en: "Sputnik Arc" },
  { id: "cosmonaut-visor-ray", zh: "宇航员面罩", en: "Visor Ray" },
  { id: "vostok-launch-plume", zh: "东方号尾焰", en: "Vostok Plume" },
  { id: "lunar-telemetry-dish", zh: "月球抛物面", en: "Lunar Dish" },
  { id: "orbital-station-dock", zh: "空间站对接", en: "Station Dock" },
  { id: "star-compass-frieze", zh: "八芒星罗盘", en: "Star Compass" },
];

export default function SovietSpaceMosaicStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [muralId, setMuralId] = React.useState<SvmMuralId>("sputnik-orbit-arc");
  const [showTesserae, setShowTesserae] = React.useState(true);
  const [showOrbits, setShowOrbits] = React.useState(true);
  const [showBrassInlay, setShowBrassInlay] = React.useState(true);
  const [wallStyle, setWallStyle] = React.useState<"tessera" | "cobalt" | "orbital">("cobalt");
  const [inscription, setInscription] = React.useState(
    isZh ? "ZOP-61 · 宇宙钴蓝釉面壁画" : "ZOP-61 · COSMIC SMALT RELIEF"
  );

  const wallClass =
    wallStyle === "tessera"
      ? "svm-tessera-grid"
      : wallStyle === "cobalt"
        ? "svm-cobalt-mosaic"
        : "svm-orbital-grid";

  const resetStudio = () => {
    setMuralId("sputnik-orbit-arc");
    setShowTesserae(true);
    setShowOrbits(true);
    setShowBrassInlay(true);
    setWallStyle("cobalt");
    setInscription(isZh ? "ZOP-61 · 宇宙钴蓝釉面壁画" : "ZOP-61 · COSMIC SMALT RELIEF");
  };

  return (
    <div className={`svm-root min-h-full w-full overflow-x-hidden ${wallClass}`}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Smalt Mural Stage */}
          <SvmMonumentFrame
            code="SMALT TESSERA WORKSHOP · LIVE SVG"
            orbit={showOrbits ? "ORBITAL VECTORS ACTIVE" : "VECTORS HIDDEN"}
            title={isZh ? "釉面马赛克与轨道矢量工坊" : "Smalt Tessera & Orbital Vector Studio"}
            band="cobalt"
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              {STUDIO_MURALS.map((m) => (
                <SvmButton
                  key={m.id}
                  variant={muralId === m.id ? "brassTile" : "stone"}
                  size="sm"
                  onClick={() => setMuralId(m.id)}
                >
                  {isZh ? m.zh : m.en}
                </SvmButton>
              ))}
            </div>

            <div className="mt-5" style={{ boxShadow: "var(--svm-shadow-vermilion)" }}>
              <SvmMosaicMural
                mural={muralId}
                showTesserae={showTesserae}
                showOrbits={showOrbits}
                showBrassInlay={showBrassInlay}
                inscription={inscription || "ZOP-61"}
                className="h-72 w-full sm:h-80"
              />
            </div>

            <div className="mt-5">
              <SvmBrassFrieze
                orbitLabel={`LAYERS: ${[showTesserae ? "GROUT" : null, showOrbits ? "ORBIT" : null, showBrassInlay ? "BRASS" : null].filter(Boolean).join(" + ") || "BASE GLAZE"}`}
                tileCount={`WALL · ${wallStyle.toUpperCase()}`}
              />
            </div>
          </SvmMonumentFrame>

          {/* Right Mural Layer Controls */}
          <SvmMonumentFrame
            code="MURAL FABRICATION CONSOLE"
            orbit="SMALT · BRASS · ORBIT"
            title={isZh ? "釉砖图层与建筑墙面控制" : "Tessera Layers & Stone Wall Controls"}
            band="band"
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Pavilion Wall Texture */}
              <div>
                <div className="svm-mono mb-2 text-[11px] font-bold tracking-[0.1em] text-[var(--svm-ink)] uppercase">
                  {isZh ? "纪念馆展墙肌理" : "Pavilion Wall Surface Texture"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "tessera", zh: "18px 砖缝", en: "18PX GROUT" },
                      { id: "cobalt", zh: "钴蓝马赛克", en: "COBALT TILE" },
                      { id: "orbital", zh: "斜向轨道网", en: "ORBITAL GRID" },
                    ] as const
                  ).map((opt) => (
                    <SvmButton
                      key={opt.id}
                      variant={wallStyle === opt.id ? "cobalt" : "stone"}
                      size="sm"
                      onClick={() => setWallStyle(opt.id)}
                    >
                      {isZh ? opt.zh : opt.en}
                    </SvmButton>
                  ))}
                </div>
              </div>

              {/* Layer Toggles */}
              <div className="space-y-3.5 border-t-2 border-[var(--svm-border-strong)] pt-4">
                <SvmSwitch
                  checked={showTesserae}
                  onChange={setShowTesserae}
                  label={isZh ? "釉面马赛克接缝网格" : "Vitreous Smalt Grout Grid"}
                  description={
                    isZh
                      ? "在壁画上覆盖 14px 方砖接缝以还原真实玻璃镶嵌工艺。"
                      : "Overlay 14px square mortar seams across the SVG space mural."
                  }
                />
                <SvmSwitch
                  checked={showOrbits}
                  onChange={setShowOrbits}
                  label={isZh ? "伴星椭圆轨道轨迹线" : "Elliptical Sputnik Trajectories"}
                  description={
                    isZh
                      ? "绘制双向倾角椭圆轨道与遥测虚线环。"
                      : "Draw dual-inclination elliptical orbital arcs and dashed vectors."
                  }
                />
                <SvmSwitch
                  checked={showBrassInlay}
                  onChange={setShowBrassInlay}
                  label={isZh ? "伴星黄铜嵌金釉片" : "Sputnik Brass-Gold Inlays"}
                  description={
                    isZh
                      ? "在面罩、尾焰与卫星核心启用高对比黄铜釉砖色块。"
                      : "Activate metallic Sputnik brass-gold highlights on focal elements."
                  }
                />
              </div>

              <div className="border-t-2 border-[var(--svm-border-strong)] pt-4">
                <SvmInput
                  label={isZh ? "壁画铭文匾额文字" : "Frieze Dedication Inscription"}
                  value={inscription}
                  onChange={(e) => setInscription(e.target.value)}
                />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--svm-border-strong)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  <SvmBadge tone="cobalt">
                    <SvmIcon icon={Grid2x2} size="xs" />
                    <span>SMALT</span>
                  </SvmBadge>
                  <SvmBadge tone="brassTile">
                    <SvmIcon icon={Sparkles} size="xs" />
                    <span>ORBITAL BRASS</span>
                  </SvmBadge>
                </div>
                <SvmButton variant="vermilion" size="sm" onClick={resetStudio}>
                  <SvmIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置工坊" : "Reset Studio"}</span>
                </SvmButton>
              </div>
            </div>
          </SvmMonumentFrame>
        </div>

        <div
          style={{
            backgroundColor: "var(--svm-bg-elevated)",
            borderColor: "var(--svm-border-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-2 px-4 py-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--svm-ink)]">
            <SvmIcon icon={Orbit} size="sm" />
            <span>
              {isZh
                ? "六幅壁画均由高反差釉面矢量色块实时拼装，石灰华白昼与玄武岩夜厅皆浑厚醒目。"
                : "All six cosmonaut murals assemble live from vector smalti tiles across travertine daylight and basalt night halls."}
            </span>
          </div>
          <SvmBadge tone="pine">SMALTI · 1961</SvmBadge>
        </div>
      </div>
    </div>
  );
}
