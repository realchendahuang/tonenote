import {
  ArrowRight,
  Check,
  Cloud,
  FileSpreadsheet,
  FileText,
  Layers,
  MessageSquare,
  Monitor,
  Presentation,
  Share2,
  Smartphone,
  Sparkles,
  Tablet,
} from "lucide-react";
import * as React from "react";
import {
  FluentBadge,
  FluentButton,
  FluentCard,
  FluentCompoundButton,
  FluentIcon,
  FluentPersona,
  FluentPrismMark,
  type FluentLocale,
} from "../primitives";

const COPY = {
  zh: {
    brand: "Cascade 365",
    nav: ["产品套件", "云端协同", "Copilot 智能", "安全合规", "跨端应用"],
    docsBtn: "定价方案",
    startBtn: "立即体验",
    releaseBadge: "Cascade 365 · 跨平台生产力套件",
    headline: "让专注力、协作与智能自然流动。",
    subhead:
      "在云母柔和桌面基底与磨砂侧栏之间保持清晰层次，将多人实时文档、日程协作与企业级 AI 助手无缝衔接于桌面、平板与移动端。",
    ctaPrimary: "开启团队工作区",
    ctaPrimarySub: "文档 · 云盘 · 实时协作",
    ctaSecondary: "了解安全与同步",
    ctaSecondarySub: "跨设备续接 · 通行密钥保护",
    stageEyebrow: "交互式工作区预览",
    stageTitle: "按任务专注度切换工作区表面模式",
    materialMica: "专注实心模式",
    materialAcrylic: "通透浮层模式",
    wallpaperLabel: "环境主题色调：",
    wallpapers: [
      { id: "glacier", label: "冰川蓝" },
      { id: "iris", label: "鸢尾紫" },
      { id: "sage", label: "雾苔绿" },
    ],
    micaDesc:
      "柔和低饱和度的云母基底为长时间文档阅读与表格处理降低视觉干扰，让注意力始终停留在正文内容上。",
    acrylicDesc:
      "半透明磨砂浮层用于 Copilot 助手侧栏与快捷命令窗格，在唤起辅助工具时仍能感知底层文档上下文。",
    specRows: [
      { k: "跨端实时续接", v: "Windows · macOS · Web · Mobile" },
      { k: "企业安全同步", v: "端到端加密 · 通行密钥登录" },
      { k: "实时协作延迟", v: "< 20ms 多人光标与在线状态" },
    ],
    bentoHeading: "三大核心生产力体验",
    bento: [
      {
        eyebrow: "Workspace · 清晰层级",
        title: "沉静专注的多窗口秩序",
        body: "通过清晰的表面层次与利落描边分隔主工作区、命令功能区与侧边助手，长时间处理复杂信息依旧从容。",
        meta: "多端自适应布局",
      },
      {
        eyebrow: "Presence · 实时协同",
        title: "一目了然的团队在线状态",
        body: "在线、忙碌、离开、勿扰与离线均配有独立清晰图标，随时确认协作者当前可用状态并高效发起评审。",
        meta: "五态即时同步",
      },
      {
        eyebrow: "Cross-Platform · 无缝流转",
        title: "桌面功能区到移动端随时续写",
        body: "同一份文档与审批流在桌面工作站、平板与手机间实时保持进度，离线修改上线后自动无冲突合并。",
        meta: "全设备云端同步",
      },
    ],
  },
  en: {
    brand: "Cascade 365",
    nav: ["Suite", "Cloud Sync", "Copilot AI", "Security", "Apps"],
    docsBtn: "Pricing",
    startBtn: "Get started",
    releaseBadge: "Cascade 365 · Cross-Platform Productivity Suite",
    headline: "Let focus, teamwork, and intelligence flow naturally.",
    subhead:
      "Pair calm desktop workspaces with translucent AI side panes—bringing real-time documents, presence-aware teamwork, and enterprise cloud sync across desktop, tablet, and mobile.",
    ctaPrimary: "Launch workspace",
    ctaPrimarySub: "Docs · Cloud Drive · Collaboration",
    ctaSecondary: "Explore sync & security",
    ctaSecondarySub: "Cross-device resume · Passkey sign-in",
    stageEyebrow: "Interactive Workspace Preview",
    stageTitle: "Switch live between Focused Canvas and Translucent Overlay",
    materialMica: "Focused Canvas",
    materialAcrylic: "Translucent Pane",
    wallpaperLabel: "Ambient workspace tint:",
    wallpapers: [
      { id: "glacier", label: "Glacier" },
      { id: "iris", label: "Iris" },
      { id: "sage", label: "Sage" },
    ],
    micaDesc:
      "A calm, low-contrast cloud-tinted canvas crafted for deep reading, spreadsheets, and multi-hour authoring without glare.",
    acrylicDesc:
      "A soft frosted overlay reserved for Copilot side panes, quick commands, and transient dialogs so document context stays in view.",
    specRows: [
      { k: "Cross-Device Continuity", v: "Windows · macOS · Web · Mobile" },
      { k: "Enterprise Protection", v: "End-to-end encrypted · Passkey SSO" },
      { k: "Live Presence Sync", v: "< 20ms team status & document cursors" },
    ],
    bentoHeading: "Three Core Productivity Pillars",
    bento: [
      {
        eyebrow: "Workspace · Clear Depth",
        title: "Calm layered focus for complex work",
        body: "Crisp borders and balanced surface elevation keep ribbons, document sheets, and floating assistants visually organized.",
        meta: "Adaptive Workspace",
      },
      {
        eyebrow: "Presence · Collaboration",
        title: "Unmistakable live team availability",
        body: "Distinct icons for Available, Busy, Away, Do Not Disturb, and Offline make teammate readiness clear at a glance.",
        meta: "5-State Presence",
      },
      {
        eyebrow: "Cross-Platform · Continuity",
        title: "Seamless handoff across every screen",
        body: "Pick up editing right where you left off across desktop, tablet, and mobile with automatic conflict-free cloud merging.",
        meta: "Instant Cloud Sync",
      },
    ],
  },
} as const;

