import { Box, Check, Copy, Mail, PenTool, Sliders, Terminal, Trash2 } from "lucide-react";
import * as React from "react";
import {
  NxtBadge,
  NxtButton,
  NxtCubeMark,
  NxtDockTile,
  NxtFloatingMenu,
  NxtIcon,
  NxtModePicker,
  NxtWindow,
  nxtModeClass,
  type NxtLocale,
  type NxtMenuRow,
  type NxtModeId,
} from "../primitives";

interface DockAppInfo {
  id: string;
  label: string;
  bundle: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  cmd: string;
  running: boolean;
}

const DOCK_APPS: DockAppInfo[] = [
  {
    id: "workspace",
    label: "Workspace",
    bundle: "/NextApps/Workspace.app",
    icon: Box,
    title: { zh: "Workspace 文件管理器", en: "Workspace Manager" },
    desc: {
      zh: "驱动三栏横向 Miller Columns 目录浏览、磁光盘挂载与 64×64 停靠栏的面向对象桌面核心。",
      en: "Object-oriented desktop shell powering 3-column Miller Browsers, MO discs, and the 64×64 dock.",
    },
    cmd: "open /NextApps/Workspace.app --columns=3",
    running: true,
  },
  {
    id: "ib",
    label: "IB.app",
    bundle: "/NextDeveloper/Apps/InterfaceBuilder.app",
    icon: PenTool,
    title: { zh: "Interface Builder 界面构造器", en: "Interface Builder" },
    desc: {
      zh: "首创可视化拖拽控件与 Objective-C Target/Action 连线归档（.nib），开启现代 UI 构造范式。",
      en: "Pioneered visual palette layout and Objective-C Target/Action .nib wiring for modern GUIs.",
    },
    cmd: "open /NextDeveloper/Apps/InterfaceBuilder.app MainMenu.nib",
    running: true,
  },
  {
    id: "terminal",
    label: "Terminal",
    bundle: "/NextApps/Terminal.app",
    icon: Terminal,
    title: { zh: "Mach / BSD 终端外壳", en: "Mach / BSD Terminal" },
    desc: {
      zh: "基于 Mach 微内核与 4.3BSD 工具链的 Display PostScript 矢量抗锯齿终端。",
      en: "Display PostScript terminal sitting cleanly atop the Mach microkernel and 4.3BSD userland.",
    },
    cmd: "defaults write MonolithStep DisplayGamma 1.8 && hostinfo",
    running: true,
  },
  {
    id: "mail",
    label: "Mail",
    bundle: "/NextApps/Mail.app",
    icon: Mail,
    title: { zh: "多媒体语音与图文邮件", en: "NeXTMail Multimedia Client" },
    desc: {
      zh: "率先在电子邮件中内嵌富文本 RTF、Display PostScript 图形与 Lip-Service 语音附件。",
      en: "Early multimedia email supporting inline RTF typography, PostScript sketches, and voice clips.",
    },
    cmd: "open /NextApps/Mail.app --mailbox=INBOX",
    running: true,
  },
  {
    id: "prefs",
    label: "Prefs",
    bundle: "/NextApps/Preferences.app",
    icon: Sliders,
    title: { zh: "工作站系统偏好面板", en: "Workstation Preferences" },
    desc: {
      zh: "统一管理 2-Bit 灰阶伽马、NetInfo 域认证、键盘重复率与左侧滚动条习惯。",
      en: "Configures 2-bit grayscale gamma, NetInfo bindings, key repeat, and left-side scrollbars.",
    },
    cmd: "open /NextApps/Preferences.app",
    running: false,
  },
  {
    id: "recycler",
    label: "Recycler",
    bundle: "/NextApps/.Recycler",
    icon: Trash2,
    title: { zh: "黑洞回收站", en: "Black Hole Recycler" },
    desc: {
      zh: "固定在停靠栏底端的 64×64 回收瓷砖，用于安全弹出磁光盘与清理临时文档。",
      en: "Anchored 64×64 bottom dock tile for safely ejecting magneto-optical discs and purging files.",
    },
    cmd: "disk -e /dev/od0a && rm -rf ~/.Recycler/*",
    running: false,
  },
];

