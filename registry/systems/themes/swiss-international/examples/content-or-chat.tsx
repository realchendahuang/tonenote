import { AlignLeft, BookOpen, Grid, Layers } from "lucide-react";
import * as React from "react";
import {
  SwissButton,
  SwissCallout,
  SwissGeometricAnchor,
  SwissGridOverlay,
  SwissIcon,
  SwissIndexBadge,
  SwissSegmentedTabs,
} from "../primitives";

type MonographLocale = "zh" | "en";
type ChapterId = "01" | "02" | "03";

interface MarginaliaNote {
  id: string;
  refNo: string;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
}

interface ChapterData {
  id: ChapterId;
  label: { zh: string; en: string };
  heading: { zh: string; en: string };
  standfirst: { zh: string; en: string };
  paragraphs: {
    zh: string;
    en: string;
    noteId?: string;
    refNo?: string;
  }[];
  notes: MarginaliaNote[];
}

const CHAPTERS: Record<ChapterId, ChapterData> = {
  "01": {
    id: "01",
    label: { zh: "01 数学比例", en: "01 PROPORTION" },
    heading: {
      zh: "客观栅格如何消除排版的任意性",
      en: "How Objective Grids Eliminate Arbitrary Layout",
    },
    standfirst: {
      zh: "当界面放弃了装饰性阴影与圆角容器，唯一能够支撑视觉信任的骨架便是可推导的 12 栏数学比例。",
      en: "Once an interface abandons decorative shadows and rounded cards, derivable 12-column mathematical proportion becomes the sole carrier of trust.",
    },
    paragraphs: [
      {
        zh: "瑞士国际主义排印运动在 1950 年代末确立了一条核心原则：设计师不是个人风格的炫耀者，而是客观信息的建筑师。通过预先构建的等宽列与固定栏间距，文字、图表与留白获得了共同的度量衡。",
        en: "The Swiss International Typographic movement established a clear mandate in the late 1950s: the designer is not a decorator, but an objective architect of information. Equal columns and fixed gutters give prose, tables, and silence a single unit of measure.",
        noteId: "n1",
        refNo: "[01]",
      },
      {
        zh: "相比静态居中对称，5:7 或 3:6:3 的非对称分割能够创造方向感与阅读张力。窄栏承载编号索引与边注，宽栏专注连续正文，令读者在扫视与深读两种节奏间零成本切换。",
        en: "Unlike passive centered symmetry, asymmetrical 5:7 or 3:6:3 splits create directional momentum. Narrow columns hold tabular indices and marginalia while primary columns preserve uninterrupted reading rhythm.",
        noteId: "n2",
        refNo: "[02]",
      },
      {
        zh: "在当代数字产品中，这意味着界面无需借助半透明玻璃或厚重阴影区分层级——一条 2px 的纯黑水平标尺与明确的字阶跳跃，其识别效率远高于层叠浮层。",
        en: "In modern software, this removes the need for translucent glass or floating shadows: a single 2px ink rule paired with decisive typographic scale separates hierarchy faster than stacked layers.",
      },
    ],
    notes: [
      {
        id: "n1",
        refNo: "[01]",
        title: { zh: "DIN √2 比例基准", en: "DIN √2 Ratio Anchor" },
        body: {
          zh: "1:1.414 纸张比例确保对折后长宽比恒定，启发了现代模块化响应式列宽体系。",
          en: "The 1:1.414 DIN sheet preserves aspect ratio on every fold, inspiring modular responsive columns.",
        },
      },
      {
        id: "n2",
        refNo: "[02]",
        title: { zh: "齐左不齐右 (Flush-Left)", en: "Flush-Left Rag-Right" },
        body: {
          zh: "保持单词间距恒定，避免两端对齐产生的「文字河流」空洞，显著提升长文扫读速度。",
          en: "Maintains even word spacing and eliminates justified rivers, accelerating long-form scanning.",
        },
      },
    ],
  },
  "02": {
    id: "02",
    label: { zh: "02 无衬线字阶", en: "02 TYPOGRAPHY" },
    heading: {
      zh: "紧字距展示标题与等宽元数据轨",
      en: "Tight-Tracked Display & Tabular Metadata Rails",
    },
    standfirst: {
      zh: "无衬线字体在负字距与大字号下展现出雕塑般的建筑块面，而等宽数字则锁死所有纵向视觉参考线。",
      en: "Neo-grotesque letterforms gain architectural mass at tight negative tracking, while tabular monospace numerals lock vertical scanning columns.",
    },
    paragraphs: [
      {
        zh: "将超大展示标题收紧至 -0.04em 并将行高压缩至 0.94，文字不再只是待阅读的语句，而是直接构成版面的黑色墨块。这种强烈的黑度对比允许背景留出大片呼吸空间。",
        en: "Pulling monumental display headlines to -0.04em tracking and 0.94 leading transforms typography into a solid ink slab, letting vast archival paper margins breathe around it.",
        noteId: "n3",
        refNo: "[03]",
      },
      {
        zh: "在中英文混排语境下，标题保持稳健的 700–900 字重并适度放宽行高至 1.08–1.24；正文则稳定在 15px / 1.72 行距，防止方块汉字出现垂直拥挤。",
        en: "In bilingual CJK + Latin editions, bold 700–900 headings relax slightly to 1.08–1.24 leading while body prose stays at 15px / 1.72 so ideographs never collide vertically.",
        noteId: "n4",
        refNo: "[04]",
      },
    ],
    notes: [
      {
        id: "n3",
        refNo: "[03]",
        title: { zh: "字阶跳跃定律", en: "Scale Jump Rule" },
        body: {
          zh: "避免使用相近的 18px 与 20px 制造模糊层级；在瑞士版面中，标题字号通常至少为正文的 2.5 倍。",
          en: "Avoid timid 18px vs 20px steps; Swiss hierarchy jumps cleanly by at least 2.5× from prose to display.",
        },
      },
      {
        id: "n4",
        refNo: "[04]",
        title: { zh: "等宽数字对齐", en: "Tabular Numerals" },
        body: {
          zh: "所有编号、坐标、尺寸与日期均强制启用 font-variant-numeric: tabular-nums。",
          en: "All catalog numbers, coordinates, dimensions, and dates enforce font-variant-numeric: tabular-nums.",
        },
      },
    ],
  },
  "03": {
    id: "03",
    label: { zh: "03 非对称张力", en: "03 ASYMMETRY" },
    heading: {
      zh: "国际信号红与包豪斯几何锚点的克制用法",
      en: "Restrained Signal Red & Bauhaus Structural Anchors",
    },
    standfirst: {
      zh: "色彩不是氛围灯，而是精准的交通信号：全版 90% 归于纸与墨，仅留 2%–4% 交付信号红。",
      en: "Color is not ambient mood lighting—it is traffic signaling: 90% paper and ink, leaving 2–4% for Signal Red.",
    },
    paragraphs: [
      {
        zh: "当整个阅读表面维持绝对的纯黑油墨与档案纸底色时，哪怕一块 8×8px 的国际信号红（#e10600）索引方章，也能在 50 毫秒内捕获视线焦点，无需依赖发光或动效。",
        en: "When an entire sheet maintains pure ink on archival paper, even an 8×8px International Signal Red (#e10600) index stamp captures visual focus within 50 milliseconds—without glows or animations.",
        noteId: "n5",
        refNo: "[05]",
      },
      {
        zh: "包豪斯钴蓝与赭黄只出现在结构化几何版画、图例分类与校准标尺中，绝不染指长段正文或按钮渐变背景。",
        en: "Bauhaus Cobalt and Ochre appear strictly inside geometric anchor plates, diagram keys, and metric markers—never washing across prose or gradient buttons.",
      },
    ],
    notes: [
      {
        id: "n5",
        refNo: "[05]",
        title: { zh: "暗底展板反印", en: "Charcoal Plate Print" },
        body: {
          zh: "夜间展厅的反白印版采用高亮朱红搭配深炭黑底纸，使远距离导视标牌依然锐利清晰。",
          en: "Evening exhibition plates pair luminous vermilion ink over deep charcoal stock so gallery wayfinding remains sharp at distance.",
        },
      },
    ],
  },
};

