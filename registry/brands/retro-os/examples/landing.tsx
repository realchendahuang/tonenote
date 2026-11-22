import * as React from "react";
import { Check, Copy, Sparkles } from "lucide-react";
import {
  RosBevelWell,
  RosButton,
  RosDesktopIcon,
  RosEraToolbar,
  RosGroupBox,
  RosIcon,
  RosPixelGlyph,
  RosProgressBlocks,
  RosShell,
  RosTaskbar,
  RosWindow,
  type RosEraMode,
  type RosGlyphKind,
  type RosLocale,
  type RosWallpaperMode,
} from "../primitives";

type HeroTabId = "overview" | "bevel" | "fonts";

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
      zh: "复古 90s 桌面规范：4 边 2px 斜角 + 0px 直角 + 0ms 瞬切反馈。",
      en: "Retro 90s Spec: 4-edge 2px pixel bevels, 0px corners, 0ms instant snap.",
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

  const [era, setEra] = React.useState<RosEraMode>("win95");
  const [wallpaper, setWallpaper] = React.useState<RosWallpaperMode>("teal");
  const [selectedIconId, setSelectedIconId] = React.useState<string>("readme");
  const [activeTab, setActiveTab] = React.useState<HeroTabId>("overview");
  const [startMenuOpen, setStartMenuOpen] = React.useState(false);
  const [showDialog, setShowDialog] = React.useState(false);
  const [copiedCmd, setCopiedCmd] = React.useState(false);

  const selectedShortcut =
    DESKTOP_SHORTCUTS.find((s) => s.id === selectedIconId) ?? DESKTOP_SHORTCUTS[0];

  const handleCopySpec = () => {
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1600);
  };

  return (
    <RosShell wallpaper={wallpaper} className="flex min-h-[680px] flex-col justify-between">
      {/* Top Era Bar (acts like Classic Desktop Switcher) */}
      <div className="p-2 sm:p-3">
        <RosEraToolbar
          era={era}
          onEraChange={setEra}
          wallpaper={wallpaper}
          onWallpaperChange={setWallpaper}
          locale={locale}
          desktopLabel={
            isZh ? "POOL-96 STUDIO // 复古桌面展台" : "POOL-96 STUDIO // 90S DESKTOP SHOWCASE"
          }
        />
      </div>

      {/* Main Desktop Stage */}
      <div className="mx-auto flex w-full max-w-[1220px] flex-1 flex-col gap-4 px-3 py-2 sm:px-5 lg:flex-row lg:items-start">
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
          {/* Primary Showcase Window */}
          <RosWindow
            era={era}
            icon="computer"
            title={
              isZh
                ? "SUNSET_96.EXE — 复古 90s 桌面设计系统"
                : "SUNSET_96.EXE — RETRO 90S DESKTOP DESIGN SYSTEM"
            }
            className="min-w-0 lg:col-span-8"
            menuBar={
              <>
                <button
                  type="button"
                  onClick={() => setEra((e) => (e === "win95" ? "sys7" : "win95"))}
                  className="cursor-pointer font-bold hover:underline"
                >
                  {isZh ? "切换标题栏纪元" : "Toggle Era Chrome"}
                </button>
                <button
                  type="button"
                  onClick={() => setWallpaper((w) => (w === "teal" ? "dither" : w === "dither" ? "checker" : "teal"))}
                  className="cursor-pointer hover:underline"
                >
                  {isZh ? "更换桌面底纹" : "Cycle Wallpaper"}
                </button>
                <button
                  type="button"
                  onClick={() => setShowDialog(true)}
                  className="cursor-pointer hover:underline"
                >
                  {isZh ? "关于系统..." : "About System..."}
                </button>
              </>
            }
            statusBar={
              <>
                <div className="ros-bevel-tray min-w-0 flex-1 truncate px-2 py-0.5">
                  {isZh ? selectedShortcut.note.zh : selectedShortcut.note.en}
                </div>
                <div className="ros-bevel-tray shrink-0 px-2 py-0.5">
                  {era === "win95" ? "95-GRADIENT" : "SYS7-PINSTRIPE"}
                </div>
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
                      0PX RADIUS
                    </span>
                  </div>

                  <h1 className="ros-font-pixel text-xl leading-snug font-bold text-[var(--ros-ink)] sm:text-3xl">
                    {isZh
                      ? "让每个像素边界都发出清脆机械回响。"
                      : "PIXEL-BEVEL SOFTWARE WITH ZERO BLUR."}
                  </h1>

                  <p className="mt-2.5 max-w-[60ch] text-xs leading-relaxed text-[var(--ros-ink-secondary)]">
                    {isZh
                      ? "重温个人计算机最迷人的黄金年代：经典青绿 #008080 桌面、战舰灰 #c0c0c0 立体斜角窗口、一键切换的经典细条纹 / 95 深蓝标题栏，以及零延迟机械按压手感。"
                      : "Relive the tactile golden era of personal computing: #008080 teal desktop canvas, #c0c0c0 4-edge pixel-bevel windows, live Pinstripe vs 95 Navy titlebars, and crisp 0ms mechanical clicks."}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center gap-2">
                    <RosButton
                      defaultAction
                      onClick={() => setEra((e) => (e === "win95" ? "sys7" : "win95"))}
                    >
                      <RosIcon icon={Sparkles} size={13} />
                      <span>
                        {era === "win95"
                          ? isZh
                            ? "切至经典细条纹标题栏"
                            : "Switch to Classic Pinstripe"
                          : isZh
                            ? "切至 95 深蓝渐变标题栏"
                            : "Switch to 95 Navy Gradient"}
                      </span>
                    </RosButton>
                    <RosButton onClick={() => setShowDialog(true)}>
                      <RosPixelGlyph kind="floppy" size={14} />
                      <span>{isZh ? "运行安装向导" : "Launch Setup Dialog"}</span>
                    </RosButton>
                    <RosButton onClick={handleCopySpec}>
                      <RosIcon icon={copiedCmd ? Check : Copy} size={13} />
                      <span>
                        {copiedCmd
                          ? isZh
                            ? "已复制规范指令"
                            : "Copied Token Spec"
                          : isZh
                            ? "复制规范"
                            : "Copy Tokens"}
                      </span>
                    </RosButton>
                  </div>
                </div>
              </div>

              {/* Interactive Classic Feature Tabs */}
              <div className="min-w-0">
                <div className="flex flex-wrap gap-0.5 pl-1">
                  {(
                    [
                      { id: "overview", zh: "桌面特性", en: "Desktop Craft" },
                      { id: "bevel", zh: "斜角参数", en: "4-Edge Bevel" },
                      { id: "fonts", zh: "字体栈", en: "Pixel Fonts" },
                    ] as const
                  ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={`${
                          active ? "ros-bevel-raised relative z-10 -mb-[2px] pb-2" : "ros-btn opacity-90"
                        } cursor-pointer px-3 py-1 text-[11px] font-bold text-[var(--ros-ink)]`}
                      >
                        {isZh ? tab.zh : tab.en}
                      </button>
                    );
                  })}
                </div>

                <div className="ros-bevel-raised p-3">
                  {activeTab === "overview" && (
                    <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                      {[
                        {
                          glyph: "computer" as RosGlyphKind,
                          titleZh: "双纪元标题栏",
                          titleEn: "Dual-Era Chrome",
                          descZh: "95 渐变蓝与 System 7 细条纹实时互换。",
                          descEn: "Live toggle between 95 Navy Gradient and System 7 Pinstripes.",
                        },
                        {
                          glyph: "folder" as RosGlyphKind,
                          titleZh: "白色凹槽列表",
                          titleEn: "Sunken Listboxes",
                          descZh: "2px 反转斜角槽位配 #000080 反白高亮。",
                          descEn: "Reversed 2px sunken wells with #000080 navy focus fill.",
                        },
                        {
                          glyph: "speaker" as RosGlyphKind,
                          titleZh: "0ms 瞬切回弹",
                          titleEn: "0ms Instant Snap",
                          descZh: "按压 1px 右下偏移与 1px 点状虚线焦点框。",
                          descEn: "Zero-transition 1px press shift and dotted inner focus rect.",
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

                  {activeTab === "bevel" && (
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <RosBevelWell className="p-2.5 text-xs">
                        <div className="font-bold text-[var(--ros-ink)]">
                          {isZh ? "亮色 Raised 凸起斜角" : "Light Mode Raised Bevel"}
                        </div>
                        <div className="mt-1 space-y-0.5 text-[11px] text-[var(--ros-ink-secondary)]">
                          <div>TOP/LEFT OUTER: #ffffff</div>
                          <div>TOP/LEFT INNER: #dfdfdf</div>
                          <div>BOTTOM/RIGHT INNER: #808080</div>
                          <div>BOTTOM/RIGHT OUTER: #000000</div>
                        </div>
                      </RosBevelWell>
                      <RosBevelWell className="p-2.5 text-xs">
                        <div className="font-bold text-[var(--ros-ink)]">
                          {isZh ? "暗色 Cool-Bevel 午夜斜角" : "Dark Mode Cool Bevel"}
                        </div>
                        <div className="mt-1 space-y-0.5 text-[11px] text-[var(--ros-ink-secondary)]">
                          <div>DESKTOP: #1a202c · CHROME: #2b303a</div>
                          <div>WELL: #141820 · INK: #eef2f7</div>
                          <div>HI-EDGE: #5b6578 / #414958</div>
                          <div>LO-EDGE: #181c24 / #090b0f</div>
                        </div>
                      </RosBevelWell>
                    </div>
                  )}

                  {activeTab === "fonts" && (
                    <RosBevelWell className="space-y-2 p-3 text-xs">
                      <div className="ros-font-pixel text-sm font-bold text-[var(--ros-ink)]">
                        SILKSCREEN — {isZh ? "像素标题与徽章字体" : "Pixel Display & Badges"}
                      </div>
                      <div className="text-xs font-medium text-[var(--ros-ink-secondary)]">
                        IBM Plex Mono + Noto Sans SC —{" "}
                        {isZh
                          ? "高清晰等宽界面与无宋体中文回退（0px 模糊）"
                          : "Crisp tabular dialogs and bilingual CJK fallback"}
                      </div>
                      <div
                        style={{ backgroundColor: "var(--ros-lcd-bg)", color: "var(--ros-lcd-ink)" }}
                        className="ros-font-lcd inline-block px-2 py-0.5 text-lg tracking-[0.06em]"
                      >
                        VT323 LCD READOUT // 56,600 BPS · 44.1 KHZ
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
              era={era}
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
                      <dt className="text-[var(--ros-ink-muted)]">{isZh ? "基础内存" : "Base RAM"}</dt>
                      <dd className="font-bold text-[var(--ros-ink)]">640 KB + 32 MB</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">{isZh ? "显示模式" : "Display"}</dt>
                      <dd className="font-bold text-[var(--ros-ink)]">800×600 · 256C</dd>
                    </div>
                    <div className="flex justify-between gap-2">
                      <dt className="text-[var(--ros-ink-muted)]">{isZh ? "磁盘驱动器" : "Drive A:"}</dt>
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
              era={era}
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
                era={era}
                icon="floppy"
                title={isZh ? "安装就绪 — SETUP.EXE" : "SETUP.EXE — READY"}
                onClose={() => setShowDialog(false)}
              >
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <RosPixelGlyph kind="floppy" size={28} />
                    <p className="min-w-0 leading-relaxed text-[var(--ros-ink)]">
                      {isZh
                        ? "已将 Retro 90s Desktop 令牌写入 C:\\TONENOTE\\TOKENS.CSS，零圆角与双模式校验通过。"
                        : "Retro 90s Desktop tokens staged in C:\\TONENOTE\\TOKENS.CSS. Zero-radius and dual-mode checks passed."}
                    </p>
                  </div>
                  <div className="flex justify-end gap-2">
                    <RosButton
                      size="sm"
                      defaultAction
                      onClick={() => setShowDialog(false)}
                    >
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
              id: "era",
              icon: "computer",
              label:
                era === "win95"
                  ? isZh
                    ? "切至经典细条纹 (Sys7)"
                    : "Switch to Pinstripe (Sys7)"
                  : isZh
                    ? "切至 95 深蓝渐变"
                    : "Switch to 95 Navy",
              onClick: () => {
                setEra((e) => (e === "win95" ? "sys7" : "win95"));
                setStartMenuOpen(false);
              },
            },
            {
              id: "dither",
              icon: "notepad",
              label: isZh ? "切换棋盘抖动壁纸" : "Cycle Dither Wallpaper",
              onClick: () => {
                setWallpaper((w) => (w === "teal" ? "dither" : w === "dither" ? "checker" : "teal"));
                setStartMenuOpen(false);
              },
            },
            {
              id: "setup",
              icon: "floppy",
              label: isZh ? "打开安装确认框..." : "Open Setup Dialog...",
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
