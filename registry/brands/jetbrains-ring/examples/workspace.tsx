import { CheckCircle2, Filter, GitBranch, Plus, RefreshCw, RotateCcw, Tag } from "lucide-react";
import * as React from "react";
import {
  ForgelineMark,
  JbrAlert,
  JbrButton,
  JbrIcon,
  JbrIsland,
  JbrQueryBar,
  type JbrQueryToken,
  JbrTag,
  type JbrTone,
} from "../primitives";

type IssueState = "Open" | "In Progress" | "Verified" | "Blocked";
type Priority = "Critical" | "Major" | "Normal";

interface IssueRecord {
  key: string;
  project: "CORE" | "KRNL" | "UI";
  title: { zh: string; en: string };
  state: IssueState;
  priority: Priority;
  subsystem: string;
  assignee: string;
  branch: string;
  updated: string;
  votes: number;
  summary: { zh: string; en: string };
}

const INITIAL_ISSUES: IssueRecord[] = [
  {
    key: "CORE-2418",
    project: "CORE",
    title: {
      zh: "增量索引重建期间并发读锁引发 400ms 卡顿",
      en: "Concurrent read lock stalls incremental index rebuild by 400ms",
    },
    state: "In Progress",
    priority: "Critical",
    subsystem: "Indexing",
    assignee: "l.chen",
    branch: "fix/core-2418-rwlock",
    updated: "12m ago",
    votes: 14,
    summary: {
      zh: "在切换超过 600 个文件的 Git 分支后，语法树增量索引线程与代码补全读锁发生短暂竞争。改为分段无锁快照可消除 UI 阻塞。",
      en: "After switching Git branches touching >600 files, the incremental PSI indexer contends with completion read locks. Segmented lock-free snapshots remove UI stutter.",
    },
  },
  {
    key: "KRNL-894",
    project: "KRNL",
    title: {
      zh: "LSP 悬停类型签名未正确折行超长泛型参数",
      en: "LSP hover signature overflows on deeply nested generic bounds",
    },
    state: "Open",
    priority: "Major",
    subsystem: "LSP",
    assignee: "m.novak",
    branch: "feat/lsp-hover-wrap",
    updated: "38m ago",
    votes: 9,
    summary: {
      zh: "当 TypeScript 或 Rust 函数签名超过 120 列时，悬浮窗文档代码块需要按逗号智能换行并保持等宽缩进对齐。",
      en: "When TypeScript or Rust signatures exceed 120 columns, quick-doc hover popups should soft-wrap on type parameter commas while preserving monospace indentation.",
    },
  },
  {
    key: "UI-1102",
    project: "UI",
    title: {
      zh: "200% HiDPI 下编辑器行号槽右侧分割线出现亚像素模糊",
      en: "Subpixel hairline blur on editor gutter divider at 200% HiDPI",
    },
    state: "Verified",
    priority: "Normal",
    subsystem: "Islands UI",
    assignee: "s.tanaka",
    branch: "fix/ui-1102-gutter",
    updated: "2h ago",
    votes: 5,
    summary: {
      zh: "将工具窗岛屿分隔线从 0.5px 缩放值对齐至整数物理像素，已通过 macOS Retina 与 Windows 150% 验证。",
      en: "Snapped island divider widths to integer device pixels; verified crisp across macOS Retina and Windows 150% scaling.",
    },
  },
  {
    key: "CORE-2409",
    project: "CORE",
    title: {
      zh: "远程构建缓存校验遇到损坏 gzip 分片时未自动回退本地编译",
      en: "Corrupted remote cache shard fails to fall back to local compile",
    },
    state: "Blocked",
    priority: "Critical",
    subsystem: "Build Cache",
    assignee: "a.petrov",
    branch: "fix/cache-fallback",
    updated: "3h ago",
    votes: 19,
    summary: {
      zh: "当对象存储返回截断压缩流时构建直接以 exit 137 退出；等待上游存储网关补齐 CRC32C 响应头。",
      en: "Truncated cache streams currently abort with exit 137 instead of recompiling locally; blocked on object-store CRC32C header rollout.",
    },
  },
  {
    key: "KRNL-881",
    project: "KRNL",
    title: {
      zh: "Query Assist 自动补全在中文输入法组合态提前触发提交",
      en: "Query Assist autocomplete commits prematurely during CJK IME composition",
    },
    state: "Open",
    priority: "Major",
    subsystem: "Query Assist",
    assignee: "l.chen",
    branch: "fix/ime-composition",
    updated: "5h ago",
    votes: 11,
    summary: {
      zh: "需要在 keydown 监听中检查 event.isComposing，避免拼音选词回车误触发缺陷检索表单提交。",
      en: "Guard keydown submission with event.isComposing so confirming Chinese IME candidates does not prematurely submit the issue query.",
    },
  },
];

