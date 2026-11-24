import { Grid3X3, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  MgwAsciiMeter,
  MgwAsciiSparkline,
  MgwBox,
  MgwButton,
  MgwCharRuler,
  MgwIcon,
  MgwInput,
  MgwTabs,
  MgwTag,
  MgwToggle,
  type MgwLocale,
} from "../primitives";

type RfcState = "all" | "ratified" | "draft" | "errata";
type SortField = "code" | "completion" | "updated";

interface RfcRecord {
  id: string;
  code: string;
  title: { zh: string; en: string };
  state: Exclude<RfcState, "all">;
  updated: string;
  widthCh: number;
  completion: number;
  summary: { zh: string; en: string };
  diffLines: string[];
}

const INITIAL_RFCS: RfcRecord[] = [
  {
    id: "rfc-01",
    code: "MGW-001",
    title: { zh: "1ch × 1lh 基线网格约束规范", en: "1ch x 1lh Baseline Grid Invariants" },
    state: "ratified",
    updated: "2026-04-12",
    widthCh: 72,
    completion: 100,
    summary: {
      zh: "规定所有标题、表格单元格与段落间距必须为 1.5rem（1lh）的整数倍，禁止任意小数像素偏移。",
      en: "Mandates integer 1.5rem (1lh) vertical cadence across headings, tables, and callouts with zero subpixel drift.",
    },
    diffLines: [
      "- line-height: 1.42; border-radius: 8px;",
      "+ line-height: 1.5rem; border-radius: 0px;",
      "+ background-size: 1ch 1.5rem;",
    ],
  },
  {
    id: "rfc-02",
    code: "MGW-004",
    title: { zh: "Unicode 框线表与 ASCII 树状结构", en: "Unicode Box-Drawing Tables & Trees" },
    state: "ratified",
    updated: "2026-05-03",
    widthCh: 80,
    completion: 100,
    summary: {
      zh: "定义 ┌─┬─┐ / ├─┼─┤ / └─┴─┘ 与 ├── 目录树的等宽安全换行及移动端横向滚动策略。",
      en: "Defines safe rendering and horizontal scroll wrappers for Unicode box tables and ASCII directory trees.",
    },
    diffLines: [
      "- box-shadow: 0 8px 24px rgba(0,0,0,0.12);",
      "+ border: 2px solid var(--mgw-border);",
      "+ overflow-x: auto; white-space: pre;",
    ],
  },
  {
    id: "rfc-03",
    code: "MGW-009",
    title: { zh: "双语全角汉字与半角等宽字符对齐", en: "CJK Full-Width & Latin 1ch Pairing" },
    state: "draft",
    updated: "2026-06-18",
    widthCh: 68,
    completion: 72,
    summary: {
      zh: "探索中英文混排时汉字 2ch 占位与 JetBrains Mono / Noto Sans SC 混排基线的视觉校准。",
      en: "Investigates clean 2ch full-width CJK pairing alongside 1ch JetBrains Mono Latin prose and numerals.",
    },
    diffLines: [
      '- font-family: "Inter", sans-serif;',
      '+ font-family: "JetBrains Mono", "Noto Sans SC", monospace;',
      "+ font-variant-numeric: tabular-nums;",
    ],
  },
  {
    id: "rfc-04",
    code: "MGW-012",
    title: { zh: "纯文本表单错误边界与无障碍告警", en: "Plain-Text Form Error Boundaries" },
    state: "errata",
    updated: "2026-06-25",
    widthCh: 64,
    completion: 44,
    summary: {
      zh: "规范纯文本 [ERROR] 勘误框线在工程纸与哑光石墨底色下的实线边框和清晰警示语。",
      en: "Standardizes plain-text [ERROR] errata frames with solid 2px borders across paper and graphite.",
    },
    diffLines: [
      "- border-radius: 6px; box-shadow: 0 0 8px red;",
      "+ border: 2px solid var(--mgw-err); border-radius: 0px;",
      '+ prefix: "[ERROR] "; font-weight: 700;',
    ],
  },
  {
    id: "rfc-05",
    code: "MGW-015",
    title: { zh: "无动效零圆角印刷导出协议", en: "Zero-Radius Print Stylesheet Contract" },
    state: "draft",
    updated: "2026-07-02",
    widthCh: 76,
    completion: 60,
    summary: {
      zh: "确保任何 Monogrid 页面可直接通过浏览器打印为等宽单色工程规格书而无须重写布局。",
      en: "Ensures every Monogrid page prints directly to crisp monochrome engineering manuals without layout breaks.",
    },
    diffLines: [
      "- transition: all 300ms ease-in-out;",
      "+ transition: background-color 60ms steps(2, end);",
      "+ @media print { background: #ffffff; color: #111111; }",
    ],
  },
  {
    id: "rfc-06",
    code: "MGW-019",
    title: { zh: "方括号指令按钮与瞬时反色交互", en: "Bracketed Buttons & Binary Inversion" },
    state: "ratified",
    updated: "2026-07-19",
    widthCh: 72,
    completion: 96,
    summary: {
      zh: "规定所有动作触发器采用 [ ACTION ] 方括号纯文本形态，悬停 60ms 阶跃反色。",
      en: "Standardizes [ ACTION ] bracketed controls with crisp 60ms stepped black-on-white inversion.",
    },
    diffLines: [
      "- border-radius: 9999px; filter: drop-shadow(...);",
      "+ border-radius: 0px; border: 2px solid var(--mgw-border);",
      "+ :hover { background: var(--mgw-ink); color: var(--mgw-on-ink); }",
    ],
  },
  {
    id: "rfc-07",
    code: "MGW-022",
    title: { zh: "等宽 ASCII 块状火花线与计量槽", en: "ASCII Block Sparklines & Cell Meters" },
    state: "draft",
    updated: "2026-08-04",
    widthCh: 72,
    completion: 80,
    summary: {
      zh: "使用 Unicode U+2581..U+2588 块元素构建零 SVG 依赖的轻量趋势图与进度槽。",
      en: "Builds zero-SVG telemetry sparklines and meters strictly from Unicode U+2581..U+2588 blocks.",
    },
    diffLines: [
      "- <canvas className='chart-blur' />",
      "+ [████████████░░░░]  75%",
      "+ ▁▂▃▄▅▆▇█  (strict 1ch pitch)",
    ],
  },
];

