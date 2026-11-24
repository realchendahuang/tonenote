import {
  ArrowRight,
  Blocks,
  Calendar,
  Check,
  Code2,
  Command,
  Copy,
  CornerDownLeft,
  FormInput,
  LineChart,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Sliders,
  Sparkles,
  Terminal,
  X,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  MantineAlert,
  MantineBadge,
  MantineButton,
  MantineInput,
  MantineKbd,
  MantinePaper,
  type MantineRadius,
  MantineSegmented,
  MantineSwitch,
  OpenForgeMark,
} from "../primitives";

type PrimarySwatch = "blue" | "teal" | "cyan" | "grape" | "orange";
type StudioTab = "components" | "hooks" | "forms" | "spotlight";

const RADIUS_MAP: Record<MantineRadius, string> = {
  xs: "var(--mnt-radius-xs)",
  sm: "var(--mnt-radius-sm)",
  md: "var(--mnt-radius-md)",
  lg: "var(--mnt-radius-lg)",
};

const SWATCH_TOKENS: Record<
  PrimarySwatch,
  {
    label: string;
    fill: string;
    soft: string;
    ink: string;
    border: string;
    onFill: string;
  }
> = {
  blue: {
    label: "blue",
    fill: "var(--mnt-primary)",
    soft: "var(--mnt-primary-soft)",
    ink: "var(--mnt-primary-ink)",
    border: "var(--mnt-primary-border)",
    onFill: "var(--mnt-ink-on-primary)",
  },
  teal: {
    label: "teal",
    fill: "var(--mnt-success)",
    soft: "var(--mnt-success-soft)",
    ink: "var(--mnt-success-ink)",
    border: "var(--mnt-success-border)",
    onFill: "var(--mnt-ink-on-primary)",
  },
  cyan: {
    label: "cyan",
    fill: "var(--mnt-cyan)",
    soft: "var(--mnt-cyan-soft)",
    ink: "var(--mnt-cyan-ink)",
    border: "var(--mnt-cyan-border)",
    onFill: "var(--mnt-ink-on-primary)",
  },
  grape: {
    label: "grape",
    fill: "var(--mnt-grape)",
    soft: "var(--mnt-grape-soft)",
    ink: "var(--mnt-grape-ink)",
    border: "var(--mnt-grape-border)",
    onFill: "var(--mnt-ink-on-primary)",
  },
  orange: {
    label: "orange",
    fill: "var(--mnt-warning)",
    soft: "var(--mnt-warning-soft)",
    ink: "var(--mnt-warning-ink)",
    border: "var(--mnt-warning-border)",
    onFill: "var(--mnt-ink-on-primary)",
  },
};

