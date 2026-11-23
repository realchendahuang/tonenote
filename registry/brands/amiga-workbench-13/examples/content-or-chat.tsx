import { AlertTriangle, Cpu, Play, RotateCcw, Terminal } from "lucide-react";
import * as React from "react";
import {
  AmgAccentPicker,
  AmgBadge,
  AmgButton,
  AmgIcon,
  AmgScreenBar,
  AmgTabs,
  AmgWindow,
  amgAccentClass,
  type AmgAccentId,
  type AmgLocale,
} from "../primitives";

type ShellCmd = "dir" | "avail" | "info" | "version";

interface ShellEntry {
  id: string;
  cmd: string;
  lines: string[];
}

const SHELL_OUTPUTS: Record<ShellCmd, { cmd: string; lines: string[] }> = {
  dir: {
    cmd: "dir df0: opt i",
    lines: [
      "     C (dir)                  Devs (dir)",
      "     Demos (dir)              Fonts (dir)",
      "     Libs (dir)               S (dir)",
      "     Utilities (dir)          Clock.info",
      "     Disk.info                Shell.info",
    ],
  },
  avail: {
    cmd: "avail",
    lines: [
      "Type  Available    In-Use   Maximum   Largest",
      "chip     396288    127992    524280    384512",
      "fast     482160     42120    524280    479840",
      "total    878448    170112   1048560    479840",
    ],
  },
  info: {
    cmd: "info",
    lines: [
      "Unit      Size    Used    Free Full Errs   Status   Name",
      "DF0:      880K    1412     348  80%   0  Read/Write CopperBench1.3",
      "RAM:      512K      84     940   8%   0  Read/Write RAM Disk",
    ],
  },
  version: {
    cmd: "version full",
    lines: [
      "Kickstart version 34.5, CopperBench version 34.20",
      "Exec v34.2 · Intuition v34.2 · Topaz-8 Resident",
      "OCS Chipset: Agnus 8371 · Denise 8362 · Paula 8364",
    ],
  },
};

const STARTUP_SEQUENCE = [
  "; S:Startup-Sequence — CopperBench 1.3 Boot Script",
  "C:SetPatch >NIL:",
  "Addbuffers DF0: 15",
  "CD C:",
  'Echo "CopperBench release 1.3 — 4-Color Multitasking"',
  "MakeDir RAM:T RAM:Clipboards",
  "Assign T: RAM:T",
  "Mount NEWCON:",
  "LoadWB delay",
  "EndCLI >NIL:",
];

