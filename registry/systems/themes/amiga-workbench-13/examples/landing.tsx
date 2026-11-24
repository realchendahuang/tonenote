import { Check, Copy, Cpu, Disc, Layers, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  AmgAccentPicker,
  AmgBadge,
  AmgButton,
  AmgFloppyTile,
  AmgIcon,
  AmgScreenBar,
  AmgWindow,
  amgAccentClass,
  type AmgAccentId,
  type AmgLocale,
  type AmgTileKind,
} from "../primitives";

interface DesktopObject {
  id: string;
  kind: AmgTileKind;
  label: string;
  sublabel: string;
  blocks: string;
  desc: { zh: string; en: string };
  command: string;
}

const DESKTOP_OBJECTS: DesktopObject[] = [
  {
    id: "df0",
    kind: "floppy",
    label: "DF0:CopperBench",
    sublabel: "880 KB · OFS",
    blocks: "1,412 / 1,760 Blocks",
    desc: {
      zh: "主启动软盘，包含 Kickstart 1.3 兼容系统抽屉、Topaz 字体表与 Startup-Sequence。",
      en: "Primary boot floppy housing 1.3 system drawers, Topaz glyph tables, and Startup-Sequence.",
    },
    command: "mount df0: && cd df0: && dir opt i",
  },
  {
    id: "ram",
    kind: "ram",
    label: "RAM Disk:",
    sublabel: "512 KB Fast",
    blocks: "84 / 1,024 Blocks",
    desc: {
      zh: "零寻道延迟的内存暂存盘，供多任务编译与剪切板实时交换使用。",
      en: "Zero-seek-latency volatile memory disk for preemptive multitasking scratch buffers.",
    },
    command: "assign T: RAM:T && copy DF0:C/Dir RAM:C/",
  },
  {
    id: "drawer",
    kind: "drawer",
    label: "Utilities",
    sublabel: "14 Programs",
    blocks: "296 Blocks",
    desc: {
      zh: "内含 Clock、Say 语音合成、More 文本浏览与 Display 图形工具抽屉。",
      en: "Classic workbench drawer packing Clock, Speech Synth, More pager, and Copper viewer.",
    },
    command: "cd DF0:Utilities && run Clock digital",
  },
  {
    id: "shell",
    kind: "shell",
    label: "Shell",
    sublabel: "AmigaDOS 1.3",
    blocks: "CLI Process #1",
    desc: {
      zh: "抢占式命令行外壳，支持后台任务 run >NIL: 与完整设备名路径。",
      en: "Preemptive AmigaDOS CLI supporting background run >NIL: jobs and device paths.",
    },
    command: "newshell CON:0/12/640/180/CopperShell",
  },
  {
    id: "prefs",
    kind: "prefs",
    label: "Preferences",
    sublabel: "4-Color / PAL",
    blocks: "DEVS:sys-cfg",
    desc: {
      zh: "调整经典四色色板、鼠标光标加速度、串行口波特率与 60Hz/50Hz 视频制式。",
      en: "Configure 4-color screen palette, pointer speed, serial baud rate, and NTSC/PAL timing.",
    },
    command: "run DF0:Preferences --palette=wb13-classic",
  },
];

