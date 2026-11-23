import { RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  MgwAsciiMeter,
  MgwBox,
  MgwButton,
  MgwIcon,
  MgwInput,
  MgwTabs,
  MgwTag,
  type MgwLocale,
} from "../primitives";

type RfcState = "all" | "ratified" | "draft" | "errata";

interface RfcRecord {
  id: string;
  code: string;
  title: { zh: string; en: string };
  state: Exclude<RfcState, "all">;
  updated: string;
  widthCh: number;
  completion: number;
  summary: { zh: string; en: string };
}

const RFCS: RfcRecord[] = [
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
      zh: "修正高对比度 [ERROR] 告警框在哑光石墨深色模式下的边框色差，确保全场景 >= 6.4:1。",
      en: "Revises [ERROR] alert contrast in matte graphite dark mode to keep all error copy >= 6.4:1.",
    },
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
  },
];

export default function MonospaceGridWebWorkspace({ locale = "zh" }: { locale?: MgwLocale }) {
  const isZh = locale === "zh";
  const [filter, setFilter] = React.useState<RfcState>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(RFCS[0].id);

  const visible = RFCS.filter((item) => {
    const matchState = filter === "all" || item.state === filter;
    const q = query.trim().toLowerCase();
    const matchQ =
      q.length === 0 ||
      item.code.toLowerCase().includes(q) ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q);
    return matchState && matchQ;
  });

  const active = visible.find((r) => r.id === selectedId) ?? visible[0] ?? null;

  return (
    <div className="mgw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] px-4 py-6 sm:px-8 sm:py-8">
        <MgwBox
          borderStyle="double"
          title={
            isZh ? "等宽格志 // 纯文本 RFC 规格台账" : "MONOGRID LEDGER // PLAIN-TEXT RFC INDEX"
          }
          meta={`COUNT=${visible.length}/${RFCS.length}`}
        >
          <div className="space-y-4">
            {/* Filter & Search Row */}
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
              <div className="relative w-full sm:w-64">
                <MgwInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "检索编号或标题..." : "Filter code or title..."}
                  aria-label={isZh ? "检索 RFC" : "Search RFC ledger"}
                  className="pr-8"
                />
                <MgwIcon
                  icon={Search}
                  size="xs"
                  className="pointer-events-none absolute top-2.5 right-2.5 text-[var(--mgw-ink-muted)]"
                />
              </div>
            </div>

            {/* Split Ledger Table + Inspector */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-8">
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
                          className="border-b-2 font-bold uppercase text-[var(--mgw-ink)]"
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
                              <td className="px-3 py-2 font-bold text-[var(--mgw-link)]">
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
                              <td className="px-3 py-2 text-right text-[var(--mgw-ink-muted)]">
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

              {/* Right Inspector */}
              <div className="min-w-0 lg:col-span-4">
                {active ? (
                  <MgwBox borderStyle="unicode" title={active.code} meta={`${active.widthCh}ch`}>
                    <div className="space-y-3 text-xs">
                      <div className="font-bold text-[var(--mgw-ink)]">
                        {isZh ? active.title.zh : active.title.en}
                      </div>
                      <p className="leading-[1.5rem] text-[var(--mgw-ink-secondary)]">
                        {isZh ? active.summary.zh : active.summary.en}
                      </p>
                      <MgwAsciiMeter
                        value={active.completion}
                        label={isZh ? "审核完成度" : "SPEC COMPLETION"}
                      />
                      <div className="text-[11px] text-[var(--mgw-ink-muted)]">
                        UPDATED: {active.updated} · MEASURE: {active.widthCh}ch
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
