import {
  BookOpen,
  Check,
  Code2,
  Copy,
  FileCode2,
  Layers,
  Palette,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  NuxtAlert,
  NuxtBadge,
  NuxtButton,
  type NuxtButtonVariant,
  NuxtCard,
  NuxtSwitch,
  NuxtTabs,
  VervePrismMark,
} from "../primitives";

type RadiusStep = "xs" | "sm" | "md" | "lg";
type CalloutTone = "emerald" | "info" | "warning";
type CodeFormat = "appConfig" | "cssTheme";
type DocSection = "getting-started" | "theming" | "icons" | "reka-ui" | "components";

export default function NuxtUiContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [docSection, setDocSection] = React.useState<DocSection>("theming");
  const [variant, setVariant] = React.useState<"solid" | "soft" | "subtle" | "outline">("solid");
  const [radiusStep, setRadiusStep] = React.useState<RadiusStep>("sm");
  const [calloutTone, setCalloutTone] = React.useState<CalloutTone>("emerald");
  const [spotlightOn, setSpotlightOn] = React.useState(true);
  const [codeTab, setCodeTab] = React.useState<CodeFormat>("appConfig");
  const [copied, setCopied] = React.useState(false);

  const radiusVarMap: Record<RadiusStep, string> = {
    xs: "var(--nux-radius-xs)",
    sm: "var(--nux-radius-sm)",
    md: "var(--nux-radius-md)",
    lg: "var(--nux-radius-lg)",
  };

  const radiusPxMap: Record<RadiusStep, string> = {
    xs: "4px",
    sm: "6px",
    md: "8px",
    lg: "12px",
  };

  const generatedSnippets: Record<CodeFormat, string> = {
    appConfig: `export default defineAppConfig({
  ui: {
    colors: {
      primary: "emerald",
      neutral: "slate"
    },
    button: {
      defaultVariants: {
        variant: "${variant}"
      }
    },
    card: {
      spotlight: ${spotlightOn}
    }
  }
})`,
    cssTheme: `@import "tailwindcss";
@import "@nuxt/ui";

@theme {
  --font-sans: "Public Sans", "Noto Sans SC", sans-serif;
  --radius-control: ${radiusPxMap[radiusStep]};
  --color-emerald-400: #00dc82;
  --color-emerald-700: #007a4b;
}`,
  };

  const handleCopyCode = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1200);
  };

  const navItems: Array<{ id: DocSection; zh: string; en: string; icon: React.ReactNode }> = [
    { id: "getting-started", zh: "安装与起步", en: "Installation", icon: <Sparkles size={13} /> },
    { id: "theming", zh: "语义主题配置", en: "Theming & @theme", icon: <Palette size={13} /> },
    { id: "icons", zh: "图标与按键提示", en: "Icons & Kbd", icon: <Layers size={13} /> },
    { id: "reka-ui", zh: "Reka UI 原语", en: "Reka UI Primitives", icon: <FileCode2 size={13} /> },
    { id: "components", zh: "组件插槽 API", en: "Component Slots", icon: <BookOpen size={13} /> },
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
      {/* Docs Top Bar */}
      <header
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="nux-aurora-hero border-b px-4 py-3.5 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <VervePrismMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold">
                  {isZh ? "VerveKit UI 文档中心" : "VerveKit UI Documentation"}
                </span>
                <NuxtBadge tone="emerald" variant="subtle">
                  v3 · Tailwind v4
                </NuxtBadge>
              </div>
              <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                {isZh
                  ? "调节主题变体与圆角，实时同步生成 app.config.ts 与 @theme 样式配置。"
                  : "Adjust variants and radii live to preview synced app.config.ts and @theme rules."}
              </p>
            </div>
          </div>

          <NuxtTabs
            ariaLabel={isZh ? "代码格式切换" : "Code format"}
            value={codeTab}
            onChange={setCodeTab}
            options={[
              { value: "appConfig", label: "app.config.ts" },
              { value: "cssTheme", label: "main.css (@theme)" },
            ]}
          />
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl gap-5 px-4 py-6 sm:px-6 lg:grid-cols-12">
        {/* Left Docs Navigation Sidebar */}
        <aside className="min-w-0 lg:col-span-3">
          <nav
            aria-label={isZh ? "文档目录" : "Documentation sections"}
            style={{
              backgroundColor: "var(--nux-bg-surface)",
              borderColor: "var(--nux-border)",
              borderRadius: "var(--nux-radius-lg)",
            }}
            className="space-y-1 border p-3"
          >
            <div
              style={{ color: "var(--nux-ink-muted)", fontFamily: "var(--nux-font-mono)" }}
              className="px-2.5 py-1.5 text-[10.5px] font-semibold uppercase"
            >
              {isZh ? "核心指南" : "Getting Started"}
            </div>
            {navItems.map((item) => {
              const active = docSection === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDocSection(item.id)}
                  style={{
                    backgroundColor: active ? "var(--nux-primary-soft)" : "transparent",
                    color: active ? "var(--nux-primary-ink-soft)" : "var(--nux-ink-secondary)",
                    borderColor: active ? "var(--nux-primary-border)" : "transparent",
                    borderRadius: "var(--nux-radius-sm)",
                  }}
                  className="nux-ctrl nux-focus flex w-full cursor-pointer items-center gap-2 border px-2.5 py-2 text-left text-xs font-semibold"
                >
                  {item.icon}
                  <span className="truncate">{isZh ? item.zh : item.en}</span>
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Center Documentation Prose + Live Component Preview + Code */}
        <div className="min-w-0 space-y-5 lg:col-span-6">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen size={15} style={{ color: "var(--nux-primary-ink)" }} />
              <span
                style={{ color: "var(--nux-primary-ink)", fontFamily: "var(--nux-font-mono)" }}
                className="text-xs font-semibold uppercase"
              >
                {isZh ? "指南 · 主题引擎" : "Guide · Theming"}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {isZh
                ? "使用 app.config 与 Tailwind v4 @theme 定制组件外观"
                : "Customize Components with app.config and Tailwind v4 @theme"}
            </h1>
            <p style={{ color: "var(--nux-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "每个组件都通过语义角色映射到颜色、边框与表面阶梯。在右侧调整按钮变体、圆角与提示框类型，即可立即预览最终渲染与对应配置。"
                : "Every component binds to semantic color, border, and surface tokens. Adjust the controls on the right to preview live buttons, callouts, and generated configuration."}
            </p>
          </div>

          {/* Live Component Preview Card */}
          <NuxtCard variant={spotlightOn ? "spotlight" : "surface"} className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold">
                {isZh ? "实时组件预览" : "Live Component Preview"}
              </span>
              <NuxtBadge tone="neutral" variant="subtle">
                radius: {radiusPxMap[radiusStep]} · {variant}
              </NuxtBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <NuxtButton
                variant={variant as NuxtButtonVariant}
                size="md"
                style={{ borderRadius: radiusVarMap[radiusStep] }}
              >
                <Sparkles size={14} />
                {isZh ? "部署边缘文档站" : "Deploy Docs Site"}
              </NuxtButton>
              <NuxtButton
                variant="outline"
                size="md"
                style={{ borderRadius: radiusVarMap[radiusStep] }}
              >
                {isZh ? "查看组件源码" : "View Source"}
              </NuxtButton>
              <NuxtButton
                variant="ghost"
                size="md"
                style={{ borderRadius: radiusVarMap[radiusStep] }}
              >
                {isZh ? "API 参考" : "API Reference"}
              </NuxtButton>
            </div>

            <NuxtAlert
              tone={calloutTone}
              title={
                calloutTone === "emerald"
                  ? isZh
                    ? "提示：通过 app.config.ts 一次修改全局按钮默认变体"
                    : "Tip: Set global button defaultVariants once inside app.config.ts"
                  : calloutTone === "info"
                    ? isZh
                      ? "说明：Public Sans 与 JetBrains Mono 自动接入 @theme 字体槽"
                      : "Note: Public Sans and JetBrains Mono bind cleanly into @theme font slots"
                    : isZh
                      ? "迁移提醒：Tailwind v4 请改用 @import 替代旧版 tailwind.config.js"
                      : "Migration: Tailwind v4 replaces tailwind.config.js with CSS @theme directives"
              }
              description={
                isZh
                  ? "ProseCallout 提示框自动跟随当前颜色模式，适合文档注意事项、升级变更说明与 CLI 提示。"
                  : "ProseCallout adapts automatically across light and dark modes for release notes, tips, and CLI advisories."
              }
            />
          </NuxtCard>

          {/* Generated Code Snippet */}
          <NuxtCard variant="surface" className="overflow-hidden">
            <div
              style={{
                backgroundColor: "var(--nux-bg-subtle)",
                borderColor: "var(--nux-border)",
              }}
              className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
            >
              <div className="flex items-center gap-2 text-xs font-semibold">
                <Code2 size={14} style={{ color: "var(--nux-primary-ink)" }} />
                <span style={{ fontFamily: "var(--nux-font-mono)" }}>
                  {codeTab === "appConfig" ? "app/app.config.ts" : "app/assets/css/main.css"}
                </span>
              </div>
              <NuxtButton variant="ghost" size="xs" onClick={handleCopyCode}>
                {copied ? <Check size={13} /> : <Copy size={13} />}
                <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
              </NuxtButton>
            </div>
            <pre
              style={{
                backgroundColor: "var(--nux-bg-code)",
                color: "var(--nux-ink)",
                fontFamily: "var(--nux-font-mono)",
              }}
              className="overflow-x-auto p-4 text-xs leading-relaxed"
            >
              <code>{generatedSnippets[codeTab]}</code>
            </pre>
          </NuxtCard>
        </div>

        {/* Right Theme Controls */}
        <aside className="min-w-0 space-y-4 lg:col-span-3">
          <NuxtCard variant="surface" className="space-y-5 p-4">
            <div className="flex items-center gap-2">
              <Sliders size={15} style={{ color: "var(--nux-primary-ink)" }} />
              <h2 className="text-sm font-bold">{isZh ? "实时主题编排" : "Theme Controls"}</h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold">{isZh ? "主按钮变体" : "Button Variant"}</div>
              <div className="grid grid-cols-2 gap-1.5">
                {(["solid", "soft", "subtle", "outline"] as const).map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    style={{
                      backgroundColor:
                        variant === v ? "var(--nux-primary-soft)" : "var(--nux-bg-subtle)",
                      color: variant === v ? "var(--nux-primary-ink-soft)" : "var(--nux-ink-muted)",
                      borderColor:
                        variant === v ? "var(--nux-primary-border)" : "var(--nux-border)",
                      borderRadius: "var(--nux-radius-sm)",
                    }}
                    className="nux-ctrl nux-focus cursor-pointer border px-2.5 py-1.5 text-xs font-semibold capitalize"
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold">{isZh ? "圆角尺寸" : "Control Radius"}</div>
              <NuxtTabs
                ariaLabel={isZh ? "圆角尺寸" : "Radius step"}
                value={radiusStep}
                onChange={setRadiusStep}
                options={[
                  { value: "xs", label: "4px" },
                  { value: "sm", label: "6px" },
                  { value: "md", label: "8px" },
                  { value: "lg", label: "12px" },
                ]}
              />
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold">{isZh ? "提示框语义" : "Callout Tone"}</div>
              <NuxtTabs
                ariaLabel={isZh ? "提示框语义" : "Callout tone"}
                value={calloutTone}
                onChange={setCalloutTone}
                options={[
                  { value: "emerald", label: isZh ? "提示" : "Tip" },
                  { value: "info", label: isZh ? "说明" : "Note" },
                  { value: "warning", label: isZh ? "提醒" : "Warn" },
                ]}
              />
            </div>

            <div style={{ borderColor: "var(--nux-border)" }} className="border-t pt-4">
              <NuxtSwitch
                checked={spotlightOn}
                onChange={setSpotlightOn}
                label={isZh ? "卡片极光顶光" : "Card Spotlight"}
                description={
                  isZh
                    ? "为重点演示卡片启用柔和顶部翡翠光晕。"
                    : "Adds a soft emerald radial highlight across feature cards."
                }
              />
            </div>
          </NuxtCard>
        </aside>
      </main>
    </div>
  );
}
