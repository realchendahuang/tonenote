import * as React from "react";
import { BookOpen, Check, Plus } from "lucide-react";
import {
  SketchArrow,
  SketchButton,
  SketchDoodle,
  SketchHighlight,
  SketchIcon,
  SketchPaperSurface,
  SketchPaperSwitcher,
  SketchTape,
  SketchUnderline,
  type HighlighterColor,
  type PaperMode,
  type SketchDoodleKind,
} from "../primitives";

type NotebookLocale = "zh" | "en";

interface MarginTip {
  id: string;
  doodle: SketchDoodleKind;
  color: HighlighterColor;
  label: { zh: string; en: string };
  tip: { zh: string; en: string };
}

const MARGIN_TIPS: MarginTip[] = [
  {
    id: "tip-1",
    doodle: "lightbulb",
    color: "yellow",
    label: { zh: "费曼笔记法", en: "Feynman Cue" },
    tip: {
      zh: "试着用三句话把今天学的概念讲给完全不懂技术的朋友听——卡壳的地方正是需要补课的盲点！",
      en: "Explain this concept in three plain sentences to a friend—where you stumble is the exact gap to revisit!",
    },
  },
  {
    id: "tip-2",
    doodle: "star",
    color: "coral",
    label: { zh: "划重点诀窍", en: "Marking Tip" },
    tip: {
      zh: "复习手账别把一整段都涂满荧光黄！每段只点亮 1 到 2 个核心动词，考前翻页时重点才会一眼跳出来。",
      en: "Avoid flooding an entire paragraph with highlighter! Mark just one or two anchor phrases per block so key ideas jump off the page.",
    },
  },
  {
    id: "tip-3",
    doodle: "bookmark",
    color: "sky",
    label: { zh: "视觉复习锚点", en: "Visual Anchor" },
    tip: {
      zh: "在大段文字旁画一个小箭头或星星，三天后回翻手账时，大脑回忆速度能提高一倍。",
      en: "Sketching one star or arrow beside a paragraph doubles recall speed when skimming notes days later.",
    },
  },
];

interface TodoItem {
  id: string;
  text: { zh: string; en: string };
  customText?: string;
  done: boolean;
}

const INITIAL_TODOS: TodoItem[] = [
  {
    id: "td-1",
    text: {
      zh: "用点阵纸草绘 3 个核心页面线框图",
      en: "Sketch 3 core page wireframes on dot-grid paper",
    },
    done: true,
  },
  {
    id: "td-2",
    text: {
      zh: "用黄油黄荧光笔标出本节最重要的设计原则",
      en: "Highlight the key takeaway in butter yellow",
    },
    done: true,
  },
  {
    id: "td-3",
    text: {
      zh: "整理今晚读书会的 3 个开放式讨论问题",
      en: "Draft 3 open questions for tonight's study circle",
    },
    done: false,
  },
  {
    id: "td-4",
    text: {
      zh: "整理今晚的复习总结并贴上完成贴纸",
      en: "Wrap up evening review summary and stamp done",
    },
    done: false,
  },
];

