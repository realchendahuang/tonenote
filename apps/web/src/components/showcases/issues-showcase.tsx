"use client";

import { ToneSelectionToolbar, ToneStatusView } from "@registry/systems/brands/tone/extensions";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "@registry/systems/brands/tone/modules/data-grid";
import {
  ToneAvatar,
  ToneButton,
  ToneCard,
  ToneCheckbox,
  ToneGlass,
  ToneInput,
  ToneKbd,
  ToneLocaleProvider,
  ToneMark,
  ToneMotionRoot,
  TonePopover,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneSelect,
  ToneSheet,
  ToneToaster,
  ToneTooltipProvider,
  useToneToast,
} from "@registry/systems/brands/tone/primitives";
import {
  AlertCircle,
  ArrowRight,
  CheckCircle2,
  Circle,
  CircleDot,
  Clock,
  Kanban,
  List,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Tag,
  Trash2,
  X,
} from "lucide-react";
import * as React from "react";

type Locale = "zh" | "en";
type IssueStatus = "backlog" | "in_progress" | "review" | "done";
type IssuePriority = "urgent" | "high" | "medium" | "low";
type IssueView = "grid" | "board";
type QuickPresetId = "all" | "in_progress" | "review" | "urgent" | "core";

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
const TEAMS = ["Core", "Infra", "Runtime", "Auth", "Billing"] as const;
const STATUSES: readonly IssueStatus[] = ["in_progress", "review", "backlog", "done"];
const PRIORITIES: readonly IssuePriority[] = ["urgent", "high", "medium", "low"];

const ISSUE_AREAS: ReadonlyArray<{ zh: string; en: string; team: string; label: string }> = [
  { zh: "工作区权限引擎", en: "Workspace RBAC engine", team: "Auth", label: "Security" },
  { zh: "Webhook 投递队列", en: "Webhook delivery queue", team: "Infra", label: "API" },
  { zh: "全文检索引擎", en: "Full-text search index", team: "Core", label: "Perf" },
  { zh: "账单用量计量", en: "Usage metering pipeline", team: "Billing", label: "API" },
  { zh: "单点登录集成", en: "SAML SSO integration", team: "Auth", label: "Security" },
  { zh: "远程构建缓存", en: "Remote build cache", team: "Infra", label: "Perf" },
  { zh: "审计日志归档", en: "Audit log retention", team: "Core", label: "Data" },
  { zh: "API 速率限制器", en: "Sliding-window rate limiter", team: "Infra", label: "API" },
  { zh: "实时通知分发", en: "Realtime notification fanout", team: "Runtime", label: "API" },
  { zh: "异步导出任务", en: "Async CSV export worker", team: "Runtime", label: "Data" },
  { zh: "命令面板路由", en: "Keyboard command routing", team: "Core", label: "A11y" },
  { zh: "多区数据库连接池", en: "Regional DB connection pool", team: "Infra", label: "Perf" },
];

const ISSUE_ACTIONS: ReadonlyArray<{ zh: string; en: string }> = [
  { zh: "补齐并发冲突时的幂等重试与退避策略", en: "Add idempotent retry with exponential backoff" },
  { zh: "将高峰期 P99 响应延迟收敛至 45ms 以内", en: "Bring P99 response latency under 45ms" },
  { zh: "补全租户级配额超限告警与审计记录", en: "Emit tenant quota alerts and audit events" },
  {
    zh: "优化批量写入事务的锁粒度与吞吐量",
    en: "Reduce lock contention on bulk write transactions",
  },
  { zh: "支持字段级变更对比与一键回滚", en: "Support field-level diffing and one-click rollback" },
  { zh: "补齐键盘焦点回退与无障碍语义标注", en: "Wire keyboard focus restoration and ARIA labels" },
  { zh: "修复跨时区账期切分导致的统计偏差", en: "Fix timezone boundary drift in billing rollups" },
  { zh: "收敛长连接断线重连时的内存驻留峰值", en: "Cap memory spikes during reconnect storms" },
  {
    zh: "增加灰度开关与零停机配置热更新",
    en: "Add feature-flag rollout with zero-downtime reload",
  },
];

const ISSUE_SCOPES = ["Production", "Edge", "Worker", "CLI", "SDK", "API"] as const;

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
      key: `ENG-${num}`,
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

