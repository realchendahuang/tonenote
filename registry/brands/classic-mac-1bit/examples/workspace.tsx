import { Grid2x2, Info, List, RotateCcw, Search, Trash2 } from "lucide-react";
import * as React from "react";
import {
  MacBadge,
  MacButton,
  MacCheckbox,
  MacIcon,
  MacInput,
  MacMenuBar,
  MacPixelIcon,
  MacWindow,
  type MacLocale,
  type MacPixelIconKind,
} from "../primitives";

type FileCategory = "all" | "app" | "doc" | "system";
type ViewMode = "icon" | "list";

interface FinderFile {
  id: string;
  name: string;
  kindLabel: { zh: string; en: string };
  category: Exclude<FileCategory, "all">;
  icon: MacPixelIconKind;
  sizeKb: number;
  modified: string;
  comment: { zh: string; en: string };
}

const INITIAL_FILES: FinderFile[] = [
  {
    id: "deskpaint",
    name: "DeskPaint 1.2",
    kindLabel: { zh: "应用程序", en: "Application" },
    category: "app",
    icon: "paint",
    sizeKb: 68,
    modified: "Tue, Jan 24, 1989",
    comment: {
      zh: "1-Bit 点阵像素编辑器，支持 72 DPI 激光打印输出。",
      en: "1-Bit monochrome bitmap editor with 72 DPI laser spooler.",
    },
  },
  {
    id: "deskwrite",
    name: "DeskWrite 2.0",
    kindLabel: { zh: "应用程序", en: "Application" },
    category: "app",
    icon: "document",
    sizeKb: 94,
    modified: "Thu, Mar 16, 1989",
    comment: {
      zh: "轻量级所见即所得文档编辑器，内置等宽与点阵字体。",
      en: "Lightweight WYSIWYG word processor with bitmap ruler tabs.",
    },
  },
  {
    id: "system-file",
    name: "System 6.0.8",
    kindLabel: { zh: "系统文件", en: "System File" },
    category: "system",
    icon: "disk",
    sizeKb: 312,
    modified: "Mon, May 13, 1991",
    comment: {
      zh: "DeskSystem 核心资源与位图字库，请勿拖入废纸篓。",
      en: "Core DeskSystem resources and bitmap fonts. Keep locked.",
    },
  },
  {
    id: "finder-bin",
    name: "Finder 6.1.8",
    kindLabel: { zh: "系统文件", en: "System File" },
    category: "system",
    icon: "folder",
    sizeKb: 108,
    modified: "Mon, May 13, 1991",
    comment: {
      zh: "桌面图标、卷宗挂载与文件管理外壳程序。",
      en: "Desktop shell responsible for volume mounting and windows.",
    },
  },
  {
    id: "manual-txt",
    name: "User_Manual.txt",
    kindLabel: { zh: "纯文本文档", en: "Document" },
    category: "doc",
    icon: "document",
    sizeKb: 24,
    modified: "Fri, Nov 08, 1991",
    comment: {
      zh: "LocalTalk 局域网打印共享与热键速查手册。",
      en: "LocalTalk shared laser printer setup and shortcut guide.",
    },
  },
  {
    id: "backup-floppy",
    name: "Archive_800K.img",
    kindLabel: { zh: "磁盘映像", en: "Disk Image" },
    category: "doc",
    icon: "floppy",
    sizeKb: 800,
    modified: "Sat, Nov 16, 1991",
    comment: {
      zh: "3.5 英寸 800K 双面软盘完整扇区镜像备份。",
      en: "Full sector-by-sector 800K double-sided floppy archive.",
    },
  },
];

