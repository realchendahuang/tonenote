import {
  ArrowRight,
  FolderOpen,
  Layers,
  Monitor,
  Music,
  Palette,
  Power,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  AeroAuroraBackdrop,
  AeroBadge,
  AeroButton,
  AeroIcon,
  AeroPrismOrb,
  AeroProgressBar,
  AeroSuperbar,
  AeroWindow,
  type AeroLocale,
} from "../primitives";

export default function Win7AeroGlassLanding({ locale = "zh" }: { locale?: AeroLocale }) {
  const isZh = locale === "zh";
  const [startOpen, setStartOpen] = React.useState(false);
  const [peekMode, setPeekMode] = React.useState(false);
  const [activeApp, setActiveApp] = React.useState("control");
  const [indexPct, setIndexPct] = React.useState(78);

  const APPS = [
    { id: "control", label: isZh ? "控制中心" : "Control Center" },
    { id: "libraries", label: isZh ? "文档库" : "Libraries" },
    { id: "media", label: isZh ? "媒体中心" : "Media Center" },
  ];

  const PILLARS = [
    {
      icon: Layers,
      tag: "DWM GLASS",
      title: isZh ? "斜向反光折射玻璃窗框" : "Diagonal-Glint Translucent Frames",
      desc: isZh
        ? "6–7px 建筑玻璃圆角叠加 1px 纯白内高光棱线与斜向极光折痕，外透壁纸、内稳读表，与有机泡泡风彻底分野。"
        : "Architectural 7px glass frames pair diagonal reflection streaks and 1px inner specular rims with crisp opaque client panes.",
    },
    {
      icon: ShieldCheck,
      tag: "RUBY CLUSTER",
      title: isZh ? "连体标题栏与红宝石关闭键" : "Joined Caption Cluster & Ruby Close",
      desc: isZh
        ? "最小化、最大化与宽幅红宝石关闭键连体铆接在右上窗缘，悬停时释放温润的红宝石高光外溢。"
        : "Minimize, Maximize, and the signature wide ruby Close orb fuse into one glass capsule with a radiant crimson hover bloom.",
    },
    {
      icon: Palette,
      tag: "DUAL POLARITY",
      title: isZh ? "晴空玻璃浅色 × 午夜石墨深色" : "Sky Aurora Light × Midnight Slate Dark",
      desc: isZh
        ? "浅色呈现 2009 经典晴空折射玻璃，切换深色自动转入视窗 7 午夜石墨透明主题，双极文本均达 WCAG AA 标准。"
        : "Light mode celebrates daylit sky glass; dark mode transitions into authentic Midnight Slate glass with verified AA contrast.",
    },
  ];

  return (
    <div className="w7a-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        {/* Desktop Aurora Stage */}
        <section
          style={{ borderColor: "var(--w7a-glass-border)" }}
          className="relative mb-8 overflow-hidden rounded-[8px] border shadow-xl"
        >
          <div className="absolute inset-0">
            <AeroAuroraBackdrop />
          </div>

          <div className="relative z-10 p-4 sm:p-6">
            {/* Main Translucent Glass Showcase Window */}
            <div
              style={{
                opacity: peekMode ? 0.24 : 1,
                transition: "opacity var(--w7a-dur-window) var(--w7a-ease-dwm)",
              }}
            >
              <AeroWindow
                title={
                  isZh
                    ? "凌镜视窗 7 — 桌面窗口管理器导览"
                    : "PrismGlass 7 — Aero Glass Desktop Tour"
                }
                commandBar={
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--w7a-ink-secondary)]">
                    <div className="flex flex-wrap items-center gap-3">
                      <span className="font-semibold text-[var(--w7a-ink)]">
                        {isZh ? "组织 ▾" : "Organize ▾"}
                      </span>
                      <span>{isZh ? "玻璃透明度" : "Glass Transparency"}</span>
                      <span>{isZh ? "Aero Peek 透视" : "Aero Peek"}</span>
                    </div>
                    <span className="w7a-mono text-[11px] text-[var(--w7a-accent-text)]">
                      DWM 6.1 · 60 FPS
                    </span>
                  </div>
                }
                statusLeft={
                  isZh
                    ? "硬件加速玻璃合成已启用 · 点击右下角透视条可体验 Aero Peek"
                    : "Hardware glass composition active · Click bottom-right strip for Aero Peek"
                }
                statusRight="PRISMGLASS 7"
              >
                <div className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-12">
                  <div className="min-w-0 space-y-4 lg:col-span-8">
                    <div className="flex flex-wrap items-center gap-2">
                      <AeroBadge tone="accent">
                        <AeroPrismOrb className="h-3.5 w-3.5" />
                        <span>{isZh ? "凌镜视窗 7 · 2009" : "PRISMGLASS 7 · 2009"}</span>
                      </AeroBadge>
                      <AeroBadge tone="emerald">
                        <span>{isZh ? "斜向折射玻璃" : "DIAGONAL GLINT GLASS"}</span>
                      </AeroBadge>
                    </div>

                    <h1 className="text-[clamp(1.55rem,3.4vw,2.45rem)] leading-[1.15] font-bold tracking-[-0.02em] text-[var(--w7a-ink)]">
                      {isZh
                        ? "把 2009 年建筑级折射玻璃的晶莹层次，带回现代桌面工作台。"
                        : "Architectural frosted glass chrome, split-gloss controls, and unmistakable 2009 desktop clarity."}
                    </h1>

                    <p className="text-sm leading-relaxed text-[var(--w7a-ink-secondary)]">
                      {isZh
                        ? "凌镜视窗 7 以净室令牌重现 Aero Glass 窗口语法：外框保留斜向玻璃反光与纯白内棱线，内层回归高对比纯净工作区，配合红宝石关闭键与熏黑玻璃任务栏。"
                        : "PrismGlass 7 distills the iconic Aero Glass desktop grammar into accessible dual-mode tokens: diagonal-glint frames, glowing ruby close clusters, opaque client wells, and a smoked Superbar."}
                    </p>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <AeroButton variant="primary" onClick={() => setStartOpen((v) => !v)}>
                        <span>{isZh ? "展开开始菜单" : "Open Start Orb"}</span>
                        <AeroIcon icon={ArrowRight} size="xs" />
                      </AeroButton>
                      <AeroButton variant="default" onClick={() => setPeekMode((v) => !v)}>
                        <AeroIcon icon={Monitor} size="xs" />
                        <span>
                          {peekMode
                            ? isZh
                              ? "退出 Aero Peek"
                              : "Exit Aero Peek"
                            : isZh
                              ? "体验 Aero Peek 透视"
                              : "Preview Aero Peek"}
                        </span>
                      </AeroButton>
                      <AeroButton
                        variant="default"
                        onClick={() => setIndexPct((p) => (p >= 100 ? 44 : Math.min(100, p + 12)))}
                      >
                        <AeroIcon icon={Sparkles} size="xs" />
                        <span>{isZh ? "驱动扫光 +12%" : "Step Sheen +12%"}</span>
                      </AeroButton>
                    </div>

                    <AeroProgressBar
                      value={indexPct}
                      label={
                        isZh
                          ? "桌面玻璃纹理缓存校准（翡翠扫光）"
                          : "Desktop Glass Shader Cache Calibration"
                      }
                    />
                  </div>

                  {/* Right Quick Launch Info Tile */}
                  <div
                    style={{
                      borderColor: "var(--w7a-rule)",
                      backgroundColor: "var(--w7a-bg-surface)",
                    }}
                    className="min-w-0 space-y-3 rounded-[5px] border p-4 lg:col-span-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--w7a-ink)]">
                        {isZh ? "系统评级 · 凌镜体验指数" : "System Experience Index"}
                      </span>
                      <span className="w7a-mono rounded-[3px] border border-[var(--w7a-accent)] bg-[var(--w7a-accent-soft)] px-2 py-0.5 text-sm font-bold text-[var(--w7a-accent-text)]">
                        7.9
                      </span>
                    </div>
                    <div className="space-y-2 text-xs text-[var(--w7a-ink-secondary)]">
                      <div className="flex items-center justify-between">
                        <span>{isZh ? "桌面玻璃图形" : "Desktop Aero Graphics"}</span>
                        <span className="w7a-mono font-semibold text-[var(--w7a-ink)]">7.9</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>{isZh ? "双极对比度合规" : "Dual-Mode WCAG AA"}</span>
                        <span className="w7a-mono font-semibold text-[var(--w7a-emerald-text)]">
                          PASS
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span>{isZh ? "窗口圆角规范" : "Frame Corner Radius"}</span>
                        <span className="w7a-mono font-semibold text-[var(--w7a-ink)]">7px</span>
                      </div>
                    </div>
                    <div
                      style={{ borderColor: "var(--w7a-rule)" }}
                      className="border-t pt-3 text-[11px] leading-relaxed text-[var(--w7a-ink-muted)]"
                    >
                      {isZh ? "当前活跃窗口：" : "Active Superbar tile: "}
                      <strong className="text-[var(--w7a-ink)]">
                        {APPS.find((a) => a.id === activeApp)?.label}
                      </strong>
                    </div>
                  </div>
                </div>
              </AeroWindow>
            </div>

            {/* Interactive Glass Start Menu Flyout */}
            {startOpen ? (
              <div className="mt-4 max-w-sm">
                <div className="w7a-glass-window w7a-window-appear p-2">
                  <div className="grid grid-cols-12 gap-2">
                    <div
                      style={{
                        backgroundColor: "var(--w7a-bg-client)",
                        borderColor: "var(--w7a-rule)",
                      }}
                      className="col-span-7 space-y-1 rounded-[4px] border p-2 text-xs"
                    >
                      {[
                        { icon: FolderOpen, label: isZh ? "文档与设计库" : "Documents Library" },
                        { icon: Music, label: isZh ? "凌镜媒体中心" : "Prism Media Deck" },
                        { icon: Settings, label: isZh ? "玻璃外观与个性化" : "Personalization" },
                      ].map((item) => (
                        <button
                          key={item.label}
                          type="button"
                          onClick={() => setStartOpen(false)}
                          className="flex w-full cursor-pointer items-center gap-2 rounded-[3px] px-2 py-1.5 text-left font-medium text-[var(--w7a-ink)] hover:bg-[var(--w7a-accent-soft)] hover:text-[var(--w7a-accent-text)]"
                        >
                          <AeroIcon icon={item.icon} size="xs" />
                          <span className="truncate">{item.label}</span>
                        </button>
                      ))}
                      <div
                        style={{
                          borderColor: "var(--w7a-rule)",
                          backgroundColor: "var(--w7a-bg-sunken)",
                        }}
                        className="mt-2 flex items-center gap-1.5 rounded-[3px] border px-2 py-1 text-[11px] text-[var(--w7a-ink-muted)]"
                      >
                        <AeroIcon icon={Search} size="xs" />
                        <span className="truncate">
                          {isZh ? "搜索程序和文件..." : "Search programs & files..."}
                        </span>
                      </div>
                    </div>

                    <div className="col-span-5 flex flex-col justify-between p-1.5 text-xs text-[var(--w7a-title-ink)]">
                      <div className="space-y-1.5 font-semibold">
                        <div style={{ textShadow: "var(--w7a-title-halo)" }}>
                          {isZh ? "林汐 · 桌面组" : "Lin Xi"}
                        </div>
                        <div className="text-[11px] opacity-90">{isZh ? "文档" : "Documents"}</div>
                        <div className="text-[11px] opacity-90">{isZh ? "计算机" : "Computer"}</div>
                        <div className="text-[11px] opacity-90">
                          {isZh ? "控制面板" : "Control Panel"}
                        </div>
                      </div>
                      <AeroButton
                        size="sm"
                        onClick={() => setStartOpen(false)}
                        className="mt-3 w-full"
                      >
                        <AeroIcon icon={Power} size="xs" />
                        <span>{isZh ? "收起菜单" : "Close"}</span>
                      </AeroButton>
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
              onStartClick={() => setStartOpen((v) => !v)}
              pinnedApps={APPS}
              activeAppId={activeApp}
              onSelectApp={setActiveApp}
              peekActive={peekMode}
              onTogglePeek={() => setPeekMode((v) => !v)}
              trayTime="11:07 AM"
              trayDate="2009/10/22"
            />
          </div>
        </section>

        {/* Three Architectural Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {PILLARS.map((item) => (
            <div
              key={item.tag}
              style={{
                borderColor: "var(--w7a-rule-strong)",
                backgroundColor: "var(--w7a-bg-client)",
              }}
              className="min-w-0 rounded-[5px] border p-5 shadow-xs"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--w7a-accent-soft)",
                    color: "var(--w7a-accent-text)",
                    borderColor: "var(--w7a-rule)",
                  }}
                  className="flex h-9 w-9 items-center justify-center rounded-[4px] border"
                >
                  <AeroIcon icon={item.icon} size="md" />
                </span>
                <AeroBadge tone="neutral">{item.tag}</AeroBadge>
              </div>
              <h2 className="text-base font-bold text-[var(--w7a-ink)]">{item.title}</h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--w7a-ink-secondary)]">
                {item.desc}
              </p>
            </div>
          ))}
        </section>
      </div>
    </div>
  );
}
