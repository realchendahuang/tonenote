import {
  Check,
  ChevronDown,
  ChevronRight,
  Columns3,
  FileText,
  Filter,
  List,
  PanelLeft,
  Plus,
  Search,
  Star,
  Table2,
  X,
} from "lucide-react";
import * as React from "react";
import { NotionButton, NotionIcon, NotionTag, type NotionTagTone, TatamiMark } from "../primitives";

type WorkspaceLocale = "zh" | "en";
type TaskStatus = "In Progress" | "Done" | "Backlog";
type PageId = "roadmap" | "tokens" | "eng" | "eng-api" | "brand" | "brand-motion" | "release";
type TaskKey = "t1" | "t2" | "t3" | "t4" | "t5";
type TagKey = "tokens" | "workspace" | "docs" | "a11y" | "guidelines";
type PersonKey = "linnea" | "marcus" | "hana" | "devon" | "you";

const COPY = {
  en: {
    brand: "Acme Docs",
    search: "Search",
    quickFindPlaceholder: "Search pages or deliverables...",
    quickFindEmpty: "No matching pages or rows.",
    quickFindPages: "Pages",
    quickFindRows: "Deliverables",
    favorites: "Favorites",
    teamspaces: "Teamspaces",
    pages: {
      roadmap: "Q4 Product Roadmap",
      tokens: "API Platform Specs",
      eng: "Engineering Specs",
      "eng-api": "Search & Indexing v2",
      brand: "Customer Playbooks",
      "brand-motion": "Enterprise Onboarding",
      release: "Release Checklists",
    } as Record<PageId, string>,
    teamspace: "Teamspace",
    share: "Share",
    toggleSidebar: "Toggle page tree",
    favoritePageAria: "Favorite page",
    pageSubtitle: "Inline sprint database linked to team specs, owners, and release priorities.",
    tableHead: {
      deliverable: "Deliverable",
      status: "Status",
      area: "Area",
      owner: "Owner",
      priority: "Priority",
    },
    views: { table: "Table", board: "Board", list: "List" },
    filterAll: "All",
    statusLabels: { "In Progress": "In Progress", Done: "Done", Backlog: "Backlog" } as Record<
      TaskStatus,
      string
    >,
    tasks: {
      t1: "Ship EU multi-region failover runbook and drill report",
      t2: "Enable instant keyboard search across archived teamspaces",
      t3: "Add granular guest approval alerts for enterprise admins",
      t4: "Audit slash command menu keyboard navigation and focus flow",
      t5: "Publish Q4 partner onboarding checklist and starter kit",
    } as Record<TaskKey, string>,
    tags: {
      tokens: "Platform",
      workspace: "Workspace",
      docs: "Documentation",
      a11y: "Accessibility",
      guidelines: "Operations",
    } as Record<TagKey, string>,
    people: {
      linnea: "Linnea",
      marcus: "Marcus",
      hana: "Hana",
      devon: "Devon",
      you: "You",
    } as Record<PersonKey, string>,
    newRow: "New row",
  },
  zh: {
    brand: "Acme Docs",
    search: "搜索",
    quickFindPlaceholder: "搜索页面或交付项…",
    quickFindEmpty: "没有匹配的页面或数据行。",
    quickFindPages: "页面",
    quickFindRows: "交付项",
    favorites: "收藏",
    teamspaces: "团队空间",
    pages: {
      roadmap: "Q4 产品路线图",
      tokens: "API 平台规范",
      eng: "工程规范",
      "eng-api": "搜索与索引 v2",
      brand: "客户成功手册",
      "brand-motion": "企业客户上手指南",
      release: "发布清单",
    } as Record<PageId, string>,
    teamspace: "团队空间",
    share: "共享",
    toggleSidebar: "展开或收起页面树",
    favoritePageAria: "收藏此页",
    pageSubtitle: "与团队文档、负责人和发布优先级实时联动的行内冲刺数据库。",
    tableHead: {
      deliverable: "交付项",
      status: "状态",
      area: "领域",
      owner: "负责人",
      priority: "优先级",
    },
    views: { table: "表格", board: "看板", list: "列表" },
    filterAll: "全部",
    statusLabels: { "In Progress": "进行中", Done: "已完成", Backlog: "待排期" } as Record<
      TaskStatus,
      string
    >,
    tasks: {
      t1: "交付欧洲多区域容灾演练手册与复盘报告",
      t2: "支持跨归档团队空间的键盘快捷全局搜索",
      t3: "为企业管理员上线外部访客审批提醒",
      t4: "排查斜杠菜单键盘导航与焦点回退路径",
      t5: "发布 Q4 合作伙伴上手清单与模板包",
    } as Record<TaskKey, string>,
    tags: {
      tokens: "平台",
      workspace: "工作区",
      docs: "文档",
      a11y: "无障碍",
      guidelines: "运营",
    } as Record<TagKey, string>,
    people: {
      linnea: "Linnea",
      marcus: "Marcus",
      hana: "Hana",
      devon: "Devon",
      you: "你",
    } as Record<PersonKey, string>,
    newRow: "新建一行",
  },
} as const;