const ARCHITECTURE_CARDS = [
  {
    id: "exec",
    metric: "PREEMPTIVE",
    tone: "orange" as const,
    icon: Cpu,
    title: { zh: "Exec 抢占式多任务内核", en: "Exec Preemptive Multitasking" },
    desc: {
      zh: "1985 年即支持真多任务并发调度，前台拖拽窗口同时后台持续拷贝软盘。",
      en: "True priority-scheduled multitasking in 1985 — drag screens while floppies copy in background.",
    },
  },
  {
    id: "copper",
    metric: "60HZ RASTER",
    tone: "cyan" as const,
    icon: Layers,
    title: { zh: "Copper 协处理器分屏", en: "Copper Coprocessor Screens" },
    desc: {
      zh: "独立视频协处理器逐行改写调色板，实现标志性的多分辨率上下拉屏架构。",
      en: "Hardware display coprocessor rewrites palette registers mid-scanline for draggable screens.",
    },
  },
  {
    id: "intuition",
    metric: "DEPTH GADGET",
    tone: "blue" as const,
    icon: Disc,
    title: { zh: "Intuition 叠层窗口按钮", en: "Intuition Depth Gadgets" },
    desc: {
      zh: "右上角重叠双方块一键切换窗口前后层序，无需寻找任务栏即可理清桌面。",
      en: "Signature top-right overlapping square gadgets flip window Z-order with a single click.",
    },
  },
  {
    id: "palette",
    metric: "OCS 4-COLOR",
    tone: "green" as const,
    icon: Zap,
    title: { zh: "1985 OCS 四色硬件纪律", en: "1985 OCS 4-Color Discipline" },
    desc: {
      zh: "忠实还原阿米加蓝（#0055AA）、纯白（#FFFFFF）、深黑（#000020）与工作台橙（#FF8800）四色系统。",
      en: "Honors the iconic 1985 Amiga Blue (#0055AA), White (#FFFFFF), OCS Black (#000020), and Workbench Orange (#FF8800) register set.",
    },
  },
];

