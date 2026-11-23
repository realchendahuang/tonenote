import { Compass, Layers, RotateCcw, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  CnvAgitPlate,
  CnvBadge,
  CnvBroadsheetPanel,
  CnvButton,
  CnvIcon,
  CnvInput,
  CnvSwitch,
  CnvWedgeMark,
  type CnvPlateId,
} from "../primitives";

type ComposerLocale = "zh" | "en";

const ANGLES = [-18, -30, -45] as const;

const MOTIF_OPTIONS: { id: CnvPlateId; zh: string; en: string }[] = [
  { id: "red-wedge", zh: "红楔穿刺", en: "Red Wedge" },
  { id: "megaphone-beam", zh: "扩音声束", en: "Megaphone" },
  { id: "diagonal-press", zh: "斜轴凸版", en: "Press Axis" },
  { id: "photomontage-frame", zh: "蒙太奇框", en: "Montage" },
  { id: "kiosk-tower", zh: "街头展亭", en: "Kiosk" },
  { id: "gear-axis", zh: "齿轮向量", en: "Gear Axis" },
];

export default function ConstructivistComposer({ locale = "zh" }: { locale?: ComposerLocale }) {
  const isZh = locale === "zh";
  const [headline, setHeadline] = React.useState(
    isZh ? "书籍 · 活字 · 构成展" : "BOOKS · TYPE · FORM 1924"
  );
  const [subBanner, setSubBanner] = React.useState(
    isZh ? "红楔构成印社 · 春季双色石版特展" : "RED WEDGE PRESS · SPRING DUOTONE EXHIBITION"
  );
  const [angle, setAngle] = React.useState<number>(-30);
  const [plate, setPlate] = React.useState<CnvPlateId>("red-wedge");
  const [halftone, setHalftone] = React.useState(true);
  const [overprintOffset, setOverprintOffset] = React.useState(true);

  const resetPoster = () => {
    setHeadline(isZh ? "书籍 · 活字 · 构成展" : "BOOKS · TYPE · FORM 1924");
    setSubBanner(
      isZh ? "红楔构成印社 · 春季双色石版特展" : "RED WEDGE PRESS · SPRING DUOTONE EXHIBITION"
    );
    setAngle(-30);
    setPlate("red-wedge");
    setHalftone(true);
    setOverprintOffset(true);
  };

  return (
    <div
      className={`cnv-root min-h-full w-full overflow-x-hidden ${halftone ? "cnv-halftone" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <CnvWedgeMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cnv-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--cnv-red-text)]">
                {isZh ? "交互式双色海报构成台" : "INTERACTIVE AGITPROP BROADSHEET STUDIO"}
              </div>
              <h1 className="cnv-display text-2xl uppercase sm:text-3xl">
                {isZh ? "斜轴海报构成工坊" : "DIAGONAL POSTER COMPOSER"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CnvBadge tone="red" wedge>{`AXIS ${angle}°`}</CnvBadge>
            <CnvButton variant="surface" size="sm" onClick={resetPoster}>
              <CnvIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复默认版式" : "Reset Broadsheet"}</span>
            </CnvButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Live Poster Canvas (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <CnvBroadsheetPanel
              code={`PROOF · ${angle}°`}
              title={isZh ? "实时海报样张预览" : "LIVE BROADSHEET PROOF"}
              ribbon={overprintOffset ? "OVERPRINT +3PX" : "FLUSH"}
              shadow="press"
            >
              <div
                style={{
                  borderColor: "var(--cnv-rule)",
                  backgroundColor: "var(--cnv-bg)",
                }}
                className={`relative overflow-hidden border-[3px] p-5 sm:p-6 ${halftone ? "cnv-halftone" : ""}`}
              >
                <div className="cnv-diagonal-band mb-4 h-3 w-full border-2 border-[var(--cnv-rule)]" />

                {/* Angled Sub-Banner Ribbon */}
                <div
                  style={{
                    backgroundColor: "var(--cnv-ink)",
                    color: "var(--cnv-on-ink)",
                    transform: `rotate(${angle === -45 ? -3 : angle === -30 ? -2 : -1}deg)`,
                  }}
                  className="cnv-mono cnv-transition mb-4 inline-block max-w-full px-3 py-1 text-[11px] font-bold tracking-[0.12em] uppercase"
                >
                  {subBanner || (isZh ? "红楔构成印社" : "RED WEDGE PRESS")}
                </div>

                {/* Live Poster Graphic */}
                <div
                  style={{
                    boxShadow: overprintOffset ? "var(--cnv-shadow-red)" : undefined,
                  }}
                  className="cnv-transition"
                >
                  <CnvAgitPlate plate={plate} angle={angle} className="h-52 w-full" />
                </div>

                {/* Bold Condensed Poster Headline */}
                <div
                  style={{
                    backgroundColor: "var(--cnv-bg-elevated)",
                    borderColor: "var(--cnv-rule)",
                    boxShadow: overprintOffset ? "var(--cnv-shadow-press)" : undefined,
                  }}
                  className="cnv-transition mt-5 border-[3px] p-4"
                >
                  <div className="cnv-display break-words text-2xl leading-[0.98] uppercase sm:text-4xl">
                    {headline || (isZh ? "构成主义海报" : "CONSTRUCTIVIST POSTER")}
                  </div>
                  <div className="cnv-mono mt-3 flex flex-wrap items-center justify-between gap-2 border-t-2 border-[var(--cnv-rule)] pt-2 text-[10px] font-bold uppercase text-[var(--cnv-ink-muted)]">
                    <span>RED WEDGE PRESS 24 · 2-INK</span>
                    <span className="text-[var(--cnv-red-text)]">
                      {`AXIS ${angle}° · ${plate.toUpperCase()}`}
                    </span>
                  </div>
                </div>
              </div>
            </CnvBroadsheetPanel>
          </div>

          {/* Controls Column (5 cols) */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <CnvBroadsheetPanel
              code="TYPE · COPY"
              title={isZh ? "标语与斜轴参数" : "COPY & DIAGONAL AXIS"}
              shadow="none"
            >
              <div className="space-y-4">
                <CnvInput
                  label={isZh ? "主标题标语" : "MAIN POSTER HEADLINE"}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
                <CnvInput
                  label={isZh ? "倾斜口号横带" : "ANGLED CALLOUT RIBBON"}
                  value={subBanner}
                  onChange={(e) => setSubBanner(e.target.value)}
                />

                <div>
                  <div className="cnv-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <CnvIcon icon={Compass} size="xs" />
                    <span>{isZh ? "红楔矢量倾角" : "WEDGE VECTOR ANGLE"}</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {ANGLES.map((deg) => (
                      <CnvButton
                        key={deg}
                        size="sm"
                        variant={angle === deg ? "red" : "surface"}
                        onClick={() => setAngle(deg)}
                      >
                        {`${deg}°`}
                      </CnvButton>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="cnv-mono mb-2 flex items-center gap-1.5 text-[11px] font-bold uppercase">
                    <CnvIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "核心视觉图版" : "CONSTRUCTIVIST MOTIF"}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {MOTIF_OPTIONS.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setPlate(m.id)}
                        style={{
                          borderColor: "var(--cnv-rule)",
                          backgroundColor:
                            plate === m.id ? "var(--cnv-ink)" : "var(--cnv-bg-surface)",
                          color: plate === m.id ? "var(--cnv-on-ink)" : "var(--cnv-ink)",
                        }}
                        className="cnv-mono cnv-transition cursor-pointer border-2 px-2.5 py-2 text-[11px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--cnv-red)]"
                      >
                        {isZh ? m.zh : m.en}
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{
                    borderColor: "var(--cnv-rule)",
                    backgroundColor: "var(--cnv-bg-surface)",
                  }}
                  className="space-y-3 border-2 p-3.5"
                >
                  <CnvSwitch
                    checked={halftone}
                    onChange={setHalftone}
                    label={isZh ? "新闻纸半色调网点" : "Newsprint Halftone Grain"}
                    description={
                      isZh ? "10px 纯 CSS 凸版网点底纹" : "10px pure-CSS letterpress screen"
                    }
                  />
                  <CnvSwitch
                    checked={overprintOffset}
                    onChange={setOverprintOffset}
                    label={isZh ? "朱红叠印偏移阴影" : "Vermilion Overprint Shadow"}
                    description={
                      isZh ? "模拟手工套版 5px 硬位移" : "5px hard solid offset registration"
                    }
                  />
                </div>
              </div>
            </CnvBroadsheetPanel>

            <div
              style={{
                borderColor: "var(--cnv-rule)",
                backgroundColor: "var(--cnv-bg-elevated)",
              }}
              className="flex items-center justify-between border-[3px] p-4"
            >
              <div className="flex items-center gap-2">
                <CnvIcon icon={Layers} size="sm" />
                <span className="cnv-mono text-xs font-bold uppercase">
                  {isZh ? "双色套准状态：AA+ 可读" : "2-INK CONTRAST: AA+ VERIFIED"}
                </span>
              </div>
              <CnvBadge tone="ochre">READY</CnvBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
