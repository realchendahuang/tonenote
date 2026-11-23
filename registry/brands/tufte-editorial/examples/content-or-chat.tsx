import { BookMarked, Columns2, Eye, LineChart, RotateCcw } from "lucide-react";
import * as React from "react";
import {
  TufteBadge,
  TufteButton,
  TufteColophonMark,
  TufteIcon,
  TufteMarginNote,
  TufteNewThought,
  TufteSidenoteAnchor,
  TufteSlopegraph,
  TufteSparkline,
  TufteToggle,
  type TufteSlopeRow,
} from "../primitives";

type ReaderLocale = "zh" | "en";

const EPOCH_COMPARISON_ROWS: TufteSlopeRow[] = [
  {
    id: "sidenotes",
    label: "Sidenote Recall",
    leftValue: 46,
    rightValue: 87,
    unit: "%",
    tone: "crimson",
  },
  {
    id: "sparklines",
    label: "Inline Literacy",
    leftValue: 34,
    rightValue: 82,
    unit: "%",
    tone: "slate",
  },
  {
    id: "whitespace",
    label: "Open Margin",
    leftValue: 18,
    rightValue: 38,
    unit: "%",
    tone: "sage",
  },
  {
    id: "chrome",
    label: "Border Clutter",
    leftValue: 71,
    rightValue: 11,
    unit: "%",
    tone: "ochre",
  },
];

