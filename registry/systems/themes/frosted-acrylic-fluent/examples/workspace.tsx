import {
  ArrowUpDown,
  Check,
  ChevronRight,
  Cloud,
  FileSpreadsheet,
  FileText,
  Folder,
  FolderPlus,
  HardDrive,
  History,
  Home,
  Image,
  LayoutGrid,
  List,
  Monitor,
  Music,
  Pin,
  Plus,
  RotateCcw,
  Share2,
  Star,
  Tag,
} from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrNavItem,
  type AcrLocale,
} from "../primitives";

type NavSectionId = "quick" | "desktop" | "documents" | "pictures" | "cloud";
type ExplorerTabId = "home" | "studio" | "shared";
type SortField = "name" | "modified" | "size";

interface ExplorerEntry {
  id: string;
  name: string;
  folder: NavSectionId;
  tab: ExplorerTabId;
  kind: "folder" | "doc" | "sheet" | "image" | "audio" | "slides";
  modified: string;
  sizeLabel: string;
  sizeBytes: number;
  owner: string;
  pinned: boolean;
  tags: string[];
  versions: Array<{ version: string; date: string; note: { zh: string; en: string } }>;
}

const INITIAL_FILES: ExplorerEntry[] = [
  {
    id: "f1",
    name: "Q4 Product Keynote.pptx",
    folder: "documents",
    tab: "studio",
    kind: "slides",
    modified: "Today, 10:18",
    sizeLabel: "28.4 MB",
    sizeBytes: 28400,
    owner: "Lin Qiao",
    pinned: true,
    tags: ["Q4 Launch", "Priority"],
    versions: [
      {
        version: "v3.2",
        date: "Today 10:18",
        note: { zh: "更新桌面视觉截图与过渡页", en: "Updated desktop slides and transitions" },
      },
      {
        version: "v3.1",
        date: "Yesterday 17:45",
        note: { zh: "补充客户案例数据页", en: "Added customer highlights deck" },
      },
      {
        version: "v3.0",
        date: "Nov 20",
        note: { zh: "初始定稿结构", en: "Initial narrative structure" },
      },
    ],
  },
  {
    id: "f2",
    name: "Kyoto Autumn Gallery",
    folder: "pictures",
    tab: "home",
    kind: "folder",
    modified: "Yesterday, 20:10",
    sizeLabel: "42 items",
    sizeBytes: 184000,
    owner: "Lin Qiao",
    pinned: true,
    tags: ["Photography", "Archive"],
    versions: [
      {
        version: "v2.0",
        date: "Yesterday 20:10",
        note: { zh: "同步岚山 RAW 原片 18 张", en: "Synced 18 Arashiyama RAW frames" },
      },
      {
        version: "v1.0",
        date: "Nov 18",
        note: { zh: "创建共享相册目录", en: "Created shared gallery folder" },
      },
    ],
  },
  {
    id: "f3",
    name: "Architecture Proposal v3.docx",
    folder: "documents",
    tab: "studio",
    kind: "doc",
    modified: "Nov 23, 15:40",
    sizeLabel: "4.6 MB",
    sizeBytes: 4600,
    owner: "Elena Sato",
    pinned: true,
    tags: ["Client Ready"],
    versions: [
      {
        version: "v3.0",
        date: "Nov 23 15:40",
        note: { zh: "采纳架构团队评审意见", en: "Incorporated architecture review notes" },
      },
      {
        version: "v2.4",
        date: "Nov 21 11:05",
        note: { zh: "更新成本估算表格", en: "Updated budget breakdown table" },
      },
    ],
  },
  {
    id: "f4",
    name: "Annual Budget 2026.xlsx",
    folder: "cloud",
    tab: "shared",
    kind: "sheet",
    modified: "Nov 22, 18:22",
    sizeLabel: "1.9 MB",
    sizeBytes: 1900,
    owner: "Marcus Chen",
    pinned: false,
    tags: ["Finance", "Priority"],
    versions: [
      {
        version: "v4.1",
        date: "Nov 22 18:22",
        note: { zh: "锁定 Q1 硬件采购预算", en: "Locked Q1 hardware budget line" },
      },
      {
        version: "v4.0",
        date: "Nov 19 09:30",
        note: { zh: "合并部门汇总表", en: "Merged department sheets" },
      },
    ],
  },
  {
    id: "f5",
    name: "Studio Acoustic Mix.flac",
    folder: "desktop",
    tab: "home",
    kind: "audio",
    modified: "Nov 21, 22:14",
    sizeLabel: "64.2 MB",
    sizeBytes: 64200,
    owner: "Lin Qiao",
    pinned: false,
    tags: ["Audio"],
    versions: [
      {
        version: "v1.3",
        date: "Nov 21 22:14",
        note: { zh: "母带降噪导出", en: "Mastered low-noise export" },
      },
    ],
  },
  {
    id: "f6",
    name: "Brand Assets Library",
    folder: "cloud",
    tab: "studio",
    kind: "folder",
    modified: "Nov 20, 14:05",
    sizeLabel: "128 items",
    sizeBytes: 312000,
    owner: "Design Studio",
    pinned: true,
    tags: ["Q4 Launch", "Client Ready"],
    versions: [
      {
        version: "v5.2",
        date: "Nov 20 14:05",
        note: { zh: "新增 2026 矢量图标集", en: "Added 2026 vector icon kit" },
      },
    ],
  },
  {
    id: "f7",
    name: "Harbor Sunset Panorama.png",
    folder: "pictures",
    tab: "shared",
    kind: "image",
    modified: "Nov 19, 19:50",
    sizeLabel: "14.8 MB",
    sizeBytes: 14800,
    owner: "Elena Sato",
    pinned: false,
    tags: ["Photography"],
    versions: [
      {
        version: "v1.1",
        date: "Nov 19 19:50",
        note: { zh: "色温微调导出版本", en: "Color-graded wide export" },
      },
    ],
  },
  {
    id: "f8",
    name: "Tokyo Field Notes.md",
    folder: "desktop",
    tab: "home",
    kind: "doc",
    modified: "Nov 18, 09:15",
    sizeLabel: "48 KB",
    sizeBytes: 48,
    owner: "Lin Qiao",
    pinned: false,
    tags: ["Archive"],
    versions: [
      {
        version: "v1.0",
        date: "Nov 18 09:15",
        note: { zh: "行程与街拍记录", en: "Itinerary and field notes" },
      },
    ],
  },
];

