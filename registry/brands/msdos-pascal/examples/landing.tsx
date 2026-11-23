import { Cpu, FileCode, Folder, HardDrive, Play, Printer, Terminal } from "lucide-react";
import * as React from "react";
import {
  DosBadge,
  DosButton,
  DosFunctionKeyBar,
  DosIcon,
  DosLogoMark,
  DosMenuBar,
  DosProgressBar,
  DosWindow,
  type DosLocale,
} from "../primitives";

interface SampleProgram {
  id: string;
  filename: string;
  bytes: string;
  lines: number;
  summary: { zh: string; en: string };
  output: string[];
  code: Array<{ num: string; kw?: string; rest: string; highlight?: string }>;
}

const PROGRAMS: SampleProgram[] = [
  {
    id: "hello",
    filename: "HELLO.PAS",
    bytes: "4,820 B",
    lines: 42,
    summary: {
      zh: "零延迟 16 位控制台引导示例，直接写入 VGA 0B800h 文本显存。",
      en: "Zero-latency 16-bit console routine writing directly to VGA 0B800h text memory.",
    },
    output: [
      "C:\\TURBOBOX> HELLO.EXE",
      "TurboBox 5.5 Runtime Ready [612K Free]",
      "VGA 80x25 Color Text Buffer Initialized.",
      "Exit code: 0 (0.04s)",
    ],
    code: [
      { num: "01", kw: "PROGRAM", rest: " TurboBoxBanner;" },
      { num: "02", kw: "USES", rest: " Crt, Dos;" },
      { num: "03", kw: "CONST", rest: " AppVer = ", highlight: "'TurboBox 5.5'" },
      { num: "04", kw: "BEGIN", rest: "" },
      { num: "05", rest: "  TextBackground(Blue); ClrScr;" },
      { num: "06", rest: "  WriteLn(", highlight: "'Ready on C:\\TURBOBOX'" },
      { num: "07", kw: "END.", rest: "" },
    ],
  },
  {
    id: "graph",
    filename: "GRAPH16.PAS",
    bytes: "7,140 B",
    lines: 88,
    summary: {
      zh: "双线边框与字符栅格投影绘制模块，复现经典 DOS 对话框渲染管线。",
      en: "Double-line box drawing and character-cell shadow routine for classic DOS dialogs.",
    },
    output: [
      "C:\\TURBOBOX> GRAPH16.EXE",
      "Drawing CP437 Double Frame (12,4)-(68,18)...",
      "Shadow Mask Applied: Offset (+2,+1) Attr 07h",
      "Exit code: 0 (0.07s)",
    ],
    code: [
      { num: "01", kw: "UNIT", rest: " BoxFrame16;" },
      { num: "02", kw: "PROCEDURE", rest: " DrawShadowBox(x1, y1, x2, y2: Byte);" },
      { num: "03", kw: "BEGIN", rest: "" },
      { num: "04", rest: "  FillCell(x1+2, y1+1, ", highlight: "$00 {Black Shadow}" },
      { num: "05", rest: "  FrameDouble(x1, y1, x2, y2, White);" },
      { num: "06", rest: "  CenterTitle(", highlight: "'DIALOG.PAS [2]'" },
      { num: "07", kw: "END;", rest: "" },
    ],
  },
  {
    id: "sort",
    filename: "QSORT.PAS",
    bytes: "6,290 B",
    lines: 64,
    summary: {
      zh: "常规内存 640K 限制下的原地快速排序基准测试，无外部堆碎片。",
      en: "In-place quicksort benchmark engineered for 640K conventional RAM with zero heap fragmentation.",
    },
    output: [
      "C:\\TURBOBOX> QSORT.EXE /N=4096",
      "Sorting 4,096 16-bit integers in-place...",
      "Comparisons: 51,842 · Swaps: 14,120",
      "Verified Ascending. Exit code: 0 (0.11s)",
    ],
    code: [
      { num: "01", kw: "PROGRAM", rest: " QuickSort8086;" },
      { num: "02", kw: "TYPE", rest: " TBuffer = ", highlight: "ARRAY[1..4096] OF Integer;" },
      { num: "03", kw: "PROCEDURE", rest: " Partition(Lo, Hi: Word);" },
      { num: "04", kw: "VAR", rest: " Pivot, Temp: Integer;" },
      { num: "05", kw: "BEGIN", rest: "" },
      { num: "06", rest: "  Pivot := Buf[(Lo + Hi) ", highlight: "SHR 1];" },
      { num: "07", kw: "END;", rest: "" },
    ],
  },
];

