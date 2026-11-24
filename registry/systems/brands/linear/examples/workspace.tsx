import {
  Check,
  Command,
  Filter,
  FolderKanban,
  Inbox,
  Layers,
  Plus,
  Search,
  Sparkles,
  User,
  X,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  LinearApertureMark,
  LinearButton,
  LinearIcon,
  LinearKbd,
  LinearPriorityIcon,
  LinearStatusIcon,
  LinearTag,
  type LinearIssueStatus,
  type LinearLocale,
  type LinearPriority,
  type LinearTagTone,
} from "../primitives";

interface IssueItem {
  id: string;
  titleZh: string;
  titleEn: string;
  status: LinearIssueStatus;
  priority: LinearPriority;
  label: string;
  tone: LinearTagTone;
  assignee: string;
  updated: string;
}

const INITIAL_ISSUES: IssueItem[] = [
  {
    id: "ORB-418",
    titleZh: "为 ⌘K 命令面板实现实时指令过滤与键盘上下选行",
    titleEn: "Wire live command filtering and keyboard navigation in ⌘K palette",
    status: "in-progress",
    priority: "urgent",
    label: "Command",
    tone: "indigo",
    assignee: "KL",
    updated: "2m",
  },
  {
    id: "ORB-415",
    titleZh: "优化万级 Issue 列表虚拟滚动内存占用与首屏水合耗时",
    titleEn: "Reduce virtualized issue list memory footprint and cold hydration time",
    status: "in-progress",
    priority: "high",
    label: "Performance",
    tone: "blue",
    assignee: "YN",
    updated: "14m",
  },
  {
    id: "ORB-411",
    titleZh: "支持在项目视图中按自定义周期批量顺延未完成任务",
    titleEn: "Allow batch-rolling unfinished cycle issues into the next active sprint",
    status: "todo",
    priority: "high",
    label: "Cycles",
    tone: "amber",
    assignee: "AR",
    updated: "1h",
  },
  {
    id: "ORB-407",
    titleZh: "将 Cycle 24 燃尽指标接入 WebSocket 增量推送",
    titleEn: "Stream Cycle 24 velocity metrics over incremental WebSocket delta",
    status: "todo",
    priority: "medium",
    label: "Engine",
    tone: "indigo",
    assignee: "KL",
    updated: "3h",
  },
  {
    id: "ORB-402",
    titleZh: "修复 iOS 客户端离线编辑草稿重新联网后的冲突合并",
    titleEn: "Resolve offline draft merge conflicts on iOS reconnect",
    status: "done",
    priority: "medium",
    label: "Mobile",
    tone: "green",
    assignee: "MS",
    updated: "5h",
  },
  {
    id: "ORB-395",
    titleZh: "支持自定义 Git 分支命名模板（team/id-slug）",
    titleEn: "Support custom git branch copy templates (team/id-slug)",
    status: "backlog",
    priority: "low",
    label: "Git Sync",
    tone: "neutral",
    assignee: "YN",
    updated: "1d",
  },
];