export default function MonospaceGridWebWorkspace({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [records, setRecords] = React.useState<RfcRecord[]>(INITIAL_RFCS);
  const [filter, setFilter] = React.useState<RfcState>("all");
  const [sortBy, setSortBy] = React.useState<SortField>("code");
  const [query, setQuery] = React.useState("");
  const [gridDebug, setGridDebug] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>(INITIAL_RFCS[0].id);

  const visible = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = records.filter((item) => {
      const matchState = filter === "all" || item.state === filter;
      const matchQ =
        q.length === 0 ||
        item.code.toLowerCase().includes(q) ||
        item.title.zh.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q);
      return matchState && matchQ;
    });
    return [...list].sort((a, b) => {
      if (sortBy === "completion") return b.completion - a.completion;
      if (sortBy === "updated") return b.updated.localeCompare(a.updated);
      return a.code.localeCompare(b.code);
    });
  }, [records, filter, query, sortBy]);

  const active = visible.find((r) => r.id === selectedId) ?? visible[0] ?? null;

  const updateRecordState = (id: string, nextState: Exclude<RfcState, "all">) => {
    setRecords((prev) =>
      prev.map((rec) =>
        rec.id === id
          ? {
              ...rec,
              state: nextState,
              completion: nextState === "ratified" ? 100 : nextState === "errata" ? 50 : 75,
            }
          : rec
      )
    );
  };

  return (
    <div
      className={`mgw-root min-h-full w-full overflow-x-hidden ${gridDebug ? "mgw-grid-debug" : ""}`}
    >
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MgwCharRuler
          measureCh={72}
          label={isZh ? "RFC 台账工作区 · 1ch 标尺" : "RFC LEDGER WORKBENCH · 1ch RULER"}
        />

        <MgwBox
          borderStyle="double"
          title={
            isZh ? "等宽格志 // 纯文本 RFC 规格台账" : "MONOGRID LEDGER // PLAIN-TEXT RFC INDEX"
          }
          meta={`COUNT=${visible.length}/${records.length} · SORT=${sortBy.toUpperCase()}`}
        >
          <div className="space-y-4">
            {/* Filter, Sort, Search & Grid Toggle Row */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <MgwTabs
                className="border-b-0 pb-0"
                value={filter}
                onChange={setFilter}
                options={[
                  { value: "all", label: isZh ? "全部" : "ALL" },
                  { value: "ratified", label: isZh ? "已核准" : "RATIFIED" },
                  { value: "draft", label: isZh ? "草案" : "DRAFT" },
                  { value: "errata", label: isZh ? "勘误" : "ERRATA" },
                ]}
              />

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {(["code", "completion", "updated"] as const).map((field) => (
                    <MgwButton
                      key={field}
                      size="sm"
                      variant={sortBy === field ? "solid" : "outline"}
                      onClick={() => setSortBy(field)}
                    >
                      {field}
                    </MgwButton>
                  ))}
                </div>
                <MgwToggle
                  checked={gridDebug}
                  onChange={setGridDebug}
                  label={isZh ? "网格" : "GRID"}
                />
              </div>
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <div className="relative min-w-0 flex-1">
                <MgwInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "检索 RFC 编号或标题..." : "Filter RFC code or title..."}
                  aria-label={isZh ? "检索 RFC" : "Search RFC ledger"}
                  className="pr-8"
                />
                <MgwIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute top-2.5 right-2.5 text-[var(--mgw-ink-muted)]"
                />
              </div>
              <MgwAsciiSparkline
                label={isZh ? "完成率" : "PASS"}
                values={records.map((r) => r.completion)}
              />
            </div>

            {/* Split Ledger Table + Inspector */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-7">
                {visible.length === 0 ? (
                  <div
                    style={{
                      borderColor: "var(--mgw-border)",
                      backgroundColor: "var(--mgw-bg-surface)",
                    }}
                    className="flex flex-col items-center gap-3 border-2 px-4 py-10 text-center text-xs"
                  >
                    <div className="font-bold text-[var(--mgw-ink)]">
                      {isZh
                        ? "[0 RESULT] 未检索到匹配规格文档"
                        : "[0 RESULT] NO MATCHING RFC RECORDS"}
                    </div>
                    <p className="max-w-sm text-[var(--mgw-ink-muted)]">
                      {isZh
                        ? "请清除关键词或恢复 [全部] 状态过滤器。"
                        : "Clear the query or restore the [ALL] ledger filter."}
                    </p>
                    <MgwButton
                      size="sm"
                      variant="solid"
                      onClick={() => {
                        setFilter("all");
                        setQuery("");
                      }}
                    >
                      <MgwIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重置筛选" : "RESET"}</span>
                    </MgwButton>
                  </div>
                ) : (
                  <div
                    style={{ borderColor: "var(--mgw-border)" }}
                    className="overflow-x-auto border-2"
                  >
                    <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                      <thead>
                        <tr
                          style={{
                            borderColor: "var(--mgw-border)",
                            backgroundColor: "var(--mgw-bg-surface)",
                          }}
                          className="border-b-2 font-bold text-[var(--mgw-ink)] uppercase"
                        >
                          <th className="px-3 py-2">CODE</th>
                          <th className="px-3 py-2">{isZh ? "规格标题" : "TITLE"}</th>
                          <th className="px-3 py-2">{isZh ? "状态" : "STATE"}</th>
                          <th className="px-3 py-2 text-right">{isZh ? "更新日期" : "UPDATED"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visible.map((rec) => {
                          const sel = active?.id === rec.id;
                          return (
                            <tr
                              key={rec.id}
                              onClick={() => setSelectedId(rec.id)}
                              style={{
                                borderColor: "var(--mgw-border-subtle)",
                                backgroundColor: sel ? "var(--mgw-link-soft)" : "transparent",
                              }}
                              className="cursor-pointer border-b hover:bg-[var(--mgw-link-soft)]"
                            >
                              <td className="px-3 py-2 font-bold whitespace-nowrap text-[var(--mgw-link)]">
                                {sel ? "▸ " : "  "}
                                {rec.code}
                              </td>
                              <td className="px-3 py-2 font-medium text-[var(--mgw-ink)]">
                                {isZh ? rec.title.zh : rec.title.en}
                              </td>
                              <td className="px-3 py-2">
                                <MgwTag
                                  tone={
                                    rec.state === "ratified"
                                      ? "ok"
                                      : rec.state === "draft"
                                        ? "warn"
                                        : "err"
                                  }
                                >
                                  {rec.state}
                                </MgwTag>
                              </td>
                              <td className="px-3 py-2 text-right whitespace-nowrap text-[var(--mgw-ink-muted)]">
                                {rec.updated}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              {/* Right Plain-Text RFC Inspector + Live Spec Diff */}
              <div className="min-w-0 lg:col-span-5">
                {active ? (
                  <MgwBox borderStyle="unicode" title={active.code} meta={`${active.widthCh}ch`}>
                    <div className="space-y-3.5 text-xs">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="font-bold text-[var(--mgw-ink)]">
                          {isZh ? active.title.zh : active.title.en}
                        </div>
                        <MgwTag
                          tone={
                            active.state === "ratified"
                              ? "ok"
                              : active.state === "draft"
                                ? "warn"
                                : "err"
                          }
                        >
                          {active.state}
                        </MgwTag>
                      </div>

                      <p className="leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                        {isZh ? active.summary.zh : active.summary.en}
                      </p>

                      <MgwAsciiMeter
                        value={active.completion}
                        label={isZh ? "审核完成度" : "SPEC COMPLETION"}
                      />

                      {/* Literal Plain-Text Unified Diff */}
                      <div
                        style={{
                          borderColor: "var(--mgw-border)",
                          backgroundColor: "var(--mgw-bg-sunken)",
                        }}
                        className="overflow-x-auto border-2 p-2.5 text-[11px] leading-[1.45]"
                      >
                        <div className="mb-1 flex items-center justify-between font-bold text-[var(--mgw-ink-muted)]">
                          <span>DIFF // {active.code.toLowerCase()}.css</span>
                          <MgwIcon icon={Grid3X3} size="xs" />
                        </div>
                        {active.diffLines.map((line, i) => (
                          <div
                            key={i}
                            className={
                              line.startsWith("+")
                                ? "font-semibold text-[var(--mgw-ok)]"
                                : "text-[var(--mgw-err)]"
                            }
                          >
                            {line}
                          </div>
                        ))}
                      </div>

                      {/* Interactive Status Transitions */}
                      <div className="flex flex-wrap gap-2 pt-1">
                        <MgwButton
                          size="sm"
                          variant={active.state === "ratified" ? "solid" : "outline"}
                          onClick={() => updateRecordState(active.id, "ratified")}
                        >
                          {isZh ? "核准" : "RATIFY"}
                        </MgwButton>
                        <MgwButton
                          size="sm"
                          variant={active.state === "draft" ? "solid" : "outline"}
                          onClick={() => updateRecordState(active.id, "draft")}
                        >
                          {isZh ? "退回草案" : "DRAFT"}
                        </MgwButton>
                        <MgwButton
                          size="sm"
                          variant={active.state === "errata" ? "solid" : "outline"}
                          onClick={() => updateRecordState(active.id, "errata")}
                        >
                          {isZh ? "标记勘误" : "ERRATA"}
                        </MgwButton>
                      </div>

                      <div className="border-t border-[var(--mgw-border-subtle)] pt-2 text-[11px] text-[var(--mgw-ink-muted)]">
                        UPDATED: {active.updated} · MEASURE: {active.widthCh}ch · RADIUS: 0px
                      </div>
                    </div>
                  </MgwBox>
                ) : null}
              </div>
            </div>
          </div>
        </MgwBox>
      </div>
    </div>
  );
}