const WALLPAPER_BG: Record<string, string> = {
  glacier:
    "radial-gradient(circle at 18% 22%, rgba(15,108,189,0.48), transparent 48%), radial-gradient(circle at 84% 28%, rgba(0,153,188,0.42), transparent 46%), radial-gradient(circle at 48% 92%, rgba(86,156,214,0.34), transparent 52%)",
  iris: "radial-gradient(circle at 20% 24%, rgba(119,108,224,0.48), transparent 48%), radial-gradient(circle at 80% 32%, rgba(15,108,189,0.42), transparent 46%), radial-gradient(circle at 52% 90%, rgba(176,106,214,0.34), transparent 52%)",
  sage: "radial-gradient(circle at 20% 24%, rgba(16,124,16,0.38), transparent 48%), radial-gradient(circle at 82% 28%, rgba(0,153,188,0.4), transparent 46%), radial-gradient(circle at 50% 90%, rgba(15,108,189,0.3), transparent 52%)",
};

export default function FluentLandingExample({ locale = "zh" }: { locale?: FluentLocale }) {
  const t = COPY[locale];
  const [material, setMaterial] = React.useState<"mica" | "acrylic">("acrylic");
  const [wallpaper, setWallpaper] = React.useState<"glacier" | "iris" | "sage">("glacier");
  const [selectedDevice, setSelectedDevice] = React.useState<"desktop" | "tablet" | "mobile">(
    "desktop"
  );
  const [activeApp, setActiveApp] = React.useState<"all" | "docs" | "sheets" | "decks" | "teams">(
    "all"
  );
  const [sharedDocId, setSharedDocId] = React.useState<string | null>(null);

  const suiteApps = [
    {
      id: "all" as const,
      icon: Layers,
      label: locale === "zh" ? "全部云端文件" : "All Cloud Files",
    },
    { id: "docs" as const, icon: FileText, label: "Cascade Docs" },
    { id: "sheets" as const, icon: FileSpreadsheet, label: "Cascade Grid" },
    { id: "decks" as const, icon: Presentation, label: "Cascade Decks" },
    { id: "teams" as const, icon: MessageSquare, label: "Cascade Channels" },
  ];

  const recentFiles = [
    {
      id: "f1",
      app: "docs" as const,
      title: locale === "zh" ? "Q3 跨平台发布规划书.docx" : "Q3 Cross-Platform Launch Spec.docx",
      owner: locale === "zh" ? "陈明远 · 6 分钟前编辑" : "Marcus Chen · Edited 6m ago",
      status: "available" as const,
      sync: locale === "zh" ? "已同步 · OneCloud" : "Synced · OneCloud",
    },
    {
      id: "f2",
      app: "sheets" as const,
      title: locale === "zh" ? "亚太区许可席位预算表.xlsx" : "APAC Seat Allocation Model.xlsx",
      owner: locale === "zh" ? "安娜 · 正在协同编辑" : "Anna Lin · Co-editing live",
      status: "busy" as const,
      sync: locale === "zh" ? "3 人实时在线" : "3 live cursors",
    },
    {
      id: "f3",
      app: "decks" as const,
      title: locale === "zh" ? "企业安全架构评审简报.pptx" : "Enterprise Security Review Deck.pptx",
      owner: locale === "zh" ? "林溪 · Copilot 刚生成摘要" : "Lin Xi · Copilot summarized",
      status: "away" as const,
      sync: locale === "zh" ? "只读共享链接" : "Protected share link",
    },
    {
      id: "f4",
      app: "teams" as const,
      title:
        locale === "zh"
          ? "#产品设计评审 · 会议纪要与行动项"
          : "#Design-Review · Meeting Recap & Actions",
      owner: locale === "zh" ? "周楷 · 14 分钟前更新" : "Kai Zhou · Updated 14m ago",
      status: "available" as const,
      sync: locale === "zh" ? "已关联 4 项任务" : "4 tasks linked",
    },
  ];

  const filteredFiles =
    activeApp === "all" ? recentFiles : recentFiles.filter((file) => file.app === activeApp);

  return (
    <div className="fl2-root fl2-mica-canvas min-h-full">
      {/* Fluent Acrylic Global Top Bar */}
      <header
        style={{
          borderColor: "var(--fl2-stroke-2)",
        }}
        className="fl2-acrylic-thin sticky top-0 z-20 border-b px-4 sm:px-8"
      >
        <div className="mx-auto flex h-14 max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <FluentPrismMark className="h-5 w-5" />
            <span className="text-sm font-semibold tracking-[-0.01em] text-[var(--fl2-ink-1)]">
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
            {t.nav.map((item) => (
              <button
                key={item}
                type="button"
                className="fl2-control fl2-focus text-[13px] font-medium text-[var(--fl2-ink-2)] hover:text-[var(--fl2-brand-fg)]"
              >
                {item}
              </button>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <FluentButton variant="subtle" size="sm" className="hidden sm:inline-flex">
              {t.docsBtn}
            </FluentButton>
            <FluentButton variant="primary" size="sm">
              {t.startBtn}
            </FluentButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-10 sm:px-8 sm:py-14">
        {/* Hero Section */}
        <section className="space-y-6">
          <FluentBadge tone="brand">
            <FluentIcon icon={Sparkles} size="xs" />
            <span>{t.releaseBadge}</span>
          </FluentBadge>

          <h1 className="max-w-[18ch] text-3xl font-semibold leading-[1.15] tracking-[-0.03em] text-[var(--fl2-ink-1)] sm:text-5xl">
            {t.headline}
          </h1>

          <p className="max-w-[58ch] text-[15px] leading-relaxed text-[var(--fl2-ink-2)] sm:text-[16.5px]">
            {t.subhead}
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <FluentCompoundButton
              variant="primary"
              icon={Layers}
              title={t.ctaPrimary}
              secondaryText={t.ctaPrimarySub}
            />
            <FluentCompoundButton
              variant="secondary"
              icon={Cloud}
              title={t.ctaSecondary}
              secondaryText={t.ctaSecondarySub}
            />
          </div>
        </section>

        {/* Interactive Workspace Material Stage */}
        <section className="fl2-card overflow-hidden">
          <div
            style={{
              backgroundColor: "var(--fl2-surface-3)",
              borderColor: "var(--fl2-stroke-2)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
          >
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--fl2-font-mono)", color: "var(--fl2-brand-fg)" }}
                className="text-[11px] font-medium uppercase tracking-wider"
              >
                {t.stageEyebrow}
              </div>
              <div className="text-sm font-semibold text-[var(--fl2-ink-1)]">{t.stageTitle}</div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <FluentButton
                variant={material === "mica" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterial("mica")}
              >
                {t.materialMica}
              </FluentButton>
              <FluentButton
                variant={material === "acrylic" ? "primary" : "secondary"}
                size="sm"
                onClick={() => setMaterial("acrylic")}
              >
                {t.materialAcrylic}
              </FluentButton>
            </div>
          </div>

          <div
            style={{
              backgroundImage: WALLPAPER_BG[wallpaper],
              backgroundColor: "var(--fl2-surface-3)",
            }}
            className="p-4 sm:p-7"
          >
            <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
              {/* Live Switching Material Window */}
              <div
                className={`min-w-0 rounded-[12px] p-5 transition-all ${
                  material === "acrylic"
                    ? "fl2-acrylic"
                    : "fl2-mica-canvas border border-[var(--fl2-stroke-2)] shadow-[var(--fl2-shadow-16)]"
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <FluentPrismMark className="h-4 w-4" />
                    <span className="text-xs font-semibold text-[var(--fl2-ink-1)]">
                      {material === "acrylic" ? t.materialAcrylic : t.materialMica}
                    </span>
                  </div>
                  <div className="flex items-center gap-1">
                    {(
                      [
                        { id: "desktop", icon: Monitor },
                        { id: "tablet", icon: Tablet },
                        { id: "mobile", icon: Smartphone },
                      ] as const
                    ).map((d) => (
                      <button
                        key={d.id}
                        type="button"
                        onClick={() => setSelectedDevice(d.id)}
                        style={{
                          backgroundColor:
                            selectedDevice === d.id ? "var(--fl2-brand-tint)" : "transparent",
                          color:
                            selectedDevice === d.id ? "var(--fl2-brand-fg)" : "var(--fl2-ink-3)",
                        }}
                        className="fl2-control fl2-focus flex h-7 w-7 items-center justify-center rounded-[4px]"
                        aria-label={d.id}
                      >
                        <FluentIcon icon={d.icon} size="xs" />
                      </button>
                    ))}
                  </div>
                </div>

                <p className="mt-3 text-xs leading-relaxed text-[var(--fl2-ink-2)]">
                  {material === "acrylic" ? t.acrylicDesc : t.micaDesc}
                </p>

                <div className="mt-4 space-y-2">
                  {t.specRows.map((row) => (
                    <div
                      key={row.k}
                      style={{
                        backgroundColor: "var(--fl2-surface-2)",
                        borderColor: "var(--fl2-stroke-2)",
                      }}
                      className="flex flex-wrap items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-xs"
                    >
                      <span className="font-semibold text-[var(--fl2-ink-1)]">{row.k}</span>
                      <span
                        style={{ fontFamily: "var(--fl2-font-mono)" }}
                        className="text-[11px] text-[var(--fl2-ink-3)]"
                      >
                        {row.v}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Wallpaper Tint & Live Presence Preview */}
              <div className="fl2-card flex min-w-0 flex-col justify-between gap-4 p-4">
                <div className="space-y-2.5">
                  <div className="text-xs font-semibold text-[var(--fl2-ink-1)]">
                    {t.wallpaperLabel}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {t.wallpapers.map((wp) => {
                      const active = wallpaper === wp.id;
                      return (
                        <button
                          key={wp.id}
                          type="button"
                          onClick={() => setWallpaper(wp.id)}
                          style={{
                            backgroundColor: active
                              ? "var(--fl2-brand-tint)"
                              : "var(--fl2-surface-3)",
                            borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                            color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-2)",
                          }}
                          className="fl2-control fl2-focus inline-flex items-center gap-1 rounded-[4px] border px-2.5 py-1 text-xs font-medium"
                        >
                          {active ? <Check size={12} /> : null}
                          <span>{wp.label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--fl2-stroke-2)" }}
                  className="space-y-2.5 border-t pt-3.5"
                >
                  <FluentPersona
                    initials="MC"
                    name={locale === "zh" ? "陈明远" : "Marcus Chen"}
                    secondaryText={
                      locale === "zh" ? "架构负责人 · 在线" : "Platform Lead · Available"
                    }
                    status="available"
                    size="sm"
                  />
                  <FluentPersona
                    initials="AL"
                    name={locale === "zh" ? "安娜 · 李" : "Anna Lin"}
                    secondaryText={locale === "zh" ? "评审会议中 · 忙碌" : "In Review · Busy"}
                    status="busy"
                    tint="var(--fl2-danger-bg)"
                    fg="var(--fl2-danger-fg)"
                    size="sm"
                  />
                </div>

                <FluentButton variant="transparent" size="sm" className="self-start px-0">
                  <span>{locale === "zh" ? "查看团队协作方案" : "Explore team plans"}</span>
                  <FluentIcon icon={ArrowRight} size="xs" />
                </FluentButton>
              </div>
            </div>
          </div>
        </section>

        {/* Microsoft 365 / Fluent 2 Interactive App Launcher & Recent Cloud Files */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold tracking-[-0.015em] text-[var(--fl2-ink-1)] sm:text-xl">
                {locale === "zh" ? "快速启动与最近协同文档" : "Quick Launch & Recent Cloud Files"}
              </h2>
              <p className="text-xs text-[var(--fl2-ink-3)]">
                {locale === "zh"
                  ? "按应用筛选跨端同步的云端工作簿、简报与频道纪要"
                  : "Filter synced cloud documents, sheets, decks, and channel recaps across devices"}
              </p>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {suiteApps.map((app) => {
                const active = activeApp === app.id;
                return (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setActiveApp(app.id)}
                    style={{
                      backgroundColor: active ? "var(--fl2-brand-tint)" : "var(--fl2-surface-1)",
                      borderColor: active ? "var(--fl2-brand-stroke)" : "var(--fl2-stroke-2)",
                      color: active ? "var(--fl2-brand-fg)" : "var(--fl2-ink-2)",
                    }}
                    className="fl2-control fl2-focus inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-2.5 py-1.5 text-xs font-medium"
                  >
                    <FluentIcon icon={app.icon} size="xs" />
                    <span>{app.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <FluentCard className="divide-y divide-[var(--fl2-stroke-2)] overflow-hidden">
            {filteredFiles.map((file) => {
              const IconComp =
                file.app === "docs"
                  ? FileText
                  : file.app === "sheets"
                    ? FileSpreadsheet
                    : file.app === "decks"
                      ? Presentation
                      : MessageSquare;
              const isShared = sharedDocId === file.id;
              return (
                <div
                  key={file.id}
                  className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 transition-colors hover:bg-[var(--fl2-surface-2)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      style={{
                        backgroundColor: "var(--fl2-brand-tint)",
                        color: "var(--fl2-brand-fg)",
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[6px]"
                    >
                      <FluentIcon icon={IconComp} size="sm" />
                    </div>
                    <div className="min-w-0">
                      <div className="truncate text-sm font-semibold text-[var(--fl2-ink-1)]">
                        {file.title}
                      </div>
                      <div className="truncate text-xs text-[var(--fl2-ink-3)]">{file.owner}</div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <FluentBadge tone={file.status === "available" ? "success" : "brand"}>
                      {file.sync}
                    </FluentBadge>
                    <FluentButton
                      variant={isShared ? "primary" : "secondary"}
                      size="sm"
                      onClick={() => setSharedDocId(isShared ? null : file.id)}
                    >
                      <FluentIcon icon={isShared ? Check : Share2} size="xs" />
                      <span>
                        {isShared
                          ? locale === "zh"
                            ? "已复制链接"
                            : "Link copied"
                          : locale === "zh"
                            ? "共享"
                            : "Share"}
                      </span>
                    </FluentButton>
                  </div>
                </div>
              );
            })}
          </FluentCard>
        </section>
      </main>
    </div>
  );
}
