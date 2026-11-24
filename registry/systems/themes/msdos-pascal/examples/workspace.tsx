import { Copy, FileCode, Folder, HardDrive, Play, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  DosBadge,
  DosButton,
  DosFunctionKeyBar,
  DosIcon,
  DosInput,
  DosMenuBar,
  DosTabs,
  DosWindow,
  type DosLocale,
} from "../primitives";

type FileExt = "ALL" | ".PAS" | ".TPU" | ".CFG" | ".DOC";

interface DosFileEntry {
  id: string;
  name: string;
  ext: Exclude<FileExt, "ALL">;
  sizeBytes: number;
  date: string;
  attr: string;
  unitStatus: "compiled" | "modified" | "readonly";
  preview: string[];
  note: { zh: string; en: string };
}

const SRC_FILES: DosFileEntry[] = [
  {
    id: "main",
    name: "MAIN.PAS",
    ext: ".PAS",
    sizeBytes: 6420,
    date: "11-23-92",
    attr: "A---",
    unitStatus: "modified",
    preview: [
      "PROGRAM TurboBoxShell;",
      "USES Crt, Dos, BoxUI, FilePane;",
      "BEGIN InitVGA80x25; RunEventLoop; END.",
    ],
    note: {
      zh: "主入口事件循环单元，包含顶部热键菜单与 F1–F10 键盘中断分发。",
      en: "Main event-loop entry unit managing red-hotkey menus and F1-F10 key interrupts.",
    },
  },
  {
    id: "boxui",
    name: "BOXUI.PAS",
    ext: ".PAS",
    sizeBytes: 11280,
    date: "11-21-92",
    attr: "A---",
    unitStatus: "compiled",
    preview: [
      "UNIT BoxUI; INTERFACE",
      "PROCEDURE DrawDoubleFrame(X1,Y1,X2,Y2: Byte);",
      "PROCEDURE CastCellShadow(X1,Y1,X2,Y2: Byte);",
    ],
    note: {
      zh: "CP437 双线窗框与 8px 字符格硬黑阴影绘制库。",
      en: "CP437 double-line frame and 8px hard character-cell shadow rendering unit.",
    },
  },
  {
    id: "vga",
    name: "VGAPAL.TPU",
    ext: ".TPU",
    sizeBytes: 4096,
    date: "11-20-92",
    attr: "A-R-",
    unitStatus: "compiled",
    preview: [
      "TPU HEADER v5.5 · CRC32: 9A4E-12F0",
      "EXPORTED SYMBOLS: SetPalette16, WriteCell",
      "CODE SEG: 2,410 B · DATA SEG: 312 B",
    ],
    note: {
      zh: "已预编译的 16 色 VGA 调色板二进制单元（TurboBox Compiled Unit）。",
      en: "Pre-compiled 16-color VGA palette binary unit (TurboBox Compiled Unit).",
    },
  },
  {
    id: "config",
    name: "TURBO.CFG",
    ext: ".CFG",
    sizeBytes: 512,
    date: "11-18-92",
    attr: "A---",
    unitStatus: "compiled",
    preview: ["-I C:\\TURBOBOX\\INC", "-U C:\\TURBOBOX\\UNITS", "/$R+ /$S+ /M16384,0,655360"],
    note: {
      zh: "编译器全局搜索路径、堆栈大小与边界检查开关配置文件。",
      en: "Global compiler search paths, stack allocation, and range-check switches.",
    },
  },
  {
    id: "readme",
    name: "README.DOC",
    ext: ".DOC",
    sizeBytes: 3180,
    date: "11-15-92",
    attr: "--R-",
    unitStatus: "readonly",
    preview: [
      "TURBOBOX 5.5 RELEASE NOTES",
      "Requires MS-DOS 3.3+ and 512K RAM.",
      "Press F9 inside IDE to build MAIN.EXE.",
    ],
    note: {
      zh: "蓝屏编译器 5.5 发行说明与 80x25 键盘快捷键速查表。",
      en: "TurboBox 5.5 release notes and 80x25 keyboard shortcut reference manual.",
    },
  },
  {
    id: "math",
    name: "FIXED16.PAS",
    ext: ".PAS",
    sizeBytes: 5890,
    date: "11-12-92",
    attr: "A---",
    unitStatus: "modified",
    preview: [
      "UNIT Fixed16;",
      "FUNCTION MulFixed(A, B: LongInt): LongInt;",
      "{ 8086 integer math without 8087 FPU }",
    ],
    note: {
      zh: "无 8087 协处理器环境下的 16.16 定点数学运算库。",
      en: "16.16 fixed-point arithmetic unit for systems without an 8087 FPU.",
    },
  },
];