const COPY = {
  zh: {
    workspace: "Orbit Core",
    nav: [
      { id: "inbox", label: "收件箱", icon: Inbox, count: 3 },
      { id: "issues", label: "全部任务", icon: Layers, count: 6 },
      { id: "cycles", label: "Cycle 24", icon: Zap, count: 4 },
      { id: "projects", label: "项目路线", icon: FolderKanban },
    ],
    cmdBtn: "命令面板",
    newBtn: "新建",
    searchPlaceholder: "筛选任务编号或标题…",
    allStatus: "全部状态",
    statusLabels: {
      backlog: "待规划",
      todo: "待开始",
      "in-progress": "进行中",
      done: "已完成",
      canceled: "已取消",
    } as Record<LinearIssueStatus, string>,
    priorityAll: "全部优先级",
    urgentOnly: "仅 Urgent / High",
    cmdPlaceholder: "输入指令（例如：新建任务、全部标为进行中、筛选已完成）…",
    cmdHint: "按 ESC 关闭 · 点击任意项执行",
    cmdActions: [
      { id: "create", label: "新建示例任务 ORB-419", kbd: "C" },
      { id: "filter-active", label: "只看「进行中」任务", kbd: "F" },
      { id: "filter-all", label: "重置所有筛选条件", kbd: "R" },
      { id: "mark-selected-done", label: "将当前选中任务标为 Done", kbd: "D" },
    ],
    inspectorTitle: "任务属性",
    statusField: "当前状态",
    priorityField: "优先级",
    clickStatusTip: "点击行内状态环快速切换",
    empty: "当前筛选条件下没有匹配的任务。",
  },
  en: {
    workspace: "Orbit Core",
    nav: [
      { id: "inbox", label: "Inbox", icon: Inbox, count: 3 },
      { id: "issues", label: "Active Issues", icon: Layers, count: 6 },
      { id: "cycles", label: "Cycle 24", icon: Zap, count: 4 },
      { id: "projects", label: "Projects", icon: FolderKanban },
    ],
    cmdBtn: "Command",
    newBtn: "New",
    searchPlaceholder: "Filter by ID or title...",
    allStatus: "All",
    statusLabels: {
      backlog: "Backlog",
      todo: "Todo",
      "in-progress": "In Progress",
      done: "Done",
      canceled: "Canceled",
    } as Record<LinearIssueStatus, string>,
    priorityAll: "Any Priority",
    urgentOnly: "Urgent & High",
    cmdPlaceholder: "Type a command (create issue, filter in progress, mark done)...",
    cmdHint: "ESC to dismiss · Click any command",
    cmdActions: [
      { id: "create", label: "Create sample issue ORB-419", kbd: "C" },
      { id: "filter-active", label: "Filter: In Progress only", kbd: "F" },
      { id: "filter-all", label: "Reset all filters", kbd: "R" },
      { id: "mark-selected-done", label: "Mark selected issue as Done", kbd: "D" },
    ],
    inspectorTitle: "Issue Inspector",
    statusField: "Status",
    priorityField: "Priority",
    clickStatusTip: "Click status icon to cycle",
    empty: "No issues match the active filters.",
  },
} as const;

const CYCLE_NEXT: LinearIssueStatus[] = ["backlog", "todo", "in-progress", "done"];

