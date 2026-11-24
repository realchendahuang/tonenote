import { ArrowUpDown, Disc, FolderOpen, HardDrive, RotateCcw, Search } from "lucide-react";
import * as React from "react";
import {
  AmgAccentPicker,
  AmgBadge,
  AmgButton,
  AmgIcon,
  AmgInput,
  AmgScreenBar,
  AmgTabs,
  AmgWindow,
  amgAccentClass,
  type AmgAccentId,
  type AmgLocale,
} from "../primitives";

type DrawerGroup = "all" | "system" | "devs" | "utilities" | "demos";

interface FloppyEntry {
  id: string;
  drawer: Exclude<DrawerGroup, "all">;
  name: string;
  path: string;
  blocks: number;
  bytes: number;
  flags: string;
  date: string;
  status: "resident" | "disk" | "readonly";
  summary: { zh: string; en: string };
}

const FLOPPY_ENTRIES: FloppyEntry[] = [
  {
    id: "startup",
    drawer: "system",
    name: "Startup-Sequence",
    path: "DF0:S/Startup-Sequence",
    blocks: 4,
    bytes: 1842,
    flags: "----rwed",
    date: "1988-09-14",
    status: "resident",
    summary: {
      zh: "系统上电后自动执行的 AmigaDOS 引导脚本，负责挂载 RAM: 与启动 Workbench。",
      en: "Primary AmigaDOS boot script executed at cold boot to assign RAM: and LoadWB.",
    },
  },
  {
    id: "loadwb",
    drawer: "system",
    name: "LoadWB",
    path: "DF0:C/LoadWB",
    blocks: 11,
    bytes: 5120,
    flags: "----r-ed",
    date: "1988-09-14",
    status: "resident",
    summary: {
      zh: "初始化 Intuition 四色工作台桌面与软盘图标扫描守护进程。",
      en: "Launches the 4-color Intuition Workbench desktop and floppy icon scanner.",
    },
  },
  {
    id: "syscfg",
    drawer: "devs",
    name: "system-configuration",
    path: "DF0:Devs/system-configuration",
    blocks: 2,
    bytes: 232,
    flags: "----rwed",
    date: "1988-10-02",
    status: "disk",
    summary: {
      zh: "232 字节二进制偏好档案，保存四色调色板、光标热点与串行波特率。",
      en: "Compact 232-byte binary preferences blob storing 4-color palette, pointer, and baud rate.",
    },
  },
  {
    id: "narrator",
    drawer: "devs",
    name: "narrator.device",
    path: "DF0:Devs/narrator.device",
    blocks: 46,
    bytes: 22984,
    flags: "----r-e-",
    date: "1988-08-21",
    status: "readonly",
    summary: {
      zh: "Paula 四声道音频语音合成设备驱动，支持 Say 命令实时英文朗读。",
      en: "Paula 4-channel speech synthesis device driver powering real-time Say output.",
    },
  },
  {
    id: "clock",
    drawer: "utilities",
    name: "Clock",
    path: "DF0:Utilities/Clock",
    blocks: 28,
    bytes: 13840,
    flags: "----rwed",
    date: "1988-09-14",
    status: "disk",
    summary: {
      zh: "支持模拟表盘与数字格式切换的轻量 Intuition 桌面时钟附件。",
      en: "Lightweight Intuition desktop accessory switching between analog dial and digital readout.",
    },
  },
  {
    id: "more",
    drawer: "utilities",
    name: "More",
    path: "DF0:Utilities/More",
    blocks: 22,
    bytes: 10912,
    flags: "----rwed",
    date: "1988-09-14",
    status: "disk",
    summary: {
      zh: "用于阅读 ReadMe 与发行说明的高速等宽分页阅读器。",
      en: "High-speed Topaz monospace pager for inspecting ReadMe manuals and release notes.",
    },
  },
  {
    id: "boing",
    drawer: "demos",
    name: "CopperBall.demo",
    path: "DF0:Demos/CopperBall.demo",
    blocks: 84,
    bytes: 42190,
    flags: "----r-ed",
    date: "1986-04-12",
    status: "readonly",
    summary: {
      zh: "利用 Blitter 双缓冲与 Paula 立体声采样演示 60fps 格纹旋转球体。",
      en: "Classic 60fps Blitter double-buffered rotating checkered sphere with Paula stereo bounce.",
    },
  },
  {
    id: "lines",
    drawer: "demos",
    name: "RasterBars.demo",
    path: "DF0:Demos/RasterBars.demo",
    blocks: 36,
    bytes: 17940,
    flags: "----rwed",
    date: "1987-11-05",
    status: "disk",
    summary: {
      zh: "通过 Copper 铜协处理器光栅列表实时重绘水平彩色扫描条。",
      en: "Demonstrates Copper display-list scanline interrupts sweeping horizontal color bars.",
    },
  },
];