export default function MsdosPascalWorkspace({ locale = "zh" }: { locale?: DosLocale }) {
  const isZh = locale === "zh";
  const [extFilter, setExtFilter] = React.useState<FileExt>("ALL");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState("main");
  const [buildQueue, setBuildQueue] = React.useState<string[]>(["MAIN.PAS", "BOXUI.PAS"]);
  const [actionLog, setActionLog] = React.useState(
    isZh
      ? "左侧选择源文件，按 F5 加入编译队列或使用上方过滤器测试空目录恢复。"
      : "Select a file on the left, press F5 to queue for build, or filter to inspect empty-state recovery."
  );

  React.useEffect(() => {
    setActionLog(
      isZh
        ? "左侧选择源文件，按 F5 加入编译队列或使用上方过滤器测试空目录恢复。"
        : "Select a file on the left, press F5 to queue for build, or filter to inspect empty-state recovery."
    );
  }, [isZh]);

  const filteredFiles = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    return SRC_FILES.filter((f) => {
      const extOk = extFilter === "ALL" || f.ext === extFilter;
      const queryOk =
        q.length === 0 ||
        f.name.toLowerCase().includes(q) ||
        f.note.zh.toLowerCase().includes(q) ||
        f.note.en.toLowerCase().includes(q);
      return extOk && queryOk;
    });
  }, [extFilter, query]);

  const selectedFile = filteredFiles.find((f) => f.id === selectedId) ?? filteredFiles[0] ?? null;

  const totalBytes = filteredFiles.reduce((acc, f) => acc + f.sizeBytes, 0);

  const resetFilters = () => {
    setExtFilter("ALL");
    setQuery("");
    setSelectedId("main");
    setActionLog(
      isZh ? "已恢复全部目录项（6 个文件）。" : "RESTORED FULL DIRECTORY LISTING (6 FILES)."
    );
  };

  const enqueueSelected = () => {
    if (!selectedFile) return;
    if (buildQueue.includes(selectedFile.name)) {
      setActionLog(
        isZh
          ? `${selectedFile.name} 已在右侧编译队列中。`
          : `${selectedFile.name} IS ALREADY IN BUILD QUEUE.`
      );
      return;
    }
    setBuildQueue((prev) => [...prev, selectedFile.name]);
    setActionLog(
      isZh
        ? `已复制 ${selectedFile.name} -> C:\\TURBOBOX\\BUILD\\`
        : `QUEUED ${selectedFile.name} -> C:\\TURBOBOX\\BUILD\\`
    );
  };

  return (
    <div className="dos-root flex min-h-full w-full flex-col overflow-x-hidden">
      <DosMenuBar
        activeId="left"
        items={[
          { id: "left", hotkey: "L", label: isZh ? "Left 左栏" : "Left" },
          { id: "files", hotkey: "F", label: isZh ? "Files 文件" : "Files" },
          { id: "commands", hotkey: "C", label: isZh ? "Commands 指令" : "Commands" },
          { id: "options", hotkey: "O", label: isZh ? "Options 选项" : "Options" },
          { id: "right", hotkey: "R", label: isZh ? "Right 右栏" : "Right" },
        ]}
        rightSlot={<span>COMMANDER · C:\TURBOBOX</span>}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 sm:px-6">
        {/* Search & Filter Toolbar */}
        <DosWindow
          title={isZh ? "路径检索与后缀过滤 · NC 5.5" : "DIRECTORY FILTER & EXTENSION MASK"}
          windowIndex={1}
          statusRight={`${filteredFiles.length} / ${SRC_FILES.length}`}
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 flex-1">
              <DosTabs
                activeId={extFilter}
                onChange={(id) => setExtFilter(id as FileExt)}
                items={[
                  {
                    id: "ALL",
                    label: isZh ? "全部 *.*" : "ALL *.*",
                    badge: String(SRC_FILES.length),
                  },
                  { id: ".PAS", label: ".PAS" },
                  { id: ".TPU", label: ".TPU" },
                  { id: ".CFG", label: ".CFG" },
                  { id: ".DOC", label: ".DOC" },
                ]}
              />
            </div>
            <div className="flex min-w-0 flex-col gap-2 sm:flex-row sm:items-end">
              <div className="min-w-0 sm:w-56">
                <DosInput
                  label={isZh ? "文件名掩码检索" : "FILENAME MASK"}
                  placeholder={
                    isZh ? "例如 MAIN 或输入 ZZZ 测试空态" : "e.g. MAIN or ZZZ for empty"
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <DosButton variant="default" size="sm" onClick={() => setQuery("NOTFOUND.PAS")}>
                <DosIcon icon={Search} size="xs" />
                <span>{isZh ? "模拟空目录" : "Test Empty"}</span>
              </DosButton>
            </div>
          </div>
        </DosWindow>

        {/* Authentic Dual-Pane Commander Layout */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Pane: Source Directory Listing */}
          <div className="min-w-0 lg:col-span-7">
            <DosWindow
              title="C:\TURBOBOX\SRC\"
              windowIndex={2}
              statusRight={`${totalBytes.toLocaleString()} B`}
            >
              {filteredFiles.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--dos-bg-deep)",
                    borderColor: "var(--dos-border)",
                  }}
                  className="dos-mono flex flex-col items-center justify-center gap-3 border-2 border-dashed px-4 py-10 text-center"
                >
                  <DosIcon icon={Folder} size="lg" className="text-[var(--dos-yellow-ink)]" />
                  <div className="text-sm font-bold text-[var(--dos-yellow-ink)]">
                    {isZh
                      ? "目录 C:\\TURBOBOX\\SRC\\ 无匹配文件"
                      : "NO MATCHING FILES IN C:\\TURBOBOX\\SRC\\"}
                  </div>
                  <p className="max-w-md text-xs text-[var(--dos-ink-muted)]">
                    {isZh
                      ? `当前掩码 "${query || extFilter}" 返回 0 条目录记录。请重置过滤条件以恢复工程源码树。`
                      : `Active mask "${query || extFilter}" matched 0 entries. Reset filters to restore the project tree.`}
                  </p>
                  <div className="flex flex-wrap justify-center gap-2 pt-1">
                    <DosButton variant="primary" size="sm" onClick={resetFilters}>
                      <DosIcon icon={RotateCcw} size="xs" />
                      <span>{isZh ? "一键重置目录过滤" : "Reset Directory Filter"}</span>
                    </DosButton>
                  </div>
                </div>
              ) : (
                <div className="min-w-0 overflow-x-auto">
                  <table className="dos-mono w-full min-w-[320px] border-collapse text-left text-xs">
                    <thead>
                      <tr
                        style={{ borderColor: "var(--dos-border)" }}
                        className="border-b-2 text-[var(--dos-yellow-ink)]"
                      >
                        <th className="py-1.5 pr-2 font-bold">{isZh ? "文件名" : "NAME"}</th>
                        <th className="py-1.5 pr-2 font-bold">{isZh ? "大小" : "SIZE"}</th>
                        <th className="hidden py-1.5 pr-2 font-bold sm:table-cell">
                          {isZh ? "日期" : "DATE"}
                        </th>
                        <th className="py-1.5 font-bold">{isZh ? "状态" : "STATE"}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredFiles.map((file) => {
                        const isSelected = selectedFile?.id === file.id;
                        return (
                          <tr
                            key={file.id}
                            onClick={() => setSelectedId(file.id)}
                            style={{
                              backgroundColor: isSelected
                                ? "var(--dos-bg-selection)"
                                : "transparent",
                              color: isSelected ? "var(--dos-on-selection)" : "var(--dos-ink)",
                            }}
                            className="cursor-pointer border-b border-[var(--dos-rule)]"
                          >
                            <td className="py-2 pr-2 font-bold">
                              <button
                                type="button"
                                onClick={() => setSelectedId(file.id)}
                                className="inline-flex cursor-pointer items-center gap-1.5 text-left focus-visible:outline-2 focus-visible:outline-[var(--dos-yellow)]"
                              >
                                <DosIcon icon={FileCode} size="xs" />
                                <span>{file.name}</span>
                              </button>
                            </td>
                            <td className="py-2 pr-2 tabular-nums">
                              {file.sizeBytes.toLocaleString()}
                            </td>
                            <td className="hidden py-2 pr-2 tabular-nums sm:table-cell">
                              {file.date}
                            </td>
                            <td className="py-2 uppercase">
                              {file.unitStatus === "modified"
                                ? isZh
                                  ? "已改"
                                  : "MOD"
                                : file.unitStatus === "readonly"
                                  ? "R/O"
                                  : "OK"}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              )}

              <div
                style={{ borderColor: "var(--dos-rule)" }}
                className="dos-mono mt-3 flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px] text-[var(--dos-ink-muted)]"
              >
                <span>{actionLog}</span>
                <span>
                  {filteredFiles.length} {isZh ? "项" : "ITEMS"}
                </span>
              </div>
            </DosWindow>
          </div>

          {/* Right Pane: File Header Inspector & Build Queue */}
          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <DosWindow
              title={
                selectedFile
                  ? `VIEW: ${selectedFile.name}`
                  : isZh
                    ? "文件预览器 · 空闲"
                    : "FILE INSPECTOR · IDLE"
              }
              windowIndex={3}
              statusRight={selectedFile ? selectedFile.attr : "----"}
            >
              {selectedFile ? (
                <div className="space-y-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <DosBadge tone="yellow">{selectedFile.ext}</DosBadge>
                    <span className="dos-mono text-[11px] text-[var(--dos-ink-muted)]">
                      {selectedFile.sizeBytes.toLocaleString()} BYTES · {selectedFile.date}
                    </span>
                  </div>

                  <p className="dos-mono text-xs leading-relaxed text-[var(--dos-ink-secondary)]">
                    {isZh ? selectedFile.note.zh : selectedFile.note.en}
                  </p>

                  <div
                    style={{
                      backgroundColor: "var(--dos-bg-deep)",
                      borderColor: "var(--dos-border)",
                    }}
                    className="dos-mono overflow-x-auto border p-2.5 text-[11px] leading-5"
                  >
                    {selectedFile.preview.map((line) => (
                      <div key={line} className="whitespace-pre">
                        {line}
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <DosButton variant="primary" size="sm" hotkey="F5" onClick={enqueueSelected}>
                      <DosIcon icon={Copy} size="xs" />
                      <span>{isZh ? "推入编译队列" : "Queue to Build"}</span>
                    </DosButton>
                    <DosButton
                      variant="default"
                      size="sm"
                      hotkey="F9"
                      onClick={() =>
                        setActionLog(
                          isZh
                            ? `编译检查 ${selectedFile.name}：0 语法错误。`
                            : `SYNTAX CHECK ${selectedFile.name}: 0 ERRORS.`
                        )
                      }
                    >
                      <DosIcon icon={Play} size="xs" />
                      <span>{isZh ? "校验语法" : "Check Unit"}</span>
                    </DosButton>
                  </div>
                </div>
              ) : (
                <div className="dos-mono py-6 text-center text-xs text-[var(--dos-ink-muted)]">
                  {isZh
                    ? "当前未选中文件。请在左栏恢复目录列表。"
                    : "No active selection. Restore the left pane listing to inspect headers."}
                </div>
              )}
            </DosWindow>

            <DosWindow
              title="C:\TURBOBOX\BUILD\"
              variant="dialog"
              windowIndex={4}
              statusRight={`${buildQueue.length} UNITS`}
            >
              <div className="space-y-3">
                <div className="dos-mono flex items-center gap-2 text-xs font-bold">
                  <DosIcon icon={HardDrive} size="xs" />
                  <span>{isZh ? "待链接单元队列" : "LINK QUEUE MANIFEST"}</span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {buildQueue.map((unit) => (
                    <span
                      key={unit}
                      style={{
                        backgroundColor: "var(--dos-bg-dialog-muted)",
                        borderColor: "var(--dos-border-dark)",
                      }}
                      className="dos-mono border px-2 py-0.5 text-[11px] font-bold"
                    >
                      {unit}
                    </span>
                  ))}
                </div>
                <div className="flex flex-wrap justify-between gap-2 pt-1">
                  <DosButton
                    variant="dialog"
                    size="sm"
                    onClick={() => {
                      setBuildQueue(["MAIN.PAS"]);
                      setActionLog(
                        isZh ? "已清空附加队列，仅保留 MAIN.PAS。" : "QUEUE RESET TO MAIN.PAS."
                      );
                    }}
                  >
                    {isZh ? "清空队列" : "Trim Queue"}
                  </DosButton>
                  <DosButton
                    variant="primary"
                    size="sm"
                    onClick={() =>
                      setActionLog(
                        isZh
                          ? `已打包 ${buildQueue.length} 个单元 -> TURBOBOX.EXE (18,420 B)`
                          : `LINKED ${buildQueue.length} UNITS -> TURBOBOX.EXE (18,420 B)`
                      )
                    }
                  >
                    {isZh ? "生成 EXE" : "Build EXE"}
                  </DosButton>
                </div>
              </div>
            </DosWindow>
          </div>
        </div>
      </main>

      <DosFunctionKeyBar
        keys={[
          { id: "f1", keyCode: "F1", label: isZh ? "Help 帮助" : "Help" },
          { id: "f5", keyCode: "F5", label: isZh ? "Copy 入队" : "Copy" },
          { id: "f8", keyCode: "F8", label: isZh ? "Reset 重置" : "Reset" },
          { id: "f9", keyCode: "F9", label: isZh ? "Run 校验" : "Run" },
          { id: "f10", keyCode: "F10", label: isZh ? "Menu 菜单" : "Menu" },
        ]}
        onTrigger={(id) => {
          if (id === "f5") enqueueSelected();
          if (id === "f8") resetFilters();
        }}
        rightStatus="C:\TURBOBOX\SRC>"
      />
    </div>
  );
}
