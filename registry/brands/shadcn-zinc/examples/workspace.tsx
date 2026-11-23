import { ArrowUpDown, Command, PanelRightOpen, RotateCcw, Search, Trash2 } from "lucide-react";
import * as React from "react";
import {
  RegistryKitMark,
  ShadcnBadge,
  type ShadcnBadgeVariant,
  ShadcnButton,
  ShadcnCard,
  ShadcnCheckbox,
  ShadcnCommandDialog,
  ShadcnInput,
  ShadcnKbd,
  ShadcnSeparator,
  ShadcnSheet,
  ShadcnTabs,
} from "../primitives";

type BlockStatus = "published" | "review" | "draft" | "deprecated";
type Priority = "high" | "medium" | "low";

interface RegistryTask {
  id: string;
  name: string;
  category: string;
  status: BlockStatus;
  priority: Priority;
  dependencies: number;
  updated: string;
  notes: { zh: string; en: string };
}

const INITIAL_TASKS: RegistryTask[] = [
  {
    id: "BLK-104",
    name: "command-dialog",
    category: "Overlay",
    status: "published",
    priority: "high",
    dependencies: 2,
    updated: "2m ago",
    notes: {
      zh: "支持 ⌘K 快捷键唤醒、分组命令筛选与键盘方向键焦点循环。",
      en: "Supports ⌘K hotkey trigger, grouped fuzzy filtering, and keyboard focus navigation.",
    },
  },
  {
    id: "BLK-108",
    name: "data-table-faceted",
    category: "Data",
    status: "published",
    priority: "high",
    dependencies: 3,
    updated: "18m ago",
    notes: {
      zh: "内置状态分面过滤、列排序、勾选批量动作栏及 390px 横向安全容器。",
      en: "Faceted status filters, column sorting, bulk row selection bar, and 390px scroll guard.",
    },
  },
  {
    id: "BLK-112",
    name: "sheet-inspector",
    category: "Overlay",
    status: "review",
    priority: "medium",
    dependencies: 1,
    updated: "1h ago",
    notes: {
      zh: "右侧滑出详情编辑抽屉，保持底层 DataTable 滚动位置不丢失。",
      en: "Slide-over inspector drawer preserving underlying DataTable scroll and selection context.",
    },
  },
  {
    id: "BLK-119",
    name: "combobox-async",
    category: "Form",
    status: "draft",
    priority: "medium",
    dependencies: 2,
    updated: "3h ago",
    notes: {
      zh: "可检索下拉组合框，使用 Zinc-600 静音辅助提示避免亮色低对比。",
      en: "Searchable combobox calibrated with Zinc-600 muted helpers for strict AA legibility.",
    },
  },
  {
    id: "BLK-091",
    name: "legacy-popover-v1",
    category: "Overlay",
    status: "deprecated",
    priority: "low",
    dependencies: 4,
    updated: "4d ago",
    notes: {
      zh: "旧版阴影弹层组件，计划由新版 6px New-York Popover 完整替代。",
      en: "Legacy heavy-shadow popover scheduled for replacement by 6px New-York popover.",
    },
  },
];

function statusBadgeVariant(status: BlockStatus): ShadcnBadgeVariant {
  switch (status) {
    case "published":
      return "success";
    case "review":
      return "info";
    case "draft":
      return "warning";
    case "deprecated":
      return "destructive";
  }
}

