import * as React from "react";
import {
  AlignJustify,
  AlignLeft,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Bookmark,
  BookmarkCheck,
  MessageSquareText,
  RefreshCw,
  Type,
} from "lucide-react";
import {
  EInkBadge,
  EInkButton,
  EInkIcon,
  EInkRefreshSurface,
  EInkSegmented,
  EInkStatusBar,
} from "../primitives";

type ReaderLocale = "zh" | "en";
type MarginPreset = "narrow" | "medium" | "wide";
type LeadingPreset = "1.6" | "1.82" | "2.05";
type FontSizePreset = "15" | "17" | "19" | "22";

interface BookPage {
  pageNum: number;
  chapter: { zh: string; en: string };
  title: { zh: string; en: string };
  readMinsLeft: number;
  paragraphs: { zh: string; en: string }[];
  highlight: {
    quote: { zh: string; en: string };
    note: { zh: string; en: string };
  };
}

const BOOK_PAGES: BookPage[] = [
  {
    pageNum: 1,
    chapter: { zh: "第一章 · 反射光的尊严", en: "CHAPTER I · THE DIGNITY OF REFLECTED LIGHT" },
    title: { zh: "纸张为何从不催促读者", en: "Why Paper Never Rushes Its Reader" },
    readMinsLeft: 12,
    paragraphs: [
      {
        zh: "在绝大多数现代屏幕上，文字是发着光扑面而来的。高刷新率、饱和色彩与无穷无尽的红点角标把页面变成了一条永不熄灯的高速公路，迫使眼睛不断加速滑过句子表面。",
        en: "On almost every modern screen, words rush at the eye as beams of emissive light. High refresh rates, saturated notifications, and restless cards turn reading into a highway where attention skims instead of settles.",
      },
      {
        zh: "电泳电子纸走上了截然相反的道路。微米级的白色氧化钛颗粒与黑色碳粉被封存在透明微胶囊中，仅靠电场翻转位置并反射环境自然光——画面一旦落定，便像活字油墨般彻底静止。",
        en: "Electrophoretic e-paper takes the opposite path. Microscopic white titanium dioxide and black carbon pigments float inside capsules, flipping under brief voltage pulses to reflect room daylight. Once settled, the page rests completely still like letterpress ink.",
      },
    ],
    highlight: {
      quote: {
        zh: "画面一旦落定，便像活字油墨般彻底静止。",
        en: "Once settled, the page rests completely still like letterpress ink.",
      },
      note: {
        zh: "读者批注 · 09:14：双稳态显示不仅省电，更消除了微闪烁带来的隐性视觉疲劳。",
        en: "Reader Margin Note · 09:14 — Bistable stillness saves battery and removes subconscious eye fatigue.",
      },
    },
  },
  {
    pageNum: 2,
    chapter: { zh: "第二章 · 十六级灰阶的克制", en: "CHAPTER II · SIXTEEN SHADES OF RESTRAINT" },
    title: { zh: "没有颜色之后，版式才显露真身", en: "What Remains When Color Disappears" },
    readMinsLeft: 9,
    paragraphs: [
      {
        zh: "当设计师被禁止使用蓝色的超链接、绿色的成功胶囊与柔和的高斯投影，界面上多余的装饰便瞬间坍塌。剩下的只有碳黑与暖纸白之间的反差、精准的行距、以及恰如其分的页边距。",
        en: "When a designer gives up blue links, emerald pills, and soft drop shadows, decorative clutter collapses immediately. What survives is pure proportion: contrast between carbon ink and warm paper, calibrated leading, and breathable margins.",
      },
      {
        zh: "这也是电子纸界面格外耐看的原因。一条 1.5px 实线框比十层模糊阴影更有力量，一次干脆的黑白反相选区比任何霓虹高亮都更容易在正午阳光下被一眼辨认。",
        en: "That discipline explains why e-paper interfaces age so gracefully. A single 1.5px carbon rule carries more clarity than layered blur cards, and stark monochrome inversion stays legible even in direct afternoon sunlight.",
      },
    ],
    highlight: {
      quote: {
        zh: "一条 1.5px 实线框比十层模糊阴影更有力量。",
        en: "A single 1.5px carbon rule carries more clarity than layered blur cards.",
      },
      note: {
        zh: "读者批注 · 09:42：与瑞士网格精神相通，但多了哑光纸纤维的温润触感。",
        en: "Reader Margin Note · 09:42 — Shares Swiss clarity while honoring the warmth of matte book stock.",
      },
    },
  },
  {
    pageNum: 3,
    chapter: { zh: "第三章 · 180 毫秒的翻页呼吸", en: "CHAPTER III · THE 180MS PAGE-TURN BREATH" },
    title: { zh: "短促反相闪烁的仪式感", en: "The Ritual of the Brief Monochrome Flash" },
    readMinsLeft: 5,
    paragraphs: [
      {
        zh: "初次接触墨水屏的人常对翻页时那一瞬间的黑屏反相感到意外，但深度阅读者很快会爱上这 180 毫秒的停顿。它像翻动实体书页时发出的轻微纸张摩擦声，明确宣告上一章的落幕与新页面的展开。",
        en: "Newcomers sometimes notice the brief 180-millisecond polarity flash when turning an e-ink page, yet deep readers soon cherish it. Like the crisp rustle of turning linen paper, that pulse marks closure for the previous page and a clean slate for the next.",
      },
      {
        zh: "而在需要快速查阅目录或提笔勾勒思维导图时，硬件即时切换至 45 毫秒 Fast A2 模式，跳过反转脉冲，让专注节奏既可沉静如水，亦可敏捷如笔。",
        en: "When skimming tables of contents or sketching margins, switching to 45ms Fast A2 bypasses the full inversion pulse—letting one instrument balance contemplative reading and responsive note-taking.",
      },
    ],
    highlight: {
      quote: {
        zh: "这 180 毫秒的停顿，明确宣告上一章的落幕与新页面的展开。",
        en: "That 180ms pulse marks closure for the previous page and a clean slate for the next.",
      },
      note: {
        zh: "读者批注 · 10:08：可在顶部栏随时开关全刷闪烁，兼顾真实纸感与无障碍偏好。",
        en: "Reader Margin Note · 10:08 — Always pair authentic flash physics with an instant user toggle.",
      },
    },
  },
  {
    pageNum: 4,
    chapter: { zh: "终章 · 离线与长久陪伴", en: "EPILOGUE · OFFLINE PERMANENCE" },
    title: { zh: "把注意力还给真正重要的书", en: "Returning Attention to What Endures" },
    readMinsLeft: 2,
    paragraphs: [
      {
        zh: "打开飞行模式，一次充电足以陪伴六周的晨读与夜读。合上保护套后，屏幕以零毫瓦功耗静静定格着当前书目的黑白版画封面，等待你在下一个空闲的午后重新翻开。",
        en: "Turn on Airplane Mode and a single charge accompanies six weeks of morning and late-night chapters. Close the folio cover and the screen holds your book's monochrome plate at zero milliwatts, patiently awaiting the next quiet afternoon.",
      },
      {
        zh: "最好的数字界面从不试图占据你的全部时间，而是默默退后一步，让文字、思想与纸张本身成为唯一的主角。",
        en: "The finest digital craft never fights to harvest your minutes. It steps quietly aside so words, ideas, and the stillness of paper remain the sole protagonists.",
      },
    ],
    highlight: {
      quote: {
        zh: "最好的数字界面从不试图占据你的全部时间。",
        en: "The finest digital craft never fights to harvest your minutes.",
      },
      note: {
        zh: "读者批注 · 10:31：全书完。已归档至离线笔记库。",
        en: "Reader Margin Note · 10:31 — End of essay. Archived into offline reading notes.",
      },
    },
  },
];

