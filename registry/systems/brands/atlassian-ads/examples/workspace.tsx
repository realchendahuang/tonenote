import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Clock,
  FileText,
  GitBranch,
  Kanban,
  Layers,
  ListChecks,
  Plus,
  Rocket,
  RotateCcw,
  Settings,
  X,
} from "lucide-react";
import * as React from "react";
import {
  AdsAvatarGroup,
  type AdsAvatarPerson,
  AdsBanner,
  AdsButton,
  AdsGlobalNav,
  AdsIcon,
  AdsIssueTypeBadge,
  type AdsIssueType,
  AdsLozenge,
  type AdsLozengeAppearance,
  AdsPriorityIcon,
  type AdsPriority,
  AdsSurface,
} from "../primitives";

type BoardStatus = "todo" | "inprogress" | "inreview" | "done";

interface Subtask {
  id: string;
  label: { zh: string; en: string };
  done: boolean;
}

interface SprintIssue {
  key: string;
  type: AdsIssueType;
  priority: AdsPriority;
  title: { zh: string; en: string };
  epic: string;
  epicTone: AdsLozengeAppearance;
  points: number;
  assigneeId: string;
  assignee: string;
  status: BoardStatus;
  branch: string;
  subtasks: Subtask[];
}

const TEAM_AVATARS: AdsAvatarPerson[] = [
  { id: "yl", initials: "YL", name: "Yue Lin", tone: "blue" },
  { id: "mc", initials: "MC", name: "Maya Chen", tone: "green" },
  { id: "kr", initials: "KR", name: "Kenji R.", tone: "purple" },
  { id: "st", initials: "ST", name: "Sofia T.", tone: "amber" },
];

const INITIAL_ISSUES: SprintIssue[] = [
  {
    key: "RS-412",
    type: "story",
    priority: "high",
    title: {
      zh: "为 OAuth2 客户端实现 PKCE 刷新令牌轮换",
      en: "Implement OAuth2 PKCE refresh token rotation",
    },
    epic: "AUTH",
    epicTone: "new",
    points: 5,
    assigneeId: "yl",
    assignee: "YL",
    status: "inprogress",
    branch: "feat/rs-412-pkce-rotation",
    subtasks: [
      {
        id: "s1",
        label: { zh: "签发单次使用刷新令牌族", en: "Issue single-use refresh token family" },
        done: true,
      },
      {
        id: "s2",
        label: { zh: "检测重放并吊销整个会话链", en: "Detect replay & revoke token chain" },
        done: false,
      },
    ],
  },
  {
    key: "RS-418",
    type: "task",
    priority: "medium",
    title: {
      zh: "Webhook 失败重试队列增加指数退避与死信归档",
      en: "Add exponential backoff & dead-letter queue for webhooks",
    },
    epic: "HOOKS",
    epicTone: "inprogress",
    points: 3,
    assigneeId: "mc",
    assignee: "MC",
    status: "inreview",
    branch: "feat/rs-418-webhook-dlq",
    subtasks: [
      {
        id: "s3",
        label: { zh: "配置 30s/2m/10m 退避窗口", en: "Configure 30s/2m/10m retry windows" },
        done: true,
      },
      {
        id: "s4",
        label: { zh: "补齐死信人工重放接口", en: "Expose manual DLQ replay endpoint" },
        done: true,
      },
    ],
  },
  {
    key: "RS-421",
    type: "story",
    priority: "medium",
    title: {
      zh: "支持企业管理员批量 CSV 导入席位并预检冲突",
      en: "Support enterprise bulk CSV seat import with dry-run validation",
    },
    epic: "ADMIN",
    epicTone: "moved",
    points: 3,
    assigneeId: "st",
    assignee: "ST",
    status: "todo",
    branch: "feat/rs-421-csv-seats",
    subtasks: [
      {
        id: "s5",
        label: { zh: "解析 CSV 邮箱与角色映射", en: "Parse CSV email & role mappings" },
        done: false,
      },
    ],
  },
  {
    key: "RS-407",
    type: "task",
    priority: "high",
    title: {
      zh: "上线跨区只读副本自动故障切流监控告警",
      en: "Ship regional read-replica automatic failover monitor",
    },
    epic: "INFRA",
    epicTone: "success",
    points: 5,
    assigneeId: "kr",
    assignee: "KR",
    status: "done",
    branch: "feat/rs-407-replica-failover",
    subtasks: [
      {
        id: "s6",
        label: { zh: "验证亚太/美东复制延迟阈值", en: "Verify APAC/US-East lag thresholds" },
        done: true,
      },
    ],
  },
  {
    key: "RS-425",
    type: "bug",
    priority: "highest",
    title: {
      zh: "修复批量升级席位时的计费行锁并发超时",
      en: "Resolve seat-billing row-lock timeout during burst upgrades",
    },
    epic: "ADMIN",
    epicTone: "removed",
    points: 8,
    assigneeId: "yl",
    assignee: "YL",
    status: "inprogress",
    branch: "fix/rs-425-billing-lock",
    subtasks: [
      {
        id: "s7",
        label: { zh: "拆分计费账单写入事务粒度", en: "Narrow invoice transaction scope" },
        done: true,
      },
      {
        id: "s8",
        label: { zh: "补充 200 并发压测回归用例", en: "Add 200-concurrency load regression test" },
        done: false,
      },
    ],
  },
  {
    key: "RS-430",
    type: "story",
    priority: "low",
    title: {
      zh: "SAML 组声明到项目权限角色的即时映射预览",
      en: "Preview SAML group-to-project role mapping before publish",
    },
    epic: "AUTH",
    epicTone: "new",
    points: 2,
    assigneeId: "mc",
    assignee: "MC",
    status: "todo",
    branch: "feat/rs-430-saml-preview",
    subtasks: [],
  },
  {
    key: "RS-409",
    type: "task",
    priority: "medium",
    title: {
      zh: "优化 GraphQL 分页游标索引降低 P99 延迟",
      en: "Optimize GraphQL cursor index to cut P99 latency",
    },
    epic: "INFRA",
    epicTone: "success",
    points: 3,
    assigneeId: "kr",
    assignee: "KR",
    status: "done",
    branch: "perf/rs-409-cursor-index",
    subtasks: [
      {
        id: "s9",
        label: {
          zh: "部署复合索引并回放慢查询",
          en: "Deploy composite index & replay slow queries",
        },
        done: true,
      },
    ],
  },
];