const AVAILABLE_TAGS = ["Priority", "Q4 Launch", "Client Ready", "Archive"];

function entryIcon(kind: ExplorerEntry["kind"]) {
  switch (kind) {
    case "folder":
      return Folder;
    case "sheet":
      return FileSpreadsheet;
    case "image":
      return Image;
    case "audio":
      return Music;
    default:
      return FileText;
  }
}

export default function FrostedAcrylicFluentWorkspace({ locale = "zh" }: { locale?: AcrLocale }) {
  const isZh = locale === "zh";

  const [files, setFiles] = React.useState<ExplorerEntry[]>(INITIAL_FILES);
  const [activeTab, setActiveTab] = React.useState<ExplorerTabId>("home");
  const [activeNav, setActiveNav] = React.useState<NavSectionId>("quick");
  const [query, setQuery] = React.useState("");
  const [sortBy, setSortBy] = React.useState<SortField>("name");
  const [viewMode, setViewMode] = React.useState<"list" | "grid">("list");
  const [selectedId, setSelectedId] = React.useState("f1");
  const [checkedIds, setCheckedIds] = React.useState<string[]>(["f1"]);
  const [statusNotice, setStatusNotice] = React.useState<string | null>(null);
  const [compactRows, setCompactRows] = React.useState(false);

  const navItems: Array<{
    id: NavSectionId;
    label: { zh: string; en: string };
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }> = [
    { id: "quick", label: { zh: "快速访问", en: "Quick Access" }, icon: Star },
    { id: "desktop", label: { zh: "桌面", en: "Desktop" }, icon: Monitor },
    { id: "documents", label: { zh: "文档", en: "Documents" }, icon: FileText },
    { id: "pictures", label: { zh: "图片", en: "Pictures" }, icon: Image },
    { id: "cloud", label: { zh: "云端保险箱", en: "Cloud Vault" }, icon: Cloud },
  ];

  const explorerTabs: Array<{ id: ExplorerTabId; label: { zh: string; en: string } }> = [
    { id: "home", label: { zh: "主页", en: "Home" } },
    { id: "studio", label: { zh: "设计工作室", en: "Design Studio" } },
    { id: "shared", label: { zh: "共享云盘", en: "Shared Drive" } },
  ];

  const filteredFiles = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = files.filter((item) => {
      const matchesNav = activeNav === "quick" ? true : item.folder === activeNav;
      const matchesTab = activeTab === "home" ? true : item.tab === activeTab;
      const matchesQuery =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.owner.toLowerCase().includes(q) ||
        item.tags.some((t) => t.toLowerCase().includes(q));
      return matchesNav && matchesTab && matchesQuery;
    });

    return [...list].sort((a, b) => {
      if (sortBy === "size") return b.sizeBytes - a.sizeBytes;
      if (sortBy === "modified") return a.modified.localeCompare(b.modified);
      return a.name.localeCompare(b.name);
    });
  }, [files, activeNav, activeTab, query, sortBy]);

  const selectedEntry =
    filteredFiles.find((item) => item.id === selectedId) ?? filteredFiles[0] ?? files[0];

  const activeNavMeta = navItems.find((item) => item.id === activeNav) ?? navItems[0];
  const activeTabMeta = explorerTabs.find((t) => t.id === activeTab) ?? explorerTabs[0];

  const handleToggleCheck = (id: string) => {
    setCheckedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleCreateFolder = () => {
    const nextNum = files.filter((f) => f.kind === "folder").length + 1;
    const created: ExplorerEntry = {
      id: `f-new-${Date.now()}`,
      name: isZh ? `新建项目文件夹 ${nextNum}` : `New Studio Folder ${nextNum}`,
      folder: activeNav === "quick" ? "documents" : activeNav,
      tab: activeTab,
      kind: "folder",
      modified: isZh ? "刚刚" : "Just now",
      sizeLabel: isZh ? "0 项" : "0 items",
      sizeBytes: 0,
      owner: "Lin Qiao",
      pinned: false,
      tags: ["Priority"],
      versions: [
        {
          version: "v1.0",
          date: isZh ? "刚刚" : "Just now",
          note: { zh: "在当前目录创建新文件夹", en: "Created folder in current view" },
        },
      ],
    };
    setFiles((prev) => [created, ...prev]);
    setSelectedId(created.id);
    setStatusNotice(isZh ? `已创建「${created.name}」` : `Created "${created.name}"`);
  };

  const handleTogglePin = (targetIds: string[]) => {
    if (targetIds.length === 0) return;
    setFiles((prev) =>
      prev.map((item) => (targetIds.includes(item.id) ? { ...item, pinned: !item.pinned } : item))
    );
    setStatusNotice(
      isZh
        ? `已更新 ${targetIds.length} 项固定状态`
        : `Updated pin state for ${targetIds.length} item(s)`
    );
  };

  const handleToggleTag = (tag: string) => {
    if (!selectedEntry) return;
    setFiles((prev) =>
      prev.map((item) => {
        if (item.id !== selectedEntry.id) return item;
        const exists = item.tags.includes(tag);
        return {
          ...item,
          tags: exists ? item.tags.filter((t) => t !== tag) : [...item.tags, tag],
        };
      })
    );
  };

  const cycleSort = () => {
    const next: SortField =
      sortBy === "name" ? "modified" : sortBy === "modified" ? "size" : "name";
    setSortBy(next);
  };

  const resetFilters = () => {
    setActiveNav("quick");
    setActiveTab("home");
    setQuery("");
  };

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1180px]">
        <AcrAcrylicPane surface="mica" padded={false}>
          {/* Mica Alt Tabbed Window Titlebar */}
          <div className="acr-mica-alt flex flex-wrap items-center justify-between gap-2 border-b border-[var(--acr-border)] px-3 pt-2.5 sm:px-4">
            <div className="flex min-w-0 flex-wrap items-center gap-1">
              {explorerTabs.map((tab) => {
                const isCurrent = tab.id === activeTab;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(tab.id);
                      if (tab.id === "home") setActiveNav("quick");
                    }}
                    className={`acr-transition inline-flex cursor-pointer items-center gap-2 rounded-t-[8px] border border-b-0 px-3.5 py-2 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                      isCurrent
                        ? "border-[var(--acr-border)] bg-[var(--acr-mica)] text-[var(--acr-ink)]"
                        : "border-transparent bg-transparent text-[var(--acr-ink-sub)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)]"
                    }`}
                  >
                    <AcrIcon
                      icon={tab.id === "home" ? Home : tab.id === "studio" ? Folder : Cloud}
                      size="xs"
                      className={isCurrent ? "text-[var(--acr-accent-text)]" : ""}
                    />
                    <span>{isZh ? tab.label.zh : tab.label.en}</span>
                  </button>
                );
              })}
              <button
                type="button"
                aria-label={isZh ? "新建文件夹" : "New folder"}
                onClick={handleCreateFolder}
                className="acr-transition ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px] text-[var(--acr-ink-sub)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
              >
                <AcrIcon icon={Plus} size="xs" />
              </button>
            </div>

            {/* Subtle WinUI Window Caption Strip */}
            <div className="flex items-center gap-2 pb-2">
              <button
                type="button"
                onClick={() => setCompactRows((prev) => !prev)}
                className="acr-transition cursor-pointer rounded-[6px] px-2 py-1 text-[11px] font-medium text-[var(--acr-ink-muted)] hover:bg-[var(--acr-nav-hover)] hover:text-[var(--acr-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)]"
              >
                {compactRows ? (isZh ? "舒适间距" : "Comfortable") : isZh ? "紧凑视图" : "Compact"}
              </button>
              <div
                aria-hidden="true"
                className="acr-mono hidden items-center gap-3 px-1.5 text-xs text-[var(--acr-ink-muted)] sm:flex"
              >
                <span>—</span>
                <span>□</span>
                <span>×</span>
              </div>
            </div>
          </div>

          {/* Breadcrumb Address Bar & Instant Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--acr-border-faint)] px-4 py-3 sm:px-5">
            <div className="acr-well flex min-w-0 flex-1 flex-wrap items-center gap-1.5 px-3 py-1.5 text-xs">
              <button
                type="button"
                onClick={resetFilters}
                className="acr-transition inline-flex cursor-pointer items-center gap-1 font-semibold text-[var(--acr-ink-sub)] hover:text-[var(--acr-accent-text)]"
              >
                <AcrIcon icon={HardDrive} size="xs" />
                <span>{isZh ? "流光云盘" : "FluentDrive"}</span>
              </button>
              <AcrIcon icon={ChevronRight} size="xs" className="text-[var(--acr-ink-muted)]" />
              <span className="font-semibold text-[var(--acr-ink)]">
                {isZh ? activeTabMeta.label.zh : activeTabMeta.label.en}
              </span>
              <AcrIcon icon={ChevronRight} size="xs" className="text-[var(--acr-ink-muted)]" />
              <span className="font-semibold text-[var(--acr-accent-text)]">
                {isZh ? activeNavMeta.label.zh : activeNavMeta.label.en}
              </span>
            </div>

            <div className="w-full sm:w-64">
              <AcrInput
                aria-label={isZh ? "搜索文件或标签" : "Search files or tags"}
                placeholder={isZh ? "搜索文件名、作者或标签…" : "Search files, owner, or tag…"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
          </div>

          {/* Acrylic Command Toolbar */}
          <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--acr-border-faint)] bg-[var(--acr-pane)] px-4 py-2.5 sm:px-5">
            <div className="flex flex-wrap items-center gap-2">
              <AcrButton size="sm" variant="accent" onClick={handleCreateFolder}>
                <AcrIcon icon={FolderPlus} size="xs" />
                {isZh ? "新建文件夹" : "New Folder"}
              </AcrButton>
              <AcrButton
                size="sm"
                variant="acrylic"
                onClick={() =>
                  setStatusNotice(
                    isZh
                      ? `已生成「${selectedEntry?.name ?? ""}」安全共享链接`
                      : `Share link ready for "${selectedEntry?.name ?? ""}"`
                  )
                }
              >
                <AcrIcon icon={Share2} size="xs" />
                {isZh ? "共享" : "Share"}
              </AcrButton>
              <AcrButton
                size="sm"
                variant="acrylic"
                onClick={() =>
                  handleTogglePin(
                    checkedIds.length > 0 ? checkedIds : selectedEntry ? [selectedEntry.id] : []
                  )
                }
              >
                <AcrIcon icon={Pin} size="xs" />
                {isZh ? "固定到快速访问" : "Pin"}
              </AcrButton>
              <AcrButton size="sm" variant="ghost" onClick={cycleSort}>
                <AcrIcon icon={ArrowUpDown} size="xs" />
                {isZh ? "排序：" : "Sort: "}
                {sortBy === "name"
                  ? isZh
                    ? "名称"
                    : "Name"
                  : sortBy === "modified"
                    ? isZh
                      ? "修改时间"
                      : "Modified"
                    : isZh
                      ? "大小"
                      : "Size"}
              </AcrButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {statusNotice ? <AcrBadge tone="teal">{statusNotice}</AcrBadge> : null}
              {checkedIds.length > 0 ? (
                <AcrBadge tone="accent">
                  {isZh ? `已选 ${checkedIds.length} 项` : `${checkedIds.length} selected`}
                </AcrBadge>
              ) : null}
              <div className="acr-well inline-flex items-center p-0.5">
                <button
                  type="button"
                  aria-label={isZh ? "列表视图" : "List view"}
                  onClick={() => setViewMode("list")}
                  className={`acr-transition cursor-pointer rounded-[5px] p-1.5 ${
                    viewMode === "list"
                      ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)]"
                      : "text-[var(--acr-ink-muted)] hover:text-[var(--acr-ink)]"
                  }`}
                >
                  <AcrIcon icon={List} size="xs" />
                </button>
                <button
                  type="button"
                  aria-label={isZh ? "网格视图" : "Grid view"}
                  onClick={() => setViewMode("grid")}
                  className={`acr-transition cursor-pointer rounded-[5px] p-1.5 ${
                    viewMode === "grid"
                      ? "bg-[var(--acr-pane-elevated)] text-[var(--acr-accent-text)]"
                      : "text-[var(--acr-ink-muted)] hover:text-[var(--acr-ink)]"
                  }`}
                >
                  <AcrIcon icon={LayoutGrid} size="xs" />
                </button>
              </div>
            </div>
          </div>

          {/* 3-Pane Body: Left Mica Navigation Rail + Center Files + Right Acrylic Details Inspector */}
          <div className="grid lg:grid-cols-12">
            {/* Left Navigation Pane with 3px Vertical Fluent Cobalt Pill */}
            <aside className="flex flex-col justify-between gap-4 border-b border-[var(--acr-border-faint)] p-3.5 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="space-y-1">
                <div className="px-2.5 pb-1 text-[11px] font-semibold text-[var(--acr-ink-muted)]">
                  {isZh ? "位置导航" : "Locations"}
                </div>
                {navItems.map((nav) => {
                  const count =
                    nav.id === "quick"
                      ? files.filter((f) => f.pinned).length
                      : files.filter((f) => f.folder === nav.id).length;
                  return (
                    <AcrNavItem
                      key={nav.id}
                      icon={nav.icon}
                      label={isZh ? nav.label.zh : nav.label.en}
                      badge={count}
                      active={activeNav === nav.id}
                      onClick={() => setActiveNav(nav.id)}
                    />
                  );
                })}
              </div>

              {/* Cloud Vault Capacity Card */}
              <div className="acr-well space-y-2 p-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--acr-ink)]">
                    <AcrIcon icon={Cloud} size="xs" className="text-[var(--acr-accent-text)]" />
                    {isZh ? "云端保险箱" : "Cloud Vault"}
                  </span>
                  <span className="acr-mono text-[10.5px] font-semibold text-[var(--acr-teal-text)]">
                    14%
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[var(--acr-bg-deep)]">
                  <div className="h-full w-[14%] rounded-full bg-[var(--acr-accent-fill)]" />
                </div>
                <div className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                  142 GB / 1 TB · {isZh ? "实时同步中" : "Live Sync"}
                </div>
              </div>
            </aside>

            {/* Center File List or Grid */}
            <main className="min-w-0 p-4 lg:col-span-6">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h1 className="acr-display text-base font-bold text-[var(--acr-ink)]">
                  {isZh ? activeNavMeta.label.zh : activeNavMeta.label.en}
                </h1>
                <div className="flex items-center gap-2">
                  <span className="acr-mono text-xs text-[var(--acr-ink-muted)]">
                    {isZh ? `${filteredFiles.length} 个项目` : `${filteredFiles.length} items`}
                  </span>
                  {checkedIds.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => setCheckedIds([])}
                      className="cursor-pointer text-xs font-semibold text-[var(--acr-accent-text)] hover:underline"
                    >
                      {isZh ? "取消多选" : "Clear"}
                    </button>
                  ) : null}
                </div>
              </div>

              {filteredFiles.length === 0 ? (
                <div className="acr-well flex flex-col items-center justify-center gap-3 px-6 py-12 text-center">
                  <AcrIcon icon={Folder} size="lg" className="text-[var(--acr-ink-muted)]" />
                  <div className="acr-display text-base font-semibold text-[var(--acr-ink)]">
                    {isZh ? "当前目录下未找到匹配文件" : "No files match your filter"}
                  </div>
                  <p className="max-w-xs text-xs text-[var(--acr-ink-sub)]">
                    {isZh
                      ? "清除搜索关键字或返回「快速访问」查看全部项目文件。"
                      : "Clear the search query or switch back to Quick Access to browse all items."}
                  </p>
                  <AcrButton size="sm" variant="accent" onClick={resetFilters}>
                    <AcrIcon icon={RotateCcw} size="xs" />
                    {isZh ? "重置筛选条件" : "Reset Filters"}
                  </AcrButton>
                </div>
              ) : viewMode === "list" ? (
                <div className="acr-layer overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[460px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--acr-border)] bg-[var(--acr-bg-surface)] text-[10.5px] font-semibold text-[var(--acr-ink-muted)] uppercase">
                          <th className="w-9 px-3 py-2.5" aria-label="Select" />
                          <th className="px-2.5 py-2.5">{isZh ? "名称" : "Name"}</th>
                          <th className="px-2.5 py-2.5">{isZh ? "修改时间" : "Modified"}</th>
                          <th className="px-2.5 py-2.5 text-right">{isZh ? "大小" : "Size"}</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[var(--acr-border-faint)]">
                        {filteredFiles.map((file) => {
                          const isSelected = file.id === selectedEntry?.id;
                          const isChecked = checkedIds.includes(file.id);
                          const IconComp = entryIcon(file.kind);
                          return (
                            <tr
                              key={file.id}
                              onClick={() => setSelectedId(file.id)}
                              className={`acr-transition cursor-pointer ${
                                isSelected
                                  ? "bg-[var(--acr-bg-active)]"
                                  : "hover:bg-[var(--acr-bg-surface)]"
                              }`}
                            >
                              <td className={`px-3 ${compactRows ? "py-2" : "py-2.5"}`}>
                                <button
                                  type="button"
                                  role="checkbox"
                                  aria-checked={isChecked}
                                  aria-label={file.name}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    handleToggleCheck(file.id);
                                  }}
                                  className={`flex h-4 w-4 cursor-pointer items-center justify-center rounded-[4px] border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                                    isChecked
                                      ? "border-transparent bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]"
                                      : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
                                  }`}
                                >
                                  {isChecked ? <AcrIcon icon={Check} size="xs" /> : null}
                                </button>
                              </td>
                              <td className={`px-2.5 ${compactRows ? "py-2" : "py-2.5"}`}>
                                <div className="flex items-center gap-2.5">
                                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-[6px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                                    <AcrIcon icon={IconComp} size="xs" />
                                  </span>
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-1.5 font-semibold text-[var(--acr-ink)]">
                                      <span className="truncate">{file.name}</span>
                                      {file.pinned ? (
                                        <AcrIcon
                                          icon={Pin}
                                          size="xs"
                                          className="text-[var(--acr-accent-text)]"
                                        />
                                      ) : null}
                                    </div>
                                    <div className="text-[10.5px] text-[var(--acr-ink-muted)]">
                                      {file.owner}
                                    </div>
                                  </div>
                                </div>
                              </td>
                              <td
                                className={`acr-mono px-2.5 text-[11px] text-[var(--acr-ink-sub)] ${
                                  compactRows ? "py-2" : "py-2.5"
                                }`}
                              >
                                {file.modified}
                              </td>
                              <td
                                className={`acr-mono px-2.5 text-right text-[11px] font-semibold text-[var(--acr-ink-sub)] ${
                                  compactRows ? "py-2" : "py-2.5"
                                }`}
                              >
                                {file.sizeLabel}
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : (
                <div className="grid gap-3 sm:grid-cols-2">
                  {filteredFiles.map((file) => {
                    const isSelected = file.id === selectedEntry?.id;
                    const IconComp = entryIcon(file.kind);
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => setSelectedId(file.id)}
                        className={`acr-layer acr-reveal relative flex cursor-pointer items-center gap-3 p-3.5 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                          isSelected ? "ring-1 ring-[var(--acr-accent)]" : ""
                        }`}
                      >
                        <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[8px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                          <AcrIcon icon={IconComp} size="md" />
                        </span>
                        <div className="min-w-0">
                          <div className="truncate text-xs font-bold text-[var(--acr-ink)]">
                            {file.name}
                          </div>
                          <div className="acr-mono mt-0.5 text-[10.5px] text-[var(--acr-ink-muted)]">
                            {file.sizeLabel} · {file.modified}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}
            </main>

            {/* Right Acrylic Details Inspector */}
            <aside className="flex min-w-0 flex-col justify-between gap-4 border-t border-[var(--acr-border-faint)] bg-[var(--acr-pane)] p-4 lg:col-span-3 lg:border-t-0 lg:border-l">
              {selectedEntry ? (
                <>
                  <div className="space-y-4">
                    <div className="flex items-start justify-between gap-2">
                      <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] bg-[var(--acr-accent-soft)] text-[var(--acr-accent-text)]">
                        <AcrIcon icon={entryIcon(selectedEntry.kind)} size="lg" />
                      </span>
                      <AcrBadge tone={selectedEntry.pinned ? "accent" : "neutral"}>
                        {selectedEntry.pinned
                          ? isZh
                            ? "已固定"
                            : "Pinned"
                          : isZh
                            ? "云端就绪"
                            : "Synced"}
                      </AcrBadge>
                    </div>

                    <div>
                      <h2 className="acr-display text-sm font-bold break-words text-[var(--acr-ink)]">
                        {selectedEntry.name}
                      </h2>
                      <p className="mt-0.5 text-xs text-[var(--acr-ink-muted)]">
                        {selectedEntry.owner} · {selectedEntry.sizeLabel}
                      </p>
                    </div>

                    {/* Metadata Box */}
                    <div className="acr-well space-y-2 p-3 text-xs">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--acr-ink-muted)]">
                          {isZh ? "修改日期" : "Modified"}
                        </span>
                        <span className="acr-mono font-semibold text-[var(--acr-ink)]">
                          {selectedEntry.modified}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[var(--acr-ink-muted)]">
                          {isZh ? "文件归属" : "Owner"}
                        </span>
                        <span className="font-semibold text-[var(--acr-ink)]">
                          {selectedEntry.owner}
                        </span>
                      </div>
                    </div>

                    {/* Interactive Tags */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--acr-ink)]">
                        <AcrIcon icon={Tag} size="xs" className="text-[var(--acr-accent-text)]" />
                        <span>{isZh ? "文件标签" : "Tags"}</span>
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {AVAILABLE_TAGS.map((tag) => {
                          const hasTag = selectedEntry.tags.includes(tag);
                          return (
                            <button
                              key={tag}
                              type="button"
                              onClick={() => handleToggleTag(tag)}
                              className={`acr-transition cursor-pointer rounded-[6px] border px-2 py-0.5 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                                hasTag
                                  ? "border-transparent bg-[var(--acr-accent-fill)] text-[var(--acr-on-accent)]"
                                  : "border-[var(--acr-border)] bg-[var(--acr-bg-surface)] text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
                              }`}
                            >
                              {tag}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Version History */}
                    <div className="space-y-2">
                      <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--acr-ink)]">
                        <AcrIcon icon={History} size="xs" className="text-[var(--acr-teal-text)]" />
                        <span>{isZh ? "版本历史" : "Version History"}</span>
                      </div>
                      <div className="space-y-2">
                        {selectedEntry.versions.map((ver, idx) => (
                          <div key={ver.version} className="acr-well space-y-1 p-2.5 text-xs">
                            <div className="flex items-center justify-between gap-2">
                              <span className="acr-mono font-bold text-[var(--acr-accent-text)]">
                                {ver.version}
                                {idx === 0 ? (isZh ? " · 当前" : " · Current") : ""}
                              </span>
                              <span className="acr-mono text-[10px] text-[var(--acr-ink-muted)]">
                                {ver.date}
                              </span>
                            </div>
                            <p className="text-[11px] leading-relaxed text-[var(--acr-ink-sub)]">
                              {isZh ? ver.note.zh : ver.note.en}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <AcrButton
                    variant="acrylic"
                    size="sm"
                    onClick={() => handleTogglePin([selectedEntry.id])}
                    className="w-full"
                  >
                    <AcrIcon icon={Pin} size="xs" />
                    {selectedEntry.pinned
                      ? isZh
                        ? "取消固定项目"
                        : "Unpin from Quick Access"
                      : isZh
                        ? "固定到快速访问"
                        : "Pin to Quick Access"}
                  </AcrButton>
                </>
              ) : null}
            </aside>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
