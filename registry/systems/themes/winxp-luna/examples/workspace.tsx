import {
  FileImage,
  FileText,
  Folder,
  FolderOpen,
  HardDrive,
  Music,
  RefreshCw,
  Search,
  Settings,
  Trash2,
} from "lucide-react";
import * as React from "react";
import {
  XpBadge,
  XpButton,
  XpIcon,
  XpInput,
  XpProgressBar,
  XpTabs,
  XpTaskPaneCard,
  XpWindow,
  type XpLocale,
} from "../primitives";

type FileCategory = "all" | "docs" | "media" | "system";

interface ExplorerEntry {
  id: string;
  name: string;
  category: Exclude<FileCategory, "all">;
  kind: { zh: string; en: string };
  size: string;
  modified: string;
  path: string;
  summary: { zh: string; en: string };
}

const FILES: ExplorerEntry[] = [
  {
    id: "luna-spec",
    name: "Luna_Visual_Spec_2001.doc",
    category: "docs",
    kind: { zh: "文本文档", en: "Document" },
    size: "428 KB",
    modified: "2001-10-25 09:14",
    path: "C:\\LunaDesk\\Documents\\Luna_Visual_Spec_2001.doc",
    summary: {
      zh: "记录高光钴蓝标题栏渐变、3px 斜角按钮及草绿开始按钮的像素测量说明。",
      en: "Pixel geometry notes covering cobalt titlebar gradients, 3px bevel buttons, and Start pill curves.",
    },
  },
  {
    id: "meadow-wall",
    name: "Rolling_Meadow_1024.bmp",
    category: "media",
    kind: { zh: "位图图像", en: "Bitmap Image" },
    size: "2.35 MB",
    modified: "2001-10-24 18:40",
    path: "C:\\LunaDesk\\Wallpapers\\Rolling_Meadow_1024.bmp",
    summary: {
      zh: "24 位真彩色晴空草坡桌面壁纸，面向 4:3 CRT 显示器校准色彩饱和度。",
      en: "24-bit true-color rolling green meadow wallpaper calibrated for 4:3 CRT monitors.",
    },
  },
  {
    id: "startup-chime",
    name: "LunaDesk_Startup.wav",
    category: "media",
    kind: { zh: "波形音频", en: "Wave Sound" },
    size: "612 KB",
    modified: "2001-10-22 14:05",
    path: "C:\\LunaDesk\\Media\\LunaDesk_Startup.wav",
    summary: {
      zh: "44.1 kHz 立体声欢迎界面开机和弦，清脆温暖且零破音。",
      en: "44.1 kHz stereo welcome logon chord engineered for desktop speakers.",
    },
  },
  {
    id: "luna-msstyles",
    name: "Luna_Cobalt_SP3.theme",
    category: "system",
    kind: { zh: "桌面主题包", en: "Theme File" },
    size: "1.84 MB",
    modified: "2001-10-25 10:02",
    path: "C:\\LunaDesk\\Resources\\Themes\\Luna_Cobalt_SP3.theme",
    summary: {
      zh: "包含浅色 Luna Blue 与深色 Royale Noir / Zune 双套窗口皮肤配置。",
      en: "Bundled shell skin supporting both Classic Luna Blue and dark Royale Noir / Zune palettes.",
    },
  },
  {
    id: "lan-notes",
    name: "Dorm_LAN_Party_IPs.txt",
    category: "docs",
    kind: { zh: "纯文本", en: "Text Document" },
    size: "14 KB",
    modified: "2001-10-23 22:18",
    path: "C:\\LunaDesk\\Documents\\Dorm_LAN_Party_IPs.txt",
    summary: {
      zh: "局域网联机固定 IP 分配表（192.168.1.101–108）与共享文件夹映射命令。",
      en: "Weekend LAN party static IP sheet (192.168.1.101–108) and shared folder map scripts.",
    },
  },
  {
    id: "shell32-cfg",
    name: "Explorer_TaskPane.ini",
    category: "system",
    kind: { zh: "配置设置", en: "Configuration" },
    size: "8 KB",
    modified: "2001-10-25 08:30",
    path: "C:\\LunaDesk\\System\\Explorer_TaskPane.ini",
    summary: {
      zh: "定义资源管理器左侧天蓝任务栏卡片的默认折叠状态与快捷操作项。",
      en: "Controls default expanded sections and pinned actions inside Explorer task-pane cards.",
    },
  },
];

