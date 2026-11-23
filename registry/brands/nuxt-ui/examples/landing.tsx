import {
  ArrowUpRight,
  Check,
  Command,
  Copy,
  Cpu,
  Globe,
  Layers,
  ShieldCheck,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  NuxtBadge,
  NuxtButton,
  type NuxtButtonVariant,
  NuxtCard,
  NuxtKbd,
  NuxtTabs,
  VervePrismMark,
} from "../primitives";

type CliTool = "pnpm" | "nuxi" | "bun";
type ModuleFilter = "all" | "ui" | "edge" | "theme";

export default function NuxtUiLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [heroVariant, setHeroVariant] = React.useState<"solid" | "soft" | "subtle" | "outline">(
    "solid"
  );
  const [cliTool, setCliTool] = React.useState<CliTool>("pnpm");
  const [copied, setCopied] = React.useState(false);
  const [filter, setFilter] = React.useState<ModuleFilter>("all");

  const installSnippets: Record<CliTool, string> = {
    pnpm: "pnpm add @vervekit/ui tailwindcss reka-ui",
    nuxi: "npx vervekit module add ui-aurora",
    bun: "bun add @vervekit/ui tailwindcss reka-ui",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const metrics = [
    {
      label: { zh: "暗色主按钮对比度", en: "Dark CTA Contrast" },
      value: "11.11:1",
      badge: "WCAG AAA",
      tone: "emerald" as const,
    },
    {
      label: { zh: "Tailwind v4 组件数", en: "Reka UI Primitives" },
      value: "110+",
      badge: "MIT · Typed",
      tone: "indigo" as const,
    },
    {
      label: { zh: "边缘冷启动延迟", en: "Edge Cold Start" },
      value: "14 ms",
      badge: "38 PoPs",
      tone: "info" as const,
    },
    {
      label: { zh: "亮色主按钮校准", en: "Light AA Primary" },
      value: "5.40:1",
      badge: "#007A4B",
      tone: "success" as const,
    },
  ];

  const modules = [
    {
      id: "m-palette",
      category: "ui" as const,
      tone: "emerald" as const,
      pkg: "@vervekit/command",
      title: { zh: "Reka UI ⌘K 命令面板", en: "Reka UI Command Palette" },
      desc: {
        zh: "内置键盘导航、模糊检索、分类快捷键与高对比翡翠焦点环，在午夜板岩浮层中瞬间直达任意路由。",
        en: "Keyboard-driven fuzzy command modal with grouped shortcuts and crisp emerald focus rings over Slate 800.",
      },
      meta: "2.8 kB · WAI-ARIA",
      icon: <Command size={16} />,
    },
    {
      id: "m-theme",
      category: "theme" as const,
      tone: "indigo" as const,
      pkg: "@vervekit/theme",
      title: { zh: "Tailwind CSS v4 @theme 引擎", en: "Tailwind v4 @theme Engine" },
      desc: {
        zh: "零运行时开销的 CSS 语义变量映射，一行 app.config.ts 配置同步切换主色、板岩阶梯与组件圆角。",
        en: "Zero-runtime CSS semantic variable mapping synchronizing primary hue, midnight slate ladder, and radii.",
      },
      meta: "0 kB Runtime",
      icon: <Layers size={16} />,
    },
    {
      id: "m-edge",
      category: "edge" as const,
      tone: "info" as const,
      pkg: "@vervekit/edge",
      title: { zh: "Nitro 全栈边缘预览", en: "Nitro Edge Previews" },
      desc: {
        zh: "每次提交自动生成隔离边缘预览环境，实时采集 TTFB、包体积与可访问性对比度回归告警。",
        en: "Isolated edge preview deployments per commit with live TTFB, bundle telemetry, and contrast checks.",
      },
      meta: "Global PoP · 14 ms",
      icon: <Globe size={16} />,
    },
    {
      id: "m-guard",
      category: "ui" as const,
      tone: "success" as const,
      pkg: "@vervekit/a11y",
      title: { zh: "双极无障碍对比度守卫", en: "Dual-Polarity Contrast Guard" },
      desc: {
        zh: "自动区分暗夜 #00DC82 与日间 #007A4B 翡翠色轨，杜绝白字配亮绿的对比度回归缺陷。",
        en: "Automatically splits Dark #00DC82 and Light #007A4B emerald tracks to prevent unreadable white-on-green states.",
      },
      meta: "WCAG 2.1 AA/AAA",
      icon: <ShieldCheck size={16} />,
    },
  ];

  const visibleModules =
    filter === "all" ? modules : modules.filter((item) => item.category === filter);

  const rampVars = [
    "--nux-green-50",
    "--nux-green-100",
    "--nux-green-200",
    "--nux-green-300",
    "--nux-green-400",
    "--nux-green-500",
    "--nux-green-600",
    "--nux-green-700",
    "--nux-green-800",
    "--nux-green-950",
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Sticky Hairline Bar */}
      <header
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="border-b"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <VervePrismMark className="h-7 w-7" />
            <span className="truncate text-sm font-bold tracking-tight">VerveKit Cloud</span>
            <NuxtBadge tone="emerald" variant="subtle">
              v4.2
            </NuxtBadge>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{
                backgroundColor: "var(--nux-bg-subtle)",
                borderColor: "var(--nux-border)",
                color: "var(--nux-ink-muted)",
                borderRadius: "var(--nux-radius-sm)",
              }}
              className="inline-flex items-center gap-2 border px-2.5 py-1 text-xs"
            >
              <span>{isZh ? "快速检索" : "Quick Search"}</span>
              <NuxtKbd>⌘K</NuxtKbd>
            </span>
            <NuxtButton variant="solid" size="xs">
              {isZh ? "开始部署" : "Deploy Now"}
              <ArrowUpRight size={13} />
            </NuxtButton>
          </div>
        </div>
      </header>

      {/* Luminous Radial Top-Glow Hero */}
      <section
        style={{ borderColor: "var(--nux-border)" }}
        className="nux-aurora-hero border-b px-4 py-8 sm:px-6 sm:py-10"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="grid items-center gap-6 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <NuxtBadge tone="emerald" variant="subtle">
                  <Sparkles size={11} />
                  {isZh ? "暗夜优先 · Vue & Tailwind v4" : "Dark-First · Vue & Tailwind v4"}
                </NuxtBadge>
                <NuxtBadge tone="neutral" variant="subtle">
                  vervekit.example
                </NuxtBadge>
              </div>

              <h1 className="text-2xl leading-[1.18] font-bold tracking-[-0.03em] sm:text-4xl">
                {isZh
                  ? "以午夜板岩与电光翡翠，构建刀锋级 Vue SaaS 与开发者文档"
                  : "Build razor-crisp Vue SaaS & docs with Midnight Slate and Electric Emerald."}
              </h1>

              <p
                style={{ color: "var(--nux-ink-secondary)" }}
                className="max-w-2xl text-sm leading-relaxed sm:text-[15px]"
              >
                {isZh
                  ? "VerveKit 将 Reka UI 无障碍状态机与 Tailwind CSS v4 语义变量融为一体：#020420 深邃画布、#0F172A 卡片发丝线、克制顶部翡翠径向极光与 11.11:1 AAA 对比度实心按钮。"
                  : "VerveKit pairs Reka UI accessible state machines with Tailwind CSS v4 semantic tokens: #020420 midnight canvas, #0F172A hairline cards, restrained emerald top-glow, and 11.11:1 AAA contrast actions."}
              </p>

              {/* Interactive CLI Install Switcher */}
              <div
                style={{
                  backgroundColor: "var(--nux-bg-code)",
                  borderColor: "var(--nux-border-strong)",
                  borderRadius: "var(--nux-radius-md)",
                }}
                className="space-y-2.5 border p-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <NuxtTabs
                    ariaLabel={isZh ? "包管理器" : "Package manager"}
                    value={cliTool}
                    onChange={setCliTool}
                    options={[
                      { value: "pnpm", label: "pnpm" },
                      { value: "nuxi", label: "nuxi" },
                      { value: "bun", label: "bun" },
                    ]}
                  />
                  <NuxtButton variant="ghost" size="xs" onClick={handleCopy}>
                    {copied ? <Check size={13} /> : <Copy size={13} />}
                    <span>
                      {copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制命令" : "Copy"}
                    </span>
                  </NuxtButton>
                </div>
                <div className="flex items-center gap-2 overflow-x-auto pb-0.5">
                  <Terminal
                    size={14}
                    style={{ color: "var(--nux-primary-ink)" }}
                    className="shrink-0"
                  />
                  <code
                    style={{
                      color: "var(--nux-ink)",
                      fontFamily: "var(--nux-font-mono)",
                    }}
                    className="text-xs whitespace-nowrap sm:text-[13px]"
                  >
                    {installSnippets[cliTool]}
                  </code>
                </div>
              </div>
            </div>

            {/* Right Interactive Variant Preview Card */}
            <NuxtCard variant="spotlight" className="space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Cpu size={15} style={{ color: "var(--nux-primary-ink)" }} />
                  <span className="text-sm font-bold">
                    {isZh ? "实时语义变体演练" : "Live Semantic Variant Preview"}
                  </span>
                </div>
                <NuxtBadge tone="emerald" variant="subtle">
                  {heroVariant}
                </NuxtBadge>
              </div>

              <div className="flex flex-wrap gap-1.5">
                {(["solid", "soft", "subtle", "outline"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setHeroVariant(v)}
                    style={{
                      backgroundColor:
                        heroVariant === v ? "var(--nux-primary-soft)" : "var(--nux-bg-subtle)",
                      color:
                        heroVariant === v ? "var(--nux-primary-ink-soft)" : "var(--nux-ink-muted)",
                      borderColor:
                        heroVariant === v ? "var(--nux-primary-border)" : "var(--nux-border)",
                      borderRadius: "var(--nux-radius-sm)",
                    }}
                    className="nux-ctrl nux-focus cursor-pointer border px-2.5 py-1 text-xs font-semibold capitalize"
                  >
                    {v}
                  </button>
                ))}
              </div>

              <div
                style={{
                  backgroundColor: "var(--nux-bg-subtle)",
                  borderColor: "var(--nux-border)",
                  borderRadius: "var(--nux-radius-md)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 border p-4"
              >
                <NuxtButton variant={heroVariant as NuxtButtonVariant} size="md">
                  <Sparkles size={14} />
                  {isZh ? "发布至边缘节点" : "Ship to Edge"}
                </NuxtButton>
                <div className="min-w-0 text-right">
                  <div
                    style={{ color: "var(--nux-ink)", fontFamily: "var(--nux-font-mono)" }}
                    className="nux-tabular text-xs font-bold"
                  >
                    variant=&quot;{heroVariant}&quot;
                  </div>
                  <div style={{ color: "var(--nux-ink-muted)" }} className="text-[11px]">
                    {isZh ? "自动适配亮/暗对比度" : "Auto light/dark contrast"}
                  </div>
                </div>
              </div>

              {/* Emerald 50-950 Mini Swatch Strip */}
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--nux-ink-muted)" }}
                  className="flex items-center justify-between text-[11px] font-semibold"
                >
                  <span>{isZh ? "Nuxt Emerald 50–950 色带" : "Nuxt Emerald 50-950 Scale"}</span>
                  <span style={{ fontFamily: "var(--nux-font-mono)" }}>#00DC82 / #007A4B</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {rampVars.map((token) => (
                    <span
                      key={token}
                      title={token}
                      style={{
                        backgroundColor: `var(${token})`,
                        borderRadius: "var(--nux-radius-xs)",
                      }}
                      className="h-3.5 w-full"
                    />
                  ))}
                </div>
              </div>
            </NuxtCard>
          </div>

          {/* KPI Strip */}
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {metrics.map((m) => (
              <NuxtCard key={m.label.en} variant="surface" className="space-y-1.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span style={{ color: "var(--nux-ink-muted)" }} className="text-xs font-medium">
                    {isZh ? m.label.zh : m.label.en}
                  </span>
                  <NuxtBadge tone={m.tone} variant="subtle">
                    {m.badge}
                  </NuxtBadge>
                </div>
                <div
                  style={{ fontFamily: "var(--nux-font-mono)" }}
                  className="nux-tabular text-xl font-bold"
                >
                  {m.value}
                </div>
              </NuxtCard>
            ))}
          </div>
        </div>
      </section>

      {/* Hairline Module Grid */}
      <main className="mx-auto max-w-6xl space-y-5 px-4 py-7 sm:px-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold tracking-tight">
              {isZh ? "核心生态模块" : "Core Ecosystem Modules"}
            </h2>
            <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs sm:text-sm">
              {isZh
                ? "按职责筛选发丝线卡片，所有组件原生支持亮暗双极与 390px 窄屏。"
                : "Filter hairline feature cards with native dual polarity and 390px safety."}
            </p>
          </div>
          <NuxtTabs
            ariaLabel={isZh ? "模块分类筛选" : "Filter modules"}
            value={filter}
            onChange={setFilter}
            options={[
              { value: "all", label: isZh ? "全部 (4)" : "All (4)" },
              { value: "ui", label: isZh ? "交互原语" : "Primitives" },
              { value: "theme", label: isZh ? "主题引擎" : "Theming" },
              { value: "edge", label: isZh ? "边缘云" : "Edge" },
            ]}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visibleModules.map((mod) => (
            <NuxtCard key={mod.id} variant="surface" className="space-y-3 p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: "var(--nux-primary-soft)",
                      color: "var(--nux-primary-ink-soft)",
                      borderColor: "var(--nux-primary-border)",
                      borderRadius: "var(--nux-radius-sm)",
                    }}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border"
                  >
                    {mod.icon}
                  </span>
                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-bold">
                      {isZh ? mod.title.zh : mod.title.en}
                    </h3>
                    <div
                      style={{
                        color: "var(--nux-ink-muted)",
                        fontFamily: "var(--nux-font-mono)",
                      }}
                      className="truncate text-[11px]"
                    >
                      {mod.pkg}
                    </div>
                  </div>
                </div>
                <NuxtBadge tone={mod.tone} variant="subtle">
                  {mod.meta}
                </NuxtBadge>
              </div>
              <p
                style={{ color: "var(--nux-ink-secondary)" }}
                className="text-xs leading-relaxed sm:text-[13px]"
              >
                {isZh ? mod.desc.zh : mod.desc.en}
              </p>
            </NuxtCard>
          ))}
        </div>
      </main>
    </div>
  );
}
