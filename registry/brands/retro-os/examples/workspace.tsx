import * as React from "react";
import {
  RosBevelWell,
  RosButton,
  RosEraToolbar,
  RosGroupBox,
  RosPixelGlyph,
  RosProgressBlocks,
  RosShell,
  RosTaskbar,
  RosWindow,
  type RosEraMode,
  type RosGlyphKind,
  type RosLocale,
} from "../primitives";

type FolderKey = "root" | "studio" | "samples" | "floppy";

interface FileEntry {
  id: string;
  folder: FolderKey;
  name: string;
  icon: RosGlyphKind;
  type: { zh: string; en: string };
  sizeKb: number;
  date: string;
  note: { zh: string; en: string };
}

const FOLDERS: { key: FolderKey; path: string; label: { zh: string; en: string }; icon: RosGlyphKind }[] = [
  { key: "root", path: "C:\\", label: { zh: "本地磁盘 (C:)", en: "Local Disk (C:)" }, icon: "computer" },
  { key: "studio", path: "C:\\STUDIO", label: { zh: "设计稿 STUDIO", en: "STUDIO" }, icon: "folder" },
  { key: "samples", path: "C:\\SAMPLES", label: { zh: "音频采样 SAMPLES", en: "SAMPLES" }, icon: "cd" },
  { key: "floppy", path: "A:\\FLOPPY", label: { zh: "3.5 软盘 (A:)", en: "3.5 Floppy (A:)" }, icon: "floppy" },
];

const FILES: FileEntry[] = [
  {
    id: "f1",
    folder: "root",
    name: "AUTOEXEC.BAT",
    icon: "notepad",
    type: { zh: "批处理文件", en: "Batch Script" },
    sizeKb: 4,
    date: "1996-05-12",
    note: { zh: "系统启动配置与声卡 IRQ 映射脚本。", en: "Boot initialization and audio IRQ mapping." },
  },
  {
    id: "f2",
    folder: "root",
    name: "CONFIG.SYS",
    icon: "chip",
    type: { zh: "系统配置", en: "System Config" },
    sizeKb: 2,
    date: "1996-05-12",
    note: { zh: "扩展内存 HIMEM 与光驱驱动程序配置。", en: "HIMEM extended memory and CD-ROM driver." },
  },
  {
    id: "f3",
    folder: "root",
    name: "STUDIO_96",
    icon: "folder",
    type: { zh: "文件夹", en: "File Folder" },
    sizeKb: 0,
    date: "1996-08-19",
    note: { zh: "包含 90 年代像素图标表与调色板。", en: "Contains 1990s pixel icon sheets and palettes." },
  },
  {
    id: "f4",
    folder: "root",
    name: "DIALUP.INI",
    icon: "modem",
    type: { zh: "拨号配置", en: "Modem Profile" },
    sizeKb: 8,
    date: "1996-07-02",
    note: { zh: "COM2 56.6k V.90 拨号握手配置。", en: "COM2 56.6k V.90 dial-up handshake profile." },
  },
  {
    id: "f5",
    folder: "studio",
    name: "BEVEL_SPEC.TXT",
    icon: "notepad",
    type: { zh: "文本文档", en: "Text Document" },
    sizeKb: 18,
    date: "1996-08-21",
    note: { zh: "4 边 2px 斜角边界与抖动色板定义。", en: "4-edge 2px pixel bevel and dither palette spec." },
  },
  {
    id: "f6",
    folder: "studio",
    name: "ICONS_16PX.BMP",
    icon: "computer",
    type: { zh: "VGA 位图", en: "VGA Bitmap" },
    sizeKb: 64,
    date: "1996-08-24",
    note: { zh: "16x16 无抗锯齿原位图图标集。", en: "16x16 crisp-edge pixel icon sheet." },
  },
  {
    id: "f7",
    folder: "studio",
    name: "PINSTRIPE.DLL",
    icon: "chip",
    type: { zh: "主题模块", en: "Chrome Library" },
    sizeKb: 112,
    date: "1996-09-01",
    note: { zh: "水平 1px 细条纹标题栏渲染器。", en: "Horizontal 1px pinstripe titlebar renderer." },
  },
  {
    id: "f8",
    folder: "samples",
    name: "COAST_SYNTH.WAV",
    icon: "cd",
    type: { zh: "波形音频", en: "Wave Audio" },
    sizeKb: 840,
    date: "1996-06-15",
    note: { zh: "44.1kHz 16-bit 海岸线模拟合成器循环。", en: "44.1kHz 16-bit analog coastline synth loop." },
  },
  {
    id: "f9",
    folder: "samples",
    name: "CHIME_BOOT.WAV",
    icon: "speaker",
    type: { zh: "系统音效", en: "System Chime" },
    sizeKb: 96,
    date: "1996-04-08",
    note: { zh: "经典桌面冷启动和弦提示音。", en: "Classic desktop cold-boot startup chord." },
  },
  {
    id: "f10",
    folder: "floppy",
    name: "BACKUP_01.ZIP",
    icon: "floppy",
    type: { zh: "软盘归档", en: "Floppy Archive" },
    sizeKb: 618,
    date: "1996-09-04",
    note: { zh: "已写入 A:\\ 的压缩归档，校验 CRC32 通过。", en: "Compressed floppy archive verified via CRC32." },
  },
  {
    id: "f11",
    folder: "floppy",
    name: "NOTES_96.TXT",
    icon: "notepad",
    type: { zh: "文本笔记", en: "Text Note" },
    sizeKb: 12,
    date: "1996-09-04",
    note: { zh: "机房值班与软盘镜像编号清单。", en: "Lab checklist and floppy disk mirror index." },
  },
];

