import { Check, Copy, Sparkles } from "lucide-react";
import * as React from "react";
import {
  RosBevelWell,
  RosButton,
  RosDesktopIcon,
  RosGroupBox,
  RosIcon,
  RosPixelGlyph,
  RosProgressBlocks,
  RosShell,
  RosTaskbar,
  RosWindow,
  type RosGlyphKind,
  type RosLocale,
  type RosWallpaperMode,
} from "../primitives";

type HeroTabId = "suite" | "hardware" | "audio";

interface DesktopShortcut {
  id: string;
  icon: RosGlyphKind;
  label: { zh: string; en: string };
  note: { zh: string; en: string };
}

const DESKTOP_SHORTCUTS: DesktopShortcut[] = [
  {
    id: "readme",
    icon: "notepad",
    label: { zh: "README.TXT", en: "README.TXT" },
    note: {
      zh: "Sunset-96 个人工作站发行说明：内含合成器电台、磁盘维护与拨号上网套件。",
      en: "Sunset-96 Workstation release notes: bundled synth radio, disk tools, and dial-up suite.",
    },
  },
  {
    id: "synth",
    icon: "cd",
    label: { zh: "SYNTH_FM", en: "SYNTH_FM" },
    note: {
      zh: "正在后台缓存 1996 海岸线合成器广播频道 · 44.1kHz 立体声。",
      en: "Buffering 1996 Coastline Synth FM broadcast · 44.1kHz stereo.",
    },
  },
  {
    id: "archive",
    icon: "floppy",
    label: { zh: "DISK_A:\\", en: "DISK_A:\\" },
    note: {
      zh: "3.5 英寸高密度软盘 · 剩余 412 KB 可用扇区。",
      en: "3.5-inch HD Floppy Disk · 412 KB free sectors remaining.",
    },
  },
  {
    id: "net",
    icon: "modem",
    label: { zh: "DIAL_56K", en: "DIAL_56K" },
    note: {
      zh: "COM2 调制解调器待命 · V.90 握手协议已就绪。",
      en: "COM2 Modem standby · V.90 handshake protocol ready.",
    },
  },
];

