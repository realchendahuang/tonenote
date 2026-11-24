import { Check, Highlighter, Plus, RotateCcw, Trash2 } from "lucide-react";
import * as React from "react";
import {
  HIGHLIGHTER_TOKENS,
  SketchButton,
  SketchDoodle,
  SketchHighlight,
  SketchIcon,
  SketchPaperSurface,
  SketchPaperSwitcher,
  SketchStickyNote,
  roughnessClass,
  type HighlighterColor,
  type PaperMode,
  type SketchRoughness,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";

interface StickyItem {
  id: string;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
  color: HighlighterColor;
  done: boolean;
  tilt: string;
  customText?: string;
}

const INITIAL_STICKIES: StickyItem[] = [
  {
    id: "st-1",
    title: { zh: "首屏手绘流程图", en: "Hero Sketch Diagram" },
    body: {
      zh: "用弯折箭头把 4 个创作步骤串起来，点击节点点亮右侧贴纸提示。",
      en: "Link 4 rough workflow nodes with curved arrows and update the taped side note on click.",
    },
    color: "yellow",
    done: true,
    tilt: "-1.5deg",
  },
  {
    id: "st-2",
    title: { zh: "四色荧光笔色板校准", en: "Calibrate 4 Highlighter Swatches" },
    body: {
      zh: "黄油黄、薄荷绿、珊瑚粉、晴空蓝在深色石板黑板上自动切换高对比粉彩。",
      en: "Ensure butter, mint, coral, and sky stay crisp and glare-free on dark slate chalkboard.",
    },
    color: "mint",
    done: true,
    tilt: "1.5deg",
  },
  {
    id: "st-3",
    title: { zh: "添加点阵 / 方格纸切换", en: "Dot-Grid & Graph Paper Toggle" },
    body: {
      zh: "支持一键在点阵手账纸、建筑方格纸与素白纸之间自由切换。",
      en: "Let users flip live between dot-grid journal paper, graph paper, and plain stock.",
    },
    color: "sky",
    done: false,
    tilt: "-1deg",
  },
  {
    id: "st-4",
    title: { zh: "准备周五评审的草图演示", en: "Prep Friday Critique Sketch Deck" },
    body: {
      zh: "把三张核心用户旅程便签排成一列，贴上弯折箭头标注关键决策分支。",
      en: "Line up the three core journey stickies and link key decision branches with curved arrows.",
    },
    color: "coral",
    done: false,
    tilt: "1.5deg",
  },
  {
    id: "st-5",
    title: { zh: "手账学习页边涂鸦", en: "Study Notebook Margin Doodles" },
    body: {
      zh: "画上小星星、灯泡和螺旋，点一下就能弹出手写复习小贴士。",
      en: "Add star, bulb, and spiral margin doodles that reveal short handwritten tips when tapped.",
    },
    color: "yellow",
    done: false,
    tilt: "-1.5deg",
  },
];

const COLORS: HighlighterColor[] = ["yellow", "mint", "coral", "sky"];
const TILTS = ["-1.5deg", "1.5deg", "-1deg", "1deg"];

export default function HandDrawnWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [paper, setPaper] = React.useState<PaperMode>("dots");
  const [roughness, setRoughness] = React.useState<SketchRoughness>("sketchy");
  const [filterColor, setFilterColor] = React.useState<HighlighterColor | "all">("all");
  const [stickies, setStickies] = React.useState<StickyItem[]>(INITIAL_STICKIES);

  // Add new sticky note state
  const [draftText, setDraftText] = React.useState("");
  const [draftColor, setDraftColor] = React.useState<HighlighterColor>("yellow");

  const handleAddSticky = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftText.trim();
    if (!cleaned) return;
    const nextIdx = stickies.length + 1;
    const newNote: StickyItem = {
      id: `st-${Date.now()}`,
      title: { zh: `新灵感 #${nextIdx}`, en: `Fresh Note #${nextIdx}` },
      body: { zh: cleaned, en: cleaned },
      customText: cleaned,
      color: draftColor,
      done: false,
      tilt: TILTS[nextIdx % TILTS.length],
    };
    setStickies((prev) => [newNote, ...prev]);
    setDraftText("");
    setFilterColor("all");
  };

  const toggleDone = (id: string) => {
    setStickies((prev) =>
      prev.map((item) => (item.id === id ? { ...item, done: !item.done } : item))
    );
  };

  const cycleColor = (id: string) => {
    setStickies((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = COLORS[(COLORS.indexOf(item.color) + 1) % COLORS.length];
        return { ...item, color: next };
      })
    );
  };

  const removeSticky = (id: string) => {
    setStickies((prev) => prev.filter((item) => item.id !== id));
  };

  const visibleStickies =
    filterColor === "all" ? stickies : stickies.filter((item) => item.color === filterColor);

  const doneCount = stickies.filter((s) => s.done).length;

  return (
    <SketchPaperSurface paper={paper}>
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Whiteboard Top Toolbar */}
        <header
          style={{
            backgroundColor: "var(--skt-bg-elevated)",
            boxShadow: "var(--skt-shadow)",
          }}
          className={`${roughnessClass(roughness)} mb-7 p-4 sm:p-5`}
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <SketchDoodle kind="lightbulb" className="h-7 w-7" />
                <h1 className="skt-display text-2xl font-bold text-[var(--skt-ink)] sm:text-3xl">
                  {isZh ? "灵感涂鸦白板 & 便签墙" : "Sketch Whiteboard & Sticky Brainstorm"}
                </h1>
              </div>
              <p className="skt-hand mt-1 text-sm text-[var(--skt-ink-muted)]">
                {isZh
                  ? `共 ${stickies.length} 张便签 · 已勾销 ${doneCount} 张 · 随时切换纸纹与笔触抖动度`
                  : `${stickies.length} stickies pinned · ${doneCount} ticked off · live paper & roughness controls`}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Paper Background Switcher */}
              <SketchPaperSwitcher value={paper} onChange={setPaper} locale={locale} />

              {/* Sketch Roughness Switcher */}
              <div
                style={{
                  backgroundColor: "var(--skt-bg-surface)",
                  boxShadow: "var(--skt-shadow-sm)",
                }}
                className="skt-wobble-neat inline-flex flex-wrap items-center gap-1 p-1"
              >
                {(["neat", "sketchy", "wild"] as SketchRoughness[]).map((level) => {
                  const active = roughness === level;
                  return (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setRoughness(level)}
                      style={{
                        backgroundColor: active ? "var(--skt-hl-sky)" : "transparent",
                        color: active ? "var(--skt-hl-sky-ink)" : "var(--skt-ink-secondary)",
                        borderColor: active ? "var(--skt-stroke)" : "transparent",
                        borderRadius: "8px 4px 10px 4px / 4px 10px 4px 8px",
                      }}
                      className="skt-hand cursor-pointer border px-2.5 py-1 text-xs font-medium whitespace-nowrap"
                    >
                      {level === "neat"
                        ? isZh
                          ? "规整"
                          : "Neat"
                        : level === "sketchy"
                          ? isZh
                            ? "手绘"
                            : "Sketchy"
                          : isZh
                            ? "涂鸦"
                            : "Wild"}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </header>

        {/* Add New Sticky Note Composer + Color Filter Bar */}
        <div className="mb-8 grid grid-cols-1 gap-4 lg:grid-cols-12">
          <form
            onSubmit={handleAddSticky}
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow-sm)",
            }}
            className={`${roughnessClass(roughness)} min-w-0 flex flex-col gap-3 p-4 sm:flex-row sm:items-center lg:col-span-8`}
          >
            <input
              type="text"
              value={draftText}
              onChange={(e) => setDraftText(e.target.value)}
              placeholder={
                isZh
                  ? "写下一个新点子，贴到白板上..."
                  : "Jot a fresh idea and tape it to the board..."
              }
              aria-label={isZh ? "输入新便签内容" : "New sticky note text"}
              style={{
                borderColor: "var(--skt-stroke)",
                backgroundColor: "var(--skt-bg-surface)",
              }}
              className="skt-wobble-neat w-full min-w-0 flex-1 px-3.5 py-2 text-sm text-[var(--skt-ink)] placeholder:text-[var(--skt-ink-muted)] focus:outline-none"
            />
            <div className="flex flex-wrap items-center gap-2">
              {COLORS.map((c) => {
                const tok = HIGHLIGHTER_TOKENS[c];
                const active = draftColor === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setDraftColor(c)}
                    aria-label={isZh ? `选${tok.labelZh}便签纸` : `Pick ${tok.labelEn} sticky`}
                    style={{
                      backgroundColor: tok.dot,
                      borderColor: "var(--skt-stroke)",
                      transform: active ? "scale(1.2)" : "scale(1)",
                    }}
                    className="skt-bounce h-6 w-6 cursor-pointer rounded-full border-2"
                  />
                );
              })}
              <SketchButton type="submit" variant={draftColor} size="sm" roughness={roughness}>
                <SketchIcon icon={Plus} size="xs" />
                <span>{isZh ? "贴上便签" : "Stick Note"}</span>
              </SketchButton>
            </div>
          </form>

          {/* Filter by Marker Color */}
          <div
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow-sm)",
            }}
            className="skt-wobble-neat min-w-0 flex flex-wrap items-center justify-between gap-2 p-4 lg:col-span-4"
          >
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setFilterColor("all")}
                style={{
                  backgroundColor:
                    filterColor === "all" ? "var(--skt-ink)" : "var(--skt-bg-surface)",
                  color: filterColor === "all" ? "var(--skt-bg)" : "var(--skt-ink)",
                }}
                className="skt-wobble-neat skt-hand cursor-pointer px-2.5 py-1 text-xs font-medium"
              >
                {isZh ? "全部" : "All"}
              </button>
              {COLORS.map((c) => {
                const tok = HIGHLIGHTER_TOKENS[c];
                const active = filterColor === c;
                return (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setFilterColor(c)}
                    style={{
                      backgroundColor: tok.bg,
                      color: tok.ink,
                      boxShadow: active ? "var(--skt-shadow-sm)" : "none",
                    }}
                    className="skt-wobble-neat skt-hand cursor-pointer px-2 py-1 text-xs font-medium"
                  >
                    {isZh ? tok.labelZh : tok.labelEn.split(" ")[0]}
                  </button>
                );
              })}
            </div>

            {stickies.length !== INITIAL_STICKIES.length ? (
              <button
                type="button"
                onClick={() => {
                  setStickies(INITIAL_STICKIES);
                  setFilterColor("all");
                }}
                title={isZh ? "恢复示例便签" : "Reset demo stickies"}
                className="skt-hand inline-flex cursor-pointer items-center gap-1 text-xs text-[var(--skt-ink-muted)] hover:text-[var(--skt-ink)]"
              >
                <SketchIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置" : "Reset"}</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Interactive Sticky Notes Canvas Grid */}
        {visibleStickies.length === 0 ? (
          <div
            style={{
              backgroundColor: "var(--skt-bg-elevated)",
              boxShadow: "var(--skt-shadow-sm)",
            }}
            className="skt-wobble p-10 text-center"
          >
            <p className="skt-display text-lg font-bold text-[var(--skt-ink)]">
              {isZh ? "这块区域还没有便签哦！" : "No stickies pinned in this color yet!"}
            </p>
            <SketchButton
              variant="yellow"
              size="sm"
              className="mt-4"
              onClick={() => setFilterColor("all")}
            >
              {isZh ? "查看全部便签" : "Show All Notes"}
            </SketchButton>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {visibleStickies.map((note) => (
              <SketchStickyNote
                key={note.id}
                color={note.color}
                tilt={note.tilt}
                roughness={roughness}
                title={
                  <div className="flex items-start justify-between gap-2">
                    <span className={note.done ? "line-through opacity-75" : ""}>
                      {isZh ? note.title.zh : note.title.en}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleDone(note.id)}
                      aria-label={isZh ? "切换完成状态" : "Toggle done state"}
                      style={{
                        borderColor: "currentColor",
                        backgroundColor: note.done ? "var(--skt-stroke)" : "transparent",
                        color: note.done ? "var(--skt-bg)" : "inherit",
                      }}
                      className="skt-bounce flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-sm border-2"
                    >
                      {note.done ? <SketchIcon icon={Check} size="xs" /> : null}
                    </button>
                  </div>
                }
                footer={
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <button
                      type="button"
                      onClick={() => cycleColor(note.id)}
                      className="skt-hand inline-flex cursor-pointer items-center gap-1 font-bold hover:underline"
                    >
                      <SketchIcon icon={Highlighter} size="xs" />
                      <span>{isZh ? "换色" : "Recolor"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => removeSticky(note.id)}
                      aria-label={isZh ? "撕下便签" : "Remove sticky"}
                      className="skt-hand inline-flex cursor-pointer items-center gap-1 opacity-80 hover:opacity-100"
                    >
                      <SketchIcon icon={Trash2} size="xs" />
                      <span>{isZh ? "撕下" : "Peel"}</span>
                    </button>
                  </div>
                }
              >
                <p className={note.done ? "line-through opacity-75" : ""}>
                  {note.customText ?? (isZh ? note.body.zh : note.body.en)}
                </p>
              </SketchStickyNote>
            ))}
          </div>
        )}

        {/* Bottom Whiteboard Status Strip */}
        <footer
          style={{
            backgroundColor: "var(--skt-bg-surface)",
            boxShadow: "var(--skt-shadow-sm)",
          }}
          className="skt-wobble-neat mt-10 flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-xs"
        >
          <div className="flex flex-wrap items-center gap-2">
            <SketchHighlight color="mint">
              {isZh
                ? `已完成 ${doneCount}/${stickies.length}`
                : `Done ${doneCount}/${stickies.length}`}
            </SketchHighlight>
            <span className="skt-hand text-[var(--skt-ink-secondary)]">
              {isZh
                ? "提示：点击便签右上角方框勾销任务，或点「换色」切换四色马克笔纸张。"
                : "Tip: Tick the square on any note to cross it off, or tap Recolor to swap marker stock."}
            </span>
          </div>
          <span className="skt-mono text-[11px] text-[var(--skt-ink-muted)]">
            PAPER: {paper.toUpperCase()} · ROUGHNESS: {roughness.toUpperCase()}
          </span>
        </footer>
      </div>
    </SketchPaperSurface>
  );
}
