import {
  ArrowRight,
  Bell,
  CheckCircle2,
  FolderOpen,
  Globe,
  HardDrive,
  MessageSquare,
  Monitor,
  Music,
  Palette,
  Power,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  XpBadge,
  XpBlissBackdrop,
  XpButton,
  XpFlagMark,
  XpIcon,
  XpProgressBar,
  XpTaskPaneCard,
  XpTaskbar,
  XpWindow,
  type XpLocale,
} from "../primitives";

export default function WinXpLunaLanding({ locale = "zh" }: { locale?: XpLocale }) {
  const isZh = locale === "zh";
  const [startMenuOpen, setStartMenuOpen] = React.useState(false);
  const [activeApp, setActiveApp] = React.useState("tour");
  const [showBalloon, setShowBalloon] = React.useState(true);
  const [installProgress, setInstallProgress] = React.useState(76);

  const SHORTCUTS = [
    {
      id: "computer",
      icon: HardDrive,
      title: isZh ? "我的电脑" : "My Computer",
      meta: "C:\\ (40.0 GB)",
    },
    {
      id: "docs",
      icon: FolderOpen,
      title: isZh ? "我的文档" : "My Documents",
      meta: isZh ? "24 个文件" : "24 files",
    },
    {
      id: "messenger",
      icon: MessageSquare,
      title: "LunaMessenger",
      meta: isZh ? "3 位好友在线" : "3 buddies online",
    },
    {
      id: "media",
      icon: Music,
      title: isZh ? "媒体播放器" : "Luna Media 9",
      meta: "128 kbps MP3",
    },
  ];

  const HIGHLIGHTS = [
    {
      icon: Monitor,
      badge: "TITLEBAR",
      title: isZh ? "高光钴蓝渐变窗口" : "Glossy Cobalt Titlebars",
      desc: isZh
        ? "四段高光钴蓝渐变、8px 顶部圆角与珊瑚红关闭键，还原千禧桌面一眼可辨的秩序与亲和力。"
        : "Four-stop cobalt gloss gradients, 8px top corners, and coral-red close buttons bring unmistakable Y2K warmth.",
    },
    {
      icon: Palette,
      badge: "DUAL ERA",
      title: isZh ? "暖米白浅色 × Zune 炭黑深色" : "Warm Beige Light × Zune Noir Dark",
      desc: isZh
        ? "浅色模式采用经典 #ece9d8 暖米白与草绿开始键；切换深色即进入 Royale Noir 炭黑配暖橙高亮。"
        : "Light mode honors warm #ece9d8 dialog canvases; dark mode transitions into Royale Noir charcoal with warm orange accents.",
    },
    {
      icon: ShieldCheck,
      badge: "TACTILE 3PX",
      title: isZh ? "3px 斜角按钮与暖橙光晕" : "3px Bevels & Warm Orange Hover",
      desc: isZh
        ? "按钮、输入框与属性选项卡全部内置 3D 斜角立体层次与暖橙色悬停内光晕，杜绝平庸扁平风。"
        : "Every push button, sunken field, and property tab carries crisp 3px bevels and warm orange hover highlights.",
    },
  ];

  return (
    <div className="wxp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        {/* Desktop Meadow Hero Stage */}
        <section
          style={{ borderColor: "var(--wxp-window-border)" }}
          className="relative mb-8 overflow-hidden rounded-[8px] border-2 shadow-lg"
        >
          <div className="absolute inset-0">
            <XpBlissBackdrop />
          </div>

          <div className="relative z-10 grid grid-cols-1 gap-6 p-4 sm:p-6 lg:grid-cols-12">
            {/* Desktop Shortcut Rail */}
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-3 lg:grid-cols-1 lg:content-start">
              {SHORTCUTS.map((item) => {
                const selected = activeApp === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveApp(item.id)}
                    style={{
                      backgroundColor: selected
                        ? "rgba(0, 83, 238, 0.72)"
                        : "rgba(10, 32, 74, 0.34)",
                      borderColor: selected ? "rgba(255, 255, 255, 0.85)" : "transparent",
                    }}
                    className="flex min-w-0 cursor-pointer flex-col items-center gap-1.5 rounded-[4px] border p-2.5 text-center text-white backdrop-blur-[2px] hover:bg-[#0053ee]/55 focus-visible:outline-2 focus-visible:outline-[var(--wxp-orange)]"
                  >
                    <span className="flex h-10 w-10 items-center justify-center rounded-[5px] border border-white/50 bg-white/20 shadow-inner">
                      <XpIcon icon={item.icon} size="lg" />
                    </span>
                    <span
                      style={{ textShadow: "0 1px 2px rgba(0,0,0,0.85)" }}
                      className="w-full truncate text-xs font-semibold"
                    >
                      {item.title}
                    </span>
                    <span className="wxp-mono text-[10px] text-white/85">{item.meta}</span>
                  </button>
                );
              })}
            </div>

            {/* Welcome Tour Glossy Window */}
            <div className="min-w-0 lg:col-span-9">
              <XpWindow
                title={
                  isZh
                    ? "欢迎使用 露娜桌面 2001 — 桌面美学导览"
                    : "Welcome to LunaDesk 2001 — Interactive Tour"
                }
                menuItems={
                  isZh
                    ? ["系统(S)", "主题(T)", "窗口(W)", "关于露娜(A)"]
                    : ["System", "Themes", "Windows", "About LunaDesk"]
                }
                statusLeft={
                  isZh
                    ? "系统就绪 · 当前分辨率 1024×768 32位真彩色"
                    : "Desktop Ready · 1024×768 True Color (32 bit)"
                }
                statusRight="LUNADESK OS 5.1"
              >
                <div className="grid grid-cols-1 md:grid-cols-12">
                  {/* Left Blue Task Pane */}
                  <div className="wxp-pane min-w-0 space-y-3 p-4 md:col-span-4">
                    <XpTaskPaneCard
                      title={isZh ? "快速启动向导" : "Quick Tour Tasks"}
                      icon={<XpIcon icon={Sparkles} size="xs" />}
                      accent
                    >
                      <button
                        type="button"
                        onClick={() => setStartMenuOpen((o) => !o)}
                        className="flex w-full cursor-pointer items-center gap-2 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                      >
                        <XpIcon icon={Power} size="xs" />
                        <span>
                          {startMenuOpen
                            ? isZh
                              ? "收起开始菜单"
                              : "Close Start Menu"
                            : isZh
                              ? "展开经典开始菜单"
                              : "Open Start Menu"}
                        </span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setInstallProgress((p) => (p >= 100 ? 42 : p + 12))}
                        className="flex w-full cursor-pointer items-center gap-2 py-1 text-left font-medium text-[var(--wxp-pane-link)] hover:underline"
                      >
                        <XpIcon icon={Settings} size="xs" />
                        <span>
                          {isZh ? "测试桌面更新进度 (+12%)" : "Advance Service Pack (+12%)"}
                        </span>
                      </button>
                    </XpTaskPaneCard>

                    <XpTaskPaneCard
                      title={isZh ? "本机详情" : "System Details"}
                      icon={<XpIcon icon={Monitor} size="xs" />}
                    >
                      <div className="space-y-1 text-[11px] text-[var(--wxp-ink-secondary)]">
                        <div className="font-bold text-[var(--wxp-ink)]">LunaDesk 2001 Pro</div>
                        <div className="wxp-mono">Pentium III · 1.2 GHz</div>
                        <div className="wxp-mono">512 MB SDRAM · CRT 85Hz</div>
                      </div>
                    </XpTaskPaneCard>
                  </div>

                  {/* Right Hero Content */}
                  <div className="min-w-0 space-y-5 p-5 md:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <XpBadge tone="cobalt">
                        <XpFlagMark className="h-3.5 w-3.5" />
                        <span>{isZh ? "露娜桌面 2001" : "LUNADESK 2001"}</span>
                      </XpBadge>
                      <XpBadge tone="green">
                        <XpIcon icon={CheckCircle2} size="xs" />
                        <span>{isZh ? "千禧晴空视觉风格" : "LUNA VISUAL STYLE"}</span>
                      </XpBadge>
                    </div>

                    <div>
                      <h1 className="wxp-title text-[clamp(1.6rem,3.6vw,2.55rem)] leading-[1.12] font-bold text-[var(--wxp-ink)]">
                        {isZh
                          ? "把 2001 年晴空草坡的明朗与触感，重新装进现代界面。"
                          : "Bring the sunny cobalt clarity and tactile bevels of 2001 back to the screen."}
                      </h1>
                      <p className="mt-3 text-sm leading-relaxed text-[var(--wxp-ink-secondary)]">
                        {isZh
                          ? "露娜桌面 2001 保留高光钴蓝标题栏、草绿开始胶囊与暖米白对话框画布，并在深色模式下完整再现 Royale Noir / Zune 的炭黑暖橙美学。"
                          : "LunaDesk 2001 pairs glossy cobalt titlebars, grassy Start pills, and warm beige dialogs with an authentic Zune / Royale Noir dark edition."}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <XpButton variant="primary" onClick={() => setStartMenuOpen((o) => !o)}>
                        <span>{isZh ? "打开开始菜单" : "Launch Start Menu"}</span>
                        <XpIcon icon={ArrowRight} size="xs" />
                      </XpButton>
                      <XpButton variant="default" onClick={() => setShowBalloon((b) => !b)}>
                        <XpIcon icon={Bell} size="xs" />
                        <span>
                          {showBalloon
                            ? isZh
                              ? "隐藏托盘气泡"
                              : "Dismiss Tray Balloon"
                            : isZh
                              ? "弹出托盘提示"
                              : "Show Tray Balloon"}
                        </span>
                      </XpButton>
                    </div>

                    <XpProgressBar
                      value={installProgress}
                      label={
                        isZh
                          ? "露娜主题服务包 SP3 校验进度"
                          : "LunaDesk Visual Theme SP3 Verification"
                      }
                    />
                  </div>
                </div>
              </XpWindow>
            </div>
          </div>

          {/* Interactive Start Menu Popup Overlay */}
          {startMenuOpen ? (
            <div className="relative z-20 px-4 pb-3 sm:px-6">
              <div
                style={{
                  borderColor: "var(--wxp-window-border)",
                  backgroundColor: "var(--wxp-bg-elevated)",
                }}
                className="wxp-window-pop max-w-sm overflow-hidden rounded-[6px] border-2 shadow-xl"
              >
                <div className="wxp-titlebar flex items-center gap-2.5 px-3 py-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-[4px] border-2 border-white/80 bg-[var(--wxp-cobalt)] text-xs font-bold text-white">
                    LD
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">
                      {isZh ? "林晓明 · 桌面管理员" : "Alex Lin · Administrator"}
                    </div>
                    <div className="text-[10px] opacity-85">LunaDesk 2001 Professional</div>
                  </div>
                </div>
                <div className="grid grid-cols-2 divide-x divide-[var(--wxp-rule)] text-xs">
                  <div className="space-y-1 p-2.5">
                    {[
                      { icon: Globe, label: isZh ? "网络浏览器" : "Web Navigator" },
                      { icon: MessageSquare, label: "LunaMessenger" },
                      { icon: Music, label: isZh ? "媒体播放器 9" : "Media Player 9" },
                    ].map((app) => (
                      <button
                        key={app.label}
                        type="button"
                        onClick={() => setStartMenuOpen(false)}
                        className="flex w-full cursor-pointer items-center gap-2 rounded-[3px] px-2 py-1.5 text-left font-medium text-[var(--wxp-ink)] hover:bg-[var(--wxp-cobalt)] hover:text-white"
                      >
                        <XpIcon icon={app.icon} size="xs" />
                        <span className="truncate">{app.label}</span>
                      </button>
                    ))}
                  </div>
                  <div
                    style={{ backgroundColor: "var(--wxp-pane-card-bg)" }}
                    className="space-y-1 p-2.5 text-[var(--wxp-pane-card-ink)]"
                  >
                    {[
                      isZh ? "我的文档" : "My Documents",
                      isZh ? "我的电脑" : "My Computer",
                      isZh ? "控制面板" : "Control Panel",
                    ].map((place) => (
                      <button
                        key={place}
                        type="button"
                        onClick={() => setStartMenuOpen(false)}
                        className="block w-full cursor-pointer truncate rounded-[3px] px-2 py-1.5 text-left font-semibold hover:bg-[var(--wxp-cobalt)] hover:text-white"
                      >
                        {place}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Classic Notification Tray Balloon */}
          {showBalloon ? (
            <div className="relative z-20 flex justify-end px-4 pb-2 sm:px-6">
              <div
                style={{
                  borderColor: "var(--wxp-rule-strong)",
                  backgroundColor: "var(--wxp-bg-surface)",
                }}
                className="wxp-window-pop flex max-w-xs items-start gap-2.5 rounded-[6px] border px-3 py-2 text-xs shadow-md"
              >
                <XpIcon
                  icon={ShieldCheck}
                  size="sm"
                  className="mt-0.5 text-[var(--wxp-green-text)]"
                />
                <div className="min-w-0">
                  <div className="font-bold text-[var(--wxp-ink)]">
                    {isZh ? "本地连接已就绪 (100 Mbps)" : "Local Area Connection (100 Mbps)"}
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--wxp-ink-muted)]">
                    {isZh
                      ? "露娜安全中心已启用，点击任务栏“开始”可随时呼出程序列表。"
                      : "Luna Security Center is active. Click Start on the taskbar anytime."}
                  </div>
                </div>
              </div>
            </div>
          ) : null}

          {/* Pinned Bottom Glossy Taskbar */}
          <div className="relative z-20">
            <XpTaskbar
              className="rounded-none"
              startLabel={isZh ? "开始" : "start"}
              startOpen={startMenuOpen}
              onStartClick={() => setStartMenuOpen((o) => !o)}
              windows={[
                { id: "tour", title: isZh ? "露娜桌面导览" : "LunaDesk Tour" },
                { id: "computer", title: isZh ? "我的电脑" : "My Computer" },
                { id: "messenger", title: "LunaMessenger" },
              ]}
              activeWindowId={activeApp}
              onSelectWindow={setActiveApp}
              trayStatus="100 Mbps"
              trayTime="10:25 AM"
            />
          </div>
        </section>

        {/* Three Movement Pillar Cards */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {HIGHLIGHTS.map((item) => (
            <div
              key={item.badge}
              style={{
                borderColor: "var(--wxp-rule-strong)",
                backgroundColor: "var(--wxp-bg-elevated)",
              }}
              className="min-w-0 rounded-[5px] border p-5 shadow-xs"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--wxp-cobalt-soft)",
                    color: "var(--wxp-cobalt-text)",
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-[4px]"
                >
                  <XpIcon icon={item.icon} size="md" />
                </span>
                <XpBadge tone="beige">{item.badge}</XpBadge>
              </div>
              <h2 className="wxp-title text-base font-bold text-[var(--wxp-ink)]">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--wxp-ink-secondary)]">
                {item.desc}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
