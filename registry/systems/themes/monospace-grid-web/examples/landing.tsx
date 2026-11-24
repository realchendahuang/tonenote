import { Grid3X3 } from "lucide-react";
import * as React from "react";
import {
  MgwAsciiDiagram,
  MgwAsciiMeter,
  MgwAsciiSparkline,
  MgwBox,
  MgwButton,
  MgwCharRuler,
  MgwIcon,
  MgwSpecHeader,
  MgwTag,
  type MgwLocale,
} from "../primitives";

export default function MonospaceGridWebLanding({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [gridOverlay, setGridOverlay] = React.useState(true);
  const [measureCh, setMeasureCh] = React.useState<60 | 72 | 80>(72);
  const [complianceScore, setComplianceScore] = React.useState(88);
  const [activeFootnote, setActiveFootnote] = React.useState<1 | 2>(1);

  const PILLARS = [
    {
      num: "01",
      tag: "1CH × 1LH",
      title: isZh ? "绝对字符栅格韵律" : "STRICT CHARACTER-GRID RHYTHM",
      desc: isZh
        ? "全文锁定单一等宽字族与 1.5rem 基准行高，拨动标尺网格即可实时检视每个边框与文字的整数格对齐。"
        : "Every line, cell, and rule snaps to integer 1ch x 1.5rem multiples — inspectable live via the debug grid.",
    },
    {
      num: "02",
      tag: "UNICODE BOX",
      title: isZh ? "Unicode 框线与零圆角" : "UNICODE BORDERS & ZERO RADIUS",
      desc: isZh
        ? "彻底拒绝圆角、投影与渐变；利用 ┌─┬─┐、├── 与 2px 实线建立如同工程手册般不可动摇的结构秩序。"
        : "Zero border-radius, zero shadows, zero gradients — crisp 2px rules and ┌─┬─┐ box glyphs define all hierarchy.",
    },
    {
      num: "03",
      tag: "PLAIN HYPERTEXT",
      title: isZh ? "工程纸面与哑光石墨" : "DRAFTING PAPER & MATTE GRAPHITE",
      desc: isZh
        ? "浅色还原建筑工程白纸碳墨，深色转为哑光石墨粉笔白，彻底区别于绿色 CRT 终端与装饰卡片。"
        : "Pure carbon ink on drafting paper by day and chalk-white on matte graphite by night—zero CRT gimmicks.",
    },
  ];

  const ELEMENT_SPECIMENS = [
    {
      tag: "H1",
      syntax: "# HEADING LEVEL 1",
      lines: "2lh (3.0rem)",
      rule: isZh ? "全大写粗体 · 2px 下底线" : "UPPERCASE BOLD · 2px RULE",
    },
    {
      tag: "TABLE",
      syntax: "┌──┬──┐ border-collapse",
      lines: "1lh/row",
      rule: isZh ? "双线元数据表头 · 无阴影" : "DOUBLE-RULED SPEC HEADER",
    },
    {
      tag: "BTN",
      syntax: "[ ACTION ] 60ms steps(2)",
      lines: "1.5lh",
      rule: isZh ? "瞬时黑白反色 · 0px 直角" : "BINARY INK INVERSION · 0px",
    },
    {
      tag: "TREE",
      syntax: "├── dir/  └── file.txt",
      lines: "1lh/node",
      rule: isZh ? "可复制纯文本层级连线" : "COPY-PASTEABLE UNICODE TREE",
    },
  ];

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${gridOverlay ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1140px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* 1. Authentic the-monospace-web Specification Metadata Table */}
        <MgwSpecHeader
          title={isZh ? "等宽格志 · MONOGRID ALMANAC" : "MONOGRID ALMANAC"}
          subtitle={
            isZh
              ? "极简 1ch × 1lh 纯等宽字符栅格超文本系统 · 致敬 THE MONOSPACE WEB"
              : "Minimalist 1ch x 1lh character-grid plain-text web specification"
          }
          version="v1.04-RFC"
          measureCh={measureCh}
          gridOverlay={gridOverlay}
          onToggleGrid={setGridOverlay}
          locale={locale}
        />

        {/* 2. Live 1ch Column Drafting Ruler */}
        <MgwCharRuler
          measureCh={measureCh}
          label={isZh ? "1ch 实时字符标尺" : "LIVE 1ch CHARACTER COLUMN RULER"}
        />

        {/* 3. Hero Unicode Box Manifesto + Interactive ASCII Schematic Composer */}
        <MgwBox
          borderStyle="unicode"
          title={isZh ? "01 · 字符栅格宣言" : "01 · CHARACTER-GRID MANIFESTO"}
          meta={`GRID=1CH×1LH · ${measureCh}CH`}
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <MgwTag tone="neutral">ZERO RADIUS</MgwTag>
                <MgwTag tone="link">PLAIN HYPERTEXT</MgwTag>
                <MgwTag tone="ok">600 DPI PRINT</MgwTag>
              </div>

              <h1 className="text-[clamp(1.3rem,2.8vw,1.95rem)] leading-[1.35] font-bold text-[var(--mgw-ink)]">
                {isZh
                  ? "# 当界面回归纯粹的 1ch × 1lh 字符栅格，纯文本即成为建筑。"
                  : "# When every pixel obeys a 1ch x 1lh grid, plain text becomes architecture."}
              </h1>

              <p className="text-xs leading-[1.5rem] text-[var(--mgw-ink-secondary)] sm:text-sm">
                {isZh
                  ? "等宽格志摒弃一切圆角卡片、高斯模糊与伪 CRT 扫描线。标题、规格表、目录树、ASCII 流程图与方括号按钮皆严格落在整数字符单元格内[1]，复制进任意纯文本终端依然分毫不差[2]。"
                  : "Monogrid Almanac strips away soft pills, blur, and faux CRT glow. Headings, spec tables, ASCII schematics, and bracketed buttons lock strictly onto integer character cells[1] and survive plain-text copy-paste intact[2]."}
              </p>

              {/* Live Grid & Measure Controls */}
              <div className="flex flex-wrap items-center gap-2">
                <MgwButton variant="solid" onClick={() => setGridOverlay((v) => !v)}>
                  <MgwIcon icon={Grid3X3} size="xs" />
                  <span>
                    {gridOverlay
                      ? isZh
                        ? "隐藏栅格标尺"
                        : "HIDE GRID"
                      : isZh
                        ? "显示栅格标尺"
                        : "SHOW GRID"}
                  </span>
                </MgwButton>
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
                <MgwButton
                  size="sm"
                  variant="outline"
                  onClick={() => setComplianceScore((v) => (v >= 100 ? 64 : Math.min(100, v + 12)))}
                >
                  {isZh ? "+12% 步进" : "STEP +12%"}
                </MgwButton>
              </div>

              <div className="space-y-2.5">
                <MgwAsciiMeter
                  value={complianceScore}
                  label={isZh ? "页面整数行高对齐度" : "BASELINE CELL ALIGNMENT SCORE"}
                />
                <MgwAsciiSparkline
                  label={isZh ? "版面单元格吻合趋势" : "GRID SNAP TELEMETRY"}
                  values={[64, 70, 75, 82, 84, 90, 94, complianceScore]}
                />
              </div>
            </div>

            {/* Interactive 4-Mode Copyable Unicode Schematic Viewer */}
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <MgwAsciiDiagram initialKind="architecture" locale={locale} />
              <div
                style={{
                  borderColor: "var(--mgw-border)",
                  backgroundColor: "var(--mgw-bg-surface)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-1.5">
                  <span className="font-bold text-[var(--mgw-ink)]">
                    {isZh ? "脚注检视:" : "FOOTNOTES:"}
                  </span>
                  {([1, 2] as const).map((n) => (
                    <button
                      key={n}
                      type="button"
                      onClick={() => setActiveFootnote(n)}
                      style={{
                        borderColor: "var(--mgw-border)",
                        backgroundColor: activeFootnote === n ? "var(--mgw-ink)" : "var(--mgw-bg)",
                        color: activeFootnote === n ? "var(--mgw-on-ink)" : "var(--mgw-link)",
                      }}
                      className="cursor-pointer border px-1.5 py-0.5 text-[11px] font-bold"
                    >
                      [{n}]
                    </button>
                  ))}
                </div>
                <span className="text-[11px] text-[var(--mgw-ink-secondary)]">
                  {activeFootnote === 1
                    ? isZh
                      ? "[1] 1ch 宽 × 1.5rem 行高整数栅格"
                      : "[1] Strict 1ch x 1.5rem cell rhythm"
                    : isZh
                      ? "[2] 全量 Unicode 框线可直接复制"
                      : "[2] Literal Unicode copy-paste safe"}
                </span>
              </div>
            </div>
          </div>
        </MgwBox>

        {/* 4. Plain-Text Element Specimen Table */}
        <MgwBox
          borderStyle="double"
          title={isZh ? "02 · HTML 原始元素等宽约束表" : "02 · PLAIN-TEXT ELEMENT SPECIMEN MATRIX"}
          meta="ZERO SHADOW · ZERO BLUR"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[540px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-b-2 font-bold text-[var(--mgw-ink)] uppercase"
                >
                  <th className="px-3 py-2">ELEMENT</th>
                  <th className="px-3 py-2">{isZh ? "纯文本表达" : "PLAIN-TEXT GRAMMAR"}</th>
                  <th className="px-3 py-2">{isZh ? "基准行高" : "CADENCE"}</th>
                  <th className="px-3 py-2">{isZh ? "结构纪律" : "RULE"}</th>
                </tr>
              </thead>
              <tbody>
                {ELEMENT_SPECIMENS.map((row) => (
                  <tr
                    key={row.tag}
                    style={{ borderColor: "var(--mgw-border-subtle)" }}
                    className="border-b"
                  >
                    <td className="px-3 py-2 font-bold text-[var(--mgw-link)]">[{row.tag}]</td>
                    <td className="px-3 py-2 font-semibold text-[var(--mgw-ink)]">{row.syntax}</td>
                    <td className="px-3 py-2 text-[var(--mgw-ok)]">{row.lines}</td>
                    <td className="px-3 py-2 text-[var(--mgw-ink-secondary)]">{row.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </MgwBox>

        {/* 5. Three Structural Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <MgwBox key={item.num} borderStyle="single" title={`${item.num} // ${item.tag}`}>
              <h2 className="text-sm font-bold text-[var(--mgw-ink)]">{item.title}</h2>
              <p className="mt-2 text-xs leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                {item.desc}
              </p>
            </MgwBox>
          ))}
        </section>

        {/* 6. Plain-Text EOF Colophon */}
        <footer
          style={{
            borderColor: "var(--mgw-border)",
            backgroundColor: "var(--mgw-bg-surface)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-2 px-4 py-2.5 text-xs font-bold"
        >
          <span className="text-[var(--mgw-ink)]">
            EOF // MONOGRID ALMANAC · 1CH × 1LH · ZERO RADIUS
          </span>
          <span className="text-[var(--mgw-link)]">
            LIGHT #111111/#FFFFFF · DARK #EDEDEB/#0E0F0E
          </span>
        </footer>
      </div>
    </div>
  );
}