export default function ClassicMac1BitWorkspace({ locale = "zh" }: { locale?: MacLocale }) {
  const isZh = locale === "zh";
  const [viewMode, setViewMode] = React.useState<ViewMode>("list");
  const [category, setCategory] = React.useState<FileCategory>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("deskpaint");
  const [lockedIds, setLockedIds] = React.useState<string[]>(["system-file", "finder-bin"]);
  const [trashedIds, setTrashedIds] = React.useState<string[]>([]);

  const activeFiles = INITIAL_FILES.filter((f) => !trashedIds.includes(f.id));
  const filteredFiles = activeFiles.filter((file) => {
    const matchesCat = category === "all" || file.category === category;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      q.length === 0 ||
      file.name.toLowerCase().includes(q) ||
      file.kindLabel.zh.toLowerCase().includes(q) ||
      file.kindLabel.en.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const selectedFile =
    activeFiles.find((f) => f.id === selectedId) ?? filteredFiles[0] ?? activeFiles[0] ?? null;

  const isSelectedLocked = selectedFile ? lockedIds.includes(selectedFile.id) : false;

  const toggleLock = (id: string) => {
    setLockedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const moveToTrash = (id: string) => {
    if (lockedIds.includes(id)) return;
    setTrashedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  const resetFilters = () => {
    setCategory("all");
    setQuery("");
  };

  const restoreAllTrash = () => {
    setTrashedIds([]);
  };

  return (
    <div className="mac-root mac-dither-desktop min-h-full w-full overflow-x-hidden">
      <MacMenuBar
        items={[
          { id: "file", label: isZh ? "文件" : "File" },
          { id: "edit", label: isZh ? "编辑" : "Edit" },
          { id: "view", label: isZh ? "显示" : "View" },
          { id: "special", label: isZh ? "特别" : "Special" },
        ]}
        activeItem="file"
        clockText="10:15 AM"
        rightSlot={
          <MacBadge tone={trashedIds.length > 0 ? "invert" : "outline"}>
            <MacIcon icon={Trash2} size="xs" />
            <span>{isZh ? `废纸篓 ${trashedIds.length}` : `Trash ${trashedIds.length}`}</span>
          </MacBadge>
        }
      />

      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-9">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Primary Finder Browser Window (8 cols) */}
          <MacWindow
            title={isZh ? "HD-40MB : 应用程序与卷宗" : "HD-40MB : Applications & Volume"}
            active
            className="lg:col-span-8"
            statusBar={
              <>
                <span>
                  {isZh
                    ? `${filteredFiles.length} 个项目（共 ${activeFiles.length} 个）`
                    : `${filteredFiles.length} of ${activeFiles.length} items`}
                </span>
                <span>
                  {isZh ? "已用 24.6 MB · 可用 15.4 MB" : "24.6 MB in disk · 15.4 MB available"}
                </span>
              </>
            }
          >
            {/* Finder Toolbar: Search, Category Filters & View Switch */}
            <div
              style={{ borderColor: "var(--mac-border)" }}
              className="mb-4 space-y-3 border-b pb-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  {(
                    [
                      { id: "all", zh: "全部", en: "All" },
                      { id: "app", zh: "应用", en: "Apps" },
                      { id: "doc", zh: "文档", en: "Docs" },
                      { id: "system", zh: "系统", en: "System" },
                    ] as const
                  ).map((tab) => (
                    <MacButton
                      key={tab.id}
                      size="sm"
                      variant={category === tab.id ? "invert" : "standard"}
                      onClick={() => setCategory(tab.id)}
                    >
                      <span>{isZh ? tab.zh : tab.en}</span>
                    </MacButton>
                  ))}
                </div>

                <div className="flex items-center gap-1.5">
                  <MacButton
                    size="sm"
                    variant={viewMode === "list" ? "invert" : "standard"}
                    onClick={() => setViewMode("list")}
                    aria-label={isZh ? "列表视图" : "List View"}
                  >
                    <MacIcon icon={List} size="xs" />
                    <span>{isZh ? "列表" : "List"}</span>
                  </MacButton>
                  <MacButton
                    size="sm"
                    variant={viewMode === "icon" ? "invert" : "standard"}
                    onClick={() => setViewMode("icon")}
                    aria-label={isZh ? "图标视图" : "Icon View"}
                  >
                    <MacIcon icon={Grid2x2} size="xs" />
                    <span>{isZh ? "图标" : "Icons"}</span>
                  </MacButton>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative min-w-0 flex-1">
                  <MacInput
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    placeholder={
                      isZh
                        ? "按文件名筛选（输入不存在字符可查看空状态恢复）..."
                        : "Filter files by name (type 'xyz' to test empty recovery)..."
                    }
                    aria-label={isZh ? "搜索文件" : "Search files"}
                  />
                </div>
                {query || category !== "all" ? (
                  <MacButton size="sm" variant="standard" onClick={resetFilters}>
                    <MacIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "清空" : "Clear"}</span>
                  </MacButton>
                ) : null}
              </div>
            </div>

            {/* File Listing OR Authentic 1-Bit Empty-State Recovery Panel */}
            {filteredFiles.length === 0 ? (
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="mac-dither-stipple border-[1.5px] p-6 text-center"
              >
                <div
                  style={{
                    borderColor: "var(--mac-border)",
                    backgroundColor: "var(--mac-bg)",
                    boxShadow: "var(--mac-shadow-window)",
                  }}
                  className="mx-auto max-w-sm border-[1.5px] p-5"
                >
                  <div className="mb-2 flex justify-center">
                    <MacIcon icon={Search} size="lg" />
                  </div>
                  <h2 className="mac-display text-sm font-bold">
                    {isZh ? "未找到匹配的文件" : "No Matching Items on HD-40MB"}
                  </h2>
                  <p className="mac-mono mt-1.5 text-xs text-[var(--mac-ink-muted)]">
                    {isZh
                      ? "当前筛选条件或关键词没有命中任何磁盘项目，你可以立即重置筛选条件或从废纸篓还原文件。"
                      : "Your current category or search query matched 0 items. Reset the Finder filter or restore trashed files."}
                  </p>
                  <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                    <MacButton variant="default" size="sm" onClick={resetFilters}>
                      <MacIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "重置全部筛选" : "Reset Filters"}</span>
                    </MacButton>
                    {trashedIds.length > 0 ? (
                      <MacButton variant="standard" size="sm" onClick={restoreAllTrash}>
                        <span>{isZh ? "还原废纸篓" : "Restore Trash"}</span>
                      </MacButton>
                    ) : null}
                  </div>
                </div>
              </div>
            ) : viewMode === "list" ? (
              <div
                style={{ borderColor: "var(--mac-border)" }}
                className="overflow-x-auto border-[1.5px]"
              >
                <table className="mac-mono w-full border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        borderColor: "var(--mac-border)",
                        backgroundColor: "var(--mac-bg)",
                      }}
                      className="border-b-[1.5px] text-[10px] font-bold uppercase"
                    >
                      <th className="px-3 py-2">{isZh ? "名称" : "Name"}</th>
                      <th className="px-3 py-2">{isZh ? "大小" : "Size"}</th>
                      <th className="hidden px-3 py-2 sm:table-cell">{isZh ? "种类" : "Kind"}</th>
                      <th className="hidden px-3 py-2 md:table-cell">
                        {isZh ? "修改日期" : "Last Modified"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredFiles.map((file) => {
                      const selected = selectedFile?.id === file.id;
                      const locked = lockedIds.includes(file.id);
                      return (
                        <tr
                          key={file.id}
                          onClick={() => setSelectedId(file.id)}
                          style={{
                            borderColor: "var(--mac-border)",
                            backgroundColor: selected ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                            color: selected ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                          }}
                          className="mac-transition cursor-pointer border-b last:border-b-0"
                        >
                          <td className="px-3 py-2 font-semibold">
                            <div className="flex items-center gap-2">
                              <MacPixelIcon
                                kind={file.icon}
                                inverted={selected}
                                className="h-5 w-5 shrink-0"
                              />
                              <span className="truncate">{file.name}</span>
                              {locked ? (
                                <span className="text-[10px] opacity-80">[LOCK]</span>
                              ) : null}
                            </div>
                          </td>
                          <td className="px-3 py-2 whitespace-nowrap">{file.sizeKb}K</td>
                          <td className="hidden px-3 py-2 sm:table-cell">
                            {isZh ? file.kindLabel.zh : file.kindLabel.en}
                          </td>
                          <td className="hidden px-3 py-2 whitespace-nowrap md:table-cell">
                            {file.modified}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {filteredFiles.map((file) => {
                  const selected = selectedFile?.id === file.id;
                  return (
                    <button
                      key={file.id}
                      type="button"
                      onClick={() => setSelectedId(file.id)}
                      style={{
                        borderColor: "var(--mac-border)",
                        backgroundColor: selected ? "var(--mac-bg-invert)" : "var(--mac-bg)",
                        color: selected ? "var(--mac-ink-invert)" : "var(--mac-ink)",
                      }}
                      className="mac-transition flex cursor-pointer flex-col items-center gap-2 border-[1.5px] p-4 text-center focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mac-border)]"
                    >
                      <MacPixelIcon kind={file.icon} inverted={selected} className="h-9 w-9" />
                      <div className="mac-display max-w-full truncate text-[11px] font-bold">
                        {file.name}
                      </div>
                      <div className="mac-mono text-[10px] opacity-80">{file.sizeKb}K</div>
                    </button>
                  );
                })}
              </div>
            )}
          </MacWindow>

          {/* Right Column (4 cols): Authentic System 6 "Get Info" Inspector Window */}
          <div className="min-w-0 space-y-5 lg:col-span-4">
            <MacWindow
              title={
                selectedFile
                  ? `${isZh ? "简介：" : "Get Info: "}${selectedFile.name}`
                  : isZh
                    ? "文件简介"
                    : "Get Info"
              }
              active={false}
            >
              {selectedFile ? (
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div
                      style={{ borderColor: "var(--mac-border)" }}
                      className="flex h-12 w-12 shrink-0 items-center justify-center border-[1.5px]"
                    >
                      <MacPixelIcon kind={selectedFile.icon} className="h-8 w-8" />
                    </div>
                    <div className="min-w-0">
                      <h2 className="mac-display truncate text-sm font-bold">
                        {selectedFile.name}
                      </h2>
                      <div className="mac-mono text-[11px] text-[var(--mac-ink-muted)]">
                        {isZh ? selectedFile.kindLabel.zh : selectedFile.kindLabel.en}
                      </div>
                    </div>
                  </div>

                  <dl
                    style={{ borderColor: "var(--mac-border)" }}
                    className="mac-mono space-y-2 border-y py-3 text-xs"
                  >
                    <div className="flex justify-between gap-2">
                      <dt className="font-bold">{isZh ? "大小：" : "Size:"}</dt>
                      <dd>
                        {selectedFile.sizeKb}K ({selectedFile.sizeKb * 1024} bytes)
                      </dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-bold">{isZh ? "位置：" : "Where:"}</dt>
                      <dd>HD-40MB</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="font-bold">{isZh ? "修改：" : "Modified:"}</dt>
                      <dd>{selectedFile.modified}</dd>
                    </div>
                  </dl>

                  <div>
                    <div className="mac-display mb-1 text-[10px] font-bold uppercase">
                      {isZh ? "卷宗备注" : "Comments"}
                    </div>
                    <p
                      style={{ borderColor: "var(--mac-border)" }}
                      className="mac-mono border p-2.5 text-[11px] leading-relaxed text-[var(--mac-ink-muted)]"
                    >
                      {isZh ? selectedFile.comment.zh : selectedFile.comment.en}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <MacCheckbox
                      checked={isSelectedLocked}
                      onChange={() => toggleLock(selectedFile.id)}
                      label={isZh ? "锁定（防删除）" : "Locked"}
                    />
                    <MacButton
                      size="sm"
                      variant="standard"
                      disabled={isSelectedLocked}
                      onClick={() => moveToTrash(selectedFile.id)}
                    >
                      <MacIcon icon={Trash2} size="xs" />
                      <span>{isZh ? "移入废纸篓" : "Move to Trash"}</span>
                    </MacButton>
                  </div>
                </div>
              ) : (
                <div className="mac-mono py-4 text-center text-xs text-[var(--mac-ink-muted)]">
                  {isZh ? "当前卷宗无选中项" : "No file selected."}
                </div>
              )}
            </MacWindow>

            {/* Trash Recovery Box */}
            <MacWindow
              variant="dialog"
              title="Trash"
              showCloseBox={false}
              bodyClassName="space-y-3 p-4"
            >
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <MacPixelIcon kind="trash" className="h-6 w-6" />
                  <span className="mac-display text-xs font-bold">
                    {isZh ? `废纸篓 (${trashedIds.length})` : `Trash (${trashedIds.length})`}
                  </span>
                </div>
                <MacIcon icon={Info} size="xs" />
              </div>
              <p className="mac-mono text-[11px] text-[var(--mac-ink-muted)]">
                {trashedIds.length > 0
                  ? isZh
                    ? "可随时一键还原所有已移入废纸篓的未锁定文件。"
                    : "Restore trashed files back to HD-40MB at any time."
                  : isZh
                    ? "先取消锁定再点击「移入废纸篓」即可体验回收站状态。"
                    : "Unlock any item and click 'Move to Trash' to test recovery."}
              </p>
              <MacButton
                size="sm"
                variant={trashedIds.length > 0 ? "default" : "standard"}
                disabled={trashedIds.length === 0}
                onClick={restoreAllTrash}
              >
                <MacIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "还原全部项目" : "Put Back All"}</span>
              </MacButton>
            </MacWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