export default function SwissMonographExample({ locale = "zh" }: { locale?: MonographLocale }) {
  const isZh = locale === "zh";
  const [chapterId, setChapterId] = React.useState<ChapterId>("01");
  const [activeNoteId, setActiveNoteId] = React.useState<string>("n1");
  const [baselineOn, setBaselineOn] = React.useState(false);
  const [gridOn, setGridOn] = React.useState(false);
  const [specimenMode, setSpecimenMode] = React.useState<"asym" | "sym">("asym");

  const chapter = CHAPTERS[chapterId];

  React.useEffect(() => {
    if (chapter.notes[0]) {
      setActiveNoteId(chapter.notes[0].id);
    }
  }, [chapterId, chapter.notes]);

  return (
    <div className="sws-root relative min-h-full w-full overflow-x-hidden">
      <SwissGridOverlay visible={gridOn} columns={12} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-6 sm:px-6">
        {/* Monograph Masthead */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-b-2 py-4"
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <SwissIndexBadge index="MONOGRAPH 04" tone="red" />
            <span className="sws-mono text-xs font-bold uppercase tracking-[0.08em]">
              {isZh ? "论客观栅格与视觉秩序" : "ON OBJECTIVE GRIDS & VISUAL CLARITY"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <SwissButton
              size="sm"
              variant={baselineOn ? "ink" : "outline"}
              onClick={() => setBaselineOn((v) => !v)}
            >
              <SwissIcon icon={AlignLeft} size="xs" />
              <span>
                {baselineOn
                  ? isZh
                    ? "基线格: 开"
                    : "BASELINE: ON"
                  : isZh
                    ? "基线格: 关"
                    : "BASELINE: OFF"}
              </span>
            </SwissButton>
            <SwissButton
              size="sm"
              variant={gridOn ? "signal" : "outline"}
              onClick={() => setGridOn((v) => !v)}
            >
              <SwissIcon icon={Grid} size="xs" />
              <span>{gridOn ? "12-COL: ON" : "12-COL: OFF"}</span>
            </SwissButton>
          </div>
        </header>

        {/* Asymmetrical 3 : 6 : 3 Monograph Layout */}
        <div
          style={{ borderColor: "var(--sws-rule)" }}
          className="grid grid-cols-1 border-b-2 pb-10 lg:grid-cols-12"
        >
          {/* Left 3-Col Chapter Index Rail */}
          <aside
            style={{ borderColor: "var(--sws-rule)" }}
            className="min-w-0 border-b pb-6 lg:col-span-3 lg:border-r lg:border-b-0 lg:pr-5 lg:pb-0"
          >
            <div className="sws-mono mb-3 flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--sws-ink-muted)]">
              <SwissIcon icon={BookOpen} size="xs" />
              <span>{isZh ? "章节索引" : "CHAPTER INDEX"}</span>
            </div>

            <nav className="flex flex-col gap-1.5">
              {(["01", "02", "03"] as ChapterId[]).map((id) => {
                const ch = CHAPTERS[id];
                const active = id === chapterId;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setChapterId(id)}
                    style={{
                      backgroundColor: active ? "var(--sws-ink)" : "transparent",
                      color: active ? "var(--sws-bg)" : "var(--sws-ink)",
                      borderColor: active ? "var(--sws-ink)" : "var(--sws-rule-subtle)",
                    }}
                    className="sws-snap sws-mono flex cursor-pointer items-center justify-between border px-3 py-2.5 text-left text-xs font-semibold uppercase"
                  >
                    <span>{ch.label[locale]}</span>
                    {active ? (
                      <span
                        style={{ backgroundColor: "var(--sws-red)" }}
                        className="h-2 w-2 shrink-0"
                      />
                    ) : null}
                  </button>
                );
              })}
            </nav>

            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-surface)",
              }}
              className="mt-6 border p-4"
            >
              <div className="sws-mono text-[10px] font-bold uppercase text-[var(--sws-ink-muted)]">
                {isZh ? "排印计量" : "MEASURE METRICS"}
              </div>
              <dl className="sws-mono mt-2 space-y-1.5 text-[11px]">
                <div className="flex justify-between">
                  <dt className="text-[var(--sws-ink-muted)]">COLUMN</dt>
                  <dd className="font-bold">3 : 6 : 3</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--sws-ink-muted)]">MEASURE</dt>
                  <dd className="font-bold">60 CH</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-[var(--sws-ink-muted)]">LEADING</dt>
                  <dd className="font-bold">28 PX</dd>
                </div>
              </dl>
            </div>
          </aside>

          {/* Center 6-Col Long-Form Reading Column */}
          <article
            style={{ borderColor: "var(--sws-rule)" }}
            className={`min-w-0 py-6 lg:col-span-6 lg:border-r lg:px-7 lg:py-0 ${
              baselineOn ? "sws-baseline-grid" : ""
            }`}
          >
            <div className="mb-3 flex items-center gap-2">
              <SwissIndexBadge index={`CH. ${chapter.id}`} tone="ink" />
              <span className="sws-mono text-[11px] uppercase text-[var(--sws-ink-muted)]">
                {isZh ? "齐左不齐右 · 客观正文栏" : "FLUSH-LEFT RAG-RIGHT · ESSAY COLUMN"}
              </span>
            </div>

            <h1 className="sws-display text-[clamp(1.75rem,4vw,2.75rem)] font-black leading-[1.06] tracking-[-0.03em]">
              {chapter.heading[locale]}
            </h1>

            <p
              style={{ borderColor: "var(--sws-red)" }}
              className="mt-5 border-l-4 pl-4 text-base font-semibold leading-relaxed text-[var(--sws-ink)]"
            >
              {chapter.standfirst[locale]}
            </p>

            <div className="mt-6 space-y-5">
              {chapter.paragraphs.map((p, idx) => (
                <p key={idx} className="text-[15px] leading-[1.75] text-[var(--sws-ink-secondary)]">
                  {p[locale]}
                  {p.noteId && p.refNo ? (
                    <button
                      type="button"
                      onClick={() => setActiveNoteId(p.noteId!)}
                      style={{
                        backgroundColor:
                          activeNoteId === p.noteId ? "var(--sws-red)" : "var(--sws-bg-surface)",
                        color: activeNoteId === p.noteId ? "var(--sws-red-ink)" : "var(--sws-red)",
                        borderColor: "var(--sws-red)",
                      }}
                      className="sws-snap sws-mono ml-1.5 inline-flex cursor-pointer items-center border px-1 py-0 text-[10px] font-bold align-baseline"
                    >
                      {p.refNo}
                    </button>
                  ) : null}
                </p>
              ))}
            </div>

            {/* Interactive Specimen Callout inside Essay */}
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-elevated)",
              }}
              className="mt-8 border-2 p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <SwissIcon icon={Layers} size="xs" />
                  <span className="sws-mono text-[11px] font-bold uppercase">
                    {isZh ? "图版 01 · 非对称与对称构图对比" : "FIG. 01 · ASYMMETRY VS SYMMETRY"}
                  </span>
                </div>
                <SwissSegmentedTabs
                  value={specimenMode}
                  onChange={(v) => setSpecimenMode(v as "asym" | "sym")}
                  options={[
                    { value: "asym", label: isZh ? "非对称 3:9" : "ASYM 3:9" },
                    { value: "sym", label: isZh ? "居中对称" : "CENTERED" },
                  ]}
                />
              </div>

              <div
                style={{
                  borderColor: "var(--sws-rule)",
                  backgroundColor: "var(--sws-bg-surface)",
                }}
                className="grid grid-cols-12 border p-4"
              >
                {specimenMode === "asym" ? (
                  <>
                    <div className="col-span-4 flex flex-col justify-between pr-3">
                      <SwissGeometricAnchor kind="quarter-arc" className="h-14 w-14" />
                      <span className="sws-mono mt-2 text-[10px] font-bold text-[var(--sws-red)]">
                        AXIS 01
                      </span>
                    </div>
                    <div
                      style={{ borderColor: "var(--sws-rule)" }}
                      className="col-span-8 border-l pl-3 text-left"
                    >
                      <div className="text-sm font-black uppercase tracking-[-0.02em]">
                        {isZh ? "瑞士非对称张力" : "SWISS ASYMMETRIC TENSION"}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[var(--sws-ink-secondary)]">
                        {isZh
                          ? "视觉重心明确锚定于左轴，信息扫读路径笔直无折返。"
                          : "Weight locks decisively onto the left axis; eye travel remains direct."}
                      </p>
                    </div>
                  </>
                ) : (
                  <div className="col-span-12 flex flex-col items-center text-center">
                    <SwissGeometricAnchor kind="signal-target" className="h-14 w-14" />
                    <div className="mt-2 text-sm font-bold">
                      {isZh ? "传统静态居中" : "Passive Centered Balance"}
                    </div>
                    <p className="mt-1 max-w-[36ch] text-xs text-[var(--sws-ink-muted)]">
                      {isZh
                        ? "左右等距留白削弱了结构方向性，长段文字易失去锚点。"
                        : "Equal margins flatten directional hierarchy and weaken scan anchors."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </article>

          {/* Right 3-Col Linked Marginalia Rail */}
          <aside className="min-w-0 pt-6 lg:col-span-3 lg:pt-0 lg:pl-5">
            <div className="sws-mono mb-3 text-[10px] font-bold uppercase tracking-[0.1em] text-[var(--sws-ink-muted)]">
              {isZh ? "联动边注 (点击正文编号高亮)" : "LINKED MARGINALIA (CLICK INLINE REFS)"}
            </div>

            <div className="space-y-3">
              {chapter.notes.map((note) => {
                const active = note.id === activeNoteId;
                return (
                  <button
                    key={note.id}
                    type="button"
                    onClick={() => setActiveNoteId(note.id)}
                    style={{
                      borderColor: active ? "var(--sws-red)" : "var(--sws-rule-subtle)",
                      borderLeftColor: active ? "var(--sws-red)" : "var(--sws-rule)",
                      backgroundColor: active ? "var(--sws-bg-elevated)" : "transparent",
                    }}
                    className="sws-snap block w-full cursor-pointer border border-l-4 p-3.5 text-left"
                  >
                    <div className="mb-1 flex items-center justify-between">
                      <span
                        style={{ color: "var(--sws-red)" }}
                        className="sws-mono text-[11px] font-bold"
                      >
                        {note.refNo}
                      </span>
                      <span className="sws-mono text-[10px] uppercase text-[var(--sws-ink-muted)]">
                        {active ? (isZh ? "当前检视" : "ACTIVE") : "NOTE"}
                      </span>
                    </div>
                    <div className="text-xs font-extrabold text-[var(--sws-ink)]">
                      {note.title[locale]}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--sws-ink-secondary)]">
                      {note.body[locale]}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-6">
              <SwissCallout
                code="COLOPHON"
                title={isZh ? "版本注记" : "Edition Note"}
                accent="ochre"
              >
                {isZh
                  ? "苏黎世现代排印档案第 4 卷 · 使用 Inter / Noto Sans SC 900–400 字重编排。"
                  : "Vol. 04 Archival Monograph · Typeset in Inter / IBM Plex Mono with 0px hairline rules."}
              </SwissCallout>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
