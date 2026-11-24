import {
  Bell,
  Copy,
  Database,
  LayoutGrid,
  List,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Search,
  Settings,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  VeloDeckMark,
  VuetifyButton,
  VuetifyCard,
  VuetifyChip,
  VuetifySnackbar,
  type VuetifyChipTone,
} from "../primitives";

interface StudioModule {
  id: string;
  name: { zh: string; en: string };
  category: "layout" | "data" | "feedback";
  version: string;
  elevation: string;
  status: "stable" | "beta" | "pinned";
}

const STUDIO_MODULES: StudioModule[] = [
  {
    id: "VD-101",
    name: { zh: "NavigationDrawer 折叠导轨", en: "NavigationDrawer Rail" },
    category: "layout",
    version: "v3.7.4",
    elevation: "EL-2",
    status: "pinned",
  },
  {
    id: "VD-102",
    name: { zh: "AppBar 蓝图顶栏壳层", en: "Cobalt AppBar Shell" },
    category: "layout",
    version: "v3.7.4",
    elevation: "EL-4",
    status: "stable",
  },
  {
    id: "VD-103",
    name: { zh: "DataIterator 网格/表双视图", en: "DataIterator Grid/Table" },
    category: "data",
    version: "v3.7.2",
    elevation: "EL-1",
    status: "stable",
  },
  {
    id: "VD-104",
    name: { zh: "Snackbar 反相撤回通知条", en: "Inverted Snackbar Queue" },
    category: "feedback",
    version: "v3.7.5",
    elevation: "EL-8",
    status: "pinned",
  },
  {
    id: "VD-105",
    name: { zh: "VirtualTable 虚拟列表容器", en: "Virtual Data Table" },
    category: "data",
    version: "v3.8.0-rc",
    elevation: "EL-1",
    status: "beta",
  },
  {
    id: "VD-106",
    name: { zh: "Dialog & Overlay 浮层栈", en: "Overlay Dialog Stack" },
    category: "feedback",
    version: "v3.7.4",
    elevation: "EL-8",
    status: "stable",
  },
];