export default function MantineLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeNav, setActiveNav] = React.useState<"core" | "hooks" | "forms" | "ui">("core");
  const [primarySwatch, setPrimarySwatch] = React.useState<PrimarySwatch>("blue");
  const [radius, setRadius] = React.useState<MantineRadius>("sm");
  const [studioTab, setStudioTab] = React.useState<StudioTab>("components");

  // Interactive Spotlight modal state
  const [spotlightOpen, setSpotlightOpen] = React.useState(false);
  const [spotlightQuery, setSpotlightQuery] = React.useState("");

  // Interactive Hooks Workbench state
  const [counter, setCounter] = React.useState(4);
  const [clipCopied, setClipCopied] = React.useState(false);
  const [disclosureOpen, setDisclosureOpen] = React.useState(true);
  const [searchInput, setSearchInput] = React.useState("useHotkeys");
  const [notifyOptIn, setNotifyOptIn] = React.useState(true);
  const [autoSave, setAutoSave] = React.useState(true);

  // Interactive Form demo state
  const [formEmail, setFormEmail] = React.useState("engineer@openforge.dev");
  const [formOrg, setFormOrg] = React.useState("OpenForge Labs");
  const [formError, setFormError] = React.useState<string | undefined>(undefined);
  const [formSuccess, setFormSuccess] = React.useState(false);

  const swatch = SWATCH_TOKENS[primarySwatch];
  const activeRadius = RADIUS_MAP[radius];

  const handleCopyHook = () => {
    setClipCopied(true);
    window.setTimeout(() => setClipCopied(false), 1400);
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formEmail.includes("@")) {
      setFormError(isZh ? "请输入有效的工作邮箱。" : "Please enter a valid email address.");
      setFormSuccess(false);
      return;
    }
    setFormError(undefined);
    setFormSuccess(true);
  };

  const spotlightActions = [
    {
      id: "sp-comp",
      label: isZh ? "浏览 Mantine 核心组件演示" : "Jump to Core Components Studio",
      hint: "@mantine/core · primaryColor & radius",
      onRun: () => setStudioTab("components"),
    },
    {
      id: "sp-hooks",
      label: isZh ? "打开 @mantine/hooks 实时实验室" : "Open @mantine/hooks Live Workbench",
      hint: "useCounter · useClipboard · useDisclosure",
      onRun: () => setStudioTab("hooks"),
    },
    {
      id: "sp-teal",
      label: isZh ? "切换主色为 Open Color Teal" : "Switch Primary Color to Teal",
      hint: "theme.primaryColor = 'teal'",
      onRun: () => setPrimarySwatch("teal"),
    },
    {
      id: "sp-blue",
      label: isZh ? "恢复默认 Open Color Blue" : "Reset Primary Color to Blue",
      hint: "theme.primaryColor = 'blue'",
      onRun: () => setPrimarySwatch("blue"),
    },
  ].filter(
    (a) =>
      !spotlightQuery.trim() ||
      a.label.toLowerCase().includes(spotlightQuery.toLowerCase()) ||
      a.hint.toLowerCase().includes(spotlightQuery.toLowerCase())
  );

  const packages = [
    {
      pkg: "@openforge/core",
      title: { zh: "100+ 核心组件", en: "100+ Core Components" },
      desc: {
        zh: "涵盖按钮、弹层、分段控制、导航与数据展示，全量基于原生 CSS 变量。",
        en: "Inputs, overlays, navigation, and layouts powered by native CSS custom properties.",
      },
      icon: <Blocks size={16} />,
      tag: "Core",
    },
    {
      pkg: "@openforge/hooks",
      title: { zh: "70+ React Hooks", en: "70+ React Hooks" },
      desc: {
        zh: "零外部依赖的常用交互钩子：热键、防抖、剪贴板、媒体查询与状态披露。",
        en: "Zero-dependency hooks for hotkeys, debounce, clipboard, media queries, and disclosures.",
      },
      icon: <Zap size={16} />,
      tag: "Hooks",
    },
    {
      pkg: "@openforge/form",
      title: { zh: "轻量表单引擎", en: "Type-Safe Form Engine" },
      desc: {
        zh: "支持非受控模式、嵌套数组字段、模式校验与自动滚动聚焦至首个错误项。",
        en: "Uncontrolled mode, nested list paths, schema resolvers, and focus-on-error.",
      },
      icon: <FormInput size={16} />,
      tag: "Forms",
    },
    {
      pkg: "@openforge/spotlight",
      title: { zh: "⌘K Spotlight 命令台", en: "Spotlight Command Center" },
      desc: {
        zh: "命令式 spotlight.open() 控制，开箱支持模糊搜索、快捷键与多组分类。",
        en: "Imperative spotlight.open() API with fuzzy filtering, grouped shortcuts, and hotkeys.",
      },
      icon: <Command size={16} />,
      tag: "⌘K",
    },
    {
      pkg: "@openforge/dates",
      title: { zh: "日期与范围选择器", en: "Dates & Calendars" },
      desc: {
        zh: "支持多语言日历、区间选择、时间输入与完整键盘日期步进导航。",
        en: "Localized calendars, range pickers, time inputs, and full keyboard navigation.",
      },
      icon: <Calendar size={16} />,
      tag: "Dates",
    },
    {
      pkg: "@openforge/charts",
      title: { zh: "Open Color 图表套件", en: "Open Color Charts" },
      desc: {
        zh: "无缝衔接十级亮度色板的面积图、柱状图与迷你趋势图，亮暗模式自动切换。",
        en: "Area, bar, and sparkline charts bound natively to Open Color scales in light and dark.",
      },
      icon: <LineChart size={16} />,
      tag: "Charts",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--mnt-bg-canvas)",
        color: "var(--mnt-ink)",
        fontFamily: "var(--mnt-font-sans)",
      }}
      className="flex min-h-full w-full flex-col overflow-x-hidden"
    >
      {/* Official mantine.dev Style Header with Real <nav> & Spotlight Trigger */}
      <header
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="sticky top-0 z-30 border-b"
      >
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <OpenForgeMark className="h-7 w-7" />
              <span className="text-sm font-extrabold tracking-tight">OpenForge</span>
              <MantineBadge tone="blue">v7.15</MantineBadge>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Main navigation"}
              className="hidden items-center gap-1 md:flex"
            >
              {(
                [
                  { id: "core", zh: "核心组件", en: "Components" },
                  { id: "hooks", zh: "Hooks 库", en: "Hooks" },
                  { id: "forms", zh: "表单系统", en: "Forms" },
                  { id: "ui", zh: "界面模板", en: "Templates" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveNav(item.id);
                    if (item.id === "hooks") setStudioTab("hooks");
                    if (item.id === "forms") setStudioTab("forms");
                    if (item.id === "core") setStudioTab("components");
                  }}
                  style={{
                    backgroundColor:
                      activeNav === item.id ? "var(--mnt-primary-soft)" : "transparent",
                    color:
                      activeNav === item.id
                        ? "var(--mnt-primary-ink-soft)"
                        : "var(--mnt-ink-secondary)",
                    borderRadius: activeRadius,
                  }}
                  className="mnt-ctrl mnt-focus cursor-pointer px-3 py-1.5 text-xs font-semibold"
                >
                  {isZh ? item.zh : item.en}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setSpotlightOpen(true)}
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderColor: "var(--mnt-border)",
                color: "var(--mnt-ink-muted)",
                borderRadius: activeRadius,
              }}
              className="mnt-ctrl mnt-focus inline-flex h-8 cursor-pointer items-center gap-3 border px-2.5 text-xs"
            >
              <span className="flex items-center gap-1.5">
                <Search size={13} />
                <span className="hidden sm:inline">
                  {isZh ? "搜索组件或 Hook..." : "Search..."}
                </span>
              </span>
              <MantineKbd>⌘ K</MantineKbd>
            </button>

            <MantineButton
              variant="filled"
              size="sm"
              radius={radius}
              style={{
                backgroundColor: swatch.fill,
                color: swatch.onFill,
                borderColor: swatch.fill,
              }}
              onClick={() => setStudioTab("hooks")}
            >
              <span>{isZh ? "开始使用" : "Get Started"}</span>
            </MantineButton>
          </div>
        </div>
      </header>

      {/* Bold Open-Canvas Mantine Hero (No White Box Wrapper!) */}
      <section
        style={{ borderColor: "var(--mnt-border)" }}
        className="border-b px-4 pt-12 pb-10 sm:px-6 sm:pt-16 sm:pb-12"
      >
        <div className="mx-auto max-w-6xl space-y-6">
          <div className="max-w-3xl space-y-4">
            <h1 className="text-3xl leading-[1.1] font-black tracking-[-0.035em] sm:text-5xl">
              {isZh ? (
                <>
                  面向现代工程的 <span style={{ color: swatch.ink }}>全功能 React</span> 组件与
                  Hooks 套件
                </>
              ) : (
                <>
                  A <span style={{ color: swatch.ink }}>fully featured</span> React components
                  library
                </>
              )}
            </h1>
            <p
              style={{ color: "var(--mnt-ink-secondary)" }}
              className="max-w-2xl text-sm leading-relaxed sm:text-base"
            >
              {isZh
                ? "内置 100+ 高度可定制组件与 70+ 零依赖 Hooks，依托 Open Color 十级亮度色板与 CSS 变量主题引擎，让你专注业务交付而非反复造轮子。"
                : "Build fully functional accessible web applications faster than ever—100+ customizable components and 70+ hooks built on Open Color 10-step scales and native CSS variables."}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <MantineButton
              variant="filled"
              size="lg"
              radius={radius}
              style={{
                backgroundColor: swatch.fill,
                color: swatch.onFill,
                borderColor: swatch.fill,
              }}
              onClick={() => setStudioTab("components")}
            >
              <span>{isZh ? "立即体验主题工作台" : "Get started"}</span>
              <ArrowRight size={15} />
            </MantineButton>
            <MantineButton
              variant="default"
              size="lg"
              radius={radius}
              onClick={() => setSpotlightOpen(true)}
            >
              <Command size={15} />
              <span>{isZh ? "打开 Spotlight (⌘K)" : "Try Spotlight (⌘K)"}</span>
            </MantineButton>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-xs font-semibold">
            {[
              isZh ? "TypeScript 原生严格类型" : "TypeScript based",
              isZh ? "MIT 开源免费商用" : "Free and open source",
              isZh ? "支持 Vite / Next.js / Remix" : "Works with Next.js, Vite & Remix",
            ].map((point) => (
              <span key={point} className="inline-flex items-center gap-1.5">
                <span
                  style={{
                    backgroundColor: swatch.soft,
                    color: swatch.ink,
                    borderRadius: "9999px",
                  }}
                  className="inline-flex h-4 w-4 items-center justify-center"
                >
                  <Check size={10} />
                </span>
                <span style={{ color: "var(--mnt-ink-secondary)" }}>{point}</span>
              </span>
            ))}
          </div>
        </div>
      </section>

      <main className="mx-auto w-full max-w-6xl flex-1 space-y-10 px-4 py-8 sm:px-6">
        {/* Signature Live Primary Color + Radius Configurator & Interactive Studio */}
        <section className="space-y-4">
          <MantinePaper radius={radius} className="overflow-hidden">
            {/* Interactive Theme Configurator Bar */}
            <div
              style={{
                backgroundColor: "var(--mnt-bg-subtle)",
                borderColor: "var(--mnt-border)",
              }}
              className="flex flex-wrap items-center justify-between gap-4 border-b px-4 py-3.5 sm:px-5"
            >
              <div className="flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <Sliders size={14} style={{ color: swatch.ink }} />
                  <span>{isZh ? "Open Color 主色：" : "Primary color:"}</span>
                </span>
                <div className="flex items-center gap-1.5">
                  {(["blue", "teal", "cyan", "grape", "orange"] as const).map((colorKey) => {
                    const item = SWATCH_TOKENS[colorKey];
                    const selected = primarySwatch === colorKey;
                    return (
                      <button
                        key={colorKey}
                        type="button"
                        aria-label={`Primary color ${colorKey}`}
                        onClick={() => setPrimarySwatch(colorKey)}
                        style={{
                          backgroundColor: item.fill,
                          color: item.onFill,
                          boxShadow: selected ? "var(--mnt-shadow-focus)" : "none",
                        }}
                        className="mnt-ctrl flex h-6 w-6 cursor-pointer items-center justify-center rounded-full"
                      >
                        {selected && <Check size={12} />}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <span className="text-xs font-semibold text-[var(--mnt-ink-muted)]">
                  {isZh ? "圆角：" : "Radius:"}
                </span>
                <MantineSegmented
                  ariaLabel="Theme radius"
                  value={radius}
                  onChange={setRadius}
                  radius={radius}
                  options={[
                    { value: "xs", label: "xs" },
                    { value: "sm", label: "sm" },
                    { value: "md", label: "md" },
                    { value: "lg", label: "lg" },
                  ]}
                />
              </div>
            </div>

            {/* Studio Category Switcher */}
            <div
              style={{ borderColor: "var(--mnt-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-5"
            >
              <MantineSegmented
                ariaLabel="Interactive showcase mode"
                value={studioTab}
                onChange={setStudioTab}
                radius={radius}
                options={[
                  { value: "components", label: isZh ? "核心组件" : "Components" },
                  { value: "hooks", label: isZh ? "Hooks 工作台" : "Mantine Hooks" },
                  { value: "forms", label: isZh ? "useForm 表单" : "Form Engine" },
                  { value: "spotlight", label: "Spotlight ⌘K" },
                ]}
              />
              <code
                style={{
                  backgroundColor: swatch.soft,
                  color: swatch.ink,
                  borderColor: swatch.border,
                  borderRadius: activeRadius,
                  fontFamily: "var(--mnt-font-mono)",
                }}
                className="border px-2.5 py-1 text-[11px] font-semibold"
              >
                {`createTheme({ primaryColor: "${primarySwatch}", defaultRadius: "${radius}" })`}
              </code>
            </div>

            {/* Live Studio Canvas */}
            <div className="p-5 sm:p-6">
              {studioTab === "components" && (
                <div className="grid gap-5 lg:grid-cols-12">
                  <div className="space-y-4 lg:col-span-7">
                    <div className="space-y-1">
                      <h2 className="text-base font-bold">
                        {isZh ? "四态按钮与语义交互表面" : "Four-Variant Action Grammar"}
                      </h2>
                      <p className="text-xs text-[var(--mnt-ink-muted)]">
                        {isZh
                          ? "切换上方 Open Color 主色与圆角，按钮、徽章与通知卡片即时响应。"
                          : "Buttons, badges, and alerts update immediately as you change primaryColor and defaultRadius above."}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        style={{
                          backgroundColor: swatch.fill,
                          color: swatch.onFill,
                          borderRadius: activeRadius,
                        }}
                        className="mnt-ctrl mnt-focus inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold"
                      >
                        <Sparkles size={14} />
                        <span>Filled</span>
                      </button>
                      <button
                        type="button"
                        style={{
                          backgroundColor: swatch.soft,
                          color: swatch.ink,
                          borderRadius: activeRadius,
                        }}
                        className="mnt-ctrl mnt-focus inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold"
                      >
                        <span>Light</span>
                      </button>
                      <button
                        type="button"
                        style={{
                          backgroundColor: "transparent",
                          color: swatch.ink,
                          borderColor: swatch.border,
                          borderRadius: activeRadius,
                        }}
                        className="mnt-ctrl mnt-focus inline-flex h-9 cursor-pointer items-center gap-1.5 border px-4 text-xs font-semibold"
                      >
                        <span>Outline</span>
                      </button>
                      <button
                        type="button"
                        style={{
                          backgroundColor: "transparent",
                          color: swatch.ink,
                          borderRadius: activeRadius,
                        }}
                        className="mnt-ctrl mnt-focus inline-flex h-9 cursor-pointer items-center gap-1.5 px-4 text-xs font-semibold hover:bg-[var(--mnt-bg-subtle)]"
                      >
                        <span>Subtle</span>
                      </button>
                    </div>

                    {/* Open Color 10-step blue ladder preview */}
                    <div
                      style={{
                        backgroundColor: "var(--mnt-bg-subtle)",
                        borderColor: "var(--mnt-border)",
                        borderRadius: activeRadius,
                      }}
                      className="space-y-2 border p-4"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold">Open Color · blue[0..9]</span>
                        <span
                          style={{ fontFamily: "var(--mnt-font-mono)" }}
                          className="text-[11px] text-[var(--mnt-ink-muted)]"
                        >
                          --mnt-blue-0 → --mnt-blue-9
                        </span>
                      </div>
                      <div className="grid grid-cols-10 gap-1.5">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => (
                          <div key={i} className="space-y-1 text-center">
                            <div
                              style={{
                                backgroundColor: `var(--mnt-blue-${i})`,
                                borderRadius: activeRadius,
                              }}
                              className="h-7 w-full"
                            />
                            <span
                              style={{ fontFamily: "var(--mnt-font-mono)" }}
                              className="text-[10px] text-[var(--mnt-ink-muted)]"
                            >
                              {i}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 lg:col-span-5">
                    <div
                      style={{
                        backgroundColor: "var(--mnt-bg-subtle)",
                        borderColor: "var(--mnt-border)",
                        borderRadius: activeRadius,
                      }}
                      className="space-y-3.5 border p-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">
                          {isZh ? "工作区偏好开关" : "Workspace Preferences"}
                        </span>
                        <span
                          style={{
                            backgroundColor: swatch.soft,
                            color: swatch.ink,
                            borderRadius: activeRadius,
                          }}
                          className="px-2 py-0.5 font-mono text-[10.5px] font-semibold"
                        >
                          {primarySwatch} · {radius}
                        </span>
                      </div>
                      <MantineSwitch
                        checked={notifyOptIn}
                        onChange={setNotifyOptIn}
                        label={isZh ? "构建完成后推送通知" : "Notify on build completion"}
                      />
                      <MantineSwitch
                        checked={autoSave}
                        onChange={setAutoSave}
                        label={isZh ? "自动持久化主题设置" : "Persist theme preferences"}
                      />
                    </div>

                    <div
                      style={{
                        backgroundColor: swatch.soft,
                        borderColor: swatch.border,
                        borderRadius: activeRadius,
                      }}
                      className="space-y-1 border p-3.5 text-xs"
                    >
                      <div style={{ color: swatch.ink }} className="font-bold">
                        {isZh ? "实时通知样式预览" : "Live Notification Preview"}
                      </div>
                      <p className="text-[var(--mnt-ink-secondary)]">
                        {isZh
                          ? `当前主题已绑定 ${primarySwatch} 主色与 ${radius} 圆角步进，明暗双模式自动切换。`
                          : `Active theme bound to primaryColor="${primarySwatch}" with defaultRadius="${radius}".`}
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {studioTab === "hooks" && (
                <div className="grid gap-4 md:grid-cols-2">
                  {/* Hook 1: useCounter */}
                  <div
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderColor: "var(--mnt-border)",
                      borderRadius: activeRadius,
                    }}
                    className="space-y-3 border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <code
                        style={{ fontFamily: "var(--mnt-font-mono)", color: swatch.ink }}
                        className="text-xs font-bold"
                      >
                        useCounter(4, {"{ min: 0, max: 10 }"})
                      </code>
                      <MantineBadge tone="blue">State</MantineBadge>
                    </div>
                    <div className="flex items-center justify-between gap-3">
                      <span
                        style={{ fontFamily: "var(--mnt-font-mono)" }}
                        className="mnt-tabular text-2xl font-bold"
                      >
                        {counter}
                      </span>
                      <div className="flex items-center gap-1.5">
                        <MantineButton
                          variant="default"
                          size="xs"
                          radius={radius}
                          onClick={() => setCounter((c) => Math.max(0, c - 1))}
                        >
                          <Minus size={12} />
                        </MantineButton>
                        <MantineButton
                          variant="default"
                          size="xs"
                          radius={radius}
                          onClick={() => setCounter((c) => Math.min(10, c + 1))}
                        >
                          <Plus size={12} />
                        </MantineButton>
                        <MantineButton
                          variant="subtle"
                          size="xs"
                          radius={radius}
                          onClick={() => setCounter(4)}
                        >
                          <RotateCcw size={12} />
                        </MantineButton>
                      </div>
                    </div>
                  </div>

                  {/* Hook 2: useClipboard */}
                  <div
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderColor: "var(--mnt-border)",
                      borderRadius: activeRadius,
                    }}
                    className="space-y-3 border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <code
                        style={{ fontFamily: "var(--mnt-font-mono)", color: swatch.ink }}
                        className="text-xs font-bold"
                      >
                        useClipboard({"{ timeout: 1400 }"})
                      </code>
                      <MantineBadge tone="success">DOM</MantineBadge>
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <code
                        style={{ fontFamily: "var(--mnt-font-mono)" }}
                        className="truncate text-xs text-[var(--mnt-ink-secondary)]"
                      >
                        pnpm add @mantine/core @mantine/hooks
                      </code>
                      <MantineButton
                        variant={clipCopied ? "light" : "filled"}
                        size="xs"
                        radius={radius}
                        onClick={handleCopyHook}
                      >
                        {clipCopied ? <Check size={12} /> : <Copy size={12} />}
                        <span>
                          {clipCopied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}
                        </span>
                      </MantineButton>
                    </div>
                  </div>

                  {/* Hook 3: useDisclosure */}
                  <div
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderColor: "var(--mnt-border)",
                      borderRadius: activeRadius,
                    }}
                    className="space-y-3 border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <code
                        style={{ fontFamily: "var(--mnt-font-mono)", color: swatch.ink }}
                        className="text-xs font-bold"
                      >
                        useDisclosure(true)
                      </code>
                      <MantineButton
                        variant="light"
                        size="xs"
                        radius={radius}
                        onClick={() => setDisclosureOpen((o) => !o)}
                      >
                        {disclosureOpen
                          ? isZh
                            ? "折叠内容"
                            : "Close"
                          : isZh
                            ? "展开内容"
                            : "Open"}
                      </MantineButton>
                    </div>
                    {disclosureOpen ? (
                      <p className="text-xs text-[var(--mnt-ink-secondary)]">
                        {isZh
                          ? "useDisclosure 统一管理 Modal、Drawer 与 Collapse 的开关回调，告别重复样板。"
                          : "Manages open, close, and toggle handlers cleanly for modals, drawers, and popovers."}
                      </p>
                    ) : (
                      <p className="text-xs text-[var(--mnt-ink-muted)]">
                        {isZh ? "当前处于收起状态 (opened: false)" : "Collapsed (opened: false)"}
                      </p>
                    )}
                  </div>

                  {/* Hook 4: useDebouncedValue */}
                  <div
                    style={{
                      backgroundColor: "var(--mnt-bg-subtle)",
                      borderColor: "var(--mnt-border)",
                      borderRadius: activeRadius,
                    }}
                    className="space-y-2.5 border p-4"
                  >
                    <div className="flex items-center justify-between">
                      <code
                        style={{ fontFamily: "var(--mnt-font-mono)", color: swatch.ink }}
                        className="text-xs font-bold"
                      >
                        useDebouncedValue(query, 200)
                      </code>
                      <MantineBadge tone="grape">200ms</MantineBadge>
                    </div>
                    <MantineInput
                      id="mnt-hook-debounce"
                      label={isZh ? "实时输入测试" : "Live Query"}
                      value={searchInput}
                      onChange={setSearchInput}
                    />
                  </div>
                </div>
              )}

              {studioTab === "forms" && (
                <form onSubmit={handleFormSubmit} className="grid gap-5 md:grid-cols-12">
                  <div className="space-y-3.5 md:col-span-7">
                    <MantineInput
                      id="mnt-land-org"
                      label={isZh ? "工作区名称" : "Workspace Name"}
                      value={formOrg}
                      onChange={setFormOrg}
                    />
                    <MantineInput
                      id="mnt-land-email"
                      label={isZh ? "团队管理员邮箱" : "Admin Email"}
                      value={formEmail}
                      onChange={setFormEmail}
                      error={formError}
                      description={
                        isZh
                          ? "移除 @ 符号后提交可测试行内校验。"
                          : "Remove @ and submit to test validation."
                      }
                    />
                    <div className="flex items-center gap-2 pt-1">
                      <MantineButton
                        type="submit"
                        variant="filled"
                        size="sm"
                        radius={radius}
                        style={{
                          backgroundColor: swatch.fill,
                          color: swatch.onFill,
                          borderColor: swatch.fill,
                        }}
                      >
                        <span>{isZh ? "校验并创建" : "Validate & Create"}</span>
                      </MantineButton>
                      <MantineButton
                        variant="subtle"
                        size="sm"
                        radius={radius}
                        onClick={() => {
                          setFormEmail("invalid-email");
                          setFormSuccess(false);
                        }}
                      >
                        {isZh ? "测试报错" : "Test Error"}
                      </MantineButton>
                    </div>
                  </div>
                  <div className="space-y-3 md:col-span-5">
                    {formSuccess ? (
                      <MantineAlert tone="success" title={isZh ? "表单校验通过" : "Form Validated"}>
                        {`${formOrg} · ${formEmail}`}
                      </MantineAlert>
                    ) : (
                      <div
                        style={{
                          backgroundColor: "var(--mnt-bg-subtle)",
                          borderColor: "var(--mnt-border)",
                          borderRadius: activeRadius,
                          fontFamily: "var(--mnt-font-mono)",
                        }}
                        className="space-y-1.5 border p-4 text-[11px] leading-relaxed"
                      >
                        <div className="flex items-center gap-1.5 text-[var(--mnt-ink-muted)]">
                          <Code2 size={13} />
                          <span>useForm state</span>
                        </div>
                        <pre className="overflow-x-auto text-[var(--mnt-ink)]">
                          {JSON.stringify({ workspace: formOrg, email: formEmail }, null, 2)}
                        </pre>
                      </div>
                    )}
                  </div>
                </form>
              )}

              {studioTab === "spotlight" && (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-bold">
                        {isZh ? "命令式 Spotlight ⌘K 搜索中心" : "Imperative Spotlight ⌘K Center"}
                      </h3>
                      <p className="text-xs text-[var(--mnt-ink-muted)]">
                        {isZh
                          ? "支持跨页跳转、快捷键绑定与自定义命令分组。"
                          : "Jump across docs, switch primary colors, and run workspace actions instantly."}
                      </p>
                    </div>
                    <MantineButton
                      variant="filled"
                      size="sm"
                      radius={radius}
                      style={{
                        backgroundColor: swatch.fill,
                        color: swatch.onFill,
                        borderColor: swatch.fill,
                      }}
                      onClick={() => setSpotlightOpen(true)}
                    >
                      <Command size={14} />
                      <span>{isZh ? "呼出 Spotlight 弹窗" : "Open Spotlight Modal"}</span>
                    </MantineButton>
                  </div>
                  <div className="grid gap-2 sm:grid-cols-2">
                    {spotlightActions.map((act) => (
                      <button
                        key={act.id}
                        type="button"
                        onClick={act.onRun}
                        style={{
                          backgroundColor: "var(--mnt-bg-subtle)",
                          borderColor: "var(--mnt-border)",
                          borderRadius: activeRadius,
                        }}
                        className="mnt-ctrl flex cursor-pointer items-center justify-between border px-3.5 py-2.5 text-left text-xs hover:border-[var(--mnt-primary-border)]"
                      >
                        <div>
                          <div className="font-semibold">{act.label}</div>
                          <div
                            style={{ fontFamily: "var(--mnt-font-mono)" }}
                            className="text-[10.5px] text-[var(--mnt-ink-muted)]"
                          >
                            {act.hint}
                          </div>
                        </div>
                        <CornerDownLeft size={13} style={{ color: swatch.ink }} />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </MantinePaper>
        </section>

        {/* Mantine 6-Package Ecosystem Grid */}
        <section className="space-y-4">
          <div>
            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              {isZh ? "模块化 React 工具生态" : "Everything You Need in One Ecosystem"}
            </h2>
            <p className="text-xs text-[var(--mnt-ink-muted)] sm:text-sm">
              {isZh
                ? "每个子包均可按需独立安装与 Tree-shake，保持应用体量轻巧。"
                : "Install only what you need—every package ships tree-shakable TypeScript definitions."}
            </p>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {packages.map((item) => (
              <MantinePaper
                key={item.pkg}
                radius={radius}
                className="flex flex-col justify-between gap-3 p-5"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{
                        backgroundColor: swatch.soft,
                        color: swatch.ink,
                        borderRadius: activeRadius,
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center"
                    >
                      {item.icon}
                    </span>
                    <MantineBadge tone="neutral">{item.tag}</MantineBadge>
                  </div>
                  <h3 className="text-sm font-bold">{isZh ? item.title.zh : item.title.en}</h3>
                  <p className="text-xs leading-relaxed text-[var(--mnt-ink-secondary)]">
                    {isZh ? item.desc.zh : item.desc.en}
                  </p>
                </div>
                <div
                  style={{ borderColor: "var(--mnt-border)", fontFamily: "var(--mnt-font-mono)" }}
                  className="flex items-center justify-between border-t pt-3 text-[11px] text-[var(--mnt-ink-muted)]"
                >
                  <span className="inline-flex items-center gap-1">
                    <Terminal size={11} />
                    {item.pkg}
                  </span>
                  <span style={{ color: swatch.ink }} className="font-semibold">
                    Docs →
                  </span>
                </div>
              </MantinePaper>
            ))}
          </div>
        </section>
      </main>

      {/* Clean Mantine Footer */}
      <footer
        style={{
          backgroundColor: "var(--mnt-bg-surface)",
          borderColor: "var(--mnt-border)",
        }}
        className="mt-8 border-t px-4 py-8 sm:px-6"
      >
        <div className="mx-auto grid max-w-6xl gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <OpenForgeMark className="h-6 w-6" />
              <span className="text-sm font-bold">OpenForge · Mantine</span>
            </div>
            <p className="text-xs leading-relaxed text-[var(--mnt-ink-muted)]">
              {isZh
                ? "基于 Open Color 十级色阶与原生 CSS 变量的开源 React 组件生态。"
                : "Build accessible React apps faster with Open Color scales and 70+ hooks."}
            </p>
          </div>
          {[
            {
              title: isZh ? "核心包" : "Packages",
              items: ["@mantine/core", "@mantine/hooks", "@mantine/form", "@mantine/spotlight"],
            },
            {
              title: isZh ? "指南" : "Guides",
              items: isZh
                ? ["Open Color 色板", "CSS 变量主题", "暗色模式切换", "无障碍实践"]
                : ["Open Color Palette", "CSS Variables", "Color Schemes", "Accessibility"],
            },
            {
              title: isZh ? "社区" : "Community",
              items: ["GitHub", "Discord", "Changelog", "MIT License"],
            },
          ].map((col) => (
            <div key={col.title} className="space-y-2">
              <div className="text-xs font-bold">{col.title}</div>
              <ul className="space-y-1.5 text-xs text-[var(--mnt-ink-muted)]">
                {col.items.map((link) => (
                  <li key={link}>{link}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </footer>

      {/* Live Spotlight Modal Overlay */}
      {spotlightOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Spotlight"
          onClick={() => setSpotlightOpen(false)}
          style={{ backgroundColor: "rgba(0, 0, 0, 0.52)" }}
          className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-20"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              backgroundColor: "var(--mnt-bg-spotlight)",
              borderColor: "var(--mnt-border-strong)",
              borderRadius: activeRadius,
              boxShadow: "var(--mnt-shadow-spotlight)",
            }}
            className="mnt-spotlight-in w-full max-w-lg overflow-hidden border"
          >
            <div
              style={{ borderColor: "var(--mnt-border)" }}
              className="flex items-center gap-2.5 border-b px-3.5 py-3"
            >
              <Search size={15} style={{ color: swatch.ink }} />
              <input
                type="text"
                value={spotlightQuery}
                onChange={(e) => setSpotlightQuery(e.target.value)}
                placeholder={
                  isZh
                    ? "搜索组件、Hooks 或切换主题色..."
                    : "Search components, hooks, or themes..."
                }
                style={{ color: "var(--mnt-ink)" }}
                className="min-w-0 flex-1 bg-transparent text-sm outline-none"
              />
              <button
                type="button"
                onClick={() => setSpotlightOpen(false)}
                aria-label="Close spotlight"
                className="cursor-pointer rounded p-1 text-[var(--mnt-ink-muted)]"
              >
                <X size={15} />
              </button>
            </div>
            <div className="space-y-1 p-2">
              {spotlightActions.map((act, idx) => (
                <button
                  key={act.id}
                  type="button"
                  onClick={() => {
                    act.onRun();
                    setSpotlightOpen(false);
                  }}
                  style={{
                    backgroundColor: idx === 0 ? swatch.soft : "transparent",
                    color: idx === 0 ? swatch.ink : "var(--mnt-ink)",
                    borderRadius: activeRadius,
                  }}
                  className="mnt-ctrl flex w-full cursor-pointer items-center justify-between px-3 py-2 text-left text-xs"
                >
                  <div>
                    <div className="font-semibold">{act.label}</div>
                    <div className="text-[10.5px] opacity-80">{act.hint}</div>
                  </div>
                  <CornerDownLeft size={12} />
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