export default function ShadcnWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tasks, setTasks] = React.useState<RegistryTask[]>(INITIAL_TASKS);
  const [query, setQuery] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState<"all" | BlockStatus>("all");
  const [sortAsc, setSortAsc] = React.useState(true);
  const [selectedIds, setSelectedIds] = React.useState<string[]>(["BLK-104"]);
  const [activeSheetId, setActiveSheetId] = React.useState<string | null>(null);
  const [cmdOpen, setCmdOpen] = React.useState(false);

  const activeTask = tasks.find((t) => t.id === activeSheetId) ?? null;

  const filtered = tasks
    .filter((t) => {
      const matchStatus = statusFilter === "all" || t.status === statusFilter;
      const q = query.trim().toLowerCase();
      const matchQuery =
        !q ||
        t.id.toLowerCase().includes(q) ||
        t.name.toLowerCase().includes(q) ||
        t.category.toLowerCase().includes(q);
      return matchStatus && matchQuery;
    })
    .sort((a, b) => (sortAsc ? a.id.localeCompare(b.id) : b.id.localeCompare(a.id)));

  const allVisibleSelected =
    filtered.length > 0 && filtered.every((row) => selectedIds.includes(row.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds((prev) => prev.filter((id) => !filtered.some((r) => r.id === id)));
    } else {
      setSelectedIds((prev) => Array.from(new Set([...prev, ...filtered.map((r) => r.id)])));
    }
  };

  const toggleRow = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const updateTaskStatus = (id: string, nextStatus: BlockStatus) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, status: nextStatus } : t)));
  };

  const updateTaskName = (id: string, nextName: string) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, name: nextName } : t)));
  };

  const bulkPublish = () => {
    setTasks((prev) =>
      prev.map((t) => (selectedIds.includes(t.id) ? { ...t, status: "published" } : t))
    );
    setSelectedIds([]);
  };

  const bulkRemove = () => {
    setTasks((prev) => prev.filter((t) => !selectedIds.includes(t.id)));
    if (activeSheetId && selectedIds.includes(activeSheetId)) setActiveSheetId(null);
    setSelectedIds([]);
  };

  const statusLabel = (s: BlockStatus) => {
    const map: Record<BlockStatus, { zh: string; en: string }> = {
      published: { zh: "已发布", en: "Published" },
      review: { zh: "评审中", en: "In Review" },
      draft: { zh: "草稿", en: "Draft" },
      deprecated: { zh: "已弃用", en: "Deprecated" },
    };
    return isZh ? map[s].zh : map[s].en;
  };

  return (
    <div
      style={{
        backgroundColor: "var(--shd-bg-subtle)",
        color: "var(--shd-ink)",
        fontFamily: "var(--shd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Application Header */}
      <header
        style={{ backgroundColor: "var(--shd-bg)", borderColor: "var(--shd-border)" }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <RegistryKitMark className="h-6 w-6" />
            <div className="min-w-0">
              <div className="text-sm font-semibold tracking-[-0.02em]">
                {isZh ? "RegistryKit · 组件块控制台" : "RegistryKit · Block Console"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <ShadcnButton variant="outline" size="sm" onClick={() => setCmdOpen(true)}>
              <Command size={13} />
              <span>{isZh ? "全局指令..." : "Search commands..."}</span>
              <ShadcnKbd>⌘K</ShadcnKbd>
            </ShadcnButton>
            <ShadcnButton
              variant="default"
              size="sm"
              onClick={() => setActiveSheetId(tasks[0]?.id ?? null)}
            >
              <PanelRightOpen size={13} />
              <span>{isZh ? "检查抽屉" : "Inspect Sheet"}</span>
            </ShadcnButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        {/* Faceted Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2">
            <div className="relative w-full min-w-0 sm:max-w-xs">
              <Search
                size={14}
                style={{ color: "var(--shd-ink-muted)" }}
                className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2"
              />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "按编号或组件名筛选..." : "Filter blocks by slug or ID..."}
                style={{
                  backgroundColor: "var(--shd-bg-card)",
                  borderColor: "var(--shd-input)",
                  color: "var(--shd-ink)",
                  borderRadius: "var(--shd-radius-md)",
                  boxShadow: "var(--shd-shadow-xs)",
                }}
                className="shd-ctrl shd-focus h-8 w-full min-w-0 border pr-3 pl-8 text-xs"
              />
            </div>

            <ShadcnTabs
              ariaLabel="Status filter"
              value={statusFilter}
              onChange={setStatusFilter}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "published", label: isZh ? "已发布" : "Published" },
                { value: "review", label: isZh ? "评审" : "Review" },
                { value: "draft", label: isZh ? "草稿" : "Draft" },
              ]}
            />
          </div>

          <ShadcnButton variant="outline" size="sm" onClick={() => setSortAsc((s) => !s)}>
            <ArrowUpDown size={13} />
            <span>{sortAsc ? (isZh ? "编号升序" : "ID Asc") : isZh ? "编号降序" : "ID Desc"}</span>
          </ShadcnButton>
        </div>

        {/* Contextual Bulk Action Strip */}
        {selectedIds.length > 0 && (
          <ShadcnCard className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5">
            <span className="shd-tabular text-xs font-medium">
              {isZh
                ? `已选中 ${selectedIds.length} 个组件块`
                : `${selectedIds.length} block(s) selected`}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <ShadcnButton variant="default" size="xs" onClick={bulkPublish}>
                {isZh ? "批量发布" : "Publish Selected"}
              </ShadcnButton>
              <ShadcnButton variant="destructive" size="xs" onClick={bulkRemove}>
                <Trash2 size={12} />
                <span>{isZh ? "移除所选" : "Remove"}</span>
              </ShadcnButton>
              <ShadcnButton variant="ghost" size="xs" onClick={() => setSelectedIds([])}>
                {isZh ? "取消选择" : "Clear"}
              </ShadcnButton>
            </div>
          </ShadcnCard>
        )}

        {/* DataTable Card */}
        <ShadcnCard className="overflow-hidden">
          {filtered.length === 0 ? (
            <div className="space-y-3 px-4 py-12 text-center">
              <div className="text-sm font-semibold">
                {isZh ? "未找到符合条件的组件块" : "No matching registry blocks"}
              </div>
              <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs">
                {isZh
                  ? "调整搜索关键字或清除状态分面过滤条件。"
                  : "Try clearing the search query or resetting the status facet."}
              </p>
              <ShadcnButton
                variant="outline"
                size="sm"
                onClick={() => {
                  setQuery("");
                  setStatusFilter("all");
                }}
              >
                <RotateCcw size={13} />
                <span>{isZh ? "重置筛选" : "Reset Filters"}</span>
              </ShadcnButton>
            </div>
          ) : (
            <div className="w-full overflow-x-auto">
              <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--shd-bg-muted)",
                      borderColor: "var(--shd-border)",
                      color: "var(--shd-ink-muted)",
                    }}
                    className="border-b"
                  >
                    <th className="w-10 px-3.5 py-2.5">
                      <ShadcnCheckbox
                        checked={allVisibleSelected}
                        onChange={toggleSelectAll}
                        ariaLabel="Select all rows"
                      />
                    </th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "编号" : "ID"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "组件标识" : "Block"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "状态" : "Status"}</th>
                    <th className="px-3 py-2.5 font-medium">{isZh ? "依赖数" : "Deps"}</th>
                    <th className="px-3 py-2.5 text-right font-medium">
                      {isZh ? "操作" : "Sheet"}
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {filtered.map((row) => {
                    const checked = selectedIds.includes(row.id);
                    const inspecting = activeSheetId === row.id;
                    return (
                      <tr
                        key={row.id}
                        style={{
                          borderColor: "var(--shd-border)",
                          backgroundColor:
                            checked || inspecting ? "var(--shd-bg-subtle)" : "transparent",
                        }}
                        className="shd-ctrl border-b last:border-b-0 hover:bg-[var(--shd-bg-hover)]"
                      >
                        <td className="px-3.5 py-2.5">
                          <ShadcnCheckbox
                            checked={checked}
                            onChange={() => toggleRow(row.id)}
                            ariaLabel={`Select ${row.name}`}
                          />
                        </td>
                        <td
                          style={{
                            color: "var(--shd-ink-muted)",
                            fontFamily: "var(--shd-font-mono)",
                          }}
                          className="shd-tabular px-3 py-2.5 font-medium"
                        >
                          {row.id}
                        </td>
                        <td className="px-3 py-2.5">
                          <div className="font-semibold">{row.name}</div>
                          <div style={{ color: "var(--shd-ink-muted)" }} className="text-[11px]">
                            {row.category} · {row.updated}
                          </div>
                        </td>
                        <td className="px-3 py-2.5">
                          <ShadcnBadge variant={statusBadgeVariant(row.status)}>
                            {statusLabel(row.status)}
                          </ShadcnBadge>
                        </td>
                        <td
                          style={{
                            color: "var(--shd-ink-secondary)",
                            fontFamily: "var(--shd-font-mono)",
                          }}
                          className="shd-tabular px-3 py-2.5"
                        >
                          {row.dependencies}
                        </td>
                        <td className="px-3 py-2.5 text-right">
                          <ShadcnButton
                            variant="outline"
                            size="xs"
                            onClick={() => setActiveSheetId(row.id)}
                          >
                            {isZh ? "编辑 Sheet" : "Open Sheet"}
                          </ShadcnButton>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}

          <div
            style={{
              backgroundColor: "var(--shd-bg-subtle)",
              borderColor: "var(--shd-border)",
              color: "var(--shd-ink-muted)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border-t px-4 py-2.5 text-[11.5px]"
          >
            <span className="shd-tabular">
              {isZh
                ? `显示 ${filtered.length} / ${tasks.length} 条记录`
                : `Showing ${filtered.length} of ${tasks.length} blocks`}
            </span>
            <span>
              {isZh ? "提示：点击行右侧按钮展开 Sheet 抽屉" : "Tip: Click Open Sheet to edit row"}
            </span>
          </div>
        </ShadcnCard>
      </main>

      {/* Command (⌘K) Modal */}
      <ShadcnCommandDialog
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        placeholder={isZh ? "检索组件块或执行工作台操作..." : "Jump to block or run action..."}
        emptyLabel={isZh ? "没有匹配的指令。" : "No commands found."}
        items={[
          ...tasks.map((t) => ({
            id: `open-${t.id}`,
            group: isZh ? "在 Sheet 中打开" : "Inspect in Sheet",
            label: `${t.id} · ${t.name}`,
            meta: t.status,
            onSelect: () => setActiveSheetId(t.id),
          })),
          {
            id: "filter-review",
            group: isZh ? "快捷筛选" : "Quick Filters",
            label: isZh ? "仅查看评审中（In Review）组件" : "Filter In Review Blocks",
            shortcut: "F R",
            onSelect: () => setStatusFilter("review"),
          },
          {
            id: "reset-all",
            group: isZh ? "快捷筛选" : "Quick Filters",
            label: isZh ? "恢复全部数据并清空搜索" : "Reset All Filters & Restore",
            shortcut: "R",
            onSelect: () => {
              setTasks(INITIAL_TASKS);
              setQuery("");
              setStatusFilter("all");
            },
          },
        ]}
      />

      {/* Right Slide-Over Sheet Inspector */}
      <ShadcnSheet
        open={Boolean(activeTask)}
        onClose={() => setActiveSheetId(null)}
        title={activeTask ? `${activeTask.id} · ${activeTask.name}` : ""}
        description={
          isZh
            ? "直接编辑组件标识与发布状态，变更将即时同步至左侧 DataTable。"
            : "Edit block metadata and publish state with live DataTable sync."
        }
        footer={
          <ShadcnButton variant="default" size="sm" onClick={() => setActiveSheetId(null)}>
            {isZh ? "完成关闭" : "Done"}
          </ShadcnButton>
        }
      >
        {activeTask && (
          <div className="space-y-4">
            <ShadcnInput
              label={isZh ? "组件块标识（Slug）" : "Block Slug"}
              value={activeTask.name}
              onChange={(e) => updateTaskName(activeTask.id, e.target.value)}
            />

            <div className="space-y-1.5">
              <div className="text-xs font-medium">{isZh ? "发布状态" : "Lifecycle Status"}</div>
              <div className="flex flex-wrap gap-1.5">
                {(["published", "review", "draft", "deprecated"] as const).map((st) => (
                  <ShadcnButton
                    key={st}
                    size="xs"
                    variant={activeTask.status === st ? "default" : "outline"}
                    onClick={() => updateTaskStatus(activeTask.id, st)}
                  >
                    {statusLabel(st)}
                  </ShadcnButton>
                ))}
              </div>
            </div>

            <ShadcnSeparator />

            <div className="space-y-1.5">
              <div className="text-xs font-medium">{isZh ? "工程说明" : "Engineering Notes"}</div>
              <p style={{ color: "var(--shd-ink-muted)" }} className="text-xs leading-relaxed">
                {isZh ? activeTask.notes.zh : activeTask.notes.en}
              </p>
            </div>
          </div>
        )}
      </ShadcnSheet>
    </div>
  );
}