export default function VuetifyWorkspaceExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [rail, setRail] = React.useState(false);
  const [navSection, setNavSection] = React.useState<"all" | StudioModule["category"]>("all");
  const [viewMode, setViewMode] = React.useState<"grid" | "table">("grid");
  const [query, setQuery] = React.useState("");
  const [pinnedIds, setPinnedIds] = React.useState<string[]>(["VD-101", "VD-104"]);
  const [snackbar, setSnackbar] = React.useState<{ text: string; undoId?: string } | null>(null);

  const visibleItems = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return STUDIO_MODULES.filter((item) => {
      if (navSection !== "all" && item.category !== navSection) return false;
      if (!q) return true;
      return (
        item.id.toLowerCase().includes(q) ||
        item.name.zh.toLowerCase().includes(q) ||
        item.name.en.toLowerCase().includes(q)
      );
    });
  }, [navSection, query]);

  const togglePin = (item: StudioModule) => {
    const already = pinnedIds.includes(item.id);
    setPinnedIds((prev) => (already ? prev.filter((x) => x !== item.id) : [...prev, item.id]));
    setSnackbar({
      text: already
        ? isZh
          ? `已取消固定模块 ${item.id}`
          : `Unpinned module ${item.id}`
        : isZh
          ? `已固定模块 ${item.id} 至 Blueprint 工作台`
          : `Pinned ${item.id} to Blueprint studio`,
      undoId: item.id,
    });
  };

  const navItems: Array<{
    id: "all" | StudioModule["category"];
    label: string;
    icon: React.ReactNode;
  }> = [
    { id: "all", label: isZh ? "全部模块" : "All Modules", icon: <Sparkles size={15} /> },
    { id: "layout", label: isZh ? "应用壳层" : "App Shell", icon: <Menu size={15} /> },
    { id: "data", label: isZh ? "数据迭代器" : "DataIterator", icon: <Database size={15} /> },
    { id: "feedback", label: isZh ? "通知反馈" : "Snackbar & UI", icon: <Bell size={15} /> },
  ];

  const statusTone = (status: StudioModule["status"]): VuetifyChipTone => {
    if (status === "pinned") return "primary";
    if (status === "beta") return "warning";
    return "success";
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vtf-bg)",
        color: "var(--vtf-ink)",
        fontFamily: "var(--vtf-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden p-3 sm:p-5"
    >
      <div
        style={{
          borderColor: "var(--vtf-border)",
          borderRadius: "var(--vtf-radius-lg)",
          backgroundColor: "var(--vtf-bg-card)",
          boxShadow: "var(--vtf-elevation-2)",
        }}
        className="mx-auto max-w-6xl overflow-hidden border"
      >
        {/* Top AppBar */}
        <header
          style={{
            backgroundColor: "var(--vtf-primary)",
            color: "var(--vtf-ink-on-primary)",
            boxShadow: "var(--vtf-elevation-4)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <button
              type="button"
              aria-label={rail ? "Expand NavigationDrawer" : "Collapse NavigationDrawer to rail"}
              onClick={() => setRail((r) => !r)}
              style={{ color: "var(--vtf-ink-on-primary)" }}
              className="vtf-focus hidden h-8 w-8 cursor-pointer items-center justify-center rounded md:inline-flex"
            >
              {rail ? <PanelLeftOpen size={17} /> : <PanelLeftClose size={17} />}
            </button>
            <VeloDeckMark className="h-7 w-7" />
            <span className="truncate text-sm font-bold">
              {isZh
                ? "VeloDeck AppBar & DataIterator 工作台"
                : "VeloDeck AppBar & DataIterator Shell"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="vtf-tabular font-mono text-xs font-semibold">
              {visibleItems.length} {isZh ? "项" : "items"}
            </span>
            <VuetifyButton
              variant="secondary"
              size="xs"
              onClick={() => setViewMode((v) => (v === "grid" ? "table" : "grid"))}
            >
              {viewMode === "grid" ? <List size={13} /> : <LayoutGrid size={13} />}
              <span>
                {viewMode === "grid" ? (isZh ? "表格视图" : "Table") : isZh ? "卡片视图" : "Grid"}
              </span>
            </VuetifyButton>
          </div>
        </header>

        {/* NavigationDrawer + Main DataIterator Body */}
        <div className="flex flex-col md:flex-row">
          {/* Collapsible NavigationDrawer */}
          <aside
            style={{
              backgroundColor: "var(--vtf-bg-subtle)",
              borderColor: "var(--vtf-border)",
            }}
            className={`vtf-ctrl shrink-0 border-b p-2.5 md:border-r md:border-b-0 ${
              rail ? "md:w-[64px]" : "md:w-[210px]"
            }`}
          >
            <nav
              aria-label={isZh ? "侧边导航抽屉" : "Navigation drawer"}
              className="flex flex-wrap gap-1 md:flex-col"
            >
              {navItems.map((nav) => {
                const active = navSection === nav.id;
                return (
                  <button
                    key={nav.id}
                    type="button"
                    onClick={() => setNavSection(nav.id)}
                    title={nav.label}
                    style={{
                      backgroundColor: active ? "var(--vtf-primary-soft)" : "transparent",
                      color: active ? "var(--vtf-primary-ink)" : "var(--vtf-ink-secondary)",
                      borderLeftColor: active ? "var(--vtf-primary)" : "transparent",
                      borderRadius: "var(--vtf-radius-sm)",
                    }}
                    className={`vtf-ctrl vtf-focus flex cursor-pointer items-center gap-2.5 border-l-3 px-2.5 py-2 text-xs font-semibold whitespace-nowrap hover:bg-[var(--vtf-bg-hover)] ${
                      rail ? "md:justify-center md:px-0" : ""
                    }`}
                  >
                    <span className="shrink-0">{nav.icon}</span>
                    <span className={rail ? "md:hidden" : "truncate"}>{nav.label}</span>
                  </button>
                );
              })}
            </nav>
            {!rail && (
              <div
                style={{
                  borderColor: "var(--vtf-border)",
                  color: "var(--vtf-ink-muted)",
                }}
                className="mt-4 hidden items-center gap-2 border-t pt-3 text-[11px] md:flex"
              >
                <Settings size={13} />
                <span>Blueprint v3.7</span>
              </div>
            )}
          </aside>

          {/* Main DataIterator Surface */}
          <div className="min-w-0 flex-1 space-y-4 p-4">
            {/* Search & View Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <div className="relative min-w-0 flex-1 sm:max-w-xs">
                <Search
                  size={14}
                  style={{ color: "var(--vtf-ink-muted)" }}
                  className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                />
                <input
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={
                    isZh ? "筛选 DataIterator 模块..." : "Search DataIterator modules..."
                  }
                  aria-label={isZh ? "筛选模块" : "Filter modules"}
                  style={{
                    backgroundColor: "var(--vtf-bg-card)",
                    borderColor: "var(--vtf-input)",
                    color: "var(--vtf-ink)",
                    borderRadius: "var(--vtf-radius-sm)",
                  }}
                  className="vtf-ctrl vtf-focus w-full border py-1.5 pr-3 pl-8 text-xs"
                />
              </div>
              <div className="flex items-center gap-1.5">
                <VuetifyChip tone="primary">
                  {isZh ? `已固定 ${pinnedIds.length}` : `Pinned ${pinnedIds.length}`}
                </VuetifyChip>
                <VuetifyChip tone="secondary">{viewMode.toUpperCase()}</VuetifyChip>
              </div>
            </div>

            {/* DataIterator View: Grid or Table */}
            {viewMode === "grid" ? (
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-3">
                {visibleItems.map((item) => {
                  const isPinned = pinnedIds.includes(item.id);
                  return (
                    <VuetifyCard key={item.id} elevation={isPinned ? 2 : 1} className="p-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            fontFamily: "var(--vtf-font-mono)",
                            color: "var(--vtf-primary-ink)",
                          }}
                          className="text-xs font-bold"
                        >
                          {item.id}
                        </span>
                        <VuetifyChip tone={statusTone(item.status)}>{item.elevation}</VuetifyChip>
                      </div>
                      <h2 style={{ color: "var(--vtf-ink)" }} className="mt-2 text-sm font-bold">
                        {isZh ? item.name.zh : item.name.en}
                      </h2>
                      <div
                        style={{
                          color: "var(--vtf-ink-muted)",
                          fontFamily: "var(--vtf-font-mono)",
                        }}
                        className="mt-1 text-[11px]"
                      >
                        {item.version} · {item.category}
                      </div>
                      <div className="mt-3 flex items-center justify-between gap-2">
                        <VuetifyButton
                          variant={isPinned ? "tonal" : "elevated"}
                          size="xs"
                          onClick={() => togglePin(item)}
                        >
                          {isPinned ? (isZh ? "已固定" : "Pinned") : isZh ? "固定模块" : "Pin"}
                        </VuetifyButton>
                        <VuetifyButton
                          variant="text"
                          size="xs"
                          onClick={() =>
                            setSnackbar({
                              text: isZh
                                ? `已复制 ${item.id} 蓝图配置片段`
                                : `Copied ${item.id} Blueprint snippet`,
                            })
                          }
                        >
                          <Copy size={12} />
                          <span>{isZh ? "复制" : "Clone"}</span>
                        </VuetifyButton>
                      </div>
                    </VuetifyCard>
                  );
                })}
              </div>
            ) : (
              <div
                style={{
                  borderColor: "var(--vtf-border)",
                  borderRadius: "var(--vtf-radius-md)",
                }}
                className="overflow-x-auto border"
              >
                <table className="w-full min-w-[540px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--vtf-bg-muted)",
                        borderColor: "var(--vtf-border)",
                        color: "var(--vtf-ink-muted)",
                        fontFamily: "var(--vtf-font-mono)",
                      }}
                      className="border-b text-[11px] uppercase"
                    >
                      <th className="px-3 py-2 font-semibold">ID</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "组件模块" : "MODULE"}</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "海拔" : "ELEVATION"}</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "版本" : "VERSION"}</th>
                      <th className="px-3 py-2 font-semibold">{isZh ? "操作" : "ACTION"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {visibleItems.map((item) => {
                      const isPinned = pinnedIds.includes(item.id);
                      return (
                        <tr
                          key={item.id}
                          style={{ borderColor: "var(--vtf-border)" }}
                          className="vtf-ctrl border-b last:border-b-0 hover:bg-[var(--vtf-bg-hover)]"
                        >
                          <td
                            style={{
                              fontFamily: "var(--vtf-font-mono)",
                              color: "var(--vtf-primary-ink)",
                            }}
                            className="px-3 py-2.5 font-bold whitespace-nowrap"
                          >
                            {item.id}
                          </td>
                          <td
                            style={{ color: "var(--vtf-ink)" }}
                            className="px-3 py-2.5 font-semibold"
                          >
                            {isZh ? item.name.zh : item.name.en}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <VuetifyChip tone={statusTone(item.status)}>
                              {item.elevation}
                            </VuetifyChip>
                          </td>
                          <td
                            style={{
                              fontFamily: "var(--vtf-font-mono)",
                              color: "var(--vtf-ink-muted)",
                            }}
                            className="vtf-tabular px-3 py-2.5 whitespace-nowrap"
                          >
                            {item.version}
                          </td>
                          <td className="px-3 py-2.5 whitespace-nowrap">
                            <VuetifyButton
                              variant={isPinned ? "tonal" : "outlined"}
                              size="xs"
                              onClick={() => togglePin(item)}
                            >
                              {isPinned ? (isZh ? "已固定" : "Pinned") : isZh ? "固定" : "Pin"}
                            </VuetifyButton>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}

            {/* Bottom Snackbar Bar */}
            <div className="flex justify-end pt-1">
              <VuetifySnackbar
                open={Boolean(snackbar)}
                message={snackbar?.text ?? ""}
                actionLabel={snackbar?.undoId ? (isZh ? "撤销" : "UNDO") : undefined}
                onAction={() => {
                  const target = snackbar?.undoId;
                  if (target) {
                    setPinnedIds((prev) =>
                      prev.includes(target) ? prev.filter((x) => x !== target) : [...prev, target]
                    );
                  }
                  setSnackbar(null);
                }}
                onClose={() => setSnackbar(null)}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
