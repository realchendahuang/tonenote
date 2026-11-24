import { Brush, Layers, RotateCcw, Stamp } from "lucide-react";
import * as React from "react";
import {
  UkyBadge,
  UkyButton,
  UkyCartoucheSeal,
  UkyIcon,
  UkyInput,
  UkyKentoBar,
  UkySheetFrame,
  UkySwitch,
  UkyWoodblockPrint,
  type UkyPrintId,
} from "../primitives";

type StudioLocale = "zh" | "en";

const STUDIO_PRINTS: ReadonlyArray<{ id: UkyPrintId; zh: string; en: string; seal: string }> = [
  { id: "sumida-bridge-rain", zh: "隅田川骤雨", en: "Sumida Rain", seal: "隅田夕立" },
  { id: "red-maple-pagoda", zh: "红叶五重塔", en: "Maple Pagoda", seal: "红叶古塔" },
  { id: "carp-waterfall-banner", zh: "飞瀑柿红鲤", en: "Carp Cascade", seal: "跃鲤登龙" },
  { id: "moon-pine-harbor", zh: "月夜松帆港", en: "Moon Harbor", seal: "松月渔舟" },
  { id: "lantern-street-kabuki", zh: "芝居灯笼街", en: "Lantern Row", seal: "浅草夜灯" },
  { id: "crane-cloud-triptych", zh: "瑞鹤朝云图", en: "Crane Clouds", seal: "瑞鹤朝云" },
];

