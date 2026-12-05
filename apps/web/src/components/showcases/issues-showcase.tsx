"use client";

import {
  ToneFilterBar,
  type ToneFilterFieldDef,
  type ToneFilterRule,
  type ToneSavedView,
  ToneSelectionToolbar,
  ToneStatusView,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "@registry/systems/brands/tone/modules/data-grid";
import {
  ToneAvatar,
  ToneBadge,
  type ToneBadgeTone,
  ToneButton,
  ToneCard,
  ToneCheckbox,
  ToneInput,
  ToneKbd,
  ToneKpiCard,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneToaster,
  ToneTooltipProvider,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  AlertCircle,
  CheckCircle2,
  Circle,
  CircleDot,
  Clock,
  Kanban,
  Layers,
  List,
  Plus,
  Sparkles,
  Tag,
  Trash2,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
type IssueStatus = "backlog" | "in_progress" | "review" | "done";
type IssuePriority = "urgent" | "high" | "medium" | "low";
type IssueView = "grid" | "board";

interface IssueRecord extends Record<string, unknown> {
  id: string;
  key: string;
  titleZh: string;
  titleEn: string;
  status: IssueStatus;
  priority: IssuePriority;
  assignee: string;
  team: string;
  label: string;
  cycle: string;
  updatedZh: string;
  updatedEn: string;
  estimate: number;
}

const ASSIGNEES = ["沈清音", "林知夏", "周明远", "苏清禾", "陆星辰", "Alex Chen"] as const;
const TEAMS = ["Core", "Runtime", "Design", "AI", "Infra"] as const;
const LABELS = ["UI", "Perf", "A11y", "API", "Tokens", "Mobile"] as const;
const STATUSES: readonly IssueStatus[] = ["in_progress", "review", "backlog", "done"];
const PRIORITIES: readonly IssuePriority[] = ["urgent", "high", "medium", "low"];

const SEED_TITLES: ReadonlyArray<{ zh: string; en: string; label: string; team: string }> = [
  {
    zh: "暗色模式下弹层 Portal 主题同步",
    en: "Sync dark mode attributes across portal roots",
    label: "UI",
    team: "Core",
  },
  {
    zh: "虚拟数据表列宽拖拽防抖优化",
    en: "Debounce column resize handles in virtual grid",
    label: "Perf",
    team: "Runtime",
  },
  {
    zh: "移动端抽屉多停靠点惯性回弹校准",
    en: "Calibrate bottom sheet snap-point spring velocity",
    label: "Mobile",
    team: "Design",
  },
  {
    zh: "键盘快捷键 ⌘K 命令检索拼音模糊匹配",
    en: "Support fuzzy matching in ⌘K command palette",
    label: "A11y",
    team: "Core",
  },
  {
    zh: "边缘节点 SQLite WAL 写锁超时收敛",
    en: "Eliminate SQLite WAL write lock contention on edge",
    label: "Perf",
    team: "Infra",
  },
  {
    zh: "流式 Markdown 代码块零闪烁重排",
    en: "Prevent layout shift during streaming markdown blocks",
    label: "UI",
    team: "AI",
  },
  {
    zh: "OKLCH 色阶对比度自动校验门禁",
    en: "Enforce WCAG AA contrast gate on OKLCH tokens",
    label: "Tokens",
    team: "Design",
  },
  {
    zh: "Webhook 签名轮换与重试死信队列",
    en: "Add HMAC key rotation and webhook dead-letter queue",
    label: "API",
    team: "Infra",
  },
  {
    zh: "iOS 安全区底部悬浮导航栏避让",
    en: "Respect safe-area inset on floating mobile tab bar",
    label: "Mobile",
    team: "Design",
  },
  {
    zh: "多选工具条聚焦陷阱与 ESC 层级仲裁",
    en: "Arbitrate nested Escape stack for selection toolbars",
    label: "A11y",
    team: "Core",
  },
  {
    zh: "图表 X 轴标签自适应抽稀避免折行",
    en: "Auto-step chart X-axis ticks to prevent wrapping",
    label: "UI",
    team: "Runtime",
  },
  {
    zh: "多 Agent 执行树耗时火焰条缩放",
    en: "Add timeline zoom controls to multi-agent tree",
    label: "UI",
    team: "AI",
  },
];

function generateIssues(count: number): IssueRecord[] {
  const timesZh = ["3 分钟前", "18 分钟前", "1 小时前", "4 小时前", "昨天", "2 天前"];
  const timesEn = ["3m ago", "18m ago", "1h ago", "4h ago", "Yesterday", "2d ago"];
  return Array.from({ length: count }, (_, idx) => {
    const seed = SEED_TITLES[idx % SEED_TITLES.length]!;
    const cycleNum = 24 - (idx % 3);
    const num = 1480 - idx;
    const status = STATUSES[(idx * 3 + (idx % 5)) % STATUSES.length]!;
    const priority = PRIORITIES[(idx * 5 + (idx % 4)) % PRIORITIES.length]!;
    return {
      id: `iss-${num}`,
      key: `TON-${num}`,
      titleZh:
        idx < SEED_TITLES.length
          ? seed.zh
          : `${seed.zh} #${Math.floor(idx / SEED_TITLES.length) + 1}`,
      titleEn:
        idx < SEED_TITLES.length
          ? seed.en
          : `${seed.en} #${Math.floor(idx / SEED_TITLES.length) + 1}`,
      status,
      priority,
      assignee: ASSIGNEES[idx % ASSIGNEES.length]!,
      team: seed.team,
      label: seed.label,
      cycle: `C${cycleNum}`,
      updatedZh: timesZh[idx % timesZh.length]!,
      updatedEn: timesEn[idx % timesEn.length]!,
      estimate: [1, 2, 3, 5, 8][idx % 5]!,
    };
  });
}

const INITIAL_ISSUES: readonly IssueRecord[] = generateIssues(1000);

function statusLabel(status: IssueStatus, isZh: boolean): string {
  const map: Record<IssueStatus, { zh: string; en: string }> = {
    backlog: { zh: "待排期", en: "Backlog" },
    in_progress: { zh: "进行中", en: "In Progress" },
    review: { zh: "待审校", en: "In Review" },
    done: { zh: "已完成", en: "Done" },
  };
  return isZh ? map[status].zh : map[status].en;
}

function priorityLabel(priority: IssuePriority, isZh: boolean): string {
  const map: Record<IssuePriority, { zh: string; en: string }> = {
    urgent: { zh: "紧急", en: "Urgent" },
    high: { zh: "高", en: "High" },
    medium: { zh: "中", en: "Medium" },
    low: { zh: "低", en: "Low" },
  };
  return isZh ? map[priority].zh : map[priority].en;
}

function statusTone(status: IssueStatus): ToneBadgeTone {
  switch (status) {
    case "done":
      return "success";
    case "review":
      return "info";
    case "in_progress":
      return "warning";
    case "backlog":
      return "neutral";
  }
}

function priorityTone(priority: IssuePriority): ToneBadgeTone {
  switch (priority) {
    case "urgent":
      return "destructive";
    case "high":
      return "warning";
    case "medium":
      return "info";
    case "low":
      return "neutral";
  }
}

function StatusIcon({ status }: { status: IssueStatus }) {
  if (status === "done") return <CheckCircle2 size={13} className="text-[var(--tone-success)]" />;
  if (status === "review") return <Clock size={13} className="text-[var(--tone-info)]" />;
  if (status === "in_progress")
    return <CircleDot size={13} className="text-[var(--tone-warning)]" />;
  return <Circle size={13} className="text-[var(--tone-ink-faint)]" />;
}

function nextStatus(status: IssueStatus): IssueStatus {
  const order: readonly IssueStatus[] = ["backlog", "in_progress", "review", "done"];
  return order[(order.indexOf(status) + 1) % order.length]!;
}

function getIssueFieldText(item: IssueRecord, fieldId: string): string {
  switch (fieldId) {
    case "status":
      return item.status;
    case "priority":
      return item.priority;
    case "team":
      return item.team;
    case "label":
      return item.label;
    case "assignee":
      return item.assignee;
    default:
      return "";
  }
}

function buildIssueColumns(
  isZh: boolean,
  selectedIds: ReadonlySet<string>,
  onToggleSelect: (id: string) => void,
  onCycleStatus: (id: string, next: IssueStatus) => void
): ReadonlyArray<ToneVirtualGridColumn<IssueRecord>> {
  return [
    {
      id: "select",
      header: "",
      size: 44,
      minSize: 40,
      maxSize: 48,
      sortable: false,
      resizable: false,
      pinnable: false,
      cell: (row) => (
        <div onClick={(e) => e.stopPropagation()}>
          <ToneCheckbox
            checked={selectedIds.has(row.id)}
            onCheckedChange={() => onToggleSelect(row.id)}
            aria-label={row.key}
          />
        </div>
      ),
    },
    {
      id: "key",
      accessorKey: "key",
      header: "ID",
      size: 100,
      minSize: 88,
      cell: (row) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-xs font-medium text-[var(--tone-ink-muted)]"
        >
          {row.key}
        </span>
      ),
    },
    {
      id: "title",
      accessorFn: (row) => (isZh ? row.titleZh : row.titleEn),
      header: isZh ? "议题" : "Issue",
      size: 292,
      minSize: 200,
      cell: (row) => (
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            title={isZh ? "点击切换状态" : "Click to cycle status"}
            onClick={(e) => {
              e.stopPropagation();
              onCycleStatus(row.id, nextStatus(row.status));
            }}
            className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-full transition-colors hover:bg-[var(--tone-bg-hover)]"
          >
            <StatusIcon status={row.status} />
          </button>
          <span className="truncate font-medium text-[var(--tone-ink)]">
            {isZh ? row.titleZh : row.titleEn}
          </span>
        </div>
      ),
    },
    {
      id: "status",
      accessorKey: "status",
      header: isZh ? "状态" : "Status",
      size: 112,
      cell: (row) => (
        <ToneBadge variant="plain" dot tone={statusTone(row.status)}>
          {statusLabel(row.status, isZh)}
        </ToneBadge>
      ),
    },
    {
      id: "priority",
      accessorKey: "priority",
      header: isZh ? "优先级" : "Priority",
      size: 104,
      cell: (row) => (
        <ToneBadge tone={priorityTone(row.priority)}>{priorityLabel(row.priority, isZh)}</ToneBadge>
      ),
    },
    {
      id: "label",
      accessorKey: "label",
      header: isZh ? "标签" : "Label",
      size: 92,
      hideOnMobile: true,
      cell: (row) => <ToneBadge tone="secondary">{row.label}</ToneBadge>,
    },
    {
      id: "assignee",
      accessorKey: "assignee",
      header: isZh ? "负责人" : "Assignee",
      size: 128,
      hideOnMobile: true,
      cell: (row) => (
        <div className="flex items-center gap-2">
          <ToneAvatar name={row.assignee} size="xs" />
          <span className="truncate text-xs text-[var(--tone-ink-secondary)]">{row.assignee}</span>
        </div>
      ),
    },
    {
      id: "cycle",
      accessorKey: "cycle",
      header: isZh ? "迭代" : "Cycle",
      size: 96,
      minSize: 88,
      align: "right",
      numeric: true,
      hideOnMobile: true,
      cell: (row) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-xs text-[var(--tone-ink-faint)]"
        >
          {row.cycle}
        </span>
      ),
    },
  ];
}

function IssuesShowcaseInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [issues, setIssues] = React.useState<IssueRecord[]>(() => [...INITIAL_ISSUES]);
  const [view, setView] = React.useState<IssueView>("grid");
  const [rules, setRules] = React.useState<ToneFilterRule[]>([]);
  const [activeViewId, setActiveViewId] = React.useState<string | null>(null);
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(() => new Set());
  const [activeIssueId, setActiveIssueId] = React.useState<string | null>(null);
  const [quickTitle, setQuickTitle] = React.useState("");

  const filterFields: ReadonlyArray<ToneFilterFieldDef> = React.useMemo(
    () => [
      {
        id: "status",
        label: isZh ? "状态" : "Status",
        operators: ["is", "is_not"],
        options: [
          { value: "backlog", label: statusLabel("backlog", isZh) },
          {
            value: "in_progress",
            label: statusLabel("in_progress", isZh),
            dotColor: "var(--tone-warning)",
          },
          { value: "review", label: statusLabel("review", isZh), dotColor: "var(--tone-info)" },
          { value: "done", label: statusLabel("done", isZh), dotColor: "var(--tone-success)" },
        ],
      },
      {
        id: "priority",
        label: isZh ? "优先级" : "Priority",
        operators: ["is", "is_not"],
        options: [
          { value: "urgent", label: priorityLabel("urgent", isZh), dotColor: "var(--tone-danger)" },
          { value: "high", label: priorityLabel("high", isZh), dotColor: "var(--tone-warning)" },
          { value: "medium", label: priorityLabel("medium", isZh), dotColor: "var(--tone-info)" },
          { value: "low", label: priorityLabel("low", isZh) },
        ],
      },
      {
        id: "team",
        label: isZh ? "团队" : "Team",
        operators: ["is", "is_not"],
        options: TEAMS.map((t) => ({ value: t, label: t })),
      },
      {
        id: "label",
        label: isZh ? "标签" : "Label",
        operators: ["is", "is_not"],
        options: LABELS.map((l) => ({ value: l, label: l })),
      },
    ],
    [isZh]
  );

  const savedViews: ReadonlyArray<ToneSavedView> = React.useMemo(
    () => [
      {
        id: "in_progress",
        label: isZh ? "进行中" : "In Progress",
        rules: [{ id: "sv-prog", fieldId: "status", operator: "is", value: "in_progress" }],
      },
      {
        id: "urgent",
        label: isZh ? "紧急优先" : "Urgent",
        rules: [{ id: "sv-urg", fieldId: "priority", operator: "is", value: "urgent" }],
      },
      {
        id: "review",
        label: isZh ? "待审校" : "In Review",
        rules: [{ id: "sv-rev", fieldId: "status", operator: "is", value: "review" }],
      },
      {
        id: "core",
        label: "Core",
        rules: [{ id: "sv-core", fieldId: "team", operator: "is", value: "Core" }],
      },
    ],
    [isZh]
  );

  const filteredIssues = React.useMemo(() => {
    if (rules.length === 0) return issues;
    return issues.filter((item) => {
      for (const rule of rules) {
        const raw = getIssueFieldText(item, rule.fieldId).toLowerCase();
        const target = rule.value.toLowerCase();
        if (rule.operator === "is" && raw !== target) return false;
        if (rule.operator === "is_not" && raw === target) return false;
        if (rule.operator === "contains" && !raw.includes(target)) return false;
      }
      return true;
    });
  }, [issues, rules]);

  const counts = React.useMemo(() => {
    let open = 0;
    let inProgress = 0;
    let review = 0;
    let done = 0;
    for (const item of filteredIssues) {
      if (item.status === "done") done += 1;
      else open += 1;
      if (item.status === "in_progress") inProgress += 1;
      if (item.status === "review") review += 1;
    }
    return { open, inProgress, review, done };
  }, [filteredIssues]);

  const activeIssue = React.useMemo(
    () => issues.find((i) => i.id === activeIssueId) ?? null,
    [issues, activeIssueId]
  );

  const toggleSelect = React.useCallback((id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, []);

  const updateIssueStatus = React.useCallback(
    (id: string, next: IssueStatus) => {
      setIssues((prev) =>
        prev.map((item) =>
          item.id === id
            ? { ...item, status: next, updatedZh: "刚刚", updatedEn: "Just now" }
            : item
        )
      );
      toast({
        title: isZh
          ? `状态已更新为「${statusLabel(next, true)}」`
          : `Moved to ${statusLabel(next, false)}`,
        tone: next === "done" ? "success" : "neutral",
      });
    },
    [isZh, toast]
  );

  const handleBulkStatus = React.useCallback(
    (next: IssueStatus) => {
      const count = selectedIds.size;
      if (count === 0) return;
      setIssues((prev) =>
        prev.map((item) =>
          selectedIds.has(item.id)
            ? { ...item, status: next, updatedZh: "刚刚", updatedEn: "Just now" }
            : item
        )
      );
      setSelectedIds(new Set());
      toast({
        title: isZh
          ? `已将 ${count} 项更新为「${statusLabel(next, true)}」`
          : `Moved ${count} issue(s) to ${statusLabel(next, false)}`,
        tone: "success",
      });
    },
    [isZh, selectedIds, toast]
  );

  const handleBulkDelete = React.useCallback(() => {
    const count = selectedIds.size;
    if (count === 0) return;
    const snapshot = issues;
    setIssues((prev) => prev.filter((item) => !selectedIds.has(item.id)));
    setSelectedIds(new Set());
    toast({
      title: isZh ? `已归档 ${count} 项` : `Archived ${count} issue(s)`,
      tone: "neutral",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () => setIssues(snapshot),
      },
    });
  }, [isZh, issues, selectedIds, toast]);

  const handleQuickAdd = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = quickTitle.trim();
    if (!trimmed) return;
    const num = 1481 + (issues.length - INITIAL_ISSUES.length);
    const created: IssueRecord = {
      id: `iss-${num}`,
      key: `TON-${num}`,
      titleZh: trimmed,
      titleEn: trimmed,
      status: "in_progress",
      priority: "high",
      assignee: "沈清音",
      team: "Core",
      label: "UI",
      cycle: "C24",
      updatedZh: "刚刚",
      updatedEn: "Just now",
      estimate: 2,
    };
    setIssues((prev) => [created, ...prev]);
    setQuickTitle("");
    toast({
      title: isZh ? `已创建 ${created.key}` : `Created ${created.key}`,
      tone: "success",
    });
  };

  const columns = React.useMemo(
    () => buildIssueColumns(isZh, selectedIds, toggleSelect, updateIssueStatus),
    [isZh, selectedIds, toggleSelect, updateIssueStatus]
  );

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container relative flex min-h-full w-full flex-col overflow-x-clip antialiased"
    >
      {/* Top Bar */}
      <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] px-4 py-3 @3xl:px-6">
        <div className="flex items-center gap-2.5">
          <ToneMark className="h-5 w-5 shrink-0" />
          <span className="text-sm font-semibold tracking-[-0.015em]">
            {isZh ? "Tone Tracker" : "Tone Tracker"}
          </span>
          <span className="text-[var(--tone-border-strong)]">/</span>
          <ToneBadge tone="secondary" className="tone-tabular">
            {isZh
              ? `${filteredIssues.length.toLocaleString()} 项`
              : `${filteredIssues.length.toLocaleString()} issues`}
          </ToneBadge>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <form onSubmit={handleQuickAdd} className="flex items-center gap-1.5">
            <div className="w-44 @3xl:w-60">
              <ToneInput
                value={quickTitle}
                onChange={(e) => setQuickTitle(e.target.value)}
                placeholder={isZh ? "快速新建议题..." : "Quick create issue..."}
              />
            </div>
            <ToneButton type="submit" variant="primary" size="sm">
              <Plus size={13} />
              <span className="hidden @xl:inline">{isZh ? "新建" : "New"}</span>
            </ToneButton>
          </form>

          <ToneSegmentedControl<IssueView>
            size="sm"
            value={view}
            onChange={setView}
            ariaLabel={isZh ? "视图切换" : "View mode"}
            options={[
              { value: "grid", label: isZh ? "虚拟表" : "Grid", icon: <List size={12} /> },
              { value: "board", label: isZh ? "看板" : "Board", icon: <Kanban size={12} /> },
            ]}
          />
        </div>
      </header>

      <main className="flex flex-1 flex-col gap-5 p-4 pb-16 @3xl:p-6">
        {/* KPI Row */}
        <section className="grid grid-cols-2 gap-3 @3xl:grid-cols-4">
          <ToneKpiCard
            label={isZh ? "活跃议题" : "Open Issues"}
            value={counts.open}
            delta="+12"
            deltaTone="neutral"
            icon={<Layers size={14} />}
          />
          <ToneKpiCard
            label={isZh ? "进行中" : "In Progress"}
            value={counts.inProgress}
            delta="C24"
            deltaTone="neutral"
            icon={<CircleDot size={14} />}
          />
          <ToneKpiCard
            label={isZh ? "待审校" : "In Review"}
            value={counts.review}
            delta="P95 2h"
            deltaTone="success"
            icon={<AlertCircle size={14} />}
          />
          <ToneKpiCard
            label={isZh ? "已完成" : "Completed"}
            value={counts.done}
            delta="+18.4%"
            deltaTone="success"
            icon={<CheckCircle2 size={14} />}
          />
        </section>

        {/* Filter Bar */}
        <ToneFilterBar
          fields={filterFields}
          rules={rules}
          onChange={(next) => {
            setRules(next);
            const matched = savedViews.find(
              (sv) =>
                sv.rules.length === next.length &&
                sv.rules.every(
                  (r, idx) =>
                    next[idx]?.fieldId === r.fieldId &&
                    next[idx]?.operator === r.operator &&
                    next[idx]?.value === r.value
                )
            );
            setActiveViewId(matched?.id ?? null);
          }}
          savedViews={savedViews}
          activeViewId={activeViewId}
          onSelectView={(sv) => {
            setActiveViewId(sv?.id ?? null);
            setRules(sv ? [...sv.rules] : []);
          }}
          locale={locale}
        />

        {/* Selection Toolbar hint + Content */}
        <ToneSelectionToolbar
          locale={locale}
          actions={[
            {
              id: "tag",
              label: isZh ? "转为议题" : "Create Issue",
              icon: <Sparkles size={12} />,
              onSelect: (text) => {
                setQuickTitle(text.slice(0, 60));
                toast({
                  title: isZh ? "已填入新建输入框" : "Copied to quick create",
                  tone: "info",
                });
              },
            },
            {
              id: "copy",
              label: isZh ? "复制摘录" : "Copy Quote",
              icon: <Tag size={12} />,
              onSelect: (text) => {
                void navigator.clipboard?.writeText(text);
                toast({ title: isZh ? "已复制文本" : "Copied selection", tone: "success" });
              },
            },
          ]}
        >
          {filteredIssues.length === 0 ? (
            <ToneStatusView
              status="empty"
              title={isZh ? "没有匹配的议题" : "No matching issues"}
              compact
              locale={locale}
              primaryAction={{
                label: isZh ? "重置筛选" : "Reset filters",
                onClick: () => {
                  setRules([]);
                  setActiveViewId(null);
                },
              }}
            />
          ) : view === "grid" ? (
            <ToneVirtualDataGrid<IssueRecord>
              data={filteredIssues}
              columns={columns}
              getRowId={(r) => r.id}
              height={460}
              rowHeight={42}
              initialPinning={{ left: ["select", "key"] }}
              searchPlaceholder={isZh ? "搜索议题..." : "Search issues..."}
              onRowClick={(row) => setActiveIssueId(row.id)}
              locale={locale}
            />
          ) : (
            <div className="grid grid-cols-1 gap-3.5 @2xl:grid-cols-2 @5xl:grid-cols-4">
              {STATUSES.map((st) => {
                const colItems = filteredIssues.filter((i) => i.status === st).slice(0, 8);
                return (
                  <div
                    key={st}
                    className="flex flex-col gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-3"
                  >
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <StatusIcon status={st} />
                        <span className="text-xs font-semibold text-[var(--tone-ink)]">
                          {statusLabel(st, isZh)}
                        </span>
                      </div>
                      <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-faint)]">
                        {filteredIssues.filter((i) => i.status === st).length}
                      </span>
                    </div>
                    <div className="space-y-2">
                      {colItems.map((item) => (
                        <ToneCard
                          key={item.id}
                          interactive
                          onClick={() => setActiveIssueId(item.id)}
                          className="space-y-2.5 p-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]"
                            >
                              {item.key}
                            </span>
                            <ToneBadge tone={priorityTone(item.priority)}>
                              {priorityLabel(item.priority, isZh)}
                            </ToneBadge>
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug font-medium text-[var(--tone-ink)]">
                            {isZh ? item.titleZh : item.titleEn}
                          </p>
                          <div className="flex items-center justify-between pt-0.5">
                            <ToneBadge tone="secondary">{item.label}</ToneBadge>
                            <ToneAvatar name={item.assignee} size="xs" />
                          </div>
                        </ToneCard>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </ToneSelectionToolbar>
      </main>

      {/* Floating Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <div className="sticky bottom-4 z-30 mx-auto flex w-fit flex-wrap items-center gap-2 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-elevated)] px-3.5 py-2 shadow-[var(--tone-shadow-lg)]">
          <span className="tone-tabular text-xs font-semibold text-[var(--tone-ink)]">
            {isZh ? `已选 ${selectedIds.size} 项` : `${selectedIds.size} selected`}
          </span>
          <span className="h-3.5 w-px bg-[var(--tone-border)]" />
          <ToneButton variant="primary" size="sm" onClick={() => handleBulkStatus("done")}>
            <CheckCircle2 size={13} />
            <span>{isZh ? "标记完成" : "Mark Done"}</span>
          </ToneButton>
          <ToneButton variant="outline" size="sm" onClick={() => handleBulkStatus("review")}>
            <span>{isZh ? "提交审校" : "Send to Review"}</span>
          </ToneButton>
          <ToneButton variant="ghost" size="sm" onClick={handleBulkDelete}>
            <Trash2 size={13} />
            <span>{isZh ? "归档" : "Archive"}</span>
          </ToneButton>
          <ToneButton variant="ghost" size="sm" onClick={() => setSelectedIds(new Set())}>
            <ToneKbd>ESC</ToneKbd>
          </ToneButton>
        </div>
      )}

      {/* Inspector Sheet */}
      <ToneSheet
        open={Boolean(activeIssue)}
        onClose={() => setActiveIssueId(null)}
        title={activeIssue ? (isZh ? activeIssue.titleZh : activeIssue.titleEn) : ""}
        subtitle={
          activeIssue
            ? `${activeIssue.key} · ${activeIssue.team} · ${activeIssue.cycle}`
            : undefined
        }
        locale={locale}
        footer={
          activeIssue && (
            <>
              <ToneButton variant="outline" size="sm" onClick={() => setActiveIssueId(null)}>
                {isZh ? "关闭" : "Close"}
              </ToneButton>
              <ToneButton
                variant="primary"
                size="sm"
                onClick={() => updateIssueStatus(activeIssue.id, "done")}
              >
                {isZh ? "标记完成" : "Mark Done"}
              </ToneButton>
            </>
          )
        }
      >
        {activeIssue && (
          <div className="space-y-4">
            <div className="grid grid-cols-3 divide-x divide-[var(--tone-border)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="px-3 py-2.5">
                <div className="text-[11px] text-[var(--tone-ink-faint)]">
                  {isZh ? "负责人" : "Assignee"}
                </div>
                <div className="mt-1 text-xs font-medium">{activeIssue.assignee}</div>
              </div>
              <div className="px-3 py-2.5">
                <div className="text-[11px] text-[var(--tone-ink-faint)]">
                  {isZh ? "优先级" : "Priority"}
                </div>
                <div className="mt-1 text-xs font-medium">
                  {priorityLabel(activeIssue.priority, isZh)}
                </div>
              </div>
              <div className="px-3 py-2.5">
                <div className="text-[11px] text-[var(--tone-ink-faint)]">
                  {isZh ? "点数" : "Points"}
                </div>
                <div className="tone-tabular mt-1 font-mono text-xs font-semibold">
                  {activeIssue.estimate} pt
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "状态" : "Status"}
              </div>
              <ToneSelect
                value={activeIssue.status}
                onValueChange={(v) => updateIssueStatus(activeIssue.id, v as IssueStatus)}
                options={STATUSES.map((st) => ({ value: st, label: statusLabel(st, isZh) }))}
              />
            </div>
          </div>
        )}
      </ToneSheet>
    </div>
  );
}

export default function ToneIssuesShowcase({ locale = "zh" }: { locale?: Locale }) {
  return (
    <ToneLocaleProvider locale={locale}>
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster position="bottom-right">
            <IssuesShowcaseInner locale={locale} />
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </ToneLocaleProvider>
  );
}
