import {
  ArrowRight,
  Blocks,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Eye,
  Layers,
  PanelRight,
  Search,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  ChakraAlert,
  ChakraBadge,
  ChakraButton,
  ChakraCard,
  ChakraDrawer,
  ChakraKbd,
  ChakraPopover,
  ChakraSegmented,
  ChakraSwitch,
  KinetixMark,
  type ChakraButtonVariant,
  type ChakraTone,
} from "../primitives";

type DemoId = "drawer" | "accordion" | "popover" | "pricing";
type PaletteKey = "teal" | "cyan" | "purple" | "green";

const PALETTE_OVERRIDES: Record<
  PaletteKey,
  { label: string; tone: ChakraTone; primary: string; soft: string; ink: string; border: string }
> = {
  teal: {
    label: "teal",
    tone: "teal",
    primary: "var(--chk-primary)",
    soft: "var(--chk-primary-soft)",
    ink: "var(--chk-primary-ink)",
    border: "var(--chk-primary-border)",
  },
  cyan: {
    label: "cyan",
    tone: "cyan",
    primary: "var(--chk-cyan)",
    soft: "var(--chk-cyan-soft)",
    ink: "var(--chk-cyan-ink)",
    border: "var(--chk-cyan-border)",
  },
  purple: {
    label: "purple",
    tone: "purple",
    primary: "var(--chk-purple)",
    soft: "var(--chk-purple-soft)",
    ink: "var(--chk-purple-ink)",
    border: "var(--chk-purple-border)",
  },
  green: {
    label: "green",
    tone: "success",
    primary: "var(--chk-success)",
    soft: "var(--chk-success-soft)",
    ink: "var(--chk-success-ink)",
    border: "var(--chk-success-border)",
  },
};

const FAQ_ITEMS = [
  {
    id: "ark",
    q: {
      zh: "为什么 v3 底层改由 Ark UI 状态机驱动？",
      en: "How does Ark UI power v3 interactions?",
    },
    a: {
      zh: "所有 Drawer、Popover、Select 与 Dialog 均由 Zag.js 有限状态机管理焦点、键盘方向键与碰撞翻转，确保跨浏览器交互一致。",
      en: "Every Drawer, Popover, Select, and Dialog runs on Zag.js state machines for predictable focus trapping, arrow-key navigation, and viewport collision handling.",
    },
  },
  {
    id: "recipes",
    q: {
      zh: "如何自定义组件 Recipe 与 colorPalette？",
      en: "How do defineRecipe and colorPalette work?",
    },
    a: {
      zh: '通过 defineRecipe 声明 base 与 variants，任意子组件只需传入 colorPalette="teal" 即可自动继承整套语义背景与文字对比。',
      en: "Declare base and variant rules with defineRecipe; any nested component inherits semantic solid, subtle, and border fills via colorPalette.",
    },
  },
  {
    id: "cli",
    q: {
      zh: "CLI 代码片段与 npm 包如何配合？",
      en: "How do CLI snippets pair with the core package?",
    },
    a: {
      zh: "核心原语保持轻量安装，常用复合组件（如 Drawer、PasswordInput、Toaster）可通过 CLI 一键复制到项目目录自由改写。",
      en: "Core primitives ship via npm while ergonomic compositions like Drawer, PasswordInput, and Toaster copy cleanly into your repo via CLI.",
    },
  },
];