export default function EInkReaderExample({ locale = "zh" }: { locale?: ReaderLocale }) {
  const isZh = locale === "zh";

  const [pageIdx, setPageIdx] = React.useState(0);
  const [drawerOpen, setDrawerOpen] = React.useState(true);
  const [fontSize, setFontSize] = React.useState<FontSizePreset>("19");
  const [leading, setLeading] = React.useState<LeadingPreset>("1.82");
  const [margin, setMargin] = React.useState<MarginPreset>("medium");
  const [align, setAlign] = React.useState<"left" | "justify">("left");
  const [refreshMode, setRefreshMode] = React.useState<"regal" | "a2">("regal");
  const [flashEnabled, setFlashEnabled] = React.useState(true);
  const [refreshSignal, setRefreshSignal] = React.useState(0);
  const [bookmarks, setBookmarks] = React.useState<number[]>([1]);
  const [noteExpanded, setNoteExpanded] = React.useState(true);

  const page = BOOK_PAGES[pageIdx];
  const isBookmarked = bookmarks.includes(page.pageNum);

  const triggerFlash = () => setRefreshSignal((n) => n + 1);

  const goToPage = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(BOOK_PAGES.length - 1, nextIdx));
    if (clamped === pageIdx) return;
    setPageIdx(clamped);
    triggerFlash();
  };

  const toggleBookmark = () => {
    setBookmarks((prev) =>
      prev.includes(page.pageNum)
        ? prev.filter((p) => p !== page.pageNum)
        : [...prev, page.pageNum]
    );
  };

  const marginPaddingClass =
    margin === "narrow"
      ? "px-4 sm:px-8"
      : margin === "medium"
        ? "px-5 sm:px-14"
        : "px-6 sm:px-24";

  const progressPct = Math.round(((pageIdx + 1) / BOOK_PAGES.length) * 100);

  return (
    <div className="ink-root min-h-full w-full overflow-x-hidden">
      <EInkStatusBar
        locale={locale}
        deviceLabel={isZh ? "沉浸书页 · 慢速阅读器" : "BOOK READER · DISTRACTION-FREE"}
        battery="91% · 39d"
        flashEnabled={flashEnabled}
        onToggleFlash={() => setFlashEnabled((v) => !v)}
        onFullRefresh={triggerFlash}
        refreshMode={refreshMode}
      />

      <div className="mx-auto max-w-[960px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Reader Control Strip */}
        <div
          style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
          className="mb-4 flex flex-wrap items-center justify-between gap-2 border-[1.5px] px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2">
            <EInkIcon icon={BookOpen} size="sm" />
            <span className="truncate text-xs font-semibold text-[var(--ink-primary)]">
              {isZh ? "《宁静计算与电子纸美学》" : "Calm Computing & E-Paper Craft"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <EInkButton
              size="sm"
              variant={drawerOpen ? "ink" : "paper"}
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <EInkIcon icon={Type} size="xs" />
              <span>{isZh ? "Aa 排版" : "Aa Layout"}</span>
            </EInkButton>
            <EInkButton
              size="sm"
              variant={isBookmarked ? "ink" : "paper"}
              onClick={toggleBookmark}
            >
              <EInkIcon icon={isBookmarked ? BookmarkCheck : Bookmark} size="xs" />
              <span>
                {isBookmarked
                  ? isZh
                    ? "已加书签"
                    : "Bookmarked"
                  : isZh
                    ? "书签"
                    : "Bookmark"}
              </span>
            </EInkButton>
          </div>
        </div>

        {/* Live Aa Typography Controls Drawer */}
        {drawerOpen ? (
          <div
            style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-surface)" }}
            className="mb-5 grid grid-cols-1 gap-4 border-[1.5px] p-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            <div className="min-w-0 space-y-1.5">
              <div className="ink-mono text-[10px] font-semibold uppercase text-[var(--ink-muted)]">
                {isZh ? "字号 (FONT SIZE)" : "FONT SIZE"}
              </div>
              <EInkSegmented
                value={fontSize}
                onChange={setFontSize}
                options={[
                  { value: "15", label: "15" },
                  { value: "17", label: "17" },
                  { value: "19", label: "19" },
                  { value: "22", label: "22" },
                ]}
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="ink-mono text-[10px] font-semibold uppercase text-[var(--ink-muted)]">
                {isZh ? "行距 (LEADING)" : "LINE SPACING"}
              </div>
              <EInkSegmented
                value={leading}
                onChange={setLeading}
                options={[
                  { value: "1.6", label: isZh ? "紧凑" : "Tight" },
                  { value: "1.82", label: isZh ? "标准" : "Std" },
                  { value: "2.05", label: isZh ? "宽松" : "Airy" },
                ]}
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="ink-mono text-[10px] font-semibold uppercase text-[var(--ink-muted)]">
                {isZh ? "页边距 (MARGINS)" : "PAGE MARGINS"}
              </div>
              <EInkSegmented
                value={margin}
                onChange={setMargin}
                options={[
                  { value: "narrow", label: isZh ? "窄" : "Narrow" },
                  { value: "medium", label: isZh ? "中" : "Med" },
                  { value: "wide", label: isZh ? "宽" : "Wide" },
                ]}
              />
            </div>

            <div className="min-w-0 space-y-1.5">
              <div className="ink-mono text-[10px] font-semibold uppercase text-[var(--ink-muted)]">
                {isZh ? "对齐与刷新" : "ALIGN & REFRESH"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <EInkButton
                  size="sm"
                  variant={align === "left" ? "ink" : "paper"}
                  onClick={() => setAlign("left")}
                  aria-label={isZh ? "左对齐" : "Align left"}
                >
                  <EInkIcon icon={AlignLeft} size="xs" />
                </EInkButton>
                <EInkButton
                  size="sm"
                  variant={align === "justify" ? "ink" : "paper"}
                  onClick={() => setAlign("justify")}
                  aria-label={isZh ? "两端对齐" : "Justify"}
                >
                  <EInkIcon icon={AlignJustify} size="xs" />
                </EInkButton>
                <EInkButton
                  size="sm"
                  variant="paper"
                  onClick={() => {
                    setRefreshMode((m) => (m === "regal" ? "a2" : "regal"));
                    triggerFlash();
                  }}
                >
                  <EInkIcon icon={RefreshCw} size="xs" />
                  <span className="ink-mono text-[10px]">
                    {refreshMode === "regal" ? "GC16" : "A2"}
                  </span>
                </EInkButton>
              </div>
            </div>
          </div>
        ) : null}

        {/* Main Book Sheet with Authentic 180ms Refresh Flash */}
        <EInkRefreshSurface
          refreshSignal={refreshSignal}
          flashEnabled={flashEnabled}
          mode={refreshMode}
          style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
          className="border-2"
        >
          {/* Running Book Header */}
          <div
            style={{ borderColor: "var(--ink-border-hair)" }}
            className="ink-mono flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3 text-[11px] text-[var(--ink-muted)]"
          >
            <span>{isZh ? page.chapter.zh : page.chapter.en}</span>
            <div className="flex items-center gap-2">
              {isBookmarked ? (
                <EInkBadge tone="ink">{isZh ? "已收藏书签" : "BOOKMARKED"}</EInkBadge>
              ) : null}
              <span>
                {isZh
                  ? `第 ${page.pageNum} / ${BOOK_PAGES.length} 页`
                  : `PAGE ${page.pageNum} OF ${BOOK_PAGES.length}`}
              </span>
            </div>
          </div>

          {/* Book Prose Area */}
          <article className={`py-8 sm:py-10 ${marginPaddingClass}`}>
            <h1 className="ink-book text-2xl font-medium leading-snug text-[var(--ink-primary)] sm:text-3xl">
              {isZh ? page.title.zh : page.title.en}
            </h1>

            <div
              style={{
                fontSize: `${fontSize}px`,
                lineHeight: Number(leading),
                textAlign: align,
              }}
              className="ink-book mt-6 space-y-5 text-[var(--ink-primary)]"
            >
              {page.paragraphs.map((para, idx) => (
                <p key={idx}>{isZh ? para.zh : para.en}</p>
              ))}
            </div>

            {/* Interactive Monochrome Highlight & Margin Annotation */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-surface)" }}
              className="mt-7 border-[1.5px] p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="ink-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ink-primary)]">
                  <EInkIcon icon={MessageSquareText} size="xs" />
                  <span>{isZh ? "页边灰阶划线批注" : "MONOCHROME HIGHLIGHT & NOTE"}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setNoteExpanded((v) => !v)}
                  className="ink-mono cursor-pointer text-[11px] underline text-[var(--ink-primary)]"
                >
                  {noteExpanded
                    ? isZh
                      ? "收起批注"
                      : "Hide Note"
                    : isZh
                      ? "展开批注"
                      : "Show Note"}
                </button>
              </div>
              <p
                style={{
                  backgroundColor: "var(--ink-primary)",
                  color: "var(--ink-on-solid)",
                }}
                className="ink-book mt-3 inline-block px-2 py-1 text-sm leading-relaxed"
              >
                “{isZh ? page.highlight.quote.zh : page.highlight.quote.en}”
              </p>
              {noteExpanded ? (
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {isZh ? page.highlight.note.zh : page.highlight.note.en}
                </p>
              ) : null}
            </div>
          </article>

          {/* Book Footer Progress & Page-Turn Controls */}
          <footer
            style={{ borderColor: "var(--ink-border)" }}
            className="border-t-[1.5px] px-5 py-4"
          >
            {/* Interactive Chapter Scrubber Dots */}
            <div className="mb-3 flex items-center gap-1.5">
              {BOOK_PAGES.map((p, idx) => {
                const active = idx === pageIdx;
                return (
                  <button
                    key={p.pageNum}
                    type="button"
                    onClick={() => goToPage(idx)}
                    aria-label={isZh ? `跳至第 ${p.pageNum} 页` : `Jump to page ${p.pageNum}`}
                    style={{
                      borderColor: "var(--ink-border)",
                      backgroundColor: active ? "var(--ink-primary)" : "var(--ink-page)",
                    }}
                    className="h-2.5 flex-1 cursor-pointer border"
                  />
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <EInkButton
                size="sm"
                variant="paper"
                disabled={pageIdx === 0}
                onClick={() => goToPage(pageIdx - 1)}
              >
                <EInkIcon icon={ArrowLeft} size="xs" />
                <span>{isZh ? "上一页" : "Prev Page"}</span>
              </EInkButton>

              <div className="ink-mono text-center text-[11px] text-[var(--ink-muted)]">
                {isZh
                  ? `${progressPct}% · 本章约剩 ${page.readMinsLeft} 分钟`
                  : `${progressPct}% · ${page.readMinsLeft} min left in chapter`}
              </div>

              <EInkButton
                size="sm"
                variant="ink"
                disabled={pageIdx === BOOK_PAGES.length - 1}
                onClick={() => goToPage(pageIdx + 1)}
              >
                <span>{isZh ? "下一页 (全刷)" : "Next Page (Flash)"}</span>
                <EInkIcon icon={ArrowRight} size="xs" />
              </EInkButton>
            </div>
          </footer>
        </EInkRefreshSurface>
      </div>
    </div>
  );
}
