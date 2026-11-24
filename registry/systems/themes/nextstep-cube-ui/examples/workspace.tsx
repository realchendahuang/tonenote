import { ArrowUpDown, ChevronRight, FileCode2, Folder, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  NxtBadge,
  NxtButton,
  NxtIcon,
  NxtInput,
  NxtModePicker,
  NxtTabs,
  NxtWindow,
  nxtModeClass,
  type NxtLocale,
  type NxtModeId,
} from "../primitives";

type BundleGroup = "all" | "appkit" | "developer" | "library";

interface BundleItem {
  id: string;
  rootDir: "/NextApps" | "/NextDeveloper" | "/NextLibrary";
  subDir: string;
  group: Exclude<BundleGroup, "all">;
  name: string;
  kind: string;
  sizeKb: number;
  arch: "m68k" | "fat-m68k-i386";
  status: "loaded" | "framework" | "archived";
  notes: { zh: string; en: string };
}

const BUNDLE_ITEMS: BundleItem[] = [
  {
    id: "workspace-app",
    rootDir: "/NextApps",
    subDir: "Core",
    group: "appkit",
    name: "Workspace.app",
    kind: "App Bundle",
    sizeKb: 684,
    arch: "fat-m68k-i386",
    status: "loaded",
    notes: {
      zh: "主工作区桌面外壳，管理 Miller 列视图、文件检视器与 64×64 停靠瓷砖。",
      en: "Primary desktop workspace manager owning Miller browsers, inspectors, and the 64×64 dock.",
    },
  },
  {
    id: "librarian",
    rootDir: "/NextApps",
    subDir: "Core",
    group: "appkit",
    name: "Librarian.app",
    kind: "App Bundle",
    sizeKb: 412,
    arch: "m68k",
    status: "loaded",
    notes: {
      zh: "全文倒排索引数字图书馆，可在秒级检索整部莎士比亚全集与 PostScript 手册。",
      en: "Full-text inverted-index Digital Librarian searching manuals and classic texts in milliseconds.",
    },
  },
  {
    id: "ib-app",
    rootDir: "/NextDeveloper",
    subDir: "Apps",
    group: "developer",
    name: "InterfaceBuilder.app",
    kind: "Dev Tool",
    sizeKb: 928,
    arch: "fat-m68k-i386",
    status: "loaded",
    notes: {
      zh: "拖拽式界面构造器，将 UI 窗口与 Objective-C 控制器序列化为 .nib 归档。",
      en: "Visual UI palette builder serializing live Objective-C object graphs into .nib archives.",
    },
  },
  {
    id: "project-builder",
    rootDir: "/NextDeveloper",
    subDir: "Apps",
    group: "developer",
    name: "ProjectBuilder.app",
    kind: "Dev Tool",
    sizeKb: 760,
    arch: "fat-m68k-i386",
    status: "framework",
    notes: {
      zh: "集成 GNU C / Objective-C 编译器、Makefile 管理器与符号调试前端。",
      en: "Integrated Objective-C project manager coordinating GCC builds and Mach debugging.",
    },
  },
  {
    id: "appkit-lib",
    rootDir: "/NextLibrary",
    subDir: "Frameworks",
    group: "library",
    name: "libNeXT_s.a",
    kind: "Shared Lib",
    sizeKb: 1420,
    arch: "fat-m68k-i386",
    status: "framework",
    notes: {
      zh: "Application Kit 核心共享库，定义 NSWindow、NSBrowser、NSButton 与 DPS 包装层。",
      en: "Application Kit shared library implementing NSWindow, NSBrowser, NSButton, and DPS wrappers.",
    },
  },
  {
    id: "dps-fonts",
    rootDir: "/NextLibrary",
    subDir: "Fonts",
    group: "library",
    name: "Helvetica.font",
    kind: "Type1 Outline",
    sizeKb: 196,
    arch: "m68k",
    status: "archived",
    notes: {
      zh: "Display PostScript Type 1 矢量字体描述与 AFM 度量表，供屏幕与激光机共用。",
      en: "Display PostScript Type 1 outline metrics shared identically by MegaPixel CRT and laser printer.",
    },
  },
];