export default function UkiyoWoodblockPosterStudio({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [printId, setPrintId] = React.useState<UkyPrintId>("sumida-bridge-rain");
  const [showKeyblock, setShowKeyblock] = React.useState(true);
  const [showPrussian, setShowPrussian] = React.useState(true);
  const [showVermilion, setShowVermilion] = React.useState(true);
  const [showBokashi, setShowBokashi] = React.useState(true);
  const [showSeal, setShowSeal] = React.useState(true);
  const [customSeal, setCustomSeal] = React.useState("隅田夕立");

  const activeBlocks = [showKeyblock, showPrussian, showVermilion, showBokashi].filter(
    Boolean
  ).length;

  const selectPrint = (item: (typeof STUDIO_PRINTS)[number]) => {
    setPrintId(item.id);
    setCustomSeal(item.seal);
  };

  const resetPress = () => {
    setPrintId("sumida-bridge-rain");
    setShowKeyblock(true);
    setShowPrussian(true);
    setShowVermilion(true);
    setShowBokashi(true);
    setShowSeal(true);
    setCustomSeal("隅田夕立");
  };

  return (
    <div className="uky-root uky-bokashi-sky min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Multi-Block Nishiki-e Press Stage */}
          <UkySheetFrame
            code="NISHIKI-E OVERPRINT WORKSHOP · LIVE SVG"
            blocks={`${activeBlocks} / 4 WOODBLOCKS ACTIVE`}
            title={isZh ? "锦绘多版套印与晕染工坊" : "Nishiki-e Multi-Block Woodblock Press"}
            band="prussian"
            className="lg:col-span-7"
          >
            <div className="flex flex-wrap gap-2">
              {STUDIO_PRINTS.map((p) => (
                <UkyButton
                  key={p.id}
                  variant={printId === p.id ? "vermilion" : "washi"}
                  size="sm"
                  onClick={() => selectPrint(p)}
                >
                  {isZh ? p.zh : p.en}
                </UkyButton>
              ))}
            </div>

            <div className="mt-5" style={{ boxShadow: "var(--uky-shadow-print)" }}>
              <UkyWoodblockPrint
                print={printId}
                showKeyblock={showKeyblock}
                showPrussian={showPrussian}
                showVermilion={showVermilion}
                showBokashi={showBokashi}
                cartoucheTitle={showSeal ? customSeal || "名所江户" : undefined}
                className="h-72 w-full sm:h-80"
              />
            </div>

            <div className="mt-5">
              <UkyKentoBar
                blockSpec={`ACTIVE PLATES: ${activeBlocks}/4 · OBAN 39×26 CM`}
                editionCode={showBokashi ? "BOKASHI WASH ON" : "FLAT WASHI"}
              />
            </div>
          </UkySheetFrame>

          {/* Right Carved Woodblock Plate Controls */}
          <UkySheetFrame
            code="CARVED SAKURA-WOOD PLATES"
            blocks="KENTO REGISTRATION"
            title={isZh ? "四色套印木版与朱红题签控制" : "Color Block & Cartouche Controls"}
            band="band"
            className="lg:col-span-5"
          >
            <div className="space-y-4">
              <UkySwitch
                checked={showKeyblock}
                onChange={setShowKeyblock}
                label={
                  isZh ? "第一版：松烟墨主线版（Sumi Keyblock）" : "Block 01: Carved Sumi Keyblock"
                }
                description={
                  isZh
                    ? "控制樱木主版轮廓线、雨丝与大判版画内框。"
                    : "Toggle crisp carved sumi keylines, rain streaks, and inner sheet rule."
                }
              />
              <UkySwitch
                checked={showPrussian}
                onChange={setShowPrussian}
                label={
                  isZh ? "第二版：柏林普鲁士蓝版（Bero-ai）" : "Block 02: Prussian Berlin Blue"
                }
                description={
                  isZh
                    ? "套印江户水域、远山与瀑布的浓郁普鲁士蓝。"
                    : "Overprint imported Berlin blue across rivers, cascades, and distant hills."
                }
              />
              <UkySwitch
                checked={showVermilion}
                onChange={setShowVermilion}
                label={isZh ? "第三版：柿朱红版（Shu-iro）" : "Block 03: Persimmon Vermilion"}
                description={
                  isZh
                    ? "套印木桥栏杆、红叶五重塔、跃鲤与芝居灯笼。"
                    : "Overprint persimmon vermilion on bridges, pagodas, carp, and lanterns."
                }
              />
              <UkySwitch
                checked={showBokashi}
                onChange={setShowBokashi}
                label={
                  isZh ? "第四版：手工拭擦晕染天际（Bokashi）" : "Block 04: Hand-Wiped Bokashi Sky"
                }
                description={
                  isZh
                    ? "在湿润楮纸顶缘渐层拭出江户名所标志性蓝雾天色。"
                    : "Wipe Prussian blue sky gradation seamlessly into warm mulberry paper."
                }
              />
              <UkySwitch
                checked={showSeal}
                onChange={setShowSeal}
                label={isZh ? "右上角竖排朱红双线题签框" : "Corner Vertical Red Cartouche Seal"}
                description={
                  isZh
                    ? "开启或隐藏版画右上角的竖排朱红题名印章。"
                    : "Show or hide the upright red title cartouche pinned to the upper corner."
                }
              />

              <div className="flex items-end gap-3 border-t-2 border-[var(--uky-border-strong)] pt-4">
                <div className="min-w-0 flex-1">
                  <UkyInput
                    label={isZh ? "自定义竖排题签文字" : "Custom Cartouche Inscription"}
                    value={customSeal}
                    onChange={(e) => setCustomSeal(e.target.value)}
                  />
                </div>
                <UkyCartoucheSeal title={customSeal || "江户"} />
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--uky-border-strong)] pt-4">
                <div className="flex flex-wrap gap-1.5">
                  <UkyBadge tone="prussian">
                    <UkyIcon icon={Layers} size="xs" />
                    <span>{activeBlocks} BLOCKS</span>
                  </UkyBadge>
                  <UkyBadge tone="vermilion">
                    <UkyIcon icon={Stamp} size="xs" />
                    <span>SEAL</span>
                  </UkyBadge>
                </div>
                <UkyButton variant="vermilion" size="sm" onClick={resetPress}>
                  <UkyIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置四色木版" : "Reset Blocks"}</span>
                </UkyButton>
              </div>
            </div>
          </UkySheetFrame>
        </div>

        <div
          style={{
            backgroundColor: "var(--uky-bg-elevated)",
            borderColor: "var(--uky-border-strong)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border-2 px-4 py-3"
        >
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--uky-ink)]">
            <UkyIcon icon={Brush} size="sm" />
            <span>
              {isZh
                ? "六幅锦绘海报均由纯 SVG 分色木版与 --uky-* 和纸令牌实时套印，零位图依赖。"
                : "All six nishiki-e posters overprint live via pure-SVG blocks and --uky-* washi tokens."}
            </span>
          </div>
          <UkyBadge tone="pine">EDO NISHIKI-E</UkyBadge>
        </div>
      </div>
    </div>
  );
}
