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
  ToneGlass,
  ToneInput,
  ToneKbd,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneToaster,
  ToneTooltipProvider,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  ArrowRight,
  CheckCircle2,
  Circle,
  CircleDot,
  Clock,
  Kanban,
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

const ISSUE_AREAS: ReadonlyArray<{ zh: string; en: string; team: string; label: string }> = [
  { zh: "光学渲染管线", en: "Optics shader pipeline", team: "Design", label: "UI" },
  { zh: "虚拟网格视口", en: "Virtual grid viewport", team: "Runtime", label: "Perf" },
  { zh: "手势回弹物理", en: "Sheet snap physics", team: "Design", label: "Mobile" },
  { zh: "键盘命令面板", en: "Command palette fuzzy index", team: "Core", label: "A11y" },
  { zh: "离线 CRDT 合并", en: "Offline CRDT merge engine", team: "Infra", label: "API" },
  { zh: "流式语法高亮", en: "Streaming code highlighter", team: "AI", label: "UI" },
  { zh: "色彩对比度门禁", en: "OKLCH contrast audit gate", team: "Design", label: "Tokens" },
  { zh: "Webhook 签名轮换", en: "Webhook HMAC key rotation", team: "Infra", label: "API" },
  { zh: "安全区底栏避让", en: "Safe-area floating tab bar", team: "Design", label: "Mobile" },
  { zh: "弹层焦点栈仲裁", en: "Nested portal Escape stack", team: "Core", label: "A11y" },
  { zh: "图表轴标抽稀", en: "Chart X-axis auto-stepping", team: "Runtime", label: "UI" },
  { zh: "执行树火焰缩放", en: "Agent trace timeline zoom", team: "AI", label: "Perf" },
  { zh: "增量快照压缩", en: "Incremental snapshot codec", team: "Infra", label: "Perf" },
  { zh: "语音转写流对齐", en: "Realtime transcript cursor", team: "AI", label: "API" },
];

const ISSUE_ACTIONS: ReadonlyArray<{ zh: string; en: string }> = [
  { zh: "消除 Safari 下亚像素边缘闪烁", en: "Fix subpixel border flicker on WebKit" },
  { zh: "优化高频拖拽下的帧时间抖动", en: "Eliminate frame jitter during drag resize" },
  { zh: "补齐键盘漫游焦点与屏幕朗读标签", en: "Wire roving tabindex and aria labels" },
  { zh: "收紧暗色高对比模式下的文字反差", en: "Calibrate dark high-contrast ink tokens" },
  { zh: "减少首次水合阶段的重排与样式重算", en: "Reduce hydration layout thrashing" },
  { zh: "支持批量操作撤回与乐观更新回滚", en: "Support optimistic undo on bulk actions" },
  { zh: "修复高倍缩放视口下的水平滚动穿帮", en: "Prevent horizontal overflow at 200% zoom" },
  { zh: "补齐异常断网重连时的幂等重试保护", en: "Add idempotent retry on reconnect" },
  { zh: "收敛超大列表内存峰值与对象回收", en: "Lower peak heap on 10k-row datasets" },
];

const ISSUE_SCOPES = ["macOS", "WebKit", "Chromium", "iOS 26", "Worker", "CLI", "SSR"] as const;

// Realistic weighted distribution (never equal 250/250/250/250 splits!)
function pickWeightedStatus(idx: number): IssueStatus {
  const bucket = (idx * 37 + ((idx * idx) % 19)) % 100;
  if (bucket < 18) return "in_progress";
  if (bucket < 29) return "review";
  if (bucket < 58) return "done";
  return "backlog";
}

function pickWeightedPriority(idx: number): IssuePriority {
  const bucket = (idx * 29 + (idx % 11) * 7) % 100;
  if (bucket < 9) return "urgent";
  if (bucket < 33) return "high";
  if (bucket < 74) return "medium";
  return "low";
}