export default function LinearWorkspaceExample({ locale = "zh" }: { locale?: LinearLocale }) {
  const t = COPY[locale];
  const [navId, setNavId] = React.useState("issues");
  const [issues, setIssues] = React.useState<IssueItem[]>(INITIAL_ISSUES);
  const [statusFilter, setStatusFilter] = React.useState<"all" | LinearIssueStatus>("all");
  const [highOnly, setHighOnly] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("ORB-418");
  const [cmdOpen, setCmdOpen] = React.useState(false);
  const [cmdQuery, setCmdQuery] = React.useState("");
  const [toast, setToast] = React.useState("");

  // Real Cmd+K / Ctrl+K shortcut listener (scoped safely)
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((v) => !v);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const cycleRowStatus = (id: string) => {
    setIssues((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        const next = CYCLE_NEXT[(CYCLE_NEXT.indexOf(item.status) + 1) % CYCLE_NEXT.length];
        return { ...item, status: next };
      })
    );
  };

  const setIssueStatus = (id: string, status: LinearIssueStatus) => {
    setIssues((prev) => prev.map((it) => (it.id === id ? { ...it, status } : it)));
  };

  const setIssuePriority = (id: string, priority: LinearPriority) => {
    setIssues((prev) => prev.map((it) => (it.id === id ? { ...it, priority } : it)));
  };

  const createQuickIssue = () => {
    const num = 419 + Math.max(0, issues.length - INITIAL_ISSUES.length);
    const id = `ORB-${num}`;
    const newItem: IssueItem = {
      id,
      titleZh: `键盘快捷新建任务 · 验证 Sync 引擎性能回归 #${num}`,
      titleEn: `Quick-captured issue · Verify sync engine regression #${num}`,
      status: "todo",
      priority: "high",
      label: "Engine",
      tone: "indigo",
      assignee: "YO",
      updated: "now",
    };
    setIssues((prev) => [newItem, ...prev]);
    setSelectedId(id);
    setToast(locale === "zh" ? `已创建 ${id}` : `Created ${id}`);
  };

  const runCommand = (actionId: string) => {
    if (actionId === "create") createQuickIssue();
    else if (actionId === "filter-active") {
      setStatusFilter("in-progress");
      setToast(locale === "zh" ? "已筛选：进行中" : "Filtered: In Progress");
    } else if (actionId === "filter-all") {
      setStatusFilter("all");
      setHighOnly(false);
      setQuery("");
      setToast(locale === "zh" ? "已重置筛选" : "Filters cleared");
    } else if (actionId === "mark-selected-done") {
      setIssueStatus(selectedId, "done");
      setToast(locale === "zh" ? `${selectedId} 已标记 Done` : `${selectedId} marked Done`);
    }
    setCmdOpen(false);
    setCmdQuery("");
  };

  const filteredIssues = issues.filter((item) => {
    if (statusFilter !== "all" && item.status !== statusFilter) return false;
    if (highOnly && item.priority !== "urgent" && item.priority !== "high") return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const text = `${item.id} ${item.titleZh} ${item.titleEn} ${item.label}`.toLowerCase();
      if (!text.includes(q)) return false;
    }
    return true;
  });

  const selectedIssue = issues.find((i) => i.id === selectedId) ?? filteredIssues[0] ?? issues[0];

  const filteredCmds = t.cmdActions.filter((a) =>
    a.label.toLowerCase().includes(cmdQuery.trim().toLowerCase())
  );

  return (
    <div
      style={{
        backgroundColor: "var(--lin-bg)",
        color: "var(--lin-ink)",
      }}
      className="lin-root-type relative min-h-[680px]"
    >
      <div className="flex min-h-[680px] flex-col md:flex-row">
        {/* Compact Obsidian Sidebar */}
        <aside
          style={{
            backgroundColor: "var(--lin-bg-base)",
            borderColor: "var(--lin-border)",
          }}
          className="flex shrink-0 flex-col gap-3 border-b p-3 md:w-[216px] md:border-r md:border-b-0"
        >
          <div className="flex items-center justify-between gap-2 px-1">
            <div className="flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--lin-indigo-soft)",
                  borderColor: "var(--lin-indigo-border)",
                  color: "var(--lin-indigo-bright)",
                }}
                className="flex h-6 w-6 items-center justify-center rounded-[6px] border"
              >
                <LinearApertureMark className="h-3.5 w-3.5" />
              </span>
              <span style={{ fontWeight: 590 }} className="text-[13px]">
                {t.workspace}
              </span>
            </div>

            <button
              type="button"
              onClick={() => setCmdOpen(true)}
              style={{
                backgroundColor: "var(--lin-bg-panel)",
                borderColor: "var(--lin-border)",
                color: "var(--lin-ink-muted)",
              }}
              className="lin-micro inline-flex items-center gap-1 rounded-[6px] border px-2 py-1 text-[11px] hover:text-[var(--lin-ink)]"
              title="Open Command Palette (⌘K)"
            >
              <LinearIcon icon={Command} size="xs" />
              <span>⌘K</span>
            </button>
          </div>

          <nav className="flex flex-row gap-1 overflow-x-auto md:flex-col">
            {t.nav.map((item) => {
              const active = navId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavId(item.id)}
                  style={{
                    backgroundColor: active ? "var(--lin-bg-active)" : "transparent",
                    color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                    fontWeight: active ? 510 : 400,
                  }}
                  className="lin-row-hover flex shrink-0 items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-[12.5px] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-2">
                    <LinearIcon icon={item.icon} size="sm" />
                    <span>{item.label}</span>
                  </span>
                  {"count" in item && item.count ? (
                    <span
                      style={{ fontFamily: "var(--lin-font-mono)" }}
                      className="text-[11px] tabular-nums text-[var(--lin-ink-tertiary)]"
                    >
                      {item.count}
                    </span>
                  ) : null}
                </button>
              );
            })}
          </nav>

          {/* Mini Active Cycle Meter */}
          <div
            style={{
              backgroundColor: "var(--lin-bg-panel)",
              borderColor: "var(--lin-border)",
            }}
            className="mt-auto hidden space-y-2 rounded-[8px] border p-3 md:block"
          >
            <div className="flex items-center justify-between text-[11px]">
              <span className="text-[var(--lin-ink-secondary)]">Cycle 24</span>
              <span
                style={{ fontFamily: "var(--lin-font-mono)" }}
                className="tabular-nums text-[var(--lin-indigo-bright)]"
              >
                74%
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--lin-bg-active)" }}
              className="h-1.5 w-full overflow-hidden rounded-full"
            >
              <div
                style={{ backgroundColor: "var(--lin-indigo)", width: "74%" }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        </aside>

        {/* Main Issue List + Inline Inspector */}
        <div className="flex min-w-0 flex-1 flex-col">
          {/* Top Action & Filter Bar */}
          <header
            style={{ borderColor: "var(--lin-border)" }}
            className="flex flex-wrap items-center justify-between gap-2.5 border-b px-4 py-2.5"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <div
                style={{
                  backgroundColor: "var(--lin-bg-base)",
                  borderColor: "var(--lin-border)",
                }}
                className="flex h-8 min-w-0 flex-1 items-center gap-2 rounded-[7px] border px-2.5 sm:max-w-[260px]"
              >
                <LinearIcon icon={Search} size="xs" className="text-[var(--lin-ink-muted)]" />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="w-full min-w-0 bg-transparent text-xs text-[var(--lin-ink)] placeholder:text-[var(--lin-ink-tertiary)] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setHighOnly((v) => !v)}
                style={{
                  backgroundColor: highOnly
                    ? "var(--lin-indigo-soft)"
                    : "var(--lin-bg-translucent)",
                  borderColor: highOnly ? "var(--lin-indigo-border)" : "var(--lin-border)",
                  color: highOnly ? "var(--lin-indigo-bright)" : "var(--lin-ink-secondary)",
                }}
                className="lin-micro inline-flex h-8 items-center gap-1.5 rounded-[7px] border px-2.5 text-xs whitespace-nowrap"
              >
                <LinearIcon icon={Filter} size="xs" />
                <span className="hidden sm:inline">{highOnly ? t.urgentOnly : t.priorityAll}</span>
              </button>
            </div>

            <div className="flex items-center gap-2">
              <LinearButton variant="surface" size="xs" onClick={() => setCmdOpen(true)}>
                <LinearIcon icon={Command} size="xs" />
                <span className="hidden sm:inline">{t.cmdBtn}</span>
                <LinearKbd>⌘K</LinearKbd>
              </LinearButton>
              <LinearButton variant="indigo" size="xs" onClick={createQuickIssue}>
                <LinearIcon icon={Plus} size="xs" />
                <span>{t.newBtn}</span>
              </LinearButton>
            </div>
          </header>

          {/* Status Filter Tabs */}
          <div
            style={{
              backgroundColor: "var(--lin-bg-base)",
              borderColor: "var(--lin-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2"
          >
            <div className="flex flex-wrap items-center gap-1">
              {(["all", "backlog", "todo", "in-progress", "done"] as const).map((st) => {
                const active = statusFilter === st;
                return (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor: active ? "var(--lin-bg-elevated)" : "transparent",
                      borderColor: active ? "var(--lin-border-strong)" : "transparent",
                      color: active ? "var(--lin-ink)" : "var(--lin-ink-muted)",
                    }}
                    className="lin-micro inline-flex items-center gap-1.5 rounded-[6px] border px-2 py-1 text-[11.5px]"
                  >
                    {st !== "all" ? <LinearStatusIcon status={st} size={13} /> : null}
                    <span>{st === "all" ? t.allStatus : t.statusLabels[st]}</span>
                  </button>
                );
              })}
            </div>

            {toast ? (
              <span
                style={{
                  backgroundColor: "var(--lin-indigo-soft)",
                  color: "var(--lin-indigo-bright)",
                }}
                className="inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium"
              >
                <Check size={11} />
                {toast}
              </span>
            ) : (
              <span className="hidden text-[11px] text-[var(--lin-ink-tertiary)] lg:inline">
                {t.clickStatusTip}
              </span>
            )}
          </div>

          {/* Dense Issue Rows */}
          <div className="flex-1 divide-y divide-[var(--lin-border-subtle)]">
            {filteredIssues.length === 0 ? (
              <div className="p-10 text-center text-xs text-[var(--lin-ink-muted)]">{t.empty}</div>
            ) : (
              filteredIssues.map((issue) => {
                const isSelected = issue.id === selectedIssue?.id;
                return (
                  <div
                    key={issue.id}
                    onClick={() => setSelectedId(issue.id)}
                    style={{
                      backgroundColor: isSelected ? "var(--lin-bg-hover)" : "transparent",
                    }}
                    className="lin-row-hover flex cursor-pointer items-center justify-between gap-2.5 px-4 py-2.5 text-[13px]"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <LinearPriorityIcon priority={issue.priority} />
                      <span
                        style={{ fontFamily: "var(--lin-font-mono)" }}
                        className="shrink-0 text-[11.5px] tabular-nums text-[var(--lin-ink-muted)]"
                      >
                        {issue.id}
                      </span>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          cycleRowStatus(issue.id);
                        }}
                        className="shrink-0 rounded-full p-0.5 hover:bg-[var(--lin-bg-active)]"
                        title="Cycle status"
                      >
                        <LinearStatusIcon status={issue.status} />
                      </button>
                      <span
                        style={{ fontWeight: 500 }}
                        className={`truncate ${
                          issue.status === "done"
                            ? "text-[var(--lin-ink-muted)] line-through"
                            : "text-[var(--lin-ink)]"
                        }`}
                      >
                        {locale === "zh" ? issue.titleZh : issue.titleEn}
                      </span>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <span className="hidden sm:inline-flex">
                        <LinearTag tone={issue.tone}>{issue.label}</LinearTag>
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--lin-bg-elevated)",
                          borderColor: "var(--lin-border)",
                          fontFamily: "var(--lin-font-mono)",
                        }}
                        className="flex h-5 w-5 items-center justify-center rounded-full border text-[9.5px] text-[var(--lin-ink-secondary)]"
                      >
                        {issue.assignee}
                      </span>
                      <span
                        style={{ fontFamily: "var(--lin-font-mono)" }}
                        className="hidden w-6 text-right text-[11px] tabular-nums text-[var(--lin-ink-tertiary)] sm:inline"
                      >
                        {issue.updated}
                      </span>
                    </div>
                  </div>
                );
              })
            )}
          </div>

          {/* Compact Bottom Inline Inspector Bar for Selected Issue */}
          {selectedIssue ? (
            <div
              style={{
                backgroundColor: "var(--lin-bg-panel)",
                borderColor: "var(--lin-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  style={{ fontFamily: "var(--lin-font-mono)" }}
                  className="text-[11px] text-[var(--lin-indigo-bright)]"
                >
                  {selectedIssue.id}
                </span>
                <span className="truncate font-medium text-[var(--lin-ink)]">
                  {locale === "zh" ? selectedIssue.titleZh : selectedIssue.titleEn}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {CYCLE_NEXT.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setIssueStatus(selectedIssue.id, st)}
                      style={{
                        backgroundColor:
                          selectedIssue.status === st ? "var(--lin-bg-elevated)" : "transparent",
                        borderColor:
                          selectedIssue.status === st
                            ? "var(--lin-border-strong)"
                            : "var(--lin-border)",
                      }}
                      className="lin-micro flex h-7 w-7 items-center justify-center rounded-[6px] border"
                      title={t.statusLabels[st]}
                    >
                      <LinearStatusIcon status={st} size={13} />
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-1">
                  {(["urgent", "high", "medium", "low"] as LinearPriority[]).map((p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => setIssuePriority(selectedIssue.id, p)}
                      style={{
                        backgroundColor:
                          selectedIssue.priority === p ? "var(--lin-bg-elevated)" : "transparent",
                        borderColor:
                          selectedIssue.priority === p
                            ? "var(--lin-border-strong)"
                            : "var(--lin-border)",
                      }}
                      className="lin-micro flex h-7 w-7 items-center justify-center rounded-[6px] border"
                      title={p}
                    >
                      <LinearPriorityIcon priority={p} size={12} />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ) : null}
        </div>
      </div>

      {/* Interactive Floating ⌘K Command Palette Overlay */}
      {cmdOpen ? (
        <div
          onClick={() => setCmdOpen(false)}
          style={{ backgroundColor: "rgba(0, 0, 0, 0.52)" }}
          className="absolute inset-0 z-40 flex items-start justify-center px-4 pt-16 sm:pt-24"
        >
          <div
            role="dialog"
            aria-label="Command Palette"
            onClick={(e) => e.stopPropagation()}
            style={{ borderColor: "var(--lin-border-strong)" }}
            className="lin-cmd-panel lin-cmd-enter w-full max-w-lg overflow-hidden rounded-[12px] border"
          >
            <div
              style={{ borderColor: "var(--lin-border)" }}
              className="flex items-center gap-2.5 border-b px-3.5 py-3"
            >
              <LinearIcon icon={Search} size="sm" className="text-[var(--lin-ink-muted)]" />
              <input
                type="text"
                autoFocus
                value={cmdQuery}
                onChange={(e) => setCmdQuery(e.target.value)}
                placeholder={t.cmdPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--lin-ink)] placeholder:text-[var(--lin-ink-tertiary)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                className="text-[var(--lin-ink-muted)] hover:text-[var(--lin-ink)]"
                aria-label="Close"
              >
                <X size={15} />
              </button>
            </div>

            <div className="space-y-0.5 p-1.5">
              {filteredCmds.map((cmd, idx) => (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => runCommand(cmd.id)}
                  style={{
                    backgroundColor: idx === 0 ? "var(--lin-bg-active)" : "transparent",
                  }}
                  className="lin-row-hover flex w-full items-center justify-between rounded-[7px] px-3 py-2 text-left text-[13px] text-[var(--lin-ink)]"
                >
                  <span className="inline-flex items-center gap-2.5">
                    <LinearIcon
                      icon={
                        cmd.id === "create"
                          ? Plus
                          : cmd.id === "mark-selected-done"
                            ? Sparkles
                            : User
                      }
                      size="sm"
                      className="text-[var(--lin-indigo-bright)]"
                    />
                    <span>{cmd.label}</span>
                  </span>
                  <LinearKbd>{cmd.kbd}</LinearKbd>
                </button>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--lin-bg-base)",
                borderColor: "var(--lin-border)",
              }}
              className="flex items-center justify-between border-t px-3.5 py-2 text-[11px] text-[var(--lin-ink-tertiary)]"
            >
              <span>{t.cmdHint}</span>
              <LinearKbd>ESC</LinearKbd>
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
