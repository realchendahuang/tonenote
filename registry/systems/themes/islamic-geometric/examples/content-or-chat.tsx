import {
  BookOpen,
  Check,
  Compass,
  Copy,
  Grid3x3,
  Landmark,
  Palette,
  RotateCcw,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  GeoArchCard,
  GeoBadge,
  GeoButton,
  GeoIcon,
  GeoKhatamBorder,
  GeoTabs,
  GeoTessellationCanvas,
  GeoToggle,
  type GeoArchStyle,
  type GeoFoldOrder,
  type GeoGlazePalette,
  type GeoLocale,
} from "../primitives";

const TREATISE_NOTES: Record<
  GeoFoldOrder,
  {
    family: { zh: string; en: string };
    polygon: { zh: string; en: string };
    note: { zh: string; en: string };
  }
> = {
  6: {
    family: { zh: "六瓣等边三角谱系（Hexagonal）", en: "6-Fold Hexagonal Family" },
    polygon: { zh: "圆规等径六分 · 60° 基角", en: "Equal-Radius Circle Division · 60°" },
    note: {
      zh: "最古老的石膏窗格与蜂巢砖结构：圆规半径不变在圆周依次截六点即可成星，无需任何刻度直尺。",
      en: "The foundational compass construction: stepping the circle's own radius six times yields perfect hexagonal stars without a measured ruler.",
    },
  },
  8: {
    family: { zh: "八芒星卡塔姆谱系（Khatam）", en: "8-Fold Khatam Rosette Family" },
    polygon: { zh: "双正方形 45° 交错 · 45° 基角", en: "Interlaced Dual Squares · 45°" },
    note: {
      zh: "阿尔罕布拉宫最具代表性的泽利吉核心：两个全等正方形旋错 45° 叠合，四角延伸出连续十字星翼。",
      en: "Signature Alhambra zellige structure formed by rotating two equal squares 45° apart to tile walls seamlessly.",
    },
  },
  10: {
    family: { zh: "十瓣吉里赫黄金谱系（Girih）", en: "10-Fold Girih Decagonal Family" },
    polygon: { zh: "十等分黄金比例 · 36° 基角", en: "Decagonal Golden Ratio · 36°" },
    note: {
      zh: "中亚与马格里布建筑的几何巅峰：由十芒星与五边形领结砖构成准周期铺贴，呈现出流转不息的视觉张力。",
      en: "Pinnacle of Maghrebi and Persian tilecraft, uniting decagonal stars with golden-proportion strapwork bands.",
    },
  },
  12: {
    family: { zh: "十二瓣天穹星图谱系（Celestial）", en: "12-Fold Celestial Dome Family" },
    polygon: { zh: "十二等分黄道 · 30° 基角", en: "Dodecagonal Celestial Grid · 30°" },
    note: {
      zh: "呼应天文黄道十二宫与穹顶肋拱：十二道光芒由黄铜星核向外辐射，在深青金夜幕釉面上格外庄严。",
      en: "Echoes celestial zodiac divisions and ribbed dome vaults, radiating twelve symmetrical spokes from a burnished brass hub.",
    },
  },
};