export default function AmigaFloppyWorkspace({ locale = "zh" }: { locale?: AmgLocale }) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<AmgAccentId>("orange");
  const [group, setGroup] = React.useState<DrawerGroup>("all");
  const [query, setQuery] = React.useState("");
  const [sortAsc, setSortAsc] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("startup");

  const filtered = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = FLOPPY_ENTRIES.filter((entry) => {
      if (group !== "all" && entry.drawer !== group) return false;
      if (!q) return true;
      return (
        entry.name.toLowerCase().includes(q) ||
        entry.path.toLowerCase().includes(q) ||
        entry.flags.toLowerCase().includes(q) ||
        entry.summary.zh.toLowerCase().includes(q) ||
        entry.summary.en.toLowerCase().includes(q)
      );
    });
    return [...list].sort((a, b) => (sortAsc ? a.blocks - b.blocks : b.blocks - a.blocks));
  }, [group, query, sortAsc]);

  const activeEntry = filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? FLOPPY_ENTRIES[0];

  const totalBlocksUsed = FLOPPY_ENTRIES.reduce((acc, item) => acc + item.blocks, 0) + 1179;
  const totalCapacityBlocks = 1760;
  const usagePct = Math.round((totalBlocksUsed / totalCapacityBlocks) * 100);

  return (
    <div className={`amg-root ${amgAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <AmgScreenBar
        locale={locale}
        freeMemory="398,112"
        rightSlot={<AmgAccentPicker value={accent} onChange={setAccent} locale={locale} />}
      />

      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-2 border-[var(--amg-border-strong)] pb-4">
          <div className="min-w-0 space-y-1.5">
            <AmgBadge tone="blue">DF0:COPPERBENCH1.3 · 880 KB OFS</AmgBadge>
            <h1 className="amg-display text-2xl font-bold text-[var(--amg-ink)]">
              {isZh ? "DF0: 软盘与抽屉管理器" : "DF0: Floppy & Drawer Manager"}
            </h1>
          </div>

          <AmgTabs
            value={group}
            onChange={setGroup}
            ariaLabel={isZh ? "抽屉分类筛选" : "Filter floppy drawers"}
            items={[
              { id: "all", label: isZh ? "全部" : "All", count: FLOPPY_ENTRIES.length },
              { id: "system", label: "System", count: 2 },
              { id: "devs", label: "Devs", count: 2 },
              { id: "utilities", label: "Utilities", count: 2 },
              { id: "demos", label: "Demos", count: 2 },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 8 Columns: Searchable Directory & Sector Block Table */}
          <div className="min-w-0 lg:col-span-8">
            <AmgWindow
              title={
                isZh
                  ? `DF0:${group === "all" ? "" : group.toUpperCase() + "/"} (${filtered.length} 项)`
                  : `DF0:${group === "all" ? "" : group.toUpperCase() + "/"} (${filtered.length} entries)`
              }
              statusText={
                isZh
                  ? `${totalBlocksUsed} / ${totalCapacityBlocks} 扇区块已用 (${usagePct}%) · 点击行查看属性`
                  : `${totalBlocksUsed} / ${totalCapacityBlocks} blocks used (${usagePct}%) · Select row to inspect`
              }
            >
              <div className="space-y-4">
                {/* Search + Sort Toolbar */}
                <div className="flex flex-wrap items-end gap-3">
                  <div className="min-w-0 flex-1">
                    <AmgInput
                      label={
                        isZh ? "按文件名、路径或权限位检索" : "Filter by filename, path, or flags"
                      }
                      placeholder={
                        isZh
                          ? "例如 Startup、narrator 或 rwed..."
                          : "e.g. Startup, narrator, or rwed..."
                      }
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                    />
                  </div>
                  <AmgButton variant="tray" onClick={() => setSortAsc((prev) => !prev)}>
                    <AmgIcon icon={ArrowUpDown} size="xs" />
                    {sortAsc ? (isZh ? "块数升序" : "Blocks ↑") : isZh ? "块数降序" : "Blocks ↓"}
                  </AmgButton>
                </div>

                {/* Empty-State Recovery or Overflow-Safe Table */}
                {filtered.length === 0 ? (
                  <div className="amg-recess flex flex-col items-center gap-3 p-8 text-center">
                    <AmgIcon icon={Search} size="lg" className="text-[var(--amg-accent-text)]" />
                    <div className="amg-mono text-sm font-bold text-[var(--amg-ink)]">
                      {isZh ? "未在当前软盘抽屉找到匹配文件" : "No matching files in DF0: drawer"}
                    </div>
                    <p className="text-xs text-[var(--amg-ink-muted)]">
                      {isZh
                        ? "请清除检索词或切回全部抽屉以恢复完整扇区列表。"
                        : "Reset the search query or switch back to All drawers to restore the sector ledger."}
                    </p>
                    <AmgButton
                      size="sm"
                      variant="accent"
                      onClick={() => {
                        setGroup("all");
                        setQuery("");
                      }}
                    >
                      <AmgIcon icon={RotateCcw} size="xs" />
                      {isZh ? "复位筛选条件" : "Reset Drawer Filters"}
                    </AmgButton>
                  </div>
                ) : (
                  <div className="overflow-x-auto border-2 border-[var(--amg-border-strong)]">
                    <table className="amg-mono w-full min-w-[540px] border-collapse text-left text-xs">
                      <thead>
                        <tr className="border-b-2 border-[var(--amg-border-strong)] bg-[var(--amg-bg-surface)] text-[var(--amg-ink)]">
                          <th className="px-3 py-2 font-bold">{isZh ? "文件名" : "Entry"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "抽屉" : "Drawer"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "扇区块" : "Blocks"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "字节" : "Bytes"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "保护位" : "Flags"}</th>
                          <th className="px-3 py-2 font-bold">{isZh ? "状态" : "State"}</th>
                        </tr>
                      </thead>
                      <tbody>
                        {filtered.map((entry) => {
                          const selected = entry.id === activeEntry.id;
                          return (
                            <tr
                              key={entry.id}
                              onClick={() => setSelectedId(entry.id)}
                              style={{
                                backgroundColor: selected ? "var(--amg-bg-active)" : "transparent",
                              }}
                              className="amg-transition cursor-pointer border-b border-[var(--amg-border-faint)] hover:bg-[var(--amg-bg-surface)]"
                            >
                              <td className="px-3 py-2.5 font-bold text-[var(--amg-ink)]">
                                <span className="inline-flex items-center gap-1.5">
                                  <span
                                    aria-hidden="true"
                                    style={{
                                      backgroundColor: selected
                                        ? "var(--amg-accent-fill)"
                                        : "transparent",
                                    }}
                                    className="inline-block h-2.5 w-1.5"
                                  />
                                  {entry.name}
                                </span>
                              </td>
                              <td className="px-3 py-2.5 text-[var(--amg-ink-sub)] uppercase">
                                {entry.drawer}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--amg-accent-text)]">
                                {entry.blocks}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--amg-ink-sub)]">
                                {entry.bytes.toLocaleString()}
                              </td>
                              <td className="px-3 py-2.5 text-[var(--amg-cyan-text)]">
                                {entry.flags}
                              </td>
                              <td className="px-3 py-2.5">
                                <AmgBadge
                                  tone={
                                    entry.status === "resident"
                                      ? "green"
                                      : entry.status === "readonly"
                                        ? "orange"
                                        : "blue"
                                  }
                                >
                                  {entry.status.toUpperCase()}
                                </AmgBadge>
                              </td>
                            </tr>
                          );
                        })}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </AmgWindow>
          </div>

          {/* Right 4 Columns: 880 KB Disk Info & Entry Inspector */}
          <div className="min-w-0 space-y-5 lg:col-span-4">
            <AmgWindow
              title={isZh ? "卷信息 · Info DF0:" : "Volume Info · DF0:"}
              statusText="OFS · 80 TRACKS · 11 SECTORS"
            >
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <AmgIcon icon={Disc} size="lg" className="text-[var(--amg-accent-text)]" />
                  <div className="min-w-0">
                    <div className="amg-mono text-sm font-bold text-[var(--amg-ink)]">
                      DF0:CopperBench1.3
                    </div>
                    <div className="amg-mono text-xs text-[var(--amg-ink-muted)]">
                      {isZh ? "3.5 寸双面双密 · 880 KB" : "3.5-inch DD Floppy · 880 KB"}
                    </div>
                  </div>
                </div>

                {/* Classic Amiga Vertical/Horizontal Capacity Meter */}
                <div className="space-y-1.5">
                  <div className="amg-mono flex justify-between text-xs font-bold">
                    <span className="text-[var(--amg-ink-sub)]">
                      {isZh ? "已用扇区" : "Used Sectors"}
                    </span>
                    <span className="text-[var(--amg-accent-text)]">{usagePct}% Full</span>
                  </div>
                  <div className="h-5 w-full border-2 border-[var(--amg-border-strong)] bg-[var(--amg-bg-deep)] p-0.5">
                    <div
                      style={{
                        width: `${usagePct}%`,
                        backgroundColor: "var(--amg-accent-fill)",
                      }}
                      className="h-full"
                    />
                  </div>
                  <div className="amg-mono flex justify-between text-[11px] text-[var(--amg-ink-muted)]">
                    <span>Used: {totalBlocksUsed} blk</span>
                    <span>Free: {totalCapacityBlocks - totalBlocksUsed} blk</span>
                  </div>
                </div>

                {/* Selected Entry Detail Card */}
                <div className="amg-recess space-y-2.5 p-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="amg-mono flex items-center gap-1.5 text-xs font-bold text-[var(--amg-ink)]">
                      <AmgIcon icon={FolderOpen} size="xs" />
                      {activeEntry.name}
                    </span>
                    <AmgBadge tone="cyan">{activeEntry.flags}</AmgBadge>
                  </div>
                  <div className="amg-mono text-[11px] break-all text-[var(--amg-accent-text)]">
                    {activeEntry.path}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--amg-ink-sub)]">
                    {isZh ? activeEntry.summary.zh : activeEntry.summary.en}
                  </p>
                  <div className="amg-mono flex items-center justify-between border-t border-[var(--amg-border)] pt-2 text-[11px] text-[var(--amg-ink-muted)]">
                    <span>{activeEntry.date}</span>
                    <span>{activeEntry.bytes.toLocaleString()} B</span>
                  </div>
                </div>

                <div className="amg-tray flex items-center justify-between p-2.5 text-xs">
                  <span className="amg-mono flex items-center gap-1.5 font-bold text-[var(--amg-ink)]">
                    <AmgIcon icon={HardDrive} size="xs" />
                    RAM Disk:
                  </span>
                  <AmgBadge tone="green">512 KB FREE</AmgBadge>
                </div>
              </div>
            </AmgWindow>
          </div>
        </div>
      </div>
    </div>
  );
}