export default function AmigaWorkbenchLanding({ locale = "zh" }: { locale?: AmgLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<AmgAccentId>("orange");
  const [selectedId, setSelectedId] = React.useState<string>("df0");
  const [frontWindow, setFrontWindow] = React.useState<"main" | "secondary">("main");
  const [copied, setCopied] = React.useState(false);

  const selectedObj = DESKTOP_OBJECTS.find((item) => item.id === selectedId) ?? DESKTOP_OBJECTS[0];

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(selectedObj.command);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`amg-root ${amgAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <AmgScreenBar
        locale={locale}
        freeMemory="412,680"
        rightSlot={<AmgAccentPicker value={accent} onChange={setAccent} locale={locale} />}
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Hero Desktop Stage */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Flagship Workbench Intuition Window */}
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <AmgWindow
              title={
                isZh
                  ? "CopperBench 1.3 — 1985 四色多任务工作台"
                  : "CopperBench 1.3 — 1985 4-Color Multitasking Desktop"
              }
              active={frontWindow === "main"}
              onToggleDepth={() =>
                setFrontWindow((prev) => (prev === "main" ? "secondary" : "main"))
              }
              statusText={
                isZh
                  ? "512K Chip RAM · 512K Fast RAM · Kickstart v34.5 · 640×200 Hi-Res"
                  : "512K Chip RAM · 512K Fast RAM · Kickstart v34.5 · 640×200 Hi-Res"
              }
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <AmgBadge tone="orange">1985 · 4-COLOR PALETTE</AmgBadge>
                  <AmgBadge tone="cyan">TOPAZ MONO</AmgBadge>
                  <AmgBadge tone="blue">DF0: BOOTABLE</AmgBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="amg-display text-2xl leading-tight font-bold text-[var(--amg-ink)] sm:text-4xl">
                    {isZh
                      ? "阿米加钴蓝、纯白、深黑与工作台橙的 1985 桌面秩序"
                      : "Amiga Blue, White, Black & Workbench Orange — 1985 Order"}
                  </h1>
                  <p className="max-w-2xl text-sm leading-relaxed text-[var(--amg-ink-sub)]">
                    {isZh
                      ? "在没有玻璃模糊与冗长阴影的年代，Workbench 1.3 用四色高反差调色板、前后台叠层按钮与 3.5 寸软盘抽屉定义了一整代多媒体工作站美学。"
                      : "Long before frosted glass or drop-shadow bloat, Workbench 1.3 defined personal multimedia workstations with four unmistakable colors, depth-arrangement gadgets, and 3.5-inch floppy drawers."}
                  </p>
                </div>

                {/* Live Active Object Inspector + Copyable AmigaDOS Boot Strip */}
                <div className="amg-recess space-y-3 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AmgIcon
                        icon={Terminal}
                        size="sm"
                        className="text-[var(--amg-accent-text)]"
                      />
                      <span className="amg-mono text-xs font-bold text-[var(--amg-ink)]">
                        {selectedObj.label}
                      </span>
                      <AmgBadge tone="accent">{selectedObj.blocks}</AmgBadge>
                    </div>
                    <AmgButton size="sm" variant="accent" onClick={handleCopy}>
                      <AmgIcon icon={copied ? Check : Copy} size="xs" />
                      {copied
                        ? isZh
                          ? "已复制命令"
                          : "Copied CLI"
                        : isZh
                          ? "复制 AmigaDOS 命令"
                          : "Copy AmigaDOS CLI"}
                    </AmgButton>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--amg-ink-sub)]">
                    {isZh ? selectedObj.desc.zh : selectedObj.desc.en}
                  </p>
                  <div className="overflow-x-auto border border-[var(--amg-border)] bg-[var(--amg-bg-active)] px-3 py-2">
                    <code className="amg-mono text-xs whitespace-nowrap text-[var(--amg-ink)]">
                      <span className="font-bold text-[var(--amg-accent-text)]">1.DF0:&gt; </span>
                      {selectedObj.command}
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: "var(--amg-accent-fill)" }}
                        className="amg-caret-step ml-1 inline-block h-3 w-1.5 align-middle"
                      />
                    </code>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  <AmgButton
                    variant="accent"
                    onClick={() =>
                      setFrontWindow((prev) => (prev === "main" ? "secondary" : "main"))
                    }
                  >
                    <AmgIcon icon={Layers} size="xs" />
                    {isZh ? "点击切换窗口前后台叠层" : "Swap Active Window Depth"}
                  </AmgButton>
                  <AmgButton
                    variant="tray"
                    onClick={() => {
                      const idx = DESKTOP_OBJECTS.findIndex((o) => o.id === selectedId);
                      const next = DESKTOP_OBJECTS[(idx + 1) % DESKTOP_OBJECTS.length];
                      setSelectedId(next.id);
                    }}
                  >
                    <AmgIcon icon={Disc} size="xs" />
                    {isZh ? "轮换选中桌面图标" : "Cycle Desktop Icon"}
                  </AmgButton>
                </div>
              </div>
            </AmgWindow>
          </div>

          {/* Right 4 Columns: Interactive 1985 Desktop Floppy & Drawer Icon Column */}
          <div className="min-w-0 lg:col-span-4">
            <AmgWindow
              title={isZh ? "桌面卷与抽屉图标" : "Desktop Volumes & Drawers"}
              active={frontWindow === "secondary"}
              onToggleDepth={() =>
                setFrontWindow((prev) => (prev === "secondary" ? "main" : "secondary"))
              }
              statusText={
                isZh ? "点选图标触发工作台橙反色态" : "Click icon to flip Workbench Orange state"
              }
            >
              <div className="grid grid-cols-2 gap-3">
                {DESKTOP_OBJECTS.map((obj) => (
                  <AmgFloppyTile
                    key={obj.id}
                    kind={obj.kind}
                    label={obj.label}
                    sublabel={obj.sublabel}
                    selected={obj.id === selectedId}
                    onSelect={() => setSelectedId(obj.id)}
                  />
                ))}
              </div>
            </AmgWindow>
          </div>
        </div>

        {/* 4 Hardware Architecture Pillar Cards */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ARCHITECTURE_CARDS.map((card) => (
            <article key={card.id} className="amg-window flex min-w-0 flex-col justify-between p-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <AmgBadge tone={card.tone}>{card.metric}</AmgBadge>
                  <AmgIcon icon={card.icon} size="md" className="text-[var(--amg-ink)]" />
                </div>
                <h2 className="amg-display text-sm font-bold text-[var(--amg-ink)]">
                  {isZh ? card.title.zh : card.title.en}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--amg-ink-sub)]">
                  {isZh ? card.desc.zh : card.desc.en}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