const STATE_TONE: Record<IssueState, JbrTone> = {
  Open: "primary",
  "In Progress": "purple",
  Verified: "success",
  Blocked: "danger",
};

const PRIORITY_TONE: Record<Priority, JbrTone> = {
  Critical: "danger",
  Major: "warning",
  Normal: "default",
};

export default function JetBrainsRingWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [issues, setIssues] = React.useState<IssueRecord[]>(INITIAL_ISSUES);
  const [tokens, setTokens] = React.useState<JbrQueryToken[]>([{ key: "sort", value: "updated" }]);
  const [queryText, setQueryText] = React.useState("");
  const [stateFilter, setStateFilter] = React.useState<IssueState | "ALL">("ALL");
  const [selectedKey, setSelectedKey] = React.useState<string>("CORE-2418");
  const [refreshing, setRefreshing] = React.useState(false);

  const filteredIssues = React.useMemo(() => {
    const q = queryText.trim().toLowerCase();
    return issues.filter((item) => {
      if (stateFilter !== "ALL" && item.state !== stateFilter) return false;
      for (const tok of tokens) {
        if (tok.key === "project" && item.project.toLowerCase() !== tok.value.toLowerCase()) {
          return false;
        }
        if (tok.key === "priority" && item.priority.toLowerCase() !== tok.value.toLowerCase()) {
          return false;
        }
      }
      if (!q) return true;
      return (
        item.key.toLowerCase().includes(q) ||
        item.title.zh.toLowerCase().includes(q) ||
        item.title.en.toLowerCase().includes(q) ||
        item.subsystem.toLowerCase().includes(q) ||
        item.assignee.toLowerCase().includes(q)
      );
    });
  }, [issues, queryText, stateFilter, tokens]);

  const activeIssue =
    filteredIssues.find((i) => i.key === selectedKey) ?? filteredIssues[0] ?? null;

  const toggleProjectToken = (project: "CORE" | "KRNL" | "UI") => {
    setTokens((prev) => {
      const exists = prev.some((t) => t.key === "project" && t.value === project);
      const rest = prev.filter((t) => t.key !== "project");
      return exists ? rest : [...rest, { key: "project", value: project }];
    });
  };

  const resetAllFilters = () => {
    setTokens([{ key: "sort", value: "updated" }]);
    setQueryText("");
    setStateFilter("ALL");
  };

  const markVerified = (key: string) => {
    setIssues((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, state: "Verified", updated: "just now" } : item
      )
    );
  };

  const handleRefresh = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--jbr-bg)",
        color: "var(--jbr-ink)",
        fontFamily: "var(--jbr-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-3">
        {/* Top Query Assist & 28px Toolbar Island */}
        <JbrIsland
          title={
            <span className="flex items-center gap-2">
              <ForgelineMark className="h-5 w-5" />
              <span>
                {isZh
                  ? "Forgeline Issue Tracker · 缺陷检索工作台"
                  : "Forgeline Issue Tracker · Query Assist"}
              </span>
            </span>
          }
          headerRight={
            <div className="flex flex-wrap items-center gap-1.5">
              <JbrButton variant="default" size="sm" loading={refreshing} onClick={handleRefresh}>
                {!refreshing ? <JbrIcon icon={RefreshCw} size="xs" /> : null}
                {isZh ? "刷新" : "Sync"}
              </JbrButton>
              <JbrButton
                variant="primary"
                size="sm"
                onClick={() => {
                  const newKey = `CORE-${2420 + issues.length}`;
                  const created: IssueRecord = {
                    key: newKey,
                    project: "CORE",
                    title: {
                      zh: "增量构建缓存预热超时诊断日志补全",
                      en: "Emit diagnostic trace on remote build cache warm-up timeout",
                    },
                    state: "Open",
                    priority: "Major",
                    subsystem: "Build Cache",
                    assignee: "l.chen",
                    branch: `fix/${newKey.toLowerCase()}`,
                    updated: "just now",
                    votes: 1,
                    summary: {
                      zh: "新建缺陷草稿：在缓存拉取超过 3 秒时记录目标镜像节点与 TLS 握手耗时。",
                      en: "Newly filed draft: log mirror node and TLS handshake latency whenever cache restore exceeds 3s.",
                    },
                  };
                  setIssues((prev) => [created, ...prev]);
                  setSelectedKey(newKey);
                }}
              >
                <JbrIcon icon={Plus} size="xs" />
                {isZh ? "新建缺陷" : "New Issue"}
              </JbrButton>
            </div>
          }
          bodyClassName="space-y-2.5 p-3.5"
        >
          <JbrQueryBar
            tokens={tokens}
            value={queryText}
            onChange={setQueryText}
            onRemoveToken={(idx) => setTokens((prev) => prev.filter((_, i) => i !== idx))}
            onClear={resetAllFilters}
            onSubmit={handleRefresh}
            placeholder={
              isZh
                ? "按编号、子系统或负责人筛选（例如 CORE-2418、LSP、l.chen）..."
                : "Filter by key, subsystem, or assignee (e.g. CORE-2418, LSP, l.chen)..."
            }
            submitLabel={isZh ? "执行查询" : "Search"}
            loading={refreshing}
          />

          {/* Compact Filter Chips Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--jbr-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px] font-medium"
              >
                <JbrIcon icon={Filter} size="xs" />
                {isZh ? "状态：" : "State:"}
              </span>
              {(["ALL", "Open", "In Progress", "Blocked", "Verified"] as const).map((st) => (
                <JbrTag
                  key={st}
                  tone={st === "ALL" ? "default" : STATE_TONE[st]}
                  active={stateFilter === st}
                  onClick={() => setStateFilter(st)}
                >
                  {st === "ALL" ? (isZh ? "全部" : "All") : st}
                </JbrTag>
              ))}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              <span
                style={{ color: "var(--jbr-ink-muted)" }}
                className="inline-flex items-center gap-1 text-[11px] font-medium"
              >
                <JbrIcon icon={Tag} size="xs" />
                {isZh ? "项目：" : "Project:"}
              </span>
              {(["CORE", "KRNL", "UI"] as const).map((proj) => {
                const isActive = tokens.some((t) => t.key === "project" && t.value === proj);
                return (
                  <JbrTag
                    key={proj}
                    tone={isActive ? "primary" : "default"}
                    active={isActive}
                    onClick={() => toggleProjectToken(proj)}
                  >
                    {proj}
                  </JbrTag>
                );
              })}
            </div>
          </div>
        </JbrIsland>

        {/* Split Islands: Dense Table + Right Detail Inspector */}
        <div className="grid gap-3 lg:grid-cols-12">
          <JbrIsland
            className="lg:col-span-8"
            title={
              isZh
                ? `匹配结果 (${filteredIssues.length} / ${issues.length})`
                : `Matching Issues (${filteredIssues.length} / ${issues.length})`
            }
            headerRight={
              <span
                style={{ color: "var(--jbr-ink-muted)", fontFamily: "var(--jbr-font-mono)" }}
                className="jbr-tabular text-[11px]"
              >
                {isZh ? "按最近更新排序" : "sort: updated desc"}
              </span>
            }
            bodyClassName="p-0"
          >
            {filteredIssues.length === 0 ? (
              <div className="p-4">
                <JbrAlert
                  tone="warning"
                  title={
                    isZh ? "当前查询条件没有匹配到任何缺陷" : "Zero issues match your active query"
                  }
                  action={
                    <JbrButton variant="default" size="sm" onClick={resetAllFilters}>
                      <JbrIcon icon={RotateCcw} size="xs" />
                      {isZh ? "重置查询" : "Reset Query"}
                    </JbrButton>
                  }
                >
                  {isZh
                    ? "请移除部分项目令牌或清空关键字，恢复全部活动冲刺条目。"
                    : "Remove project tokens or clear the search input to restore active sprint records."}
                </JbrAlert>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--jbr-surface-inset)",
                        borderColor: "var(--jbr-divider)",
                        color: "var(--jbr-ink-muted)",
                      }}
                      className="border-b text-[11px] font-semibold uppercase tracking-[0.05em]"
                    >
                      <th className="px-3.5 py-2">{isZh ? "编号" : "Key"}</th>
                      <th className="px-2.5 py-2">{isZh ? "摘要" : "Summary"}</th>
                      <th className="px-2.5 py-2">{isZh ? "状态" : "State"}</th>
                      <th className="px-2.5 py-2">{isZh ? "优先级" : "Priority"}</th>
                      <th className="px-3 py-2 text-right">{isZh ? "负责人" : "Assignee"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredIssues.map((row) => {
                      const selected = activeIssue?.key === row.key;
                      return (
                        <tr
                          key={row.key}
                          onClick={() => setSelectedKey(row.key)}
                          style={{
                            backgroundColor: selected ? "var(--jbr-primary-soft)" : "transparent",
                            borderColor: "var(--jbr-divider)",
                          }}
                          className="jbr-btn-motion cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-3.5 py-2.5 align-middle whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedKey(row.key)}
                              style={{
                                color: "var(--jbr-primary-ink)",
                                fontFamily: "var(--jbr-font-mono)",
                              }}
                              className="jbr-focus-ring jbr-tabular rounded-[3px] text-[12px] font-semibold"
                            >
                              {row.key}
                            </button>
                          </td>
                          <td className="max-w-[260px] px-2.5 py-2.5 align-middle">
                            <div
                              style={{ color: "var(--jbr-ink)" }}
                              className="truncate text-[12px] font-medium"
                            >
                              {isZh ? row.title.zh : row.title.en}
                            </div>
                            <div
                              style={{
                                color: "var(--jbr-ink-muted)",
                                fontFamily: "var(--jbr-font-mono)",
                              }}
                              className="mt-0.5 text-[10px]"
                            >
                              {row.subsystem} · {row.updated}
                            </div>
                          </td>
                          <td className="px-2.5 py-2.5 align-middle whitespace-nowrap">
                            <JbrTag tone={STATE_TONE[row.state]} dot>
                              {row.state}
                            </JbrTag>
                          </td>
                          <td className="px-2.5 py-2.5 align-middle whitespace-nowrap">
                            <JbrTag tone={PRIORITY_TONE[row.priority]}>{row.priority}</JbrTag>
                          </td>
                          <td
                            style={{
                              color: "var(--jbr-ink-secondary)",
                              fontFamily: "var(--jbr-font-mono)",
                            }}
                            className="px-3 py-2.5 text-right align-middle text-[11px] whitespace-nowrap"
                          >
                            {row.assignee}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </JbrIsland>

          {/* Right Split Inspector Island */}
          <JbrIsland
            className="lg:col-span-4"
            activeAccent={Boolean(activeIssue)}
            title={
              activeIssue ? (
                <span style={{ fontFamily: "var(--jbr-font-mono)" }}>{activeIssue.key}</span>
              ) : isZh ? (
                "缺陷详情检视"
              ) : (
                "Issue Inspector"
              )
            }
            headerRight={
              activeIssue ? (
                <JbrTag tone={STATE_TONE[activeIssue.state]} dot>
                  {activeIssue.state}
                </JbrTag>
              ) : null
            }
            bodyClassName="space-y-3 p-3.5"
          >
            {activeIssue ? (
              <div key={activeIssue.key} className="jbr-panel-in space-y-3">
                <h4 className="text-[13px] leading-[1.45] font-semibold">
                  {isZh ? activeIssue.title.zh : activeIssue.title.en}
                </h4>
                <p
                  style={{ color: "var(--jbr-ink-secondary)" }}
                  className="text-[12px] leading-[1.6]"
                >
                  {isZh ? activeIssue.summary.zh : activeIssue.summary.en}
                </p>

                <dl
                  style={{
                    backgroundColor: "var(--jbr-surface-inset)",
                    borderColor: "var(--jbr-border)",
                    borderRadius: "var(--jbr-radius-md)",
                  }}
                  className="space-y-2 border p-2.5 text-[11px]"
                >
                  {[
                    { k: isZh ? "子系统" : "Subsystem", v: activeIssue.subsystem },
                    { k: isZh ? "优先级" : "Priority", v: activeIssue.priority },
                    { k: isZh ? "关联分支" : "Git Branch", v: activeIssue.branch },
                    { k: isZh ? "负责人" : "Assignee", v: activeIssue.assignee },
                    { k: isZh ? "投票数" : "Votes", v: `+${activeIssue.votes}` },
                  ].map((pair) => (
                    <div key={pair.k} className="flex items-center justify-between gap-2">
                      <dt style={{ color: "var(--jbr-ink-muted)" }}>{pair.k}</dt>
                      <dd
                        style={{ color: "var(--jbr-ink)", fontFamily: "var(--jbr-font-mono)" }}
                        className="jbr-tabular truncate font-medium"
                      >
                        {pair.v}
                      </dd>
                    </div>
                  ))}
                </dl>

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <JbrButton
                    variant="success"
                    size="md"
                    disabled={activeIssue.state === "Verified"}
                    onClick={() => markVerified(activeIssue.key)}
                  >
                    <JbrIcon icon={CheckCircle2} size="sm" />
                    {activeIssue.state === "Verified"
                      ? isZh
                        ? "已验证通过"
                        : "Verified"
                      : isZh
                        ? "标记已验证"
                        : "Mark Verified"}
                  </JbrButton>
                  <JbrButton variant="default" size="md">
                    <JbrIcon icon={GitBranch} size="sm" />
                    {isZh ? "查看提交" : "View Diff"}
                  </JbrButton>
                </div>
              </div>
            ) : (
              <p style={{ color: "var(--jbr-ink-muted)" }} className="text-[12px]">
                {isZh
                  ? "选择左侧任意缺陷以检视关联分支与日志。"
                  : "Select an issue row to inspect branch metadata."}
              </p>
            )}
          </JbrIsland>
        </div>
      </div>
    </div>
  );
}