export default function ChakraLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeDemo, setActiveDemo] = React.useState<DemoId>("accordion");
  const [palette, setPalette] = React.useState<PaletteKey>("teal");
  const [variant, setVariant] = React.useState<ChakraButtonVariant>("solid");
  const [viewMode, setViewMode] = React.useState<"preview" | "code">("preview");
  const [openFaq, setOpenFaq] = React.useState<string>("ark");
  const [drawerOpen, setDrawerOpen] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);
  const [annualBilling, setAnnualBilling] = React.useState(true);
  const [copiedCli, setCopiedCli] = React.useState(false);

  const pal = PALETTE_OVERRIDES[palette];
  const cliCmd = "npm i @kinetix-ui/react @emotion/react";

  const stageStyle = {
    "--chk-primary": pal.primary,
    "--chk-primary-soft": pal.soft,
    "--chk-primary-ink": pal.ink,
    "--chk-primary-ink-soft": pal.ink,
    "--chk-primary-border": pal.border,
  } as React.CSSProperties;

  const generatedSnippet =
    activeDemo === "accordion"
      ? `<Accordion.Root defaultValue={["ark"]} colorPalette="${palette}" variant="${variant}">
  <Accordion.Item value="ark">
    <Accordion.ItemTrigger>How does Ark UI power v3?</Accordion.ItemTrigger>
    <Accordion.ItemContent>Powered by Zag.js state machines.</Accordion.ItemContent>
  </Accordion.Item>
</Accordion.Root>`
      : activeDemo === "drawer"
        ? `<Drawer.Root placement="end" colorPalette="${palette}">
  <Drawer.Trigger asChild>
    <Button variant="${variant}">Open Project Settings</Button>
  </Drawer.Trigger>
  <Drawer.Positioner>
    <Drawer.Content>...</Drawer.Content>
  </Drawer.Positioner>
</Drawer.Root>`
        : activeDemo === "popover"
          ? `<Popover.Root positioning={{ placement: "bottom-start" }}>
  <Popover.Trigger asChild>
    <Button colorPalette="${palette}" variant="${variant}">Filter Releases</Button>
  </Popover.Trigger>
  <Popover.Content>Quick scope filters</Popover.Content>
</Popover.Root>`
          : `<Card.Root colorPalette="${palette}" variant="${variant === "solid" ? "elevated" : "outline"}">
  <Card.Body>
    <Stat.ValueText>${annualBilling ? "$29" : "$39"}/mo</Stat.ValueText>
    <Button colorPalette="${palette}" variant="${variant}">Upgrade Team</Button>
  </Card.Body>
</Card.Root>`;

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Official Chakra UI v3 Minimal Header Navigation */}
      <header
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          borderColor: "var(--chk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-6">
            <div className="flex items-center gap-2">
              <KinetixMark className="h-6 w-6" />
              <span className="text-sm font-bold tracking-[-0.02em]">Kinetix UI</span>
              <ChakraBadge variant="subtle" tone="teal">
                v3.12
              </ChakraBadge>
            </div>

            <nav aria-label="Primary" className="hidden items-center gap-5 md:flex">
              {(isZh
                ? ["文档", "组件演练场", "配方指南", "模板市场", "社区"]
                : ["Docs", "Playground", "Guides", "Templates", "Showcase"]
              ).map((item, idx) => (
                <button
                  key={item}
                  type="button"
                  style={{
                    color: idx === 0 ? "var(--chk-ink)" : "var(--chk-ink-muted)",
                  }}
                  className="chk-ctrl chk-focus cursor-pointer rounded-[4px] px-1 py-0.5 text-xs font-medium hover:text-[var(--chk-ink)]"
                >
                  {item}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              style={{
                backgroundColor: "var(--chk-bg-subtle)",
                borderColor: "var(--chk-border)",
                color: "var(--chk-ink-muted)",
                borderRadius: "var(--chk-radius-sm)",
              }}
              className="chk-ctrl chk-focus hidden cursor-pointer items-center gap-2 border px-2.5 py-1 text-xs sm:inline-flex"
            >
              <Search size={12} />
              <span>{isZh ? "搜索组件…" : "Search…"}</span>
              <ChakraKbd>⌘K</ChakraKbd>
            </button>
            <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(true)}>
              <span>{isZh ? "立即上手" : "Get Started"}</span>
              <ArrowRight size={13} />
            </ChakraButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-10 px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        {/* Centered Bold Chakra UI v3 Hero */}
        <section className="mx-auto max-w-3xl space-y-5 text-center">
          <div className="flex justify-center">
            <ChakraBadge variant="surface" tone="teal" dot>
              {isZh
                ? "v3 全新发布 · 基于 Ark UI 状态机与 Recipe 引擎"
                : "v3 Released · Powered by Ark UI & Composable Recipes"}
            </ChakraBadge>
          </div>

          <h1 className="text-3xl leading-[1.08] font-extrabold tracking-[-0.04em] sm:text-5xl">
            {isZh ? (
              <>
                以极速构建
                <span style={{ color: "var(--chk-primary-ink)" }}>模块化、可访问</span>的 React 应用
              </>
            ) : (
              <>
                Build accessible React apps{" "}
                <span style={{ color: "var(--chk-primary-ink)" }}>with speed.</span>
              </>
            )}
          </h1>

          <p
            style={{ color: "var(--chk-ink-secondary)" }}
            className="mx-auto max-w-xl text-sm leading-relaxed sm:text-base"
          >
            {isZh
              ? "简单、模块化且开箱即用的 React 组件底座。内置语义 colorPalette、类型安全的 Recipe 配方与无障碍抽屉浮层，让产品团队专注核心体验。"
              : "Simple, modular, and composable React primitives with semantic colorPalette inheritance, type-safe recipes, and ready-to-ship interactive overlays."}
          </p>

          {/* Primary Actions + Inline Copyable CLI Command */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            <ChakraButton variant="solid" size="lg" onClick={() => setDrawerOpen(true)}>
              <Zap size={15} />
              <span>{isZh ? "打开抽屉演示" : "Start Building"}</span>
            </ChakraButton>
            <button
              type="button"
              onClick={() => {
                setCopiedCli(true);
                window.setTimeout(() => setCopiedCli(false), 1400);
              }}
              style={{
                backgroundColor: "var(--chk-bg-surface)",
                borderColor: "var(--chk-border-strong)",
                borderRadius: "var(--chk-radius-sm)",
                fontFamily: "var(--chk-font-mono)",
              }}
              className="chk-ctrl chk-focus inline-flex h-10 max-w-full cursor-pointer items-center gap-2.5 border px-3.5 text-xs"
            >
              <Terminal size={13} style={{ color: "var(--chk-primary-ink)" }} />
              <span className="truncate">{cliCmd}</span>
              {copiedCli ? (
                <Check size={13} style={{ color: "var(--chk-success-ink)" }} />
              ) : (
                <Copy size={13} style={{ color: "var(--chk-ink-muted)" }} />
              )}
            </button>
          </div>
        </section>

        {/* Interactive Chakra v3 Playground Stage (Distinct from Radix!) */}
        <section
          style={{
            backgroundColor: "var(--chk-bg-surface)",
            borderColor: "var(--chk-border)",
            borderRadius: "var(--chk-radius-lg)",
            boxShadow: "var(--chk-shadow-sm)",
          }}
          className="overflow-hidden border"
        >
          {/* Playground Control Bar */}
          <div
            style={{
              backgroundColor: "var(--chk-bg-subtle)",
              borderColor: "var(--chk-border)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3"
          >
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ color: "var(--chk-ink-muted)", fontFamily: "var(--chk-font-mono)" }}
                className="text-[11px] font-semibold"
              >
                colorPalette:
              </span>
              {(Object.keys(PALETTE_OVERRIDES) as PaletteKey[]).map((key) => {
                const sel = palette === key;
                return (
                  <button
                    key={key}
                    type="button"
                    onClick={() => setPalette(key)}
                    style={{
                      backgroundColor: sel ? PALETTE_OVERRIDES[key].soft : "var(--chk-bg-surface)",
                      borderColor: sel ? PALETTE_OVERRIDES[key].border : "var(--chk-border)",
                      color: sel ? PALETTE_OVERRIDES[key].ink : "var(--chk-ink-secondary)",
                      borderRadius: "var(--chk-radius-sm)",
                      fontFamily: "var(--chk-font-mono)",
                    }}
                    className="chk-ctrl chk-focus inline-flex cursor-pointer items-center gap-1.5 border px-2 py-1 text-[11px] font-semibold"
                  >
                    <span
                      style={{ backgroundColor: PALETTE_OVERRIDES[key].primary }}
                      className="h-2 w-2 rounded-full"
                    />
                    <span>{key}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <ChakraSegmented
                ariaLabel={isZh ? "按钮变体" : "Recipe variant"}
                value={variant}
                onChange={setVariant}
                options={[
                  { value: "solid", label: "solid" },
                  { value: "subtle", label: "subtle" },
                  { value: "surface", label: "surface" },
                  { value: "outline", label: "outline" },
                ]}
              />
              <ChakraSegmented
                ariaLabel={isZh ? "查看模式" : "View mode"}
                value={viewMode}
                onChange={setViewMode}
                options={[
                  { value: "preview", label: isZh ? "预览" : "Preview" },
                  { value: "code", label: isZh ? "代码" : "Code" },
                ]}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Component Picker Rail */}
            <div
              style={{ borderColor: "var(--chk-border)" }}
              className="flex gap-1.5 overflow-x-auto border-b p-3 lg:col-span-3 lg:flex-col lg:border-r lg:border-b-0"
            >
              {(
                [
                  { id: "accordion", zh: "手风琴 Accordion", en: "Accordion", tag: "Ark" },
                  { id: "drawer", zh: "侧边抽屉 Drawer", en: "Slide Drawer", tag: "Overlay" },
                  { id: "popover", zh: "锚定浮层 Popover", en: "Popover", tag: "Portal" },
                  { id: "pricing", zh: "订阅卡片 Pricing", en: "Pricing Card", tag: "Recipe" },
                ] as const
              ).map((item) => {
                const sel = activeDemo === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveDemo(item.id)}
                    style={{
                      backgroundColor: sel ? "var(--chk-primary-soft)" : "transparent",
                      color: sel ? "var(--chk-primary-ink)" : "var(--chk-ink-secondary)",
                      borderRadius: "var(--chk-radius-sm)",
                    }}
                    className="chk-ctrl chk-focus flex shrink-0 cursor-pointer items-center justify-between gap-2 px-3 py-2 text-left text-xs font-semibold whitespace-nowrap"
                  >
                    <span>{isZh ? item.zh : item.en}</span>
                    <ChakraBadge
                      variant={sel ? "surface" : "subtle"}
                      tone={sel ? "teal" : "neutral"}
                    >
                      {item.tag}
                    </ChakraBadge>
                  </button>
                );
              })}
            </div>

            {/* Right Interactive Live Preview or Code Panel */}
            <div style={stageStyle} className="min-w-0 p-5 sm:p-7 lg:col-span-9">
              {viewMode === "code" ? (
                <div
                  style={{
                    backgroundColor: "var(--chk-bg-subtle)",
                    borderColor: "var(--chk-border)",
                    borderRadius: "var(--chk-radius-md)",
                  }}
                  className="overflow-x-auto border p-4"
                >
                  <div className="mb-2 flex items-center justify-between text-[11px]">
                    <span
                      style={{ color: "var(--chk-ink-muted)", fontFamily: "var(--chk-font-mono)" }}
                      className="inline-flex items-center gap-1.5"
                    >
                      <Code2 size={13} />
                      <span>Demo.tsx</span>
                    </span>
                    <ChakraBadge variant="outline" tone={pal.tone}>
                      colorPalette=&quot;{palette}&quot;
                    </ChakraBadge>
                  </div>
                  <pre
                    style={{ fontFamily: "var(--chk-font-mono)", color: "var(--chk-ink)" }}
                    className="text-xs leading-relaxed"
                  >
                    {generatedSnippet}
                  </pre>
                </div>
              ) : activeDemo === "accordion" ? (
                <div className="mx-auto max-w-2xl space-y-2.5">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm font-bold">
                      {isZh ? "常见问题与架构答疑" : "Frequently Asked Architecture Questions"}
                    </span>
                    <ChakraBadge variant="subtle" tone={pal.tone}>
                      {palette} · {variant}
                    </ChakraBadge>
                  </div>
                  {FAQ_ITEMS.map((item) => {
                    const isOpen = openFaq === item.id;
                    return (
                      <div
                        key={item.id}
                        style={{
                          borderColor: isOpen ? "var(--chk-primary-border)" : "var(--chk-border)",
                          backgroundColor: isOpen
                            ? "var(--chk-primary-soft)"
                            : "var(--chk-bg-surface)",
                          borderRadius: "var(--chk-radius-md)",
                        }}
                        className="border transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => setOpenFaq(isOpen ? "" : item.id)}
                          aria-expanded={isOpen}
                          className="chk-focus flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left text-xs font-semibold sm:text-sm"
                        >
                          <span>{item.q[locale]}</span>
                          <ChevronDown
                            size={15}
                            className={`shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
                          />
                        </button>
                        {isOpen && (
                          <div
                            style={{ color: "var(--chk-ink-secondary)" }}
                            className="px-4 pb-3.5 text-xs leading-relaxed"
                          >
                            {item.a[locale]}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              ) : activeDemo === "drawer" ? (
                <div className="mx-auto max-w-xl space-y-4 py-4 text-center">
                  <ChakraBadge variant="surface" tone={pal.tone} dot>
                    Ark UI Slide-Over Overlay
                  </ChakraBadge>
                  <h3 className="text-lg font-bold">
                    {isZh ? "点击下方按钮唤起侧边抽屉" : "Launch the live Slide-Over Drawer"}
                  </h3>
                  <p
                    style={{ color: "var(--chk-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh
                      ? "抽屉打开时自动管理遮罩层与 Esc 键关闭，适合承载项目配置、成员邀请与详单编辑。"
                      : "Manages backdrop scrim, focus containment, and Escape dismissal for project settings and detail editors."}
                  </p>
                  <div className="flex justify-center gap-2 pt-1">
                    <ChakraButton variant={variant} size="md" onClick={() => setDrawerOpen(true)}>
                      <PanelRight size={14} />
                      <span>{isZh ? "展开项目配置抽屉" : "Open Settings Drawer"}</span>
                    </ChakraButton>
                  </div>
                </div>
              ) : activeDemo === "popover" ? (
                <div className="mx-auto flex max-w-xl flex-col items-center gap-4 py-4 text-center">
                  <h3 className="text-base font-bold">
                    {isZh ? "锚定式快捷操作浮层" : "Anchored Quick-Action Popover"}
                  </h3>
                  <p style={{ color: "var(--chk-ink-secondary)" }} className="text-xs">
                    {isZh
                      ? "无需跳转页面即可在按钮正下方展开环境切换与发布检查选项。"
                      : "Reveal contextual filters and deployment toggles anchored cleanly to the trigger."}
                  </p>
                  <ChakraPopover
                    open={popoverOpen}
                    onOpenChange={setPopoverOpen}
                    trigger={
                      <ChakraButton
                        variant={variant}
                        size="md"
                        onClick={() => setPopoverOpen((v) => !v)}
                      >
                        <Eye size={14} />
                        <span>{isZh ? "切换浮层面板" : "Toggle Filter Popover"}</span>
                      </ChakraButton>
                    }
                    title={isZh ? "发布环境筛选" : "Release Scope"}
                  >
                    <div className="space-y-2.5 text-left text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <span>{isZh ? "仅显示稳定版本" : "Stable builds only"}</span>
                        <ChakraBadge tone={pal.tone}>v3.12</ChakraBadge>
                      </div>
                      <ChakraButton
                        variant="solid"
                        size="xs"
                        className="w-full"
                        onClick={() => setPopoverOpen(false)}
                      >
                        {isZh ? "应用筛选" : "Apply Scope"}
                      </ChakraButton>
                    </div>
                  </ChakraPopover>
                </div>
              ) : (
                <div className="mx-auto max-w-md">
                  <ChakraCard
                    title={isZh ? "Kinetix Pro 团队版" : "Kinetix Pro Team"}
                    subtitle={
                      isZh
                        ? "包含 240+ 生产级复合组件模板与 Figma 变量包"
                        : "240+ production blocks, templates & synced Figma variables"
                    }
                    action={
                      <ChakraBadge tone={pal.tone}>
                        {annualBilling ? "-25%" : "Monthly"}
                      </ChakraBadge>
                    }
                  >
                    <div className="space-y-4 p-4">
                      <div className="flex items-baseline justify-between">
                        <div
                          style={{ fontFamily: "var(--chk-font-mono)" }}
                          className="chk-tabular text-3xl font-extrabold"
                        >
                          {annualBilling ? "$29" : "$39"}
                          <span
                            style={{ color: "var(--chk-ink-muted)" }}
                            className="text-xs font-normal"
                          >
                            /seat/mo
                          </span>
                        </div>
                        <ChakraSwitch
                          checked={annualBilling}
                          onChange={setAnnualBilling}
                          label={isZh ? "按年付费" : "Annual"}
                        />
                      </div>
                      <ChakraAlert tone="teal" title={isZh ? "终身更新授权" : "Lifetime Updates"}>
                        {isZh
                          ? "支持无限商业项目部署，附带 CLI 一键同步命令。"
                          : "Unlimited commercial projects with instant CLI snippet syncing."}
                      </ChakraAlert>
                      <ChakraButton variant={variant} size="md" className="w-full">
                        <Sparkles size={14} />
                        <span>{isZh ? "立即开通团队版" : "Upgrade Workspace"}</span>
                      </ChakraButton>
                    </div>
                  </ChakraCard>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* 3 Core Engineering Pillars */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Blocks,
              title: isZh ? "Ark UI 无头状态机" : "Ark UI State Machines",
              desc: isZh
                ? "复杂浮层、抽屉、下拉菜单与键盘导航全部由状态机驱动，告别难以维护的边界 Bug。"
                : "Complex drawers, popovers, and menus are driven by deterministic state machines.",
            },
            {
              icon: Layers,
              title: isZh ? "类型安全 Recipe 配方" : "Type-Safe Component Recipes",
              desc: isZh
                ? "用声明式 defineRecipe 统一管理 solid、subtle、surface 与 outline 变体，IDE 全程补全。"
                : "Manage solid, subtle, surface, and outline variants declaratively with full IDE autocomplete.",
            },
            {
              icon: Sparkles,
              title: isZh ? "语义 colorPalette 继承" : "Semantic colorPalette",
              desc: isZh
                ? "在父容器指定一次配色主题，按钮、徽章、输入焦点与提示条即刻自动适配明暗模式。"
                : "Set colorPalette once on any container to theme buttons, badges, focus rings, and alerts.",
            },
          ].map((pillar) => {
            const Icon = pillar.icon;
            return (
              <ChakraCard key={pillar.title}>
                <div className="space-y-2.5 p-5">
                  <span
                    style={{
                      backgroundColor: "var(--chk-primary-soft)",
                      color: "var(--chk-primary-ink)",
                      borderRadius: "var(--chk-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center"
                  >
                    <Icon size={16} />
                  </span>
                  <h2 className="text-sm font-bold">{pillar.title}</h2>
                  <p
                    style={{ color: "var(--chk-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {pillar.desc}
                  </p>
                </div>
              </ChakraCard>
            );
          })}
        </section>
      </main>

      {/* Live Slide-Over Settings Drawer */}
      <ChakraDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        title={isZh ? "快速初始化 Kinetix 项目" : "Quickstart Kinetix Project"}
        subtitle="v3.12 · React 19 + TypeScript"
      >
        <div className="space-y-4">
          <p style={{ color: "var(--chk-ink-secondary)" }} className="text-xs leading-relaxed">
            {isZh
              ? "选择你的默认主题色并复制下方 CLI 命令，即可在 30 秒内生成完整的 Provider 与常用代码片段。"
              : "Pick a default colorPalette and run the CLI command below to scaffold your Provider and component snippets."}
          </p>
          <div
            style={{
              backgroundColor: "var(--chk-bg-subtle)",
              borderColor: "var(--chk-border)",
              borderRadius: "var(--chk-radius-sm)",
              fontFamily: "var(--chk-font-mono)",
            }}
            className="border p-3 text-xs"
          >
            npx @kinetix-ui/cli snippet add drawer popover accordion --palette={palette}
          </div>
          <ChakraButton variant="solid" size="sm" onClick={() => setDrawerOpen(false)}>
            {isZh ? "完成并返回页面" : "Done"}
          </ChakraButton>
        </div>
      </ChakraDrawer>
    </div>
  );
}
