import { Disc3, Grid2x2, RotateCcw, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  KntBadge,
  KntButton,
  KntCroppedNumeral,
  KntHallMark,
  KntIcon,
  KntInput,
  KntKineticBars,
  KntPosterCard,
  KntPosterStage,
  KntSwitch,
  type KntAccentTone,
  type KntPosterId,
  type KntRatioMode,
} from "../primitives";

type StudioLocale = "zh" | "en";

const COMPOSITIONS: ReadonlyArray<{ id: KntPosterId; zh: string; en: string }> = [
  { id: "acoustic-arcs", zh: "声学同心弧", en: "ACOUSTIC ARCS" },
  { id: "diagonal-crescendo", zh: "斜向渐强柱", en: "DIAGONAL CRESCENDO" },
  { id: "staccato-bars", zh: "断奏脉冲条", en: "STACCATO BARS" },
  { id: "polyphonic-spiral", zh: "复调螺线", en: "POLYPHONIC SPIRAL" },
  { id: "phase-shift", zh: "相位偏移阵", en: "PHASE SHIFT" },
  { id: "counterpoint-blocks", zh: "巴塞尔对位块", en: "COUNTERPOINT BLOCKS" },
];

const NUMERALS = ["64", "01", "19", "88", "04"] as const;

export default function KineticSwissPosterComposer({ locale = "zh" }: { locale?: StudioLocale }) {
  const isZh = locale === "zh";
  const [composition, setComposition] = React.useState<KntPosterId>("diagonal-crescendo");
  const [angle, setAngle] = React.useState(30);
  const [ratio, setRatio] = React.useState<KntRatioMode>("sqrt2");
  const [numeral, setNumeral] = React.useState<string>("64");
  const [accent, setAccent] = React.useState<KntAccentTone>("cobalt");
  const [showGrid, setShowGrid] = React.useState(true);
  const [headline, setHeadline] = React.useState(isZh ? "新音乐动态之夜" : "MUSICA VIVA CONCERT");
  const [subline, setSubline] = React.useState(
    isZh ? "韦伯恩 · 巴托克 · 利马特声响厅" : "WEBERN · BARTOK · KLANGHALLE LIMMAT"
  );

  const resetStudio = () => {
    setComposition("diagonal-crescendo");
    setAngle(30);
    setRatio("sqrt2");
    setNumeral("64");
    setAccent("cobalt");
    setShowGrid(true);
    setHeadline(isZh ? "新音乐动态之夜" : "MUSICA VIVA CONCERT");
    setSubline(isZh ? "韦伯恩 · 巴托克 · 利马特声响厅" : "WEBERN · BARTOK · KLANGHALLE LIMMAT");
  };

  return (
    <div
      className={`knt-root min-h-full w-full overflow-x-hidden ${showGrid ? "knt-poster-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Stage Bar */}
        <header className="knt-stage-band flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <KntHallMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="knt-mono text-[10px] font-bold tracking-[0.16em] uppercase opacity-80">
                BASEL / ZÜRICH POSTER WORKBENCH · LIVE COMPOSER
              </div>
              <h1 className="knt-display text-lg font-black uppercase sm:text-xl">
                {isZh ? "1960s 动态瑞士海报构成实验室" : "KINETIC SWISS POSTER COMPOSER"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KntBadge tone={accent} solid>
              AXIS -{angle}°
            </KntBadge>
            <KntButton size="sm" variant="chalk" onClick={resetStudio}>
              <KntIcon icon={RotateCcw} size="xs" />
              {isZh ? "重置版式" : "RESET"}
            </KntButton>
          </div>
        </header>

        {/* 7 / 5 Live Poster Canvas + Kinetic Control Deck */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Live Poster Output Canvas */}
          <KntPosterCard
            className="lg:col-span-7"
            index={`KHL-64-${numeral}`}
            tag={`${ratio.toUpperCase()} · -${angle}°`}
          >
            <div
              style={{
                borderColor: "var(--knt-border-strong)",
                backgroundColor: "var(--knt-bg-elevated)",
              }}
              className="relative overflow-hidden border-2"
            >
              {/* Top Stage Meta Strip inside Poster */}
              <div className="knt-stage-band flex items-center justify-between border-0 border-b-2 px-3.5 py-2">
                <span className="knt-mono text-[10px] font-bold tracking-[0.14em] uppercase">
                  KLANGHALLE LIMMAT · ZÜRICH
                </span>
                <span className="knt-mono text-[10px] font-bold">14 NOV 1964 · 20:00</span>
              </div>

              {/* Pure-SVG Acoustic Composition Stage */}
              <div key={`${composition}-${angle}-${numeral}`} className="knt-bar-step p-3 sm:p-4">
                <KntPosterStage
                  composition={composition}
                  angle={angle}
                  numeral={numeral}
                  showGrid={showGrid}
                  className="h-64 w-full sm:h-72"
                />
              </div>

              {/* Poster Typographic Foot with Monumental Cropped Numeral & Stepped Bars */}
              <div
                style={{ borderColor: "var(--knt-border-strong)" }}
                className="relative overflow-hidden border-t-2 p-4 sm:p-5"
              >
                <div className="flex items-end justify-between gap-4">
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <div className="knt-mono text-[10.5px] font-bold tracking-[0.12em] text-[var(--knt-vermilion-text)] uppercase">
                      {subline || "WEBERN · BARTOK"}
                    </div>
                    <div className="knt-display text-2xl leading-[1.02] font-black text-[var(--knt-ink)] uppercase sm:text-3xl">
                      {headline || "MUSICA VIVA"}
                    </div>
                  </div>
                  <div className="-mr-3 -mb-4 shrink-0">
                    <KntCroppedNumeral value={numeral} tone={accent} size="lg" />
                  </div>
                </div>

                <KntKineticBars
                  ratio={ratio}
                  orientation="horizontal"
                  accent={accent}
                  className="mt-4"
                />
              </div>
            </div>
          </KntPosterCard>

          {/* Right Control Console */}
          <KntPosterCard
            className="lg:col-span-5"
            tone="surface"
            index="DECK"
            tag="REAL-TIME PARAMETERS"
            title={isZh ? "海报动力学参数控制台" : "KINETIC PARAMETERS"}
          >
            <div className="space-y-4">
              {/* 1. Composition Picker */}
              <div className="space-y-2">
                <div className="knt-mono flex items-center gap-1.5 text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                  <KntIcon icon={Disc3} size="xs" />
                  {isZh ? "01 · 切换纯 SVG 声学海报构成" : "01 · ACOUSTIC COMPOSITION"}
                </div>
                <div className="grid grid-cols-2 gap-1.5">
                  {COMPOSITIONS.map((c) => (
                    <KntButton
                      key={c.id}
                      size="sm"
                      variant={composition === c.id ? "cobalt" : "chalk"}
                      onClick={() => setComposition(c.id)}
                      className="justify-start text-[11px]"
                    >
                      {isZh ? c.zh : c.en}
                    </KntButton>
                  ))}
                </div>
              </div>

              {/* 2. Axis Angle & Cropped Numeral */}
              <div className="grid grid-cols-1 gap-3 border-t-2 border-[var(--knt-border)] pt-3.5 sm:grid-cols-2">
                <div className="space-y-1.5">
                  <div className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? "02 · 斜向轴角" : "02 · AXIS ANGLE"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {[0, 15, 30, 45].map((deg) => (
                      <KntButton
                        key={deg}
                        size="sm"
                        variant={angle === deg ? "vermilion" : "chalk"}
                        onClick={() => setAngle(deg)}
                      >
                        -{deg}°
                      </KntButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <div className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                    {isZh ? "03 · 巨幅裁切数字" : "03 · CROPPED NUMERAL"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {NUMERALS.map((n) => (
                      <KntButton
                        key={n}
                        size="sm"
                        variant={numeral === n ? "ink" : "chalk"}
                        onClick={() => setNumeral(n)}
                      >
                        {n}
                      </KntButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* 3. Mathematical Progression & Accent Ink */}
              <div className="space-y-2 border-t-2 border-[var(--knt-border)] pt-3.5">
                <div className="knt-mono flex items-center gap-1.5 text-[10px] font-bold text-[var(--knt-ink-muted)] uppercase">
                  <KntIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "04 · 步进比例与主色油墨" : "04 · RATIO & SILKSCREEN INK"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["sqrt2", "fibonacci", "harmonic"] as const).map((r) => (
                    <KntButton
                      key={r}
                      size="sm"
                      variant={ratio === r ? "cobalt" : "chalk"}
                      onClick={() => setRatio(r)}
                    >
                      {r === "sqrt2" ? "√2 DIN" : r.toUpperCase()}
                    </KntButton>
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {(["cobalt", "vermilion", "ochre", "teal"] as const).map((tone) => (
                    <KntButton
                      key={tone}
                      size="sm"
                      variant={accent === tone ? tone : "chalk"}
                      onClick={() => setAccent(tone)}
                    >
                      {tone.toUpperCase()}
                    </KntButton>
                  ))}
                </div>
              </div>

              {/* 4. Live Editable Poster Typography */}
              <div className="space-y-3 border-t-2 border-[var(--knt-border)] pt-3.5">
                <KntInput
                  label={isZh ? "05 · 海报主标题" : "05 · POSTER HEADLINE"}
                  value={headline}
                  onChange={(e) => setHeadline(e.target.value)}
                />
                <KntInput
                  label={isZh ? "06 · 作曲家与演出副标" : "06 · COMPOSER SUBLINE"}
                  value={subline}
                  onChange={(e) => setSubline(e.target.value)}
                />
                <KntSwitch
                  checked={showGrid}
                  onChange={setShowGrid}
                  label={isZh ? "显示 32px + 45° 构成标尺" : "Show 32px + 45° Drafting Grid"}
                />
              </div>

              <div className="flex items-center gap-2 text-[11px] font-medium text-[var(--knt-ink-muted)]">
                <KntIcon icon={Grid2x2} size="xs" />
                <span>
                  {isZh
                    ? "旋转声学柱与越界裁切巨幅数字均沿印刷出血边界利落收束。"
                    : "Rotated acoustic bars and oversized display numerals clip cleanly along poster trim boundaries."}
                </span>
              </div>
            </div>
          </KntPosterCard>
        </div>
      </div>
    </div>
  );
}
