import { Compass, Grid2x2, RotateCcw, Shuffle, SlidersHorizontal, Sparkles } from "lucide-react";
import * as React from "react";
import {
  BhsBadge,
  BhsButton,
  BhsIcon,
  BhsInput,
  BhsModularTabs,
  BhsPosterBlock,
  BhsSwitch,
} from "../primitives";

type ComposerLocale = "zh" | "en";
type PrimaryHue = "red" | "yellow" | "blue";
type LayoutMode = "asymmetric" | "diagonal" | "tower";

const HUE_META: Record<
  PrimaryHue,
  { fill: string; ink: string; hex: string; zh: string; en: string }
> = {
  red: {
    fill: "var(--bhs-red-fill)",
    ink: "var(--bhs-on-red)",
    hex: "#D62828",
    zh: "包豪斯红",
    en: "Crimson",
  },
  yellow: {
    fill: "var(--bhs-yellow-fill)",
    ink: "var(--bhs-on-yellow)",
    hex: "#F2BE22",
    zh: "镉黄",
    en: "Cadmium",
  },
  blue: {
    fill: "var(--bhs-blue-fill)",
    ink: "var(--bhs-on-blue)",
    hex: "#1D4ED8",
    zh: "钴蓝",
    en: "Cobalt",
  },
};

