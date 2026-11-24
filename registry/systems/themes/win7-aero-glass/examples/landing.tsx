import {
  ChevronRight,
  CloudSun,
  Disc3,
  Eye,
  FolderOpen,
  HardDrive,
  Image,
  Lock,
  Monitor,
  Music,
  Power,
  RefreshCw,
  Search,
  Settings,
  Sliders,
  Trash2,
  User,
  X,
} from "lucide-react";
import * as React from "react";
import {
  AeroAuroraBackdrop,
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroProgressBar,
  AeroSuperbar,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

type DesktopAppId = "computer" | "libraries" | "media" | "control";
type CommandView = "drives" | "system" | "network";

interface DriveInfo {
  id: string;
  label: { zh: string; en: string };
  letter: string;
  usedGb: number;
  totalGb: number;
  percent: number;
  lowSpace?: boolean;
}

const DRIVES: DriveInfo[] = [
  {
    id: "c",
    label: { zh: "本地磁盘 (C:)", en: "Local Disk (C:)" },
    letter: "C:",
    usedGb: 132.4,
    totalGb: 250,
    percent: 53,
  },
  {
    id: "d",
    label: { zh: "影音媒体卷 (D:)", en: "Media Vault (D:)" },
    letter: "D:",
    usedGb: 458.6,
    totalGb: 500,
    percent: 92,
    lowSpace: true,
  },
  {
    id: "e",
    label: { zh: "照片归档盘 (E:)", en: "Photo Archive (E:)" },
    letter: "E:",
    usedGb: 106.0,
    totalGb: 320,
    percent: 33,
  },
];

export default function Win7AeroGlassLanding({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [startOpen, setStartOpen] = React.useState(false);
  const [startQuery, setStartQuery] = React.useState("");
  const [powerMenuOpen, setPowerMenuOpen] = React.useState(false);
  const [powerNotice, setPowerNotice] = React.useState<string | null>(null);
  const [peekMode, setPeekMode] = React.useState(false);
  const [selectedShortcut, setSelectedShortcut] = React.useState<string>("computer");
  const [activeApp, setActiveApp] = React.useState<DesktopAppId>("computer");
  const [frontWindow, setFrontWindow] = React.useState<"computer" | "notes">("computer");
  const [computerOpen, setComputerOpen] = React.useState(true);
  const [commandView, setCommandView] = React.useState<CommandView>("drives");
  const [selectedDrive, setSelectedDrive] = React.useState<string>("c");
  const [assessing, setAssessing] = React.useState(false);
  const [assessProgress, setAssessProgress] = React.useState(100);
  const [experienceScore, setExperienceScore] = React.useState("7.4");

  const DESKTOP_ICONS = [
    { id: "computer", icon: Monitor, label: isZh ? "计算机" : "Computer" },
    { id: "libraries", icon: FolderOpen, label: isZh ? "库" : "Libraries" },
    { id: "media", icon: Disc3, label: isZh ? "媒体中心" : "Media Center" },
    { id: "control", icon: Sliders, label: isZh ? "控制面板" : "Control Panel" },
    { id: "recycle", icon: Trash2, label: isZh ? "回收站" : "Recycle Bin" },
  ];

  const PINNED_BAR_APPS: { id: DesktopAppId; label: string; preview: string }[] = [
    {
      id: "computer",
      label: isZh ? "计算机" : "Computer",
      preview: isZh ? "本地磁盘 (C:) · 3 个驱动器" : "Local Disk (C:) · 3 drives",
    },
    {
      id: "libraries",
      label: isZh ? "库" : "Libraries",
      preview: isZh ? "图片 · Summer 2009" : "Pictures · Summer 2009",
    },
    {
      id: "media",
      label: isZh ? "媒体中心" : "Media Center",
      preview: isZh ? "Autumn Breeze · 03:42" : "Autumn Breeze · 03:42",
    },
    {
      id: "control",
      label: isZh ? "控制面板" : "Control Panel",
      preview: isZh ? "外观与个性化 · 天空蓝" : "Appearance · Sky Glass",
    },
  ];

  const START_PROGRAMS = [
    {
      id: "computer" as DesktopAppId,
      icon: Monitor,
      label: isZh ? "计算机" : "Computer",
      sub: isZh ? "硬盘与系统属性" : "Drives & system",
    },
    {
      id: "libraries" as DesktopAppId,
      icon: FolderOpen,
      label: isZh ? "资源管理器 · 库" : "Libraries Explorer",
      sub: isZh ? "文档、图片与音乐" : "Documents, Pictures & Music",
    },
    {
      id: "media" as DesktopAppId,
      icon: Music,
      label: isZh ? "媒体播放器 12" : "Media Player 12",
      sub: isZh ? "音频与唱片队列" : "Music & playlists",
    },
    {
      id: "control" as DesktopAppId,
      icon: Settings,
      label: isZh ? "外观与玻璃个性化" : "Window Color & Appearance",
      sub: isZh ? "调色板与透明度" : "Glass tints & blur",
    },
    {
      id: "libraries" as DesktopAppId,
      icon: Image,
      label: isZh ? "照片库查看器" : "Photo Gallery",
      sub: isZh ? "Summer 2009 相册" : "Summer 2009 album",
    },
  ];

  const filteredPrograms = START_PROGRAMS.filter((prog) => {
    const q = startQuery.trim().toLowerCase();
    if (!q) return true;
    return prog.label.toLowerCase().includes(q) || prog.sub.toLowerCase().includes(q);
  });

  const RIGHT_MENU_PLACES = [
    { label: isZh ? "林汐" : "Lin Xi", target: "libraries" as DesktopAppId, bold: true },
    { label: isZh ? "文档" : "Documents", target: "libraries" as DesktopAppId },
    { label: isZh ? "图片" : "Pictures", target: "libraries" as DesktopAppId },
    { label: isZh ? "音乐" : "Music", target: "media" as DesktopAppId },
    { label: isZh ? "计算机" : "Computer", target: "computer" as DesktopAppId },
    { label: isZh ? "控制面板" : "Control Panel", target: "control" as DesktopAppId },
  ];

  const POWER_ACTIONS = [
    {
      id: "lock",
      label: isZh ? "锁定工作站" : "Lock workstation",
      notice: isZh
        ? "已模拟锁定桌面，随时可点击关闭提示返回。"
        : "Workstation lock preview active.",
    },
    {
      id: "sleep",
      label: isZh ? "睡眠" : "Sleep",
      notice: isZh
        ? "已进入低功耗睡眠演示状态，内存会话已保留。"
        : "Low-power sleep preview — session preserved in RAM.",
    },
    {
      id: "restart",
      label: isZh ? "重新启动" : "Restart",
      notice: isZh
        ? "正在保存桌面窗口状态并准备重启工作站..."
        : "Saving open windows for workstation restart...",
    },
  ];

  function openDesktopApp(id: DesktopAppId) {
    setActiveApp(id);
    setSelectedShortcut(id);
    setComputerOpen(true);
    setFrontWindow("computer");
    setStartOpen(false);
    setPowerMenuOpen(false);
    setPeekMode(false);
    if (id === "control") {
      setCommandView("system");
    } else if (id === "computer") {
      setCommandView("drives");
    }
  }

  function handleRunAssessment() {
    setAssessing(true);
    setAssessProgress(24);
    window.setTimeout(() => setAssessProgress(68), 320);
    window.setTimeout(() => {
      setAssessProgress(100);
      setAssessing(false);
      setExperienceScore((prev) => (prev === "7.4" ? "7.5" : "7.4"));
    }, 760);
  }

  const activeDrive = DRIVES.find((d) => d.id === selectedDrive) ?? DRIVES[0];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-3 py-4 sm:px-6 sm:py-6">
        {/* Full-Viewport 2009 Windows 7 Aero Glass Desktop Stage */}
        <section
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative flex min-h-[640px] flex-col justify-between overflow-hidden rounded-[8px] border shadow-2xl"
        >
          {/* Sky-Aurora Wallpaper */}
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          {/* Desktop Canvas Area: Left Icons + Overlapping Aero Windows + Right Desktop Gadgets */}
          <div className="relative z-10 flex-1 p-3 sm:p-5">
            {/* Power Action Banner */}
            {powerNotice ? (
              <div className="mb-3 flex items-center justify-between gap-3 rounded-[5px] border border-white/65 bg-[#0a2342]/80 px-3.5 py-2 text-xs text-[#eef8ff] shadow-md backdrop-blur-md">
                <div className="flex items-center gap-2">
                  <AeroIcon icon={Lock} size="xs" className="text-[#8ad8ff]" />
                  <span>{powerNotice}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setPowerNotice(null)}
                  aria-label={isZh ? "关闭提示" : "Dismiss"}
                  className="cursor-pointer rounded-[3px] p-0.5 text-[#cce8ff] hover:bg-white/15"
                >
                  <AeroIcon icon={X} size="xs" />
                </button>
              </div>
            ) : null}

            {/* Aero Peek Active Indicator Pill */}
            {peekMode ? (
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 rounded-[5px] border border-white/75 bg-[#0c2d54]/72 px-3 py-1.5 text-xs text-[#f0f9ff] shadow-sm backdrop-blur-md">
                <span className="inline-flex items-center gap-1.5 font-medium">
                  <AeroIcon icon={Eye} size="xs" className="text-[#8ae0ff]" />
                  <span>
                    {isZh
                      ? "Aero Peek 透视模式已开启 — 窗口已化为透明玻璃轮廓，直接查看桌面小工具"
                      : "Aero Peek active — windows ghosted into translucent glass outlines revealing desktop gadgets"}
                  </span>
                </span>
                <AeroButton size="sm" onClick={() => setPeekMode(false)}>
                  <span>{isZh ? "恢复窗口" : "Restore Windows"}</span>
                </AeroButton>
              </div>
            ) : null}

            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left Column: Authentic 2009 Desktop Shortcut Icons */}
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5 lg:col-span-2 lg:grid-cols-1 lg:content-start lg:gap-2">
                {DESKTOP_ICONS.map((sc) => {
                  const selected = selectedShortcut === sc.id;
                  return (
                    <button
                      key={sc.id}
                      type="button"
                      onClick={() => {
                        setSelectedShortcut(sc.id);
                        if (sc.id !== "recycle") {
                          openDesktopApp(sc.id as DesktopAppId);
                        } else {
                          setPowerNotice(
                            isZh
                              ? "回收站当前为空（0 个文件）。"
                              : "Recycle Bin is empty (0 items)."
                          );
                        }
                      }}
                      style={
                        selected
                          ? {
                              backgroundColor: "rgba(136, 206, 255, 0.34)",
                              borderColor: "rgba(218, 242, 255, 0.85)",
                              boxShadow: "inset 0 1px 0 rgba(255,255,255,0.55)",
                            }
                          : {
                              backgroundColor: "transparent",
                              borderColor: "transparent",
                            }
                      }
                      className="flex cursor-pointer flex-col items-center gap-1 rounded-[4px] border px-2 py-2 text-center text-white transition-colors hover:border-white/50 hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
                    >
                      <span
                        style={{
                          background:
                            "linear-gradient(180deg, rgba(255,255,255,0.92) 0%, rgba(196,232,255,0.82) 55%, rgba(132,190,242,0.88) 100%)",
                          boxShadow:
                            "0 4px 10px rgba(4, 24, 52, 0.42), inset 0 1px 0 rgba(255,255,255,0.95)",
                        }}
                        className="flex h-10 w-10 items-center justify-center rounded-[7px] border border-white/80 text-[#0c4a8a]"
                      >
                        <AeroIcon icon={sc.icon} size="md" />
                      </span>
                      <span
                        style={{
                          textShadow:
                            "0 1px 3px rgba(4, 18, 38, 0.95), 0 0 6px rgba(4, 18, 38, 0.8)",
                        }}
                        className="line-clamp-2 text-[11px] leading-tight font-medium text-[#f4faff]"
                      >
                        {sc.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Center Stage: Overlapping Translucent Aero Glass Windows */}
              <div className="relative min-w-0 lg:col-span-8">
                {/* Secondary Background Aero Glass Window (Peeking behind at top-right) */}
                <div
                  onClick={() => setFrontWindow("notes")}
                  className={`mb-3 hidden transition-transform sm:block lg:ml-auto lg:w-[82%] ${
                    frontWindow === "notes" ? "relative z-20" : "relative z-0 -mb-12 opacity-92"
                  }`}
                >
                  <AeroWindow
                    title={
                      isZh ? "图片库 — Summer 2009 (预览)" : "Libraries — Pictures \\ Summer 2009"
                    }
                    icon={
                      <AeroIcon icon={Image} size="xs" className="text-[var(--w7a-accent-text)]" />
                    }
                    peekGhost={peekMode}
                    onMinimize={() => setFrontWindow("computer")}
                    onMaximize={() => setFrontWindow("notes")}
                    onClose={() => setFrontWindow("computer")}
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 text-xs">
                      <div className="flex items-center gap-2 text-[var(--w7a-ink-secondary)]">
                        <AeroBadge tone="accent">{isZh ? "14 张照片" : "14 photos"}</AeroBadge>
                        <span className="truncate font-medium text-[var(--w7a-ink)]">
                          Lake_Sunset_0428.jpg · Kyoto_Autumn_2009.jpg
                        </span>
                      </div>
                      <AeroButton
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setFrontWindow("computer");
                        }}
                      >
                        <span>{isZh ? "切回计算机" : "Focus Computer"}</span>
                      </AeroButton>
                    </div>
                  </AeroWindow>
                </div>

                {/* Primary Foreground Computer / System Aero Glass Window */}
                {computerOpen ? (
                  <div
                    onClick={() => setFrontWindow("computer")}
                    className={`relative ${frontWindow === "computer" ? "z-20" : "z-10"}`}
                  >
                    <AeroWindow
                      title={
                        activeApp === "control"
                          ? isZh
                            ? "控制面板 — 系统与安全"
                            : "Control Panel — System and Security"
                          : activeApp === "media"
                            ? isZh
                              ? "媒体中心 — 本地曲库摘要"
                              : "Media Center — Local Library"
                            : activeApp === "libraries"
                              ? isZh
                                ? "库 — 快捷访问与磁盘卷"
                                : "Libraries — Quick Access & Drives"
                              : isZh
                                ? "计算机 — 本地硬盘与系统体验"
                                : "Computer — Drives & System Overview"
                      }
                      icon={
                        <AeroIcon
                          icon={Monitor}
                          size="sm"
                          className="text-[var(--w7a-accent-text)]"
                        />
                      }
                      peekGhost={peekMode}
                      onMinimize={() => setComputerOpen(false)}
                      onMaximize={() =>
                        setCommandView((v) => (v === "drives" ? "system" : "drives"))
                      }
                      onClose={() => setComputerOpen(false)}
                      commandBar={
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <AeroButton
                              size="sm"
                              variant={commandView === "drives" ? "primary" : "default"}
                              onClick={() => setCommandView("drives")}
                            >
                              <AeroIcon icon={HardDrive} size="xs" />
                              <span>{isZh ? "磁盘驱动器" : "Hard Drives"}</span>
                            </AeroButton>
                            <AeroButton
                              size="sm"
                              variant={commandView === "system" ? "primary" : "default"}
                              onClick={() => setCommandView("system")}
                            >
                              <AeroIcon icon={Settings} size="xs" />
                              <span>{isZh ? "系统属性" : "System properties"}</span>
                            </AeroButton>
                            <AeroButton
                              size="sm"
                              variant={commandView === "network" ? "primary" : "default"}
                              onClick={() => setCommandView("network")}
                            >
                              <AeroIcon icon={FolderOpen} size="xs" />
                              <span>{isZh ? "映射网络驱动器" : "Map network drive"}</span>
                            </AeroButton>
                          </div>
                          <AeroButton size="sm" onClick={() => setPeekMode((v) => !v)}>
                            <AeroIcon icon={Eye} size="xs" />
                            <span>{isZh ? "Aero Peek" : "Aero Peek"}</span>
                          </AeroButton>
                        </div>
                      }
                      statusLeft={
                        isZh
                          ? `${activeDrive.label.zh} · 可用 ${(activeDrive.totalGb - activeDrive.usedGb).toFixed(1)} GB / 总计 ${activeDrive.totalGb} GB`
                          : `${activeDrive.label.en} · ${(activeDrive.totalGb - activeDrive.usedGb).toFixed(1)} GB free of ${activeDrive.totalGb} GB`
                      }
                      statusRight="NTFS · 64-BIT"
                    >
                      <div className="grid grid-cols-1 gap-5 p-4 sm:p-5 lg:grid-cols-12">
                        {/* Left Pane: Hard Disk Drives OR System Properties OR Network Drives */}
                        <div className="min-w-0 space-y-4 lg:col-span-8">
                          {commandView === "drives" ? (
                            <>
                              <div className="flex items-center justify-between gap-2 border-b border-[var(--w7a-rule)] pb-1.5">
                                <span className="text-xs font-bold text-[var(--w7a-accent-text)]">
                                  {isZh ? "硬盘驱动器 (3)" : "Hard Disk Drives (3)"}
                                </span>
                                <span className="w7a-mono text-[11px] text-[var(--w7a-ink-muted)]">
                                  1.07 TB Total
                                </span>
                              </div>

                              <div className="space-y-2.5">
                                {DRIVES.map((drv) => {
                                  const isSel = selectedDrive === drv.id;
                                  const freeGb = (drv.totalGb - drv.usedGb).toFixed(1);
                                  return (
                                    <button
                                      key={drv.id}
                                      type="button"
                                      onClick={() => setSelectedDrive(drv.id)}
                                      style={{
                                        borderColor: isSel
                                          ? "var(--w7a-accent)"
                                          : "var(--w7a-rule)",
                                        backgroundColor: isSel
                                          ? "var(--w7a-accent-soft)"
                                          : "var(--w7a-bg-surface)",
                                      }}
                                      className="flex w-full cursor-pointer items-center gap-3 rounded-[4px] border p-3 text-left transition-colors hover:border-[var(--w7a-accent)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                                    >
                                      <span
                                        style={{
                                          backgroundColor: "var(--w7a-bg-client)",
                                          borderColor: "var(--w7a-rule-strong)",
                                        }}
                                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-[4px] border text-[var(--w7a-accent-text)]"
                                      >
                                        <AeroIcon icon={HardDrive} size="md" />
                                      </span>
                                      <div className="min-w-0 flex-1 space-y-1.5">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                          <span className="truncate text-xs font-bold text-[var(--w7a-ink)]">
                                            {isZh ? drv.label.zh : drv.label.en}
                                          </span>
                                          <span
                                            className={`w7a-mono text-[11px] font-semibold ${
                                              drv.lowSpace
                                                ? "text-[var(--w7a-ruby-text)]"
                                                : "text-[var(--w7a-ink-secondary)]"
                                            }`}
                                          >
                                            {isZh
                                              ? `${freeGb} GB 可用，共 ${drv.totalGb} GB`
                                              : `${freeGb} GB free of ${drv.totalGb} GB`}
                                          </span>
                                        </div>

                                        {/* Authentic Win7 Horizontal Space Meter (Emerald / Ruby Low-Space) */}
                                        <div
                                          style={{
                                            borderColor: "var(--w7a-rule-strong)",
                                            backgroundColor: "var(--w7a-bg-sunken)",
                                          }}
                                          className="h-3.5 w-full overflow-hidden rounded-[2px] border p-[1px]"
                                        >
                                          <div
                                            style={{
                                              width: `${drv.percent}%`,
                                              backgroundColor: drv.lowSpace
                                                ? "var(--w7a-ruby)"
                                                : "var(--w7a-emerald)",
                                              backgroundImage:
                                                "linear-gradient(180deg, rgba(255,255,255,0.45) 0%, rgba(255,255,255,0.12) 48%, rgba(0,0,0,0.08) 52%, rgba(255,255,255,0.18) 100%)",
                                            }}
                                            className="h-full rounded-[1px]"
                                          />
                                        </div>
                                      </div>
                                    </button>
                                  );
                                })}
                              </div>
                            </>
                          ) : commandView === "system" ? (
                            <div className="space-y-3">
                              <div className="border-b border-[var(--w7a-rule)] pb-1.5 text-xs font-bold text-[var(--w7a-accent-text)]">
                                {isZh
                                  ? "查看有关计算机的基本信息"
                                  : "View basic information about your computer"}
                              </div>
                              <div
                                style={{
                                  borderColor: "var(--w7a-rule)",
                                  backgroundColor: "var(--w7a-bg-surface)",
                                }}
                                className="grid grid-cols-1 gap-2 rounded-[4px] border p-3.5 text-xs sm:grid-cols-2"
                              >
                                <div>
                                  <div className="text-[11px] text-[var(--w7a-ink-muted)]">
                                    {isZh ? "操作系统版本" : "Edition"}
                                  </div>
                                  <div className="font-semibold text-[var(--w7a-ink)]">
                                    PrismGlass 7 Ultimate · SP1
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[11px] text-[var(--w7a-ink-muted)]">
                                    {isZh ? "处理器" : "Processor"}
                                  </div>
                                  <div className="font-semibold text-[var(--w7a-ink)]">
                                    Core Quad Q9550 @ 2.83 GHz
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[11px] text-[var(--w7a-ink-muted)]">
                                    {isZh ? "已安装内存 (RAM)" : "Installed memory (RAM)"}
                                  </div>
                                  <div className="w7a-mono font-semibold text-[var(--w7a-ink)]">
                                    8.00 GB DDR3-1333
                                  </div>
                                </div>
                                <div>
                                  <div className="text-[11px] text-[var(--w7a-ink-muted)]">
                                    {isZh ? "图形子系统" : "Graphics"}
                                  </div>
                                  <div className="font-semibold text-[var(--w7a-ink)]">
                                    WDDM 1.1 · Hardware Aero Glass
                                  </div>
                                </div>
                              </div>
                              <AeroProgressBar
                                value={assessProgress}
                                label={
                                  assessing
                                    ? isZh
                                      ? "正在评估 Direct3D 与桌面玻璃性能..."
                                      : "Assessing Direct3D & desktop graphics..."
                                    : isZh
                                      ? "系统体验指数评估就绪"
                                      : "System performance assessment up to date"
                                }
                              />
                            </div>
                          ) : (
                            <div className="space-y-3">
                              <div className="border-b border-[var(--w7a-rule)] pb-1.5 text-xs font-bold text-[var(--w7a-accent-text)]">
                                {isZh ? "网络位置与共享卷 (2)" : "Network Locations (2)"}
                              </div>
                              <div className="space-y-2 text-xs">
                                {[
                                  {
                                    name: "\\\\STUDIO-NAS\\Photos_2009 (Z:)",
                                    meta: isZh ? "千兆局域网 · 已连接" : "Gigabit LAN · Connected",
                                    pct: 42,
                                  },
                                  {
                                    name: "\\\\HOME-SERVER\\Music_FLAC (Y:)",
                                    meta: isZh
                                      ? "家庭组共享 · 只读"
                                      : "HomeGroup Share · Read-only",
                                    pct: 61,
                                  },
                                ].map((net) => (
                                  <div
                                    key={net.name}
                                    style={{
                                      borderColor: "var(--w7a-rule)",
                                      backgroundColor: "var(--w7a-bg-surface)",
                                    }}
                                    className="rounded-[4px] border p-3"
                                  >
                                    <div className="mb-1.5 flex items-center justify-between gap-2">
                                      <span className="w7a-mono truncate font-semibold text-[var(--w7a-ink)]">
                                        {net.name}
                                      </span>
                                      <AeroBadge tone="emerald">{net.meta}</AeroBadge>
                                    </div>
                                    <AeroProgressBar value={net.pct} />
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Quick Launch Actions Bar */}
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            <AeroButton
                              size="sm"
                              variant="primary"
                              onClick={() => setStartOpen((v) => !v)}
                            >
                              <span>{isZh ? "打开开始菜单" : "Open Start Menu"}</span>
                            </AeroButton>
                            <AeroButton size="sm" loading={assessing} onClick={handleRunAssessment}>
                              <AeroIcon icon={RefreshCw} size="xs" />
                              <span>{isZh ? "重测体验指数" : "Re-run Assessment"}</span>
                            </AeroButton>
                          </div>
                        </div>

                        {/* Right Pane: Experience Index 7.4 Badge & Hardware Summary */}
                        <div
                          style={{
                            borderColor: "var(--w7a-rule)",
                            backgroundColor: "var(--w7a-bg-surface)",
                          }}
                          className="min-w-0 space-y-3.5 rounded-[5px] border p-4 lg:col-span-4"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xs font-bold text-[var(--w7a-ink)]">
                              {isZh ? "桌面体验指数" : "Experience Index"}
                            </span>
                            <span
                              style={{
                                backgroundImage: "var(--w7a-btn-primary-bg)",
                                borderColor: "var(--w7a-btn-primary-border)",
                                color: "var(--w7a-btn-primary-ink)",
                              }}
                              className="w7a-mono rounded-[4px] border px-2.5 py-1 text-base font-bold shadow-xs"
                            >
                              {experienceScore}
                            </span>
                          </div>

                          <div className="space-y-2 text-xs text-[var(--w7a-ink-secondary)]">
                            <div className="flex items-center justify-between">
                              <span>{isZh ? "处理器运算" : "Processor"}</span>
                              <span className="w7a-mono font-semibold text-[var(--w7a-ink)]">
                                7.4
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>{isZh ? "内存 (RAM)" : "Memory (RAM)"}</span>
                              <span className="w7a-mono font-semibold text-[var(--w7a-ink)]">
                                7.6
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>{isZh ? "Aero 桌面图形" : "Aero Graphics"}</span>
                              <span className="w7a-mono font-semibold text-[var(--w7a-emerald-text)]">
                                7.8
                              </span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span>{isZh ? "主硬盘传输" : "Primary Hard Disk"}</span>
                              <span className="w7a-mono font-semibold text-[var(--w7a-ink)]">
                                7.5
                              </span>
                            </div>
                          </div>

                          <div
                            style={{ borderColor: "var(--w7a-rule)" }}
                            className="border-t pt-2.5 text-[11px] leading-relaxed text-[var(--w7a-ink-muted)]"
                          >
                            {isZh
                              ? "基本分数由最低子分数决定。点击任务栏最右端玻璃细条可瞬间透视桌面小工具。"
                              : "Base score is determined by the lowest subscore. Click the right-edge Superbar sliver to peek at desktop gadgets."}
                          </div>
                        </div>
                      </div>
                    </AeroWindow>
                  </div>
                ) : (
                  <div className="flex min-h-[260px] flex-col items-center justify-center gap-3 rounded-[7px] border border-white/40 bg-[#0b2a4f]/40 p-6 text-center text-white backdrop-blur-sm">
                    <div className="text-sm font-semibold">
                      {isZh ? "桌面窗口已最小化至任务栏" : "Desktop window minimized to Superbar"}
                    </div>
                    <AeroButton variant="primary" size="sm" onClick={() => setComputerOpen(true)}>
                      <span>{isZh ? "重新打开计算机窗口" : "Reopen Computer Window"}</span>
                    </AeroButton>
                  </div>
                )}
              </div>

              {/* Right Column: Translucent Desktop Gadgets (Clearly Revealed Under Aero Peek) */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-2 lg:grid-cols-1 lg:content-start">
                {/* Mini Analog Glass Clock Gadget */}
                <div
                  style={{
                    backgroundColor: "rgba(18, 44, 74, 0.42)",
                    borderColor: "rgba(210, 238, 255, 0.52)",
                    boxShadow:
                      "0 8px 20px rgba(4, 20, 44, 0.32), inset 0 1px 0 rgba(255,255,255,0.5)",
                  }}
                  className="flex flex-col items-center rounded-[7px] border p-3 text-white backdrop-blur-md"
                >
                  <svg viewBox="0 0 80 80" className="h-18 w-18" aria-hidden="true">
                    <circle
                      cx="40"
                      cy="40"
                      r="36"
                      fill="#f5f9fe"
                      stroke="#74bce8"
                      strokeWidth="3"
                    />
                    <circle cx="40" cy="40" r="31" fill="none" stroke="#c3d9ee" strokeWidth="1" />
                    {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
                      <line
                        key={deg}
                        x1="40"
                        y1="11"
                        x2="40"
                        y2={deg % 90 === 0 ? "16" : "13.5"}
                        stroke="#193a5e"
                        strokeWidth={deg % 90 === 0 ? "2" : "1.1"}
                        transform={`rotate(${deg} 40 40)`}
                      />
                    ))}
                    <line
                      x1="40"
                      y1="40"
                      x2="40"
                      y2="23"
                      stroke="#0c2640"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      transform="rotate(334 40 40)"
                    />
                    <line
                      x1="40"
                      y1="40"
                      x2="40"
                      y2="16"
                      stroke="#145699"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      transform="rotate(42 40 40)"
                    />
                    <line
                      x1="40"
                      y1="44"
                      x2="40"
                      y2="15"
                      stroke="#c92a22"
                      strokeWidth="1"
                      transform="rotate(148 40 40)"
                    />
                    <circle cx="40" cy="40" r="2.6" fill="#0c2640" />
                    <path
                      d="M12 36 C20 14, 60 14, 68 36 C54 27, 26 27, 12 36 Z"
                      fill="#ffffff"
                      opacity="0.45"
                    />
                  </svg>
                  <div className="w7a-mono mt-1.5 text-[11px] font-semibold text-[#eef8ff]">
                    11:07 AM
                  </div>
                </div>

                {/* Mini Weather Desktop Gadget */}
                <div
                  style={{
                    backgroundColor: "rgba(18, 44, 74, 0.45)",
                    borderColor: "rgba(210, 238, 255, 0.52)",
                    boxShadow:
                      "0 8px 20px rgba(4, 20, 44, 0.32), inset 0 1px 0 rgba(255,255,255,0.5)",
                  }}
                  className="rounded-[7px] border p-3 text-white backdrop-blur-md"
                >
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <div className="text-[10.5px] font-medium text-[#cfeaff]">
                        {isZh ? "西雅图" : "Seattle"}
                      </div>
                      <div className="w7a-mono text-lg font-bold text-white">18°C</div>
                    </div>
                    <AeroIcon icon={CloudSun} size="lg" className="text-[#ffe07d]" />
                  </div>
                  <div className="mt-1 text-[10.5px] text-[#dff2ff]">
                    {isZh ? "多云转晴 · 微风" : "Partly Sunny"}
                  </div>
                </div>
              </div>
            </div>

            {/* Classic Two-Column Windows 7 Glass Start Menu Overlay */}
            {startOpen ? (
              <div className="relative z-30 mt-4 max-w-[430px]">
                <div
                  style={{
                    backgroundColor: "rgba(22, 48, 78, 0.86)",
                    backgroundImage: "var(--w7a-glass-glint)",
                    borderColor: "rgba(190, 228, 255, 0.72)",
                    boxShadow:
                      "0 20px 44px rgba(4, 16, 36, 0.62), inset 0 0 0 1px rgba(255,255,255,0.48)",
                  }}
                  className="w7a-window-appear rounded-[7px] border p-2 backdrop-blur-lg"
                >
                  <div className="grid grid-cols-12 gap-2">
                    {/* Left Column: Pinned Apps + Instant Working Search */}
                    <div
                      style={{
                        backgroundColor: "var(--w7a-bg-client)",
                        borderColor: "var(--w7a-rule-strong)",
                      }}
                      className="col-span-7 flex flex-col justify-between rounded-[4px] border p-2"
                    >
                      <div className="space-y-1">
                        {filteredPrograms.length > 0 ? (
                          filteredPrograms.map((prog) => (
                            <button
                              key={prog.label}
                              type="button"
                              onClick={() => openDesktopApp(prog.id)}
                              className="flex w-full cursor-pointer items-center gap-2 rounded-[3px] px-2 py-1.5 text-left transition-colors hover:bg-[var(--w7a-accent-soft)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                            >
                              <span
                                style={{
                                  backgroundColor: "var(--w7a-accent-soft)",
                                  color: "var(--w7a-accent-text)",
                                }}
                                className="flex h-6 w-6 shrink-0 items-center justify-center rounded-[3px]"
                              >
                                <AeroIcon icon={prog.icon} size="xs" />
                              </span>
                              <span className="min-w-0">
                                <span className="block truncate text-xs font-semibold text-[var(--w7a-ink)]">
                                  {prog.label}
                                </span>
                                <span className="block truncate text-[10px] text-[var(--w7a-ink-muted)]">
                                  {prog.sub}
                                </span>
                              </span>
                            </button>
                          ))
                        ) : (
                          <div className="px-2 py-4 text-center text-[11px] text-[var(--w7a-ink-muted)]">
                            {isZh ? "未找到匹配程序" : "No programs matched"}
                          </div>
                        )}
                      </div>

                      {/* Instant Start Menu Search Input */}
                      <div className="mt-2 border-t border-[var(--w7a-rule)] pt-2">
                        <div className="relative">
                          <input
                            type="text"
                            value={startQuery}
                            onChange={(e) => setStartQuery(e.target.value)}
                            placeholder={
                              isZh ? "搜索程序和文件..." : "Search programs and files..."
                            }
                            aria-label={isZh ? "搜索程序和文件" : "Search programs and files"}
                            style={{
                              borderColor: "var(--w7a-rule-strong)",
                              backgroundColor: "var(--w7a-bg-sunken)",
                              color: "var(--w7a-ink)",
                            }}
                            className="h-7.5 w-full rounded-[3px] border pr-7 pl-2 text-xs placeholder:text-[var(--w7a-ink-muted)] focus-visible:outline-2 focus-visible:outline-[var(--w7a-focus)]"
                          />
                          {startQuery ? (
                            <button
                              type="button"
                              onClick={() => setStartQuery("")}
                              aria-label={isZh ? "清空搜索" : "Clear search"}
                              className="absolute top-1.5 right-1.5 cursor-pointer text-[var(--w7a-ink-muted)] hover:text-[var(--w7a-ink)]"
                            >
                              <AeroIcon icon={X} size="xs" />
                            </button>
                          ) : (
                            <AeroIcon
                              icon={Search}
                              size="xs"
                              className="pointer-events-none absolute top-2 right-2 text-[var(--w7a-ink-muted)]"
                            />
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Right Column: User Avatar, Classic Places, Shut Down Split Button */}
                    <div className="col-span-5 flex flex-col justify-between p-1 text-xs text-[#f0f8ff]">
                      <div>
                        {/* Framed Frosted Glass User Avatar */}
                        <div className="mb-2.5 flex items-center gap-2 px-1">
                          <span
                            style={{
                              background:
                                "linear-gradient(180deg, #b8e8ff 0%, #3a96e0 55%, #12569c 100%)",
                              boxShadow:
                                "0 3px 8px rgba(4,16,36,0.45), inset 0 1px 0 rgba(255,255,255,0.85)",
                            }}
                            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[5px] border border-white/80 text-white"
                          >
                            <AeroIcon icon={User} size="md" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-xs font-bold">
                              {isZh ? "林汐" : "Lin Xi"}
                            </div>
                            <div className="truncate text-[10px] text-[#bfe2ff]">
                              {isZh ? "本地管理员" : "Administrator"}
                            </div>
                          </div>
                        </div>

                        <div className="space-y-0.5">
                          {RIGHT_MENU_PLACES.map((place) => (
                            <button
                              key={place.label}
                              type="button"
                              onClick={() => openDesktopApp(place.target)}
                              className={`flex w-full cursor-pointer items-center justify-between rounded-[3px] px-2 py-1.5 text-left text-[11.5px] text-[#eaf6ff] hover:bg-white/16 focus-visible:outline-2 focus-visible:outline-white ${
                                place.bold ? "font-bold" : "font-medium"
                              }`}
                            >
                              <span className="truncate">{place.label}</span>
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Classic Shut Down Split Button */}
                      <div className="relative mt-3 pt-2">
                        {powerMenuOpen ? (
                          <div
                            style={{
                              backgroundColor: "var(--w7a-bg-client)",
                              borderColor: "var(--w7a-rule-strong)",
                            }}
                            className="mb-1.5 space-y-0.5 rounded-[4px] border p-1 text-[var(--w7a-ink)] shadow-lg"
                          >
                            {POWER_ACTIONS.map((act) => (
                              <button
                                key={act.id}
                                type="button"
                                onClick={() => {
                                  setPowerNotice(act.notice);
                                  setPowerMenuOpen(false);
                                  setStartOpen(false);
                                }}
                                className="flex w-full cursor-pointer items-center rounded-[2px] px-2 py-1 text-left text-[11px] font-medium hover:bg-[var(--w7a-accent-soft)] hover:text-[var(--w7a-accent-text)]"
                              >
                                {act.label}
                              </button>
                            ))}
                          </div>
                        ) : null}
                        <div className="flex overflow-hidden rounded-[3px] border border-[#96c8f2]/70 shadow-xs">
                          <button
                            type="button"
                            onClick={() => {
                              setPowerNotice(
                                isZh
                                  ? "关机指令已拦截（演示模式）：所有窗口保持开启。"
                                  : "Shut down intercepted (demo mode): open windows preserved."
                              );
                              setStartOpen(false);
                              setPowerMenuOpen(false);
                            }}
                            style={{
                              backgroundImage:
                                "linear-gradient(180deg, rgba(164,212,250,0.45) 0%, rgba(56,112,172,0.55) 48%, rgba(28,70,122,0.72) 52%, rgba(52,102,158,0.64) 100%)",
                            }}
                            className="flex flex-1 cursor-pointer items-center justify-center gap-1.5 px-2 py-1.5 text-[11.5px] font-semibold text-white hover:brightness-115 focus-visible:outline-2 focus-visible:outline-white"
                          >
                            <AeroIcon icon={Power} size="xs" />
                            <span>{isZh ? "关机" : "Shut down"}</span>
                          </button>
                          <button
                            type="button"
                            aria-label={isZh ? "更多电源选项" : "More power options"}
                            aria-expanded={powerMenuOpen}
                            onClick={() => setPowerMenuOpen((v) => !v)}
                            style={{
                              backgroundImage:
                                "linear-gradient(180deg, rgba(164,212,250,0.45) 0%, rgba(56,112,172,0.55) 48%, rgba(28,70,122,0.72) 52%, rgba(52,102,158,0.64) 100%)",
                            }}
                            className="flex w-7 cursor-pointer items-center justify-center border-l border-[#96c8f2]/55 text-white hover:brightness-115 focus-visible:outline-2 focus-visible:outline-white"
                          >
                            <AeroIcon icon={ChevronRight} size="xs" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ) : null}
          </div>

          {/* Pinned Bottom Smoked Glass Superbar */}
          <div className="relative z-20">
            <AeroSuperbar
              startOpen={startOpen}
              onStartClick={() => {
                setStartOpen((v) => !v);
                setPowerMenuOpen(false);
              }}
              pinnedApps={PINNED_BAR_APPS}
              activeAppId={activeApp}
              onSelectApp={(id) => openDesktopApp(id as DesktopAppId)}
              peekActive={peekMode}
              onTogglePeek={() => {
                setPeekMode((v) => !v);
                setStartOpen(false);
              }}
              trayTime="11:07 AM"
              trayDate="2009/10/22"
            />
          </div>
        </section>
      </div>
    </div>
  );
}