const COLUMNS: Array<{
  id: BoardStatus;
  label: { zh: string; en: string };
  tone: AdsLozengeAppearance;
  wipLimit: number;
}> = [
  { id: "todo", label: { zh: "待排期 TO DO", en: "TO DO" }, tone: "default", wipLimit: 6 },
  {
    id: "inprogress",
    label: { zh: "进行中 IN PROGRESS", en: "IN PROGRESS" },
    tone: "inprogress",
    wipLimit: 3,
  },
  {
    id: "inreview",
    label: { zh: "评审中 IN REVIEW", en: "IN REVIEW" },
    tone: "moved",
    wipLimit: 3,
  },
  { id: "done", label: { zh: "已完成 DONE", en: "DONE" }, tone: "success", wipLimit: 12 },
];

const ORDER: BoardStatus[] = ["todo", "inprogress", "inreview", "done"];

export default function AtlassianWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [issues, setIssues] = React.useState<SprintIssue[]>(INITIAL_ISSUES);
  const [epicFilter, setEpicFilter] = React.useState<string>("ALL");
  const [assigneeFilter, setAssigneeFilter] = React.useState<string | null>(null);
  const [query, setQuery] = React.useState("");
  const [selectedKey, setSelectedKey] = React.useState<string>("RS-412");
  const [sidebarNav, setSidebarNav] = React.useState<"board" | "backlog" | "roadmap" | "releases">(
    "board"
  );
  const [composerOpen, setComposerOpen] = React.useState(false);
  const [newTitle, setNewTitle] = React.useState("");
  const [newType, setNewType] = React.useState<AdsIssueType>("story");
  const [completeBanner, setCompleteBanner] = React.useState(false);

  const filtered = issues.filter((issue) => {
    const matchEpic = epicFilter === "ALL" || issue.epic === epicFilter;
    const matchAssignee = !assigneeFilter || issue.assigneeId === assigneeFilter;
    const matchQ =
      !query.trim() ||
      issue.key.toLowerCase().includes(query.toLowerCase()) ||
      issue.title.zh.toLowerCase().includes(query.toLowerCase()) ||
      issue.title.en.toLowerCase().includes(query.toLowerCase());
    return matchEpic && matchAssignee && matchQ;
  });

  const activeIssue = issues.find((i) => i.key === selectedKey) ?? issues[0];

  const moveIssue = (key: string, nextStatus: BoardStatus) => {
    setIssues((prev) =>
      prev.map((item) => (item.key === key ? { ...item, status: nextStatus } : item))
    );
  };

  const stepIssue = (key: string, delta: 1 | -1) => {
    setIssues((prev) =>
      prev.map((item) => {
        if (item.key !== key) return item;
        const idx = ORDER.indexOf(item.status);
        const nextIdx = (idx + delta + ORDER.length) % ORDER.length;
        return { ...item, status: ORDER[nextIdx] };
      })
    );
  };

  const toggleSubtask = (issueKey: string, subId: string) => {
    setIssues((prev) =>
      prev.map((item) =>
        item.key !== issueKey
          ? item
          : {
              ...item,
              subtasks: item.subtasks.map((st) =>
                st.id === subId ? { ...st, done: !st.done } : st
              ),
            }
      )
    );
  };

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    const nextNum = 431 + issues.length;
    const key = `RS-${nextNum}`;
    const created: SprintIssue = {
      key,
      type: newType,
      priority: newType === "bug" ? "high" : "medium",
      title: { zh: newTitle.trim(), en: newTitle.trim() },
      epic: "AUTH",
      epicTone: "new",
      points: 3,
      assigneeId: "yl",
      assignee: "YL",
      status: "todo",
      branch: `feat/${key.toLowerCase()}-work`,
      subtasks: [],
    };
    setIssues((prev) => [created, ...prev]);
    setSelectedKey(key);
    setNewTitle("");
    setComposerOpen(false);
  };

  const doneCount = issues.filter((i) => i.status === "done").length;

  return (
    <div
      style={{
        backgroundColor: "var(--ads-bg)",
        color: "var(--ads-ink)",
        fontFamily: "var(--ads-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <AdsGlobalNav
        locale={locale}
        activeSection="boards"
        onCreateClick={() => setComposerOpen(true)}
        createLabel={isZh ? "创建事项" : "Create"}
        searchValue={query}
        onSearchChange={setQuery}
        searchPlaceholder={isZh ? "搜索 RS-412 或标题…" : "Search RS-412 or title…"}
      />

      <div className="mx-auto grid max-w-7xl items-start gap-4 px-4 pt-4 sm:px-6 lg:grid-cols-12">
        {/* Left Project Sidebar */}
        <aside className="min-w-0 lg:col-span-2">
          <AdsSurface elevation="sunken" className="space-y-3 p-3">
            <div className="flex items-center gap-2 border-b border-[var(--ads-border)] pb-2.5">
              <span
                style={{
                  backgroundColor: "var(--ads-purple)",
                  color: "var(--ads-ink-on-bold)",
                  borderRadius: "var(--ads-radius-sm)",
                }}
                className="inline-flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-bold"
              >
                RS
              </span>
              <div className="min-w-0">
                <div className="truncate text-xs font-bold">RelaySprint Core</div>
                <div style={{ color: "var(--ads-ink-muted)" }} className="truncate text-[10px]">
                  {isZh ? "软件研发项目" : "Software project"}
                </div>
              </div>
            </div>

            <div className="space-y-1">
              {(
                [
                  { id: "roadmap", icon: Calendar, label: isZh ? "路线图" : "Timeline" },
                  { id: "backlog", icon: Layers, label: isZh ? "待办列表" : "Backlog" },
                  { id: "board", icon: Kanban, label: isZh ? "当前冲刺" : "Active Sprint" },
                  { id: "releases", icon: Rocket, label: isZh ? "版本发布" : "Releases" },
                ] as const
              ).map((nav) => {
                const active = sidebarNav === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setSidebarNav(nav.id)}
                    style={{
                      backgroundColor: active ? "var(--ads-blue-soft)" : "transparent",
                      color: active ? "var(--ads-blue-ink)" : "var(--ads-ink-secondary)",
                      borderRadius: "var(--ads-radius-xs)",
                    }}
                    className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-xs font-semibold hover:bg-[var(--ads-bg-hover)]"
                  >
                    <AdsIcon icon={nav.icon} size="xs" />
                    <span className="truncate">{nav.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="space-y-1 border-t border-[var(--ads-border)] pt-2.5 text-[11px]">
              <div
                style={{ color: "var(--ads-ink-muted)" }}
                className="px-1 font-bold tracking-[0.04em] uppercase"
              >
                {isZh ? "冲刺摘要" : "SPRINT STATS"}
              </div>
              <div className="ads-tabular flex items-center justify-between px-1">
                <span style={{ color: "var(--ads-ink-secondary)" }}>
                  {isZh ? "总事项" : "Issues"}
                </span>
                <span style={{ fontFamily: "var(--ads-font-mono)" }} className="font-bold">
                  {issues.length}
                </span>
              </div>
              <div className="ads-tabular flex items-center justify-between px-1">
                <span style={{ color: "var(--ads-ink-secondary)" }}>
                  {isZh ? "已完成" : "Done"}
                </span>
                <span
                  style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-green-ink)" }}
                  className="font-bold"
                >
                  {doneCount}
                </span>
              </div>
            </div>
          </AdsSurface>
        </aside>

        {/* Main Kanban Board + Issue Inspector */}
        <div className="min-w-0 space-y-4 lg:col-span-10">
          {/* Breadcrumb + Sprint Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="space-y-1">
              <div
                style={{ color: "var(--ads-ink-muted)" }}
                className="flex items-center gap-1 text-[11px] font-medium"
              >
                <span>{isZh ? "项目" : "Projects"}</span>
                <AdsIcon icon={ChevronRight} size="xs" />
                <span>RelaySprint Core</span>
                <AdsIcon icon={ChevronRight} size="xs" />
                <span>Sprint 24</span>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-lg font-bold tracking-[-0.02em]">
                  {isZh ? "Sprint 24 敏捷冲刺看板" : "RS Sprint 24"}
                </h1>
                <AdsLozenge appearance="inprogress" isBold>
                  <AdsIcon icon={Clock} size="xs" />
                  <span>{isZh ? "剩余 4 天" : "4 DAYS LEFT"}</span>
                </AdsLozenge>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AdsButton variant="default" size="sm" onClick={() => setComposerOpen((v) => !v)}>
                <AdsIcon icon={Plus} size="xs" />
                <span>{isZh ? "新建事项" : "Add Issue"}</span>
              </AdsButton>
              <AdsButton
                variant="primary"
                size="sm"
                onClick={() => setCompleteBanner((prev) => !prev)}
              >
                <AdsIcon icon={CheckCircle2} size="xs" />
                <span>{isZh ? "完成冲刺" : "Complete Sprint"}</span>
              </AdsButton>
            </div>
          </div>

          {completeBanner ? (
            <AdsBanner
              tone="info"
              title={
                isZh
                  ? `Sprint 24 结项检查：${doneCount} 项已完成，${issues.length - doneCount} 项未完成`
                  : `Sprint 24 Wrap-Up: ${doneCount} completed, ${issues.length - doneCount} open`
              }
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span>
                  {isZh
                    ? "未完成的事项将自动顺延至 Sprint 25 待办队列，关联 PR 保持追踪。"
                    : "Open issues will roll over to Sprint 25 Backlog while retaining linked PR checks."}
                </span>
                <AdsButton variant="default" size="sm" onClick={() => setCompleteBanner(false)}>
                  {isZh ? "关闭检查" : "Close"}
                </AdsButton>
              </div>
            </AdsBanner>
          ) : null}

          {/* Quick-Create Inline Issue Composer */}
          {composerOpen ? (
            <AdsSurface elevation="overlay" className="ads-card-in space-y-2.5 p-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold">
                  {isZh ? "新建 Sprint 24 工作项" : "Create Work Item in Sprint 24"}
                </span>
                <AdsButton variant="subtle" size="sm" onClick={() => setComposerOpen(false)}>
                  <AdsIcon icon={X} size="xs" />
                </AdsButton>
              </div>
              <form onSubmit={handleCreateIssue} className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {(["story", "task", "bug"] as const).map((tp) => (
                    <AdsButton
                      key={tp}
                      variant={newType === tp ? "primary" : "default"}
                      size="sm"
                      onClick={() => setNewType(tp)}
                    >
                      {tp.toUpperCase()}
                    </AdsButton>
                  ))}
                </div>
                <div
                  style={{
                    backgroundColor: "var(--ads-bg)",
                    border: "1.5px solid var(--ads-border-strong)",
                    borderRadius: "var(--ads-radius-sm)",
                  }}
                  className="ads-input-shell min-w-[200px] flex-1 px-2.5 py-1"
                >
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder={isZh ? "输入事项摘要…" : "Enter issue summary…"}
                    style={{ color: "var(--ads-ink)" }}
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
                <AdsButton type="submit" variant="primary" size="sm">
                  {isZh ? "添加到 To Do" : "Add to To Do"}
                </AdsButton>
              </form>
            </AdsSurface>
          ) : null}

          {/* Filter Toolbar: Avatar Quick-Filters + Epic Pills */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-3">
              <AdsAvatarGroup
                people={TEAM_AVATARS}
                selectedId={assigneeFilter}
                onSelect={setAssigneeFilter}
              />
              <div className="flex flex-wrap items-center gap-1.5">
                {(["ALL", "AUTH", "HOOKS", "ADMIN", "INFRA"] as const).map((ep) => (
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
            {epicFilter !== "ALL" || assigneeFilter || query ? (
              <AdsButton
                variant="subtle"
                size="sm"
                onClick={() => {
                  setEpicFilter("ALL");
                  setAssigneeFilter(null);
                  setQuery("");
                }}
              >
                <AdsIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "清除筛选" : "Clear filters"}</span>
              </AdsButton>
            ) : null}
          </div>

          {/* 4-Column Sunken Kanban Board */}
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
                  setAssigneeFilter(null);
                  setQuery("");
                }}
              >
                <AdsIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
              </AdsButton>
            </AdsSurface>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {COLUMNS.map((col) => {
                const colIssues = filtered.filter((i) => i.status === col.id);
                const overWip = colIssues.length > col.wipLimit;
                return (
                  <AdsSurface key={col.id} elevation="sunken" className="min-w-0 space-y-2.5 p-2.5">
                    <div className="flex items-center justify-between px-1">
                      <AdsLozenge appearance={col.tone}>{col.label[locale]}</AdsLozenge>
                      <span
                        style={{
                          fontFamily: "var(--ads-font-mono)",
                          color: overWip ? "var(--ads-red-ink)" : "var(--ads-ink-muted)",
                        }}
                        className="ads-tabular text-[10px] font-bold"
                      >
                        {colIssues.length}/{col.wipLimit}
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
                                <AdsPriorityIcon priority={issue.priority} />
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
                              </div>
                            </div>
                            <div className="flex items-center justify-between border-t border-[var(--ads-border)] pt-2">
                              <div className="flex items-center gap-1.5">
                                <AdsIssueTypeBadge type={issue.type} />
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
                              <div className="flex items-center gap-1">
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
                                  aria-label="Move back"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    stepIssue(issue.key, -1);
                                  }}
                                  className="px-1"
                                >
                                  <AdsIcon icon={ArrowLeft} size="xs" />
                                </AdsButton>
                                <AdsButton
                                  variant="subtle"
                                  size="sm"
                                  aria-label="Advance"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    stepIssue(issue.key, 1);
                                  }}
                                  className="px-1"
                                >
                                  <AdsIcon icon={ArrowRight} size="xs" />
                                </AdsButton>
                              </div>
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

          {/* Selected Issue Rich Inspector Panel */}
          <AdsSurface elevation="overlay" className="grid gap-4 p-4 lg:grid-cols-12">
            <div className="min-w-0 space-y-3 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AdsIssueTypeBadge type={activeIssue.type} />
                <span
                  style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                  className="text-xs font-bold"
                >
                  {activeIssue.key}
                </span>
                <AdsLozenge appearance={activeIssue.epicTone}>{activeIssue.epic}</AdsLozenge>
                <AdsPriorityIcon priority={activeIssue.priority} showLabel />
              </div>

              <div className="text-sm font-bold">{activeIssue.title[locale]}</div>

              {/* Subtasks Checklist */}
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--ads-ink-muted)" }}
                  className="flex items-center gap-1.5 text-[11px] font-bold"
                >
                  <AdsIcon icon={ListChecks} size="xs" />
                  <span>
                    {isZh
                      ? `子任务清单 (${activeIssue.subtasks.filter((s) => s.done).length}/${activeIssue.subtasks.length})`
                      : `Subtasks (${activeIssue.subtasks.filter((s) => s.done).length}/${activeIssue.subtasks.length})`}
                  </span>
                </div>
                {activeIssue.subtasks.length === 0 ? (
                  <p style={{ color: "var(--ads-ink-muted)" }} className="text-xs">
                    {isZh
                      ? "暂无拆分任务，可直接推进状态。"
                      : "No subtasks — ready for direct transition."}
                  </p>
                ) : (
                  <div className="space-y-1.5">
                    {activeIssue.subtasks.map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => toggleSubtask(activeIssue.key, st.id)}
                        style={{
                          backgroundColor: "var(--ads-bg-sunken)",
                          borderRadius: "var(--ads-radius-xs)",
                        }}
                        className="ads-btn-motion ads-focus-ring flex w-full cursor-pointer items-center gap-2 px-2.5 py-1.5 text-left text-xs"
                      >
                        <span
                          style={{
                            backgroundColor: st.done ? "var(--ads-green)" : "transparent",
                            border: st.done
                              ? "1.5px solid var(--ads-green)"
                              : "1.5px solid var(--ads-border-strong)",
                            color: "var(--ads-ink-on-bold)",
                            borderRadius: "var(--ads-radius-xs)",
                          }}
                          className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[10px] font-bold"
                        >
                          {st.done ? "✓" : ""}
                        </span>
                        <span
                          style={{
                            color: st.done ? "var(--ads-ink-muted)" : "var(--ads-ink)",
                            textDecoration: st.done ? "line-through" : "none",
                          }}
                        >
                          {st.label[locale]}
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Right Metadata & Direct Status Transition */}
            <div className="min-w-0 space-y-3 border-t border-[var(--ads-border)] pt-3 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-4">
              <div className="space-y-1.5">
                <div style={{ color: "var(--ads-ink-muted)" }} className="text-[11px] font-bold">
                  {isZh ? "直接切换工作流状态" : "Transition Workflow Status"}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                  {COLUMNS.map((c) => {
                    const isCurrent = c.id === activeIssue.status;
                    return (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => moveIssue(activeIssue.key, c.id)}
                        className="ads-focus-ring cursor-pointer rounded-[3px]"
                      >
                        <AdsLozenge appearance={c.tone} isBold={isCurrent}>
                          {c.label[locale]}
                        </AdsLozenge>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <AdsSurface elevation="sunken" className="p-2">
                  <div style={{ color: "var(--ads-ink-muted)" }} className="text-[10px] font-bold">
                    {isZh ? "关联分支" : "Development"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ads-font-mono)", color: "var(--ads-blue-ink)" }}
                    className="mt-0.5 flex items-center gap-1 truncate text-[10px] font-semibold"
                  >
                    <AdsIcon icon={GitBranch} size="xs" />
                    <span className="truncate">{activeIssue.branch}</span>
                  </div>
                </AdsSurface>
                <AdsSurface elevation="sunken" className="p-2">
                  <div style={{ color: "var(--ads-ink-muted)" }} className="text-[10px] font-bold">
                    {isZh ? "故事点 / 负责人" : "Points / Owner"}
                  </div>
                  <div
                    style={{ fontFamily: "var(--ads-font-mono)" }}
                    className="ads-tabular mt-0.5 text-[11px] font-bold"
                  >
                    {activeIssue.points} SP · {activeIssue.assignee}
                  </div>
                </AdsSurface>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <AdsButton
                  variant="primary"
                  size="sm"
                  onClick={() => stepIssue(activeIssue.key, 1)}
                >
                  <AdsIcon icon={CheckCircle2} size="xs" />
                  <span>{isZh ? "推进到下一阶段" : "Advance Stage"}</span>
                </AdsButton>
                <AdsButton
                  variant="default"
                  size="sm"
                  onClick={() => setSidebarNav(sidebarNav === "releases" ? "board" : "releases")}
                >
                  <AdsIcon icon={FileText} size="xs" />
                  <span>{isZh ? "查看关联 RFC" : "Linked RFC"}</span>
                </AdsButton>
                <AdsButton
                  variant="subtle"
                  size="sm"
                  onClick={() => setEpicFilter(activeIssue.epic)}
                >
                  <AdsIcon icon={Settings} size="xs" />
                  <span>{isZh ? "只看同史诗" : "Filter Epic"}</span>
                </AdsButton>
              </div>
            </div>
          </AdsSurface>
        </div>
      </div>
    </div>
  );
}