export default function AmigaShellCopperLab({ locale = "zh" }: { locale?: AmgLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<AmgAccentId>("orange");
  const [rightTab, setRightTab] = React.useState<"startup" | "copper">("startup");
  const [history, setHistory] = React.useState<ShellEntry[]>([
    { id: "boot-1", cmd: SHELL_OUTPUTS.version.cmd, lines: SHELL_OUTPUTS.version.lines },
    { id: "boot-2", cmd: SHELL_OUTPUTS.avail.cmd, lines: SHELL_OUTPUTS.avail.lines },
  ]);
  const [guruActive, setGuruActive] = React.useState(false);
  const [scanlineHz, setScanlineHz] = React.useState<"ntsc" | "pal">("ntsc");

  const runCommand = (key: ShellCmd) => {
    const spec = SHELL_OUTPUTS[key];
    setHistory((prev) => [
      ...prev.slice(-4),
      { id: `${key}-${Date.now()}`, cmd: spec.cmd, lines: spec.lines },
    ]);
  };

  return (
    <div className={`amg-root ${amgAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <AmgScreenBar
        locale={locale}
        freeMemory="396,288"
        rightSlot={<AmgAccentPicker value={accent} onChange={setAccent} locale={locale} />}
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--amg-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <AmgBadge tone="cyan">NEWCON: 0/12/640/180 · AMIGADOS 1.3</AmgBadge>
            <h1 className="amg-display text-2xl font-bold text-[var(--amg-ink)]">
              {isZh ? "AmigaDOS Shell 与铜协处理器实验台" : "AmigaDOS Shell & Copper Lab"}
            </h1>
          </div>
          <div className="flex flex-wrap gap-2">
            <AmgButton
              size="sm"
              variant={guruActive ? "accent" : "danger"}
              onClick={() => setGuruActive((prev) => !prev)}
            >
              <AmgIcon icon={AlertTriangle} size="xs" />
              {guruActive
                ? isZh
                  ? "左键恢复系统"
                  : "Recover From Guru"
                : isZh
                  ? "触发 Guru Meditation"
                  : "Trigger Guru Meditation"}
            </AmgButton>
          </div>
        </div>

        {/* Authentic Flashing Guru Meditation Banner when triggered */}
        {guruActive ? (
          <div role="alert" className="amg-guru-flash amg-recess border-4 p-4 text-center">
            <div className="amg-mono text-xs font-bold text-[var(--amg-red-text)] sm:text-sm">
              Software Failure. Press &quot;Recover From Guru&quot; to continue.
            </div>
            <div className="amg-mono mt-1.5 text-xs font-bold tracking-[0.06em] text-[var(--amg-ink)]">
              Guru Meditation #00000004.0000AAC0 — Illegal Instruction Trap
            </div>
          </div>
        ) : null}

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 7 Columns: Interactive AmigaDOS 1.3 Shell */}
          <div className="min-w-0 lg:col-span-7">
            <AmgWindow
              title="AmigaShell · 1.DF0:>"
              statusText={
                isZh
                  ? "点击下方指令按键在 1.DF0:> 控制台执行经典命令"
                  : "Click command buttons below to execute live AmigaDOS 1.3 utilities"
              }
            >
              <div className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  {(["dir", "avail", "info", "version"] as const).map((cmdKey) => (
                    <AmgButton
                      key={cmdKey}
                      size="sm"
                      variant="tray"
                      onClick={() => runCommand(cmdKey)}
                    >
                      <AmgIcon icon={Play} size="xs" />
                      {cmdKey}
                    </AmgButton>
                  ))}
                  <AmgButton
                    size="sm"
                    variant="outline"
                    onClick={() =>
                      setHistory([
                        {
                          id: "reset",
                          cmd: SHELL_OUTPUTS.version.cmd,
                          lines: SHELL_OUTPUTS.version.lines,
                        },
                      ])
                    }
                  >
                    <AmgIcon icon={RotateCcw} size="xs" />
                    {isZh ? "清屏" : "Clear"}
                  </AmgButton>
                </div>

                {/* Recessed 1.DF0:> Console Buffer */}
                <div className="amg-recess overflow-x-auto p-3.5">
                  <div className="amg-mono min-w-[440px] space-y-3 text-xs leading-relaxed">
                    <div className="flex items-center gap-2 border-b border-[var(--amg-border)] pb-2 text-[var(--amg-ink-muted)]">
                      <AmgIcon icon={Terminal} size="xs" />
                      <span>New Shell process 1 · Topaz 80-col</span>
                    </div>

                    {history.map((entry) => (
                      <div key={entry.id} className="space-y-1">
                        <div>
                          <span className="font-bold text-[var(--amg-accent-text)]">
                            1.DF0:&gt;{" "}
                          </span>
                          <span className="font-bold text-[var(--amg-ink)]">{entry.cmd}</span>
                        </div>
                        <pre className="whitespace-pre text-[var(--amg-ink-sub)]">
                          {entry.lines.join("\n")}
                        </pre>
                      </div>
                    ))}

                    <div className="flex items-center gap-1 pt-1">
                      <span className="font-bold text-[var(--amg-accent-text)]">1.DF0:&gt;</span>
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: "var(--amg-accent-fill)" }}
                        className="amg-caret-step inline-block h-3.5 w-2"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </AmgWindow>
          </div>

          {/* Right 5 Columns: Startup-Sequence & Copper 4-Color Register Inspector */}
          <div className="min-w-0 lg:col-span-5">
            <AmgWindow
              title={
                rightTab === "startup"
                  ? "S:Startup-Sequence"
                  : isZh
                    ? "Copper 四色光栅寄存器"
                    : "Copper 4-Color Registers"
              }
              statusText={scanlineHz === "ntsc" ? "NTSC 60Hz · 640×200" : "PAL 50Hz · 640×256"}
            >
              <div className="space-y-4">
                <AmgTabs
                  value={rightTab}
                  onChange={setRightTab}
                  ariaLabel={isZh ? "检视面板" : "Inspector tabs"}
                  items={[
                    { id: "startup", label: "Startup-Sequence" },
                    { id: "copper", label: isZh ? "Copper 调色板" : "Copper Palette" },
                  ]}
                />

                {rightTab === "startup" ? (
                  <div className="amg-recess overflow-x-auto p-3.5">
                    <ol className="amg-mono min-w-[300px] space-y-1.5 text-xs">
                      {STARTUP_SEQUENCE.map((line, idx) => (
                        <li key={line} className="flex gap-3">
                          <span className="w-5 shrink-0 text-right text-[var(--amg-ink-muted)]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span
                            className={
                              line.startsWith(";")
                                ? "text-[var(--amg-ink-muted)]"
                                : line.startsWith("LoadWB")
                                  ? "font-bold text-[var(--amg-accent-text)]"
                                  : "text-[var(--amg-ink)]"
                            }
                          >
                            {line}
                          </span>
                        </li>
                      ))}
                    </ol>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <div className="flex flex-wrap gap-2">
                      <AmgButton
                        size="sm"
                        variant={scanlineHz === "ntsc" ? "accent" : "tray"}
                        onClick={() => setScanlineHz("ntsc")}
                      >
                        <AmgIcon icon={Cpu} size="xs" />
                        NTSC 60Hz
                      </AmgButton>
                      <AmgButton
                        size="sm"
                        variant={scanlineHz === "pal" ? "accent" : "tray"}
                        onClick={() => setScanlineHz("pal")}
                      >
                        <AmgIcon icon={Cpu} size="xs" />
                        PAL 50Hz
                      </AmgButton>
                    </div>

                    <div className="space-y-2">
                      {[
                        {
                          reg: "COLOR00 ($DFF180)",
                          role: isZh ? "桌面背景 · 阿米加蓝" : "Desktop · Amiga Blue",
                          cssVar: "--amg-blue",
                          hex12: "$005A",
                        },
                        {
                          reg: "COLOR01 ($DFF182)",
                          role: isZh ? "窗口标题与主墨 · 纯白" : "Titlebar & Ink · White",
                          cssVar: "--amg-chrome-bg",
                          hex12: "$0FFF",
                        },
                        {
                          reg: "COLOR02 ($DFF184)",
                          role: isZh ? "硬边与阴影 · 深黑" : "Borders & Shadow · Black",
                          cssVar: "--amg-border-strong",
                          hex12: "$0000",
                        },
                        {
                          reg: "COLOR03 ($DFF186)",
                          role: isZh ? "激活指针与抽屉 · 工作台橙" : "Active Gadget · WB Orange",
                          cssVar: "--amg-orange-fill",
                          hex12: "$0F82",
                        },
                      ].map((reg) => (
                        <div
                          key={reg.reg}
                          className="amg-tray flex items-center justify-between gap-3 p-2.5"
                        >
                          <div className="flex min-w-0 items-center gap-2.5">
                            <span
                              style={{
                                backgroundColor: `var(${reg.cssVar})`,
                                borderColor: "var(--amg-border-strong)",
                              }}
                              className="h-6 w-6 shrink-0 border-2"
                              aria-hidden="true"
                            />
                            <div className="min-w-0">
                              <div className="amg-mono truncate text-xs font-bold text-[var(--amg-ink)]">
                                {reg.reg}
                              </div>
                              <div className="truncate text-[11px] text-[var(--amg-ink-muted)]">
                                {reg.role}
                              </div>
                            </div>
                          </div>
                          <AmgBadge tone="cyan">{reg.hex12}</AmgBadge>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </AmgWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