export default function MsdosPascalLanding({ locale = "zh" }: { locale?: DosLocale }) {
  const isZh = locale === "zh";
  const [activeMenu, setActiveMenu] = React.useState("file");
  const [selectedId, setSelectedId] = React.useState("hello");
  const [showCompileDialog, setShowCompileDialog] = React.useState(true);
  const [compiling, setCompiling] = React.useState(false);
  const [compileCount, setCompileCount] = React.useState(1);

  const activeProg = PROGRAMS.find((p) => p.id === selectedId) ?? PROGRAMS[0];

  const handleCompileRun = () => {
    setCompiling(true);
    setShowCompileDialog(true);
    window.setTimeout(() => {
      setCompiling(false);
      setCompileCount((c) => c + 1);
    }, 650);
  };

  return (
    <div className="dos-root flex min-h-full w-full flex-col overflow-x-hidden">
      <DosMenuBar
        activeId={activeMenu}
        onSelect={setActiveMenu}
        items={[
          { id: "file", hotkey: "F", label: isZh ? "File 文件" : "File" },
          { id: "edit", hotkey: "E", label: isZh ? "Edit 编辑" : "Edit" },
          { id: "search", hotkey: "S", label: isZh ? "Search 查找" : "Search" },
          { id: "run", hotkey: "R", label: isZh ? "Run 运行" : "Run" },
          { id: "compile", hotkey: "C", label: isZh ? "Compile 编译" : "Compile" },
          { id: "options", hotkey: "O", label: isZh ? "Options 选项" : "Options" },
          { id: "help", hotkey: "H", label: isZh ? "Help 帮助" : "Help" },
        ]}
        rightSlot={<span>C:\TURBOBOX\55</span>}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-6 px-4 py-6 sm:px-6">
        {/* Hero Double-Line IDE Overview */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <DosWindow
              title={isZh ? "蓝屏编译器 5.5 · TURBOBOX IDE" : "TURBOBOX 5.5 · PASCAL WORKBENCH"}
              windowIndex={1}
              statusRight="16-BIT REAL"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center gap-3">
                  <DosLogoMark className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <div className="dos-mono text-[11px] font-bold tracking-[0.12em] text-[var(--dos-cyan)] uppercase">
                      {isZh
                        ? "MS-DOS 文本界面美学运动 · TN-BRAND-077"
                        : "MS-DOS TEXT-MODE WORKBENCH · TN-BRAND-077"}
                    </div>
                    <h1 className="dos-mono text-xl font-bold tracking-[0.02em] sm:text-2xl">
                      {isZh ? "蓝屏编译器 5.5 (TurboBox)" : "TurboBox 5.5 Pascal IDE"}
                    </h1>
                  </div>
                </div>

                <p className="dos-mono text-xs leading-relaxed text-[var(--dos-ink-secondary)]">
                  {isZh
                    ? "纯粹 80×25 VGA 钴蓝字符画布、双线边框、红字热键菜单与 8px 硬黑字符投影。无需鼠标即可在 640K 常规内存中完成编辑、编译、单步调试与针式折叠纸输出。"
                    : "Pure 80x25 VGA cobalt text canvas, double-line frames, red-accelerator menus, and hard 8px cell shadows. Edit, compile, debug, and print fanfold listings inside 640K conventional RAM."}
                </p>

                {/* Program Switcher */}
                <div className="flex flex-wrap items-center gap-2">
                  {PROGRAMS.map((prog) => {
                    const active = prog.id === activeProg.id;
                    return (
                      <button
                        key={prog.id}
                        type="button"
                        onClick={() => setSelectedId(prog.id)}
                        style={{
                          backgroundColor: active
                            ? "var(--dos-bg-selection)"
                            : "var(--dos-bg-deep)",
                          color: active ? "var(--dos-on-selection)" : "var(--dos-ink)",
                          borderColor: active ? "var(--dos-border-dark)" : "var(--dos-border)",
                        }}
                        className="dos-mono cursor-pointer border-2 px-2.5 py-1 text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dos-yellow)]"
                      >
                        {prog.filename}
                      </button>
                    );
                  })}
                </div>

                {/* Live Syntax Window */}
                <div
                  style={{
                    backgroundColor: "var(--dos-bg-deep)",
                    borderColor: "var(--dos-border)",
                  }}
                  className="dos-mono overflow-x-auto border-2 p-3 text-xs leading-6"
                >
                  <div className="mb-2 flex items-center justify-between gap-2 border-b border-[var(--dos-rule)] pb-1 text-[11px] text-[var(--dos-ink-muted)]">
                    <span>C:\TURBOBOX\SRC\{activeProg.filename}</span>
                    <span>
                      {activeProg.lines} {isZh ? "行" : "LINES"} · {activeProg.bytes}
                    </span>
                  </div>
                  {activeProg.code.map((line) => (
                    <div key={line.num} className="whitespace-pre">
                      <span className="mr-3 text-[var(--dos-cyan)]">{line.num}</span>
                      {line.kw ? (
                        <span className="font-bold text-[var(--dos-yellow-ink)]">{line.kw}</span>
                      ) : null}
                      <span>{line.rest}</span>
                      {line.highlight ? (
                        <span className="font-bold text-[var(--dos-green)]">{line.highlight}</span>
                      ) : null}
                    </div>
                  ))}
                  <div className="mt-1 flex items-center text-[var(--dos-ink-muted)]">
                    <span className="mr-3 text-[var(--dos-cyan)]">08</span>
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: "var(--dos-yellow-ink)" }}
                      className="dos-cursor-blink inline-block h-3.5 w-2"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <DosButton
                    variant="primary"
                    hotkey="F9"
                    loading={compiling}
                    onClick={handleCompileRun}
                  >
                    {isZh ? "编译并运行" : "Compile & Run"}
                  </DosButton>
                  <DosButton variant="default" onClick={() => setShowCompileDialog((v) => !v)}>
                    {showCompileDialog
                      ? isZh
                        ? "隐藏青色结果弹窗"
                        : "Hide Cyan Dialog"
                      : isZh
                        ? "呼出编译弹窗"
                        : "Show Compile Dialog"}
                  </DosButton>
                </div>
              </div>
            </DosWindow>
          </div>

          {/* Right Column: Overlapping Cyan Compile Dialog + System Spec Plaque */}
          <div className="flex min-w-0 flex-col gap-6 lg:col-span-5">
            {showCompileDialog ? (
              <DosWindow
                title={isZh ? "编译输出弹窗 · COMPILE" : "COMPILE DIALOG · STATUS"}
                variant="dialog"
                windowIndex={2}
                onClose={() => setShowCompileDialog(false)}
              >
                <div className="space-y-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-bold">
                    <span>
                      {isZh ? "目标文件：" : "TARGET:"} {activeProg.filename}
                    </span>
                    <DosBadge tone="green">
                      {compiling
                        ? isZh
                          ? "链接中"
                          : "LINKING"
                        : isZh
                          ? `第 ${compileCount} 次通过`
                          : `PASS #${compileCount}`}
                    </DosBadge>
                  </div>

                  <DosProgressBar
                    onDialog
                    value={compiling ? 48 : 100}
                    label={isZh ? "16-BIT 机器码生成" : "16-BIT CODEGEN"}
                  />

                  <div
                    style={{
                      backgroundColor: "var(--dos-bg-dialog-muted)",
                      borderColor: "var(--dos-border-dark)",
                    }}
                    className="dos-mono space-y-1 border p-2.5 text-[11px] leading-5"
                  >
                    {activeProg.output.map((row) => (
                      <div key={row} className="truncate">
                        {row}
                      </div>
                    ))}
                  </div>

                  <p className="dos-mono text-[11px] text-[var(--dos-ink-on-dialog-muted)]">
                    {isZh ? activeProg.summary.zh : activeProg.summary.en}
                  </p>

                  <div className="flex flex-wrap justify-end gap-2">
                    <DosButton variant="primary" size="sm" onClick={handleCompileRun}>
                      <DosIcon icon={Play} size="xs" />
                      <span>{isZh ? "重新编译" : "Re-Run"}</span>
                    </DosButton>
                    <DosButton
                      variant="dialog"
                      size="sm"
                      onClick={() => setShowCompileDialog(false)}
                    >
                      {isZh ? "关闭 [ESC]" : "Close [ESC]"}
                    </DosButton>
                  </div>
                </div>
              </DosWindow>
            ) : (
              <DosWindow title={isZh ? "DOS 控制台输出" : "DOS CONSOLE OUTPUT"} windowIndex={2}>
                <div className="space-y-2 text-xs">
                  <p className="text-[var(--dos-ink-muted)]">
                    {isZh
                      ? "青色编译对话框已最小化。随时按 F9 重新编译当前 Pascal 源文件。"
                      : "Cyan compile dialog hidden. Press F9 anytime to recompile the active unit."}
                  </p>
                  <DosButton variant="primary" size="sm" hotkey="F9" onClick={handleCompileRun}>
                    {isZh ? "重新呼出编译窗" : "Reopen Compile Dialog"}
                  </DosButton>
                </div>
              </DosWindow>
            )}

            <DosWindow
              title={isZh ? "常规内存与驱动器映射" : "CONVENTIONAL RAM & DRIVES"}
              windowIndex={3}
            >
              <div className="dos-mono grid grid-cols-2 gap-3 text-xs">
                {[
                  { k: isZh ? "可用常规内存" : "FREE RAM", v: "612 KB / 640 KB" },
                  { k: isZh ? "代码缓存" : "EMS CACHE", v: "1,024 KB" },
                  { k: isZh ? "目标架构" : "CPU TARGET", v: "80286 / REAL" },
                  {
                    k: isZh ? "打印纸模式" : "LIGHT THEME",
                    v: isZh ? "针式折叠纸" : "IBM FANFOLD",
                  },
                ].map((stat) => (
                  <div
                    key={stat.k}
                    style={{
                      backgroundColor: "var(--dos-bg-deep)",
                      borderColor: "var(--dos-rule)",
                    }}
                    className="min-w-0 border p-2.5"
                  >
                    <div className="text-[10px] text-[var(--dos-ink-muted)]">{stat.k}</div>
                    <div className="mt-1 truncate font-bold text-[var(--dos-yellow-ink)]">
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>
            </DosWindow>
          </div>
        </div>

        {/* 3 Core Architectural Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {[
            {
              icon: Folder,
              code: "NC-01",
              title: isZh ? "双栏键盘指挥官" : "Dual-Pane Commander",
              body: isZh
                ? "左右对称蓝底目录窗，按后缀即时筛选源码与 .TPU 编译产物，空目录自动提供复位恢复。"
                : "Symmetric cobalt directory panes with instant extension filtering, byte counters, and zero-result recovery.",
            },
            {
              icon: Cpu,
              code: "TP-02",
              title: isZh ? "单遍 16 位极速编译" : "Single-Pass 16-Bit Compiler",
              body: isZh
                ? "无需外部构建守护进程：内存直接生成可执行 .EXE，实时刷新寄存器与堆栈监视列表。"
                : "Zero external build daemons: compiles straight to .EXE in memory with live watch-variable stepping.",
            },
            {
              icon: Printer,
              code: "PR-03",
              title: isZh ? "针式连续纸浅色主题" : "Dot-Matrix Fanfold Light Mode",
              body: isZh
                ? "切换浅色模式即刻呈现复古 IBM 连续折叠打印纸（#f2f4f0）配钴蓝墨水，兼顾日间高对比阅读。"
                : "Light Mode renders vintage IBM continuous fanfold paper (#f2f4f0) with cobalt ribbon ink for daylight clarity.",
            },
          ].map((pillar, index) => (
            <DosWindow key={pillar.code} title={pillar.title} windowIndex={index + 4}>
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <DosIcon icon={pillar.icon} size="md" className="text-[var(--dos-yellow-ink)]" />
                  <DosBadge tone="info">{pillar.code}</DosBadge>
                </div>
                <p className="dos-mono text-xs leading-relaxed text-[var(--dos-ink-secondary)]">
                  {pillar.body}
                </p>
              </div>
            </DosWindow>
          ))}
        </div>

        {/* Bottom Command Spec Strip */}
        <div
          style={{
            borderColor: "var(--dos-border)",
            backgroundColor: "var(--dos-bg-deep)",
          }}
          className="dos-mono flex flex-wrap items-center justify-between gap-3 border-2 px-4 py-3 text-xs"
        >
          <div className="flex items-center gap-2">
            <DosIcon icon={Terminal} size="sm" className="text-[var(--dos-cyan)]" />
            <span>
              {isZh
                ? "TurboBox 5.5 洁净室复刻 · 支持深色 VGA 钴蓝与浅色针式折叠纸双态切换"
                : "TurboBox 5.5 Clean-Room Study · Dual VGA Cobalt Dark & IBM Fanfold Light Modes"}
            </span>
          </div>
          <div className="flex items-center gap-2 text-[var(--dos-ink-muted)]">
            <DosIcon icon={HardDrive} size="xs" />
            <DosIcon icon={FileCode} size="xs" />
            <span>C:\TURBOBOX\BIN\TB55.EXE</span>
          </div>
        </div>
      </main>

      <DosFunctionKeyBar
        keys={[
          { id: "f1", keyCode: "F1", label: isZh ? "Help 帮助" : "Help" },
          { id: "f2", keyCode: "F2", label: isZh ? "Save 保存" : "Save" },
          { id: "f3", keyCode: "F3", label: isZh ? "Open 打开" : "Open" },
          { id: "f9", keyCode: "F9", label: isZh ? "Run 运行" : "Run" },
          { id: "f10", keyCode: "F10", label: isZh ? "Menu 菜单" : "Menu" },
        ]}
        onTrigger={(id) => {
          if (id === "f9") handleCompileRun();
          if (id === "f1") setShowCompileDialog(true);
        }}
        rightStatus="MEM 612K · DOS 5.0"
      />
    </div>
  );
}
