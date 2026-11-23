import {
  Accessibility,
  ArrowUpRight,
  Blocks,
  Check,
  Copy,
  Layers,
  PanelRightOpen,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  ChakraBadge,
  ChakraButton,
  type ChakraButtonVariant,
  ChakraCard,
  ChakraKbd,
  ChakraPopover,
  ChakraSegmented,
  KinetixMark,
} from "../primitives";

type PkgManager = "pnpm" | "npm" | "bun";
type RecipeCategory = "all" | "overlays" | "forms" | "recipes";

export default function ChakraLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [recipeVariant, setRecipeVariant] = React.useState<
    "solid" | "subtle" | "surface" | "outline"
  >("solid");
  const [pm, setPm] = React.useState<PkgManager>("pnpm");
  const [category, setCategory] = React.useState<RecipeCategory>("all");
  const [copied, setCopied] = React.useState(false);
  const [popoverOpen, setPopoverOpen] = React.useState(false);

  const installCmd: Record<PkgManager, string> = {
    pnpm: "pnpm add @kinetix-ui/react @kinetix-ui/ark @kinetix-ui/recipes",
    npm: "npm install @kinetix-ui/react @kinetix-ui/ark @kinetix-ui/recipes",
    bun: "bun add @kinetix-ui/react @kinetix-ui/ark @kinetix-ui/recipes",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const kpis = [
    {
      label: { zh: "Ark 无障碍原语", en: "Ark A11y Primitives" },
      value: "48+",
      badge: "WAI-ARIA 1.2",
      tone: "teal" as const,
    },
    {
      label: { zh: "组合式 Recipe 变体", en: "Composable Recipes" },
      value: "4 Core",
      badge: "solid..outline",
      tone: "purple" as const,
    },
    {
      label: { zh: "主按钮对比度", en: "Solid Contrast" },
      value: "5.47:1",
      badge: { zh: "暗色 7.77:1", en: "Dark 7.77:1" },
      tone: "success" as const,
    },
    {
      label: { zh: "抽屉展开耗时", en: "Drawer Duration" },
      value: "220 ms",
      badge: "Focus Trap",
      tone: "cyan" as const,
    },
  ];

  const modules = [
    {
      id: "mod-drawer",
      pkg: "@kinetix-ui/drawer",
      cat: "overlays" as const,
      tone: "teal" as const,
      title: { zh: "无障碍抽屉与弹层引擎", en: "Accessible Drawer & Popover" },
      desc: {
        zh: '内置焦点锁定、Esc 快捷键退出、屏幕阅读器 role="dialog" 公告与双偏移松石绿焦点环。',
        en: 'Built-in focus trapping, Escape dismissal, role="dialog" semantics, and dual-offset teal focus rings.',
      },
      meta: "Ark State Machine · 3.4 kB",
      icon: <PanelRightOpen size={16} />,
    },
    {
      id: "mod-recipes",
      pkg: "@kinetix-ui/recipes",
      cat: "recipes" as const,
      tone: "purple" as const,
      title: { zh: "defineRecipe 语义样式系统", en: "defineRecipe Token Engine" },
      desc: {
        zh: "一次声明 solid / subtle / surface / outline 四态样式，自动继承 colorPalette 并切换 Zinc 亮暗极性。",
        en: "Define solid, subtle, surface, and outline recipes once with automatic colorPalette and Zinc polarity inheritance.",
      },
      meta: "Zero Runtime Overhead",
      icon: <Layers size={16} />,
    },
    {
      id: "mod-forms",
      pkg: "@kinetix-ui/field",
      cat: "forms" as const,
      tone: "cyan" as const,
      title: { zh: "语义字段与校验反馈套件", en: "Semantic Field & Validation" },
      desc: {
        zh: '自动串联 label、aria-invalid、aria-describedby 与 role="alert" 错误提示，开箱满足键盘无障碍。',
        en: 'Automatically links labels, aria-invalid, aria-describedby, and role="alert" error messaging.',
      },
      meta: "Keyboard-First · 2.2 kB",
      icon: <Accessibility size={16} />,
    },
    {
      id: "mod-tokens",
      pkg: "@kinetix-ui/tokens",
      cat: "recipes" as const,
      tone: "success" as const,
      title: { zh: "Chakra Teal × Zinc 双极令牌", en: "Chakra Teal × Zinc Tokens" },
      desc: {
        zh: "保留经典 #319795 / #0D9488 品牌基因，同时将所有正文、按钮与悬停对校准至 WCAG 2.1 AA+。",
        en: "Preserves iconic #319795 / #0D9488 heritage while calibrating all text, fill, and hover pairs to WCAG 2.1 AA+.",
      },
      meta: "Light #FAFAFA · Dark #09090B",
      icon: <ShieldCheck size={16} />,
    },
  ];

  const visibleModules = category === "all" ? modules : modules.filter((m) => m.cat === category);

  const tealSwatches = [
    "--chk-teal-50",
    "--chk-teal-100",
    "--chk-teal-200",
    "--chk-teal-300",
    "--chk-teal-400",
    "--chk-teal-500",
    "--chk-teal-heritage",
    "--chk-teal-600",
    "--chk-teal-700",
    "--chk-teal-800",
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--chk-bg-canvas)",
        color: "var(--chk-ink)",
        fontFamily: "var(--chk-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Modular Sticky Header */}
      <header
        style={{
          backgroundColor: "var(--chk-bg-surface)",
          borderColor: "var(--chk-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <KinetixMark className="h-7 w-7" />
            <span className="text-sm font-bold tracking-[-0.015em]">
              {isZh ? "Kinetix UI Lab · 灵动组合台" : "Kinetix UI Lab"}
            </span>
            <ChakraBadge tone="teal" variant="surface">
              v3.12 · Ark
            </ChakraBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ChakraPopover
              open={popoverOpen}
              onOpenChange={setPopoverOpen}
              triggerLabel={isZh ? "快速令牌卡" : "Token Quickview"}
              triggerVariant="outline"
              title={isZh ? "当前主题令牌状态" : "Active Theme Tokens"}
            >
              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--chk-ink-muted)" }}>colorPalette</span>
                  <ChakraBadge tone="teal" variant="surface">
                    teal
                  </ChakraBadge>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--chk-ink-muted)" }}>active recipe</span>
                  <code style={{ fontFamily: "var(--chk-font-mono)" }}>{recipeVariant}</code>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--chk-ink-muted)" }}>WCAG AA</span>
                  <ChakraBadge tone="success">5.47:1 L / 7.77:1 D</ChakraBadge>
                </div>
              </div>
            </ChakraPopover>
            <ChakraButton variant="solid" size="sm">
              <span>{isZh ? "创建系统配置" : "createSystem"}</span>
              <ArrowUpRight size={14} />
            </ChakraButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* Hero Split Banner */}
        <ChakraCard variant="elevated" className="p-5 sm:p-7">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-center">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <ChakraBadge tone="teal" variant="surface">
                  <Sparkles size={11} />
                  <span>
                    {isZh ? "Ark UI 无障碍状态机驱动" : "Powered by Ark UI State Machines"}
                  </span>
                </ChakraBadge>
                <ChakraBadge tone="neutral" variant="outline">
                  colorPalette=&quot;teal&quot;
                </ChakraBadge>
              </div>
              <h1 className="text-2xl leading-[1.2] font-bold tracking-[-0.025em] sm:text-3xl">
                {isZh
                  ? "以静谧松石绿与组合式 Recipe，构建无障碍 React 界面"
                  : "Build accessible React apps with calm Chakra Teal & composable recipes"}
              </h1>
              <p
                style={{ color: "var(--chk-ink-secondary)" }}
                className="max-w-2xl text-sm leading-relaxed"
              >
                {isZh
                  ? "统一 solid、subtle、surface 与 outline 四态语义变体；亮色采用明快 Zinc 白纸，暗色沿 #09090B → #111114 → #18181B 精密分层，内置双偏移焦点环与抽屉浮层交互。"
                  : "Unify solid, subtle, surface, and outline recipes across crisp Zinc light and #09090B/#111114 dark surfaces with dual-offset focus rings and accessible drawer/popover ergonomics."}
              </p>

              {/* Live Recipe Preview Controls */}
              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <ChakraButton variant={recipeVariant as ChakraButtonVariant} size="md">
                  <span>{isZh ? `体验 ${recipeVariant} 变体` : `Try ${recipeVariant} recipe`}</span>
                </ChakraButton>
                <ChakraButton variant="surface" size="md">
                  <Blocks size={15} />
                  <span>{isZh ? "浏览 48+ 组件" : "Browse 48+ Primitives"}</span>
                </ChakraButton>
                <ChakraSegmented
                  ariaLabel="Live hero recipe variant"
                  value={recipeVariant}
                  onChange={setRecipeVariant}
                  options={[
                    { value: "solid", label: "solid" },
                    { value: "subtle", label: "subtle" },
                    { value: "surface", label: "surface" },
                    { value: "outline", label: "outline" },
                  ]}
                />
              </div>
            </div>

            {/* Right: CLI Installer & Chakra Teal Ramp */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div
                style={{
                  backgroundColor: "var(--chk-bg-subtle)",
                  borderColor: "var(--chk-border)",
                  borderRadius: "var(--chk-radius-md)",
                }}
                className="space-y-3 border p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Terminal size={14} style={{ color: "var(--chk-primary-ink)" }} />
                    <span>{isZh ? "安装组合套件" : "Install Modular Suite"}</span>
                  </div>
                  <ChakraSegmented
                    ariaLabel="Package manager"
                    value={pm}
                    onChange={setPm}
                    options={[
                      { value: "pnpm", label: "pnpm" },
                      { value: "npm", label: "npm" },
                      { value: "bun", label: "bun" },
                    ]}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--chk-bg-surface)",
                    borderColor: "var(--chk-border)",
                    borderRadius: "var(--chk-radius-sm)",
                    fontFamily: "var(--chk-font-mono)",
                  }}
                  className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs"
                >
                  <code className="min-w-0 truncate">{installCmd[pm]}</code>
                  <ChakraButton size="xs" variant="subtle" onClick={handleCopy}>
                    {copied ? <Check size={12} /> : <Copy size={12} />}
                    <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
                  </ChakraButton>
                </div>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[11px]">
                    <span style={{ color: "var(--chk-ink-muted)" }}>
                      {isZh ? "Chakra Teal 语义阶梯（50 → 800）" : "Chakra Teal Scale (50 → 800)"}
                    </span>
                    <ChakraKbd>#319795 / #0D9488</ChakraKbd>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--chk-border)",
                      borderRadius: "var(--chk-radius-sm)",
                    }}
                    className="grid grid-cols-10 gap-0.5 border p-1"
                  >
                    {tealSwatches.map((token) => (
                      <span
                        key={token}
                        style={{ backgroundColor: `var(${token})` }}
                        className="h-5 rounded-[2px]"
                        title={token}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </ChakraCard>

        {/* KPI Telemetry Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((kpi) => (
            <ChakraCard key={kpi.value} className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <span style={{ color: "var(--chk-ink-muted)" }} className="text-xs font-medium">
                  {isZh ? kpi.label.zh : kpi.label.en}
                </span>
                <ChakraBadge tone={kpi.tone} variant="subtle">
                  {typeof kpi.badge === "string" ? kpi.badge : isZh ? kpi.badge.zh : kpi.badge.en}
                </ChakraBadge>
              </div>
              <div className="chk-tabular text-2xl font-bold tracking-[-0.02em]">{kpi.value}</div>
            </ChakraCard>
          ))}
        </div>

        {/* Filterable Modular Architecture Grid */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold">
                {isZh ? "核心无障碍与 Recipe 模块" : "Core Accessibility & Recipe Packages"}
              </h2>
              <p style={{ color: "var(--chk-ink-muted)" }} className="text-xs">
                {isZh
                  ? "按能力域筛选 Kinetix 模块，所有组件共享同一套松石绿与 Zinc 令牌。"
                  : "Filter modular packages sharing unified Chakra Teal and Zinc semantic tokens."}
              </p>
            </div>
            <ChakraSegmented
              ariaLabel="Filter modules"
              value={category}
              onChange={setCategory}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "overlays", label: isZh ? "抽屉与浮层" : "Overlays" },
                { value: "recipes", label: isZh ? "Recipe 令牌" : "Recipes" },
                { value: "forms", label: isZh ? "表单无障碍" : "Forms" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleModules.map((mod) => (
              <ChakraCard
                key={mod.id}
                variant="elevated"
                className="flex flex-col justify-between gap-4 p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: "var(--chk-primary-soft)",
                        color: "var(--chk-primary-ink-soft)",
                        borderRadius: "var(--chk-radius-sm)",
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center"
                    >
                      {mod.icon}
                    </span>
                    <ChakraBadge tone={mod.tone} variant="surface">
                      {mod.pkg}
                    </ChakraBadge>
                  </div>
                  <h3 className="text-sm font-bold">{isZh ? mod.title.zh : mod.title.en}</h3>
                  <p
                    style={{ color: "var(--chk-ink-secondary)" }}
                    className="text-xs leading-relaxed"
                  >
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--chk-border)" }}
                  className="flex items-center justify-between border-t pt-3 text-xs"
                >
                  <span
                    style={{ color: "var(--chk-ink-muted)", fontFamily: "var(--chk-font-mono)" }}
                    className="chk-tabular"
                  >
                    {mod.meta}
                  </span>
                  <ChakraButton variant={recipeVariant as ChakraButtonVariant} size="xs">
                    <span>{isZh ? "查看 API" : "Inspect"}</span>
                  </ChakraButton>
                </div>
              </ChakraCard>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
