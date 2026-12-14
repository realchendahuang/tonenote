import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import * as React from "react";
import { AiSdkDemos } from "@/components/site/ai-sdk-demos";
import { SiteCopyButton } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";
const SKILL_SCRIPT_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

type PromptPreset = "align" | "build" | "skill" | "critic" | "lite";
type InspectorInstallMode = "console" | "script";
type NativePlatform = "swiftui" | "compose" | "wxss";

const PROMPT_PRESETS: readonly PromptPreset[] = ["align", "build", "skill", "critic", "lite"];
const INSPECTOR_MODES: readonly InspectorInstallMode[] = ["console", "script"];

export function AiPage() {
  const { locale } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";

  const [promptPreset, setPromptPreset] = React.useState<PromptPreset>("align");
  const [inspectorMode, setInspectorMode] = React.useState<InspectorInstallMode>("console");
  const [nativePlatform, setNativePlatform] = React.useState<NativePlatform>("swiftui");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "给 AI 用 ｜ Tone UI" : "For AI — Tone UI";
  }, [isZh]);

  React.useEffect(() => {
    return () => {
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
    };
  }, []);

  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
  const startUrl = `${origin}/r/tone/start.md`;
  const liteUrl = `${origin}/r/tone/lite.md`;
  const alignGuideUrl = `${origin}/r/tone/guides/align.md`;
  const criticGuideUrl = `${origin}/r/tone/guides/critic.md`;
  const intentsUrl = `${origin}/r/tone/index/intents.md`;
  const coreTokensUrl = `${origin}/r/tone/tokens/core.md`;
  const recipesIndexUrl = `${origin}/r/tone/recipes/index.md`;
  const retrievalMapUrl = `${origin}/r/tone/retrieval-map.json`;
  const inspectorUrl = `${origin}/packs/tone/tone-inspector.js`;
  const toneCssUrl = `${origin}/packs/tone/tone.css`;
  const tailwindV4Url = `${origin}/packs/tone/tailwind-v4.css`;
  const skillUrl = `${origin}/packs/tone/SKILL.md`;
  const tokensUrl = `${origin}/packs/tone/tokens.css`;
  const designUrl = `${origin}/packs/tone/DESIGN.md`;
  const llmsUrl = `${origin}/r/tone/llms.txt`;
  const registryUrl = `${origin}/r/tone/registry.json`;
  const wellKnownUrl = `${origin}/.well-known/skills/index.json`;
  const auditRulesUrl = `${origin}/r/tone/audit-rules.json`;

  const promptTemplates: Record<PromptPreset, { label: string; text: string }> = {
    align: {
      label: isZh ? "对齐项目" : "Align",
      text: isZh
        ? [
            "请把当前项目全面对齐到 Tone UI（TN-BRAND-111），禁止只改首页或整包灌入上下文：",
            "",
            "1. 先读 L0 路由与对齐协议（禁止载入 170KB tokens.css 或 30KB 完整组件源码）",
            `   ${startUrl}`,
            `   ${alignGuideUrl}`,
            "",
            "2. 如果你有终端权限，自行安装 Tone Skill 并按脚手架闭环执行：",
            `   curl -fsSL ${origin}/skill/install.sh | sh`,
            `   ${SKILL_SCRIPT_PREFIX} scan src/ --write-plan`,
            `   ${SKILL_SCRIPT_PREFIX} fix src/ --write`,
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align --receipt`,
            "",
            "3. 无终端或逐批迁移时，按 4 阶段渐进推进（每轮 1–3 个文件，直至零未迁移文件）：",
            `   先引入 ${toneCssUrl} 并在根节点添加 .tone-app（Tailwind v4 可加 ${tailwindV4Url}）`,
            `   按需查意图路由 ${intentsUrl}，仅拉取紧凑 L2 API 卡 ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. 完成后核验明暗双模式（无终端时加载浏览器探针导出核查报告）：",
            `   ${inspectorUrl}`,
          ].join("\n")
        : [
            "Align this entire project to Tone UI (TN-BRAND-111) — never stop at the home page or dump full sources into context:",
            "",
            "1. Read the L0 router and alignment protocol (never load 170KB tokens.css or 30KB full component source)",
            `   ${startUrl}`,
            `   ${alignGuideUrl}`,
            "",
            "2. If you have terminal access, install and run the Tone Skill yourself:",
            `   curl -fsSL ${origin}/skill/install.sh | sh`,
            `   ${SKILL_SCRIPT_PREFIX} scan src/ --write-plan`,
            `   ${SKILL_SCRIPT_PREFIX} fix src/ --write`,
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align --receipt`,
            "",
            "3. Without a shell (or during scoped edits), follow the 4-phase progressive workflow (1–3 files per turn until zero remain):",
            `   Load ${toneCssUrl} and add .tone-app on the root container (Tailwind v4: ${tailwindV4Url})`,
            `   Look up slugs in ${intentsUrl} and pull only slim L2 API cards ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. Verify Light and Dark modes (inject the browser inspector when offline or without a shell):",
            `   ${inspectorUrl}`,
          ].join("\n"),
    },
    build: {
      label: isZh ? "新建界面" : "Build",
      text: isZh
        ? [
            "请按 Tone UI 渐进披露协议构建这个新界面，只按需拉取紧凑文档卡：",
            "",
            "1. 先读 L0 总入口与核心红线",
            `   ${startUrl}`,
            "",
            "2. 选定黄金页面配方与 15 个核心语义变量",
            `   ${recipesIndexUrl}`,
            `   ${coreTokensUrl}`,
            "",
            "3. 仅拉取本屏用到的组件 L2 API 卡（不加载完整源码）",
            `   ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. 完成后核验明暗双模式（有终端则自行跑 CLI 审计，否则加载浏览器探针）：",
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align`,
            `   ${inspectorUrl}`,
          ].join("\n")
        : [
            "Build this new interface with Tone UI progressive disclosure — pull only slim cards on demand:",
            "",
            "1. Read the L0 start router and design redlines",
            `   ${startUrl}`,
            "",
            "2. Pick a golden page recipe and the 15 core semantic tokens",
            `   ${recipesIndexUrl}`,
            `   ${coreTokensUrl}`,
            "",
            "3. Fetch only the L2 API cards needed for this screen (skip full component source)",
            `   ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. Verify Light and Dark modes (run the CLI audit yourself if you have a shell, or load the browser inspector):",
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align`,
            `   ${inspectorUrl}`,
          ].join("\n"),
    },
    skill: {
      label: isZh ? "装 Skill" : "Install Skill",
      text: isZh
        ? [
            "请在当前环境自行安装并同步 Tone UI Agent Skill：",
            "",
            "1. 安装 Skill 到本地并同步最新离线规范与审计脚手架",
            `   curl -fsSL ${origin}/skill/install.sh | sh && ${SKILL_SCRIPT_PREFIX} sync`,
            "",
            "2. 如果当前位于前端项目目录且需要持久化门禁，再执行：",
            `   ${SKILL_SCRIPT_PREFIX} init --gate`,
            "",
            "3. 完成后汇报已安装版本号与就绪状态，等待我的下一步界面任务。",
          ].join("\n")
        : [
            "Install and sync the Tone UI Agent Skill in this environment yourself:",
            "",
            "1. Install the Skill locally and sync the latest offline spec and audit CLI",
            `   curl -fsSL ${origin}/skill/install.sh | sh && ${SKILL_SCRIPT_PREFIX} sync`,
            "",
            "2. If we are inside a frontend project and want persistent compliance gates, also run:",
            `   ${SKILL_SCRIPT_PREFIX} init --gate`,
            "",
            "3. Report the installed version and confirm readiness for the next UI task.",
          ].join("\n"),
    },
    critic: {
      label: isZh ? "审查官" : "Critic",
      text: isZh
        ? [
            "你现在担任独立的 Tone UI 设计审查官（Generator != Critic）。默认假设当前代码或截图存在偷工减料，按协议逐条审查：",
            "",
            "1. 先读审查官协议与 8 项二元核查清单",
            `   ${criticGuideUrl}`,
            "",
            "2. 逐条输出 PASS / FAIL 并给出精确文件行号或截图证据：",
            "   - 语义变量、无衬线字体栈与明暗对比度是否达标",
            "   - 是否存在未迁移文件、手写原生控件或嵌套描边卡片",
            "   - 是否存在冗余副标题、小于 12px 字号或超出 400/500/600 字重",
            "",
            "3. 审查在线页面时加载浏览器探针导出 Markdown 报告",
            `   ${inspectorUrl}`,
          ].join("\n")
        : [
            "Act as an independent Tone UI design critic (Generator != Critic). Assume the implementation cut corners and audit the code and Light/Dark screenshots:",
            "",
            "1. Read the critic protocol and 8-item binary rubric",
            `   ${criticGuideUrl}`,
            "",
            "2. Score every item PASS / FAIL with exact file:line or screenshot evidence:",
            "   - Semantic tokens, sans font stack, and Light/Dark WCAG contrast",
            "   - Unmigrated UI files, raw hand-styled controls, or nested bordered cards",
            "   - Redundant filler subtitles, sub-12px copy, or weights outside 400/500/600",
            "",
            "3. For live pages, load the browser inspector and attach its Markdown report",
            `   ${inspectorUrl}`,
          ].join("\n"),
    },
    lite: {
      label: isZh ? "轻量保底" : "Lite",
      text: isZh
        ? [
            "请使用 Tone UI 轻量保底模式（Golden-15）完成界面，严格停留在窄菜单内：",
            "",
            "1. 只读这份紧凑保底菜单（15 个高频组件 + 10 个核心语义变量）",
            `   ${liteUrl}`,
            "",
            "2. 引入纯 CSS 重力底座并在根节点挂 .tone-app 自动兜底原生标签",
            `   ${toneCssUrl}`,
            "",
            "3. 直接套用黄金配方或输出 @tone-ui/json-render 约束 JSON，不自造色值与边框样式",
            `   ${recipesIndexUrl}`,
          ].join("\n")
        : [
            "Use Tone UI Lite (Golden-15 floor mode) and stay strictly inside the narrow menu:",
            "",
            "1. Read only this compact floor menu (15 high-frequency components + 10 core tokens)",
            `   ${liteUrl}`,
            "",
            "2. Load the pure-CSS gravity floor and add .tone-app on the root container",
            `   ${toneCssUrl}`,
            "",
            "3. Reuse a golden recipe or emit constrained @tone-ui/json-render JSON — never invent custom chrome",
            `   ${recipesIndexUrl}`,
          ].join("\n"),
    },
  };
  const activePrompt = promptTemplates[promptPreset];

  const progressiveLayers = [
    {
      key: "l0",
      level: "L0",
      title: isZh ? "入口路由" : "Start Router",
      pathLabel: "/r/tone/start.md",
      budget: "~1.5 KB",
      copyUrl: startUrl,
      openUrl: startUrl,
      secondaryLink: { label: "lite.md", url: liteUrl },
    },
    {
      key: "l1",
      level: "L1",
      title: isZh ? "意图与变量" : "Intents & Tokens",
      pathLabel: "/r/tone/index/intents.md",
      budget: "~1–3 KB",
      copyUrl: intentsUrl,
      openUrl: intentsUrl,
      secondaryLink: { label: "tokens/core.md", url: coreTokensUrl },
    },
    {
      key: "l2",
      level: "L2",
      title: isZh ? "组件卡与配方" : "API & Recipes",
      pathLabel: "/r/tone/api/<slug>.md",
      budget: "~1.5 KB",
      copyUrl: `${origin}/r/tone/api/button.md`,
      openUrl: `${origin}/r/tone/api/button.md`,
      secondaryLink: { label: "recipes/index.md", url: recipesIndexUrl },
    },
    {
      key: "l3",
      level: "L3",
      title: isZh ? "完整文档" : "Full Docs",
      pathLabel: "/r/tone/docs/<slug>.md",
      budget: isZh ? "按需加载" : "On demand",
      copyUrl: `${origin}/r/tone/docs/button.md`,
      openUrl: `${origin}/r/tone/docs/button.md`,
      secondaryLink: null,
    },
  ] as const;

  const inspectorSnippets: Record<
    InspectorInstallMode,
    { label: string; prefix: string | null; code: string }
  > = {
    console: {
      label: "DevTools Console",
      prefix: ">",
      code: `document.head.appendChild(Object.assign(document.createElement("script"),{src:"${inspectorUrl}"}))`,
    },
    script: {
      label: "HTML <script>",
      prefix: null,
      code: `<script src="${inspectorUrl}" defer></script>`,
    },
  };
  const activeInspector = inspectorSnippets[inspectorMode];

  const endpoints = [
    {
      key: "start",
      title: isZh ? "L0 总入口路由" : "L0 Start Router",
      path: "/r/tone/start.md",
      url: startUrl,
    },
    {
      key: "lite",
      title: isZh ? "轻量保底菜单" : "Lite Golden-15",
      path: "/r/tone/lite.md",
      url: liteUrl,
    },
    {
      key: "guide-align",
      title: isZh ? "对齐协议指南" : "Alignment Guide",
      path: "/r/tone/guides/align.md",
      url: alignGuideUrl,
    },
    {
      key: "guide-critic",
      title: isZh ? "独立审查提示" : "Critic Prompt",
      path: "/r/tone/guides/critic.md",
      url: criticGuideUrl,
    },
    {
      key: "intents",
      title: isZh ? "意图组件路由" : "Intent Router",
      path: "/r/tone/index/intents.md",
      url: intentsUrl,
    },
    {
      key: "core-tokens",
      title: isZh ? "核心 15 变量" : "Core 15 Tokens",
      path: "/r/tone/tokens/core.md",
      url: coreTokensUrl,
    },
    {
      key: "recipes-index",
      title: isZh ? "黄金页面配方" : "Recipes Index",
      path: "/r/tone/recipes/index.md",
      url: recipesIndexUrl,
    },
    {
      key: "browser-inspector",
      title: isZh ? "浏览器实时探针" : "Browser Inspector",
      path: "/packs/tone/tone-inspector.js",
      url: inspectorUrl,
    },
    {
      key: "retrieval-map",
      title: isZh ? "渐进检索索引" : "Retrieval Map",
      path: "/r/tone/retrieval-map.json",
      url: retrievalMapUrl,
    },
    {
      key: "skill",
      title: isZh ? "Skill 说明" : "Agent Skill",
      path: "/packs/tone/SKILL.md",
      url: skillUrl,
    },
    {
      key: "llms",
      title: isZh ? "组件索引" : "Component Index",
      path: "/r/tone/llms.txt",
      url: llmsUrl,
    },
    {
      key: "tokens",
      title: isZh ? "样式变量" : "CSS Tokens",
      path: "/packs/tone/tokens.css",
      url: tokensUrl,
    },
    {
      key: "tone-css",
      title: isZh ? "纯 CSS 配方" : "Pure CSS Core",
      path: "/packs/tone/tone.css",
      url: toneCssUrl,
    },
    {
      key: "vanilla-js",
      title: isZh ? "原生 JS 运行时" : "Vanilla JS Runtime",
      path: "/packs/tone/tone-vanilla.js",
      url: `${origin}/packs/tone/tone-vanilla.js`,
    },
    {
      key: "sdk-esm",
      title: isZh ? "无头 SDK (ESM)" : "Headless SDK (ESM)",
      path: "/packs/tone/tone-sdk.js",
      url: `${origin}/packs/tone/tone-sdk.js`,
    },
    {
      key: "sdk-registry",
      title: isZh ? "SDK 源码包" : "SDK Registry",
      path: "/r/tone/sdk.json",
      url: `${origin}/r/tone/sdk.json`,
    },
    {
      key: "json-render-registry",
      title: isZh ? "生成式渲染器" : "JSON Render Engine",
      path: "/r/tone/json-render.json",
      url: `${origin}/r/tone/json-render.json`,
    },
    {
      key: "catalog-json",
      title: isZh ? "生成式 UI 目录" : "Generative Catalog",
      path: "/r/tone/catalog.json",
      url: `${origin}/r/tone/catalog.json`,
    },
    {
      key: "a2ui-catalog",
      title: isZh ? "A2UI 1.0 目录" : "A2UI 1.0 Catalog",
      path: "/r/tone/a2ui-catalog.json",
      url: `${origin}/r/tone/a2ui-catalog.json`,
    },
    {
      key: "contracts",
      title: isZh ? "DOM 契约" : "DOM Contracts",
      path: "/r/tone/contracts.json",
      url: `${origin}/r/tone/contracts.json`,
    },
    {
      key: "design",
      title: isZh ? "设计规范" : "Design Guide",
      path: "/packs/tone/DESIGN.md",
      url: designUrl,
    },
    {
      key: "registry",
      title: isZh ? "React 组件清单" : "React Registry",
      path: "/r/tone/registry.json",
      url: registryUrl,
    },
    {
      key: "vue-registry",
      title: isZh ? "Vue 3 组件清单" : "Vue 3 Registry",
      path: "/r/tone-vue/registry.json",
      url: `${origin}/r/tone-vue/registry.json`,
    },
    {
      key: "well-known",
      title: isZh ? "Skill 列表" : "Skill Index",
      path: "/.well-known/skills/index.json",
      url: wellKnownUrl,
    },
    {
      key: "audit-rules",
      title: isZh ? "24 条合规规则" : "Audit Rules (24)",
      path: "/r/tone/audit-rules.json",
      url: auditRulesUrl,
    },
    {
      key: "github",
      title: isZh ? "GitHub 源码" : "GitHub",
      path: "realchendahuang/tonenote",
      url: GITHUB_SOURCE_URL,
    },
  ] as const;

  const nativeBridges: Record<
    NativePlatform,
    { label: string; meta: string; file: string; url: string }
  > = {
    swiftui: {
      label: "SwiftUI",
      meta: "iOS 26",
      file: "ToneTokens.swift",
      url: `${origin}/r/tone/native/ToneTokens.swift`,
    },
    compose: {
      label: "Jetpack Compose",
      meta: "Android",
      file: "ToneTheme.kt",
      url: `${origin}/r/tone/native/ToneTheme.kt`,
    },
    wxss: {
      label: isZh ? "微信小程序" : "Mini Program",
      meta: "WXSS",
      file: "tone.wxss",
      url: `${origin}/r/tone/native/tone.wxss`,
    },
  };
  const activeNative = nativeBridges[nativePlatform];

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      if (copyTimerRef.current !== null) window.clearTimeout(copyTimerRef.current);
      copyTimerRef.current = window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
        copyTimerRef.current = null;
      }, 1600);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  return (
    <main className="tone-vt-main">
      {/* ── Band 1: Centered Calm Title + Single-Focus Prompt Stage ── */}
      <section className="relative w-full">
        <div
          className={`${column} bg-[var(--tone-bg)] px-6 pt-14 pb-16 sm:px-10 sm:pt-18 sm:pb-20`}
        >
          <div className="mx-auto max-w-[780px] text-center">
            <h1 className="tone-display-heading text-[32px] text-[var(--tone-ink)] sm:text-[44px]">
              {isZh ? "给 AI 用" : "For AI"}
            </h1>
          </div>

          <div className="mx-auto mt-10 max-w-[780px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:mt-12 sm:p-6">
            <div className="flex flex-wrap items-center justify-between gap-2.5">
              <ToneSegmentedControl<PromptPreset>
                ariaLabel={isZh ? "提示词预设" : "Prompt presets"}
                size="sm"
                value={promptPreset}
                onChange={setPromptPreset}
                className="flex-wrap"
                options={PROMPT_PRESETS.map((preset) => ({
                  value: preset,
                  label: promptTemplates[preset].label,
                }))}
              />

              <ToneButton
                variant="primary"
                size="sm"
                className="min-w-[82px] shrink-0"
                onClick={() => void handleCopy(`prompt-${promptPreset}`, activePrompt.text)}
              >
                <span aria-hidden="true" className="icon-swap">
                  <Copy
                    className="size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={copiedKey !== `prompt-${promptPreset}`}
                  />
                  <Check
                    className="size-3.5"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                    data-shown={copiedKey === `prompt-${promptPreset}`}
                  />
                </span>
                <span>
                  {copiedKey === `prompt-${promptPreset}` ? copy.actions.copied : copy.actions.copy}
                </span>
              </ToneButton>
            </div>

            <pre
              id="ai-prompt-panel"
              className="tone-no-scrollbar mt-4 overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4 font-mono text-[13.5px] leading-[1.75] whitespace-pre-wrap text-[var(--tone-ink)] sm:p-5"
            >
              {activePrompt.text}
            </pre>
          </div>
        </div>
      </section>

      {/* ── Band 2: Progressive Retrieval, Browser Inspector, Runtime SDK, Endpoints & Native Tokens on the Same 780px Axis ── */}
      <FrameSection inner="px-6 py-14 sm:px-10 md:py-16">
        <div className="mx-auto max-w-[780px] space-y-14">
          {/* 4-Layer Progressive Retrieval Funnel */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "四层渐进检索" : "4-Layer Progressive Retrieval"}
              </h2>
              <a
                href={retrievalMapUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[13px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>retrieval-map.json</span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              </a>
            </div>

            <ul className="mt-4 divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {progressiveLayers.map((layer) => (
                <li
                  key={layer.key}
                  className="flex min-w-0 items-center justify-between gap-3 px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                    <div className="flex shrink-0 items-baseline gap-2.5 sm:w-44">
                      <span className="tone-tabular inline-flex min-w-[24px] font-mono text-[13px] font-semibold text-[var(--tone-ink)]">
                        {layer.level}
                      </span>
                      <span className="text-[14px] font-medium whitespace-nowrap text-[var(--tone-ink)]">
                        {layer.title}
                      </span>
                      <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)] sm:hidden">
                        {layer.budget}
                      </span>
                    </div>

                    <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                      <code className="min-w-0 truncate font-mono text-[13.5px] text-[var(--tone-ink-secondary)]">
                        {layer.pathLabel}
                      </code>
                      {layer.secondaryLink ? (
                        <a
                          href={layer.secondaryLink.url}
                          target="_blank"
                          rel="noreferrer"
                          className="tone-focus inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] font-mono text-[13px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                        >
                          <span>{layer.secondaryLink.label}</span>
                          <ArrowUpRight className="size-3" strokeWidth={1.5} absoluteStrokeWidth />
                        </a>
                      ) : null}
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2.5">
                    <span className="tone-tabular hidden shrink-0 font-mono text-[13px] text-[var(--tone-ink-muted)] sm:inline">
                      {layer.budget}
                    </span>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <SiteCopyButton text={layer.copyUrl} locale={locale} />
                      <a
                        href={layer.openUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={
                          isZh
                            ? `打开 ${layer.level} ${layer.title}`
                            : `Open ${layer.level} ${layer.title}`
                        }
                        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </a>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Browser Inspector */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "浏览器探针" : "Browser Inspector"}
              </h2>

              <ToneSegmentedControl<InspectorInstallMode>
                ariaLabel={isZh ? "探针加载方式" : "Inspector loader"}
                size="sm"
                value={inspectorMode}
                onChange={setInspectorMode}
                options={INSPECTOR_MODES.map((mode) => ({
                  value: mode,
                  label: <span className="font-mono">{inspectorSnippets[mode].label}</span>,
                }))}
              />
            </div>

            <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                <span className="min-w-0 truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  tone-inspector.js
                </span>
                <div className="flex shrink-0 items-center gap-0.5">
                  <SiteCopyButton text={activeInspector.code} locale={locale} />
                  <a
                    href={inspectorUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={isZh ? "查看 tone-inspector.js" : "Open tone-inspector.js"}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-baseline gap-3 px-4 py-3.5">
                {activeInspector.prefix ? (
                  <span
                    aria-hidden="true"
                    className="font-mono text-[13.5px] text-[var(--tone-ink-faint)] select-none"
                  >
                    {activeInspector.prefix}
                  </span>
                ) : null}
                <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                  {activeInspector.code}
                </code>
              </div>
            </div>
          </section>

          <AiSdkDemos locale={locale} origin={origin} />

          {/* Files & API — Quiet Editorial Directory */}
          <section className="min-w-0">
            <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
              {isZh ? "文件与接口" : "Files & API"}
            </h2>

            <ul className="mt-4 divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
              {endpoints.map((ep) => (
                <li
                  key={ep.key}
                  className="flex min-w-0 items-center justify-between gap-3 px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                    <span className="shrink-0 text-[14px] font-medium text-[var(--tone-ink)] sm:w-44">
                      {ep.title}
                    </span>
                    <code className="min-w-0 flex-1 truncate font-mono text-[13.5px] text-[var(--tone-ink-muted)]">
                      {ep.path}
                    </code>
                  </div>

                  <div className="flex shrink-0 items-center gap-0.5">
                    <SiteCopyButton text={ep.url} locale={locale} />
                    <a
                      href={ep.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={isZh ? `打开 ${ep.title}` : `Open ${ep.title}`}
                      className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </a>
                  </div>
                </li>
              ))}
            </ul>
          </section>

          {/* Native Tokens — Direct Static File URLs */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "原生端变量" : "Native Tokens"}
              </h2>

              <ToneSegmentedControl<NativePlatform>
                ariaLabel={isZh ? "原生平台" : "Native platform"}
                size="sm"
                value={nativePlatform}
                onChange={setNativePlatform}
                options={(["swiftui", "compose", "wxss"] as const).map((platform) => ({
                  value: platform,
                  label: nativeBridges[platform].label,
                }))}
              />
            </div>

            <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {activeNative.file} · {activeNative.meta}
                </span>
                <div className="flex items-center gap-0.5">
                  <SiteCopyButton text={activeNative.url} locale={locale} />
                  <a
                    href={activeNative.url}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={isZh ? `查看 ${activeNative.file}` : `Open ${activeNative.file}`}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-baseline px-4 py-3.5">
                <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                  {activeNative.url}
                </code>
              </div>
            </div>
          </section>
        </div>
      </FrameSection>
    </main>
  );
}