interface TaskRow {
  id: string;
  titleKey: TaskKey;
  status: TaskStatus;
  ownerKey: PersonKey;
  tag: { labelKey: TagKey; tone: NotionTagTone };
  priority: "P0" | "P1" | "P2";
}

const INITIAL_ROWS: TaskRow[] = [
  {
    id: "t1",
    titleKey: "t1",
    status: "Done",
    ownerKey: "linnea",
    tag: { labelKey: "tokens", tone: "green" },
    priority: "P0",
  },
  {
    id: "t2",
    titleKey: "t2",
    status: "In Progress",
    ownerKey: "marcus",
    tag: { labelKey: "workspace", tone: "blue" },
    priority: "P0",
  },
  {
    id: "t3",
    titleKey: "t3",
    status: "In Progress",
    ownerKey: "hana",
    tag: { labelKey: "docs", tone: "brown" },
    priority: "P1",
  },
  {
    id: "t4",
    titleKey: "t4",
    status: "Backlog",
    ownerKey: "devon",
    tag: { labelKey: "a11y", tone: "orange" },
    priority: "P1",
  },
];

const FAVORITE_PAGES: PageId[] = ["roadmap", "tokens"];
const TEAMSPACE_TREE: { id: PageId; children?: PageId[] }[] = [
  { id: "eng", children: ["eng-api"] },
  { id: "brand", children: ["brand-motion"] },
  { id: "release" },
];

