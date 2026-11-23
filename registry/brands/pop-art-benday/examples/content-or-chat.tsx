import { Grid2x2, Layers, RotateCcw, Sparkles } from "lucide-react";
import * as React from "react";
import {
  BdyBadge,
  BdyButton,
  BdyGalleryFrame,
  BdyIcon,
  BdyInput,
  BdyPrintPlate,
  BdyRegistrationBar,
  BdySwitch,
  type BdyDotPitch,
  type BdyPlateId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const STUDIO_PLATES: ReadonlyArray<{ id: BdyPlateId; zh: string; en: string }> = [
  { id: "brushstroke-ribbon", zh: "巨幅笔触", en: "Brushstroke" },
  { id: "soup-vessel-pop", zh: "波普罐头", en: "Pop Vessel" },
  { id: "telephone-burst", zh: "拨盘电话", en: "Rotary Phone" },
  { id: "sunglasses-reflection", zh: "摩登墨镜", en: "Sunglasses" },
  { id: "cmyk-quad-grid", zh: "四格套色", en: "Quad Grid" },
  { id: "gallery-star-callout", zh: "星芒展徽", en: "Star Emblem" },
];

export default function PopArtBendayStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [plateId, setPlateId] = React.useState<BdyPlateId>("brushstroke-ribbon");
  const [dotPitch, setDotPitch] = React.useState<BdyDotPitch>("medium");
  const [showCobalt, setShowCobalt] = React.useState(true);
  const [showVermilion, setShowVermilion] = React.useState(true);
  const [showCanary, setShowCanary] = React.useState(true);
  const [showKeyplate, setShowKeyplate] = React.useState(true);
  const [quadMode, setQuadMode] = React.useState(false);
  const [caption, setCaption] = React.useState(
    isZh ? "MERCER 1964 · 四色套印试样" : "MERCER 1964 · 4-SCREEN PROOF"
  );

  const activePasses = [showCobalt, showVermilion, showCanary, showKeyplate].filter(Boolean).length;

  const resetStudio = () => {
    setShowCobalt(true);
    setShowVermilion(true);
    setShowCanary(true);
    setShowKeyplate(true);
    setDotPitch("medium");
    setQuadMode(false);
  };

  return (
    <div className="bdy-root bdy-benday-ink min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Silkscreen Proof Table */}
          <BdyGalleryFrame
            edition={`LIVE SEPARATION · ${activePasses}-PASS`}
            screen={quadMode ? "2×2 QUAD PROOF" : "SINGLE SERIGRAPH"}
            title={
              isZh ? "本戴网点与四色丝网分色工坊" : "Ben-Day Halftone & 4-Screen Separation Studio"
            }
            band="canary"
            className="lg:col-span-7"
          >
            {/* 6-Artwork Selector */}
            <div className="mb-4 flex flex-wrap gap-1.5">
              {STUDIO_PLATES.map((item) => (
                <BdyButton
                  key={item.id}
                  size="sm"
                  variant={plateId === item.id ? "cobalt" : "gallery"}
                  onClick={() => setPlateId(item.id)}
                >
                  {isZh ? item.zh : item.en}
                </BdyButton>
              ))}
            </div>

            {quadMode ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <BdyPrintPlate
                  plate={plateId}
                  dotPitch={dotPitch}
                  showCobalt={showCobalt}
                  showVermilion={showVermilion}
                  showCanary={showCanary}
                  showKeyplate={showKeyplate}
                  className="h-44 w-full"
                />
                <BdyPrintPlate
                  plate={plateId}
                  dotPitch={dotPitch}
                  showCobalt={showVermilion}
                  showVermilion={showCobalt}
                  showCanary={showCanary}
                  showKeyplate={showKeyplate}
                  className="h-44 w-full"
                />
                <BdyPrintPlate
                  plate={plateId}
                  dotPitch="coarse"
                  showCobalt={showCobalt}
                  showVermilion={false}
                  showCanary={showCanary}
                  showKeyplate={showKeyplate}
                  className="h-44 w-full"
                />
                <BdyPrintPlate
                  plate={plateId}
                  dotPitch="fine"
                  showCobalt={false}
                  showVermilion={showVermilion}
                  showCanary={showCanary}
                  showKeyplate={showKeyplate}
                  className="h-44 w-full"
                />
              </div>
            ) : (
              <div className="bdy-halftone-plate mr-2 mb-2">
                <div className="relative z-10">
                  <BdyPrintPlate
                    plate={plateId}
                    dotPitch={dotPitch}
                    showCobalt={showCobalt}
                    showVermilion={showVermilion}
                    showCanary={showCanary}
                    showKeyplate={showKeyplate}
                    caption={caption.trim() || undefined}
                    className="h-64 w-full sm:h-72"
                  />
                </div>
              </div>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="bdy-mono flex items-center gap-1 text-[10px] font-bold text-[var(--bdy-ink-muted)] uppercase">
                  <BdyIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "本戴网目" : "DOT PITCH"}</span>
                </span>
                {(["coarse", "medium", "fine"] as const).map((p) => (
                  <BdyButton
                    key={p}
                    size="sm"
                    variant={dotPitch === p ? "ink" : "gallery"}
                    onClick={() => setDotPitch(p)}
                  >
                    {p.toUpperCase()}
                  </BdyButton>
                ))}
              </div>
              <BdyButton
                size="sm"
                variant={quadMode ? "vermilion" : "cobalt"}
                onClick={() => setQuadMode((v) => !v)}
              >
                <BdyIcon icon={Grid2x2} size="xs" />
                <span>
                  {quadMode
                    ? isZh
                      ? "返回单幅版画"
                      : "Single Plate"
                    : isZh
                      ? "2×2 沃霍尔四联排"
                      : "2×2 Quad Grid"}
                </span>
              </BdyButton>
            </div>

            <div className="mt-4">
              <BdyRegistrationBar
                edition={`${activePasses}/4 SCREENS ACTIVE`}
                pitchLabel={`45° BEN-DAY · ${dotPitch.toUpperCase()}`}
              />
            </div>
          </BdyGalleryFrame>

          {/* Right Screen Separation Controls */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <BdyGalleryFrame
              edition="INK SCREEN SEPARATIONS"
              screen="INDEPENDENT CHANNELS"
              title={isZh ? "四色丝网独立开关" : "Independent Silkscreen Channels"}
              band="cobalt"
            >
              <div className="space-y-4">
                <BdySwitch
                  checked={showCobalt}
                  onChange={setShowCobalt}
                  label={isZh ? "第一版：主钴蓝 (#144BB8)" : "Screen 01: Primary Cobalt"}
                  description={
                    isZh
                      ? "控制主钴蓝实色块与 45° 钴蓝本戴半色调网屏。"
                      : "Toggles Primary Cobalt solids and 45-degree cobalt Ben-Day dots."
                  }
                />
                <BdySwitch
                  checked={showVermilion}
                  onChange={setShowVermilion}
                  label={isZh ? "第二版：波普朱红 (#C81D1D)" : "Screen 02: Pop Vermilion"}
                  description={
                    isZh
                      ? "控制波普朱红笔触、罐身与朱红网点通道。"
                      : "Toggles Pop Vermilion graphic fills and vermilion halftone field."
                  }
                />
                <BdySwitch
                  checked={showCanary}
                  onChange={setShowCanary}
                  label={isZh ? "第三版：金丝雀黄 (#F6C90E)" : "Screen 03: Canary Yellow"}
                  description={
                    isZh
                      ? "控制高明度金丝雀黄光斑、网屏与展签底色。"
                      : "Toggles high-luminance Canary Yellow highlights and dot ground."
                  }
                />
                <BdySwitch
                  checked={showKeyplate}
                  onChange={setShowKeyplate}
                  label={isZh ? "第四版：3px 印度墨主版" : "Screen 04: 3px India Ink Keyplate"}
                  description={
                    isZh
                      ? "关闭主版可观察波普印刷纯色分色片效果。"
                      : "Disable keyplate outlines to inspect raw color-separation flats."
                  }
                />
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--bdy-border-strong)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  {showCobalt && <BdyBadge tone="cobalt">C</BdyBadge>}
                  {showVermilion && <BdyBadge tone="vermilion">M/R</BdyBadge>}
                  {showCanary && <BdyBadge tone="canary">Y</BdyBadge>}
                  {showKeyplate && <BdyBadge tone="gallery">K</BdyBadge>}
                </div>
                <BdyButton size="sm" variant="gallery" onClick={resetStudio}>
                  <BdyIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位四色全开" : "Reset All 4"}</span>
                </BdyButton>
              </div>
            </BdyGalleryFrame>

            <BdyGalleryFrame
              edition="EXHIBITION CAPTION STRIP"
              screen="11.94:1 AAA CANARY"
              title={isZh ? "画廊展签字幕编辑" : "Live Gallery Caption Strip"}
              band="surface"
            >
              <div className="space-y-3">
                <BdyInput
                  label={isZh ? "单幅底部金丝雀黄展签" : "Bottom Canary Caption Banner"}
                  prefix="TXT"
                  maxLength={36}
                  value={caption}
                  onChange={(e) => setCaption(e.target.value)}
                  hint={
                    isZh
                      ? "固定使用 #F6C90E 金丝雀黄底配 #111111 浓印度墨字（11.94:1 AAA）。"
                      : "Locked to #F6C90E Canary Yellow with #111111 India ink (11.94:1 AAA)."
                  }
                />
                <div className="flex items-center gap-2 text-xs text-[var(--bdy-ink-secondary)]">
                  <BdyIcon icon={Layers} size="xs" className="text-[var(--bdy-cobalt-text)]" />
                  <span>
                    {isZh
                      ? "关闭 2×2 四联排时，底部展签实时刻印于画布内。"
                      : "Visible inside the main frame whenever Single Plate mode is active."}
                  </span>
                </div>
              </div>
            </BdyGalleryFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