export default function HandDrawnNotebook({
  locale = "zh",
}: {
  locale?: NotebookLocale;
}) {
  const isZh = locale === "zh";
  const [paper, setPaper] = React.useState<PaperMode>("grid");
  const [activeTipId, setActiveTipId] = React.useState<string>("tip-1");
  const [todos, setTodos] = React.useState<TodoItem[]>(INITIAL_TODOS);
  const [newTodo, setNewTodo] = React.useState("");

  const toggleTodo = (id: string) => {
    setTodos((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item)),
    );
  };

  const addTodo = (e: React.FormEvent) => {
    e.preventDefault();
    const text = newTodo.trim();
    if (!text) return;
    setTodos((prev) => [
      ...prev,
      { id: `td-${Date.now()}`, text: { zh: text, en: text }, customText: text, done: false },
    ]);
    setNewTodo("");
  };

  const completed = todos.filter((t) => t.done).length;
  const pct = todos.length ? Math.round((completed / todos.length) * 100) : 0;

  return (
    <SketchPaperSurface paper={paper}>
      <div className="mx-auto max-w-[1140px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Spiral Notebook Sheet Container */}
        <div
          style={{
            backgroundColor: "var(--skt-bg-elevated)",
            boxShadow: "var(--skt-shadow)",
          }}
          className="skt-wobble relative p-5 sm:p-8"
        >
          {/* Decorative Spiral Binder Dots */}
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2" aria-hidden="true">
              {Array.from({ length: 6 }).map((_, idx) => (
                <span
                  key={idx}
                  style={{
                    borderColor: "var(--skt-stroke)",
                    backgroundColor: "var(--skt-bg)",
                  }}
                  className="h-3.5 w-3.5 rounded-full border-2"
                />
              ))}
            </div>
            <SketchPaperSwitcher value={paper} onChange={setPaper} locale={locale} />
          </div>

          {/* Notebook Header */}
          <header
            style={{ borderColor: "var(--skt-stroke-soft)" }}
            className="mb-8 border-b-2 border-dashed pb-6"
          >
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <SketchHighlight color="sky">
                <span className="inline-flex items-center gap-1">
                  <SketchIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "手账学习笔记 · 第 07 章" : "STUDY NOTEBOOK · CH. 07"}</span>
                </span>
              </SketchHighlight>
              <span className="skt-mono text-xs text-[var(--skt-ink-muted)]">
                2026-11-22 · VOL. II
              </span>
            </div>

            <h1 className="skt-display text-[clamp(1.85rem,4.4vw,3rem)] leading-[1.15] font-bold text-[var(--skt-ink)]">
              {isZh
                ? "视觉思维与手绘草图笔记法"
                : "Visual Thinking & Sketch-Note Architecture"}
            </h1>
            <div className="mt-1 max-w-[260px]">
              <SketchUnderline color="var(--skt-stroke)" />
            </div>
          </header>

          {/* Two-Column Study Notebook: Main Annotated Notes + Margin Doodles & Checklist */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Left Main Notebook Column */}
            <article className="min-w-0 space-y-6 lg:col-span-7">
              <p className="text-[15px] leading-[1.9] text-[var(--skt-ink-secondary)]">
                {isZh ? (
                  <>
                    为什么手绘笔记比纯文本大纲更容易记住？因为大脑同时编码了{" "}
                    <SketchHighlight color="yellow">空间位置 + 手写线条 + 荧光色彩</SketchHighlight>{" "}
                    三条线索。把关键概念放进微抖的边框里，再用一支弯折箭头指向例子，复杂逻辑瞬间一目了然。
                  </>
                ) : (
                  <>
                    Why do sketch-notes stick better than plain outlines? Your brain encodes{" "}
                    <SketchHighlight color="yellow">
                      spatial placement + hand-drawn line + marker hue
                    </SketchHighlight>{" "}
                    all at once. Framing core principles inside wobbly boxes with sketched arrows makes dense ideas click immediately.
                  </>
                )}
              </p>

              {/* Hand-Drawn Callout Box 1: Key Idea (Butter Yellow) */}
              <div
                style={{
                  backgroundColor: "var(--skt-hl-yellow)",
                  color: "var(--skt-hl-yellow-ink)",
                  boxShadow: "var(--skt-shadow-sm)",
                }}
                className="skt-wobble relative p-5"
              >
                <SketchTape tilt="-2deg" className="absolute -top-2.5 right-6" />
                <div className="mb-1.5 flex items-center gap-2">
                  <SketchDoodle kind="lightbulb" className="h-6 w-6" />
                  <h2 className="skt-display text-base font-bold">
                    {isZh ? "核心原则：先粗描结构，再划荧光重点" : "Core Rule: Rough Structure First, Highlight Second"}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed">
                  {isZh
                    ? "先用一支细头针管笔搭出整页框架，最后才拿起荧光马克笔点亮 10% 的关键词——整页手账立刻呼吸感十足。"
                    : "Draft the entire page with a single fineliner pen first, then pick up a highlighter only for the final 10% of keywords."}
                </p>
              </div>

              {/* Hand-Drawn Sketch Formula / Connection */}
              <div
                style={{
                  backgroundColor: "var(--skt-bg-surface)",
                  borderColor: "var(--skt-stroke)",
                }}
                className="skt-wobble-alt p-5"
              >
                <div className="skt-display mb-3 text-sm font-bold text-[var(--skt-ink)]">
                  {isZh ? "速记三步公式" : "3-Step Sketch-Note Formula"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5">
                  <SketchHighlight color="sky">
                    {isZh ? "① 听/读关键词" : "1. Catch Keyword"}
                  </SketchHighlight>
                  <SketchArrow direction="right" className="h-5 w-10" />
                  <SketchHighlight color="mint">
                    {isZh ? "② 画框 + 连线" : "2. Box & Arrow"}
                  </SketchHighlight>
                  <SketchArrow direction="right" className="h-5 w-10" />
                  <SketchHighlight color="coral">
                    {isZh ? "③ 页边贴涂鸦" : "3. Margin Doodle"}
                  </SketchHighlight>
                </div>
              </div>

              {/* Hand-Drawn Callout Box 2: Watch Out (Coral) */}
              <div
                style={{
                  backgroundColor: "var(--skt-hl-coral)",
                  color: "var(--skt-hl-coral-ink)",
                  boxShadow: "var(--skt-shadow-sm)",
                }}
                className="skt-wobble-neat p-5"
              >
                <div className="mb-1.5 flex items-center gap-2">
                  <SketchDoodle kind="star" className="h-6 w-6" />
                  <h2 className="skt-display text-base font-bold">
                    {isZh ? "常见误区提醒！" : "Common Pitfall to Avoid!"}
                  </h2>
                </div>
                <p className="text-sm leading-relaxed">
                  {isZh
                    ? "不要把整段话全涂成荧光色！当整页都在发光时，反而没有重点。把 80% 的面积留给温暖的奶油纸面或深色黑板。"
                    : "Never highlight entire paragraphs! When everything glows, nothing stands out—leave 80% of the sheet calm paper or slate."}
                </p>
              </div>
            </article>

            {/* Right Column: Margin Doodles + Interactive Checkable To-Do List */}
            <aside
              style={{ borderColor: "var(--skt-margin-red)" }}
              className="min-w-0 space-y-6 border-t-2 border-dashed pt-6 lg:col-span-5 lg:border-t-0 lg:border-l-2 lg:pt-0 lg:pl-6"
            >
              {/* Interactive Margin Doodles */}
              <div>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="skt-display text-base font-bold text-[var(--skt-ink)]">
                    {isZh ? "页边涂鸦小抄（点一点！）" : "Margin Doodles (Tap One!)"}
                  </span>
                  <span className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
                    3 NOTES
                  </span>
                </div>

                <div className="mb-3 flex flex-wrap gap-2">
                  {MARGIN_TIPS.map((m) => {
                    const active = activeTipId === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setActiveTipId(m.id)}
                        style={{
                          backgroundColor: active
                            ? `var(--skt-hl-${m.color})`
                            : "var(--skt-bg-surface)",
                          color: active ? `var(--skt-hl-${m.color}-ink)` : "var(--skt-ink)",
                          boxShadow: active ? "var(--skt-shadow-sm)" : "none",
                        }}
                        className="skt-wobble-neat skt-bounce skt-hand inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-xs font-bold"
                      >
                        <SketchDoodle kind={m.doodle} className="h-5 w-5" />
                        <span>{isZh ? m.label.zh : m.label.en}</span>
                      </button>
                    );
                  })}
                </div>

                {MARGIN_TIPS.filter((m) => m.id === activeTipId).map((m) => (
                  <div
                    key={m.id}
                    style={{
                      backgroundColor: `var(--skt-hl-${m.color})`,
                      color: `var(--skt-hl-${m.color}-ink)`,
                      boxShadow: "var(--skt-shadow-sm)",
                    }}
                    className="skt-wobble-alt skt-pop p-4 text-sm leading-relaxed"
                  >
                    {isZh ? m.tip.zh : m.tip.en}
                  </div>
                ))}
              </div>

              {/* Interactive Checkable Study To-Do List */}
              <div
                style={{
                  backgroundColor: "var(--skt-bg-surface)",
                  boxShadow: "var(--skt-shadow-sm)",
                }}
                className="skt-wobble p-4 sm:p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <SketchDoodle kind="check-loop" className="h-6 w-6" />
                    <h3 className="skt-display text-base font-bold text-[var(--skt-ink)]">
                      {isZh ? "今日手账待办清单" : "Study Check-Off List"}
                    </h3>
                  </div>
                  <span className="skt-mono text-xs font-bold text-[var(--skt-ink)]">
                    {pct}%
                  </span>
                </div>

                {/* Hand-drawn progress bar */}
                <div
                  style={{
                    borderColor: "var(--skt-stroke)",
                    backgroundColor: "var(--skt-bg-elevated)",
                  }}
                  className="mb-4 h-3.5 w-full overflow-hidden rounded-full border-2 p-0.5"
                >
                  <div
                    style={{
                      width: `${pct}%`,
                      backgroundColor: "var(--skt-hl-mint)",
                      borderColor: "var(--skt-stroke)",
                      transition: "width var(--skt-dur-bounce) var(--skt-ease-pencil)",
                    }}
                    className="h-full rounded-full border-r"
                  />
                </div>

                <ul className="space-y-2.5">
                  {todos.map((item) => (
                    <li key={item.id}>
                      <button
                        type="button"
                        onClick={() => toggleTodo(item.id)}
                        className="flex w-full cursor-pointer items-start gap-2.5 text-left"
                      >
                        <span
                          style={{
                            borderColor: "var(--skt-stroke)",
                            backgroundColor: item.done
                              ? "var(--skt-hl-mint)"
                              : "var(--skt-bg-elevated)",
                            color: item.done
                              ? "var(--skt-hl-mint-ink)"
                              : "transparent",
                          }}
                          className="skt-bounce mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-sm border-2"
                        >
                          <SketchIcon icon={Check} size="xs" />
                        </span>
                        <span
                          className={`text-sm leading-snug ${
                            item.done
                              ? "text-[var(--skt-ink-muted)] line-through"
                              : "text-[var(--skt-ink)]"
                          }`}
                        >
                          {item.customText ?? (isZh ? item.text.zh : item.text.en)}
                        </span>
                      </button>
                    </li>
                  ))}
                </ul>

                <form onSubmit={addTodo} className="mt-4 flex items-center gap-2">
                  <input
                    type="text"
                    value={newTodo}
                    onChange={(e) => setNewTodo(e.target.value)}
                    placeholder={isZh ? "添一条新待办..." : "Add a study task..."}
                    aria-label={isZh ? "添加手账待办" : "Add study task"}
                    style={{
                      borderColor: "var(--skt-stroke)",
                      backgroundColor: "var(--skt-bg-elevated)",
                    }}
                    className="skt-wobble-neat w-full min-w-0 flex-1 px-3 py-1.5 text-xs text-[var(--skt-ink)] placeholder:text-[var(--skt-ink-muted)] focus:outline-none"
                  />
                  <SketchButton type="submit" variant="mint" size="sm">
                    <SketchIcon icon={Plus} size="xs" />
                    <span>{isZh ? "添加" : "Add"}</span>
                  </SketchButton>
                </form>
              </div>
            </aside>
          </div>
        </div>
      </div>
    </SketchPaperSurface>
  );
}