export function NotionWorkspaceExample({ locale = "en" }: { locale?: WorkspaceLocale } = {}) {
  const copy = COPY[locale];
  const [rows, setRows] = React.useState<TaskRow[]>(INITIAL_ROWS);
  const [viewMode, setViewMode] = React.useState<"table" | "board" | "list">("table");
  const [statusFilter, setStatusFilter] = React.useState<"All" | TaskStatus>("All");
  const [activePage, setActivePage] = React.useState<PageId>("roadmap");
  const [starred, setStarred] = React.useState(true);
  const [expandedNodes, setExpandedNodes] = React.useState<Record<string, boolean>>({
    eng: true,
    brand: false,
  });
  const [mobileNavOpen, setMobileNavOpen] = React.useState(false);

  // Interactive ⌘K Quick Find Modal
  const [quickFindOpen, setQuickFindOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");

  const visibleRows = statusFilter === "All" ? rows : rows.filter((r) => r.status === statusFilter);

  const toggleDone = (id: string) => {
    setRows((prev) =>
      prev.map((row) =>
        row.id === id ? { ...row, status: row.status === "Done" ? "In Progress" : "Done" } : row
      )
    );
  };

  const toggleNode = (id: string) => {
    setExpandedNodes((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const allPageIds = Object.keys(copy.pages) as PageId[];
  const trimmedQ = query.trim().toLowerCase();
  const matchedPages = allPageIds.filter((id) => copy.pages[id].toLowerCase().includes(trimmedQ));
  const matchedRows = rows.filter((r) => copy.tasks[r.titleKey].toLowerCase().includes(trimmedQ));

  const sidebarContent = (
    <div className="space-y-4">
      <div className="notion-whisper flex items-center justify-between rounded-[6px] px-2 py-1.5 hover:bg-[var(--notion-bg-hover)]">
        <div className="flex items-center gap-2">
          <TatamiMark className="h-4.5 w-4.5 text-[var(--notion-ink-strong)]" />
          <span className="text-[13.5px] font-semibold text-[var(--notion-ink-strong)]">
            {copy.brand}
          </span>
        </div>
        <NotionIcon icon={ChevronDown} size="xs" className="text-[var(--notion-ink-muted)]" />
      </div>

      <button
        type="button"
        onClick={() => {
          setQuickFindOpen(true);
          setMobileNavOpen(false);
        }}
        className="notion-whisper flex w-full items-center justify-between rounded-[6px] px-2 py-1.5 text-[13px] text-[var(--notion-ink-secondary)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
      >
        <span className="inline-flex items-center gap-2">
          <NotionIcon icon={Search} size="xs" />
          {copy.search}
        </span>
        <kbd
          style={{ fontFamily: "var(--notion-font-mono)" }}
          className="text-[10px] text-[var(--notion-ink-faint)]"
        >
          ⌘K
        </kbd>
      </button>

      <div className="space-y-4 text-[13px]">
        <div className="space-y-0.5">
          <div className="px-2 pb-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
            {copy.favorites}
          </div>
          {FAVORITE_PAGES.map((page) => {
            const active = activePage === page;
            return (
              <button
                key={page}
                type="button"
                onClick={() => {
                  setActivePage(page);
                  setMobileNavOpen(false);
                }}
                style={{
                  backgroundColor: active ? "var(--notion-bg-active)" : "transparent",
                  color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-secondary)",
                }}
                className="notion-whisper flex w-full items-center gap-2 rounded-[6px] px-2 py-1.5 text-left font-medium hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon icon={FileText} size="xs" className="opacity-75" />
                <span className="truncate">{copy.pages[page]}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-0.5">
          <div className="px-2 pb-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
            {copy.teamspaces}
          </div>
          {TEAMSPACE_TREE.map((node) => {
            const hasChildren = Boolean(node.children?.length);
            const isExpanded = Boolean(expandedNodes[node.id]);
            const active = activePage === node.id;
            return (
              <div key={node.id}>
                <div
                  style={{
                    backgroundColor: active ? "var(--notion-bg-active)" : "transparent",
                    color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-secondary)",
                  }}
                  className="notion-whisper flex items-center rounded-[6px] hover:bg-[var(--notion-bg-hover)]"
                >
                  <button
                    type="button"
                    aria-label={hasChildren ? "Toggle nested pages" : undefined}
                    onClick={() => (hasChildren ? toggleNode(node.id) : setActivePage(node.id))}
                    className="flex h-7 w-6 shrink-0 items-center justify-center rounded-[4px] hover:bg-[var(--notion-bg-hover)]"
                  >
                    <ChevronRight
                      size={13}
                      strokeWidth={1.85}
                      className={`transition-transform duration-150 ${
                        hasChildren ? "opacity-70" : "opacity-25"
                      } ${isExpanded ? "rotate-90" : ""}`}
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setActivePage(node.id);
                      setMobileNavOpen(false);
                    }}
                    className="flex min-w-0 flex-1 items-center gap-1.5 py-1.5 pr-2 text-left"
                  >
                    <NotionIcon icon={FileText} size="xs" className="opacity-75" />
                    <span className="truncate">{copy.pages[node.id]}</span>
                  </button>
                </div>

                {hasChildren ? (
                  <div className="notion-toggle-panel" data-open={isExpanded}>
                    <div className="overflow-hidden">
                      <div className="mt-0.5 space-y-0.5 pl-6">
                        {node.children!.map((childId) => {
                          const childActive = activePage === childId;
                          return (
                            <button
                              key={childId}
                              type="button"
                              onClick={() => {
                                setActivePage(childId);
                                setMobileNavOpen(false);
                              }}
                              style={{
                                backgroundColor: childActive
                                  ? "var(--notion-bg-active)"
                                  : "transparent",
                                color: childActive
                                  ? "var(--notion-ink-strong)"
                                  : "var(--notion-ink-secondary)",
                              }}
                              className="notion-whisper flex w-full items-center gap-1.5 rounded-[6px] px-2 py-1 text-left text-[12.5px] hover:bg-[var(--notion-bg-hover)]"
                            >
                              <NotionIcon icon={FileText} size="xs" className="opacity-65" />
                              <span className="truncate">{copy.pages[childId]}</span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                ) : null}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div
      style={{
        backgroundColor: "var(--notion-bg)",
        color: "var(--notion-ink)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="relative flex min-h-full flex-col md:flex-row"
    >
      {/* Desktop Persistent Sidebar (Notion App warm cream #f7f6f3 light / #202020 dark) */}
      <aside
        style={{
          backgroundColor: "var(--notion-bg-sidebar-app)",
          borderColor: "var(--notion-border)",
        }}
        className="hidden w-60 shrink-0 border-r p-3 md:block"
      >
        {sidebarContent}
      </aside>

      {/* Main Document + Database Canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Breadcrumb Bar */}
        <header
          style={{ borderColor: "var(--notion-border)" }}
          className="flex items-center justify-between gap-2 border-b px-4 py-2.5 text-[13px] sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-1 text-[var(--notion-ink-secondary)]">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={copy.toggleSidebar}
              className="notion-whisper mr-1 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] hover:bg-[var(--notion-bg-hover)] md:hidden"
            >
              <NotionIcon icon={PanelLeft} size="sm" />
            </button>
            <span className="notion-whisper hidden rounded-[5px] px-1.5 py-0.5 hover:bg-[var(--notion-bg-hover)] sm:inline">
              {copy.teamspace}
            </span>
            <span className="hidden opacity-45 sm:inline">/</span>
            <span className="truncate rounded-[5px] px-1.5 py-0.5 font-medium text-[var(--notion-ink-strong)]">
              {copy.pages[activePage]}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-1">
            <button
              type="button"
              onClick={() => setQuickFindOpen(true)}
              aria-label={copy.search}
              className="notion-whisper inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)] md:hidden"
            >
              <NotionIcon icon={Search} size="xs" />
            </button>
            <NotionButton variant="ghost" size="sm">
              {copy.share}
            </NotionButton>
            <button
              type="button"
              onClick={() => setStarred((s) => !s)}
              aria-label={copy.favoritePageAria}
              className="notion-whisper rounded-[6px] p-1.5 hover:bg-[var(--notion-bg-hover)]"
            >
              <Star
                size={16}
                strokeWidth={1.75}
                style={{
                  color: starred ? "var(--notion-star)" : "var(--notion-ink-muted)",
                  fill: starred ? "var(--notion-star)" : "none",
                }}
              />
            </button>
          </div>
        </header>

        {/* Collapsible Mobile Page Tree Drawer (0fr -> 1fr) */}
        <div className="notion-toggle-panel md:hidden" data-open={mobileNavOpen}>
          <div className="overflow-hidden">
            <div
              style={{
                backgroundColor: "var(--notion-bg-sidebar)",
                borderColor: "var(--notion-border)",
              }}
              className="border-b p-3"
            >
              {sidebarContent}
            </div>
          </div>
        </div>

        {/* Page Body */}
        <div className="min-w-0 flex-1 p-5 sm:p-10">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-1.5">
              <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--notion-ink-strong)] sm:text-4xl">
                {copy.pages[activePage]}
              </h1>
              <p className="text-[14px] text-[var(--notion-ink-secondary)] sm:text-[14.5px]">
                {copy.pageSubtitle}
              </p>
            </div>

            {/* Database View Controls */}
            <div
              style={{ borderColor: "var(--notion-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-2.5"
            >
              <div className="flex flex-wrap items-center gap-1">
                {[
                  { id: "table", label: copy.views.table, icon: Table2 },
                  { id: "board", label: copy.views.board, icon: Columns3 },
                  { id: "list", label: copy.views.list, icon: List },
                ].map((v) => {
                  const active = viewMode === v.id;
                  return (
                    <button
                      key={v.id}
                      type="button"
                      onClick={() => setViewMode(v.id as typeof viewMode)}
                      style={{
                        backgroundColor: active ? "var(--notion-bg-hover)" : "transparent",
                        color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-muted)",
                      }}
                      className="notion-whisper inline-flex items-center gap-1.5 rounded-[6px] px-2.5 py-1 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
                    >
                      <NotionIcon icon={v.icon} size="xs" />
                      <span>{v.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center gap-1">
                <NotionIcon
                  icon={Filter}
                  size="xs"
                  className="mr-0.5 text-[var(--notion-ink-muted)]"
                />
                {(["All", "In Progress", "Done", "Backlog"] as const).map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setStatusFilter(st)}
                    style={{
                      backgroundColor:
                        statusFilter === st ? "var(--notion-blue-bg)" : "transparent",
                      color:
                        statusFilter === st ? "var(--notion-blue-ink)" : "var(--notion-ink-muted)",
                    }}
                    className="notion-whisper rounded-[5px] px-2 py-0.5 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
                  >
                    {st === "All" ? copy.filterAll : copy.statusLabels[st]}
                  </button>
                ))}
              </div>
            </div>

            {/* Table / Board / List Render */}
            {viewMode === "table" ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[540px] border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr
                      style={{ borderColor: "var(--notion-border)" }}
                      className="border-b text-xs text-[var(--notion-ink-muted)]"
                    >
                      <th className="py-2 pr-4 font-medium">{copy.tableHead.deliverable}</th>
                      <th className="py-2 pr-4 font-medium">{copy.tableHead.status}</th>
                      <th className="py-2 pr-4 font-medium">{copy.tableHead.area}</th>
                      <th className="py-2 pr-4 font-medium">{copy.tableHead.owner}</th>
                      <th className="py-2 font-medium">{copy.tableHead.priority}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--notion-border)" }}
                        className="notion-whisper notion-row-enter border-b hover:bg-[var(--notion-bg-hover)]"
                      >
                        <td className="py-2.5 pr-4">
                          <button
                            type="button"
                            onClick={() => toggleDone(row.id)}
                            className="flex items-center gap-2.5 text-left font-medium text-[var(--notion-ink-strong)]"
                          >
                            <span
                              style={{
                                backgroundColor:
                                  row.status === "Done" ? "var(--notion-app-blue)" : "transparent",
                                borderColor:
                                  row.status === "Done"
                                    ? "var(--notion-app-blue)"
                                    : "var(--notion-ink-faint)",
                              }}
                              className="flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-150"
                            >
                              {row.status === "Done" ? (
                                <Check size={10} strokeWidth={2.8} className="text-white" />
                              ) : null}
                            </span>
                            <span
                              className={row.status === "Done" ? "opacity-60 line-through" : ""}
                            >
                              {copy.tasks[row.titleKey]}
                            </span>
                          </button>
                        </td>
                        <td className="py-2.5 pr-4">
                          <NotionTag
                            dot
                            tone={
                              row.status === "Done"
                                ? "green"
                                : row.status === "In Progress"
                                  ? "blue"
                                  : "gray"
                            }
                          >
                            {copy.statusLabels[row.status]}
                          </NotionTag>
                        </td>
                        <td className="py-2.5 pr-4">
                          <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                        </td>
                        <td className="py-2.5 pr-4 text-[var(--notion-ink-secondary)]">
                          {copy.people[row.ownerKey]}
                        </td>
                        <td className="py-2.5">
                          <NotionTag tone={row.priority === "P0" ? "red" : "yellow"}>
                            {row.priority}
                          </NotionTag>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : viewMode === "board" ? (
              <div className="grid gap-4 lg:grid-cols-3">
                {(["Backlog", "In Progress", "Done"] as const).map((col) => (
                  <div
                    key={col}
                    style={{ backgroundColor: "var(--notion-bg-recessed)" }}
                    className="min-w-0 space-y-2.5 rounded-[10px] p-3"
                  >
                    <div className="flex items-center justify-between px-1">
                      <NotionTag
                        dot
                        tone={col === "Done" ? "green" : col === "In Progress" ? "blue" : "gray"}
                      >
                        {copy.statusLabels[col]}
                      </NotionTag>
                      <span className="text-xs tabular-nums text-[var(--notion-ink-muted)]">
                        {visibleRows.filter((r) => r.status === col).length}
                      </span>
                    </div>
                    {visibleRows
                      .filter((r) => r.status === col)
                      .map((row) => (
                        <button
                          key={row.id}
                          type="button"
                          onClick={() => toggleDone(row.id)}
                          style={{
                            backgroundColor: "var(--notion-bg-card)",
                            borderColor: "var(--notion-border-strong)",
                            boxShadow: "var(--notion-shadow-100)",
                          }}
                          className="notion-whisper block w-full cursor-pointer space-y-2 rounded-[8px] border p-3 text-left text-xs hover:bg-[var(--notion-bg-hover)]"
                        >
                          <div className="font-medium text-[var(--notion-ink-strong)]">
                            {copy.tasks[row.titleKey]}
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                            <span className="text-[var(--notion-ink-muted)]">
                              {copy.people[row.ownerKey]}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-[var(--notion-border)]">
                {visibleRows.map((row) => (
                  <div
                    key={row.id}
                    className="notion-whisper flex flex-wrap items-center justify-between gap-2 px-2 py-2.5 hover:bg-[var(--notion-bg-hover)]"
                  >
                    <span className="min-w-0 text-sm font-medium">{copy.tasks[row.titleKey]}</span>
                    <div className="flex shrink-0 items-center gap-2">
                      <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                      <NotionTag
                        dot
                        tone={
                          row.status === "Done"
                            ? "green"
                            : row.status === "In Progress"
                              ? "blue"
                              : "gray"
                        }
                      >
                        {copy.statusLabels[row.status]}
                      </NotionTag>
                    </div>
                  </div>
                ))}
              </div>
            )}

            <button
              type="button"
              onClick={() =>
                setRows((prev) => [
                  ...prev,
                  {
                    id: `t-${Date.now()}`,
                    titleKey: "t5",
                    status: "Backlog",
                    ownerKey: "you",
                    tag: { labelKey: "guidelines", tone: "teal" },
                    priority: "P2",
                  },
                ])
              }
              className="notion-whisper inline-flex items-center gap-1.5 rounded-[6px] px-2 py-1 text-xs font-medium text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
            >
              <NotionIcon icon={Plus} size="xs" />
              <span>{copy.newRow}</span>
            </button>
          </div>
        </div>
      </div>

      {/* ====================================================================
       * Interactive ⌘K Quick Find Modal (150ms Expo Out + --notion-shadow-300)
       * ==================================================================== */}
      {quickFindOpen ? (
        <div
          onClick={() => setQuickFindOpen(false)}
          className="absolute inset-0 z-30 flex items-start justify-center bg-black/25 p-4 pt-16 sm:pt-20"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--notion-bg-card)",
              boxShadow: "var(--notion-shadow-300)",
            }}
            className="notion-popover-enter w-full max-w-lg overflow-hidden rounded-[12px]"
          >
            <div
              style={{ borderColor: "var(--notion-border)" }}
              className="flex items-center gap-2.5 border-b px-3.5 py-2.5"
            >
              <NotionIcon icon={Search} size="sm" className="text-[var(--notion-ink-muted)]" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={copy.quickFindPlaceholder}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--notion-ink-strong)] placeholder:text-[var(--notion-ink-muted)] focus:outline-none"
              />
              <button
                type="button"
                onClick={() => setQuickFindOpen(false)}
                aria-label="Close quick find"
                className="notion-whisper rounded-[5px] p-1 text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon icon={X} size="xs" />
              </button>
            </div>

            <div className="max-h-72 space-y-3 overflow-y-auto p-2 text-[13px]">
              {matchedPages.length === 0 && matchedRows.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[var(--notion-ink-muted)]">
                  {copy.quickFindEmpty}
                </div>
              ) : null}

              {matchedPages.length > 0 ? (
                <div className="space-y-0.5">
                  <div className="px-2 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                    {copy.quickFindPages}
                  </div>
                  {matchedPages.map((pid) => (
                    <button
                      key={pid}
                      type="button"
                      onClick={() => {
                        setActivePage(pid);
                        setQuickFindOpen(false);
                        setQuery("");
                      }}
                      className="notion-whisper flex w-full items-center gap-2 rounded-[6px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
                    >
                      <NotionIcon
                        icon={FileText}
                        size="xs"
                        className="text-[var(--notion-ink-muted)]"
                      />
                      <span className="truncate font-medium text-[var(--notion-ink-strong)]">
                        {copy.pages[pid]}
                      </span>
                    </button>
                  ))}
                </div>
              ) : null}

              {matchedRows.length > 0 ? (
                <div className="space-y-0.5">
                  <div className="px-2 py-1 text-[11px] font-medium text-[var(--notion-ink-muted)]">
                    {copy.quickFindRows}
                  </div>
                  {matchedRows.slice(0, 4).map((row) => (
                    <button
                      key={row.id}
                      type="button"
                      onClick={() => {
                        setQuickFindOpen(false);
                        setQuery("");
                      }}
                      className="notion-whisper flex w-full items-center justify-between gap-2 rounded-[6px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
                    >
                      <span className="truncate text-[var(--notion-ink)]">
                        {copy.tasks[row.titleKey]}
                      </span>
                      <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                    </button>
                  ))}
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default NotionWorkspaceExample;