export default function BauhausPosterComposer({ locale = "zh" }: { locale?: ComposerLocale }) {
  const isZh = locale === "zh";

  // Canonical Kandinsky Correspondence: Yellow Triangle · Red Square · Blue Circle
  const [triangleHue, setTriangleHue] = React.useState<PrimaryHue>("yellow");
  const [squareHue, setSquareHue] = React.useState<PrimaryHue>("red");
  const [circleHue, setCircleHue] = React.useState<PrimaryHue>("blue");

  const [layout, setLayout] = React.useState<LayoutMode>("asymmetric");
  const [axisAngle, setAxisAngle] = React.useState<0 | -12 | 12>(0);
  const [showRules, setShowRules] = React.useState(true);
  const [showHatch, setShowHatch] = React.useState(true);
  const [posterTitle, setPosterTitle] = React.useState("WERKSTATT 1926");
  const [posterSubtitle, setPosterSubtitle] = React.useState("DESSAU · FORM & FARBE");

  const isCanonicalKandinsky =
    triangleHue === "yellow" && squareHue === "red" && circleHue === "blue";

  const applyCanonical = () => {
    setTriangleHue("yellow");
    setSquareHue("red");
    setCircleHue("blue");
    setAxisAngle(0);
    setLayout("asymmetric");
  };

  const rotatePermutations = () => {
    setTriangleHue(squareHue);
    setSquareHue(circleHue);
    setCircleHue(triangleHue);
  };

  const hueCycle: PrimaryHue[] = ["red", "yellow", "blue"];

  const critiqueNote = isCanonicalKandinsky
    ? isZh
      ? "完全符合 1923 年康定斯基问卷定论：锐角三角配高频镉黄、稳定正方配炽烈深红、无限正圆配深邃钴蓝。"
      : "Exact 1923 Kandinsky questionnaire canon: acute triangle in sharp yellow, grounded square in vibrant crimson, infinite circle in serene cobalt."
    : isZh
      ? "实验性反相配色：打破经典对应关系后，视觉重心转向非对称结构张力，适合前卫构成主义演剧海报。"
      : "Experimental inversion: shifting primary hues across elemental forms creates avant-garde Constructivist tension ideal for stage posters.";

  return (
    <div className="bhs-root bhs-rule-grid min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--bhs-rule)",
            borderWidth: "var(--bhs-rule-width)",
            backgroundColor: "var(--bhs-bg-elevated)",
            boxShadow: "var(--bhs-shadow-block)",
          }}
          className="mb-6 flex flex-wrap items-center justify-between gap-4 border p-4 sm:p-5"
        >
          <div className="min-w-0">
            <div className="bhs-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--bhs-red-text)]">
              {isZh
                ? "FORM & FARBE STUDIO · 交互式构成工坊"
                : "FORM & FARBE STUDIO · POSTER COMPOSER"}
            </div>
            <h1 className="bhs-display mt-1 text-2xl font-extrabold uppercase sm:text-3xl">
              {isZh ? "康定斯基原色海报构图台" : "KANDINSKY FORM-COLOR POSTER COMPOSER"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BhsButton size="sm" variant="yellow" onClick={applyCanonical}>
              <BhsIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复康定斯基定论" : "Kandinsky Canon"}</span>
            </BhsButton>
            <BhsButton size="sm" variant="ink" onClick={rotatePermutations}>
              <BhsIcon icon={Shuffle} size="xs" />
              <span>{isZh ? "轮换三原色" : "Cycle Triad"}</span>
            </BhsButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7-column Live Interactive Constructivist Poster Specimen */}
          <section className="min-w-0 lg:col-span-7">
            <BhsPosterBlock
              title={isZh ? "实时展板画幅 · DIN A1" : "LIVE EXHIBITION PLATE · DIN A1"}
              code={`AXIS ${axisAngle}°`}
              accent="ink"
              shadow
            >
              <div
                style={{
                  borderColor: "var(--bhs-rule)",
                  borderWidth: showRules ? "var(--bhs-rule-width)" : "1px",
                  backgroundColor: "var(--bhs-bg)",
                }}
                className={`relative overflow-hidden border ${showHatch ? "bhs-diagonal-stripe" : ""}`}
              >
                {/* Live Poster Top Typographic Band */}
                <div
                  style={{
                    borderBottomColor: "var(--bhs-rule)",
                    borderBottomWidth: showRules ? "var(--bhs-rule-width)" : "1px",
                    backgroundColor: "var(--bhs-bg-elevated)",
                  }}
                  className="flex flex-wrap items-baseline justify-between gap-2 border-b px-4 py-3 sm:px-5"
                >
                  <div className="bhs-display truncate text-2xl font-extrabold tracking-[-0.02em] uppercase sm:text-3xl">
                    {posterTitle || "WERKSTATT 1926"}
                  </div>
                  <div className="bhs-mono text-[10px] font-bold tracking-[0.16em] uppercase text-[var(--bhs-ink-muted)]">
                    {posterSubtitle || "DESSAU · FORM & FARBE"}
                  </div>
                </div>

                {/* Live Interactive SVG Geometric Composition */}
                <div className="relative p-4 sm:p-6">
                  <svg
                    viewBox="0 0 420 300"
                    className="h-auto w-full border-2 border-[var(--bhs-rule)] bg-[var(--bhs-bg-elevated)]"
                    role="img"
                    aria-label={
                      isZh ? "包豪斯实时海报构图预览" : "Live Bauhaus poster composition preview"
                    }
                  >
                    {showRules ? (
                      <>
                        <line
                          x1="150"
                          y1="0"
                          x2="150"
                          y2="300"
                          stroke="var(--bhs-rule)"
                          strokeWidth="2.5"
                        />
                        <line
                          x1="0"
                          y1="204"
                          x2="420"
                          y2="204"
                          stroke="var(--bhs-rule)"
                          strokeWidth="2.5"
                        />
                        <line
                          x1="290"
                          y1="0"
                          x2="290"
                          y2="204"
                          stroke="var(--bhs-rule)"
                          strokeWidth="2.5"
                        />
                      </>
                    ) : null}

                    <g
                      style={{
                        transform: `rotate(${axisAngle}deg)`,
                        transformOrigin: "210px 150px",
                        transition: "transform 280ms cubic-bezier(0.2, 0.9, 0.2, 1)",
                      }}
                    >
                      {layout === "asymmetric" ? (
                        <>
                          {/* Square */}
                          <rect
                            x="24"
                            y="26"
                            width="102"
                            height="102"
                            fill={HUE_META[squareHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          {/* Circle */}
                          <circle
                            cx="220"
                            cy="102"
                            r="56"
                            fill={HUE_META[circleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          {/* Triangle */}
                          <polygon
                            points="355,24 404,180 306,180"
                            fill={HUE_META[triangleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          {/* Structural Black Constructivist Bars */}
                          <rect x="24" y="150" width="102" height="28" fill="var(--bhs-ink)" />
                          <rect x="24" y="226" width="246" height="46" fill="var(--bhs-ink)" />
                          <rect
                            x="290"
                            y="226"
                            width="106"
                            height="46"
                            fill={HUE_META[squareHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                        </>
                      ) : layout === "diagonal" ? (
                        <>
                          <line
                            x1="20"
                            y1="278"
                            x2="395"
                            y2="26"
                            stroke="var(--bhs-rule)"
                            strokeWidth="8"
                          />
                          <rect
                            x="44"
                            y="34"
                            width="94"
                            height="94"
                            fill={HUE_META[squareHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="210"
                            cy="152"
                            r="62"
                            fill={HUE_META[circleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <polygon
                            points="344,112 400,264 288,264"
                            fill={HUE_META[triangleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <rect x="44" y="228" width="142" height="24" fill="var(--bhs-ink)" />
                        </>
                      ) : (
                        <>
                          {/* Monumental Tower */}
                          <rect x="52" y="26" width="76" height="248" fill="var(--bhs-ink)" />
                          <polygon
                            points="212,24 274,118 150,118"
                            fill={HUE_META[triangleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <rect
                            x="156"
                            y="128"
                            width="112"
                            height="64"
                            fill={HUE_META[squareHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <circle
                            cx="340"
                            cy="150"
                            r="56"
                            fill={HUE_META[circleHue].fill}
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                          <rect
                            x="156"
                            y="218"
                            width="234"
                            height="56"
                            fill="var(--bhs-bg-surface)"
                            stroke="var(--bhs-rule)"
                            strokeWidth="2.5"
                          />
                        </>
                      )}
                    </g>
                  </svg>

                  {/* Live Color-Proportion Footer Strip */}
                  <div className="mt-4 grid grid-cols-3 border-2 border-[var(--bhs-rule)]">
                    {[
                      { shape: isZh ? "三角 △" : "TRIANGLE △", hue: triangleHue },
                      { shape: isZh ? "正方 □" : "SQUARE □", hue: squareHue },
                      { shape: isZh ? "正圆 ○" : "CIRCLE ○", hue: circleHue },
                    ].map((entry, i) => (
                      <div
                        key={entry.shape}
                        style={{
                          backgroundColor: HUE_META[entry.hue].fill,
                          color: HUE_META[entry.hue].ink,
                          borderLeftWidth: i > 0 ? "2px" : "0px",
                          borderLeftColor: "var(--bhs-rule)",
                        }}
                        className="px-2.5 py-2 text-center"
                      >
                        <div className="bhs-mono text-[10px] font-bold">{entry.shape}</div>
                        <div className="bhs-mono text-[9px] opacity-90">
                          {HUE_META[entry.hue].hex}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Curatorial Proportion Critique */}
              <div
                style={{
                  borderColor: "var(--bhs-rule)",
                  backgroundColor: "var(--bhs-bg-surface)",
                }}
                className="mt-4 border-2 p-3.5"
              >
                <div className="mb-1 flex items-center justify-between gap-2">
                  <span className="bhs-mono inline-flex items-center gap-1.5 text-[10px] font-bold uppercase text-[var(--bhs-blue-text)]">
                    <BhsIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "构成评析" : "PROPORTION CRITIQUE"}</span>
                  </span>
                  <BhsBadge variant={isCanonicalKandinsky ? "yellow" : "red"} shape="circle">
                    {isCanonicalKandinsky
                      ? isZh
                        ? "经典定论"
                        : "CANONICAL"
                      : isZh
                        ? "实验变体"
                        : "VARIANT"}
                  </BhsBadge>
                </div>
                <p className="text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                  {critiqueNote}
                </p>
              </div>
            </BhsPosterBlock>
          </section>

          {/* Right 5-column Constructivist Control Panel */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <BhsPosterBlock
              title={isZh ? "形色对应分配 · KANDINSKY" : "FORM-COLOR ASSIGNMENT"}
              code="3 PRIMARIES"
              accent="red"
              shadow
            >
              <div className="space-y-4">
                {[
                  {
                    label: isZh ? "三角形 · TRIANGLE" : "TRIANGLE (ACUTE)",
                    current: triangleHue,
                    set: setTriangleHue,
                  },
                  {
                    label: isZh ? "正方形 · SQUARE" : "SQUARE (STATIC)",
                    current: squareHue,
                    set: setSquareHue,
                  },
                  {
                    label: isZh ? "正圆形 · CIRCLE" : "CIRCLE (INFINITE)",
                    current: circleHue,
                    set: setCircleHue,
                  },
                ].map((row) => (
                  <div key={row.label} className="min-w-0">
                    <div className="bhs-mono mb-2 text-[11px] font-bold tracking-[0.1em] uppercase text-[var(--bhs-ink)]">
                      {row.label}
                    </div>
                    <div className="grid grid-cols-3 gap-2">
                      {hueCycle.map((h) => (
                        <BhsButton
                          key={h}
                          size="sm"
                          variant={row.current === h ? h : "outline"}
                          onClick={() => row.set(h)}
                        >
                          <span>{isZh ? HUE_META[h].zh : HUE_META[h].en}</span>
                        </BhsButton>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </BhsPosterBlock>

            <BhsPosterBlock
              title={isZh ? "版式骨架与排印轴线" : "LAYOUT SKELETON & AXIS"}
              code="2.5PX GRID"
              accent="blue"
              shadow
            >
              <div className="space-y-4">
                <div>
                  <div className="bhs-mono mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--bhs-ink)]">
                    <BhsIcon icon={Grid2x2} size="xs" />
                    <span>{isZh ? "构成版式" : "COMPOSITION MODE"}</span>
                  </div>
                  <BhsModularTabs
                    accent="blue"
                    value={layout}
                    onChange={setLayout}
                    items={[
                      { value: "asymmetric", label: isZh ? "非对称" : "Asym" },
                      { value: "diagonal", label: isZh ? "斜轴" : "Diag" },
                      { value: "tower", label: isZh ? "塔柱" : "Tower" },
                    ]}
                  />
                </div>

                <div>
                  <div className="bhs-mono mb-1.5 inline-flex items-center gap-1.5 text-[11px] font-bold uppercase text-[var(--bhs-ink)]">
                    <BhsIcon icon={Compass} size="xs" />
                    <span>{isZh ? "构成主义倾角" : "CONSTRUCTIVIST AXIS"}</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {([0, -12, 12] as const).map((deg) => (
                      <BhsButton
                        key={deg}
                        size="sm"
                        variant={axisAngle === deg ? "ink" : "outline"}
                        onClick={() => setAxisAngle(deg)}
                      >
                        <span>{deg === 0 ? "0° ORTHO" : `${deg > 0 ? "+" : ""}${deg}°`}</span>
                      </BhsButton>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 border-t-2 border-[var(--bhs-rule-subtle)] pt-3.5">
                  <BhsInput
                    label={isZh ? "海报主标题" : "POSTER HEADLINE"}
                    value={posterTitle}
                    onChange={(e) => setPosterTitle(e.target.value)}
                    maxLength={24}
                  />
                  <BhsInput
                    label={isZh ? "副标元数据" : "EXHIBITION SUBLINE"}
                    mono
                    value={posterSubtitle}
                    onChange={(e) => setPosterSubtitle(e.target.value)}
                    maxLength={32}
                  />
                </div>

                <div className="space-y-3 border-t-2 border-[var(--bhs-rule-subtle)] pt-3.5">
                  <BhsSwitch
                    checked={showRules}
                    onChange={setShowRules}
                    accent="red"
                    label={isZh ? "2.5px 纯黑结构分割线" : "2.5px Structural Dividing Rules"}
                  />
                  <BhsSwitch
                    checked={showHatch}
                    onChange={setShowHatch}
                    accent="yellow"
                    label={isZh ? "45° 版画斜线底纹" : "45° Printmaking Hatch Overlay"}
                  />
                </div>

                <div className="bhs-mono flex items-center gap-1.5 text-[10px] text-[var(--bhs-ink-muted)]">
                  <BhsIcon icon={SlidersHorizontal} size="xs" />
                  <span>
                    {isZh
                      ? "所有色块遵循零圆角与正圆几何规范。"
                      : "All geometry maintains strict 0px / 9999px purity."}
                  </span>
                </div>
              </div>
            </BhsPosterBlock>
          </aside>
        </div>
      </div>
    </div>
  );
}