export default function RetroOsWorkspaceExample({ locale = "zh" }: { locale?: RosLocale }) {
  const isZh = locale === "zh";

  const [era, setEra] = React.useState<RosEraMode>("win95");
  const [activeFolder, setActiveFolder] = React.useState<FolderKey>("root");
  const [selectedFileId, setSelectedFileId] = React.useState<string>("f1");
  const [viewMode, setViewMode] = React.useState<"icons" | "details">("icons");
  const [activeWindow, setActiveWindow] = React.useState<"explorer" | "disk">("explorer");
  const [startMenuOpen, setStartMenuOpen] = React.useState(false);
  const [diskScanPct, setDiskScanPct] = React.useState(76);
  const [scanDone, setScanDone] = React.useState(false);

  const visibleFiles = FILES.filter((f) => f.folder === activeFolder);
  const selectedFile =
    visibleFiles.find((f) => f.id === selectedFileId) ?? visibleFiles[0] ?? FILES[0];
  const currentFolderMeta = FOLDERS.find((f) => f.key === activeFolder) ?? FOLDERS[0];

  const handleSelectFolder = (key: FolderKey) => {
    setActiveFolder(key);
    const first = FILES.find((f) => f.folder === key);
    if (first) setSelectedFileId(first.id);
    setActiveWindow("explorer");
    setStartMenuOpen(false);
  };

  const handleScanDisk = () => {
    setActiveWindow("disk");
    setScanDone(false);
    setDiskScanPct((p) => (p >= 100 ? 64 : Math.min(100, p + 18)));
    if (diskScanPct + 18 >= 100) setScanDone(true);
  };

  return (
    <RosShell wallpaper="teal" className="flex min-h-[700px] flex-col justify-between">
      {/* Top Era Bar */}
      <div className="p-2 sm:p-3">
        <RosEraToolbar
          era={era}
          onEraChange={setEra}
          locale={locale}
          desktopLabel={
            isZh ? "EXPLORER.EXE // 多窗口桌面工作区" : "EXPLORER.EXE // MULTI-WINDOW WORKSPACE"
          }
        />
      </div>

      {/* Multi-Window Desktop Grid */}
      <div className="mx-auto grid w-full max-w-[1260px] flex-1 grid-cols-1 gap-4 px-3 py-2 sm:px-5 lg:grid-cols-12">
        {/* Window 1: Classic Split File Explorer */}
        <RosWindow
          era={era}
          icon="folder"
          active={activeWindow === "explorer"}
          title={
            isZh
              ? `资源管理器 — ${currentFolderMeta.path}`
              : `Exploring — ${currentFolderMeta.path}`
          }
          className="min-w-0 lg:col-span-8"
          menuBar={
            <>
              <button
                type="button"
                onClick={() => setViewMode("icons")}
                className={`cursor-pointer ${viewMode === "icons" ? "font-bold underline" : ""}`}
              >
                {isZh ? "大图标视图" : "Large Icons"}
              </button>
              <button
                type="button"
                onClick={() => setViewMode("details")}
                className={`cursor-pointer ${viewMode === "details" ? "font-bold underline" : ""}`}
              >
                {isZh ? "详细列表" : "Details"}
              </button>
              <button
                type="button"
                onClick={() => handleSelectFolder("floppy")}
                className="cursor-pointer hover:underline"
              >
                {isZh ? "跳转软盘 A:\\" : "Open Floppy A:\\"}
              </button>
            </>
          }
          statusBar={
            <>
              <div className="ros-bevel-tray px-2 py-0.5">
                {visibleFiles.length} {isZh ? "个对象" : "object(s)"}
              </div>
              <div className="ros-bevel-tray min-w-0 flex-1 truncate px-2 py-0.5">
                {selectedFile.name} · {selectedFile.sizeKb > 0 ? `${selectedFile.sizeKb} KB` : "<DIR>"} ·{" "}
                {isZh ? selectedFile.note.zh : selectedFile.note.en}
              </div>
            </>
          }
        >
          <div className="space-y-3" onClick={() => setActiveWindow("explorer")}>
            {/* Address Bar */}
            <div className="flex flex-wrap items-center gap-2 text-[11px]">
              <span className="font-bold text-[var(--ros-ink-secondary)]">
                {isZh ? "路径:" : "Address:"}
              </span>
              <div className="ros-bevel-sunken flex min-w-0 flex-1 items-center gap-1.5 px-2 py-1 text-xs font-bold text-[var(--ros-ink)]">
                <RosPixelGlyph kind={currentFolderMeta.icon} size={14} />
                <span className="truncate">{currentFolderMeta.path}</span>
              </div>
              <div className="flex gap-1">
                <RosButton
                  size="xs"
                  pressed={viewMode === "icons"}
                  onClick={() => setViewMode("icons")}
                >
                  {isZh ? "图标" : "Icons"}
                </RosButton>
                <RosButton
                  size="xs"
                  pressed={viewMode === "details"}
                  onClick={() => setViewMode("details")}
                >
                  {isZh ? "明细" : "List"}
                </RosButton>
              </div>
            </div>

            {/* Split Tree + Sunken White File Listbox */}
            <div className="grid grid-cols-1 gap-2.5 md:grid-cols-12">
              {/* Directory Tree Pane */}
              <RosBevelWell className="min-w-0 p-2 md:col-span-4">
                <div className="mb-1.5 border-b border-[var(--ros-bevel-lo-1)] pb-1 text-[10px] font-bold text-[var(--ros-ink-muted)]">
                  {isZh ? "所有文件夹" : "ALL FOLDERS"}
                </div>
                <ul className="space-y-1 text-[11px]">
                  {FOLDERS.map((folder, idx) => {
                    const active = activeFolder === folder.key;
                    return (
                      <li key={folder.key}>
                        <button
                          type="button"
                          onClick={() => handleSelectFolder(folder.key)}
                          style={
                            active
                              ? {
                                  backgroundColor: "var(--ros-selection)",
                                  color: "var(--ros-selection-ink)",
                                  outline: "1px dotted #ffffff",
                                  outlineOffset: "-1px",
                                }
                              : undefined
                          }
                          className={`flex w-full cursor-pointer items-center gap-1.5 px-1.5 py-1 text-left font-bold ${
                            idx > 0 && idx < 3 ? "pl-4" : ""
                          }`}
                        >
                          <span className="text-[10px] opacity-75">
                            {idx === 0 ? "[-]" : "├─"}
                          </span>
                          <RosPixelGlyph kind={folder.icon} size={14} />
                          <span className="truncate">
                            {isZh ? folder.label.zh : folder.label.en}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </RosBevelWell>

              {/* File Contents Pane */}
              <RosBevelWell className="min-w-0 p-2 md:col-span-8">
                {viewMode === "icons" ? (
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {visibleFiles.map((file) => {
                      const selected = selectedFile.id === file.id;
                      return (
                        <button
                          key={file.id}
                          type="button"
                          onClick={() => setSelectedFileId(file.id)}
                          className="flex min-w-0 cursor-pointer flex-col items-center gap-1.5 p-2 text-center focus:outline-none"
                        >
                          <RosPixelGlyph kind={file.icon} size={28} />
                          <span
                            style={
                              selected
                                ? {
                                    backgroundColor: "var(--ros-selection)",
                                    color: "var(--ros-selection-ink)",
                                    outline: "1px dotted #ffffff",
                                  }
                                : { color: "var(--ros-ink)" }
                            }
                            className="max-w-full truncate px-1.5 py-0.5 text-[11px] font-bold"
                          >
                            {file.name}
                          </span>
                          <span className="text-[10px] text-[var(--ros-ink-muted)]">
                            {file.sizeKb > 0 ? `${file.sizeKb} KB` : "<DIR>"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="max-w-full overflow-x-auto">
                    <table className="w-full border-collapse text-left text-[11px]">
                      <thead>
                        <tr className="ros-bevel-raised text-[10px] font-bold text-[var(--ros-ink)]">
                          <th className="px-2 py-1">{isZh ? "名称" : "Name"}</th>
                          <th className="px-2 py-1">{isZh ? "大小" : "Size"}</th>
                          <th className="hidden px-2 py-1 sm:table-cell">{isZh ? "类型" : "Type"}</th>
                          <th className="px-2 py-1">{isZh ? "修改日期" : "Modified"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {visibleFiles.map((file) => {
                          const selected = selectedFile.id === file.id;
                          return (
                            <tr
                              key={file.id}
                              onClick={() => setSelectedFileId(file.id)}
                              style={
                                selected
                                  ? {
                                      backgroundColor: "var(--ros-selection)",
                                      color: "var(--ros-selection-ink)",
                                    }
                                  : undefined
                              }
                              className="cursor-pointer"
                            >
                              <td className="flex items-center gap-1.5 px-2 py-1 font-bold whitespace-nowrap">
                                <RosPixelGlyph kind={file.icon} size={13} />
                                <span>{file.name}</span>
                              </td>
                              <td className="px-2 py-1 whitespace-nowrap">
                                {file.sizeKb > 0 ? `${file.sizeKb} KB` : "<DIR>"}
                              </td>
                              <td className="hidden px-2 py-1 whitespace-nowrap sm:table-cell">
                                {isZh ? file.type.zh : file.type.en}
                              </td>
                              <td className="px-2 py-1 whitespace-nowrap">{file.date}</td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </RosBevelWell>
            </div>
          </div>
        </RosWindow>

        {/* Window 2: Floppy Disk & File Property Inspector */}
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
          <RosWindow
            era={era}
            icon="floppy"
            active={activeWindow === "disk"}
            title={isZh ? "SCANDISK.EXE — 磁盘与属性" : "SCANDISK.EXE — DISK & PROPERTIES"}
          >
            <div className="space-y-3" onClick={() => setActiveWindow("disk")}>
              <RosGroupBox legend={isZh ? "当前选中文件" : "Selected Object"}>
                <div className="flex items-center gap-2.5">
                  <RosPixelGlyph kind={selectedFile.icon} size={28} />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[var(--ros-ink)]">
                      {selectedFile.name}
                    </div>
                    <div className="text-[11px] text-[var(--ros-ink-muted)]">
                      {isZh ? selectedFile.type.zh : selectedFile.type.en} ·{" "}
                      {selectedFile.sizeKb > 0 ? `${selectedFile.sizeKb} KB` : "<DIR>"}
                    </div>
                  </div>
                </div>
                <p className="mt-2 text-[11px] leading-relaxed text-[var(--ros-ink-secondary)]">
                  {isZh ? selectedFile.note.zh : selectedFile.note.en}
                </p>
              </RosGroupBox>

              <RosGroupBox legend={isZh ? "3.5 软盘扇区检测 (A:\\)" : "Floppy Sector Check (A:\\)"}>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="flex items-center gap-1.5 font-bold text-[var(--ros-ink)]">
                      <span
                        style={{ backgroundColor: "var(--ros-ok)" }}
                        className="ros-led-blink inline-block h-2 w-2"
                      />
                      <span>A:\ 1.44 MB</span>
                    </span>
                    <span className="text-[var(--ros-ink-muted)]">
                      {scanDone
                        ? isZh
                          ? "0 坏道"
                          : "0 Bad Sectors"
                        : isZh
                          ? "就绪"
                          : "Ready"}
                    </span>
                  </div>
                  <RosProgressBlocks percent={diskScanPct} blocks={12} />
                  <div className="flex flex-wrap gap-2">
                    <RosButton size="sm" defaultAction onClick={handleScanDisk}>
                      {isZh ? "步进校验扇区" : "Scan Sectors"}
                    </RosButton>
                    <RosButton
                      size="sm"
                      onClick={() => handleSelectFolder("floppy")}
                    >
                      {isZh ? "浏览 A:\\" : "Browse A:\\"}
                    </RosButton>
                  </div>
                </div>
              </RosGroupBox>
            </div>
          </RosWindow>
        </div>
      </div>

      {/* Live Taskbar with Working Start Menu Popup */}
      <div className="mt-4">
        <RosTaskbar
          locale={locale}
          activeWindowTitle={currentFolderMeta.path}
          windows={[
            {
              id: "explorer",
              title: isZh ? "资源管理器" : "Explorer",
              icon: "folder",
              active: activeWindow === "explorer",
            },
            {
              id: "disk",
              title: "SCANDISK.EXE",
              icon: "floppy",
              active: activeWindow === "disk",
            },
          ]}
          onSelectWindow={(id) => setActiveWindow(id === "disk" ? "disk" : "explorer")}
          startMenuOpen={startMenuOpen}
          onToggleStartMenu={() => setStartMenuOpen((o) => !o)}
          startMenuItems={[
            {
              id: "open-root",
              icon: "computer",
              label: isZh ? "本地磁盘 C:\\" : "Local Disk C:\\",
              onClick: () => handleSelectFolder("root"),
            },
            {
              id: "open-studio",
              icon: "folder",
              label: isZh ? "打开 STUDIO 目录" : "Open STUDIO Folder",
              onClick: () => handleSelectFolder("studio"),
            },
            {
              id: "open-samples",
              icon: "cd",
              label: isZh ? "打开音频采样集" : "Open Audio Samples",
              onClick: () => handleSelectFolder("samples"),
            },
            {
              id: "open-floppy",
              icon: "floppy",
              label: isZh ? "读取 3.5 软盘 A:\\" : "Read 3.5\" Floppy A:\\",
              onClick: () => handleSelectFolder("floppy"),
            },
            {
              id: "scan-now",
              icon: "chip",
              label: isZh ? "运行磁盘扇区检测" : "Run Sector Scan",
              onClick: () => {
                handleScanDisk();
                setStartMenuOpen(false);
              },
            },
          ]}
          clockText="02:18 PM"
        />
      </div>
    </RosShell>
  );
}
