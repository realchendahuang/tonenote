import {
  Check,
  ChevronDown,
  ChevronRight,
  CircleDot,
  Columns3,
  FileText,
  Filter,
  Flag,
  List,
  MoreHorizontal,
  PanelLeft,
  Plus,
  Search,
  Star,
  Table2,
  Tag,
  Type,
  User,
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
    newRow: "New",
    open: "OPEN",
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
    newRow: "新建",
    open: "打开",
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
    <div className="space-y-3">
      <div className="notion-whisper flex cursor-pointer items-center justify-between rounded-[4px] px-2 py-1 hover:bg-[var(--notion-bg-hover)]">
        <div className="flex items-center gap-2">
          <TatamiMark className="h-4.5 w-4.5 text-[var(--notion-ink-strong)]" />
          <span className="text-[13.5px] font-medium text-[var(--notion-ink-strong)]">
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
        className="notion-whisper flex w-full cursor-pointer items-center justify-between rounded-[4px] px-2 py-1 text-[13.5px] text-[var(--notion-ink-secondary)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
      >
        <span className="inline-flex items-center gap-2">
          <NotionIcon icon={Search} size="xs" />
          {copy.search}
        </span>
        <kbd
          style={{ fontFamily: "var(--notion-font-mono)" }}
          className="text-[10.5px] text-[var(--notion-ink-faint)]"
        >
          ⌘K
        </kbd>
      </button>

      <div className="space-y-3.5 text-[13.5px]">
        <div className="space-y-0.5">
          <div className="px-2 pb-0.5 text-[11.5px] font-medium text-[var(--notion-ink-muted)]">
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
                className="notion-whisper flex h-[28px] w-full cursor-pointer items-center gap-2 rounded-[4px] px-2 text-left font-medium hover:bg-[var(--notion-bg-hover)]"
              >
                <NotionIcon icon={FileText} size="xs" className="opacity-70" />
                <span className="truncate">{copy.pages[page]}</span>
              </button>
            );
          })}
        </div>

        <div className="space-y-0.5">
          <div className="px-2 pb-0.5 text-[11.5px] font-medium text-[var(--notion-ink-muted)]">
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
                  className="notion-whisper flex h-[28px] items-center rounded-[4px] hover:bg-[var(--notion-bg-hover)]"
                >
                  <button
                    type="button"
                    aria-label={hasChildren ? "Toggle nested pages" : undefined}
                    onClick={() => (hasChildren ? toggleNode(node.id) : setActivePage(node.id))}
                    className="flex h-6 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[3px] hover:bg-[var(--notion-bg-hover)]"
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
                    className="flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 pr-2 text-left"
                  >
                    <NotionIcon icon={FileText} size="xs" className="opacity-70" />
                    <span className="truncate">{copy.pages[node.id]}</span>
                  </button>
                </div>

                {hasChildren ? (
                  <div className="notion-toggle-panel" data-open={isExpanded}>
                    <div className="overflow-hidden">
                      <div className="mt-0.5 space-y-0.5 pl-5">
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
                              className="notion-whisper flex h-[27px] w-full cursor-pointer items-center gap-1.5 rounded-[4px] px-2 text-left text-[13px] hover:bg-[var(--notion-bg-hover)]"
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
      {/* Desktop Persistent Sidebar (Official Notion App warm cream #f7f6f3 / dark #202020) */}
      <aside
        style={{
          backgroundColor: "var(--notion-bg-sidebar-app)",
          borderColor: "var(--notion-border)",
        }}
        className="hidden w-60 shrink-0 border-r p-2.5 md:block"
      >
        {sidebarContent}
      </aside>

      {/* Main Document + Inline Database Canvas */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Quiet Borderless Notion Top Breadcrumb Bar */}
        <header className="flex h-[45px] items-center justify-between gap-2 px-3 text-[13.5px] sm:px-4">
          <div className="flex min-w-0 items-center gap-1 text-[var(--notion-ink-secondary)]">
            <button
              type="button"
              onClick={() => setMobileNavOpen((v) => !v)}
              aria-label={copy.toggleSidebar}
              className="notion-whisper mr-1 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[4px] hover:bg-[var(--notion-bg-hover)] md:hidden"
            >
              <NotionIcon icon={PanelLeft} size="sm" />
            </button>
            <span className="notion-whisper hidden cursor-pointer rounded-[4px] px-1.5 py-0.5 hover:bg-[var(--notion-bg-hover)] sm:inline">
              {copy.teamspace}
            </span>
            <span className="hidden opacity-40 sm:inline">/</span>
            <span className="truncate rounded-[4px] px-1.5 py-0.5 text-[var(--notion-ink-strong)]">
              {copy.pages[activePage]}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-0.5">
            <button
              type="button"
              onClick={() => setQuickFindOpen(true)}
              aria-label={copy.search}
              className="notion-whisper inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)] md:hidden"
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
              className="notion-whisper inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] hover:bg-[var(--notion-bg-hover)]"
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
            <button
              type="button"
              aria-label="Page actions"
              className="notion-whisper inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[4px] text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)]"
            >
              <NotionIcon icon={MoreHorizontal} size="sm" />
            </button>
          </div>
        </header>

        {/* Collapsible Mobile Page Tree Drawer */}
        <div className="notion-toggle-panel md:hidden" data-open={mobileNavOpen}>
          <div className="overflow-hidden">
            <div
              style={{
                backgroundColor: "var(--notion-bg-sidebar-app)",
                borderColor: "var(--notion-border)",
              }}
              className="border-b p-3"
            >
              {sidebarContent}
            </div>
          </div>
        </div>

        {/* Page Body */}
        <div className="min-w-0 flex-1 px-5 py-6 sm:px-12 sm:py-10">
          <div className="mx-auto max-w-4xl space-y-6">
            <div className="space-y-1.5">
              <h1 className="text-3xl font-bold tracking-[-0.025em] text-[var(--notion-ink-strong)] sm:text-[38px] sm:leading-[1.2]">
                {copy.pages[activePage]}
              </h1>
              <p className="text-[14.5px] text-[var(--notion-ink-secondary)]">
                {copy.pageSubtitle}
              </p>
            </div>

            {/* Official Notion Database View Tabs + Filter Bar */}
            <div
              style={{ borderColor: "var(--notion-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-2"
            >
              <div className="flex flex-wrap items-center gap-0.5">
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
                      className="notion-whisper inline-flex h-[28px] cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 text-[13px] font-medium hover:bg-[var(--notion-bg-hover)]"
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
                    className="notion-whisper cursor-pointer rounded-[4px] px-2 py-0.5 text-xs font-medium hover:bg-[var(--notion-bg-hover)]"
                  >
                    {st === "All" ? copy.filterAll : copy.statusLabels[st]}
                  </button>
                ))}
              </div>
            </div>

            {/* Table (with authentic Notion vertical cell rules & property icons) / Board / List */}
            {viewMode === "table" ? (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[580px] border-collapse text-left text-[13.5px]">
                  <thead>
                    <tr
                      style={{ borderColor: "var(--notion-border)" }}
                      className="border-b text-[12.5px] text-[var(--notion-ink-muted)]"
                    >
                      <th
                        style={{ borderColor: "var(--notion-border)" }}
                        className="border-r py-1.5 pr-3 font-normal"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <NotionIcon icon={Type} size="xs" />
                          {copy.tableHead.deliverable}
                        </span>
                      </th>
                      <th
                        style={{ borderColor: "var(--notion-border)" }}
                        className="border-r px-3 py-1.5 font-normal"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <NotionIcon icon={CircleDot} size="xs" />
                          {copy.tableHead.status}
                        </span>
                      </th>
                      <th
                        style={{ borderColor: "var(--notion-border)" }}
                        className="border-r px-3 py-1.5 font-normal"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <NotionIcon icon={Tag} size="xs" />
                          {copy.tableHead.area}
                        </span>
                      </th>
                      <th
                        style={{ borderColor: "var(--notion-border)" }}
                        className="border-r px-3 py-1.5 font-normal"
                      >
                        <span className="inline-flex items-center gap-1.5">
                          <NotionIcon icon={User} size="xs" />
                          {copy.tableHead.owner}
                        </span>
                      </th>
                      <th className="py-1.5 pl-3 font-normal">
                        <span className="inline-flex items-center gap-1.5">
                          <NotionIcon icon={Flag} size="xs" />
                          {copy.tableHead.priority}
                        </span>
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleRows.map((row) => (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--notion-border)" }}
                        className="notion-whisper notion-row-enter group border-b hover:bg-[var(--notion-bg-hover)]"
                      >
                        <td
                          style={{ borderColor: "var(--notion-border)" }}
                          className="border-r py-2 pr-3"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => toggleDone(row.id)}
                              className="flex min-w-0 cursor-pointer items-center gap-2 text-left font-medium text-[var(--notion-ink-strong)]"
                            >
                              <span
                                style={{
                                  backgroundColor:
                                    row.status === "Done"
                                      ? "var(--notion-app-blue)"
                                      : "transparent",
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
                                className={`truncate ${
                                  row.status === "Done" ? "opacity-55 line-through" : ""
                                }`}
                              >
                                {copy.tasks[row.titleKey]}
                              </span>
                            </button>
                            <span
                              style={{
                                backgroundColor: "var(--notion-bg-card)",
                                borderColor: "var(--notion-border-hairline)",
                              }}
                              className="hidden shrink-0 rounded-[3px] border px-1.5 py-0.5 text-[10px] font-medium tracking-wider text-[var(--notion-ink-muted)] opacity-0 transition-opacity duration-75 group-hover:opacity-100 sm:inline"
                            >
                              {copy.open}
                            </span>
                          </div>
                        </td>
                        <td
                          style={{ borderColor: "var(--notion-border)" }}
                          className="border-r px-3 py-2"
                        >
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
                        <td
                          style={{ borderColor: "var(--notion-border)" }}
                          className="border-r px-3 py-2"
                        >
                          <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                        </td>
                        <td
                          style={{ borderColor: "var(--notion-border)" }}
                          className="border-r px-3 py-2 text-[var(--notion-ink-secondary)]"
                        >
                          {copy.people[row.ownerKey]}
                        </td>
                        <td className="py-2 pl-3">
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
                  <div key={col} className="min-w-0 space-y-2">
                    <div className="flex items-center gap-2 px-0.5 pb-1">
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
                            boxShadow: "var(--notion-shadow-card)",
                          }}
                          className="notion-whisper block w-full cursor-pointer space-y-2 rounded-[4px] p-3 text-left text-[13px] hover:bg-[var(--notion-bg-hover)]"
                        >
                          <div className="font-medium leading-snug text-[var(--notion-ink-strong)]">
                            {copy.tasks[row.titleKey]}
                          </div>
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <NotionTag tone={row.tag.tone}>{copy.tags[row.tag.labelKey]}</NotionTag>
                            <span className="text-xs text-[var(--notion-ink-muted)]">
                              {copy.people[row.ownerKey]}
                            </span>
                          </div>
                        </button>
                      ))}
                  </div>
                ))}
              </div>
            ) : (
              <div className="space-y-0.5">
                {visibleRows.map((row) => (
                  <div
                    key={row.id}
                    className="notion-whisper flex flex-wrap items-center justify-between gap-2 rounded-[4px] px-2 py-1.5 hover:bg-[var(--notion-bg-hover)]"
                  >
                    <span className="inline-flex min-w-0 items-center gap-2 text-[14px] font-medium">
                      <NotionIcon
                        icon={FileText}
                        size="xs"
                        className="text-[var(--notion-ink-muted)]"
                      />
                      <span className="truncate">{copy.tasks[row.titleKey]}</span>
                    </span>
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
              className="notion-whisper inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2 py-1 text-[13px] text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
            >
              <NotionIcon icon={Plus} size="xs" />
              <span>{copy.newRow}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Interactive ⌘K Quick Find Modal */}
      {quickFindOpen ? (
        <div
          onClick={() => setQuickFindOpen(false)}
          className="absolute inset-0 z-30 flex items-start justify-center bg-black/25 p-4 pt-16 sm:pt-20"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--notion-bg-popover)",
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
                className="notion-whisper cursor-pointer rounded-[4px] p-1 text-[var(--notion-ink-muted)] hover:bg-[var(--notion-bg-hover)]"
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
                      className="notion-whisper flex w-full cursor-pointer items-center gap-2 rounded-[4px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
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
                      className="notion-whisper flex w-full cursor-pointer items-center justify-between gap-2 rounded-[4px] px-2.5 py-1.5 text-left hover:bg-[var(--notion-bg-hover)]"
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
