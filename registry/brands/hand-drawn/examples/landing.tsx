import * as React from "react";
import { ArrowRight, CheckCircle2, Edit3, Highlighter, Sparkles } from "lucide-react";
import {
  HIGHLIGHTER_TOKENS,
  SketchArrow,
  SketchButton,
  SketchDoodle,
  SketchHighlight,
  SketchIcon,
  SketchMark,
  SketchPaperSurface,
  SketchPaperSwitcher,
  SketchStickyNote,
  SketchUnderline,
  type HighlighterColor,
  type PaperMode,
  type SketchDoodleKind,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FlowStep {
  id: string;
  stepNum: string;
  doodle: SketchDoodleKind;
  color: HighlighterColor;
  title: { zh: string; en: string };
  short: { zh: string; en: string };
  note: { zh: string; en: string };
}

const FLOW_STEPS: FlowStep[] = [
  {
    id: "spark",
    stepNum: "01",
    doodle: "lightbulb",
    color: "yellow",
    title: { zh: "随手记灵感", en: "Catch the Spark" },
    short: { zh: "打开点阵纸，想到什么先涂两笔", en: "Open dot-grid paper and jot rough ideas" },
    note: {
      zh: "不必从对齐像素开始！先画一个歪歪扭扭的方框，写下核心问题，让思维自由流动。",
      en: "Skip pixel alignment! Draw one crooked box, scribble the core question, and let ideas breathe.",
    },
  },
  {
    id: "wire",
    stepNum: "02",
    doodle: "spiral",
    color: "sky",
    title: { zh: "手绘连线草图", en: "Sketch the Flow" },
    short: { zh: "弯折箭头串联页面与状态", en: "Connect states with sketchy curved arrows" },
    note: {
      zh: "团队看到手绘箭头时，更愿意大胆提出修改建议，因为草图天然传递「欢迎共创」的信号。",
      en: "Teammates give braver feedback on hand-drawn flows—imperfection signals everything is still open to co-create.",
    },
  },
  {
    id: "mark",
    stepNum: "03",
    doodle: "star",
    color: "coral",
    title: { zh: "荧光笔划重点", en: "Highlight Priorities" },
    short: { zh: "黄油黄、薄荷绿、珊瑚粉快速分层", en: "Swipe butter, mint, and coral to mark focus" },
    note: {
      zh: "四支马克笔就能解决 90% 的优先级标注：黄油黄标点子、珊瑚粉标风险、薄荷绿标已确认。",
      en: "Four marker swatches settle 90% of prioritization: butter for ideas, coral for risks, mint for greenlit items.",
    },
  },
  {
    id: "ship",
    stepNum: "04",
    doodle: "check-loop",
    color: "mint",
    title: { zh: "勾销并交付", en: "Tick & Ship It" },
    short: { zh: "把贴好的便签逐张勾掉，开心发布", en: "Check off taped stickies and ship joyfully" },
    note: {
      zh: "从草图到落地，始终保留亲切的手作温度，告别冰冷刻板的模板味。",
      en: "Carry that warm indie studio energy all the way to launch—zero sterile corporate boilerplate.",
    },
  },
];

export default function HandDrawnLanding({
  locale = "zh",
}: {
  locale?: LandingLocale;
}) {
  const isZh = locale === "zh";
  const [paper, setPaper] = React.useState<PaperMode>("dots");
  const [accentColor, setAccentColor] = React.useState<HighlighterColor>("yellow");
  const [activeStepId, setActiveStepId] = React.useState<string>("spark");

  const activeStep = FLOW_STEPS.find((s) => s.id === activeStepId) ?? FLOW_STEPS[0];
  const colorList: HighlighterColor[] = ["yellow", "mint", "coral", "sky"];

  return (
    <SketchPaperSurface paper={paper}>
      <div className="mx-auto max-w-[1180px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Top Indie Notebook Header */}
        <header
          style={{
            backgroundColor: "var(--skt-bg-elevated)",
            boxShadow: "var(--skt-shadow-sm)",
          }}
          className="skt-wobble-neat mb-10 flex flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-5"
        >
          <div className="flex items-center gap-2.5">
            <SketchMark className="h-7 w-7" />
            <div>
              <span className="skt-display text-lg font-bold text-[var(--skt-ink)]">
                DoodlePad
              </span>
              <span className="skt-hand ml-2 text-xs text-[var(--skt-ink-muted)]">
                {isZh ? "独立手绘笔记本" : "Indie Sketchbook"}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Highlighter Switcher */}
            <div className="flex items-center gap-1.5">
              <SketchIcon icon={Highlighter} size="xs" className="text-[var(--skt-ink-muted)]" />
              {colorList.map((c) => {
                const tok = HIGHLIGHTER_TOKENS[c];
                const selected = accentColor === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setAccentColor(c)}
                    aria-label={isZh ? `选择${tok.labelZh}荧光笔` : `Select ${tok.labelEn} highlighter`}
                    style={{
                      backgroundColor: tok.dot,
                      borderColor: "var(--skt-stroke)",
                      transform: selected ? "scale(1.18)" : "scale(1)",
                    }}
                    className="skt-bounce h-5 w-5 cursor-pointer rounded-full border-2"
                  />
                );
              })}
            </div>

            <SketchPaperSwitcher value={paper} onChange={setPaper} locale={locale} />
          </div>
        </header>

        {/* Hero Section */}
        <section className="mb-14 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <SketchHighlight color={accentColor}>
                {isZh ? "✨ 有温度的手绘工作台" : "✨ Warm Human-Crafted Canvas"}
              </SketchHighlight>
              <span className="skt-hand text-sm text-[var(--skt-ink-muted)]">
                {isZh ? "像在奶油点阵本上思考一样自由" : "Feels just like sketching on warm cream paper"}
              </span>
            </div>

            <h1 className="skt-display text-[clamp(2.15rem,5.5vw,3.9rem)] leading-[1.12] font-bold text-[var(--skt-ink)]">
              {isZh ? (
                <>
                  把绝妙点子画在{" "}
                  <span className="relative inline-block">
                    <SketchHighlight color={accentColor}>草稿纸上</SketchHighlight>
                    <SketchUnderline
                      color="var(--skt-stroke)"
                      className="mt-0.5 h-2.5 w-full"
                    />
                  </span>
                  ，而不是困在冰冷表格里
                </>
              ) : (
                <>
                  Think out loud on{" "}
                  <span className="relative inline-block">
                    <SketchHighlight color={accentColor}>sketch paper</SketchHighlight>
                    <SketchUnderline
                      color="var(--skt-stroke)"
                      className="mt-0.5 h-2.5 w-full"
                    />
                  </span>
                  , not rigid spreadsheets
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[54ch] text-base leading-[1.8] text-[var(--skt-ink-secondary)]">
              {isZh
                ? "用抖动手绘边框、可切换点阵/方格底纹、四支荧光马克笔与和纸胶带便签，把架构图、读书笔记与灵感白板变成人人愿意动笔的温暖空间。"
                : "Combine wobbly fineliner boxes, dot-grid or graph sheets, four highlighter swatches, and masking-tape stickies to turn diagrams and study notes into inviting creative spaces."}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <SketchButton
                variant={accentColor}
                onClick={() => {
                  const idx = FLOW_STEPS.findIndex((s) => s.id === activeStepId);
                  setActiveStepId(FLOW_STEPS[(idx + 1) % FLOW_STEPS.length].id);
                }}
              >
                <SketchIcon icon={Edit3} size="sm" />
                <span>{isZh ? "步进查看手绘流程" : "Step Through Sketch Flow"}</span>
                <SketchIcon icon={ArrowRight} size="sm" />
              </SketchButton>
              <SketchButton
                variant="paper"
                onClick={() =>
                  setPaper((p) => (p === "dots" ? "grid" : p === "grid" ? "plain" : "dots"))
                }
              >
                <SketchIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "换一种稿纸底纹" : "Flip Paper Texture"}</span>
              </SketchButton>
            </div>
          </div>

          {/* Right: Live Annotated Sticky Hero Card */}
          <div className="min-w-0 lg:col-span-5">
            <SketchStickyNote
              color={accentColor}
              tilt="1.5deg"
              title={
                <span className="flex items-center justify-between gap-2">
                  <span>{isZh ? "手账小贴士 #42" : "Notebook Tip #42"}</span>
                  <SketchDoodle kind={activeStep.doodle} className="h-7 w-7" />
                </span>
              }
              footer={
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="skt-mono">
                    STEP {activeStep.stepNum} / 04
                  </span>
                  <span className="skt-hand font-bold">
                    {isZh ? "点击下方流程图节点联动 ↘" : "Click flow nodes below ↘"}
                  </span>
                </div>
              }
            >
              <div className="skt-display mb-1 text-base font-bold">
                {isZh ? activeStep.title.zh : activeStep.title.en}
              </div>
              <p className="text-sm leading-relaxed">
                {isZh ? activeStep.note.zh : activeStep.note.en}
              </p>
            </SketchStickyNote>
          </div>
        </section>

        {/* Interactive Sketchy Flow Diagram */}
        <section
          style={{
            backgroundColor: "var(--skt-bg-elevated)",
            boxShadow: "var(--skt-shadow)",
          }}
          className="skt-wobble mb-14 p-5 sm:p-7"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <SketchDoodle kind="sparkle" className="h-6 w-6" />
                <h2 className="skt-display text-xl font-bold sm:text-2xl">
                  {isZh ? "可交互手绘灵感流程图" : "Interactive Sketchy Flow Diagram"}
                </h2>
              </div>
              <p className="skt-hand mt-1 text-sm text-[var(--skt-ink-muted)]">
                {isZh
                  ? "点击任意手绘方框，点亮对应节点并更新右上角胶带便签说明"
                  : "Click any wobbly diagram node to highlight its step and update the sticky note above"}
              </p>
            </div>
            <span className="skt-mono text-xs text-[var(--skt-ink-muted)]">
              NODE: {activeStep.stepNum} · {activeStep.id.toUpperCase()}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {FLOW_STEPS.map((step, idx) => {
              const selected = step.id === activeStepId;
              const tok = HIGHLIGHTER_TOKENS[step.color];
              return (
                <div key={step.id} className="min-w-0 flex flex-col items-stretch">
                  <button
                    type="button"
                    onClick={() => setActiveStepId(step.id)}
                    style={{
                      backgroundColor: selected ? tok.bg : "var(--skt-bg-surface)",
                      color: selected ? tok.ink : "var(--skt-ink)",
                      boxShadow: selected ? "var(--skt-shadow)" : "var(--skt-shadow-sm)",
                      transform: selected ? "translateY(-3px) rotate(-0.8deg)" : "none",
                    }}
                    className="skt-wobble-alt skt-bounce flex h-full w-full cursor-pointer flex-col items-start p-4 text-left"
                  >
                    <div className="mb-2 flex w-full items-center justify-between gap-2">
                      <span className="skt-mono text-xs font-bold">{step.stepNum}</span>
                      <SketchDoodle kind={step.doodle} className="h-7 w-7" />
                    </div>
                    <div className="skt-display text-base font-bold">
                      {isZh ? step.title.zh : step.title.en}
                    </div>
                    <p className="mt-1.5 text-xs leading-relaxed opacity-90">
                      {isZh ? step.short.zh : step.short.en}
                    </p>
                    {selected ? (
                      <div className="mt-3 inline-flex items-center gap-1 text-xs font-bold">
                        <SketchIcon icon={CheckCircle2} size="xs" />
                        <span className="skt-hand">{isZh ? "当前聚焦" : "Active Node"}</span>
                      </div>
                    ) : null}
                  </button>
                  {idx < FLOW_STEPS.length - 1 ? (
                    <div className="my-1 flex justify-center lg:hidden">
                      <SketchArrow direction="down" className="h-6 w-6" />
                    </div>
                  ) : null}
                </div>
              );
            })}
          </div>

          {/* Desktop sketchy curved connector row */}
          <div className="mt-4 hidden items-center justify-around lg:flex" aria-hidden="true">
            <SketchArrow direction="curved" className="h-7 w-20" />
            <SketchArrow direction="right" className="h-6 w-20" />
            <SketchArrow direction="curved" className="h-7 w-20" />
          </div>
        </section>

        {/* Three Taped Masking-Tape Feature Sticky Notes */}
        <section>
          <div className="mb-6 flex flex-wrap items-center justify-between gap-2">
            <h2 className="skt-display text-xl font-bold sm:text-2xl">
              {isZh ? "为什么大家爱上手绘界面？" : "Why Teams Love Hand-Drawn Interfaces"}
            </h2>
            <span className="skt-hand text-sm text-[var(--skt-ink-muted)]">
              {isZh ? "悬停便签试试看轻轻扶正的效果" : "Hover any sticky note to gently straighten it"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            <SketchStickyNote
              color="mint"
              tilt="-1.5deg"
              title={isZh ? "零压迫感的共创氛围" : "Zero-Pressure Co-Creation"}
            >
              {isZh
                ? "微颤的 2px 手绘边界天然消除完美主义焦虑，让产品经理、工程师与设计师愿意在同一块白板上涂画。"
                : "Wobbly 2px borders dissolve perfection anxiety so designers, engineers, and writers sketch side by side."}
            </SketchStickyNote>

            <SketchStickyNote
              color="coral"
              tilt="1.5deg"
              title={isZh ? "浅色手账 × 深色黑板" : "Cream Paper × Dark Chalkboard"}
            >
              {isZh
                ? "日光下是温润的 #fcfaf2 点阵奶油纸，夜读时一键切换 #1c1e24 石板黑板与柔和粉笔荧光色。"
                : "Warm #fcfaf2 dot-grid paper by day, switching effortlessly to #1c1e24 slate chalkboard and soft chalk ink at night."}
            </SketchStickyNote>

            <SketchStickyNote
              color="sky"
              tilt="-1deg"
              title={isZh ? "纯代码轻量化手绘工艺" : "Pure CSS & Clean-Room SVG"}
            >
              {isZh
                ? "无须沉重位图纹理，用双轴不规则圆角、CSS 点阵渐变与轻量 SVG 箭头即可实现丝滑响应。"
                : "No bloated raster textures—pure dual-axis border radii, CSS paper grids, and crisp vector arrows stay feather-light."}
            </SketchStickyNote>
          </div>
        </section>
      </div>
    </SketchPaperSurface>
  );
}
