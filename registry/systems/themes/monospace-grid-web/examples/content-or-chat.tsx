import * as React from "react";
import {
  MgwBox,
  MgwButton,
  MgwCharRuler,
  MgwInput,
  MgwTag,
  MgwToggle,
  type MgwLocale,
} from "../primitives";

interface MarginNote {
  id: string;
  author: string;
  ref: "[1]" | "[2]" | "[3]";
  text: string;
}

const INITIAL_NOTES: MarginNote[] = [
  {
    id: "n1",
    author: "editor@monogrid",
    ref: "[1]",
    text: "1lh = 1.5rem keeps Latin & CJK baselines synchronized across wide monitors and narrow handheld columns.",
  },
  {
    id: "n2",
    author: "archivist@almanac",
    ref: "[2]",
    text: "Unicode box drawings (┌─┬─┐) remain copy-pasteable directly into plain-text emails and RFCs.",
  },
  {
    id: "n3",
    author: "printer@drafting",
    ref: "[3]",
    text: "Zero border-radius and pure #111111 ink print cleanly to laser-monochrome manuals at 600 DPI.",
  },
];

const CHAPTER_CONTENT = {
  cell: {
    num: "01",
    heading: {
      zh: "## 01. 当每个元素对齐 1ch × 1lh",
      en: "## 01. When Every Element Obeys 1ch x 1lh",
    },
    quote: {
      zh: "> 在等宽字符网里，空白不是估算出来的留白，而是严格可数的整数单元格。",
      en: "> Inside a character grid, whitespace is never guessed in pixels—it is counted in cells.",
    },
    body: {
      zh: "通过将根元素行高锁定在 1.5rem（1lh）并保持全部标题、段落与表格行高为其整数倍 [1]，页面天然呈现出工程蓝图与 RFC 规范手册般的秩序感。打开顶部标尺开关，即可逐格验证垂直对齐。",
      en: "Locking root line-height to 1.5rem (1lh) and sizing headings, tables, and rules as integer multiples [1] gives every document the calm inevitability of an RFC manual. Toggle the grid ruler above to inspect every cell boundary.",
    },
    diagram: `  1ch   2ch   3ch   4ch   5ch
┌─────┬─────┬─────┬─────┬─────┐  1lh (1.5rem)
│  M  │  O  │  N  │  O  │  !  │
├─────┴─────┴─────┴─────┴─────┤  2lh (3.0rem)
│  ZERO SUBPIXEL DRIFT [1]    │
└─────────────────────────────┘`,
  },
  borders: {
    num: "02",
    heading: {
      zh: "## 02. Unicode 框线图与纯文本可移植性",
      en: "## 02. Unicode Box Diagrams & Plain-Text Portability",
    },
    quote: {
      zh: "> 任何无法在纯文本终端里完整复制保留的图表，都不属于等宽格志。",
      en: "> Any diagram that breaks when pasted into a plain-text email violates the grid.",
    },
    body: {
      zh: "标准 Unicode 框线字符（┌ ─ ┬ ┐ ├ ┼ ┤ └ ┴ ┘）与目录树连线（├── └──）无需任何位图或复杂渲染管线 [2]。它们在网页、终端、Git Diff 与纯文本档案中维持完全一致的几何比例。",
      en: "Standard Unicode box-drawing glyphs (┌ ─ ┬ ┐ ├ ┼ ┤ └ ┴ ┘) and directory trees (├── └──) require zero bitmaps [2]. They transfer identically across browsers, terminals, Git diffs, and archival plain-text files.",
    },
    diagram: `  INPUT (.txt) ──▶ [ 1ch x 1lh PARSER ] ──▶ ┌──────────────┐
                                            │ PLAIN HTML   │
                   [ ZERO BORDER-RADIUS ]   │ 2px SOLID    │
                                            └──────────────┘`,
  },
  print: {
    num: "03",
    heading: {
      zh: "## 03. 碳墨工程纸与印刷同构",
      en: "## 03. Carbon Ink & Monochrome Print Parity",
    },
    quote: {
      zh: "> 浅色是建筑硫酸工程纸，深色是哑光石墨板，绝不假装绿色发光 CRT。",
      en: "> Drafting paper in light mode, matte graphite in dark mode—never faux green CRT glow.",
    },
    body: {
      zh: "浅色模式采用 #FFFFFF 建筑纸面与 #111111 纯碳墨，深色反转为 #0E0F0E 哑光石墨与 #EDEDEB 粉笔白 [3]。零投影与零透明层意味着任意页面都能直接打印为清晰工程文档。",
      en: "Light mode pairs #FFFFFF drafting paper with #111111 carbon ink; dark mode flips to #0E0F0E matte graphite and #EDEDEB chalk ink [3]. Zero shadows or blur guarantee crisp 600 DPI laser prints.",
    },
    diagram: `  LIGHT (:root)  #FFFFFF ◀── CARBON ───▶ #111111  [DRAFTING PAPER]
  DARK  (.dark)  #0E0F0E ◀── CHALK ────▶ #EDEDEB  [MATTE GRAPHITE]
  LINK  (REF)    #0044AA (LT) / #82BFFF (DK)      [HYPERTEXT REF]`,
  },
  footnotes: {
    num: "04",
    heading: {
      zh: "## 04. 编号脚注与读者纯文本批注流",
      en: "## 04. Numbered Footnotes & Plain-Text Marginalia",
    },
    quote: {
      zh: "> 放弃圆角气泡聊天框：所有批注均以等宽脚注索引 [1][2][3] 严格编排。",
      en: "> Reject chat bubbles: anchor every reader annotation cleanly to numbered citations [1][2][3].",
    },
    body: {
      zh: "在纯文本超文本语境里，讨论与批注应当像学术勘误表一样清晰可检索。点击左侧或下方的 [1] [2] [3] 引用键即可高亮对应批注，并在底部实时写入新一条纯文本记录。",
      en: "Plain-text commentary should read like a disciplined errata sheet. Click [1], [2], or [3] to highlight linked marginalia below and append new entries straight into the ruled ledger.",
    },
    diagram: `  PROSE LINE ──▶ [1] ──▶ ┌─ MARGINALIA LEDGER ──────────────┐
                 [2] ──▶ │ [1] editor@monogrid · 1lh sync   │
                 [3] ──▶ │ [2] archivist@almanac · unicode  │
                         └──────────────────────────────────┘`,
  },
};

