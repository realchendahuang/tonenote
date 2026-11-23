import { ArrowRight, CheckCircle2, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  AdsButton,
  AdsIcon,
  AdsLozenge,
  type AdsLozengeAppearance,
  AdsSurface,
  RelaySprintMark,
} from "../primitives";

type BoardStatus = "todo" | "inprogress" | "inreview" | "done";

interface SprintIssue {
  key: string;
  title: { zh: string; en: string };
  epic: string;
  epicTone: AdsLozengeAppearance;
  points: number;
  assignee: string;
  status: BoardStatus;
}

const INITIAL_ISSUES: SprintIssue[] = [
  {
    key: "RS-412",
    title: {
      zh: "归一化暗色模式四级海拔阴影令牌",
      en: "Normalize 4-tier dark elevation shadow tokens",
    },
    epic: "TOKENS",
    epicTone: "new",
    points: 5,
    assignee: "YL",
    status: "inprogress",
  },
  {
    key: "RS-418",
    title: {
      zh: "为 Lozenge 徽章补齐 WCAG AA 对比度单测",
      en: "Add WCAG AA contrast checks for Lozenge variants",
    },
    epic: "A11Y",
    epicTone: "inprogress",
    points: 3,
    assignee: "MC",
    status: "inreview",
  },
  {
    key: "RS-421",
    title: {
      zh: "修复 390px 移动端看板横向溢出",
      en: "Fix 390px mobile horizontal board overflow",
    },
    epic: "BOARD",
    epicTone: "moved",
    points: 2,
    assignee: "ST",
    status: "todo",
  },
  {
    key: "RS-407",
    title: {
      zh: "上线 RFC-09 评论区快捷键与通知钩子",
      en: "Ship RFC-09 comment shortcuts & webhook sync",
    },
    epic: "WIKI",
    epicTone: "success",
    points: 5,
    assignee: "KR",
    status: "done",
  },
  {
    key: "RS-425",
    title: {
      zh: "解决多选批量流转时的并发锁冲突",
      en: "Resolve optimistic lock conflict on bulk transition",
    },
    epic: "BOARD",
    epicTone: "removed",
    points: 8,
    assignee: "YL",
    status: "inprogress",
  },
];

const COLUMNS: Array<{
  id: BoardStatus;
  label: { zh: string; en: string };
  tone: AdsLozengeAppearance;
}> = [
  { id: "todo", label: { zh: "待排期 TO DO", en: "TO DO" }, tone: "default" },
  { id: "inprogress", label: { zh: "进行中 IN PROGRESS", en: "IN PROGRESS" }, tone: "inprogress" },
  { id: "inreview", label: { zh: "评审中 IN REVIEW", en: "IN REVIEW" }, tone: "moved" },
  { id: "done", label: { zh: "已完成 DONE", en: "DONE" }, tone: "success" },
];

const NEXT_STATUS: Record<BoardStatus, BoardStatus> = {
  todo: "inprogress",
  inprogress: "inreview",
  inreview: "done",
  done: "todo",
};

