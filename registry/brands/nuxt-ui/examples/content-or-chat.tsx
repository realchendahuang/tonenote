import { BookOpen, Check, Code2, Copy, Sliders, Sparkles } from "lucide-react";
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

export default function NuxtUiContentExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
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
@import "@vervekit/ui";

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

  return (
    <div
      style={{
        backgroundColor: "var(--nux-bg-canvas)",
        color: "var(--nux-ink)",
        fontFamily: "var(--nux-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Docs Top Subheader */}
      <header
        style={{
          backgroundColor: "var(--nux-bg-surface)",
          borderColor: "var(--nux-border)",
        }}
        className="nux-aurora-hero border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <VervePrismMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-sm font-bold">
                  {isZh ? "文档与 app.config 主题演练场" : "Docs & app.config Theme Studio"}
                </span>
                <NuxtBadge tone="emerald" variant="subtle">
                  Tailwind v4
                </NuxtBadge>
              </div>
              <p style={{ color: "var(--nux-ink-muted)" }} className="text-xs">
                {isZh
                  ? "参考 ui.nuxt.com 实时交互文档工艺，调节变体与圆角并同步生成配置代码。"
                  : "Live documentation studio tuning semantic variants, radii, and generated @theme snippets."}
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
        {/* Left: Documentation Prose + Live Interactive Preview */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <BookOpen size={15} style={{ color: "var(--nux-primary-ink)" }} />
              <span
                style={{ color: "var(--nux-primary-ink)", fontFamily: "var(--nux-font-mono)" }}
                className="text-xs font-semibold uppercase"
              >
                {isZh ? "主题指南 · 语义层" : "Theming Guide · Semantic Layer"}
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-tight sm:text-2xl">
              {isZh
                ? "用 CSS 语义变量统一亮暗两极与组件变体"
                : "Unify Light/Dark Polarity & Component Variants via Semantic Tokens"}
            </h1>
            <p style={{ color: "var(--nux-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh
                ? "在 Nuxt UI 架构中，组件不直接消费固定色阶，而是绑定语义背景、边框与前景色。切换右侧滑块即可实时检验按钮、卡片与文档提示框的视觉平衡。"
                : "Components bind to semantic backgrounds, borders, and inks rather than fixed palette shades. Adjust controls on the right to preview live cards, buttons, and docs callouts."}
            </p>
          </div>

          {/* Live Component Preview Box */}
          <NuxtCard variant={spotlightOn ? "spotlight" : "surface"} className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-bold">
                {isZh ? "实时组件预览画布" : "Live Component Preview"}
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
                {isZh ? "查看源码" : "Inspect Source"}
              </NuxtButton>
              <NuxtButton
                variant="ghost"
                size="md"
                style={{ borderRadius: radiusVarMap[radiusStep] }}
              >
                {isZh ? "文档索引" : "API Index"}
              </NuxtButton>
            </div>

            <NuxtAlert
              tone={calloutTone}
              title={
                calloutTone === "emerald"
                  ? isZh
                    ? "提示：暗色实心按钮默认自动切换为 #020420 深墨字色"
                    : "Tip: Dark solid buttons automatically pair with #020420 midnight ink"
                  : calloutTone === "info"
                    ? isZh
                      ? "说明：Public Sans 与 Noto Sans SC 共享清爽无衬线基线"
                      : "Note: Public Sans pairs cleanly with Noto Sans SC sans-serif fallbacks"
                    : isZh
                      ? "注意：禁止在浅色模式下将白字叠加至原始 #00DC82 绿底"
                      : "Warning: Never place white text onto raw #00DC82 in Light mode"
              }
              description={
                isZh
                  ? "所有语义提示框均采用低噪柔和底色与 1px 语义发丝边框，在 390px 窄屏与暗夜模式下均保持 5.5:1 以上对比度。"
                  : "Every callout combines a calm tinted backdrop with a 1px semantic hairline, preserving >= 5.5:1 contrast at 390px and in Dark mode."
              }
            />
          </NuxtCard>

          {/* Generated Code Snippet Block */}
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

        {/* Right: Interactive Theme Controls */}
        <aside className="min-w-0 space-y-4 lg:col-span-5">
          <NuxtCard variant="surface" className="space-y-5 p-5">
            <div className="flex items-center gap-2">
              <Sliders size={16} style={{ color: "var(--nux-primary-ink)" }} />
              <h2 className="text-base font-bold">
                {isZh ? "实时主题编排器" : "Live Theme Configurator"}
              </h2>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold">
                {isZh ? "默认主按钮变体" : "Default Button Variant"}
              </div>
              <div className="grid grid-cols-2 gap-2">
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
                    className="nux-ctrl nux-focus cursor-pointer border px-3 py-1.5 text-xs font-semibold capitalize"
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <div className="text-xs font-semibold">
                {isZh ? "控件圆角步进" : "Control Radius Step"}
              </div>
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
              <div className="text-xs font-semibold">
                {isZh ? "文档提示框语义" : "Prose Callout Tone"}
              </div>
              <NuxtTabs
                ariaLabel={isZh ? "提示框语义" : "Callout tone"}
                value={calloutTone}
                onChange={setCalloutTone}
                options={[
                  { value: "emerald", label: isZh ? "极光提示" : "Emerald" },
                  { value: "info", label: isZh ? "文档说明" : "Info" },
                  { value: "warning", label: isZh ? "对比告警" : "Warning" },
                ]}
              />
            </div>

            <div style={{ borderColor: "var(--nux-border)" }} className="border-t pt-4">
              <NuxtSwitch
                checked={spotlightOn}
                onChange={setSpotlightOn}
                label={isZh ? "启用卡片顶部径向极光" : "Enable Card Spotlight Glow"}
                description={
                  isZh
                    ? "开启后为重点文档卡注入 --nux-glow-card 柔和顶光与翡翠发丝边。"
                    : "Applies --nux-glow-card top illumination and emerald hairline border."
                }
              />
            </div>
          </NuxtCard>
        </aside>
      </main>
    </div>
  );
}
