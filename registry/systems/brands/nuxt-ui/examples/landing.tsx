import {
  Activity,
  ArrowRight,
  Bell,
  BookOpen,
  Box,
  Check,
  Code2,
  Command,
  Copy,
  GitBranch,
  Globe,
  Layers,
  LayoutDashboard,
  MessageSquare,
  Palette,
  Search,
  Sparkles,
  Star,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  NuxtAlert,
  NuxtBadge,
  NuxtButton,
  type NuxtButtonVariant,
  NuxtCard,
  type NuxtCommandItem,
  NuxtCommandPalette,
  NuxtInput,
  NuxtKbd,
  NuxtSwitch,
  NuxtTabs,
  VervePrismMark,
} from "../primitives";

type WorkbenchTab = "dashboard" | "forms" | "command" | "theming";
type TemplateFilter = "all" | "saas" | "docs" | "ai";

export default function NuxtUiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [workbenchTab, setWorkbenchTab] = React.useState<WorkbenchTab>("dashboard");
  const [btnVariant, setBtnVariant] = React.useState<NuxtButtonVariant>("solid");
  const [btnSize, setBtnSize] = React.useState<"xs" | "sm" | "md">("sm");
  const [autoDeploy, setAutoDeploy] = React.useState(true);
  const [edgeCache, setEdgeCache] = React.useState(true);
  const [siteSlug, setSiteSlug] = React.useState("verve-docs");
  const [copiedCmd, setCopiedCmd] = React.useState(false);
  const [paletteOpen, setPaletteOpen] = React.useState(false);
  const [activeNav, setActiveNav] = React.useState<
    "docs" | "components" | "templates" | "releases"
  >("components");
  const [templateFilter, setTemplateFilter] = React.useState<TemplateFilter>("all");
  const [toastNotice, setToastNotice] = React.useState<string | null>(null);

  const installCmd = "npx nuxi@latest module add ui";

  const copyInstall = () => {
    setCopiedCmd(true);
    window.setTimeout(() => setCopiedCmd(false), 1400);
  };

  const triggerToast = (msg: string) => {
    setToastNotice(msg);
    window.setTimeout(() => setToastNotice(null), 2600);
  };

  const commandItems: NuxtCommandItem[] = [
    {
      id: "cmd-dashboard",
      group: isZh ? "交互演示" : "Showcase",
      label: isZh ? "切换到 UDashboard 工作台" : "Jump to UDashboard Demo",
      hint: "UDashboardGroup · Nitro Telemetry",
      shortcut: "G D",
    },
    {
      id: "cmd-forms",
      group: isZh ? "交互演示" : "Showcase",
      label: isZh ? "打开 Reka UI 表单与开关组" : "Open Reka UI Form Controls",
      hint: "UInput · USwitch · UFormField",
      shortcut: "G F",
    },
    {
      id: "cmd-theming",
      group: isZh ? "主题配置" : "Theming",
      label: isZh ? "查看 Tailwind v4 @theme 变量" : "Inspect Tailwind v4 @theme",
      hint: "app.config.ts · primary=emerald",
      shortcut: "G T",
    },
    {
      id: "cmd-copy",
      group: isZh ? "快速安装" : "Quick Install",
      label: isZh ? "复制 nuxi 模块安装命令" : "Copy nuxi module install CLI",
      hint: installCmd,
      shortcut: "⌘C",
    },
  ];

  const handleCommandSelect = (item: NuxtCommandItem) => {
    if (item.id === "cmd-dashboard") setWorkbenchTab("dashboard");
    else if (item.id === "cmd-forms") setWorkbenchTab("forms");
    else if (item.id === "cmd-theming") setWorkbenchTab("theming");
    else if (item.id === "cmd-copy") copyInstall();
    triggerToast(isZh ? `已执行：${item.label}` : `Executed: ${item.label}`);
  };

  const templates = [
    {
      id: "tpl-dash",
      kind: "saas" as const,
      name: { zh: "SaaS 边缘仪表盘", en: "SaaS Edge Dashboard" },
      desc: {
        zh: "内置 UDashboardSidebar 折叠侧栏、多区图表卡片、实时成员权限表与 ⌘K 命令检索。",
        en: "Collapsible UDashboardSidebar, multi-region charts, team RBAC table, and Cmd+K search.",
      },
      components: "28 components",
      icon: <LayoutDashboard size={16} />,
      badge: "Dashboard",
    },
    {
      id: "tpl-docs",
      kind: "docs" as const,
      name: { zh: "MDX 技术文档站", en: "MDX Docs & Changelog" },
      desc: {
        zh: "基于 Nuxt Content 与 Prose 组件打造，支持三栏目录、代码块标签切换与版本发布日志。",
        en: "Powered by Nuxt Content and Prose primitives with 3-column TOC, code groups, and releases.",
      },
      components: "19 components",
      icon: <BookOpen size={16} />,
      badge: "Content",
    },
    {
      id: "tpl-ai",
      kind: "ai" as const,
      name: { zh: "流式 AI 对话应用", en: "Streaming AI Chat" },
      desc: {
        zh: "集成流式 Markdown 渲染、工具调用折叠卡片、快捷提示词面板与暗夜极光侧边栏。",
        en: "Streaming Markdown replies, collapsible tool-call cards, prompt starters, and dark rail.",
      },
      components: "16 components",
      icon: <MessageSquare size={16} />,
      badge: "AI SDK",
    },
  ];

  const visibleTemplates =
    templateFilter === "all" ? templates : templates.filter((t) => t.kind === templateFilter);

  const vueSnippet =
    workbenchTab === "dashboard"
      ? `<UDashboardGroup>
  <UDashboardSidebar collapsible>
    <UNavigationMenu :items="navLinks" orientation="vertical" />
  </UDashboardSidebar>
  <UDashboardPanel id="edge-pops">
    <UDashboardNavbar title="Edge Deployments">
      <template #right>
        <UButton variant="${btnVariant}" size="${btnSize}" label="Deploy" />
      </template>
    </UDashboardNavbar>
  </UDashboardPanel>
</UDashboardGroup>`
      : workbenchTab === "forms"
        ? `<UForm :state="project" class="space-y-4">
  <UFormField label="Project Subdomain">
    <UInput v-model="project.slug" placeholder="${siteSlug}" />
  </UFormField>
  <USwitch v-model="project.autoDeploy" label="Auto-deploy on push" />
  <UButton type="submit" variant="${btnVariant}" size="${btnSize}">
    Save Changes
  </UButton>
</UForm>`
        : workbenchTab === "command"
          ? `<UModal v-model:open="open">
  <UCommandPalette
    :groups="commandGroups"
    placeholder="Search components, routes, or docs..."
    @update:model-value="onSelect"
  />
</UModal>`
          : `// app/app.config.ts
export default defineAppConfig({
  ui: {
    colors: {
      primary: 'emerald',
      neutral: 'slate'
    },
    button: {
      defaultVariants: {
        variant: '${btnVariant}',
        size: '${btnSize}'
      }
    }
  }
})`;

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Official ui.nuxt.com Style Sticky Top Bar with Real <nav> */}
      <header
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex shrink-0 items-center gap-2.5">
              <VervePrismMark className="h-7 w-7" />
              <span className="text-sm font-extrabold tracking-tight">VerveKit</span>
              <NuxtBadge tone="emerald" variant="subtle">
                UI v3.1
              </NuxtBadge>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Primary navigation"}
              className="hidden items-center gap-1 md:flex"
            >
              {(
                [
                  { id: "docs", zh: "文档", en: "Docs" },
                  { id: "components", zh: "组件库", en: "Components" },
                  { id: "templates", zh: "官方模板", en: "Templates" },
                  { id: "releases", zh: "更新日志", en: "Releases" },
                ] as const
              ).map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveNav(item.id)}
                    style={{
                      color: isActive ? "var(--nux-primary-ink)" : "var(--nux-ink-secondary)",
                      backgroundColor: isActive ? "var(--nux-primary-soft)" : "transparent",
                      borderRadius: "var(--nux-radius-sm)",
                    }}
                    className="nux-ctrl nux-focus cursor-pointer px-3 py-1.5 text-xs font-semibold"
                  >
                    {isZh ? item.zh : item.en}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              style={{
                backgroundColor: "var(--nux-bg-subtle)",
                borderColor: "var(--nux-border-strong)",
                color: "var(--nux-ink-muted)",
                borderRadius: "var(--nux-radius-sm)",
              }}
              className="nux-ctrl nux-focus inline-flex h-8 cursor-pointer items-center gap-2 border px-2.5 text-xs"
            >
              <Search size={13} />
              <span className="hidden sm:inline">
                {isZh ? "搜索组件与文档..." : "Search docs..."}
              </span>
              <NuxtKbd>⌘K</NuxtKbd>
            </button>

            <span
              style={{
                borderColor: "var(--nux-border)",
                color: "var(--nux-ink-secondary)",
                borderRadius: "var(--nux-radius-sm)",
              }}
              className="hidden items-center gap-1.5 border px-2.5 py-1.5 font-mono text-xs font-semibold lg:inline-flex"
            >
              <Star size={12} style={{ color: "var(--nux-primary-ink)" }} />
              <span>24.8k</span>
            </span>

            <NuxtButton
              variant="solid"
              size="sm"
              onClick={() =>
                triggerToast(
                  isZh ? "已准备新项目脚手架：vervekit-app" : "Starter scaffold ready: vervekit-app"
                )
              }
            >
              <span>{isZh ? "快速开始" : "Get Started"}</span>
              <ArrowRight size={13} />
            </NuxtButton>
          </div>
        </div>
      </header>

      {/* Centered Aurora Hero — Signature ui.nuxt.com Composition */}
      <section
        style={{ borderColor: "var(--nux-border)" }}
        className="nux-aurora-hero border-b px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-14"
      >
        <div className="mx-auto max-w-4xl space-y-6 text-center">
          <div className="flex justify-center">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              style={{
                backgroundColor: "var(--nux-primary-soft)",
                borderColor: "var(--nux-primary-border)",
                color: "var(--nux-primary-ink-soft)",
                borderRadius: "var(--nux-radius-pill)",
              }}
              className="nux-ctrl nux-focus inline-flex cursor-pointer items-center gap-2 border px-3.5 py-1 text-xs font-semibold"
            >
              <Sparkles size={12} />
              <span>
                {isZh
                  ? "Nuxt UI v3 正式发布 · 全面基于 Reka UI 与 Tailwind CSS v4"
                  : "Introducing v3 · Powered by Reka UI & Tailwind CSS v4"}
              </span>
              <ArrowRight size={12} />
            </button>
          </div>

          <h1 className="mx-auto max-w-3xl text-3xl leading-[1.12] font-extrabold tracking-[-0.035em] sm:text-5xl">
            {isZh ? (
              <>
                直觉驱动的 <span style={{ color: "var(--nux-primary-ink)" }}>Vue 全栈组件库</span>
              </>
            ) : (
              <>
                The Intuitive{" "}
                <span style={{ color: "var(--nux-primary-ink)" }}>Vue UI Library</span>
              </>
            )}
          </h1>

          <p
            style={{ color: "var(--nux-ink-secondary)" }}
            className="mx-auto max-w-2xl text-sm leading-relaxed sm:text-base"
          >
            {isZh
              ? "开箱即用的 100+ 可组合 Vue 组件，将 Reka UI 无障碍交互原语与 Tailwind CSS v4 CSS-First 主题引擎合二为一，助你数分钟上线现代化 SaaS 控制台与技术文档站。"
              : "100+ composable Vue components combining Reka UI accessible primitives with Tailwind CSS v4 CSS-first theming—built for production SaaS dashboards, apps, and docs."}
          </p>

          {/* Centered CTA Row + Inline CLI Pill */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <NuxtButton variant="solid" size="lg" onClick={() => setWorkbenchTab("dashboard")}>
              <span>{isZh ? "立即体验组件台" : "Start Building"}</span>
              <ArrowRight size={15} />
            </NuxtButton>

            <NuxtButton variant="subtle" size="lg" onClick={() => setPaletteOpen(true)}>
              <Command size={15} />
              <span>{isZh ? "呼出 ⌘K 命令面板" : "Open ⌘K Palette"}</span>
            </NuxtButton>

            <button
              type="button"
              onClick={copyInstall}
              style={{
                backgroundColor: "var(--nux-bg-code)",
                borderColor: "var(--nux-border-strong)",
                color: "var(--nux-ink)",
                borderRadius: "var(--nux-radius-sm)",
                fontFamily: "var(--nux-font-mono)",
              }}
              className="nux-ctrl nux-focus inline-flex h-10 cursor-pointer items-center gap-2.5 border px-3.5 text-xs"
            >
              <Terminal size={13} style={{ color: "var(--nux-primary-ink)" }} />
              <span>{installCmd}</span>
              <span style={{ color: "var(--nux-ink-muted)" }}>
                {copiedCmd ? <Check size={13} /> : <Copy size={13} />}
              </span>
            </button>
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-12 px-4 py-10 sm:px-6">
        {toastNotice && (
          <NuxtAlert
            tone="emerald"
            title={isZh ? "操作提示" : "Action Feedback"}
            description={toastNotice}
          />
        )}

        {/* Signature Interactive Nuxt UI Dashboard & Reka UI Live Stage */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div
                style={{ color: "var(--nux-primary-ink)", fontFamily: "var(--nux-font-mono)" }}
                className="text-xs font-semibold uppercase"
              >
                {isZh ? "交互式组件舞台" : "Interactive Showcase"}
              </div>
              <h2 className="mt-1 text-xl font-bold tracking-tight sm:text-2xl">
                {isZh
                  ? "从 UDashboard 布局到 Reka UI 原语，所见即所得"
                  : "From UDashboard Layouts to Reka UI Primitives"}
              </h2>
            </div>

            <NuxtTabs
              ariaLabel={isZh ? "组件舞台标签" : "Showcase tabs"}
              value={workbenchTab}
              onChange={setWorkbenchTab}
              options={[
                { value: "dashboard", label: "UDashboard" },
                { value: "forms", label: isZh ? "Reka 表单" : "Reka Forms" },
                { value: "command", label: "⌘K Palette" },
                { value: "theming", label: "app.config" },
              ]}
            />
          </div>

          <NuxtCard variant="surface" className="overflow-hidden">
            {/* Mock Browser / App Chrome */}
            <div
              style={{
                backgroundColor: "var(--nux-bg-subtle)",
                borderColor: "var(--nux-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: "var(--nux-border-strong)" }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span
                  style={{ backgroundColor: "var(--nux-border-strong)" }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span
                  style={{ backgroundColor: "var(--nux-primary)" }}
                  className="h-2.5 w-2.5 rounded-full"
                />
                <span
                  style={{ color: "var(--nux-ink-muted)", fontFamily: "var(--nux-font-mono)" }}
                  className="ml-2 text-[11px]"
                >
                  app/pages/{workbenchTab}.vue
                </span>
              </div>

              {/* Live Variant & Size Toggles */}
              <div className="flex flex-wrap items-center gap-2">
                <div className="flex items-center gap-1">
                  {(["solid", "soft", "subtle", "outline"] as const).map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setBtnVariant(v)}
                      style={{
                        backgroundColor:
                          btnVariant === v ? "var(--nux-primary-soft)" : "var(--nux-bg-surface)",
                        color:
                          btnVariant === v ? "var(--nux-primary-ink-soft)" : "var(--nux-ink-muted)",
                        borderColor:
                          btnVariant === v ? "var(--nux-primary-border)" : "var(--nux-border)",
                        borderRadius: "var(--nux-radius-xs)",
                      }}
                      className="nux-ctrl cursor-pointer border px-2 py-0.5 text-[11px] font-semibold capitalize"
                    >
                      {v}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-1">
                  {(["xs", "sm", "md"] as const).map((sz) => (
                    <button
                      key={sz}
                      type="button"
                      onClick={() => setBtnSize(sz)}
                      style={{
                        backgroundColor: btnSize === sz ? "var(--nux-bg-hover)" : "transparent",
                        color: btnSize === sz ? "var(--nux-ink)" : "var(--nux-ink-muted)",
                        borderRadius: "var(--nux-radius-xs)",
                      }}
                      className="nux-ctrl cursor-pointer px-1.5 py-0.5 font-mono text-[11px] font-semibold uppercase"
                    >
                      {sz}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Split Live Preview + Synchronized Vue Code */}
            <div className="grid lg:grid-cols-12">
              {/* Left Interactive Preview Stage */}
              <div
                style={{ borderColor: "var(--nux-border)" }}
                className="nux-spotlight-card space-y-5 border-b p-5 lg:col-span-7 lg:border-r lg:border-b-0"
              >
                {workbenchTab === "dashboard" && (
                  <div className="grid gap-4 sm:grid-cols-12">
                    <div
                      style={{
                        backgroundColor: "var(--nux-bg-subtle)",
                        borderColor: "var(--nux-border)",
                        borderRadius: "var(--nux-radius-md)",
                      }}
                      className="space-y-1.5 border p-3 sm:col-span-4"
                    >
                      <div
                        style={{ color: "var(--nux-ink-muted)" }}
                        className="px-2 pb-1 font-mono text-[10px] font-semibold uppercase"
                      >
                        UDashboardSidebar
                      </div>
                      {[
                        {
                          label: isZh ? "边缘概览" : "Overview",
                          active: true,
                          icon: <Activity size={13} />,
                        },
                        {
                          label: isZh ? "全球节点" : "Edge PoPs",
                          active: false,
                          icon: <Globe size={13} />,
                        },
                        {
                          label: isZh ? "构建队列" : "Deployments",
                          active: false,
                          icon: <GitBranch size={13} />,
                        },
                        {
                          label: isZh ? "通知规则" : "Alerts",
                          active: false,
                          icon: <Bell size={13} />,
                        },
                      ].map((nav) => (
                        <div
                          key={nav.label}
                          style={{
                            backgroundColor: nav.active ? "var(--nux-primary-soft)" : "transparent",
                            color: nav.active
                              ? "var(--nux-primary-ink-soft)"
                              : "var(--nux-ink-secondary)",
                            borderColor: nav.active ? "var(--nux-primary-border)" : "transparent",
                            borderRadius: "var(--nux-radius-sm)",
                          }}
                          className="flex items-center gap-2 border px-2.5 py-1.5 text-xs font-semibold"
                        >
                          {nav.icon}
                          <span>{nav.label}</span>
                        </div>
                      ))}
                    </div>

                    <div className="space-y-3 sm:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                          <div className="text-sm font-bold">
                            {isZh ? "Nitro 全球边缘集群" : "Nitro Global Edge Cluster"}
                          </div>
                          <div style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                            {isZh ? "38 个 PoP 实时健康在线" : "38 PoPs active across 5 continents"}
                          </div>
                        </div>
                        <NuxtButton
                          variant={btnVariant}
                          size={btnSize}
                          onClick={() =>
                            triggerToast(
                              isZh
                                ? "已触发 Nitro 生产构建部署。"
                                : "Triggered Nitro edge deployment."
                            )
                          }
                        >
                          <Zap size={13} />
                          <span>{isZh ? "立即发布" : "Deploy"}</span>
                        </NuxtButton>
                      </div>

                      <div className="grid grid-cols-3 gap-2.5">
                        {[
                          { label: isZh ? "请求吞吐" : "Requests/s", val: "42.8k", badge: "+14%" },
                          { label: isZh ? "缓存命中" : "Cache Hit", val: "98.6%", badge: "KV" },
                          { label: isZh ? "平均 TTFB" : "Avg TTFB", val: "13 ms", badge: "Edge" },
                        ].map((m) => (
                          <div
                            key={m.label}
                            style={{
                              backgroundColor: "var(--nux-bg-subtle)",
                              borderColor: "var(--nux-border)",
                              borderRadius: "var(--nux-radius-md)",
                            }}
                            className="border p-3"
                          >
                            <div style={{ color: "var(--nux-ink-muted)" }} className="text-[11px]">
                              {m.label}
                            </div>
                            <div
                              style={{ fontFamily: "var(--nux-font-mono)" }}
                              className="nux-tabular mt-1 text-base font-bold"
                            >
                              {m.val}
                            </div>
                            <div
                              style={{ color: "var(--nux-primary-ink)" }}
                              className="mt-0.5 font-mono text-[10px] font-semibold"
                            >
                              {m.badge}
                            </div>
                          </div>
                        ))}
                      </div>

                      <div
                        style={{
                          backgroundColor: "var(--nux-bg-subtle)",
                          borderColor: "var(--nux-border)",
                          borderRadius: "var(--nux-radius-md)",
                        }}
                        className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2.5 text-xs"
                      >
                        <div className="flex items-center gap-2">
                          <NuxtBadge tone="emerald" variant="subtle">
                            main · a84c21f
                          </NuxtBadge>
                          <span style={{ color: "var(--nux-ink-secondary)" }}>
                            sin1 · hnd1 · fra1
                          </span>
                        </div>
                        <span
                          style={{
                            color: "var(--nux-ink-muted)",
                            fontFamily: "var(--nux-font-mono)",
                          }}
                          className="text-[11px]"
                        >
                          {isZh ? "2 分钟前同步" : "Synced 2m ago"}
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {workbenchTab === "forms" && (
                  <div className="space-y-4">
                    <div className="grid gap-4 sm:grid-cols-2">
                      <NuxtInput
                        label={isZh ? "项目子域名" : "Project Subdomain"}
                        value={siteSlug}
                        onChange={(e) => setSiteSlug(e.target.value)}
                        hint={`${siteSlug || "app"}.vervekit.example`}
                      />
                      <div
                        style={{
                          backgroundColor: "var(--nux-bg-subtle)",
                          borderColor: "var(--nux-border)",
                          borderRadius: "var(--nux-radius-md)",
                        }}
                        className="space-y-3 border p-3.5"
                      >
                        <NuxtSwitch
                          checked={autoDeploy}
                          onChange={setAutoDeploy}
                          label={isZh ? "推送自动部署" : "Auto-deploy on push"}
                        />
                        <NuxtSwitch
                          checked={edgeCache}
                          onChange={setEdgeCache}
                          label={isZh ? "启用 Nitro KV 缓存" : "Enable Nitro KV Cache"}
                        />
                      </div>
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                        {isZh
                          ? "所有表单原语由 Reka UI 提供完整的键盘焦点与 ARIA 状态。"
                          : "Reka UI handles keyboard navigation, ARIA bindings, and form state."}
                      </span>
                      <NuxtButton
                        variant={btnVariant}
                        size={btnSize}
                        onClick={() =>
                          triggerToast(
                            isZh
                              ? `已保存 ${siteSlug || "verve-docs"} 配置。`
                              : `Saved configuration for ${siteSlug || "verve-docs"}.`
                          )
                        }
                      >
                        <Check size={13} />
                        <span>{isZh ? "保存配置" : "Save Settings"}</span>
                      </NuxtButton>
                    </div>
                  </div>
                )}

                {workbenchTab === "command" && (
                  <div className="space-y-4">
                    <div
                      style={{
                        backgroundColor: "var(--nux-bg-elevated)",
                        borderColor: "var(--nux-border-strong)",
                        borderRadius: "var(--nux-radius-lg)",
                        boxShadow: "var(--nux-shadow-md)",
                      }}
                      className="overflow-hidden border"
                    >
                      <div
                        style={{ borderColor: "var(--nux-border)" }}
                        className="flex items-center justify-between border-b px-3.5 py-2.5 text-xs"
                      >
                        <span className="flex items-center gap-2 font-medium">
                          <Search size={14} style={{ color: "var(--nux-primary-ink)" }} />
                          <span style={{ color: "var(--nux-ink-muted)" }}>
                            {isZh
                              ? "输入组件名或路由跳转..."
                              : "Type a command or search components..."}
                          </span>
                        </span>
                        <NuxtKbd>ESC</NuxtKbd>
                      </div>
                      <div className="space-y-1 p-2 text-xs">
                        {commandItems.slice(0, 3).map((item, i) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => handleCommandSelect(item)}
                            style={{
                              backgroundColor: i === 0 ? "var(--nux-primary-soft)" : "transparent",
                              borderColor: i === 0 ? "var(--nux-primary-border)" : "transparent",
                              borderRadius: "var(--nux-radius-sm)",
                            }}
                            className="nux-ctrl flex w-full cursor-pointer items-center justify-between border px-3 py-2 text-left"
                          >
                            <div>
                              <div className="font-semibold">{item.label}</div>
                              <div
                                style={{ color: "var(--nux-ink-muted)" }}
                                className="text-[11px]"
                              >
                                {item.hint}
                              </div>
                            </div>
                            {item.shortcut && <NuxtKbd>{item.shortcut}</NuxtKbd>}
                          </button>
                        ))}
                      </div>
                    </div>
                    <div className="flex justify-end">
                      <NuxtButton
                        variant={btnVariant}
                        size={btnSize}
                        onClick={() => setPaletteOpen(true)}
                      >
                        <Command size={13} />
                        <span>{isZh ? "全屏打开 ⌘K 面板" : "Launch Full ⌘K Modal"}</span>
                      </NuxtButton>
                    </div>
                  </div>
                )}

                {workbenchTab === "theming" && (
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <div className="text-sm font-bold">
                          {isZh
                            ? "语义色阶与 Tailwind v4 @theme"
                            : "Semantic Palette & Tailwind v4 @theme"}
                        </div>
                        <div style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                          {isZh
                            ? "按需将 primary 映射至 emerald，neutral 映射至 slate。"
                            : "Bind primary to emerald and neutral to slate across light and dark."}
                        </div>
                      </div>
                      <NuxtBadge tone="emerald" variant="subtle">
                        primary: emerald
                      </NuxtBadge>
                    </div>

                    <div className="grid grid-cols-5 gap-2 sm:grid-cols-10">
                      {[
                        { label: "50", v: "--nux-green-50" },
                        { label: "100", v: "--nux-green-100" },
                        { label: "200", v: "--nux-green-200" },
                        { label: "300", v: "--nux-green-300" },
                        { label: "400", v: "--nux-green-400" },
                        { label: "500", v: "--nux-green-500" },
                        { label: "600", v: "--nux-green-600" },
                        { label: "700", v: "--nux-green-700" },
                        { label: "800", v: "--nux-green-800" },
                        { label: "950", v: "--nux-green-950" },
                      ].map((step) => (
                        <div key={step.label} className="space-y-1 text-center">
                          <div
                            style={{
                              backgroundColor: `var(${step.v})`,
                              borderRadius: "var(--nux-radius-sm)",
                            }}
                            className="h-9 w-full"
                          />
                          <div
                            style={{
                              color: "var(--nux-ink-muted)",
                              fontFamily: "var(--nux-font-mono)",
                            }}
                            className="text-[10px]"
                          >
                            {step.label}
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <NuxtButton variant={btnVariant} size={btnSize}>
                        <Palette size={13} />
                        <span>{isZh ? "应用主题变量" : "Apply Theme"}</span>
                      </NuxtButton>
                      <NuxtButton variant="outline" size={btnSize}>
                        <span>{isZh ? "导出 CSS" : "Export CSS"}</span>
                      </NuxtButton>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Synchronized Vue SFC Code Pane */}
              <div
                style={{ backgroundColor: "var(--nux-bg-code)" }}
                className="flex flex-col justify-between p-5 lg:col-span-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold">
                      <Code2 size={14} style={{ color: "var(--nux-primary-ink)" }} />
                      <span>{workbenchTab === "theming" ? "app.config.ts" : "Vue SFC"}</span>
                    </span>
                    <NuxtBadge tone="neutral" variant="subtle">
                      TypeScript
                    </NuxtBadge>
                  </div>
                  <pre
                    style={{
                      color: "var(--nux-ink)",
                      fontFamily: "var(--nux-font-mono)",
                    }}
                    className="overflow-x-auto text-[11.5px] leading-relaxed"
                  >
                    <code>{vueSnippet}</code>
                  </pre>
                </div>

                <div
                  style={{ borderColor: "var(--nux-border)" }}
                  className="mt-4 flex items-center justify-between border-t pt-3 text-xs"
                >
                  <span style={{ color: "var(--nux-ink-muted)" }}>
                    {isZh ? "自动按需导入，零多余配置" : "Auto-imported with full TS inference"}
                  </span>
                  <NuxtButton
                    variant="ghost"
                    size="xs"
                    onClick={() =>
                      triggerToast(isZh ? "已复制 Vue 示例代码。" : "Copied Vue snippet.")
                    }
                  >
                    <Copy size={12} />
                    <span>{isZh ? "复制" : "Copy"}</span>
                  </NuxtButton>
                </div>
              </div>
            </div>
          </NuxtCard>
        </section>

        {/* Three Architectural Pillars Bento */}
        <section className="grid gap-4 md:grid-cols-3">
          {[
            {
              icon: <Layers size={18} />,
              tag: "Reka UI",
              title: { zh: "无头无障碍交互内核", en: "Built on Reka UI" },
              desc: {
                zh: "每个弹窗、命令面板、下拉菜单与标签页均内置 WAI-ARIA 属性、焦点循环与键盘导航。",
                en: "Dialogs, palettes, menus, and tabs ship with WAI-ARIA attributes, focus trapping, and keyboard navigation.",
              },
            },
            {
              icon: <Palette size={18} />,
              tag: "Tailwind v4",
              title: { zh: "CSS-First 语义主题引擎", en: "Tailwind CSS v4 Engine" },
              desc: {
                zh: "依托 @theme 与 tailwind-variants 组合式插槽，一行 app.config.ts 即可全局覆写样式与圆角。",
                en: "Powered by @theme and tailwind-variants slots so one app.config.ts change updates every surface.",
              },
            },
            {
              icon: <Box size={18} />,
              tag: "Vue & Nuxt",
              title: { zh: "原生适配 Nuxt 与 Vue SPA", en: "Vue & Nuxt Native" },
              desc: {
                zh: "同时支持 Nuxt 全栈 SSR 与独立 Vite Vue 应用，享有一流的自动导入、图标集与暗夜模式切换。",
                en: "Works seamlessly in Nuxt SSR and standalone Vite Vue apps with auto-imports, icons, and color modes.",
              },
            },
          ].map((pillar) => (
            <NuxtCard key={pillar.tag} variant="spotlight" className="space-y-3 p-5">
              <div className="flex items-center justify-between">
                <span
                  style={{
                    backgroundColor: "var(--nux-primary-soft)",
                    borderColor: "var(--nux-primary-border)",
                    color: "var(--nux-primary-ink-soft)",
                    borderRadius: "var(--nux-radius-md)",
                  }}
                  className="inline-flex h-9 w-9 items-center justify-center border"
                >
                  {pillar.icon}
                </span>
                <NuxtBadge tone="emerald" variant="subtle">
                  {pillar.tag}
                </NuxtBadge>
              </div>
              <h3 className="text-base font-bold">{isZh ? pillar.title.zh : pillar.title.en}</h3>
              <p
                style={{ color: "var(--nux-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-[13px]"
              >
                {isZh ? pillar.desc.zh : pillar.desc.en}
              </p>
            </NuxtCard>
          ))}
        </section>

        {/* Official Starter Templates Showcase */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-bold tracking-tight sm:text-xl">
                {isZh ? "官方应用模板" : "Production Starter Templates"}
              </h2>
              <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "使用完整配置的 SaaS 控制台、文档站与 AI 应用模板快速起步。"
                  : "Start fast with complete SaaS dashboards, MDX docs, and streaming AI chat kits."}
              </p>
            </div>
            <NuxtTabs
              ariaLabel={isZh ? "模板分类" : "Template category"}
              value={templateFilter}
              onChange={setTemplateFilter}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "saas", label: "Dashboard" },
                { value: "docs", label: "Docs" },
                { value: "ai", label: "AI Chat" },
              ]}
            />
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {visibleTemplates.map((tpl) => (
              <NuxtCard
                key={tpl.id}
                variant="surface"
                className="flex flex-col justify-between gap-4 p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--nux-bg-subtle)",
                        borderColor: "var(--nux-border)",
                        color: "var(--nux-primary-ink)",
                        borderRadius: "var(--nux-radius-sm)",
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center border"
                    >
                      {tpl.icon}
                    </span>
                    <NuxtBadge tone="neutral" variant="subtle">
                      {tpl.badge}
                    </NuxtBadge>
                  </div>
                  <h3 className="text-sm font-bold">{isZh ? tpl.name.zh : tpl.name.en}</h3>
                  <p
                    style={{ color: "var(--nux-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh ? tpl.desc.zh : tpl.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--nux-border)" }}
                  className="flex items-center justify-between border-t pt-3"
                >
                  <span
                    style={{ color: "var(--nux-ink-muted)", fontFamily: "var(--nux-font-mono)" }}
                    className="text-[11px]"
                  >
                    {tpl.components}
                  </span>
                  <NuxtButton
                    variant="ghost"
                    size="xs"
                    onClick={() =>
                      triggerToast(
                        isZh ? `已预览模板：${tpl.name.zh}` : `Opened preview for ${tpl.name.en}`
                      )
                    }
                  >
                    <span>{isZh ? "在线预览" : "Live Demo"}</span>
                    <ArrowRight size={12} />
                  </NuxtButton>
                </div>
              </NuxtCard>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Official Multi-Column Footer */}
      <footer
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="mt-8 border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <VervePrismMark className="h-6 w-6" />
              <span className="text-sm font-bold">VerveKit UI</span>
            </div>
            <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs leading-relaxed">
              {isZh
                ? "面向 Vue 与 Nuxt 开发者的现代开源组件库与全栈仪表盘套件。"
                : "Modern open-source Vue & Nuxt UI library and full-stack dashboard kit."}
            </p>
          </div>
          {[
            {
              title: isZh ? "文档资源" : "Resources",
              links: isZh
                ? ["快速开始", "主题配置", "Reka UI 原语", "图标集合"]
                : ["Getting Started", "Theming", "Reka UI Primitives", "Icons"],
            },
            {
              title: isZh ? "生态系统" : "Ecosystem",
              links: ["Nuxt Content", "Nitro Edge", "Nuxt DevTools", "Nuxt Studio"],
            },
            {
              title: isZh ? "开源社区" : "Community",
              links: ["GitHub Discussions", "Discord", "Release Notes", "MIT License"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2">
              <div className="text-xs font-bold">{col.title}</div>
              <ul className="space-y-1.5">
                {col.links.map((label) => (
                  <li key={label}>
                    <span style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                      {label}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div
          style={{ borderColor: "var(--nux-border)", color: "var(--nux-ink-muted)" }}
          className="mx-auto mt-8 flex max-w-6xl flex-wrap items-center justify-between gap-2 border-t pt-5 text-xs"
        >
          <span>© 2026 VerveKit UI · MIT License</span>
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs"
          >
            <span>{isZh ? "快速跳转" : "Quick Jump"}</span>
            <NuxtKbd>⌘K</NuxtKbd>
          </button>
        </div>
      </footer>

      <NuxtCommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        items={commandItems}
        locale={locale}
        onSelect={handleCommandSelect}
      />
    </div>
  );
}
