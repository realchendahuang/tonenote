import {
  ArrowUpRight,
  Blocks,
  Check,
  Command,
  Copy,
  FormInput,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MantineBadge,
  MantineButton,
  MantineKbd,
  MantinePaper,
  type MantineRadius,
  MantineSegmented,
  OpenForgeMark,
} from "../primitives";

type PkgManager = "pnpm" | "npm" | "bun";
type ModuleCategory = "all" | "hooks" | "forms" | "spotlight";

export default function MantineLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [radius, setRadius] = React.useState<MantineRadius>("sm");
  const [pm, setPm] = React.useState<PkgManager>("pnpm");
  const [category, setCategory] = React.useState<ModuleCategory>("all");
  const [copied, setCopied] = React.useState(false);

  const installCmd: Record<PkgManager, string> = {
    pnpm: "pnpm add @openforge/core @openforge/hooks @openforge/spotlight",
    npm: "npm install @openforge/core @openforge/hooks @openforge/spotlight",
    bun: "bun add @openforge/core @openforge/hooks @openforge/spotlight",
  };

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const kpis = [
    {
      label: { zh: "强类型 React Hooks", en: "Typed React Hooks" },
      value: "74+",
      badge: { zh: "零额外依赖", en: "Zero-dep" },
      tone: "blue" as const,
    },
    {
      label: { zh: "Open Color 色阶令牌", en: "Open Color Tokens" },
      value: "140",
      badge: { zh: "10 级亮度", en: "10-step" },
      tone: "cyan" as const,
    },
    {
      label: { zh: "Core 压缩体量", en: "Core Gzipped" },
      value: "18.4 kB",
      badge: "Tree-shakable",
      tone: "success" as const,
    },
    {
      label: { zh: "Spotlight 检索耗时", en: "Spotlight P95" },
      value: "1.8 ms",
      badge: "⌘K Ready",
      tone: "grape" as const,
    },
  ];

  const modules = [
    {
      id: "mod-hooks",
      pkg: "@openforge/hooks",
      cat: "hooks" as const,
      tone: "grape" as const,
      title: { zh: "状态与视口 Hooks 集合", en: "State & Viewport Hooks" },
      desc: {
        zh: "内置 useHotkeys、useDebouncedValue、useDisclosure 与 useColorScheme，覆盖 90% 交互样板逻辑。",
        en: "Ships useHotkeys, useDebouncedValue, useDisclosure, and useColorScheme for zero-boilerplate React state.",
      },
      exports: "74 exports",
      icon: <Zap size={16} />,
    },
    {
      id: "mod-forms",
      pkg: "@openforge/form",
      cat: "forms" as const,
      tone: "cyan" as const,
      title: { zh: "模式校验表单引擎", en: "Schema Form Engine" },
      desc: {
        zh: "支持嵌套字段路径、异步字段防抖校验、实时错误聚焦与脏值追踪的轻量表单控制器。",
        en: "Nested field paths, debounced async validation, accessible focus-on-error, and dirty state tracking.",
      },
      exports: "useForm · 4.1 kB",
      icon: <FormInput size={16} />,
    },
    {
      id: "mod-spotlight",
      pkg: "@openforge/spotlight",
      cat: "spotlight" as const,
      tone: "blue" as const,
      title: { zh: "Spotlight ⌘K 全局命令台", en: "Spotlight ⌘K Palette" },
      desc: {
        zh: "毫秒级模糊检索、分组命令高亮与完整键盘上下导航，无缝衔接亮暗双极表面。",
        en: "Sub-2ms fuzzy command matching, grouped shortcuts, and full keyboard navigation across light and dark.",
      },
      exports: "2.9 kB gzip",
      icon: <Command size={16} />,
    },
    {
      id: "mod-core",
      pkg: "@openforge/core",
      cat: "hooks" as const,
      tone: "success" as const,
      title: { zh: "CSS 变量主题与四态原语", en: "CSS Variable Primitives" },
      desc: {
        zh: "原生 CSS 自定义属性驱动 filled / light / outline / subtle 四态变体与炭黑暗色阶梯。",
        en: "Native CSS variables powering filled, light, outline, and subtle variants over charcoal dark layers.",
      },
      exports: "110+ primitives",
      icon: <Blocks size={16} />,
    },
  ];

  const visibleModules = category === "all" ? modules : modules.filter((m) => m.cat === category);

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Developer Portal Bar */}
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <OpenForgeMark className="h-7 w-7" />
            <div>
              <div className="text-sm font-bold text-[var(--mnt-ink)]">
                {isZh ? "OpenForge 开源锻造台 · React SDK" : "OpenForge Studio · React SDK"}
              </div>
              <div className="text-[11px] text-[var(--mnt-ink-muted)]">
                {isZh
                  ? "Open Color 10 级色阶与全功能组件工程套件"
                  : "Open Color 10-step scale & keyboard-first React toolkit"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs text-[var(--mnt-ink-muted)]">
              {isZh ? "全局圆角：" : "Theme radius:"}
            </span>
            <MantineSegmented
              ariaLabel="Global portal radius"
              value={radius}
              onChange={setRadius}
              options={[
                { value: "xs", label: "xs" },
                { value: "sm", label: "sm" },
                { value: "md", label: "md" },
                { value: "lg", label: "lg" },
              ]}
            />
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6">
        {/* Hero Paper Container */}
        <MantinePaper radius={radius} className="space-y-5 p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <MantineBadge tone="blue">v7.15 · CSS Variables</MantineBadge>
                <MantineBadge tone="neutral">MIT Open Source</MantineBadge>
                <MantineKbd>⌘ K</MantineKbd>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.025em] text-[var(--mnt-ink)] sm:text-3xl">
                {isZh
                  ? "以 Open Color 十级色阶与四态按钮构建全功能 React 应用"
                  : "Build Accessible React Apps on Open Color 10-Step Scales"}
              </h1>
              <p className="max-w-2xl text-xs leading-relaxed text-[var(--mnt-ink-secondary)] sm:text-sm">
                {isZh
                  ? "原生内置 filled / light / outline / subtle 四态按钮、Spotlight ⌘K 全局命令面板、炭黑暗色表面与零运行时 CSS 变量主题系统，兼顾高密度后台与清爽表单体验。"
                  : "Ship faster with filled/light/outline/subtle actions, Spotlight ⌘K search, charcoal dark surfaces, and native CSS variable theming tuned for developer ergonomics."}
              </p>

              <div className="flex flex-wrap items-center gap-2 pt-1">
                <MantineButton variant="filled" size="md" radius={radius} onClick={handleCopy}>
                  <Sparkles size={15} />
                  <span>{isZh ? "立即接入套件" : "Get Started"}</span>
                </MantineButton>
                <MantineButton
                  variant="light"
                  size="md"
                  radius={radius}
                  onClick={() => setCategory("spotlight")}
                >
                  <Command size={15} />
                  <span>{isZh ? "浏览 Spotlight" : "Explore Spotlight"}</span>
                </MantineButton>
                <MantineButton
                  variant="outline"
                  size="md"
                  radius={radius}
                  onClick={() => setCategory("forms")}
                >
                  <span>{isZh ? "表单引擎" : "Form Engine"}</span>
                </MantineButton>
                <MantineButton
                  variant="subtle"
                  size="md"
                  radius={radius}
                  onClick={() => setCategory("all")}
                >
                  <span>{isZh ? "全部模块" : "All Packages"}</span>
                </MantineButton>
              </div>
            </div>

            {/* Interactive CLI Install Card */}
            <MantinePaper
              radius={radius}
              elevated
              className="w-full shrink-0 space-y-3 p-4 lg:w-[370px]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mnt-ink)]">
                  <Terminal size={14} style={{ color: "var(--mnt-primary-ink)" }} />
                  <span>{isZh ? "一键安装 CLI" : "Quick Install"}</span>
                </span>
                <MantineSegmented
                  ariaLabel="Package manager switcher"
                  value={pm}
                  onChange={setPm}
                  radius={radius}
                  options={[
                    { value: "pnpm", label: "pnpm" },
                    { value: "npm", label: "npm" },
                    { value: "bun", label: "bun" },
                  ]}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--mnt-bg-subtle)",
                  borderColor: "var(--mnt-border)",
                  borderRadius: "var(--mnt-radius-sm)",
                  fontFamily: "var(--mnt-font-mono)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-2.5 text-xs"
              >
                <code className="min-w-0 truncate text-[var(--mnt-ink)]">{installCmd[pm]}</code>
                <button
                  type="button"
                  onClick={handleCopy}
                  aria-label={isZh ? "复制命令" : "Copy install command"}
                  style={{ color: "var(--mnt-primary-ink)" }}
                  className="mnt-ctrl mnt-focus shrink-0 cursor-pointer rounded p-1 hover:bg-[var(--mnt-primary-soft)]"
                >
                  {copied ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>

              {/* Open Color 10-Step Blue Preview Strip */}
              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px] text-[var(--mnt-ink-muted)]">
                  <span>Open Color · blue[0..9]</span>
                  <span style={{ fontFamily: "var(--mnt-font-mono)" }}>#228BE6</span>
                </div>
                <div className="grid grid-cols-10 gap-1">
                  {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((step) => (
                    <span
                      key={step}
                      style={{
                        backgroundColor: `var(--mnt-blue-${step})`,
                        borderRadius: "var(--mnt-radius-xs)",
                      }}
                      className="h-3 w-full"
                    />
                  ))}
                </div>
              </div>
            </MantinePaper>
          </div>
        </MantinePaper>

        {/* KPI Metric Strip */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {kpis.map((item) => (
            <MantinePaper key={item.value} radius={radius} className="space-y-2 p-4">
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-xs text-[var(--mnt-ink-muted)]">
                  {isZh ? item.label.zh : item.label.en}
                </span>
                <MantineBadge tone={item.tone}>
                  {typeof item.badge === "string"
                    ? item.badge
                    : isZh
                      ? item.badge.zh
                      : item.badge.en}
                </MantineBadge>
              </div>
              <div
                style={{ fontFamily: "var(--mnt-font-mono)" }}
                className="mnt-tabular text-2xl font-bold tracking-[-0.02em] text-[var(--mnt-ink)]"
              >
                {item.value}
              </div>
            </MantinePaper>
          ))}
        </div>

        {/* Filterable Package Catalog */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-bold text-[var(--mnt-ink)] sm:text-base">
              {isZh ? "核心生态模块" : "Core Ecosystem Packages"}
            </h2>
            <MantineSegmented
              ariaLabel="Filter modules"
              value={category}
              onChange={setCategory}
              radius={radius}
              options={[
                { value: "all", label: isZh ? "全部 (4)" : "All (4)" },
                { value: "hooks", label: "Hooks & Core" },
                { value: "forms", label: "Forms" },
                { value: "spotlight", label: "Spotlight" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleModules.map((mod) => (
              <MantinePaper
                key={mod.id}
                radius={radius}
                className="mnt-panel-in flex flex-col justify-between gap-3 p-5"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ fontFamily: "var(--mnt-font-mono)" }}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--mnt-primary-ink)]"
                    >
                      {mod.icon}
                      <span>{mod.pkg}</span>
                    </span>
                    <MantineBadge tone={mod.tone}>{mod.exports}</MantineBadge>
                  </div>
                  <h3 className="text-sm font-bold text-[var(--mnt-ink)]">
                    {isZh ? mod.title.zh : mod.title.en}
                  </h3>
                  <p className="text-xs leading-relaxed text-[var(--mnt-ink-secondary)]">
                    {isZh ? mod.desc.zh : mod.desc.en}
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-[var(--mnt-border)] pt-3">
                  <span className="text-[11px] text-[var(--mnt-ink-muted)]">
                    {isZh ? "支持 TypeScript 5.8 严格推断" : "Strict TypeScript 5.8 definitions"}
                  </span>
                  <MantineButton variant="subtle" size="xs" radius={radius}>
                    <span>{isZh ? "查看 API" : "Inspect API"}</span>
                    <ArrowUpRight size={12} />
                  </MantineButton>
                </div>
              </MantinePaper>
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