export default function AtlassianWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [issues, setIssues] = React.useState<SprintIssue[]>(INITIAL_ISSUES);
  const [epicFilter, setEpicFilter] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedKey, setSelectedKey] = React.useState<string>("RS-412");

  const filtered = issues.filter((issue) => {
    const matchEpic = epicFilter === "ALL" || issue.epic === epicFilter;
    const matchQ =
      !query.trim() ||
      issue.key.toLowerCase().includes(query.toLowerCase()) ||
      issue.title.zh.toLowerCase().includes(query.toLowerCase()) ||
      issue.title.en.toLowerCase().includes(query.toLowerCase());
    return matchEpic && matchQ;
  });

  const activeIssue = issues.find((i) => i.key === selectedKey) ?? issues[0];

  const advanceIssue = (key: string) => {
    setIssues((prev) =>
      prev.map((item) => (item.key === key ? { ...item, status: NEXT_STATUS[item.status] } : item))
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Sprint Board Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <RelaySprintMark className="h-7 w-7" />
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold tracking-[-0.02em]">
                  {isZh ? "Sprint 24 敏捷冲刺看板" : "Sprint 24 Active Board"}
                </h1>
                <AdsLozenge appearance="inprogress" isBold>
                  {isZh ? "剩余 4 天" : "4 DAYS LEFT"}
                </AdsLozenge>
              </div>
              <p style={{ color: "var(--ads-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? "点击卡片推进状态列，或在下方详情卡检视关联史诗与点数"
                  : "Click Advance on any card to move it across columns or inspect details below"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div
              style={{
                backgroundColor: "var(--ads-bg)",
                border: "1.5px solid var(--ads-border-strong)",
                borderRadius: "var(--ads-radius-sm)",
              }}
              className="ads-input-shell flex items-center gap-1.5 px-2.5 py-1"
            >
              <AdsIcon icon={Search} size="xs" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索 RS-412 或标题…" : "Search RS-412 or title…"}
                style={{ color: "var(--ads-ink)" }}
                className="w-36 bg-transparent text-xs outline-none sm:w-44"
              />
            </div>
            {(["ALL", "TOKENS", "A11Y", "BOARD", "WIKI"] as const).map((ep) => (
              <AdsButton
                key={ep}
                variant={epicFilter === ep ? "primary" : "default"}
                size="sm"
                onClick={() => setEpicFilter(ep)}
              >
                {ep}
              </AdsButton>
            ))}
          </div>
        </div>

        {/* 4-Column Sunken Board */}
        {filtered.length === 0 ? (
          <AdsSurface
            elevation="sunken"
            className="flex flex-col items-center gap-2.5 py-10 text-center"
          >
            <p className="text-xs font-bold">
              {isZh ? "当前筛选条件下没有事项卡片" : "No sprint issues match your filter"}
            </p>
            <AdsButton
              variant="default"
              size="sm"
              onClick={() => {
                setEpicFilter("ALL");
                setQuery("");
              }}
            >
              <AdsIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
            </AdsButton>
          </AdsSurface>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {COLUMNS.map((col) => {
              const colIssues = filtered.filter((i) => i.status === col.id);
              return (
                <AdsSurface key={col.id} elevation="sunken" className="min-w-0 space-y-2.5 p-2.5">
                  <div className="flex items-center justify-between px-1">
                    <AdsLozenge appearance={col.tone}>{col.label[locale]}</AdsLozenge>
                    <span
                      style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-ink-muted)" }}
                      className="ads-tabular text-[11px] font-bold"
                    >
                      {colIssues.length}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {colIssues.map((issue) => {
                      const isSel = issue.key === activeIssue.key;
                      return (
                        <AdsSurface
                          key={issue.key}
                          elevation="raised"
                          onClick={() => setSelectedKey(issue.key)}
                          style={{
                            border: isSel
                              ? "1.5px solid var(--ads-border-focus)"
                              : "1.5px solid transparent",
                          }}
                          className="ads-card-in cursor-pointer space-y-2 p-3 transition-colors"
                        >
                          <div className="text-xs leading-snug font-semibold">
                            {issue.title[locale]}
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-1.5">
                            <AdsLozenge appearance={issue.epicTone}>{issue.epic}</AdsLozenge>
                            <div className="flex items-center gap-1.5">
                              <span
                                style={{
                                  backgroundColor: "var(--ads-bg-neutral)",
                                  color: "var(--ads-ink-secondary)",
                                  fontFamily: "var(--ads-font-mono)",
                                }}
                                className="ads-tabular rounded-full px-1.5 py-0.5 text-[10px] font-bold"
                              >
                                {issue.points}
                              </span>
                              <span
                                style={{
                                  fontFamily: "var(--ads-font-mono)",
                                  color: "var(--ads-ink-muted)",
                                }}
                                className="text-[10px] font-semibold"
                              >
                                {issue.key}
                              </span>
                            </div>
                          </div>
                          <div className="flex items-center justify-between border-t border-[var(--ads-border)] pt-2">
                            <span
                              style={{
                                backgroundColor: "var(--ads-blue-soft)",
                                color: "var(--ads-blue-ink)",
                              }}
                              className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[9px] font-bold"
                            >
                              {issue.assignee}
                            </span>
                            <AdsButton
                              variant="subtle"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                advanceIssue(issue.key);
                              }}
                            >
                              <span>
                                {issue.status === "done"
                                  ? isZh
                                    ? "重开"
                                    : "Reopen"
                                  : isZh
                                    ? "推进"
                                    : "Advance"}
                              </span>
                              <AdsIcon icon={ArrowRight} size="xs" />
                            </AdsButton>
                          </div>
                        </AdsSurface>
                      );
                    })}
                  </div>
                </AdsSurface>
              );
            })}
          </div>
        )}

        {/* Selected Issue Overlay Detail Strip */}
        <AdsSurface
          elevation="overlay"
          className="flex flex-wrap items-center justify-between gap-3 p-4"
        >
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                className="text-xs font-bold"
              >
                {activeIssue.key}
              </span>
              <AdsLozenge appearance={activeIssue.epicTone}>{activeIssue.epic}</AdsLozenge>
              <AdsLozenge
                appearance={COLUMNS.find((c) => c.id === activeIssue.status)?.tone ?? "default"}
                isBold
              >
                {COLUMNS.find((c) => c.id === activeIssue.status)?.label[locale]}
              </AdsLozenge>
            </div>
            <div className="text-sm font-bold">{activeIssue.title[locale]}</div>
          </div>
          <AdsButton variant="primary" size="sm" onClick={() => advanceIssue(activeIssue.key)}>
            <AdsIcon icon={CheckCircle2} size="xs" />
            <span>
              {activeIssue.status === "done"
                ? isZh
                  ? "移回待排期"
                  : "Move to To Do"
                : isZh
                  ? "流转至下一列"
                  : "Transition Next Stage"}
            </span>
          </AdsButton>
        </AdsSurface>
      </div>
    </div>
  );
}