export default function RetroOsLandingExample({ locale = "zh" }: { locale?: RosLocale }) {
  const isZh = locale === "zh";

  const [wallpaper, setWallpaper] = React.useState<RosWallpaperMode>("teal");
  const [selectedIconId, setSelectedIconId] = React.useState<string>("readme");
  const [activeTab, setActiveTab] = React.useState<HeroTabId>("suite");
  const [startMenuOpen, setStartMenuOpen] = React.useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const selectedShortcut =
    DESKTOP_SHORTCUTS.find((s) => s.id === selectedIconId) ?? DESKTOP_SHORTCUTS[0];

  const handleCopyInvite = () => {
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <RosShell wallpaper={wallpaper} className="flex min-h-[680px] flex-col justify-between">
      {/* Main Desktop Stage (No toy skin toolbar blocking above-the-fold) */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-4 px-3 pt-4 pb-2 sm:px-5 lg:flex-row lg:items-start">
        {/* Selectable Desktop Icons Column */}
        <aside className="flex min-w-0 shrink-0 flex-row flex-wrap gap-2 lg:w-[92px] lg:flex-col">
          {DESKTOP_SHORTCUTS.map((sc) => (
            <RosDesktopIcon
              key={sc.id}
              icon={sc.icon}
              label={isZh ? sc.label.zh : sc.label.en}
              selected={selectedIconId === sc.id}
              onClick={() => {
                setSelectedIconId(sc.id);
                setStartMenuOpen(false);
              }}
            />
          ))}
        </aside>

        {/* Floating Interactive Windows Grid */}
        <div className="grid min-w-0 flex-1 grid-cols-1 gap-4 lg:grid-cols-12">
          {/* Primary Workstation Welcome Window */}
          <RosWindow
            era="win95"
            icon="computer"
            title={
              isZh
                ? "SUNSET_96.EXE — 海岸线个人工作站套件"
                : "SUNSET_96.EXE — COASTLINE WORKSTATION SUITE"
            }
            className="min-w-0 lg:col-span-8"
            menuBar={
              <>
                <button
                  type="button"
                  onClick={() => setActiveTab("suite")}
                  className="cursor-pointer font-bold hover:underline focus-visible:outline-1 focus-visible:outline-dotted"
                >
                  {isZh ? "应用套件" : "Suite"}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    setWallpaper((w) =>
                      w === "teal" ? "dither" : w === "dither" ? "checker" : "teal"
                    )
                  }
                  className="cursor-pointer hover:underline focus-visible:outline-1 focus-visible:outline-dotted"
                >
                  {isZh ? "桌面壁纸" : "Wallpaper"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDialog(true)}
                  className="cursor-pointer hover:underline focus-visible:outline-1 focus-visible:outline-dotted"
                >
                  {isZh ? "安装向导..." : "Setup..."}
                </button>
              </>
            }
            statusBar={
              <>
                <div className="ros-bevel-tray min-w-0 flex-1 truncate px-2 py-0.5">
                  {isZh ? selectedShortcut.note.zh : selectedShortcut.note.en}
                </div>
                <div className="ros-bevel-tray shrink-0 px-2 py-0.5">COASTLINE 96 · VER 4.1</div>
              </>
            }
          >
            <div className="space-y-4">
              {/* Retro Banner Plate */}
              <div className="ros-dither-checker p-3 sm:p-4">
                <div className="ros-bevel-raised p-4">
                  <div className="mb-2 flex flex-wrap items-center gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--ros-selection)",
                        color: "var(--ros-selection-ink)",
                      }}
                      className="ros-font-pixel px-2 py-0.5 text-[10px] font-bold"
                    >
                      EDITION 1996
                    </span>
                    <span className="ros-bevel-tray px-2 py-0.5 text-[10px] font-bold">
                      VGA 256-COLOR
                    </span>
                    <span className="ros-bevel-tray px-2 py-0.5 text-[10px] font-bold">
                      16-BIT STEREO
                    </span>
                  </div>

                  <h1 className="ros-font-pixel text-xl leading-snug font-bold text-[var(--ros-ink)] sm:text-3xl">
                    {isZh ? "重返 1996 海岸线数字工作台。" : "COASTLINE 96 PERSONAL WORKSTATION."}
                  </h1>

                  <p className="mt-2.5 max-w-[60ch] text-xs leading-relaxed text-[var(--ros-ink-secondary)]">
                    {isZh
                      ? "一台开机即用的复古个人电脑工作站：内置本地磁盘资源管理器、16 位合成器广播电台、VGA 像素画板与 56k 拨号网络控制面板。"
                      : "A ready-to-boot 1996 desktop environment bundling local disk management, 16-bit synth FM radio, VGA pixel paint, and 56k dial-up networking."}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <RosButton defaultAction onClick={() => setShowDialog(true)}>
                      <RosPixelGlyph kind="floppy" size={14} />
                      <span>{isZh ? "安装系统软盘" : "Run Floppy Setup"}</span>
                    </RosButton>
                    <RosButton
                      onClick={() =>
                        setActiveTab((t) =>
                          t === "suite" ? "hardware" : t === "hardware" ? "audio" : "suite"
                        )
                      }
                    >
                      <RosIcon icon={Sparkles} size={13} />
                      <span>{isZh ? "浏览工作站模块" : "Explore Modules"}</span>
                    </RosButton>
                    <RosButton onClick={handleCopyInvite}>
                      <RosIcon icon={copiedCmd ? Check : Copy} size={13} />
                      <span>
                        {copiedCmd
                          ? isZh
                            ? "已复制局域网地址"
                            : "Copied LAN Address"
                          : isZh
                            ? "复制共享路径"
                            : "Copy Share Path"}
                      </span>
                    </RosButton>
                  </div>
                </div>
              </div>

              {/* Interactive Workstation Suite Tabs */}
              <div className="min-w-0">
                <div className="flex flex-wrap gap-0.5 pl-1">
                  {(
                    [
                      { id: "suite", zh: "工作站套件", en: "Workstation Suite" },
                      { id: "hardware", zh: "硬件配置", en: "Hardware Bus" },
                      { id: "audio", zh: "广播声卡", en: "Audio Deck" },
                    ] as const
                  ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                          active
                            ? "ros-bevel-raised relative z-10 -mb-[2px] pb-2"
                            : "ros-btn opacity-90"
                        } cursor-pointer px-3 py-1 text-[11px] font-bold text-[var(--ros-ink)] focus-visible:outline-1 focus-visible:outline-dotted focus-visible:outline-[var(--ros-ink)]`}
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>

                <div className="ros-bevel-raised p-3">
                  {activeTab === "suite" && (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          glyph: "folder" as RosGlyphKind,
                          titleZh: "本地与软盘管理",
                          titleEn: "Disk & Floppy Tree",
                          descZh: "浏览 C:\\ 工程目录与 3.5 英寸软盘归档，一键校验扇区健康。",
                          descEn:
                            "Browse C:\\ studio folders and 3.5-inch floppy backups with sector checks.",
                        },
                        {
                          glyph: "cd" as RosGlyphKind,
                          titleZh: "海岸线电台",
                          titleEn: "Coastline Synth FM",
                          descZh: "内置 44.1kHz 立体声光盘播放器与 12 段硬件频谱指示灯。",
                          descEn:
                            "Built-in 44.1kHz stereo CD deck with live 12-band spectrum readout.",
                        },
                        {
                          glyph: "modem" as RosGlyphKind,
                          titleZh: "56k 拨号工作组",
                          titleEn: "56k Workgroup LAN",
                          descZh: "支持 COM 串口握手诊断与 STUDIO_LAN 共享磁盘挂载。",
                          descEn:
                            "Serial COM handshake diagnostics and shared STUDIO_LAN drive mounting.",
                        },
                      ].map((card) => (
                        <RosBevelWell key={card.titleEn} className="p-2.5">
                          <div className="mb-1.5 flex items-center gap-2">
                            <RosPixelGlyph kind={card.glyph} size={20} />
                            <span className="text-xs font-bold text-[var(--ros-ink)]">
                              {isZh ? card.titleZh : card.titleEn}
                            </span>
                          </div>
                          <p className="text-[11px] leading-relaxed text-[var(--ros-ink-secondary)]">
                            {isZh ? card.descZh : card.descEn}
                          </p>
                        </RosBevelWell>
                      ))}
                    </div>
                  )}

                  {activeTab === "hardware" && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <RosBevelWell className="p-2.5 text-xs">
                        <div className="font-bold text-[var(--ros-ink)]">
                          {isZh ? "主板与存储控制器" : "Mainboard & Storage"}
                        </div>
                        <div className="mt-1 space-y-0.5 text-[11px] text-[var(--ros-ink-secondary)]">
                          <div>CPU: P5-133 MHz · L2 256 KB</div>
                          <div>RAM: 640 KB Base + 32 MB EDO</div>
                          <div>HDD C:\: 1.2 GB IDE (FAT16)</div>
                          <div>FDD A:\: 1.44 MB 3.5&quot; HD</div>
                        </div>
                      </RosBevelWell>
                      <RosBevelWell className="p-2.5 text-xs">
                        <div className="font-bold text-[var(--ros-ink)]">
                          {isZh ? "图形与扩展端口" : "Graphics & I/O Ports"}
                        </div>
                        <div className="mt-1 space-y-0.5 text-[11px] text-[var(--ros-ink-secondary)]">
                          <div>VIDEO: SVGA 800×600 · 256C</div>
                          <div>SOUND: SB-16 IRQ 5 · DMA 1</div>
                          <div>MODEM: COM2 · V.90 56,600 BPS</div>
                          <div>LAN: NE2000 STUDIO_LAN</div>
                        </div>
                      </RosBevelWell>
                    </div>
                  )}

                  {activeTab === "audio" && (
                    <RosBevelWell className="space-y-2 p-3 text-xs">
                      <div className="ros-font-pixel text-sm font-bold text-[var(--ros-ink)]">
                        COASTLINE 96 —{" "}
                        {isZh ? "16 位波表合成器音频卡" : "16-Bit Wavetable Synth Card"}
                      </div>
                      <div className="text-xs font-medium text-[var(--ros-ink-secondary)]">
                        {isZh
                          ? "支持双通道 CD-Audio 直通、MIDI 合成器混音与系统事件和弦音效。"
                          : "Supports dual-channel CD-Audio pass-through, MIDI synth mixing, and desktop chimes."}
                      </div>
                      <div
                        style={{
                          backgroundColor: "var(--ros-lcd-bg)",
                          color: "var(--ros-lcd-ink)",
                        }}
                        className="ros-font-lcd inline-block px-2 py-0.5 text-lg tracking-[0.06em]"
                      >
                        STEREO DAC READY // 44.1 KHZ · 16-BIT PCM
                      </div>
                    </RosBevelWell>
                  )}
                </div>
              </div>
            </div>
          </RosWindow>

          {/* Companion Telemetry & Radio Status Window */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-4">
            <RosWindow
              era="win95"
              icon="chip"
              active={false}
              title={isZh ? "SYS_INFO.EXE — 系统状态" : "SYS_INFO.EXE — HARDWARE MONITOR"}
            >
              <div className="space-y-3">
                <RosGroupBox legend={isZh ? "硬件规格" : "Machine Specs"}>
                  <dl className="space-y-1.5 text-[11px]">
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">{isZh ? "处理器" : "CPU"}</dt>
                      <dd className="font-bold text-[var(--ros-ink)]">P5-133 MHz</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">
                        {isZh ? "基础内存" : "Base RAM"}
                      </dt>
                      <dd className="font-bold text-[var(--ros-ink)]">640 KB + 32 MB</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">
                        {isZh ? "显示输出" : "Display"}
                      </dt>
                      <dd className="font-bold text-[var(--ros-ink)]">800×600 · 256C</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">
                        {isZh ? "磁盘驱动器" : "Drive A:"}
                      </dt>
                      <dd className="font-bold text-[var(--ros-ink)]">1.44 MB HD</dd>
                    </div>
                  </dl>
                </RosGroupBox>

                <RosProgressBlocks
                  percent={68}
                  blocks={10}
                  label={isZh ? "显存占用 VRAM" : "VRAM Buffer"}
                />
              </div>
            </RosWindow>

            <RosWindow
              era="win95"
              icon="cd"
              active={false}
              title={isZh ? "COAST_FM.WAV — 迷你电台" : "COAST_FM.WAV — MINI RADIO"}
            >
              <div className="space-y-2.5">
                <div
                  style={{ backgroundColor: "var(--ros-lcd-bg)", color: "var(--ros-lcd-ink)" }}
                  className="ros-bevel-sunken flex items-center justify-between gap-2 px-2.5 py-2"
                >
                  <div className="min-w-0">
                    <div className="ros-font-lcd truncate text-lg leading-none">
                      CH-04 // PALM SYNTH 96
                    </div>
                    <div
                      style={{ color: "var(--ros-lcd-amber)" }}
                      className="mt-1 text-[10px] font-bold"
                    >
                      STEREO · 128 KBPS
                    </div>
                  </div>
                  <div className="flex shrink-0 items-end gap-1">
                    {[0, 150, 300, 90].map((d, i) => (
                      <div
                        key={i}
                        style={{
                          backgroundColor: "var(--ros-lcd-ink)",
                          animationDelay: `${d}ms`,
                        }}
                        className="ros-eq-bar h-5 w-1.5"
                      />
                    ))}
                  </div>
                </div>
                <div className="flex justify-between gap-1.5">
                  <RosButton size="xs" className="flex-1">
                    |&lt;
                  </RosButton>
                  <RosButton size="xs" pressed className="flex-1">
                    ▶ {isZh ? "播" : "PLAY"}
                  </RosButton>
                  <RosButton size="xs" className="flex-1">
                    &gt;|
                  </RosButton>
                </div>
              </div>
            </RosWindow>

            {/* Optional Interactive Dialog Alert */}
            {showDialog ? (
              <RosWindow
                era="win95"
                icon="floppy"
                title={isZh ? "安装就绪 — SETUP.EXE" : "SETUP.EXE — READY"}
                onClose={() => setShowDialog(false)}
              >
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <RosPixelGlyph kind="floppy" size={28} />
                    <p className="min-w-0 leading-relaxed text-[var(--ros-ink)]">
                      {isZh
                        ? "已将 Sunset-96 声卡与拨号驱动写入 C:\\SUNSET96\\SYSTEM.INI，软盘镜像校验全部通过。"
                        : "Sunset-96 audio and dial-up drivers staged in C:\\SUNSET96\\SYSTEM.INI. Floppy integrity check passed."}
                    </p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <RosButton size="sm" defaultAction onClick={() => setShowDialog(false)}>
                      {isZh ? "确定" : "OK"}
                    </RosButton>
                  </div>
                </div>
              </RosWindow>
            ) : null}
          </div>
        </div>
      </div>

      {/* Bottom Interactive Taskbar & Start Menu */}
      <div className="mt-4">
        <RosTaskbar
          locale={locale}
          activeWindowTitle="SUNSET_96.EXE"
          windows={[
            { id: "main", title: "SUNSET_96.EXE", icon: "computer", active: true },
            { id: "sys", title: "SYS_INFO.EXE", icon: "chip", active: false },
          ]}
          startMenuOpen={startMenuOpen}
          onToggleStartMenu={() => setStartMenuOpen((o) => !o)}
          startMenuItems={[
            {
              id: "suite",
              icon: "computer",
              label: isZh ? "查看工作站套件" : "Open Workstation Suite",
              onClick: () => {
                setActiveTab("suite");
                setStartMenuOpen(false);
              },
            },
            {
              id: "dither",
              icon: "notepad",
              label: isZh ? "切换桌面底纹" : "Cycle Desktop Pattern",
              onClick: () => {
                setWallpaper((w) =>
                  w === "teal" ? "dither" : w === "dither" ? "checker" : "teal"
                );
                setStartMenuOpen(false);
              },
            },
            {
              id: "setup",
              icon: "floppy",
              label: isZh ? "运行软盘安装向导..." : "Run Floppy Setup...",
              onClick: () => {
                setShowDialog(true);
                setStartMenuOpen(false);
              },
            },
          ]}
        />
      </div>
    </RosShell>
  );
}
