import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import {
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
} from "@tonenote/core";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { isChineseLocale } from "@/lib/i18n";
import { getLocalizedComparisonsRoute, getLocalizedSkillRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const CANONICAL_SITE_ORIGIN = "https://tonenote.chendahuang.com";
const LazyAiSdkDemos = React.lazy(() =>
  import("@/components/site/ai-sdk-demos").then((m) => ({ default: m.AiSdkDemos }))
);

function AiSdkDemosFallback({ isZh }: { isZh: boolean }) {
  return (
    <section
      id="sdk-runtime-section"
      aria-busy="true"
      aria-label={isZh ? "加载 SDK 与 GenUI 交互示例" : "Loading SDK and GenUI live demos"}
      className="min-w-0 space-y-4"
    >
      <div className="tone-skeleton h-7 w-64 rounded-[var(--tone-radius-md)]" />
      <div className="tone-skeleton h-64 w-full rounded-[var(--tone-radius-xl)]" />
    </section>
  );
}

const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";
const GITHUB_PACKAGES_URL = "https://github.com/realchendahuang/tonenote/tree/main/packages";
const SKILL_SCRIPT_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

type PromptPreset = "align" | "build" | "genui" | "skill" | "critic" | "lite";
type CliSnippetMode = "install" | "verify" | "compare" | "spring" | "update";
type InspectorInstallMode = "console" | "script";
type NativePlatform = "swiftui" | "compose" | "flutter" | "react-native" | "arkui" | "wxss";

const PROMPT_PRESETS: readonly PromptPreset[] = [
  "align",
  "build",
  "genui",
  "skill",
  "critic",
  "lite",
];
const CLI_SNIPPET_MODES: readonly CliSnippetMode[] = [
  "install",
  "verify",
  "compare",
  "spring",
  "update",
];
const INSPECTOR_MODES: readonly InspectorInstallMode[] = ["console", "script"];

export function AiPage() {
  const { locale } = useGallery();
  const isZh = isChineseLocale(locale);

  const [promptPreset, setPromptPreset] = React.useState<PromptPreset>("align");
  const [cliMode, setCliMode] = React.useState<CliSnippetMode>("install");
  const [inspectorMode, setInspectorMode] = React.useState<InspectorInstallMode>("console");
  const [nativePlatform, setNativePlatform] = React.useState<NativePlatform>("swiftui");
  const [origin, setOrigin] = React.useState(CANONICAL_SITE_ORIGIN);

  React.useEffect(() => {
    document.title = isZh ? "给 AI 用 ｜ Tone UI" : "For AI — Tone UI";
  }, [isZh]);

  React.useEffect(() => {
    const { hostname, protocol, origin: liveOrigin } = window.location;
    if (
      (protocol === "https:" || protocol === "http:") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      liveOrigin
    ) {
      setOrigin(liveOrigin);
    }
  }, []);
  const startUrl = `${origin}/r/tone/start.md`;
  const liteUrl = `${origin}/r/tone/lite.md`;
  const alignGuideUrl = `${origin}/r/tone/guides/align.md`;
  const reviewDispatchUrl = `${origin}/r/tone/guides/review-dispatch.md`;
  const criticGuideUrl = `${origin}/r/tone/guides/critic.md`;
  const uxWalkthroughUrl = `${origin}/r/tone/guides/ux-walkthrough.md`;
  const workdirGuideUrl = `${origin}/r/tone/guides/workdir.md`;
  const genuiGuideUrl = `${origin}/r/tone/guides/genui.md`;
  const comparisonsMdUrl = `${origin}/r/tone/comparisons.md`;
  const comparisonsGenuiUrl = `${origin}/r/tone/comparisons-genui.md`;
  const intentsUrl = `${origin}/r/tone/index/intents.md`;
  const coreTokensUrl = `${origin}/r/tone/tokens/core.md`;
  const recipesIndexUrl = `${origin}/r/tone/recipes/index.md`;
  const retrievalMapUrl = `${origin}/r/tone/retrieval-map.json`;
  const inspectorUrl = `${origin}/packs/tone/tone-inspector.js`;
  const toneCssUrl = `${origin}/packs/tone/tone.css`;
  const tailwindV4Url = `${origin}/packs/tone/tailwind-v4.css`;
  const skillUrl = `${origin}/packs/tone/SKILL.md`;
  const toneCliUrl = `${origin}/.well-known/skills/tone-ui/scripts/tone.mjs`;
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
            "1. 先读 L0 五路意图路由、对齐协议与 .tone/ 隔离规范（禁止载入 170KB tokens.css 或 L3 完整源码）",
            `   ${startUrl}`,
            `   ${alignGuideUrl}`,
            `   ${workdirGuideUrl}`,
            "",
            "2. 有终端权限时安装 Tone Skill 并按全量闭环执行（支持 macOS / Linux / Windows）：",
            "   npx skills add realchendahuang/tonenote",
            `   ${SKILL_SCRIPT_PREFIX} scan src/ --write-plan`,
            `   ${SKILL_SCRIPT_PREFIX} fix src/ --write`,
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align --receipt`,
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
            "",
            "3. 无终端或逐批迁移时按 4 阶段渐进推进（每轮 1–3 个文件，直至零未迁移文件）：",
            `   先引入 ${toneCssUrl} 并在根节点添加 .tone-app（Tailwind v4 可加 ${tailwindV4Url}）`,
            `   按需查意图路由 ${intentsUrl}，仅拉取紧凑 L2 API 卡 ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. 交付前按派发协议启动独立盲审（主代理仅读 review-dispatch，绝不预读 critic.md）：",
            `   ${reviewDispatchUrl}`,
          ].join("\n")
        : [
            "Align this entire project to Tone UI (TN-BRAND-111) — never stop at the home page or dump full sources into context:",
            "",
            "1. Read the L0 5-path router, alignment protocol, and .tone/ workspace guide (never load 170KB tokens.css or L3 source)",
            `   ${startUrl}`,
            `   ${alignGuideUrl}`,
            `   ${workdirGuideUrl}`,
            "",
            "2. With shell access, install the Tone Skill and run the full 52-rule three-layer gate (macOS / Linux / Windows):",
            "   npx skills add realchendahuang/tonenote",
            `   ${SKILL_SCRIPT_PREFIX} scan src/ --write-plan`,
            `   ${SKILL_SCRIPT_PREFIX} fix src/ --write`,
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align --receipt`,
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
            "",
            "3. Without a shell (or during scoped edits), follow the 4-phase workflow (1–3 files per turn until zero remain):",
            `   Load ${toneCssUrl} and add .tone-app on the root container (Tailwind v4: ${tailwindV4Url})`,
            `   Look up slugs in ${intentsUrl} and pull only slim L2 API cards ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. Dispatch isolated blind review before finishing (author reads review-dispatch only — never pre-read critic.md):",
            `   ${reviewDispatchUrl}`,
          ].join("\n"),
    },
    build: {
      label: isZh ? "新建界面" : "Build",
      text: isZh
        ? [
            "请按 Tone UI 渐进披露协议构建这个新界面，先写 5 行定锚，再按需拉取紧凑文档卡：",
            "",
            "1. 先读 L0 五路路由与核心红线",
            `   ${startUrl}`,
            "",
            "2. 选定 Alder Grid 黄金页面配方与 15 个核心语义变量",
            `   ${recipesIndexUrl}`,
            `   ${coreTokensUrl}`,
            "",
            "3. 仅拉取本屏用到的组件 L2 API 卡（不加载完整源码）",
            `   ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. 完成后执行 52 条三层门禁（静态 + 零 Playwright 原生 CDP 视觉/动效）并按派发指南盲审：",
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align`,
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
            `   ${reviewDispatchUrl}`,
          ].join("\n")
        : [
            "Build this new interface with Tone UI progressive disclosure — write a 5-line anchor first and pull only slim cards:",
            "",
            "1. Read the L0 5-path router and design redlines",
            `   ${startUrl}`,
            "",
            "2. Pick an Alder Grid golden page recipe and the 15 core semantic tokens",
            `   ${recipesIndexUrl}`,
            `   ${coreTokensUrl}`,
            "",
            "3. Fetch only the L2 API cards needed for this screen (skip full component source)",
            `   ${origin}/r/tone/api/<slug>.md`,
            "",
            "4. Finish with the 52-rule three-layer gate (static + zero-Playwright CDP visual/motion) and isolated review:",
            `   ${SKILL_SCRIPT_PREFIX} audit src/ --align`,
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
            `   ${reviewDispatchUrl}`,
          ].join("\n"),
    },
    genui: {
      label: isZh ? "生成式 UI" : "GenUI",
      text: isZh
        ? [
            "请按 Tone UI GenUI 2.0 规范接入受约束生成式界面（支持 OpenUI / AG-UI / A2UI / 8 渠道）：",
            "",
            "1. 先读紧凑 L2 GenUI 架构指南与 L0 总入口（严禁灌入整份完整 Schema）",
            `   ${genuiGuideUrl}`,
            `   ${startUrl}`,
            "",
            "2. 按需通过 shadcn CLI 安装对应模块化源码包（导入路径 @/lib/tone-json-render/*）：",
            `   npx shadcn@latest add ${origin}/r/tone/json-render-core.json`,
            `   # OpenUI / AG-UI 零 React 桥接按需追加：`,
            `   npx shadcn@latest add ${origin}/r/tone/json-render-openui.json`,
            "",
            "3. 使用紧凑 toneCatalog.prompt({ includeGroups }) 组装系统提示词，输出标准 Flat Element Map JSON / RFC 6902 JSONL，或对接 OpenUI（fromOpenUIParseResult）、AG-UI SSE、Google A2UI 1.0 与 8 大 IM/Email 渠道。",
            "",
            "4. 严格保留 dirtyPaths 用户输入防覆写、destructive 高危动作人工审批，以及零硬编码 #hex / 零 javascript: URL。",
          ].join("\n")
        : [
            "Wire constrained Generative UI with Tone UI GenUI 2.0 (OpenUI / AG-UI / A2UI / 8 Channels):",
            "",
            "1. Read the compact L2 GenUI guide and L0 router first (never dump full verbose JSON schemas)",
            `   ${genuiGuideUrl}`,
            `   ${startUrl}`,
            "",
            "2. Install only the modular registry slices you need (local imports from @/lib/tone-json-render/*):",
            `   npx shadcn@latest add ${origin}/r/tone/json-render-core.json`,
            `   # Optional zero-React OpenUI / AG-UI bridge:`,
            `   npx shadcn@latest add ${origin}/r/tone/json-render-openui.json`,
            "",
            "3. Build system prompts via compact toneCatalog.prompt({ includeGroups }) to emit standard Flat Element Map JSON / RFC 6902 JSONL, or bridge OpenUI (fromOpenUIParseResult), AG-UI SSE, Google A2UI 1.0, and 8 IM/Email channels.",
            "",
            "4. Preserve dirtyPaths user-input protection, fail-closed approval for destructive actions, and zero hardcoded #hex or javascript: URLs.",
          ].join("\n"),
    },
    skill: {
      label: isZh ? "装 Skill" : "Install Skill",
      text: isZh
        ? [
            "请在当前环境安装 Tone UI Agent Skill（跨平台 macOS / Linux / Windows）：",
            "",
            "1. 一键安装 Skill（GitHub 短名或官方域名二选一；POSIX 也可 curl install.sh）",
            "   npx skills add realchendahuang/tonenote",
            `   # 备选域名：npx skills add ${origin}`,
            `   # POSIX 备选：curl -fsSL ${origin}/skill/install.sh | sh`,
            "",
            "2. 验证本地安装并执行非阻塞只读版本检查（绝不静默改写本地脚本）",
            `   ${SKILL_SCRIPT_PREFIX} check-update`,
            `   ${SKILL_SCRIPT_PREFIX} status`,
            "",
            "3. 如当前位于前端业务仓且需要锁定持久化护栏与构建门禁，再执行：",
            `   ${SKILL_SCRIPT_PREFIX} init --target auto --gate`,
            "",
            "4. 完成后汇报已安装版本号与就绪状态，等待我的下一步界面任务。",
          ].join("\n")
        : [
            "Install the Tone UI Agent Skill in this environment (macOS / Linux / Windows):",
            "",
            "1. Install via skills CLI (GitHub shorthand or canonical origin; POSIX curl fallback also available)",
            "   npx skills add realchendahuang/tonenote",
            `   # Origin option: npx skills add ${origin}`,
            `   # POSIX fallback: curl -fsSL ${origin}/skill/install.sh | sh`,
            "",
            "2. Confirm local install and run the non-blocking read-only update check (never overwrites silently)",
            `   ${SKILL_SCRIPT_PREFIX} check-update`,
            `   ${SKILL_SCRIPT_PREFIX} status`,
            "",
            "3. If inside a frontend repo and wanting persistent guardrails + prebuild gates, also run:",
            `   ${SKILL_SCRIPT_PREFIX} init --target auto --gate`,
            "",
            "4. Report the installed version and confirm readiness for the next UI task.",
          ].join("\n"),
    },
    critic: {
      label: isZh ? "独立盲审" : "Blind Review",
      text: isZh
        ? [
            "请以三文件物理隔离协议执行只读评审（不要修改任何源码，Generator != Critic）：",
            "",
            "1. 主代理先读派发协议，准备明暗双模真机截图、52 条审计摘要与用户约束（禁止把源码或自辩交给评审者）",
            `   ${reviewDispatchUrl}`,
            "",
            "2. 派发独立视觉评审子代理独读 critic.md（先 4 项否决线与 3 秒/换皮测试，再 8 项清单，强制输出「重做」与「保留：」契约）",
            `   ${criticGuideUrl}`,
            "",
            "3. 涉及交互流程时并行派发黑盒 UX 子代理独读 ux-walkthrough.md（仅给运行中 URL，标记卡住/走错/犹豫，最多 3 条）",
            `   ${uxWalkthroughUrl}`,
            "",
            "4. 若当前宿主无法拉起隔离会话，诚实标注「未独立评审 / 静态 UX 走查」并附真实截图或探针报告：",
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
          ].join("\n")
        : [
            "Run a read-only three-file isolated review (leave source untouched; Generator != Critic):",
            "",
            "1. Orchestrator reads review-dispatch.md only and prepares Light/Dark screenshots, 52-rule audit summary & user constraints (never pass source or self-defense)",
            `   ${reviewDispatchUrl}`,
            "",
            "2. Dispatch an isolated visual critic reading critic.md alone (4 hard vetoes + 3s/skin-swap tests -> 8-item rubric -> mandatory Redo & Preserve contract)",
            `   ${criticGuideUrl}`,
            "",
            "3. For interactive flows, dispatch a black-box UX reviewer reading ux-walkthrough.md alone (live URL only; flag Blocked / Misled / Hesitated, max 3 items)",
            `   ${uxWalkthroughUrl}`,
            "",
            "4. If the host cannot spawn an isolated reviewer, honestly declare non-independent review and attach real evidence:",
            `   ${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 \\`,
            "     --review-pack --sheet --motion",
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
            "3. 直接套用 Alder Grid 黄金配方或输出 @tone-ui/json-render 约束 JSON，不自造色值与边框样式",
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
            "3. Reuse an Alder Grid golden recipe or emit constrained @tone-ui/json-render JSON — never invent custom chrome",
            `   ${recipesIndexUrl}`,
          ].join("\n"),
    },
  };
  const activePrompt = promptTemplates[promptPreset];

  const cliSnippets: Record<CliSnippetMode, { label: string; title: string; code: string }> = {
    install: {
      label: isZh ? "安装" : "Install",
      title: "npx skills add · macOS / Linux / Windows",
      code: "npx skills add realchendahuang/tonenote",
    },
    verify: {
      label: isZh ? "真机验收" : "Verify + Motion",
      title: isZh
        ? `零 Playwright 原生 CDP · ${TONE_VISUAL_AUDIT_RULES_CATALOG.length} 视觉 + ${TONE_MOTION_AUDIT_RULES_CATALOG.length} 动效`
        : `Zero-Playwright CDP · ${TONE_VISUAL_AUDIT_RULES_CATALOG.length} Visual + ${TONE_MOTION_AUDIT_RULES_CATALOG.length} Motion`,
      code: `${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion`,
    },
    compare: {
      label: isZh ? "离线对比" : "Compare",
      title: isZh
        ? "单文件 HTML 对比工作台（6 套 OKLCH / 明暗双模 / 迁移前后）"
        : "Single-file HTML comparator (6 OKLCH / Light-Dark / Before-After)",
      code: `${SKILL_SCRIPT_PREFIX} compare .tone/verify`,
    },
    spring: {
      label: isZh ? "弹簧换算" : "Spring Math",
      title: "CSS linear() · Motion · SwiftUI · Compose",
      code: `${SKILL_SCRIPT_PREFIX} spring snappy`,
    },
    update: {
      label: isZh ? "安全查更新" : "Check Update",
      title: isZh
        ? "2s 超时 · 仅提示不覆写 · --update 验 SHA-256"
        : "2s timeout · read-only notify · --update verifies SHA-256",
      code: `${SKILL_SCRIPT_PREFIX} check-update`,
    },
  };
  const activeCli = cliSnippets[cliMode];

  const progressiveLayers = [
    {
      key: "l0",
      level: "L0",
      title: isZh ? "五路入口路由" : "5-Path Router",
      pathLabel: "/r/tone/start.md",
      budget: "<= 2.5 KB",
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
      budget: "~1.8 KB",
      copyUrl: `${origin}/r/tone/api/button.md`,
      openUrl: `${origin}/r/tone/api/button.md`,
      secondaryLink: { label: "recipes/index.md", url: recipesIndexUrl },
    },
    {
      key: "l3",
      level: "L3",
      title: isZh ? "完整文档" : "Full Docs",
      pathLabel: "/r/tone/docs/<slug>.md",
      budget: isZh ? "仅 Path E" : "Path E only",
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
      key: "review-md",
      title: isZh ? "免装通用评审单文件" : "Standalone Review Skill",
      path: "/skill/review.md",
      url: `${origin}/skill/review.md`,
    },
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
      key: "guide-review-dispatch",
      title: isZh ? "盲审派发指南（主代理）" : "Review Dispatch (Author)",
      path: "/r/tone/guides/review-dispatch.md",
      url: reviewDispatchUrl,
    },
    {
      key: "guide-critic",
      title: isZh ? "视觉盲审细则（仅评审）" : "Critic Rubric (Reviewer Only)",
      path: "/r/tone/guides/critic.md",
      url: criticGuideUrl,
    },
    {
      key: "guide-ux-walkthrough",
      title: isZh ? "黑盒 UX 走查（仅评审）" : "UX Walkthrough (Reviewer Only)",
      path: "/r/tone/guides/ux-walkthrough.md",
      url: uxWalkthroughUrl,
    },
    {
      key: "guide-workdir",
      title: isZh ? ".tone/ 工作区隔离" : ".tone/ Workspace Guide",
      path: "/r/tone/guides/workdir.md",
      url: workdirGuideUrl,
    },
    {
      key: "guide-genui",
      title: isZh ? "GenUI 架构指南" : "GenUI Guide",
      path: "/r/tone/guides/genui.md",
      url: genuiGuideUrl,
    },
    {
      key: "tone-cli",
      title: isZh ? "离线 Skill CLI（单文件）" : "Offline Skill CLI (tone.mjs)",
      path: "/.well-known/skills/tone-ui/scripts/tone.mjs",
      url: toneCliUrl,
    },
    {
      key: "comparisons-md",
      title: isZh ? "设计系统 5 家横向对比" : "Design System 5-Way Comparison",
      path: "/r/tone/comparisons.md",
      url: comparisonsMdUrl,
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
      title: isZh ? "生成式渲染器（完整）" : "JSON Render (Full)",
      path: "/r/tone/json-render.json",
      url: `${origin}/r/tone/json-render.json`,
    },
    {
      key: "json-render-core",
      title: isZh ? "GenUI 核心运行时" : "GenUI Core",
      path: "/r/tone/json-render-core.json",
      url: `${origin}/r/tone/json-render-core.json`,
    },
    {
      key: "json-render-openui",
      title: isZh ? "OpenUI / AG-UI 桥接" : "OpenUI / AG-UI Bridge",
      path: "/r/tone/json-render-openui.json",
      url: `${origin}/r/tone/json-render-openui.json`,
    },
    {
      key: "json-render-protocols",
      title: isZh ? "A2UI / AG-UI 协议包" : "A2UI / AG-UI Protocols",
      path: "/r/tone/json-render-protocols.json",
      url: `${origin}/r/tone/json-render-protocols.json`,
    },
    {
      key: "json-render-channels",
      title: isZh ? "8 渠道 IM/邮件编译" : "8 IM/Email Channels",
      path: "/r/tone/json-render-channels.json",
      url: `${origin}/r/tone/json-render-channels.json`,
    },
    {
      key: "json-render-devtools",
      title: isZh ? "离线 GenUI DevTools" : "Offline GenUI DevTools",
      path: "/r/tone/json-render-devtools.json",
      url: `${origin}/r/tone/json-render-devtools.json`,
    },
    {
      key: "comparisons-genui",
      title: isZh ? "GenUI 5 家横向对比" : "GenUI 5-Way Comparison",
      path: "/r/tone/comparisons-genui.md",
      url: comparisonsGenuiUrl,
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
      key: "openui-library",
      title: isZh ? "OpenUI 组件清单" : "OpenUI Library",
      path: "/r/tone/openui-library.json",
      url: `${origin}/r/tone/openui-library.json`,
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
      title: isZh ? "Vue 3 / Nuxt 组件清单" : "Vue 3 / Nuxt Registry",
      path: "/r/tone-vue/registry.json",
      url: `${origin}/r/tone-vue/registry.json`,
    },
    {
      key: "next-og-image",
      title: isZh ? "Next.js Satori OG 模板" : "Next.js Satori OG Card",
      path: "/r/tone/og-image.json",
      url: `${origin}/r/tone/og-image.json`,
    },
    {
      key: "vue-og-image",
      title: isZh ? "Nuxt Takumi OG 模板" : "Nuxt Takumi OG Card",
      path: "/r/tone-vue/og-image.json",
      url: `${origin}/r/tone-vue/og-image.json`,
    },
    {
      key: "docs-bridges",
      title: isZh ? "文档站桥接 & SolidJS" : "Docs Bridges & SolidJS",
      path: "/r/tone/stacks/docs.md",
      url: `${origin}/r/tone/stacks/docs.md`,
    },
    {
      key: "well-known",
      title: isZh ? "Skill 列表（含 SHA-256）" : "Skill Index (with SHA-256)",
      path: "/.well-known/skills/index.json",
      url: wellKnownUrl,
    },
    {
      key: "audit-rules",
      title: isZh
        ? `${TONE_TOTAL_AUDIT_RULE_COUNT} 条三层规则（${TONE_AUDIT_RULES_CATALOG.length}+${TONE_VISUAL_AUDIT_RULES_CATALOG.length}+${TONE_MOTION_AUDIT_RULES_CATALOG.length}）`
        : `${TONE_TOTAL_AUDIT_RULE_COUNT}-Rule Catalog (${TONE_AUDIT_RULES_CATALOG.length}+${TONE_VISUAL_AUDIT_RULES_CATALOG.length}+${TONE_MOTION_AUDIT_RULES_CATALOG.length})`,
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
    {
      label: string;
      meta: string;
      file: string;
      url: string;
      pkgName: string;
      pkgSummary: string;
      pkgUrl: string;
    }
  > = {
    swiftui: {
      label: "SwiftUI",
      meta: "iOS 26",
      file: "ToneTokens.swift",
      url: `${origin}/r/tone/native/ToneTokens.swift`,
      pkgName: "packages/native-swift",
      pkgSummary: isZh ? "58 SwiftUI 原生 GenUI 组件包" : "58 SwiftUI Native GenUI Package",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-swift`,
    },
    compose: {
      label: "Compose",
      meta: "Android",
      file: "ToneTheme.kt",
      url: `${origin}/r/tone/native/ToneTheme.kt`,
      pkgName: "packages/native-kotlin",
      pkgSummary: isZh ? "58 Compose 原生 GenUI 组件包" : "58 Compose Native GenUI Package",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-kotlin`,
    },
    flutter: {
      label: "Flutter",
      meta: "Dart · M3",
      file: "ToneTokens.dart",
      url: `${origin}/r/tone/native/ToneTokens.dart`,
      pkgName: "packages/core/src/export-native/flutter.ts",
      pkgSummary: isZh
        ? "Material 3 ThemeData + ToneColorsExtension"
        : "Material 3 ThemeData + ToneColorsExtension",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/flutter.ts`,
    },
    "react-native": {
      label: "React Native",
      meta: "Expo / NativeWind",
      file: "ToneTokens.rn.ts",
      url: `${origin}/r/tone/native/ToneTokens.rn.ts`,
      pkgName: "packages/core/src/export-native/react-native.ts",
      pkgSummary: isZh
        ? "Expo / NativeWind 单源明暗色板与圆角阶梯"
        : "Expo / NativeWind Single-Source Palettes & Radii",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/react-native.ts`,
    },
    arkui: {
      label: isZh ? "鸿蒙 ArkUI" : "ArkUI",
      meta: "HarmonyOS · ArkTS",
      file: "ToneTokens.ets",
      url: `${origin}/r/tone/native/ToneTokens.ets`,
      pkgName: "packages/core/src/export-native/arkui.ts",
      pkgSummary: isZh
        ? "HarmonyOS ArkTS 静态只读色彩 / 圆角 / 排印令牌"
        : "HarmonyOS ArkTS Static Color / Radius / Typography Tokens",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/arkui.ts`,
    },
    wxss: {
      label: isZh ? "小程序" : "WXSS",
      meta: "WeChat / UniApp",
      file: "tone.wxss",
      url: `${origin}/r/tone/native/tone.wxss`,
      pkgName: "packages/native-miniprogram",
      pkgSummary: isZh ? "58 小程序原生 GenUI 组件包" : "58 Mini Program Native GenUI Package",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-miniprogram`,
    },
  };
  const activeNative = nativeBridges[nativePlatform];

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
            <div className="mt-4 flex justify-center">
              <Link
                to={getLocalizedSkillRoute(locale)}
                className="tone-focus tone-pressable inline-flex items-center gap-1.5 rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-4 py-1.5 text-[13.5px] font-medium text-[var(--tone-ink-secondary)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <span>
                  {isZh
                    ? "12 条界面常识 · 52 项自动检查互动体验页 (/skill)"
                    : "12 Craft Habits · 52 Auto Checks interactive page (/skill)"}
                </span>
                <ArrowUpRight className="size-3.5" strokeWidth={1.5} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mx-auto mt-10 max-w-[780px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:mt-12 sm:p-6">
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

            <div className="relative mt-4">
              <ToneCopyButton
                value={activePrompt.text}
                variant="ghost"
                size="icon-sm"
                locale={locale}
                className="absolute top-2.5 right-2.5 z-10 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
              />
              <pre
                id="ai-prompt-panel"
                className="tone-no-scrollbar overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-4 pr-12 font-mono text-[13.5px] leading-[1.75] whitespace-pre-wrap text-[var(--tone-ink)] sm:p-5 sm:pr-14"
              >
                {activePrompt.text}
              </pre>
            </div>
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

          {/* Offline Skill CLI (tone.mjs · 52-Rule Gate, CDP Verify/Motion, Compare & Spring Math) */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "离线 Skill CLI（tone.mjs）" : "Offline Skill CLI (tone.mjs)"}
              </h2>

              <ToneSegmentedControl<CliSnippetMode>
                ariaLabel={isZh ? "CLI 常用命令" : "CLI commands"}
                size="sm"
                value={cliMode}
                onChange={setCliMode}
                className="flex-wrap"
                options={CLI_SNIPPET_MODES.map((mode) => ({
                  value: mode,
                  label: cliSnippets[mode].label,
                }))}
              />
            </div>

            <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                <span className="min-w-0 truncate font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {activeCli.title}
                </span>
                <div className="flex shrink-0 items-center gap-0.5">
                  <SiteCopyButton text={activeCli.code} locale={locale} />
                  <a
                    href={toneCliUrl}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={isZh ? "查看 tone.mjs" : "Open tone.mjs"}
                    className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                  </a>
                </div>
              </div>

              <div className="flex min-w-0 items-baseline gap-3 px-4 py-3.5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[13.5px] text-[var(--tone-ink-faint)] select-none"
                >
                  $
                </span>
                <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                  {activeCli.code}
                </code>
              </div>
            </div>
          </section>

          {/* Browser Inspector */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh
                  ? `浏览器实时探针（${TONE_VISUAL_AUDIT_RULES_CATALOG.length} 条视觉卫士）`
                  : `Browser Inspector (${TONE_VISUAL_AUDIT_RULES_CATALOG.length} Visual Guards)`}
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

          <React.Suspense fallback={<AiSdkDemosFallback isZh={isZh} />}>
            <LazyAiSdkDemos locale={locale} origin={origin} />
          </React.Suspense>

          {/* Files & API — Quiet Editorial Directory */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "文件与接口" : "Files & API"}
              </h2>
              <Link
                to={getLocalizedComparisonsRoute(locale)}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[13.5px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
              >
                <span>{isZh ? "双赛道客观横向对比" : "Objective Comparisons"}</span>
                <ArrowRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
              </Link>
            </div>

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
                className="flex-wrap"
                options={(
                  ["swiftui", "compose", "flutter", "react-native", "arkui", "wxss"] as const
                ).map((platform) => ({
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

              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[13px]">
                <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                  <span className="font-medium text-[var(--tone-ink)]">
                    {activeNative.pkgSummary}
                  </span>
                  <code className="font-mono text-[12.5px] text-[var(--tone-ink-muted)]">
                    {activeNative.pkgName}
                  </code>
                </div>
                <a
                  href={activeNative.pkgUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[12.5px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  <span>{isZh ? "查看仓库包" : "Open package"}</span>
                  <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                </a>
              </div>
            </div>
          </section>
        </div>
      </FrameSection>
    </main>
  );
}
