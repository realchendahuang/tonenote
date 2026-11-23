import * as React from "react";
import { MgwBox, MgwButton, MgwInput, MgwTag, type MgwLocale } from "../primitives";

interface MarginNote {
  id: string;
  author: string;
  ref: string;
  text: string;
}

const INITIAL_NOTES: MarginNote[] = [
  {
    id: "n1",
    author: "editor@monogrid",
    ref: "[1]",
    text: "1lh = 1.5rem keeps Latin & CJK baselines synchronized across desktop and 390px viewports.",
  },
  {
    id: "n2",
    author: "archivist@almanac",
    ref: "[2]",
    text: "Unicode box drawings (┌─┬─┐) remain copy-pasteable directly into plain-text emails and RFCs.",
  },
];

export default function MonospaceGridWebMonograph({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"cell" | "borders" | "footnotes">("cell");
  const [activeFootnote, setActiveFootnote] = React.useState<"[1]" | "[2]">("[1]");
  const [notes, setNotes] = React.useState<MarginNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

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
    <div className="mgw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1120px] px-4 py-6 sm:px-8 sm:py-8">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left Plain-Text Outline Rail */}
          <aside className="min-w-0 lg:col-span-4">
            <MgwBox
              borderStyle="single"
              title={isZh ? "目录树 // OUTLINE" : "OUTLINE // TREE"}
              meta="3 SEC"
            >
              <div className="space-y-2 text-xs">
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
                    id: "footnotes" as const,
                    prefix: "└── 03 ",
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
                <div className="flex gap-2">
                  {(["[1]", "[2]"] as const).map((ref) => (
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

          {/* Right Monograph & Marginalia */}
          <article className="min-w-0 space-y-5 lg:col-span-8">
            <MgwBox
              borderStyle="unicode"
              title={
                isZh
                  ? "MONOGRAPH 04 // 纯文本超文本的建筑秩序"
                  : "MONOGRAPH 04 // ARCHITECTURE OF PLAIN HYPERTEXT"
              }
              meta={section.toUpperCase()}
            >
              <div className="space-y-4 text-xs leading-[1.5rem] sm:text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <MgwTag tone="link">ESSAY</MgwTag>
                  <MgwTag tone="neutral">MEASURE: 72ch</MgwTag>
                </div>

                {section === "cell" ? (
                  <>
                    <h1 className="text-base font-bold text-[var(--mgw-ink)]">
                      {isZh
                        ? "## 01. 当每个元素对齐 1ch × 1lh"
                        : "## 01. When Every Element Obeys 1ch x 1lh"}
                    </h1>
                    <p className="text-[var(--mgw-ink-secondary)]">
                      {isZh
                        ? "在等宽排版体系中，空白不再是随意估算的像素，而是严格可数的字符格。通过将基准行高锁定在 1.5rem [1]，标题、代码块、表格与段落共享同一套隐形坐标网。"
                        : "Within a strict monospace grid, whitespace becomes countable cells rather than arbitrary pixel guesses. Locking baseline height to 1.5rem [1] aligns prose, code, and tables on one invisible lattice."}
                    </p>
                  </>
                ) : null}

                {section === "borders" ? (
                  <>
                    <h1 className="text-base font-bold text-[var(--mgw-ink)]">
                      {isZh
                        ? "## 02. Unicode 框线图与纯文本可移植性"
                        : "## 02. Unicode Box Diagrams & Plain-Text Portability"}
                    </h1>
                    <p className="text-[var(--mgw-ink-secondary)]">
                      {isZh
                        ? "使用标准 Unicode 框线绘制流程图 [2]，即便脱离浏览器复制到终端、邮件或纯文本归档中，依然保持分毫不差的几何结构。"
                        : "Diagrams drawn with Unicode box characters [2] survive copy-paste directly into terminals, emails, and archival RFC files intact."}
                    </p>
                  </>
                ) : null}

                {section === "footnotes" ? (
                  <>
                    <h1 className="text-base font-bold text-[var(--mgw-ink)]">
                      {isZh
                        ? "## 03. 脚注与读者纯文本批注"
                        : "## 03. Numbered Footnotes & Reader Marginalia"}
                    </h1>
                    <p className="text-[var(--mgw-ink-secondary)]">
                      {isZh
                        ? "所有引用采用方括号编号 [1] [2]，批注按时间顺序平铺记录在下方等宽日志盒内，杜绝气泡聊天式噪音。"
                        : "Citations stay anchored as literal brackets [1] [2], while reader marginalia append cleanly into a ruled plain-text log below."}
                    </p>
                  </>
                ) : null}

                <div
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-sunken)",
                  }}
                  className="overflow-x-auto border-2 p-3 text-xs leading-[1.4]"
                >
                  <pre className="m-0 text-[var(--mgw-ink)]">
                    {`  INPUT (.txt) ──▶ [ 1ch x 1lh PARSER ] ──▶ ┌──────────────┐
                                            │ PLAIN HTML   │
                                            │ RADIUS: 0px  │
                                            └──────────────┘`}
                  </pre>
                </div>

                {/* Marginalia List & Composer */}
                <div
                  style={{ borderColor: "var(--mgw-border)" }}
                  className="space-y-3 border-t-2 pt-4"
                >
                  <div className="text-xs font-bold uppercase text-[var(--mgw-ink)]">
                    {isZh ? "### 脚注与批注记录" : "### FOOTNOTES & MARGINALIA"}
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
                        className="border p-2.5 text-xs"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2 font-bold">
                          <span className="text-[var(--mgw-link)]">
                            {n.ref} {n.author}
                          </span>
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
