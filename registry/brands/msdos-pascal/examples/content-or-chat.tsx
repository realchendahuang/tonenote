import { Bug, HelpCircle, Play, RotateCcw, Save, Terminal } from "lucide-react";
import * as React from "react";
import {
  DosBadge,
  DosButton,
  DosFunctionKeyBar,
  DosIcon,
  DosMenuBar,
  DosProgressBar,
  DosTabs,
  DosWindow,
  type DosLocale,
} from "../primitives";

interface DebugProgram {
  id: string;
  file: string;
  lines: Array<{ no: number; keyword?: string; text: string; comment?: string }>;
  steps: Array<{
    line: number;
    watch: Array<{ name: string; value: string; type: string }>;
    consoleOut: string;
  }>;
}

const DEBUG_PROGRAMS: DebugProgram[] = [
  {
    id: "fib",
    file: "FIBSTEP.PAS",
    lines: [
      { no: 1, keyword: "PROGRAM", text: " FibSeries;" },
      { no: 2, keyword: "VAR", text: " i, a, b, next: Integer;" },
      { no: 3, keyword: "BEGIN", text: "" },
      { no: 4, text: "  a := 0; b := 1;", comment: " { seed }" },
      { no: 5, keyword: "  FOR", text: " i := 1 TO 5 DO BEGIN" },
      { no: 6, text: "    next := a + b; a := b; b := next;" },
      { no: 7, text: "    WriteLn('F(', i, ') = ', a);" },
      { no: 8, keyword: "  END;", text: "" },
      { no: 9, keyword: "END.", text: "" },
    ],
    steps: [
      {
        line: 4,
        watch: [
          { name: "i", value: "0", type: "Integer" },
          { name: "a", value: "0", type: "Integer" },
          { name: "b", value: "1", type: "Integer" },
          { name: "HeapFree", value: "612,480", type: "LongInt" },
        ],
        consoleOut: "BREAKPOINT INIT -> Line 4 (seed registers)",
      },
      {
        line: 6,
        watch: [
          { name: "i", value: "1", type: "Integer" },
          { name: "a", value: "1", type: "Integer" },
          { name: "b", value: "1", type: "Integer" },
          { name: "HeapFree", value: "612,480", type: "LongInt" },
        ],
        consoleOut: "F(1) = 1 · AX=0001h BX=0001h",
      },
      {
        line: 7,
        watch: [
          { name: "i", value: "2", type: "Integer" },
          { name: "a", value: "1", type: "Integer" },
          { name: "b", value: "2", type: "Integer" },
          { name: "HeapFree", value: "612,480", type: "LongInt" },
        ],
        consoleOut: "F(2) = 1 · Written to STDOUT (CON)",
      },
      {
        line: 8,
        watch: [
          { name: "i", value: "5", type: "Integer" },
          { name: "a", value: "5", type: "Integer" },
          { name: "b", value: "8", type: "Integer" },
          { name: "HeapFree", value: "612,480", type: "LongInt" },
        ],
        consoleOut: "F(5) = 5 · Loop Halted Cleanly (0 Errors)",
      },
    ],
  },
  {
    id: "vga",
    file: "PALETTE.PAS",
    lines: [
      { no: 1, keyword: "PROGRAM", text: " VgaPaletteCheck;" },
      { no: 2, keyword: "VAR", text: " attr, row: Byte;" },
      { no: 3, keyword: "BEGIN", text: "" },
      { no: 4, text: "  attr := $1F;", comment: " { White on Blue }" },
      { no: 5, text: "  row := 12; PokeCell(0, row, attr);" },
      { no: 6, text: "  attr := $30;", comment: " { Black on Cyan }" },
      { no: 7, text: "  WriteLn('Dialog Attr Ready');" },
      { no: 8, keyword: "END.", text: "" },
    ],
    steps: [
      {
        line: 4,
        watch: [
          { name: "attr", value: "$1F (Blue/Wht)", type: "Byte" },
          { name: "row", value: "0", type: "Byte" },
          { name: "VideoSeg", value: "$B800", type: "Word" },
          { name: "HeapFree", value: "610,912", type: "LongInt" },
        ],
        consoleOut: "Loaded VGA Attribute $1F (#0000AA / #FFFFFF)",
      },
      {
        line: 5,
        watch: [
          { name: "attr", value: "$1F (Blue/Wht)", type: "Byte" },
          { name: "row", value: "12", type: "Byte" },
          { name: "VideoSeg", value: "$B800", type: "Word" },
          { name: "HeapFree", value: "610,912", type: "LongInt" },
        ],
        consoleOut: "PokeCell(0, 12) -> 80x25 Text Framebuffer OK",
      },
      {
        line: 7,
        watch: [
          { name: "attr", value: "$30 (Cyan/Blk)", type: "Byte" },
          { name: "row", value: "12", type: "Byte" },
          { name: "VideoSeg", value: "$B800", type: "Word" },
          { name: "HeapFree", value: "610,912", type: "LongInt" },
        ],
        consoleOut: "Dialog Attr $30 (#00AAAA / #000000) Verified",
      },
    ],
  },
];