function getFileIcon(entry: ExplorerEntry) {
  if (entry.category === "media") {
    return entry.name.endsWith(".wav") ? Music : FileImage;
  }
  if (entry.category === "system") return Settings;
  return FileText;
}

export default function WinXpLunaWorkspace({ locale = "zh" }: { locale?: XpLocale }) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<FileCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(FILES[0].id);

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return FILES.filter((f) => {
      if (category !== "all" && f.category !== category) return false;
      if (!q) return true;
      return (
        f.name.toLowerCase().includes(q) ||
        f.kind.zh.toLowerCase().includes(q) ||
        f.kind.en.toLowerCase().includes(q) ||
        f.summary.zh.toLowerCase().includes(q) ||
        f.summary.en.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  const activeFile = filtered.find((f) => f.id === selectedId) ?? filtered[0] ?? null;

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
    setSelectedId(FILES[0].id);
  };

  return (
    <div className="wxp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        <XpWindow
          title={
            isZh
              ? "露娜资源管理器 — C:\\LunaDesk\\Documents"
              : "Luna Explorer — C:\\LunaDesk\\Documents"
          }
          icon={<XpIcon icon={FolderOpen} size="sm" />}
          menuItems={
            isZh
              ? ["文件(F)", "编辑(E)", "查看(V)", "收藏夹(A)", "工具(T)", "帮助(H)"]
              : ["File", "Edit", "View", "Favorites", "Tools", "Help"]
          }
          statusLeft={
            isZh
              ? `${filtered.length} 个对象（共 ${FILES.length} 项）`
              : `${filtered.length} object(s) shown (of ${FILES.length})`
          }
          statusRight={isZh ? "本地磁盘 (C:) · 可用 24.6 GB" : "Local Disk (C:) · 24.6 GB free"}
        >
          {/* Classic Address & Search Bar */}
          <div
            style={{
              borderColor: "var(--wxp-rule)",
              backgroundColor: "var(--wxp-bg-surface)",
            }}
            className="flex flex-col gap-3 border-b px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex min-w-0 flex-1 items-center gap-2">
              <span className="shrink-0 text-xs font-semibold text-[var(--wxp-ink-muted)]">
                {isZh ? "地址(D)" : "Address"}
              </span>
              <div
                style={{
                  borderColor: "var(--wxp-rule-strong)",
                  backgroundColor: "var(--wxp-bg-sunken)",
                }}
                className="wxp-sunken wxp-mono flex h-8 min-w-0 flex-1 items-center gap-2 rounded-[2px] px-2.5 text-xs text-[var(--wxp-ink)]"
              >
                <XpIcon icon={HardDrive} size="xs" className="text-[var(--wxp-cobalt-text)]" />
                <span className="truncate">
                  {activeFile ? activeFile.path : "C:\\LunaDesk\\Documents"}
                </span>
              </div>
            </div>

            <div className="flex min-w-0 items-center gap-2 sm:w-64">
              <div className="min-w-0 flex-1">
                <XpInput
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={isZh ? "搜索文件名或格式..." : "Search files..."}
                  aria-label={isZh ? "搜索文件" : "Search files"}
                />
              </div>
              <XpButton
                size="sm"
                variant="default"
                onClick={resetFilters}
                aria-label={isZh ? "刷新目录" : "Refresh folder"}
              >
                <XpIcon icon={RefreshCw} size="xs" />
              </XpButton>
            </div>
          </div>

          {/* Two-Pane Explorer Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Collapsible Sky-Blue / Noir Task Pane */}
            <aside className="wxp-pane min-w-0 space-y-3 p-4 lg:col-span-4 xl:col-span-3">
              <XpTaskPaneCard
                title={isZh ? "文件和文件夹任务" : "File and Folder Tasks"}
                icon={<XpIcon icon={Folder} size="xs" />}
                accent
                defaultOpen
              >
                <button
                  type="button"
                  onClick={() => setCategory("all")}
                  className="flex w-full cursor-pointer items-center gap-2 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                >
                  <XpIcon icon={FolderOpen} size="xs" />
                  <span>{isZh ? "显示全部 6 个项目" : "Show all 6 items"}</span>
                </button>
                <button
                  type="button"
                  onClick={() => setQuery("mp3-missing")}
                  className="flex w-full cursor-pointer items-center gap-2 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                >
                  <XpIcon icon={Search} size="xs" />
                  <span>{isZh ? "演示空目录检索状态" : "Preview empty-search state"}</span>
                </button>
                <button
                  type="button"
                  onClick={resetFilters}
                  className="flex w-full cursor-pointer items-center gap-2 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                >
                  <XpIcon icon={Trash2} size="xs" />
                  <span>{isZh ? "清空筛选条件" : "Clear active filters"}</span>
                </button>
              </XpTaskPaneCard>

              <XpTaskPaneCard
                title={isZh ? "本地磁盘容量" : "Disk Volume"}
                icon={<XpIcon icon={HardDrive} size="xs" />}
                defaultOpen
              >
                <XpProgressBar
                  value={38}
                  label={isZh ? "已用 15.4 GB / 40 GB" : "15.4 GB used of 40 GB"}
                />
              </XpTaskPaneCard>

              <XpTaskPaneCard
                title={isZh ? "所选项目详细信息" : "Selected Item Details"}
                icon={<XpIcon icon={FileText} size="xs" />}
                defaultOpen
              >
                {activeFile ? (
                  <div className="space-y-1.5 text-[11px] text-[var(--wxp-ink-secondary)]">
                    <div className="truncate font-bold text-[var(--wxp-ink)]">
                      {activeFile.name}
                    </div>
                    <div>{isZh ? activeFile.kind.zh : activeFile.kind.en}</div>
                    <div className="wxp-mono">
                      {isZh ? "大小：" : "Size: "}
                      {activeFile.size}
                    </div>
                    <div className="wxp-mono">
                      {isZh ? "修改日期：" : "Modified: "}
                      {activeFile.modified}
                    </div>
                  </div>
                ) : (
                  <div className="text-[11px] text-[var(--wxp-ink-muted)]">
                    {isZh ? "当前无选中文件。" : "No item selected."}
                  </div>
                )}
              </XpTaskPaneCard>
            </aside>

            {/* Right Directory Content Area */}
            <div className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-8 xl:col-span-9">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <XpTabs
                  value={category}
                  onChange={setCategory}
                  options={[
                    { value: "all", label: isZh ? "全部文件" : "All Files" },
                    { value: "docs", label: isZh ? "文档" : "Documents" },
                    { value: "media", label: isZh ? "图片与音频" : "Media" },
                    { value: "system", label: isZh ? "主题与系统" : "System" },
                  ]}
                />
                <XpBadge tone="cobalt">
                  <span>{isZh ? "详细信息视图" : "DETAILS VIEW"}</span>
                </XpBadge>
              </div>

              {filtered.length === 0 ? (
                /* Empty-State Recovery Panel */
                <div
                  style={{
                    borderColor: "var(--wxp-rule-strong)",
                    backgroundColor: "var(--wxp-bg-elevated)",
                  }}
                  className="flex flex-col items-center justify-center rounded-[4px] border px-6 py-12 text-center"
                >
                  <span
                    style={{
                      backgroundColor: "var(--wxp-orange-soft)",
                      color: "var(--wxp-orange-text)",
                    }}
                    className="mb-3 flex h-12 w-12 items-center justify-center rounded-full"
                  >
                    <XpIcon icon={Search} size="lg" />
                  </span>
                  <h3 className="wxp-title text-base font-bold text-[var(--wxp-ink)]">
                    {isZh
                      ? "此文件夹中没有匹配的项目"
                      : "No items match your search in this folder"}
                  </h3>
                  <p className="mt-1.5 max-w-md text-xs leading-relaxed text-[var(--wxp-ink-muted)]">
                    {isZh
                      ? `找不到包含“${query || category}”的文件或系统配置。请重置筛选条件返回 C:\\LunaDesk\\Documents 目录。`
                      : `No files matched "${query || category}". Reset the active filter to restore all objects in C:\\LunaDesk\\Documents.`}
                  </p>
                  <div className="mt-4">
                    <XpButton variant="primary" onClick={resetFilters}>
                      <XpIcon icon={RefreshCw} size="xs" />
                      <span>{isZh ? "恢复全部文件列表" : "Reset Folder Filters"}</span>
                    </XpButton>
                  </div>
                </div>
              ) : (
                <div
                  style={{
                    borderColor: "var(--wxp-rule-strong)",
                    backgroundColor: "var(--wxp-bg-sunken)",
                  }}
                  className="wxp-sunken overflow-hidden rounded-[3px]"
                >
                  <div
                    style={{
                      borderColor: "var(--wxp-rule)",
                      backgroundColor: "var(--wxp-bg-surface)",
                    }}
                    className="grid grid-cols-12 gap-2 border-b px-3 py-2 text-[11px] font-bold text-[var(--wxp-ink-muted)]"
                  >
                    <div className="col-span-6 sm:col-span-5">{isZh ? "名称" : "Name"}</div>
                    <div className="col-span-3 hidden sm:block">{isZh ? "类型" : "Type"}</div>
                    <div className="col-span-3 sm:col-span-2">{isZh ? "大小" : "Size"}</div>
                    <div className="col-span-3 sm:col-span-2 text-right">
                      {isZh ? "修改日期" : "Modified"}
                    </div>
                  </div>

                  <div className="divide-y divide-[var(--wxp-rule-faint)]">
                    {filtered.map((file) => {
                      const selected = activeFile?.id === file.id;
                      const IconComp = getFileIcon(file);
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setSelectedId(file.id)}
                          style={
                            selected
                              ? {
                                  backgroundColor: "var(--wxp-cobalt)",
                                  color: "#ffffff",
                                }
                              : undefined
                          }
                          className={[
                            "grid w-full cursor-pointer grid-cols-12 items-center gap-2 px-3 py-2.5 text-left text-xs",
                            "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--wxp-orange)]",
                            selected
                              ? "font-semibold"
                              : "text-[var(--wxp-ink)] hover:bg-[var(--wxp-cobalt-soft)]",
                          ].join(" ")}
                        >
                          <div className="col-span-6 flex min-w-0 items-center gap-2 sm:col-span-5">
                            <XpIcon
                              icon={IconComp}
                              size="sm"
                              className={selected ? "text-white" : "text-[var(--wxp-cobalt-text)]"}
                            />
                            <span className="truncate">{file.name}</span>
                          </div>
                          <div
                            className={`col-span-3 hidden truncate sm:block ${selected ? "text-white/90" : "text-[var(--wxp-ink-secondary)]"}`}
                          >
                            {isZh ? file.kind.zh : file.kind.en}
                          </div>
                          <div
                            className={`wxp-mono col-span-3 sm:col-span-2 ${selected ? "text-white/90" : "text-[var(--wxp-ink-muted)]"}`}
                          >
                            {file.size}
                          </div>
                          <div
                            className={`wxp-mono col-span-3 truncate text-right text-[11px] sm:col-span-2 ${selected ? "text-white/90" : "text-[var(--wxp-ink-muted)]"}`}
                          >
                            {file.modified.slice(0, 10)}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Selected File Summary Box */}
              {activeFile ? (
                <div
                  style={{
                    borderColor: "var(--wxp-rule)",
                    backgroundColor: "var(--wxp-bg-elevated)",
                  }}
                  className="flex flex-col justify-between gap-3 rounded-[4px] border p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="text-sm font-bold text-[var(--wxp-ink)]">
                        {activeFile.name}
                      </span>
                      <XpBadge tone="green">
                        {isZh ? activeFile.kind.zh : activeFile.kind.en}
                      </XpBadge>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[var(--wxp-ink-secondary)]">
                      {isZh ? activeFile.summary.zh : activeFile.summary.en}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <XpButton
                      size="sm"
                      variant="primary"
                      onClick={() => setSelectedId(activeFile.id)}
                    >
                      <span>{isZh ? "打开属性" : "Properties"}</span>
                    </XpButton>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </XpWindow>
      </div>
    </div>
  );
}