export default function MonospaceGridWebMonograph({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"cell" | "borders" | "print" | "footnotes">("cell");
  const [activeFootnote, setActiveFootnote] = React.useState<"[1]" | "[2]" | "[3]">("[1]");
  const [measureCh, setMeasureCh] = React.useState<60 | 72 | 80>(72);
  const [showGrid, setShowGrid] = React.useState(true);
  const [notes, setNotes] = React.useState<MarginNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const current = CHAPTER_CONTENT[section];

  function handleAppendNote(e: React.FormEvent) {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        author: "reader@local",
        ref: activeFootnote,
        text: cleaned,
      },
    ]);
    setDraft("");
  }

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${showGrid ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1140px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Measure Ruler & Grid Control Strip */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <MgwCharRuler
            measureCh={measureCh}
            label={isZh ? "专论排印栏宽标尺" : "MONOGRAPH MEASURE RULER"}
            className="min-w-0 flex-1"
          />
          <div
            style={{
              borderColor: "var(--mgw-border)",
              backgroundColor: "var(--mgw-bg-surface)",
            }}
            className="flex flex-wrap items-center gap-2 border-2 px-3 py-2"
          >
            {([60, 72, 80] as const).map((ch) => (
              <MgwButton
                key={ch}
                size="sm"
                variant={measureCh === ch ? "solid" : "outline"}
                onClick={() => setMeasureCh(ch)}
              >
                {ch}ch
              </MgwButton>
            ))}
            <MgwToggle checked={showGrid} onChange={setShowGrid} label={isZh ? "标尺" : "GRID"} />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Plain-Text Outline Tree */}
          <aside className="min-w-0 lg:col-span-4">
            <MgwBox
              borderStyle="single"
              title={isZh ? "目录树 // OUTLINE" : "OUTLINE // TREE"}
              meta="4 SEC"
            >
              <div className="space-y-1.5 text-xs">
                <div className="font-bold text-[var(--mgw-ink-muted)]">monograph-04/</div>
                {[
                  {
                    id: "cell" as const,
                    prefix: "├── 01 ",
                    label: isZh ? "字符格与基线节奏" : "Character-Cell Rhythm",
                  },
                  {
                    id: "borders" as const,
                    prefix: "├── 02 ",
                    label: isZh ? "框线与 ASCII 图表" : "Unicode Rules & Diagrams",
                  },
                  {
                    id: "print" as const,
                    prefix: "├── 03 ",
                    label: isZh ? "碳墨与纸面印刷" : "Ink & Print Parity",
                  },
                  {
                    id: "footnotes" as const,
                    prefix: "└── 04 ",
                    label: isZh ? "脚注索引与批注" : "Footnotes & Marginalia",
                  },
                ].map((ch) => {
                  const active = section === ch.id;
                  return (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => setSection(ch.id)}
                      style={{
                        backgroundColor: active ? "var(--mgw-ink)" : "transparent",
                        color: active ? "var(--mgw-on-ink)" : "var(--mgw-ink)",
                      }}
                      className="block w-full cursor-pointer px-2 py-1 text-left font-bold hover:bg-[var(--mgw-link-soft)] hover:text-[var(--mgw-link)] focus-visible:outline-2 focus-visible:outline-[var(--mgw-focus)]"
                    >
                      {ch.prefix}
                      {ch.label}
                    </button>
                  );
                })}
              </div>

              <div
                style={{ borderColor: "var(--mgw-border-subtle)" }}
                className="mt-4 space-y-2 border-t pt-3 text-xs"
              >
                <div className="font-bold text-[var(--mgw-ink-muted)]">
                  {isZh ? "高亮脚注引用：" : "ACTIVE CITATION:"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["[1]", "[2]", "[3]"] as const).map((ref) => (
                    <MgwButton
                      key={ref}
                      size="sm"
                      bracketed={false}
                      variant={activeFootnote === ref ? "solid" : "outline"}
                      onClick={() => setActiveFootnote(ref)}
                    >
                      {ref}
                    </MgwButton>
                  ))}
                </div>
              </div>
            </MgwBox>
          </aside>

          {/* Right Monograph & Marginalia Ledger */}
          <article className="min-w-0 space-y-5 lg:col-span-8">
            <MgwBox
              borderStyle="unicode"
              title={
                isZh
                  ? `MONOGRAPH 04.${current.num} // 纯文本超文本的建筑秩序`
                  : `MONOGRAPH 04.${current.num} // ARCHITECTURE OF PLAIN HYPERTEXT`
              }
              meta={`${measureCh}CH · ${section.toUpperCase()}`}
            >
              <div
                style={{ maxWidth: `${measureCh}ch` }}
                className="space-y-4 text-xs leading-[1.5rem] sm:text-sm"
              >
                <div className="flex flex-wrap items-center gap-2">
                  <MgwTag tone="link">ESSAY</MgwTag>
                  <MgwTag tone="neutral">MEASURE: {measureCh}ch</MgwTag>
                  <MgwTag tone="ok">1LH = 1.5REM</MgwTag>
                </div>

                <h1 className="text-base font-bold text-[var(--mgw-ink)]">
                  {isZh ? current.heading.zh : current.heading.en}
                </h1>

                <blockquote
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-l-4 px-3 py-2 text-xs font-semibold text-[var(--mgw-ink)]"
                >
                  {isZh ? current.quote.zh : current.quote.en}
                </blockquote>

                <p className="text-[var(--mgw-ink-secondary)]">
                  {isZh ? current.body.zh : current.body.en}
                </p>

                <div
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-sunken)",
                  }}
                  className="overflow-x-auto border-2 p-3 text-xs leading-[1.4]"
                >
                  <pre className="m-0 text-[var(--mgw-ink)]">{current.diagram}</pre>
                </div>

                {/* Marginalia List & Plain-Text Composer */}
                <div
                  style={{ borderColor: "var(--mgw-border)" }}
                  className="space-y-3 border-t-2 pt-4"
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--mgw-ink)] uppercase">
                    <span>{isZh ? "### 脚注与批注记录" : "### FOOTNOTES & MARGINALIA"}</span>
                    <span className="text-[var(--mgw-link)]">TOTAL: {notes.length}</span>
                  </div>
                  <div className="space-y-2">
                    {notes.map((n) => (
                      <div
                        key={n.id}
                        style={{
                          borderColor:
                            n.ref === activeFootnote
                              ? "var(--mgw-link)"
                              : "var(--mgw-border-subtle)",
                          backgroundColor:
                            n.ref === activeFootnote
                              ? "var(--mgw-link-soft)"
                              : "var(--mgw-bg-surface)",
                        }}
                        className="border-2 p-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                          <span className="text-[var(--mgw-link)]">
                            {n.ref} {n.author}
                          </span>
                          {n.ref === activeFootnote ? <MgwTag tone="link">ACTIVE</MgwTag> : null}
                        </div>
                        <div className="mt-1 text-[var(--mgw-ink-secondary)]">{n.text}</div>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={handleAppendNote}
                    className="flex flex-col gap-2 sm:flex-row sm:items-end"
                  >
                    <div className="min-w-0 flex-1">
                      <MgwInput
                        label={
                          isZh ? `追加 ${activeFootnote} 批注` : `APPEND NOTE TO ${activeFootnote}`
                        }
                        value={draft}
                        onChange={(e) => setDraft(e.target.value)}
                        placeholder={
                          isZh ? "输入纯文本批注内容..." : "Type plain-text annotation..."
                        }
                      />
                    </div>
                    <MgwButton type="submit" variant="solid" className="shrink-0">
                      {isZh ? "写入" : "APPEND"}
                    </MgwButton>
                  </form>
                </div>
              </div>
            </MgwBox>
          </article>
        </div>
      </div>
    </div>
  );
}
