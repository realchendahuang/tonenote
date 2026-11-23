import { Grid3X3 } from "lucide-react";
import * as React from "react";
import {
  MgwAsciiMeter,
  MgwBox,
  MgwButton,
  MgwIcon,
  MgwMonogram,
  MgwTag,
  MgwToggle,
  type MgwLocale,
} from "../primitives";

export default function MonospaceGridWebLanding({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [gridOverlay, setGridOverlay] = React.useState(true);
  const [complianceScore, setComplianceScore] = React.useState(88);

  const PILLARS = [
    {
      num: "01",
      tag: "1CH × 1LH",
      title: isZh ? "绝对字符栅格韵律" : "STRICT CHARACTER-GRID RHYTHM",
      desc: isZh
        ? "全文锁定单一等宽字族与 1.5rem 基准行高，点击右上标尺即可直观检视每个边框与文字的整数格对齐。"
        : "Every line, cell, and rule snaps to integer 1ch × 1.5rem multiples — inspectable live via the grid ruler.",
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
      title: isZh ? "纯文本超文本双极可读性" : "DUAL-POLARITY PLAIN HYPERTEXT",
      desc: isZh
        ? "浅色为 18.8:1 碳墨工程白纸，深色为 16.5:1 哑光石墨纸，区别于绿色 CRT 终端与衬线学术排版。"
        : "18.8:1 carbon ink on drafting paper in light mode and 16.5:1 chalk on matte graphite in dark mode.",
    },
  ];

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${gridOverlay ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1120px] space-y-6 px-4 py-6 sm:px-8 sm:py-10">
        {/* Authentic the-monospace-web Specification Header Table */}
        <section className="overflow-x-auto">
          <table
            style={{
              borderColor: "var(--mgw-border)",
              backgroundColor: "var(--mgw-bg-elevated)",
            }}
            className="w-full min-w-[540px] border-collapse border-2 text-left text-xs"
          >
            <tbody>
              <tr style={{ borderColor: "var(--mgw-border)" }} className="border-b-2">
                <td
                  colSpan={2}
                  rowSpan={2}
                  style={{ borderColor: "var(--mgw-border)" }}
                  className="border-r-2 p-3 align-top"
                >
                  <div className="flex items-center gap-2">
                    <MgwMonogram />
                    <span className="text-base font-bold uppercase text-[var(--mgw-ink)]">
                      {isZh ? "等宽格志 · MONOGRID ALMANAC" : "MONOGRID ALMANAC"}
                    </span>
                  </div>
                  <div className="mt-1 text-xs text-[var(--mgw-ink-secondary)]">
                    {isZh
                      ? "极简 1ch × 1lh 纯等宽字符栅格超文本系统"
                      : "Minimalist 1ch x 1lh character-grid plain-text web specification"}
                  </div>
                </td>
                <td
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-r-2 px-3 py-1.5 font-bold"
                >
                  {isZh ? "版本" : "VERSION"}
                </td>
                <td className="px-3 py-1.5 font-bold text-[var(--mgw-link)]">v1.04-RFC</td>
              </tr>
              <tr style={{ borderColor: "var(--mgw-border)" }} className="border-b-2">
                <td
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-r-2 px-3 py-1.5 font-bold"
                >
                  {isZh ? "许可" : "LICENSE"}
                </td>
                <td className="px-3 py-1.5 font-bold text-[var(--mgw-ok)]">MIT / CLEAN-ROOM</td>
              </tr>
              <tr>
                <td
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-r-2 px-3 py-1.5 font-bold"
                >
                  {isZh ? "栅格基准" : "GRID UNIT"}
                </td>
                <td style={{ borderColor: "var(--mgw-border)" }} className="border-r-2 px-3 py-1.5">
                  1ch × 1.5rem (0px radius)
                </td>
                <td
                  style={{
                    borderColor: "var(--mgw-border)",
                    backgroundColor: "var(--mgw-bg-surface)",
                  }}
                  className="border-r-2 px-3 py-1.5 font-bold"
                >
                  {isZh ? "标尺叠加" : "DEBUG GRID"}
                </td>
                <td className="px-3 py-1.5">
                  <MgwToggle
                    checked={gridOverlay}
                    onChange={setGridOverlay}
                    label={gridOverlay ? "ON" : "OFF"}
                  />
                </td>
              </tr>
            </tbody>
          </table>
        </section>

        {/* Hero Unicode Box Manifesto */}
        <MgwBox
          borderStyle="unicode"
          title={isZh ? "01 · 字符栅格宣言" : "01 · CHARACTER-GRID MANIFESTO"}
          meta="GRID=1CH×1LH"
        >
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <MgwTag tone="neutral">ZERO RADIUS</MgwTag>
                <MgwTag tone="link">PLAIN HYPERTEXT</MgwTag>
                <MgwTag tone="ok">WCAG 2.1 AA</MgwTag>
              </div>

              <h1 className="text-[clamp(1.35rem,3vw,2rem)] leading-[1.35] font-bold text-[var(--mgw-ink)]">
                {isZh
                  ? "# 当界面回归纯粹的 1ch × 1lh 字符栅格，信息本身即成为建筑。"
                  : "# When every pixel obeys a 1ch × 1lh grid, plain text becomes architecture."}
              </h1>

              <p className="text-xs leading-[1.5rem] text-[var(--mgw-ink-secondary)] sm:text-sm">
                {isZh
                  ? "等宽格志摒弃一切圆角卡片、柔和阴影与伪 CRT 荧光特效。所有标题、规格表、流程图与按钮均严格落在整数字符格内，让技术文档与超文本工具拥有历久弥新的结构清晰度。"
                  : "Monogrid Almanac strips away soft pills, drop shadows, and faux CRT glow. Headings, tables, ASCII diagrams, and bracketed buttons lock cleanly onto character cells for enduring technical clarity."}
              </p>

              <div className="flex flex-wrap items-center gap-2.5">
                <MgwButton variant="solid" onClick={() => setGridOverlay((v) => !v)}>
                  <MgwIcon icon={Grid3X3} size="xs" />
                  <span>
                    {gridOverlay
                      ? isZh
                        ? "关闭栅格标尺"
                        : "HIDE GRID RULER"
                      : isZh
                        ? "开启栅格标尺"
                        : "SHOW GRID RULER"}
                  </span>
                </MgwButton>
                <MgwButton
                  variant="outline"
                  onClick={() => setComplianceScore((v) => (v >= 100 ? 64 : Math.min(100, v + 12)))}
                >
                  <span>{isZh ? "步进对齐度 +12%" : "STEP ALIGNMENT +12%"}</span>
                </MgwButton>
              </div>

              <MgwAsciiMeter
                value={complianceScore}
                label={isZh ? "页面整数行高对齐率" : "BASELINE CELL ALIGNMENT SCORE"}
              />
            </div>

            {/* Literal ASCII Architecture Box */}
            <div className="min-w-0 lg:col-span-5">
              <div
                style={{
                  borderColor: "var(--mgw-border)",
                  backgroundColor: "var(--mgw-bg-sunken)",
                }}
                className="overflow-x-auto border-2 p-3 text-xs leading-[1.35]"
              >
                <div className="mb-2 font-bold text-[var(--mgw-link)]">
                  {isZh ? "FIG 1. 纯等宽盒模型拓扑" : "FIG 1. MONOSPACE BOX TOPOLOGY"}
                </div>
                <pre className="m-0 text-[11px] leading-[1.4] text-[var(--mgw-ink)]">
                  {`┌──────────────────────────────────┐
│  HEADER TABLE  (2px SOLID RULE)  │
├─────────────────┬────────────────┤
│  LEFT RAIL      │  MAIN LEDGER   │
│  ├── [ALL]      │  ┌──┬────────┐ │
│  ├── [DRAFT]    │  │ID│ TITLE  │ │
│  └── [RATIFIED] │  └──┴────────┘ │
├─────────────────┴────────────────┤
│  FOOTNOTES [1][2] · RADIUS: 0px  │
└──────────────────────────────────┘`}
                </pre>
              </div>
            </div>
          </div>
        </MgwBox>

        {/* Three Structural Pillars */}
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
      </div>
    </div>
  );
}