const MILLER_ROOTS: Array<"/NextApps" | "/NextDeveloper" | "/NextLibrary"> = [
  "/NextApps",
  "/NextDeveloper",
  "/NextLibrary",
];

export default function NextStepMillerWorkspace({ locale = "zh" }: { locale?: NxtLocale }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<NxtModeId>("mono");
  const [millerRoot, setMillerRoot] = React.useState<
    "/NextApps" | "/NextDeveloper" | "/NextLibrary"
  >("/NextDeveloper");
  const [group, setGroup] = React.useState<BundleGroup>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("ib-app");

  const millerChildren = React.useMemo(
    () => BUNDLE_ITEMS.filter((item) => item.rootDir === millerRoot),
    [millerRoot]
  );

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BUNDLE_ITEMS.filter((item) => {
      if (group !== "all" && item.group !== group) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.rootDir.toLowerCase().includes(q) ||
        item.kind.toLowerCase().includes(q) ||
        item.notes.zh.toLowerCase().includes(q) ||
        item.notes.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => (sortAsc ? a.sizeKb - b.sizeKb : b.sizeKb - a.sizeKb));
  }, [group, query, sortAsc]);

  const activeItem =
    BUNDLE_ITEMS.find((item) => item.id === selectedId) ?? filtered[0] ?? BUNDLE_ITEMS[0];

  return (
    <div className={`nxt-root ${nxtModeClass(mode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--nxt-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <NxtBadge tone="mono">NSBROWSER · MILLER COLUMNS</NxtBadge>
            <h1 className="text-2xl font-bold tracking-[-0.02em] text-[var(--nxt-ink)]">
              {isZh ? "Miller 多列文件浏览器与套件目表" : "Miller Column Browser & Bundle Catalog"}
            </h1>
          </div>
          <NxtModePicker value={mode} onChange={setMode} locale={locale} />
        </div>

        {/* Authentic 3-Column Horizontal Miller Browser Window */}
        <NxtWindow
          title={`${millerRoot}/${activeItem.subDir}/${activeItem.name}`}
          statusText={
            isZh
              ? "NeXTSTEP 首创横向多列 Miller Columns · 点击左侧目录逐级展开"
              : "Original horizontal Miller Columns (NSBrowser) · Click column entries to drill down"
          }
        >
          <div className="overflow-x-auto">
            <div className="nxt-bevel-sunken grid min-w-[540px] grid-cols-3 divide-x divide-[var(--nxt-border)]">
              {/* Column 1: Root Directories */}
              <div className="min-w-0 bg-[var(--nxt-bg-card)]">
                <div className="nxt-mono border-b border-[var(--nxt-border)] bg-[var(--nxt-bg-deep)] px-3 py-1.5 text-[11px] font-bold text-[var(--nxt-ink-muted)]">
                  / (Cube Root)
                </div>
                <div className="divide-y divide-[var(--nxt-border-faint)]">
                  {MILLER_ROOTS.map((dir) => {
                    const active = dir === millerRoot;
                    return (
                      <button
                        key={dir}
                        type="button"
                        onClick={() => {
                          setMillerRoot(dir);
                          const first = BUNDLE_ITEMS.find((b) => b.rootDir === dir);
                          if (first) setSelectedId(first.id);
                        }}
                        style={{
                          backgroundColor: active ? "var(--nxt-bg-active)" : "transparent",
                          color: "var(--nxt-ink)",
                        }}
                        className="nxt-mono flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-semibold hover:bg-[var(--nxt-bg-surface)]"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <NxtIcon icon={Folder} size="xs" />
                          {dir}
                        </span>
                        <NxtIcon icon={ChevronRight} size="xs" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Column 2: Bundles in Selected Root */}
              <div className="min-w-0 bg-[var(--nxt-bg-card)]">
                <div className="nxt-mono border-b border-[var(--nxt-border)] bg-[var(--nxt-bg-deep)] px-3 py-1.5 text-[11px] font-bold text-[var(--nxt-ink-muted)]">
                  {millerRoot}
                </div>
                <div className="divide-y divide-[var(--nxt-border-faint)]">
                  {millerChildren.map((entry) => {
                    const selected = entry.id === activeItem.id;
                    return (
                      <button
                        key={entry.id}
                        type="button"
                        onClick={() => setSelectedId(entry.id)}
                        style={{
                          backgroundColor: selected ? "var(--nxt-bg-active)" : "transparent",
                          color: "var(--nxt-ink)",
                        }}
                        className="nxt-mono flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs font-semibold hover:bg-[var(--nxt-bg-surface)]"
                      >
                        <span className="flex items-center gap-1.5 truncate">
                          <NxtIcon icon={FileCode2} size="xs" />
                          {entry.name}
                        </span>
                        <NxtIcon icon={ChevronRight} size="xs" />
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Column 3: Leaf File Inspector Preview */}
              <div className="min-w-0 bg-[var(--nxt-bg-surface)] p-3">
                <div className="nxt-mono text-[11px] font-bold text-[var(--nxt-ink-muted)]">
                  {isZh ? "节点属性预览" : "LEAF INSPECTOR"}
                </div>
                <div className="mt-2 text-sm font-bold text-[var(--nxt-ink)]">
                  {activeItem.name}
                </div>
                <div className="nxt-mono mt-1 text-xs text-[var(--nxt-accent-text)]">
                  {activeItem.kind} · {activeItem.sizeKb} KB · {activeItem.arch}
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[var(--nxt-ink-sub)]">
                  {isZh ? activeItem.notes.zh : activeItem.notes.en}
                </p>
              </div>
            </div>
          </div>
        </NxtWindow>

        {/* Bottom Split: Filterable Bundle Catalog Table + File Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            <NxtWindow
              title={
                isZh
                  ? `系统套件与框架表 (${filtered.length} 项)`
                  : `System Bundles & Frameworks (${filtered.length})`
              }
              statusText="Mach-O Fat Binaries · m68k + i386"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <NxtTabs
                    value={group}
                    onChange={setGroup}
                    ariaLabel={isZh ? "套件分组" : "Bundle groups"}
                    items={[
                      { id: "all", label: isZh ? "全部" : "All", count: BUNDLE_ITEMS.length },
                      { id: "appkit", label: "NextApps", count: 2 },
                      { id: "developer", label: "Developer", count: 2 },
                      { id: "library", label: "Library", count: 2 },
                    ]}
                  />
                  <NxtButton size="sm" variant="bevel" onClick={() => setSortAsc((prev) => !prev)}>
                    <NxtIcon icon={ArrowUpDown} size="xs" />
                    {sortAsc ? (isZh ? "体积升序" : "Size ↑") : isZh ? "体积降序" : "Size ↓"}
                  </NxtButton>
                </div>

                <NxtInput
                  label={
                    isZh ? "按套件名称、路径或说明筛选" : "Search bundles, paths, or descriptions"
                  }
                  placeholder={
                    isZh
                      ? "例如 InterfaceBuilder、AppKit 或 Fonts..."
                      : "e.g. InterfaceBuilder, AppKit, or Fonts..."
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />

                {filtered.length === 0 ? (
                  <div className="nxt-bevel-sunken flex flex-col items-center gap-3 p-8 text-center">
                    <NxtIcon icon={Search} size="lg" className="text-[var(--nxt-ink-muted)]" />
                    <div className="text-sm font-bold text-[var(--nxt-ink)]">
                      {isZh ? "未检索到匹配的 NeXTSTEP 套件" : "No matching MonolithStep bundles"}
                    </div>
                    <p className="text-xs text-[var(--nxt-ink-muted)]">
                      {isZh
                        ? "请重置筛选词或切回全部目录查看所有包体。"
                        : "Clear the filter query or switch back to All to restore the full directory."}
                    </p>
                    <NxtButton
                      size="sm"
                      variant="primary"
                      showReturn
                      onClick={() => {
                        setGroup("all");
                        setQuery("");
                      }}
                    >
                      <NxtIcon icon={RotateCcw} size="xs" />
                      {isZh ? "重置筛选" : "Reset Filters"}
                    </NxtButton>
                  </div>
                ) : (
                  <div className="overflow-x-auto border border-[var(--nxt-border-strong)]">
                    <table className="nxt-mono w-full min-w-[520px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b border-[var(--nxt-border-strong)] bg-[var(--nxt-bg-deep)] text-[var(--nxt-ink)]">
                          <th className="px-3 py-2 font-bold">{isZh ? "套件名" : "Bundle"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "路径" : "Root"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "体积" : "Size"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "架构" : "Arch"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                        </tr>
                      </thead>
                      <tbody className="bg-[var(--nxt-bg-card)]">
                        {filtered.map((item) => {
                          const selected = item.id === activeItem.id;
                          return (
                            <tr
                              key={item.id}
                              onClick={() => {
                                setSelectedId(item.id);
                                setMillerRoot(item.rootDir);
                              }}
                              style={{
                                backgroundColor: selected ? "var(--nxt-bg-active)" : "transparent",
                              }}
                              className="nxt-transition cursor-pointer border-b border-[var(--nxt-border-faint)] hover:bg-[var(--nxt-bg-surface)]"
                            >
                              <td className="px-3 py-2.5 font-bold text-[var(--nxt-ink)]">
                                {item.name}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--nxt-ink-sub)]">
                                {item.rootDir}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--nxt-accent-text)]">
                                {item.sizeKb} KB
                              </td>
                              <td className="px-3 py-2.5 text-[var(--nxt-ink-muted)]">
                                {item.arch}
                              </td>
                              <td className="px-3 py-2.5">
                                <NxtBadge
                                  tone={
                                    item.status === "loaded"
                                      ? "emerald"
                                      : item.status === "framework"
                                        ? "cobalt"
                                        : "muted"
                                  }
                                >
                                  {item.status.toUpperCase()}
                                </NxtBadge>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </NxtWindow>
          </div>

          {/* Right 4 Columns: Chiseled Inspector Panel */}
          <div className="min-w-0 lg:col-span-4">
            <NxtWindow
              title={isZh ? "Inspector · 文件检视器" : "Inspector · Attributes"}
              statusText="⌘1 · NeXT File Attributes"
            >
              <div className="space-y-4">
                <div className="nxt-bevel-sunken space-y-2 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-[var(--nxt-ink)]">
                      {activeItem.name}
                    </span>
                    <NxtBadge tone="mono">{activeItem.kind}</NxtBadge>
                  </div>
                  <div className="nxt-mono text-xs text-[var(--nxt-ink-muted)]">
                    {activeItem.rootDir}/{activeItem.subDir}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nxt-ink-sub)]">
                    {isZh ? activeItem.notes.zh : activeItem.notes.en}
                  </p>
                </div>

                <div className="space-y-1.5 text-xs">
                  <div className="flex justify-between border-b border-[var(--nxt-border-faint)] py-1.5">
                    <span className="text-[var(--nxt-ink-muted)]">
                      {isZh ? "二进制架构" : "Architecture"}
                    </span>
                    <span className="nxt-mono font-bold text-[var(--nxt-ink)]">
                      {activeItem.arch}
                    </span>
                  </div>
                  <div className="flex justify-between border-b border-[var(--nxt-border-faint)] py-1.5">
                    <span className="text-[var(--nxt-ink-muted)]">
                      {isZh ? "磁盘占用" : "Disk Footprint"}
                    </span>
                    <span className="nxt-mono font-bold text-[var(--nxt-ink)]">
                      {activeItem.sizeKb} KB
                    </span>
                  </div>
                  <div className="flex justify-between py-1.5">
                    <span className="text-[var(--nxt-ink-muted)]">
                      {isZh ? "权限" : "POSIX Mode"}
                    </span>
                    <span className="nxt-mono font-bold text-[var(--nxt-ink)]">rwxr-xr-x</span>
                  </div>
                </div>

                <NxtButton
                  variant="primary"
                  showReturn
                  className="w-full"
                  onClick={() => setMillerRoot(activeItem.rootDir)}
                >
                  {isZh ? "在 Miller 列中定位" : "Reveal in Miller Browser"}
                </NxtButton>
              </div>
            </NxtWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