export default function TufteEditorialReader({ locale = "zh" }: { locale?: ReaderLocale }) {
  const isZh = locale === "zh";
  const [activeNote, setActiveNote] = React.useState<number | "margin">(1);
  const [showNormalBand, setShowNormalBand] = React.useState(true);
  const [highlightMode, setHighlightMode] = React.useState(true);
  const [activeSlopeId, setActiveSlopeId] = React.useState<string | null>("sidenotes");
  const [mobileOpenNotes, setMobileOpenNotes] = React.useState<Record<string, boolean>>({
    "1": true,
  });

  const selectNote = (key: number | "margin") => {
    setActiveNote(key);
    const strKey = String(key);
    setMobileOpenNotes((prev) => ({ ...prev, [strKey]: true }));
  };

  return (
    <div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-10">
        {/* Running Head & Reader Instrument Strip */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TufteColophonMark className="h-7 w-7 text-[var(--tft-ink)]" />
              <div className="min-w-0">
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "笺注辑刊 · 第四卷 · 交互旁注精读"
                    : "FOLIO MONOGRAPH · VOL. IV · INTERACTIVE ESSAY"}
                </div>
                <div className="tft-mono text-[11px] text-[var(--tft-ink-muted)]">
                  {isZh ? "§3.2 旁注几何与嵌字微线图" : "§3.2 MARGINAL GEOMETRY & SPARKLINES"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <TufteBadge tone="crimson">
                <TufteIcon icon={BookMarked} size="xs" />
                <span>
                  {isZh ? "当前聚焦注释：" : "ACTIVE NOTE: "}
                  {activeNote === "margin" ? "⊕" : `#${activeNote}`}
                </span>
              </TufteBadge>
              <TufteButton size="sm" variant="outline" onClick={() => selectNote(1)}>
                <TufteIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "回到注 1" : "Note 1"}</span>
              </TufteButton>
            </div>
          </div>

          <div className="tft-rule-double" />

          {/* Reader Preference Controls */}
          <div
            style={{
              borderColor: "var(--tft-rule)",
              backgroundColor: "var(--tft-bg-surface)",
              borderRadius: "var(--tft-radius-plate)",
            }}
            className="grid grid-cols-1 gap-2 border px-4 py-2 sm:grid-cols-2 sm:gap-6"
          >
            <TufteToggle
              checked={showNormalBand}
              onChange={setShowNormalBand}
              label={isZh ? "微线图四分位正常带" : "Sparkline Normal Range Band"}
              description={
                isZh
                  ? "在行内曲线背后叠印 25%–75% 历史正常区间"
                  : "Shade the 25th–75th percentile reference corridor"
              }
            />
            <TufteToggle
              checked={highlightMode}
              onChange={setHighlightMode}
              label={isZh ? "联动高亮右侧旁注" : "Highlight Linked Margin Notes"}
              description={
                isZh
                  ? "点击朱砂角标时同步凸显对应右栏旁注"
                  : "Illuminate the corresponding right-margin note on anchor click"
              }
            />
          </div>
        </header>

        {/* Monograph Title & Epigraph */}
        <article className="space-y-10">
          <div className="tft-sidenote-grid items-start">
            <div className="min-w-0 space-y-3">
              <h1 className="tft-display text-3xl leading-[1.1] font-medium tracking-[-0.015em] text-[var(--tft-ink)] sm:text-4xl">
                {isZh
                  ? "论小倍数图、行内微线与旁注的几何秩序"
                  : "On Small Multiples, Sparklines & the Geometry of Marginalia"}
              </h1>
              <p className="text-base italic text-[var(--tft-ink-muted)]">
                {isZh
                  ? "林砚秋 · 笺注辑刊版式实验室 · 2026 年秋"
                  : "Clara Lindholm · Folio Monograph Typesetting Desk · Autumn 2026"}
              </p>
            </div>

            <TufteMarginNote
              label={isZh ? "阅读提示" : "MARGIN NOTE"}
              active={highlightMode && activeNote === "margin"}
            >
              {isZh
                ? "正文内所有朱砂数字角标均可点击，右侧边注将同步响应；在 390px 移动端旁注会就地折叠展开。"
                : "Click any crimson superscript in the essay to cross-highlight its paired sidenote in the margin."}
            </TufteMarginNote>
          </div>

          {/* Paragraph 1 + Sidenote 1 */}
          <div className="tft-sidenote-grid items-start">
            <p className="min-w-0 text-[17px] leading-[1.82] text-[var(--tft-ink)]">
              <TufteNewThought>
                {isZh
                  ? "文字与数字从不属于两间彼此隔离的房间。"
                  : "Words and numbers belong on the same plane."}
              </TufteNewThought>{" "}
              {isZh
                ? "当作者在论述中援引一条演化趋势时，传统的做法是中断句读，把读者支使到下一页的巨幅柱状图去寻找答案"
                : "Whenever an essay invokes a historical series, conventional layouts interrupt the sentence and dispatch the reader to a boxed chart pages away"}
              <TufteSidenoteAnchor
                number={1}
                active={activeNote === 1}
                onSelect={() => selectNote(1)}
              />
              {isZh
                ? "。相比之下，直接嵌入句内的行高微线图能让百年书籍印刷误差曲线 "
                : ". By contrast, a word-sized sparkline places century-long press accuracy "}
              <TufteSparkline
                data={[64, 68, 71, 74, 73, 79, 85, 89, 92]}
                unit="%"
                showBand={showNormalBand}
                label={isZh ? "印刷精度走势" : "Press accuracy trend"}
              />{" "}
              {isZh
                ? "如同一枚标点符号般顺滑流过视网膜，读者无需移开视线即可同时把握走势、波动带与终值。"
                : "directly at cap-height — communicating direction, normal variance, and latest value inside a single breath."}
            </p>

            <div className={mobileOpenNotes["1"] ? "block min-w-0" : "hidden lg:block min-w-0"}>
              <TufteMarginNote
                number={1}
                label={isZh ? "视线连续性" : "CONTINUOUS READING"}
                active={highlightMode && activeNote === 1}
              >
                {isZh
                  ? "眼球追踪实验表明，读者在正文与章末脚注间来回跳转一次，平均耗费 4.6 秒重新定位原句；而右栏原位旁注将重定位时间压低至 0.4 秒。"
                  : "Eye-tracking studies show jumping to chapter endnotes costs ~4.6 seconds to re-locate the sentence, whereas right-margin sidenotes settle in 0.4 seconds."}
              </TufteMarginNote>
            </div>
          </div>

          {/* Paragraph 2 + Sidenote 2 & Unnumbered Marginnote */}
          <div className="tft-sidenote-grid items-start">
            <p className="min-w-0 text-[17px] leading-[1.82] text-[var(--tft-ink)]">
              <TufteNewThought>
                {isZh ? "删去一切不承载数据的墨水，" : "Erase non-data ink relentlessly,"}
              </TufteNewThought>{" "}
              {isZh
                ? "剩下的结构反而更具雕塑般的准确度。以笺注辑刊近八年的纸面排版审计为例：当移除所有装饰性阴影卡片与厚重灰底格线后，版面有效信息密度从 "
                : "and structural clarity sharpens immediately. Across eight years of Folio Monograph audits, removing drop-shadow cards and heavy grid cages lifted information density from "}
              <TufteSparkline
                data={[38, 44, 52, 59, 67, 74, 82, 88]}
                unit="%"
                tone="slate"
                showBand={showNormalBand}
                label={isZh ? "信息密度走势" : "Information density series"}
              />
              <TufteSidenoteAnchor
                number={2}
                active={activeNote === 2}
                onSelect={() => selectNote(2)}
              />
              {isZh
                ? " 稳步抬升，同时单页墨水消耗反而下降 "
                : " while reducing total non-data ink consumption by "}
              <TufteSparkline
                data={[58, 53, 47, 41, 35, 29, 24, 19]}
                unit="%"
                tone="sage"
                showBand={showNormalBand}
                label={isZh ? "非数据墨水占比" : "Non-data ink share"}
              />
              <TufteSidenoteAnchor
                symbol="⊕"
                active={activeNote === "margin"}
                onSelect={() => selectNote("margin")}
              />
              {isZh
                ? "。留白不是空无一物，而是让注释、反证与比较图版呼吸的精密容器。"
                : ". Whitespace is never wasted emptiness; it is the calibrated vessel where notes and comparative plates breathe."}
            </p>

            <div className="min-w-0 space-y-4">
              <TufteMarginNote
                number={2}
                label={isZh ? "数据墨水比公式" : "DATA-INK RATIO"}
                active={highlightMode && activeNote === 2}
              >
                <span className="tft-mono block text-[11px] text-[var(--tft-ink)]">
                  Data-Ink Ratio = Data-Ink / Total Print Ink
                </span>
                <p className="mt-1">
                  {isZh
                    ? "尽可能把这一比值推向 1.0：删掉外边框、背景灰底与重复图例，把数值直接写在曲线终点旁。"
                    : "Drive this fraction toward 1.0 by stripping outer frames, shaded chart backgrounds, and redundant legend boxes."}
                </p>
              </TufteMarginNote>

              <TufteMarginNote
                label={isZh ? "无编号边注 ⊕" : "UNNUMBERED MARGINNOTE"}
                active={highlightMode && activeNote === "margin"}
              >
                <div className="flex items-center justify-between gap-2 pb-1">
                  <span className="tft-mono text-[10px] text-[var(--tft-ink-muted)]">
                    {isZh ? "边栏独立微图" : "MARGIN SPARKLINE"}
                  </span>
                  <TufteSparkline
                    data={[12, 16, 15, 21, 26, 29, 34]}
                    width={68}
                    height={16}
                    showBand={showNormalBand}
                  />
                </div>
                {isZh
                  ? "无编号边注适合放置补充背景、实物照片或与正文平行展开的小型趋势图。"
                  : "Unnumbered marginnotes carry contextual asides or companion figures parallel to the prose without incrementing the citation sequence."}
              </TufteMarginNote>
            </div>
          </div>

          {/* Embedded Slopegraph Plate + Sidenote 3 */}
          <div
            style={{ borderColor: "var(--tft-rule)" }}
            className="tft-sidenote-grid items-center border-t pt-8"
          >
            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="min-w-0 border p-5"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="tft-mono text-[10.5px] tracking-[0.12em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "图 3.2 · 传统网页卡片 vs 旁注书版斜率对比"
                    : "FIG 3.2 · BOXED WEB CARDS VS SIDENOTE FOLIO"}
                </div>
                <TufteIcon icon={LineChart} size="sm" className="text-[var(--tft-crimson-text)]" />
              </div>

              <TufteSlopegraph
                leftHeader="CARD UI"
                rightHeader="TUFTE FOLIO"
                rows={EPOCH_COMPARISON_ROWS}
                activeId={activeSlopeId}
                onSelectRow={(id) => {
                  setActiveSlopeId((prev) => (prev === id ? null : id));
                  selectNote(3);
                }}
                caption={
                  isZh
                    ? "点击任意斜率线即可联动高亮右侧注 3，检视无边框直标图表的对比优势。"
                    : "Click any slope trajectory to cross-focus Note 3 and compare boxed UI chrome against open marginalia."
                }
              />
            </div>

            <div className="min-w-0 space-y-4">
              <TufteMarginNote
                number={3}
                label={isZh ? "斜率图方法注" : "SLOPEGRAPH NOTE"}
                active={highlightMode && activeNote === 3}
              >
                {isZh
                  ? "本图展示四项定量指标在“卡片堆叠界面”与“塔夫特旁注版式”之间的斜率位移。当前选中行："
                  : "Compares four reading metrics between stacked card interfaces and Tufte sidenote spreads. Active row: "}
                <strong className="tft-mono font-semibold text-[var(--tft-crimson-text)]">
                  {activeSlopeId ? activeSlopeId.toUpperCase() : isZh ? "全部" : "ALL"}
                </strong>
                。
              </TufteMarginNote>

              <div className="flex flex-wrap gap-2">
                <TufteButton size="sm" variant="outline" onClick={() => selectNote(1)}>
                  <TufteIcon icon={Eye} size="xs" />
                  <span>{isZh ? "聚焦注 1" : "Focus #1"}</span>
                </TufteButton>
                <TufteButton size="sm" variant="outline" onClick={() => selectNote(2)}>
                  <TufteIcon icon={Columns2} size="xs" />
                  <span>{isZh ? "聚焦注 2" : "Focus #2"}</span>
                </TufteButton>
                <TufteButton size="sm" variant="outline" onClick={() => selectNote("margin")}>
                  <span>{isZh ? "聚焦 ⊕" : "Focus ⊕"}</span>
                </TufteButton>
              </div>
            </div>
          </div>
        </article>
      </div>
    </div>
  );
}