function StatusIcon({ status }: { status: IssueStatus }) {
  if (status === "done")
    return <CheckCircle2 size={13} className="shrink-0 text-[var(--tone-success-ink)]" />;
  if (status === "review")
    return <Clock size={13} className="shrink-0 text-[var(--tone-ink-secondary)]" />;
  if (status === "in_progress")
    return <CircleDot size={13} className="shrink-0 text-[var(--tone-accent-ink)]" />;
  return <Circle size={13} className="shrink-0 text-[var(--tone-ink-faint)]" />;
}

/** Restrained Linear-style priority bars: neutral monochrome by default, subtle Flexoki accent only for urgent/high */
function PriorityIndicator({ priority, isZh }: { priority: IssuePriority; isZh: boolean }) {
  if (priority === "urgent") {
    return (
      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--tone-danger-ink)]">
        <AlertCircle size={13} className="shrink-0" />
        <span>{priorityLabel(priority, isZh)}</span>
      </span>
    );
  }

  const activeBars = priority === "high" ? 3 : priority === "medium" ? 2 : 1;
  const barColor =
    priority === "high" ? "bg-[var(--tone-accent-ink)]" : "bg-[var(--tone-ink-secondary)]";
  const textColor =
    priority === "high"
      ? "font-medium text-[var(--tone-ink)]"
      : priority === "medium"
        ? "text-[var(--tone-ink-secondary)]"
        : "text-[var(--tone-ink-muted)]";

  return (
    <span className={`inline-flex items-center gap-1.5 text-xs ${textColor}`}>
      <span className="inline-flex h-3 items-end gap-[2px]" aria-hidden="true">
        {[5, 8, 11].map((h, i) => (
          <span
            key={h}
            style={{ height: `${h}px` }}
            className={[
              "w-[2.5px] rounded-[1px]",
              i < activeBars ? barColor : "bg-[var(--tone-border-strong)]",
            ].join(" ")}
          />
        ))}
      </span>
      <span>{priorityLabel(priority, isZh)}</span>
    </span>
  );
}