export default function IslamicGeometricComposer({ locale = "zh" }: { locale?: GeoLocale }) {
  const isZh = locale === "zh";

  const [folds, setFolds] = React.useState<GeoFoldOrder>(8);
  const [glaze, setGlaze] = React.useState<GeoGlazePalette>("lapis");
  const [arch, setArch] = React.useState<GeoArchStyle>("ogee");
  const [repeat, setRepeat] = React.useState<1 | 2 | 3>(2);
  const [showCompass, setShowCompass] = React.useState(true);
  const [boldStrapwork, setBoldStrapwork] = React.useState(false);
  const [copiedSpec, setCopiedSpec] = React.useState(false);

  const treatise = TREATISE_NOTES[folds];
  const tileCount = repeat * repeat * folds * 8;
  const strapWidth = boldStrapwork ? 2.3 : 1.4;

  const specSummary = `QASR-SPEC | FOLD=${folds} (${(360 / folds).toFixed(0)}deg) | GLAZE=${glaze.toUpperCase()} | ARCH=${arch.toUpperCase()} | GRID=${repeat}x${repeat} | TESSERAE=${tileCount}`;

  const handleCopySpec = () => {
    setCopiedSpec(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(specSummary);
    }
    window.setTimeout(() => setCopiedSpec(false), 1800);
  };

  const handleReset = () => {
    setFolds(8);
    setGlaze("lapis");
    setArch("ogee");
    setRepeat(2);
    setShowCompass(true);
    setBoldStrapwork(false);
    setCopiedSpec(false);
  };

  return (
    <div className="geo-root min-h-full w-full overflow-x-hidden">
      <GeoKhatamBorder variant="frieze" />

      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Composer Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <GeoBadge tone="cobalt">
                <GeoIcon icon={Compass} size="xs" />
                <span>{isZh ? "交互几何对称构成器" : "INTERACTIVE SYMMETRY COMPOSER"}</span>
              </GeoBadge>
              <GeoBadge tone="gold">
                <GeoIcon icon={Sparkles} size="xs" />
                <span>
                  {folds}-FOLD · {repeat}×{repeat} GRID
                </span>
              </GeoBadge>
            </div>
            <h1 className="geo-display text-2xl font-bold text-[var(--geo-ink)] sm:text-3xl">
              {isZh
                ? "星纹几何对称构图与建筑釉面试验台"
                : "Khatam & Girih Symmetry Composer Workbench"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <GeoButton size="sm" variant="outline" onClick={handleReset}>
              <GeoIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复八芒基准" : "Reset 8-Fold"}</span>
            </GeoButton>
            <GeoButton size="sm" variant="cobalt" onClick={handleCopySpec}>
              <GeoIcon icon={copiedSpec ? Check : Copy} size="xs" />
              <span>
                {copiedSpec
                  ? isZh
                    ? "已复制几何规格"
                    : "Spec Copied"
                  : isZh
                    ? "复制建筑规格码"
                    : "Copy Spec String"}
              </span>
            </GeoButton>
          </div>
        </header>

        {/* 12-Col Interactive Composer Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Left: Live Pointed-Arch Tessellation Stage (7 cols) */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <GeoArchCard
              arch={arch}
              title={isZh ? treatise.family.zh : treatise.family.en}
              subtitle={isZh ? treatise.polygon.zh : treatise.polygon.en}
              badge={
                <GeoBadge tone="turquoise">
                  <span>{glaze.toUpperCase()}</span>
                </GeoBadge>
              }
            >
              <div className="mx-auto max-w-[460px]">
                <GeoTessellationCanvas
                  folds={folds}
                  glaze={glaze}
                  repeat={repeat}
                  showCompass={showCompass}
                  strapWidth={strapWidth}
                />
              </div>

              {/* Spec Readout Strip */}
              <div
                style={{
                  borderColor: "var(--geo-rule)",
                  backgroundColor: "var(--geo-bg-surface)",
                }}
                className="geo-mono mt-4 flex flex-wrap items-center justify-between gap-2 rounded-[4px] border px-3 py-2 text-[11px]"
              >
                <span className="truncate text-[var(--geo-cobalt-text)]">{specSummary}</span>
                <span className="shrink-0 font-semibold text-[var(--geo-gold-text)]">
                  {boldStrapwork ? "2.3MM RIB" : "1.4MM RIB"}
                </span>
              </div>
            </GeoArchCard>

            {/* Illuminated Geometric Treatise Card */}
            <article
              style={{
                borderColor: "var(--geo-gold)",
                backgroundColor: "var(--geo-bg-surface)",
                borderRadius: "var(--geo-radius-tile)",
              }}
              className="border p-5"
            >
              <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase text-[var(--geo-gold-text)]">
                <GeoIcon icon={BookOpen} size="xs" />
                <span className="geo-mono tracking-[0.12em]">
                  {isZh ? "工坊几何抄本批注" : "ATELIER GEOMETRIC TREATISE"}
                </span>
              </div>
              <p className="geo-editorial text-lg leading-relaxed font-medium text-[var(--geo-ink)]">
                {isZh ? treatise.note.zh : treatise.note.en}
              </p>
              <div className="geo-mono mt-3 flex flex-wrap gap-3 text-[11px] text-[var(--geo-ink-muted)]">
                <span>
                  {isZh
                    ? `单格旋转步进：${(360 / folds).toFixed(0)}°`
                    : `ROTATION STEP: ${(360 / folds).toFixed(0)}°`}
                </span>
                <span>·</span>
                <span>
                  {isZh ? `预计手工釉片：${tileCount} 片` : `EST. TESSERAE: ${tileCount} PCS`}
                </span>
              </div>
            </article>
          </div>

          {/* Right: Symmetry Controls Panel (5 cols) */}
          <aside
            style={{
              borderColor: "var(--geo-rule-strong)",
              backgroundColor: "var(--geo-bg-surface)",
              borderRadius: "var(--geo-radius-tile)",
            }}
            className="min-w-0 space-y-5 border p-5 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex items-center gap-2">
                <GeoIcon
                  icon={SlidersHorizontal}
                  size="sm"
                  className="text-[var(--geo-cobalt-text)]"
                />
                <h2 className="geo-display text-base font-bold text-[var(--geo-ink)]">
                  {isZh ? "圆规与釉面参数盘" : "Compass & Glaze Controls"}
                </h2>
              </div>
              <GeoBadge tone="gold">LIVE SVG</GeoBadge>
            </div>

            {/* 1. Symmetry Fold Order */}
            <div>
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                <GeoIcon icon={Compass} size="xs" />
                <span>
                  {isZh ? "01 · 旋转对称阶数（FOLD ORDER）" : "01 · ROTATIONAL FOLD ORDER"}
                </span>
              </div>
              <GeoTabs
                value={String(folds)}
                onChange={(v) => setFolds(Number(v) as GeoFoldOrder)}
                options={[
                  { value: "6", code: "60°", label: "6-Fold" },
                  { value: "8", code: "45°", label: "8-Fold" },
                  { value: "10", code: "36°", label: "10-Fold" },
                  { value: "12", code: "30°", label: "12-Fold" },
                ]}
              />
            </div>

            {/* 2. Glaze Palette */}
            <div>
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                <GeoIcon icon={Palette} size="xs" />
                <span>{isZh ? "02 · 泽利吉釉彩配方" : "02 · ZELLIGE GLAZE PALETTE"}</span>
              </div>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: "lapis", zh: "皇家青金石", en: "Royal Cobalt", swatch: "#1a4b8c" },
                    { id: "turquoise", zh: "非斯松石釉", en: "Fez Turquoise", swatch: "#0e7c7b" },
                    { id: "brass", zh: "锻磨黄铜金", en: "Burnished Brass", swatch: "#b08328" },
                    { id: "alhambra", zh: "雪花石膏白", en: "Alabaster Tin", swatch: "#faf6ee" },
                  ] as const
                ).map((item) => {
                  const active = glaze === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setGlaze(item.id)}
                      style={{
                        borderColor: active ? "var(--geo-cobalt)" : "var(--geo-rule-strong)",
                        backgroundColor: active
                          ? "var(--geo-cobalt-soft)"
                          : "var(--geo-bg-elevated)",
                      }}
                      className="geo-transition flex min-w-0 cursor-pointer items-center gap-2.5 rounded-[4px] border px-3 py-2.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
                    >
                      <span
                        style={{ backgroundColor: item.swatch, borderColor: "var(--geo-gold)" }}
                        className="h-5 w-5 shrink-0 rotate-45 rounded-[2px] border"
                      />
                      <span className="truncate text-xs font-semibold text-[var(--geo-ink)]">
                        {isZh ? item.zh : item.en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 3. Architectural Arch Silhouette */}
            <div>
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                <GeoIcon icon={Landmark} size="xs" />
                <span>{isZh ? "03 · 外框建筑尖拱形制" : "03 · ARCH FRAME SILHOUETTE"}</span>
              </div>
              <GeoTabs
                value={arch}
                onChange={setArch}
                options={[
                  { value: "ogee", label: isZh ? "葱形尖拱" : "Ogee" },
                  { value: "horseshoe", label: isZh ? "摩尔马蹄拱" : "Horseshoe" },
                  { value: "pointed", label: isZh ? "波斯尖拱" : "Pointed" },
                ]}
              />
            </div>

            {/* 4. Wall Tiling Repeat Matrix */}
            <div>
              <div className="geo-mono mb-2 inline-flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--geo-ink-muted)]">
                <GeoIcon icon={Grid3x3} size="xs" />
                <span>{isZh ? "04 · 墙面平铺密度" : "04 · TESSELLATION REPEAT"}</span>
              </div>
              <GeoTabs
                value={String(repeat)}
                onChange={(v) => setRepeat(Number(v) as 1 | 2 | 3)}
                options={[
                  { value: "1", label: isZh ? "1×1 徽章" : "1×1 Medallion" },
                  { value: "2", label: isZh ? "2×2 联砖" : "2×2 Dado" },
                  { value: "3", label: isZh ? "3×3 满墙" : "3×3 Wall" },
                ]}
              />
            </div>

            {/* 5. Overlay Switches */}
            <div style={{ borderColor: "var(--geo-rule)" }} className="divide-y border-t pt-2">
              <div
                style={{ borderColor: "var(--geo-rule-faint)" }}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--geo-ink)]">
                    {isZh ? "叠加黄铜圆规构造线" : "Brass Compass Construction Overlay"}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--geo-ink-muted)]">
                    {isZh
                      ? "显示分度圆周与放射轴线，核验星瓣对称精度。"
                      : "Draws proportional circles and radial division axes."}
                  </div>
                </div>
                <GeoToggle
                  checked={showCompass}
                  onChange={setShowCompass}
                  ariaLabel={isZh ? "切换圆规构造线" : "Toggle compass overlay"}
                />
              </div>

              <div
                style={{ borderColor: "var(--geo-rule-faint)" }}
                className="flex items-center justify-between gap-4 py-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--geo-ink)]">
                    {isZh ? "加宽鎏金编带勾线" : "Bold Gilded Strapwork Ribs"}
                  </div>
                  <div className="mt-0.5 text-xs text-[var(--geo-ink-muted)]">
                    {isZh
                      ? "从 1.4mm 细金线切换至 2.3mm 建筑浮雕勾缝。"
                      : "Thickens gilded interlace strokes from 1.4mm to 2.3mm."}
                  </div>
                </div>
                <GeoToggle
                  checked={boldStrapwork}
                  onChange={setBoldStrapwork}
                  ariaLabel={isZh ? "切换加宽鎏金编带" : "Toggle bold strapwork"}
                />
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