function generateIssues(count: number): IssueRecord[] {
  const timesZh = ["3 分钟前", "18 分钟前", "1 小时前", "4 小时前", "昨天", "2 天前"];
  const timesEn = ["3m ago", "18m ago", "1h ago", "4h ago", "Yesterday", "2d ago"];
  return Array.from({ length: count }, (_, idx) => {
    const area = ISSUE_AREAS[idx % ISSUE_AREAS.length]!;
    const action =
      ISSUE_ACTIONS[(idx * 5 + Math.floor(idx / ISSUE_AREAS.length)) % ISSUE_ACTIONS.length]!;
    const scope =
      ISSUE_SCOPES[
        Math.floor(idx / (ISSUE_AREAS.length * ISSUE_ACTIONS.length)) % ISSUE_SCOPES.length
      ]!;
    const cycleNum = 24 - (idx % 4);
    const num = 1480 - idx;
    const status = pickWeightedStatus(idx);
    const priority = pickWeightedPriority(idx);
    const hasScope = idx >= ISSUE_AREAS.length * ISSUE_ACTIONS.length;
    return {
      id: `iss-${num}`,
      key: `TON-${num}`,
      titleZh: hasScope ? `${area.zh}：${action.zh} (${scope})` : `${area.zh}：${action.zh}`,
      titleEn: hasScope ? `${area.en}: ${action.en} (${scope})` : `${area.en}: ${action.en}`,
      status,
      priority,
      assignee: ASSIGNEES[(idx * 3 + (idx % 2)) % ASSIGNEES.length]!,
      team: area.team,
      label: area.label,
      cycle: `C${cycleNum}`,
      updatedZh: timesZh[idx % timesZh.length]!,
      updatedEn: timesEn[idx % timesEn.length]!,
      estimate: [1, 2, 3, 5, 8][(idx * 7) % 5]!,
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
  const [boardLimits, setBoardLimits] = React.useState<Record<IssueStatus, number>>({
    backlog: 8,
    in_progress: 8,
    review: 8,
    done: 8,
  });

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
    let backlog = 0;
    let inProgress = 0;
    let review = 0;
    let done = 0;
    for (const item of filteredIssues) {
      if (item.status === "done") done += 1;
      else if (item.status === "in_progress") inProgress += 1;
      else if (item.status === "review") review += 1;
      else backlog += 1;
    }
    const total = Math.max(1, filteredIssues.length);
    const donePct = Math.round((done / total) * 100);
    return { backlog, inProgress, review, done, donePct };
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
      {/* Scroll-Aware Liquid Glass Header */}
      <ToneScrollHeader className="z-20 px-4 py-2.5 @3xl:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ToneMark className="h-5 w-5 shrink-0" />
            <span className="text-sm font-semibold tracking-[-0.015em]">Tone Tracker</span>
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
        </div>
      </ToneScrollHeader>

      <main className="flex flex-1 flex-col gap-3.5 p-4 pb-16 @3xl:px-6 @3xl:py-4">
        {/* Compact Linear-Caliber Status Strip (Frees Vertical Fold for 8+ Virtual Grid Rows) */}
        <section
          aria-label={isZh ? "迭代进度指标" : "Cycle metrics"}
          className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 text-xs"
        >
          <div className="flex flex-wrap items-center gap-2 @3xl:gap-4">
            {(
              [
                { id: "in_progress", count: counts.inProgress },
                { id: "review", count: counts.review },
                { id: "backlog", count: counts.backlog },
                { id: "done", count: counts.done },
              ] as const
            ).map((stat) => {
              const active =
                rules.length === 1 && rules[0]?.fieldId === "status" && rules[0]?.value === stat.id;
              return (
                <button
                  key={stat.id}
                  type="button"
                  onClick={() => {
                    if (active) {
                      setRules([]);
                      setActiveViewId(null);
                    } else {
                      setRules([
                        {
                          id: `stat-${stat.id}`,
                          fieldId: "status",
                          operator: "is",
                          value: stat.id,
                        },
                      ]);
                      setActiveViewId(
                        stat.id === "in_progress" || stat.id === "review" ? stat.id : null
                      );
                    }
                  }}
                  className={[
                    "tone-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-sm)] px-2 py-1 transition-colors",
                    active
                      ? "bg-[var(--tone-bg-selected)] font-semibold text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <StatusIcon status={stat.id} />
                  <span>{statusLabel(stat.id, isZh)}</span>
                  <span className="tone-tabular font-mono font-semibold text-[var(--tone-ink)]">
                    {stat.count}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="text-[11px] text-[var(--tone-ink-faint)]">Cycle 24</span>
            <div className="h-1.5 w-24 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
              <div
                style={{ width: `${counts.donePct}%` }}
                className="h-full rounded-full bg-[var(--tone-success)] transition-[width] duration-300"
              />
            </div>
            <span className="tone-tabular font-mono text-[11px] font-semibold text-[var(--tone-ink)]">
              {counts.donePct}%
            </span>
          </div>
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
              height={520}
              rowHeight={42}
              initialPinning={{ left: ["select", "key"] }}
              searchPlaceholder={isZh ? "搜索议题..." : "Search issues..."}
              onRowClick={(row) => setActiveIssueId(row.id)}
              locale={locale}
            />
          ) : (
            <div className="grid grid-cols-1 gap-3.5 @2xl:grid-cols-2 @5xl:grid-cols-4">
              {STATUSES.map((st) => {
                const allColItems = filteredIssues.filter((i) => i.status === st);
                const limit = boardLimits[st];
                const colItems = allColItems.slice(0, limit);
                const remaining = allColItems.length - colItems.length;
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
                        {allColItems.length}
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
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <div className="flex items-center gap-1.5">
                              <ToneBadge tone="secondary">{item.label}</ToneBadge>
                              <button
                                type="button"
                                title={isZh ? "推进到下一状态" : "Advance status"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateIssueStatus(item.id, nextStatus(item.status));
                                }}
                                className="tone-focus inline-flex h-5 w-5 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                              >
                                <ArrowRight size={12} />
                              </button>
                            </div>
                            <ToneAvatar name={item.assignee} size="xs" />
                          </div>
                        </ToneCard>
                      ))}
                    </div>
                    {remaining > 0 && (
                      <ToneButton
                        variant="ghost"
                        size="sm"
                        className="w-full text-xs text-[var(--tone-ink-muted)]"
                        onClick={() => setBoardLimits((prev) => ({ ...prev, [st]: prev[st] + 8 }))}
                      >
                        {isZh ? `加载更多（剩余 ${remaining}）` : `Load more (${remaining} left)`}
                      </ToneButton>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </ToneSelectionToolbar>
      </main>

      {/* Floating Liquid Glass Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <ToneGlass
          interactive
          frost={20}
          rounded="pill"
          className="sticky bottom-4 z-30 mx-auto flex w-fit flex-wrap items-center gap-2 px-3.5 py-2"
        >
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
        </ToneGlass>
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