export default function MsdosPascalContentOrChat({ locale = "zh" }: { locale?: DosLocale }) {
  const isZh = locale === "zh";
  const [progId, setProgId] = React.useState("fib");
  const [stepIdx, setStepIdx] = React.useState(0);
  const [breakpoints, setBreakpoints] = React.useState<number[]>([4, 6]);
  const [showHelpDialog, setShowHelpDialog] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  const activeProg = DEBUG_PROGRAMS.find((p) => p.id === progId) ?? DEBUG_PROGRAMS[0];
  const safeStep = activeProg.steps[Math.min(stepIdx, activeProg.steps.length - 1)];

  const toggleBreakpoint = (lineNo: number) => {
    setBreakpoints((prev) =>
      prev.includes(lineNo) ? prev.filter((n) => n !== lineNo) : [...prev, lineNo]
    );
  };

  const handleStep = () => {
    setStepIdx((prev) => (prev + 1) % activeProg.steps.length);
  };

  const handleSave = () => {
    setSavedNotice(true);
    window.setTimeout(() => setSavedNotice(false), 1800);
  };

  return (
    <div className="dos-root flex min-h-full w-full flex-col overflow-x-hidden">
      <DosMenuBar
        activeId="debug"
        items={[
          { id: "file", hotkey: "F", label: isZh ? "File 文件" : "File" },
          { id: "edit", hotkey: "E", label: isZh ? "Edit 编辑" : "Edit" },
          { id: "run", hotkey: "R", label: isZh ? "Run 运行" : "Run" },
          { id: "compile", hotkey: "C", label: isZh ? "Compile 编译" : "Compile" },
          { id: "debug", hotkey: "D", label: isZh ? "Debug 调试" : "Debug" },
          { id: "help", hotkey: "H", label: isZh ? "Help 帮助" : "Help" },
        ]}
        onSelect={(id) => {
          if (id === "help") setShowHelpDialog(true);
          if (id === "run") handleStep();
        }}
        rightSlot={<span>{savedNotice ? "SAVED .PAS" : "STEP DEBUGGER"}</span>}
      />

      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col gap-5 px-4 py-5 sm:px-6">
        {/* Buffer Selector & Action Row */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <DosTabs
            activeId={progId}
            onChange={(id) => {
              setProgId(id);
              setStepIdx(0);
            }}
            items={DEBUG_PROGRAMS.map((p) => ({ id: p.id, label: p.file }))}
          />
          <div className="flex flex-wrap items-center gap-2">
            <DosButton variant="primary" size="sm" hotkey="F7" onClick={handleStep}>
              <DosIcon icon={Play} size="xs" />
              <span>{isZh ? "单步执行" : "Step Into"}</span>
            </DosButton>
            <DosButton variant="default" size="sm" hotkey="F2" onClick={handleSave}>
              <DosIcon icon={Save} size="xs" />
              <span>{savedNotice ? (isZh ? "已保存" : "Saved!") : isZh ? "存盘" : "Save"}</span>
            </DosButton>
            <DosButton
              variant="default"
              size="sm"
              hotkey="F1"
              onClick={() => setShowHelpDialog((v) => !v)}
            >
              <DosIcon icon={HelpCircle} size="xs" />
              <span>{isZh ? "联机帮助" : "F1 Help"}</span>
            </DosButton>
          </div>
        </div>

        {/* Optional F1 Cyan Reference Dialog */}
        {showHelpDialog ? (
          <DosWindow
            title={isZh ? "F1 联机参考 · TURBOBOX 5.5 快捷键" : "F1 HELP · TURBOBOX 5.5 REFERENCE"}
            variant="dialog"
            windowIndex={9}
            onClose={() => setShowHelpDialog(false)}
          >
            <div className="grid grid-cols-1 gap-3 text-xs sm:grid-cols-3">
              <div>
                <div className="font-bold">F7 · {isZh ? "单步步入" : "Trace Into"}</div>
                <p className="mt-1 text-[11px] text-[var(--dos-ink-on-dialog-muted)]">
                  {isZh
                    ? "逐行推进指令指针并刷新右侧变量监视表。"
                    : "Advance the instruction pointer one statement and update Watch values."}
                </p>
              </div>
              <div>
                <div className="font-bold">Ctrl+F8 · {isZh ? "断点切换" : "Toggle Breakpoint"}</div>
                <p className="mt-1 text-[11px] text-[var(--dos-ink-on-dialog-muted)]">
                  {isZh
                    ? "点击编辑器左侧行号即可标记或清除红底断点。"
                    : "Click any line number in the editor gutter to toggle a red breakpoint."}
                </p>
              </div>
              <div>
                <div className="font-bold">F9 · {isZh ? "增量编译" : "Make / Build"}</div>
                <p className="mt-1 text-[11px] text-[var(--dos-ink-on-dialog-muted)]">
                  {isZh
                    ? "仅重编改动过的 .PAS 单元并链接至常规内存。"
                    : "Recompile modified .PAS units and link directly into conventional RAM."}
                </p>
              </div>
            </div>
          </DosWindow>
        ) : null}

        {/* Editor + Watch Variables Split */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <DosWindow
              title={`EDITOR: ${activeProg.file}`}
              windowIndex={1}
              statusRight={`LINE ${safeStep.line} · INS`}
            >
              <div
                style={{
                  backgroundColor: "var(--dos-bg-deep)",
                  borderColor: "var(--dos-border)",
                }}
                className="dos-mono overflow-x-auto border-2 p-2 text-xs leading-6"
              >
                {activeProg.lines.map((row) => {
                  const isCurrent = row.no === safeStep.line;
                  const hasBp = breakpoints.includes(row.no);
                  return (
                    <div
                      key={row.no}
                      style={{
                        backgroundColor: isCurrent
                          ? "var(--dos-bg-selection)"
                          : hasBp
                            ? "var(--dos-error-bg)"
                            : "transparent",
                        color: isCurrent
                          ? "var(--dos-on-selection)"
                          : hasBp
                            ? "var(--dos-on-error)"
                            : "var(--dos-ink)",
                      }}
                      className="flex min-w-max items-center px-1.5"
                    >
                      <button
                        type="button"
                        onClick={() => toggleBreakpoint(row.no)}
                        title={isZh ? "点击切换断点" : "Toggle breakpoint"}
                        className="mr-3 inline-flex w-10 shrink-0 cursor-pointer items-center gap-1 text-left font-bold focus-visible:outline-2 focus-visible:outline-[var(--dos-yellow)]"
                      >
                        <span>{hasBp ? "●" : " "}</span>
                        <span>{String(row.no).padStart(2, "0")}</span>
                      </button>
                      <span className="whitespace-pre">
                        {row.keyword ? (
                          <span
                            style={{
                              color: isCurrent
                                ? "var(--dos-on-selection)"
                                : "var(--dos-yellow-ink)",
                            }}
                            className="font-bold"
                          >
                            {row.keyword}
                          </span>
                        ) : null}
                        <span>{row.text}</span>
                        {row.comment ? (
                          <span
                            style={{
                              color: isCurrent ? "var(--dos-on-selection)" : "var(--dos-cyan)",
                            }}
                          >
                            {row.comment}
                          </span>
                        ) : null}
                      </span>
                    </div>
                  );
                })}
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-[11px]">
                <span className="dos-mono text-[var(--dos-ink-muted)]">
                  {isZh
                    ? "提示：点击任意行号切换红底断点（●），按 F7 单步执行。"
                    : "TIP: Click any line gutter to toggle a breakpoint (●), press F7 to step."}
                </span>
                <DosBadge tone="yellow">
                  <DosIcon icon={Bug} size="xs" />
                  <span>
                    {breakpoints.length} {isZh ? "个断点" : "BREAKPOINTS"}
                  </span>
                </DosBadge>
              </div>
            </DosWindow>
          </div>

          <div className="flex min-w-0 flex-col gap-5 lg:col-span-5">
            <DosWindow
              title={isZh ? "变量监视窗 · WATCH" : "WATCH INSPECTOR"}
              windowIndex={2}
              statusRight={`STEP ${stepIdx + 1}/${activeProg.steps.length}`}
            >
              <div className="space-y-3">
                <div className="divide-y divide-[var(--dos-rule)] border border-[var(--dos-border)]">
                  {safeStep.watch.map((w) => (
                    <div
                      key={w.name}
                      style={{ backgroundColor: "var(--dos-bg-deep)" }}
                      className="dos-mono flex items-center justify-between gap-2 px-3 py-2 text-xs"
                    >
                      <span className="font-bold text-[var(--dos-cyan)]">{w.name}</span>
                      <span className="text-[var(--dos-ink-muted)]">{w.type}</span>
                      <span className="font-bold text-[var(--dos-yellow-ink)]">{w.value}</span>
                    </div>
                  ))}
                </div>

                <DosProgressBar
                  value={((stepIdx + 1) / activeProg.steps.length) * 100}
                  label={isZh ? "单步跟踪进度" : "TRACE PROGRESS"}
                />

                <div className="flex flex-wrap gap-2">
                  <DosButton variant="primary" size="sm" onClick={handleStep}>
                    {isZh ? "下一步 [F7]" : "Next Step [F7]"}
                  </DosButton>
                  <DosButton variant="default" size="sm" onClick={() => setStepIdx(0)}>
                    <DosIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "复位指针" : "Reset IP"}</span>
                  </DosButton>
                </div>
              </div>
            </DosWindow>

            <DosWindow
              title={isZh ? "标准输出缓冲 · OUTPUT" : "STDOUT BUFFER · CON"}
              windowIndex={3}
            >
              <div
                style={{
                  backgroundColor: "var(--dos-bg-deep)",
                  borderColor: "var(--dos-rule)",
                }}
                className="dos-mono space-y-1.5 border p-3 text-xs"
              >
                <div className="flex items-center gap-1.5 text-[var(--dos-green)]">
                  <DosIcon icon={Terminal} size="xs" />
                  <span>C:\TURBOBOX&gt; RUN {activeProg.file}</span>
                </div>
                <div className="font-bold text-[var(--dos-ink)]">{safeStep.consoleOut}</div>
              </div>
            </DosWindow>
          </div>
        </div>
      </main>

      <DosFunctionKeyBar
        keys={[
          { id: "f1", keyCode: "F1", label: isZh ? "Help 帮助" : "Help" },
          { id: "f2", keyCode: "F2", label: isZh ? "Save 存盘" : "Save" },
          { id: "f7", keyCode: "F7", label: isZh ? "Trace 单步" : "Trace" },
          { id: "f9", keyCode: "F9", label: isZh ? "Run 运行" : "Run" },
          { id: "f10", keyCode: "F10", label: isZh ? "Menu 菜单" : "Menu" },
        ]}
        onTrigger={(id) => {
          if (id === "f1") setShowHelpDialog((v) => !v);
          if (id === "f2") handleSave();
          if (id === "f7" || id === "f9") handleStep();
        }}
        rightStatus={`LINE ${safeStep.line} · 612K`}
      />
    </div>
  );
}