function nextStatus(status: IssueStatus): IssueStatus {
  const order: readonly IssueStatus[] = ["backlog", "in_progress", "review", "done"];
  return order[(order.indexOf(status) + 1) % order.length]!;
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
      size: 42,
      minSize: 38,
      maxSize: 46,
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
      size: 96,
      minSize: 84,
      cell: (row) => (
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-xs text-[var(--tone-ink-muted)]"
        >
          {row.key}
        </span>
      ),
    },
    {
      id: "title",
      accessorFn: (row) => (isZh ? row.titleZh : row.titleEn),
      header: isZh ? "议题" : "Issue",
      size: 320,
      minSize: 210,
      cell: (row) => (
        <div className="flex min-w-0 items-center gap-2">
          <button
            type="button"
            title={isZh ? "点击切换状态" : "Click to cycle status"}
            onClick={(e) => {
              e.stopPropagation();
              onCycleStatus(row.id, nextStatus(row.status));
            }}
            className="tone-focus inline-flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] transition-colors hover:bg-[var(--tone-bg-hover)]"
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
      size: 116,
      minSize: 108,
      cell: (row) => (
        <span className="inline-flex items-center gap-1.5 text-xs text-[var(--tone-ink-secondary)]">
          <StatusIcon status={row.status} />
          <span>{statusLabel(row.status, isZh)}</span>
        </span>
      ),
    },
    {
      id: "priority",
      accessorKey: "priority",
      header: isZh ? "优先级" : "Priority",
      size: 120,
      minSize: 114,
      cell: (row) => <PriorityIndicator priority={row.priority} isZh={isZh} />,
    },
    {
      id: "label",
      accessorKey: "label",
      header: isZh ? "模块" : "Label",
      size: 100,
      minSize: 92,
      hideOnMobile: true,
      cell: (row) => (
        <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[11px] font-medium text-[var(--tone-ink-secondary)]">
          {row.label}
        </span>
      ),
    },
    {
      id: "assignee",
      accessorKey: "assignee",
      header: isZh ? "负责人" : "Assignee",
      size: 128,
      minSize: 116,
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
      size: 100,
      minSize: 96,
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
  const [preset, setPreset] = React.useState<QuickPresetId>("all");
  const [searchQuery, setSearchQuery] = React.useState("");
  const [priorityFilter, setPriorityFilter] = React.useState<IssuePriority | "all">("all");
  const [teamFilter, setTeamFilter] = React.useState<string>("all");
  const [selectedIds, setSelectedIds] = React.useState<Set<string>>(() => new Set());
  const [activeIssueId, setActiveIssueId] = React.useState<string | null>(null);

  const [createOpen, setCreateOpen] = React.useState(false);
  const [draftTitle, setDraftTitle] = React.useState("");
  const [draftPriority, setDraftPriority] = React.useState<IssuePriority>("high");
  const [draftTeam, setDraftTeam] = React.useState<string>("Core");

  const [boardLimits, setBoardLimits] = React.useState<Record<IssueStatus, number>>({
    backlog: 8,
    in_progress: 8,
    review: 8,
    done: 8,
  });

  const presets: ReadonlyArray<{ id: QuickPresetId; label: string }> = React.useMemo(
    () => [
      { id: "all", label: isZh ? "全部" : "All" },
      { id: "in_progress", label: isZh ? "进行中" : "In Progress" },
      { id: "review", label: isZh ? "待审校" : "In Review" },
      { id: "urgent", label: isZh ? "紧急优先" : "Urgent" },
      { id: "core", label: "Core" },
    ],
    [isZh]
  );

  const filteredIssues = React.useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return issues.filter((item) => {
      if (preset === "in_progress" && item.status !== "in_progress") return false;
      if (preset === "review" && item.status !== "review") return false;
      if (preset === "urgent" && item.priority !== "urgent") return false;
      if (preset === "core" && item.team !== "Core") return false;
      if (priorityFilter !== "all" && item.priority !== priorityFilter) return false;
      if (teamFilter !== "all" && item.team !== teamFilter) return false;
      if (q) {
        const hay =
          `${item.key} ${item.titleZh} ${item.titleEn} ${item.assignee} ${item.team} ${item.label}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [issues, preset, priorityFilter, searchQuery, teamFilter]);

  const activeExtraFilters = (priorityFilter !== "all" ? 1 : 0) + (teamFilter !== "all" ? 1 : 0);
  const hasAnyFilter = preset !== "all" || activeExtraFilters > 0 || searchQuery.trim().length > 0;

  const donePct = React.useMemo(() => {
    const done = filteredIssues.filter((item) => item.status === "done").length;
    return Math.round((done / Math.max(1, filteredIssues.length)) * 100);
  }, [filteredIssues]);

  const activeIssue = React.useMemo(
    () => issues.find((i) => i.id === activeIssueId) ?? null,
    [issues, activeIssueId]
  );

  const resetAllFilters = React.useCallback(() => {
    setPreset("all");
    setPriorityFilter("all");
    setTeamFilter("all");
    setSearchQuery("");
  }, []);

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

  const handleCreateIssue = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftTitle.trim();
    if (!trimmed) return;
    const num = 1481 + (issues.length - INITIAL_ISSUES.length);
    const created: IssueRecord = {
      id: `iss-${num}`,
      key: `ENG-${num}`,
      titleZh: trimmed,
      titleEn: trimmed,
      status: "in_progress",
      priority: draftPriority,
      assignee: "沈清音",
      team: draftTeam,
      label: draftTeam === "Auth" ? "Security" : "API",
      cycle: "C24",
      updatedZh: "刚刚",
      updatedEn: "Just now",
      estimate: 2,
    };
    setIssues((prev) => [created, ...prev]);
    setDraftTitle("");
    setCreateOpen(false);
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
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container relative flex min-h-full w-full flex-col overflow-x-clip bg-[var(--tone-bg)] antialiased"
    >
      {/* Row 1: Single-Line Linear Header */}
      <ToneScrollHeader className="z-20 px-4 py-2 @3xl:px-5">
        <div className="flex flex-wrap items-center justify-between gap-2.5 @3xl:flex-nowrap">
          <div className="flex min-w-0 items-center gap-2">
            <ToneMark className="h-4.5 w-4.5 shrink-0" />
            <span className="truncate text-sm font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
              {isZh ? "研发议题" : "Issues"}
            </span>
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular text-xs text-[var(--tone-ink-faint)]"
            >
              {filteredIssues.length.toLocaleString()}
            </span>
            <div className="hidden items-center gap-2 border-l border-[var(--tone-border)] pl-2.5 text-[11px] text-[var(--tone-ink-muted)] @4xl:inline-flex">
              <span>Cycle 24</span>
              <div className="h-1 w-14 overflow-hidden rounded-full bg-[var(--tone-bg-muted)]">
                <div
                  style={{ width: `${donePct}%` }}
                  className="h-full rounded-full bg-[var(--tone-ink)] transition-[width] duration-300"
                />
              </div>
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-tabular text-[var(--tone-ink-secondary)]"
              >
                {donePct}%
              </span>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="w-40 @2xl:w-52">
              <ToneInput
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                leadingIcon={<Search size={13} />}
                clearable
                onClear={() => setSearchQuery("")}
                placeholder={isZh ? "搜索议题..." : "Search issues..."}
                aria-label={isZh ? "搜索议题" : "Search issues"}
                style={{ borderRadius: "var(--tone-radius-md)" }}
                className="h-8 rounded-[var(--tone-radius-md)] text-xs"
              />
            </div>

            <ToneButton
              type="button"
              variant="primary"
              size="sm"
              onClick={() => setCreateOpen(true)}
            >
              <Plus size={13} />
              <span className="hidden @xl:inline">{isZh ? "新建" : "New"}</span>
            </ToneButton>

            <ToneSegmentedControl<IssueView>
              size="sm"
              value={view}
              onChange={setView}
              ariaLabel={isZh ? "视图切换" : "View mode"}
              options={[
                { value: "grid", label: isZh ? "列表" : "List", icon: <List size={12} /> },
                { value: "board", label: isZh ? "看板" : "Board", icon: <Kanban size={12} /> },
              ]}
            />
          </div>
        </div>
      </ToneScrollHeader>

      {/* Row 2: Single Lightweight View & Filter Strip */}
      <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-1.5 @3xl:px-5">
        <div
          role="tablist"
          aria-label={isZh ? "快捷视图" : "Quick views"}
          className="tone-no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
        >
          {presets.map((item) => {
            const active = preset === item.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setPreset(item.id)}
                className={[
                  "tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium whitespace-nowrap transition-colors",
                  active
                    ? "bg-[var(--tone-bg-subtle)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border)] ring-inset"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <TonePopover
            side="bottom"
            align="end"
            className="w-60 space-y-3 p-3"
            trigger={
              <ToneButton variant="outline" size="sm">
                <SlidersHorizontal size={12} />
                <span>{isZh ? "筛选" : "Filter"}</span>
                {activeExtraFilters > 0 && (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[11px] text-[var(--tone-accent-ink)]"
                  >
                    {activeExtraFilters}
                  </span>
                )}
              </ToneButton>
            }
          >
            <div className="space-y-3">
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "优先级" : "Priority"}
                </div>
                <ToneSelect
                  value={priorityFilter}
                  onValueChange={(v) => setPriorityFilter(v as IssuePriority | "all")}
                  options={[
                    { value: "all", label: isZh ? "全部优先级" : "All priorities" },
                    ...PRIORITIES.map((p) => ({ value: p, label: priorityLabel(p, isZh) })),
                  ]}
                />
              </div>
              <div className="space-y-1">
                <div className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
                  {isZh ? "团队" : "Team"}
                </div>
                <ToneSelect
                  value={teamFilter}
                  onValueChange={setTeamFilter}
                  options={[
                    { value: "all", label: isZh ? "全部团队" : "All teams" },
                    ...TEAMS.map((t) => ({ value: t, label: t })),
                  ]}
                />
              </div>
            </div>
          </TonePopover>

          {hasAnyFilter && (
            <button
              type="button"
              onClick={resetAllFilters}
              className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-xs text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X size={12} />
              <span className="hidden @xl:inline">{isZh ? "重置" : "Reset"}</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Table / Board Content — Maximum Vertical Real Estate */}
      <main className="flex flex-1 flex-col p-3.5 pb-10 @3xl:px-5 @3xl:py-4">
        <ToneSelectionToolbar
          locale={locale}
          actions={[
            {
              id: "tag",
              label: isZh ? "转为议题" : "Create Issue",
              icon: <Sparkles size={12} />,
              onSelect: (text) => {
                setDraftTitle(text.slice(0, 64));
                setCreateOpen(true);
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
                onClick: resetAllFilters,
              }}
            />
          ) : view === "grid" ? (
            <ToneVirtualDataGrid<IssueRecord>
              data={filteredIssues}
              columns={columns}
              getRowId={(r) => r.id}
              height={580}
              rowHeight={40}
              enableFiltering={false}
              initialPinning={{ left: ["select", "key"] }}
              onRowClick={(row) => setActiveIssueId(row.id)}
              locale={locale}
            />
          ) : (
            <div className="grid grid-cols-1 gap-3 @2xl:grid-cols-2 @5xl:grid-cols-4">
              {STATUSES.map((st) => {
                const allColItems = filteredIssues.filter((i) => i.status === st);
                const limit = boardLimits[st];
                const colItems = allColItems.slice(0, limit);
                const remaining = allColItems.length - colItems.length;
                return (
                  <div
                    key={st}
                    className="flex flex-col gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3"
                  >
                    <div className="flex items-center justify-between px-1">
                      <div className="flex items-center gap-2">
                        <StatusIcon status={st} />
                        <span className="text-xs font-semibold text-[var(--tone-ink)]">
                          {statusLabel(st, isZh)}
                        </span>
                      </div>
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular text-[11px] text-[var(--tone-ink-faint)]"
                      >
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
                            <PriorityIndicator priority={item.priority} isZh={isZh} />
                          </div>
                          <p className="line-clamp-2 text-xs leading-snug font-medium text-[var(--tone-ink)]">
                            {isZh ? item.titleZh : item.titleEn}
                          </p>
                          <div className="flex items-center justify-between gap-2 pt-0.5">
                            <div className="flex items-center gap-1.5">
                              <span className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[10.5px] font-medium text-[var(--tone-ink-secondary)]">
                                {item.label}
                              </span>
                              <button
                                type="button"
                                title={isZh ? "推进到下一状态" : "Advance status"}
                                onClick={(e) => {
                                  e.stopPropagation();
                                  updateIssueStatus(item.id, nextStatus(item.status));
                                }}
                                className="tone-focus tone-pressable inline-flex h-5 cursor-pointer items-center gap-0.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 text-[10px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                              >
                                <ArrowRight size={10} />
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

      {/* Floating Bulk Action Bar */}
      {selectedIds.size > 0 && (
        <ToneGlass
          interactive
          rounded="xl"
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

      {/* Quick Create Issue Sheet */}
      <ToneSheet
        open={createOpen}
        onClose={() => setCreateOpen(false)}
        title={isZh ? "新建研发议题" : "New Issue"}
        subtitle="Cycle 24"
        locale={locale}
        footer={
          <>
            <ToneButton variant="outline" size="sm" onClick={() => setCreateOpen(false)}>
              {isZh ? "取消" : "Cancel"}
            </ToneButton>
            <ToneButton
              variant="primary"
              size="sm"
              type="submit"
              form="tone-create-issue-form"
              disabled={!draftTitle.trim()}
            >
              {isZh ? "创建议题" : "Create Issue"}
            </ToneButton>
          </>
        }
      >
        <form id="tone-create-issue-form" onSubmit={handleCreateIssue} className="space-y-4">
          <div className="space-y-1.5">
            <label
              htmlFor="tone-issue-title"
              className="text-xs font-medium text-[var(--tone-ink-secondary)]"
            >
              {isZh ? "议题标题" : "Title"}
            </label>
            <ToneInput
              id="tone-issue-title"
              value={draftTitle}
              onChange={(e) => setDraftTitle(e.target.value)}
              style={{ borderRadius: "var(--tone-radius-md)" }}
              className="rounded-[var(--tone-radius-md)]"
              placeholder={
                isZh
                  ? "例如：Webhook 投递队列补齐指数退避重试"
                  : "e.g. Add exponential backoff to webhook delivery queue"
              }
            />
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "优先级" : "Priority"}
              </div>
              <ToneSelect
                value={draftPriority}
                onValueChange={(v) => setDraftPriority(v as IssuePriority)}
                options={PRIORITIES.map((p) => ({ value: p, label: priorityLabel(p, isZh) }))}
              />
            </div>

            <div className="space-y-1.5">
              <div className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "所属团队" : "Team"}
              </div>
              <ToneSelect
                value={draftTeam}
                onValueChange={setDraftTeam}
                options={TEAMS.map((t) => ({ value: t, label: t }))}
              />
            </div>
          </div>
        </form>
      </ToneSheet>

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
                <div className="mt-1">
                  <PriorityIndicator priority={activeIssue.priority} isZh={isZh} />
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