const WORKSPACE_MENU: NxtMenuRow[] = [
  {
    id: "info",
    label: "Info",
    hasSubmenu: true,
    subItems: ["Info Panel...", "Preferences...", "Help..."],
  },
  {
    id: "file",
    label: "File",
    hasSubmenu: true,
    subItems: ["Open (⌘o)", "New Folder (⌘n)", "Duplicate (⌘d)", "Compress"],
  },
  {
    id: "edit",
    label: "Edit",
    hasSubmenu: true,
    subItems: ["Cut (⌘x)", "Copy (⌘c)", "Paste (⌘v)", "Select All (⌘a)"],
  },
  {
    id: "view",
    label: "View",
    hasSubmenu: true,
    subItems: ["Browser (Miller)", "Icon View", "Listing View", "Update Viewers"],
  },
  {
    id: "tools",
    label: "Tools",
    hasSubmenu: true,
    subItems: ["Inspector (⌘1)", "Finder (⌘f)", "Processes (⌘p)"],
  },
  { id: "services", label: "Services", hasSubmenu: true, subItems: ["Mail Document", "Librarian"] },
  { id: "hide", label: "Hide", shortcut: "⌘h" },
  { id: "quit", label: "Quit", shortcut: "⌘q" },
];

export default function NextStepCubeLanding({ locale = "zh" }: { locale?: NxtLocale }) {
  const isZh = locale === "zh";
  const [mode, setMode] = React.useState<NxtModeId>("mono");
  const [menuId, setMenuId] = React.useState<string>("view");
  const [dockId, setDockId] = React.useState<string>("workspace");
  const [mainActive, setMainActive] = React.useState(true);
  const [copied, setCopied] = React.useState(false);

  const activeApp = DOCK_APPS.find((a) => a.id === dockId) ?? DOCK_APPS[0];

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(activeApp.cmd);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className={`nxt-root ${nxtModeClass(mode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Top Architectural Identity Strip (No Horizontal Menu Bar!) */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nxt-border-strong)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <NxtCubeMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="text-sm font-bold tracking-[-0.01em] text-[var(--nxt-ink)]">
                {isZh ? "MonolithStep 3.3 · 立方步进工作站" : "MonolithStep 3.3 Workstation"}
              </div>
              <div className="nxt-mono text-[11px] text-[var(--nxt-ink-muted)]">
                1120×832 MegaPixel · 4-Shade Architectural Gray · Display PostScript
              </div>
            </div>
          </div>
          <NxtModePicker value={mode} onChange={setMode} locale={locale} />
        </div>

        {/* Authentic NeXTSTEP Tri-Zone Composition: Vertical Menu + Central Window + Right 64x64 Dock */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 3 Columns: Stacked Floating Vertical Titlebar Menu */}
          <div className="min-w-0 lg:col-span-3">
            <NxtFloatingMenu
              title="Workspace"
              rows={WORKSPACE_MENU}
              activeId={menuId}
              onSelect={setMenuId}
            />
          </div>

          {/* Center 7 Columns: Chiseled Hero Workstation Window */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <NxtWindow
              title={
                isZh
                  ? `MonolithStep 3.3 — ${activeApp.title.zh}`
                  : `MonolithStep 3.3 — ${activeApp.title.en}`
              }
              active={mainActive}
              onToggleActive={() => setMainActive((prev) => !prev)}
              statusText={`${activeApp.bundle} · Mach 2.5 · 68040 25 MHz`}
            >
              <div className="space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <NxtBadge tone="mono">1989 · 4-SHADE GRAY</NxtBadge>
                  <NxtBadge tone="cobalt">DISPLAY POSTSCRIPT</NxtBadge>
                  <NxtBadge tone="emerald">
                    {activeApp.running
                      ? isZh
                        ? "进程运行中"
                        : "RUNNING"
                      : isZh
                        ? "已停靠待命"
                        : "DOCKED IDLE"}
                  </NxtBadge>
                </div>

                <div className="space-y-2.5">
                  <h1 className="text-2xl leading-tight font-bold tracking-[-0.025em] text-[var(--nxt-ink)] sm:text-4xl">
                    {isZh
                      ? "四阶建筑灰、凿刻 3D 斜角与悬浮纵排菜单的 1989 典范"
                      : "4-Shade Architectural Gray, Chiseled Bevels & Floating Menus"}
                  </h1>
                  <p className="nxt-serif text-sm leading-relaxed text-[var(--nxt-ink-sub)]">
                    {isZh
                      ? "拒绝冗余彩虹装饰与横贯屏幕的菜单条。NeXTSTEP 用四阶纯灰、纯黑居中标题栏、右侧 64×64 停靠方块瓷砖与 Display PostScript 矢量排版奠定了现代桌面架构的基石。"
                      : "Stripping away ornamental color noise and horizontal menu bars, NeXTSTEP sculpted computing from four pure gray shades, pure-black titlebars, right-docked 64×64 app tiles, and Display PostScript precision."}
                  </p>
                </div>

                {/* Sunken Active Dock App Spec Well */}
                <div className="nxt-bevel-sunken space-y-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <NxtIcon
                        icon={activeApp.icon}
                        size="md"
                        className="text-[var(--nxt-accent-text)]"
                      />
                      <span className="text-sm font-bold text-[var(--nxt-ink)]">
                        {isZh ? activeApp.title.zh : activeApp.title.en}
                      </span>
                    </div>
                    <span className="nxt-mono text-[11px] font-semibold text-[var(--nxt-ink-muted)]">
                      {activeApp.bundle}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nxt-ink-sub)]">
                    {isZh ? activeApp.desc.zh : activeApp.desc.en}
                  </p>
                  <div className="overflow-x-auto border border-[var(--nxt-border)] bg-[var(--nxt-bg-surface)] px-3 py-2">
                    <code className="nxt-mono text-xs whitespace-nowrap text-[var(--nxt-ink)]">
                      <span className="font-bold text-[var(--nxt-accent-text)]">cube% </span>
                      {activeApp.cmd}
                    </code>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-end gap-2.5">
                  <NxtButton variant="bevel" onClick={() => setMainActive((prev) => !prev)}>
                    {mainActive
                      ? isZh
                        ? "切换非激活中灰标题栏"
                        : "Show Inactive Titlebar"
                      : isZh
                        ? "激活纯黑标题栏"
                        : "Restore Key Window"}
                  </NxtButton>
                  <NxtButton variant="primary" showReturn onClick={handleCopy}>
                    <NxtIcon icon={copied ? Check : Copy} size="xs" />
                    {copied
                      ? isZh
                        ? "已复制命令"
                        : "Command Copied"
                      : isZh
                        ? "复制启动命令"
                        : "Copy Launch CLI"}
                  </NxtButton>
                </div>
              </div>
            </NxtWindow>
          </div>

          {/* Right 2 Columns: Authentic 64x64 Docked Square App Tiles Rail */}
          <div className="min-w-0 lg:col-span-2">
            <div className="nxt-bevel-sunken flex flex-col items-center gap-2.5 p-3">
              <div className="nxt-mono w-full border-b border-[var(--nxt-border)] pb-1.5 text-center text-[10px] font-bold tracking-[0.08em] text-[var(--nxt-ink-muted)]">
                {isZh ? "64×64 停靠栏" : "64×64 DOCK"}
              </div>
              <div className="flex flex-wrap justify-center gap-2 lg:flex-col">
                {DOCK_APPS.map((app) => (
                  <NxtDockTile
                    key={app.id}
                    icon={app.icon}
                    label={app.label}
                    running={app.running}
                    active={app.id === dockId}
                    onSelect={() => setDockId(app.id)}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
