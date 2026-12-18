import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { Link } from "@tanstack/react-router";
import {
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
  type Locale,
} from "@tonenote/core";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import * as React from "react";
import { SiteCopyButton } from "@/components/site/code";
import { column } from "@/components/site/frame";
import { useLocaleCopy } from "@/lib/i18n";
import { getLocalizedComparisonsRoute } from "@/lib/locale-url";
import { useGallery } from "@/state/gallery-store";

const CANONICAL_SITE_ORIGIN = "https://tonenote.chendahuang.com";
const LazyAiSdkDemos = React.lazy(() =>
  import("@/components/site/ai-sdk-demos").then((m) => ({ default: m.AiSdkDemos }))
);

function AiSdkDemosFallback({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("ai", locale);
  return (
    <section
      id="sdk-runtime-section"
      aria-busy="true"
      aria-label={t("加载 SDK 与生成式 UI 示例", "Loading SDK and Generative UI demos")}
      className="min-w-0 space-y-5"
    >
      <div className="tone-skeleton h-28 w-full rounded-[var(--tone-radius-xl)]" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="tone-skeleton h-72 w-full rounded-[var(--tone-radius-xl)]" />
        <div className="tone-skeleton h-72 w-full rounded-[var(--tone-radius-xl)]" />
      </div>
    </section>
  );
}

const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";
const GITHUB_PACKAGES_URL = "https://github.com/realchendahuang/tonenote/tree/main/packages";
const SKILL_SCRIPT_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

type AiPageTab = "quickstart" | "genui" | "api";
type InstallMode = "npx" | "curl" | "review";
type PromptPreset = "align" | "build" | "critic" | "lite" | "genui";
type VerifyToolMode = "cli" | "inspector";
type CliSnippetMode = "verify" | "compare" | "spring" | "update";
type InspectorInstallMode = "console" | "script";
type EndpointCategory = "core" | "guides" | "genui" | "packages" | "all";
type NativePlatform = "swiftui" | "compose" | "flutter" | "react-native" | "arkui" | "wxss";

const PROMPT_PRESETS: readonly PromptPreset[] = ["align", "build", "critic", "lite", "genui"];
const CLI_SNIPPET_MODES: readonly CliSnippetMode[] = ["verify", "compare", "spring", "update"];
const INSPECTOR_MODES: readonly InspectorInstallMode[] = ["console", "script"];
const ENDPOINT_CATEGORIES: readonly EndpointCategory[] = [
  "core",
  "guides",
  "genui",
  "packages",
  "all",
];

function parseAiPageTab(raw: string | null): AiPageTab {
  if (raw === "genui" || raw === "sdk") return "genui";
  if (raw === "api" || raw === "files" || raw === "endpoints") return "api";
  return "quickstart";
}

interface EndpointItem {
  readonly key: string;
  readonly category: Exclude<EndpointCategory, "all">;
  readonly title: string;
  readonly path: string;
  readonly url: string;
}

export function AiPage() {
  const { locale } = useGallery();
  const t = useLocaleCopy("ai", locale);

  const [activeTab, setActiveTab] = React.useState<AiPageTab>("quickstart");
  const [installMode, setInstallMode] = React.useState<InstallMode>("npx");
  const [promptPreset, setPromptPreset] = React.useState<PromptPreset>("align");
  const [verifyTool, setVerifyTool] = React.useState<VerifyToolMode>("cli");
  const [cliMode, setCliMode] = React.useState<CliSnippetMode>("verify");
  const [inspectorMode, setInspectorMode] = React.useState<InspectorInstallMode>("console");
  const [endpointCategory, setEndpointCategory] = React.useState<EndpointCategory>("core");
  const [nativePlatform, setNativePlatform] = React.useState<NativePlatform>("swiftui");
  const [origin, setOrigin] = React.useState(CANONICAL_SITE_ORIGIN);

  React.useEffect(() => {
    document.title = t("给 AI 用 ｜ Tone UI", "For AI — Tone UI");
  }, [t]);

  React.useEffect(() => {
    const { hostname, protocol, origin: liveOrigin, search } = window.location;
    if (
      (protocol === "https:" || protocol === "http:") &&
      hostname !== "localhost" &&
      hostname !== "127.0.0.1" &&
      liveOrigin
    ) {
      setOrigin(liveOrigin);
    }
    const tabParam = new URLSearchParams(search).get("tab");
    if (tabParam) {
      setActiveTab(parseAiPageTab(tabParam));
    }
  }, []);

  const handleTabChange = (nextTab: AiPageTab) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      const url = new URL(window.location.href);
      if (nextTab === "quickstart") {
        url.searchParams.delete("tab");
      } else {
        url.searchParams.set("tab", nextTab);
      }
      window.history.replaceState(
        window.history.state,
        "",
        `${url.pathname}${url.search}${url.hash}`
      );
    }
  };

  const startUrl = `${origin}/r/tone/start.md`;
  const liteUrl = `${origin}/r/tone/lite.md`;
  const reviewUrl = `${origin}/skill/review.md`;
  const installShUrl = `${origin}/skill/install.sh`;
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

  const installOptions: Record<
    InstallMode,
    { label: string; meta: string; prefix: string | null; code: string; openUrl: string }
  > = {
    npx: {
      label: "npx skills",
      meta: "Claude Code · Cursor · Codex · Antigravity",
      prefix: "$",
      code: "npx skills add realchendahuang/tonenote",
      openUrl: wellKnownUrl,
    },
    curl: {
      label: "curl",
      meta: "macOS · Linux · POSIX",
      prefix: "$",
      code: `curl -fsSL ${installShUrl} | sh`,
      openUrl: installShUrl,
    },
    review: {
      label: t("免装审图", "Zero-install"),
      meta: t("任意网页对话直接粘入评审（不绑组件库）", "Paste into any chat to review any UI"),
      prefix: null,
      code: reviewUrl,
      openUrl: reviewUrl,
    },
  };
  const activeInstall = installOptions[installMode];

  const promptTemplates: Record<PromptPreset, { label: string; text: string }> = {
    align: {
      label: t("对齐项目", "Align"),
      text: t(
        [
          "请把当前项目全面对齐到 Tone UI（TN-BRAND-111），禁止只改首页或整包灌入上下文：",
          "",
          "1. 先读 L0 五路意图路由、对齐协议与 .tone/ 隔离规范（禁止载入 170KB tokens.css 或 L3 完整源码）",
          "   {startUrl}",
          "   {alignGuideUrl}",
          "   {workdirGuideUrl}",
          "",
          "2. 有终端权限时安装 Tone Skill 并按全量闭环执行（支持 macOS / Linux / Windows）：",
          "   npx skills add realchendahuang/tonenote",
          "   {SKILL_SCRIPT_PREFIX} scan src/ --write-plan",
          "   {SKILL_SCRIPT_PREFIX} fix src/ --write",
          "   {SKILL_SCRIPT_PREFIX} audit src/ --align --receipt",
          "   {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion",
          "",
          "3. 无终端或逐批迁移时按 4 阶段渐进推进（每轮 1–3 个文件，直至零未迁移文件）：",
          "   先引入 {toneCssUrl} 并在根节点添加 .tone-app（Tailwind v4 可加 {tailwindV4Url}）",
          "   按需查意图路由 {intentsUrl}，仅拉取紧凑 L2 API 卡 {origin}/r/tone/api/<slug>.md",
          "",
          "4. 交付前按派发协议启动独立盲审（主代理仅读 review-dispatch，绝不预读 critic.md）：",
          "   {reviewDispatchUrl}",
        ].join("\n"),
        [
          "Align this entire project to Tone UI (TN-BRAND-111) — never stop at the home page or dump full sources into context:",
          "",
          "1. Read the L0 5-path router, alignment protocol, and .tone/ workspace guide (never load 170KB tokens.css or L3 source)",
          "   {startUrl}",
          "   {alignGuideUrl}",
          "   {workdirGuideUrl}",
          "",
          "2. With shell access, install the Tone Skill and run the full 52-rule three-layer gate (macOS / Linux / Windows):",
          "   npx skills add realchendahuang/tonenote",
          "   {SKILL_SCRIPT_PREFIX} scan src/ --write-plan",
          "   {SKILL_SCRIPT_PREFIX} fix src/ --write",
          "   {SKILL_SCRIPT_PREFIX} audit src/ --align --receipt",
          "   {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion",
          "",
          "3. Without a shell (or during scoped edits), follow the 4-phase workflow (1–3 files per turn until zero remain):",
          "   Load {toneCssUrl} and add .tone-app on the root container (Tailwind v4: {tailwindV4Url})",
          "   Look up slugs in {intentsUrl} and pull only slim L2 API cards {origin}/r/tone/api/<slug>.md",
          "",
          "4. Dispatch isolated blind review before finishing (author reads review-dispatch only — never pre-read critic.md):",
          "   {reviewDispatchUrl}",
        ].join("\n"),
        {
          startUrl,
          alignGuideUrl,
          workdirGuideUrl,
          SKILL_SCRIPT_PREFIX,
          toneCssUrl,
          tailwindV4Url,
          intentsUrl,
          origin,
          reviewDispatchUrl,
        }
      ),
    },
    build: {
      label: t("新建界面", "Build"),
      text: t(
        [
          "请按 Tone UI 渐进披露协议构建这个新界面，先写 5 行定锚，再按需拉取紧凑文档卡：",
          "",
          "1. 先读 L0 五路路由与核心红线",
          "   {startUrl}",
          "",
          "2. 选定 Alder Grid 黄金页面配方与 15 个核心语义变量",
          "   {recipesIndexUrl}",
          "   {coreTokensUrl}",
          "",
          "3. 仅拉取本屏用到的组件 L2 API 卡（不加载完整源码）",
          "   {origin}/r/tone/api/<slug>.md",
          "",
          "4. 完成后执行 52 条三层门禁（静态 + 原生 CDP 视觉/动效）并按派发指南盲审：",
          "   {SKILL_SCRIPT_PREFIX} audit src/ --align",
          "   {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion",
          "   {reviewDispatchUrl}",
        ].join("\n"),
        [
          "Build this new interface with Tone UI progressive disclosure — write a 5-line anchor first and pull only slim cards:",
          "",
          "1. Read the L0 5-path router and design redlines",
          "   {startUrl}",
          "",
          "2. Pick an Alder Grid golden page recipe and the 15 core semantic tokens",
          "   {recipesIndexUrl}",
          "   {coreTokensUrl}",
          "",
          "3. Fetch only the L2 API cards needed for this screen (skip full component source)",
          "   {origin}/r/tone/api/<slug>.md",
          "",
          "4. Finish with the 52-rule three-layer gate (static + zero-Playwright CDP visual/motion) and isolated review:",
          "   {SKILL_SCRIPT_PREFIX} audit src/ --align",
          "   {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion",
          "   {reviewDispatchUrl}",
        ].join("\n"),
        {
          startUrl,
          recipesIndexUrl,
          coreTokensUrl,
          origin,
          SKILL_SCRIPT_PREFIX,
          reviewDispatchUrl,
        }
      ),
    },
    critic: {
      label: t("独立盲审", "Blind Review"),
      text: t(
        [
          "请以三文件物理隔离协议执行只读评审（不要修改任何源码，Generator != Critic）：",
          "",
          "1. 主代理先读派发协议，准备明暗双模真机截图、52 条审计摘要与用户约束（禁止把源码或自辩交给评审者）",
          "   {reviewDispatchUrl}",
          "",
          "2. 派发独立视觉评审子代理独读 critic.md（先 4 项否决线与 3 秒/换皮测试，再 8 项清单，强制输出「重做」与「保留：」契约）",
          "   {criticGuideUrl}",
          "",
          "3. 涉及交互流程时并行派发黑盒 UX 子代理独读 ux-walkthrough.md（仅给运行中 URL，标记卡住/走错/犹豫，最多 3 条）",
          "   {uxWalkthroughUrl}",
          "",
          "4. 若仅需免安装快速审任意项目页面，也可直接读取单文件评审稿：",
          "   {reviewUrl}",
        ].join("\n"),
        [
          "Run a read-only three-file isolated review (leave source untouched; Generator != Critic):",
          "",
          "1. Orchestrator reads review-dispatch.md only and prepares Light/Dark screenshots, 52-rule audit summary & user constraints",
          "   {reviewDispatchUrl}",
          "",
          "2. Dispatch an isolated visual critic reading critic.md alone (4 hard vetoes + 3s/skin-swap tests -> 8-item rubric -> Redo & Preserve contract)",
          "   {criticGuideUrl}",
          "",
          "3. For interactive flows, dispatch a black-box UX reviewer reading ux-walkthrough.md alone (live URL only; max 3 items)",
          "   {uxWalkthroughUrl}",
          "",
          "4. For quick zero-install critique on any stack, use the standalone review file:",
          "   {reviewUrl}",
        ].join("\n"),
        {
          reviewDispatchUrl,
          criticGuideUrl,
          uxWalkthroughUrl,
          reviewUrl,
        }
      ),
    },
    lite: {
      label: t("轻量保底", "Lite"),
      text: t(
        [
          "请使用 Tone UI 轻量保底模式（Golden-15）完成界面，严格停留在窄菜单内：",
          "",
          "1. 只读这份紧凑保底菜单（15 个高频组件 + 10 个核心语义变量）",
          "   {liteUrl}",
          "",
          "2. 引入纯 CSS 重力底座并在根节点挂 .tone-app 自动兜底原生标签",
          "   {toneCssUrl}",
          "",
          "3. 直接套用 Alder Grid 黄金配方或输出 @tone-ui/json-render 约束 JSON，不自造色值与边框样式",
          "   {recipesIndexUrl}",
        ].join("\n"),
        [
          "Use Tone UI Lite (Golden-15 floor mode) and stay strictly inside the narrow menu:",
          "",
          "1. Read only this compact floor menu (15 high-frequency components + 10 core tokens)",
          "   {liteUrl}",
          "",
          "2. Load the pure-CSS gravity floor and add .tone-app on the root container",
          "   {toneCssUrl}",
          "",
          "3. Reuse an Alder Grid golden recipe or emit constrained @tone-ui/json-render JSON — never invent custom chrome",
          "   {recipesIndexUrl}",
        ].join("\n"),
        {
          liteUrl,
          toneCssUrl,
          recipesIndexUrl,
        }
      ),
    },
    genui: {
      label: t("生成式 UI", "GenUI"),
      text: t(
        [
          "请按 Tone UI GenUI 2.0 规范接入受约束生成式界面（支持 OpenUI / AG-UI / A2UI / 8 渠道）：",
          "",
          "1. 先读紧凑 L2 GenUI 架构指南与 L0 总入口（严禁灌入整份完整 Schema）",
          "   {genuiGuideUrl}",
          "   {startUrl}",
          "",
          "2. 按需通过 shadcn CLI 安装对应模块化源码包（导入路径 @/lib/tone-json-render/*）：",
          "   npx shadcn@latest add {origin}/r/tone/json-render-core.json",
          "   npx shadcn@latest add {origin}/r/tone/json-render-openui.json",
          "",
          "3. 使用紧凑 toneCatalog.prompt({ includeGroups }) 输出 Flat Element Map JSON / RFC 6902 JSONL，或桥接 OpenUI、AG-UI SSE、Google A2UI 1.0 与 8 大 IM/Email 渠道。",
          "",
          "4. 严格保留 dirtyPaths 用户输入防覆写、destructive 高危动作人工审批，以及零硬编码 #hex / 零 javascript: URL。",
        ].join("\n"),
        [
          "Wire constrained Generative UI with Tone UI GenUI 2.0 (OpenUI / AG-UI / A2UI / 8 Channels):",
          "",
          "1. Read the compact L2 GenUI guide and L0 router first (never dump full verbose JSON schemas)",
          "   {genuiGuideUrl}",
          "   {startUrl}",
          "",
          "2. Install only the modular registry slices you need (local imports from @/lib/tone-json-render/*):",
          "   npx shadcn@latest add {origin}/r/tone/json-render-core.json",
          "   npx shadcn@latest add {origin}/r/tone/json-render-openui.json",
          "",
          "3. Build system prompts via toneCatalog.prompt({ includeGroups }) to emit Flat Element Map JSON / RFC 6902 JSONL, or bridge OpenUI, AG-UI SSE, Google A2UI 1.0, and 8 IM/Email channels.",
          "",
          "4. Preserve dirtyPaths user-input protection, fail-closed approval for destructive actions, and zero hardcoded #hex or javascript: URLs.",
        ].join("\n"),
        {
          genuiGuideUrl,
          startUrl,
          origin,
        }
      ),
    },
  };
  const activePrompt = promptTemplates[promptPreset];

  const cliSnippets: Record<CliSnippetMode, { label: string; title: string; code: string }> = {
    verify: {
      label: t("真机验收", "Verify"),
      title: t(
        "零 Playwright 原生 CDP · {length} 视觉 + {length2} 动效",
        "Zero-Playwright CDP · {length} Visual + {length2} Motion",
        {
          length: TONE_VISUAL_AUDIT_RULES_CATALOG.length,
          length2: TONE_MOTION_AUDIT_RULES_CATALOG.length,
        }
      ),
      code: `${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --review-pack --sheet --motion`,
    },
    compare: {
      label: t("离线对比", "Compare"),
      title: t(
        "单文件 HTML 对比工作台（6 套 OKLCH / 明暗双模 / 迁移前后）",
        "Single-file HTML comparator (6 OKLCH / Light-Dark / Before-After)"
      ),
      code: `${SKILL_SCRIPT_PREFIX} compare .tone/verify`,
    },
    spring: {
      label: t("弹簧换算", "Spring"),
      title: "CSS linear() · Motion · SwiftUI · Compose",
      code: `${SKILL_SCRIPT_PREFIX} spring snappy`,
    },
    update: {
      label: t("查更新", "Update"),
      title: t(
        "2s 超时 · 仅提示不覆写 · --update 验 SHA-256",
        "2s timeout · read-only notify · --update verifies SHA-256"
      ),
      code: `${SKILL_SCRIPT_PREFIX} check-update`,
    },
  };
  const activeCli = cliSnippets[cliMode];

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

  const progressiveLayers = [
    {
      key: "l0",
      level: "L0",
      title: t("五路入口路由", "5-Path Router"),
      pathLabel: "/r/tone/start.md",
      budget: "<= 2.5 KB",
      copyUrl: startUrl,
      openUrl: startUrl,
      secondaryLink: { label: "lite.md", url: liteUrl },
    },
    {
      key: "l1",
      level: "L1",
      title: t("意图与变量", "Intents & Tokens"),
      pathLabel: "/r/tone/index/intents.md",
      budget: "~1–3 KB",
      copyUrl: intentsUrl,
      openUrl: intentsUrl,
      secondaryLink: { label: "tokens/core.md", url: coreTokensUrl },
    },
    {
      key: "l2",
      level: "L2",
      title: t("组件卡与配方", "API & Recipes"),
      pathLabel: "/r/tone/api/<slug>.md",
      budget: "~1.8 KB",
      copyUrl: `${origin}/r/tone/api/button.md`,
      openUrl: `${origin}/r/tone/api/button.md`,
      secondaryLink: { label: "recipes/index.md", url: recipesIndexUrl },
    },
    {
      key: "l3",
      level: "L3",
      title: t("完整文档", "Full Docs"),
      pathLabel: "/r/tone/docs/<slug>.md",
      budget: t("仅 Path E", "Path E only"),
      copyUrl: `${origin}/r/tone/docs/button.md`,
      openUrl: `${origin}/r/tone/docs/button.md`,
      secondaryLink: null,
    },
  ] as const;

  const endpoints: readonly EndpointItem[] = [
    {
      key: "start",
      category: "core",
      title: t("L0 总入口路由", "L0 Start Router"),
      path: "/r/tone/start.md",
      url: startUrl,
    },
    {
      key: "review-md",
      category: "core",
      title: t("免装通用评审单文件", "Standalone Review Skill"),
      path: "/skill/review.md",
      url: reviewUrl,
    },
    {
      key: "lite",
      category: "core",
      title: t("轻量保底菜单", "Lite Golden-15"),
      path: "/r/tone/lite.md",
      url: liteUrl,
    },
    {
      key: "tone-cli",
      category: "core",
      title: t("离线 Skill CLI（单文件）", "Offline Skill CLI (tone.mjs)"),
      path: "/.well-known/skills/tone-ui/scripts/tone.mjs",
      url: toneCliUrl,
    },
    {
      key: "browser-inspector",
      category: "core",
      title: t("浏览器实时探针", "Browser Inspector"),
      path: "/packs/tone/tone-inspector.js",
      url: inspectorUrl,
    },
    {
      key: "audit-rules",
      category: "core",
      title: t(
        "{TONE_TOTAL_AUDIT_RULE_COUNT} 条三层规则（{length}+{length2}+{length3}）",
        "{TONE_TOTAL_AUDIT_RULE_COUNT}-Rule Catalog ({length}+{length2}+{length3})",
        {
          TONE_TOTAL_AUDIT_RULE_COUNT,
          length: TONE_AUDIT_RULES_CATALOG.length,
          length2: TONE_VISUAL_AUDIT_RULES_CATALOG.length,
          length3: TONE_MOTION_AUDIT_RULES_CATALOG.length,
        }
      ),
      path: "/r/tone/audit-rules.json",
      url: auditRulesUrl,
    },
    {
      key: "skill",
      category: "core",
      title: t("Skill 说明", "Agent Skill"),
      path: "/packs/tone/SKILL.md",
      url: skillUrl,
    },
    {
      key: "well-known",
      category: "core",
      title: t("Skill 列表（含 SHA-256）", "Skill Index (with SHA-256)"),
      path: "/.well-known/skills/index.json",
      url: wellKnownUrl,
    },
    {
      key: "llms",
      category: "core",
      title: t("组件索引", "Component Index"),
      path: "/r/tone/llms.txt",
      url: llmsUrl,
    },
    {
      key: "retrieval-map",
      category: "core",
      title: t("渐进检索索引", "Retrieval Map"),
      path: "/r/tone/retrieval-map.json",
      url: retrievalMapUrl,
    },
    {
      key: "guide-align",
      category: "guides",
      title: t("对齐协议指南", "Alignment Guide"),
      path: "/r/tone/guides/align.md",
      url: alignGuideUrl,
    },
    {
      key: "guide-review-dispatch",
      category: "guides",
      title: t("盲审派发指南（主代理）", "Review Dispatch (Author)"),
      path: "/r/tone/guides/review-dispatch.md",
      url: reviewDispatchUrl,
    },
    {
      key: "guide-critic",
      category: "guides",
      title: t("视觉盲审细则（仅评审）", "Critic Rubric (Reviewer Only)"),
      path: "/r/tone/guides/critic.md",
      url: criticGuideUrl,
    },
    {
      key: "guide-ux-walkthrough",
      category: "guides",
      title: t("黑盒 UX 走查（仅评审）", "UX Walkthrough (Reviewer Only)"),
      path: "/r/tone/guides/ux-walkthrough.md",
      url: uxWalkthroughUrl,
    },
    {
      key: "guide-workdir",
      category: "guides",
      title: t(".tone/ 工作区隔离", ".tone/ Workspace Guide"),
      path: "/r/tone/guides/workdir.md",
      url: workdirGuideUrl,
    },
    {
      key: "intents",
      category: "guides",
      title: t("意图组件路由", "Intent Router"),
      path: "/r/tone/index/intents.md",
      url: intentsUrl,
    },
    {
      key: "core-tokens",
      category: "guides",
      title: t("核心 15 变量", "Core 15 Tokens"),
      path: "/r/tone/tokens/core.md",
      url: coreTokensUrl,
    },
    {
      key: "recipes-index",
      category: "guides",
      title: t("黄金页面配方", "Recipes Index"),
      path: "/r/tone/recipes/index.md",
      url: recipesIndexUrl,
    },
    {
      key: "design",
      category: "guides",
      title: t("设计规范", "Design Guide"),
      path: "/packs/tone/DESIGN.md",
      url: designUrl,
    },
    {
      key: "comparisons-md",
      category: "guides",
      title: t("设计系统 5 家横向对比", "Design System 5-Way Comparison"),
      path: "/r/tone/comparisons.md",
      url: comparisonsMdUrl,
    },
    {
      key: "guide-genui",
      category: "genui",
      title: t("GenUI 架构指南", "GenUI Guide"),
      path: "/r/tone/guides/genui.md",
      url: genuiGuideUrl,
    },
    {
      key: "sdk-esm",
      category: "genui",
      title: t("无头 SDK (ESM)", "Headless SDK (ESM)"),
      path: "/packs/tone/tone-sdk.js",
      url: `${origin}/packs/tone/tone-sdk.js`,
    },
    {
      key: "sdk-registry",
      category: "genui",
      title: t("SDK 源码包", "SDK Registry"),
      path: "/r/tone/sdk.json",
      url: `${origin}/r/tone/sdk.json`,
    },
    {
      key: "json-render-registry",
      category: "genui",
      title: t("生成式渲染器（完整）", "JSON Render (Full)"),
      path: "/r/tone/json-render.json",
      url: `${origin}/r/tone/json-render.json`,
    },
    {
      key: "json-render-core",
      category: "genui",
      title: t("GenUI 核心运行时", "GenUI Core"),
      path: "/r/tone/json-render-core.json",
      url: `${origin}/r/tone/json-render-core.json`,
    },
    {
      key: "json-render-openui",
      category: "genui",
      title: t("OpenUI / AG-UI 桥接", "OpenUI / AG-UI Bridge"),
      path: "/r/tone/json-render-openui.json",
      url: `${origin}/r/tone/json-render-openui.json`,
    },
    {
      key: "json-render-protocols",
      category: "genui",
      title: t("A2UI / AG-UI 协议包", "A2UI / AG-UI Protocols"),
      path: "/r/tone/json-render-protocols.json",
      url: `${origin}/r/tone/json-render-protocols.json`,
    },
    {
      key: "json-render-channels",
      category: "genui",
      title: t("8 渠道 IM/邮件编译", "8 IM/Email Channels"),
      path: "/r/tone/json-render-channels.json",
      url: `${origin}/r/tone/json-render-channels.json`,
    },
    {
      key: "json-render-devtools",
      category: "genui",
      title: t("离线 GenUI DevTools", "Offline GenUI DevTools"),
      path: "/r/tone/json-render-devtools.json",
      url: `${origin}/r/tone/json-render-devtools.json`,
    },
    {
      key: "catalog-json",
      category: "genui",
      title: t("生成式 UI 目录", "Generative Catalog"),
      path: "/r/tone/catalog.json",
      url: `${origin}/r/tone/catalog.json`,
    },
    {
      key: "a2ui-catalog",
      category: "genui",
      title: t("A2UI 1.0 目录", "A2UI 1.0 Catalog"),
      path: "/r/tone/a2ui-catalog.json",
      url: `${origin}/r/tone/a2ui-catalog.json`,
    },
    {
      key: "openui-library",
      category: "genui",
      title: t("OpenUI 组件清单", "OpenUI Library"),
      path: "/r/tone/openui-library.json",
      url: `${origin}/r/tone/openui-library.json`,
    },
    {
      key: "comparisons-genui",
      category: "genui",
      title: t("GenUI 5 家横向对比", "GenUI 5-Way Comparison"),
      path: "/r/tone/comparisons-genui.md",
      url: comparisonsGenuiUrl,
    },
    {
      key: "tokens",
      category: "packages",
      title: t("样式变量", "CSS Tokens"),
      path: "/packs/tone/tokens.css",
      url: tokensUrl,
    },
    {
      key: "tone-css",
      category: "packages",
      title: t("纯 CSS 配方", "Pure CSS Core"),
      path: "/packs/tone/tone.css",
      url: toneCssUrl,
    },
    {
      key: "vanilla-js",
      category: "packages",
      title: t("原生 JS 运行时", "Vanilla JS Runtime"),
      path: "/packs/tone/tone-vanilla.js",
      url: `${origin}/packs/tone/tone-vanilla.js`,
    },
    {
      key: "contracts",
      category: "packages",
      title: t("DOM 契约", "DOM Contracts"),
      path: "/r/tone/contracts.json",
      url: `${origin}/r/tone/contracts.json`,
    },
    {
      key: "registry",
      category: "packages",
      title: t("React 组件清单", "React Registry"),
      path: "/r/tone/registry.json",
      url: registryUrl,
    },
    {
      key: "vue-registry",
      category: "packages",
      title: t("Vue 3 / Nuxt 组件清单", "Vue 3 / Nuxt Registry"),
      path: "/r/tone-vue/registry.json",
      url: `${origin}/r/tone-vue/registry.json`,
    },
    {
      key: "next-og-image",
      category: "packages",
      title: t("Next.js Satori OG 模板", "Next.js Satori OG Card"),
      path: "/r/tone/og-image.json",
      url: `${origin}/r/tone/og-image.json`,
    },
    {
      key: "vue-og-image",
      category: "packages",
      title: t("Nuxt Takumi OG 模板", "Nuxt Takumi OG Card"),
      path: "/r/tone-vue/og-image.json",
      url: `${origin}/r/tone-vue/og-image.json`,
    },
    {
      key: "docs-bridges",
      category: "packages",
      title: t("文档站桥接 & SolidJS", "Docs Bridges & SolidJS"),
      path: "/r/tone/stacks/docs.md",
      url: `${origin}/r/tone/stacks/docs.md`,
    },
    {
      key: "github",
      category: "packages",
      title: t("GitHub 源码", "GitHub"),
      path: "realchendahuang/tonenote",
      url: GITHUB_SOURCE_URL,
    },
  ];

  const endpointCategoryLabels: Record<EndpointCategory, string> = {
    core: t("核心入口", "Core"),
    guides: t("指南与规范", "Guides"),
    genui: t("GenUI 协议", "GenUI"),
    packages: t("组件与样式", "Packages"),
    all: t("全部 ({length})", "All ({length})", { length: endpoints.length }),
  };

  const visibleEndpoints =
    endpointCategory === "all"
      ? endpoints
      : endpoints.filter((ep) => ep.category === endpointCategory);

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
      pkgSummary: t("59 SwiftUI 原生 GenUI 组件包", "59 SwiftUI Native GenUI Package"),
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-swift`,
    },
    compose: {
      label: "Compose",
      meta: "Android",
      file: "ToneTheme.kt",
      url: `${origin}/r/tone/native/ToneTheme.kt`,
      pkgName: "packages/native-kotlin",
      pkgSummary: t("59 Compose 原生 GenUI 组件包", "59 Compose Native GenUI Package"),
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-kotlin`,
    },
    flutter: {
      label: "Flutter",
      meta: "Dart · M3",
      file: "ToneTokens.dart",
      url: `${origin}/r/tone/native/ToneTokens.dart`,
      pkgName: "packages/core/src/export-native/flutter.ts",
      pkgSummary: "Material 3 ThemeData + ToneColorsExtension",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/flutter.ts`,
    },
    "react-native": {
      label: "React Native",
      meta: "Expo / NativeWind",
      file: "ToneTokens.rn.ts",
      url: `${origin}/r/tone/native/ToneTokens.rn.ts`,
      pkgName: "packages/core/src/export-native/react-native.ts",
      pkgSummary: t(
        "Expo / NativeWind 单源明暗色板与圆角阶梯",
        "Expo / NativeWind Single-Source Palettes & Radii"
      ),
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/react-native.ts`,
    },
    arkui: {
      label: t("鸿蒙 ArkUI", "ArkUI"),
      meta: "HarmonyOS · ArkTS",
      file: "ToneTokens.ets",
      url: `${origin}/r/tone/native/ToneTokens.ets`,
      pkgName: "packages/core/src/export-native/arkui.ts",
      pkgSummary: t(
        "HarmonyOS ArkTS 静态只读色彩 / 圆角 / 排印令牌",
        "HarmonyOS ArkTS Static Color / Radius / Typography Tokens"
      ),
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/arkui.ts`,
    },
    wxss: {
      label: t("小程序", "WXSS"),
      meta: "WeChat / UniApp",
      file: "tone.wxss",
      url: `${origin}/r/tone/native/tone.wxss`,
      pkgName: "packages/native-miniprogram",
      pkgSummary: t("59 小程序原生 GenUI 组件包", "59 Mini Program Native GenUI Package"),
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-miniprogram`,
    },
  };
  const activeNative = nativeBridges[nativePlatform];

  const stageWidthClass =
    activeTab === "genui"
      ? "max-w-[1120px]"
      : activeTab === "api"
        ? "max-w-[880px]"
        : "max-w-[780px]";

  return (
    <main className="tone-vt-main flex-1 bg-[var(--tone-bg)] text-[var(--tone-ink)]">
      {/* ── Header: Calm Centered Title + 3-Tab Top Switcher ── */}
      <section className="w-full border-b border-[var(--tone-border-subtle)]">
        <div className={`${column} px-6 pt-12 pb-8 sm:px-10 sm:pt-16 sm:pb-10`}>
          <div className="mx-auto flex max-w-[780px] flex-col items-center gap-6 text-center">
            <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(42px*var(--tone-font-scale,1))]">
              {t("给 AI 用", "For AI")}
            </h1>

            <div className="tone-no-scrollbar max-w-full overflow-x-auto">
              <ToneSegmentedControl<AiPageTab>
                ariaLabel={t("切换 AI 页面分区", "Switch AI section")}
                size="md"
                value={activeTab}
                onChange={handleTabChange}
                options={[
                  { value: "quickstart", label: t("快速上手", "Quickstart") },
                  { value: "genui", label: t("生成式 UI", "Generative UI") },
                  { value: "api", label: t("文件与接口", "Files & API") },
                ]}
              />
            </div>
          </div>
        </div>
      </section>

      {/* ── Active Tab Stage (adaptive width per task domain) ── */}
      <section className="w-full">
        <div className={`${column} px-6 py-10 sm:px-10 sm:py-14`}>
          <div className={`mx-auto ${stageWidthClass} transition-none`}>
            {activeTab === "quickstart" ? (
              <div className="space-y-12">
                {/* 1. One-Line Install */}
                <section className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("安装 Skill", "Install Skill")}
                    </h2>
                    <ToneSegmentedControl<InstallMode>
                      ariaLabel={t("选择安装方式", "Select install method")}
                      size="sm"
                      value={installMode}
                      onChange={setInstallMode}
                      options={[
                        { value: "npx", label: installOptions.npx.label },
                        { value: "curl", label: installOptions.curl.label },
                        { value: "review", label: installOptions.review.label },
                      ]}
                    />
                  </div>

                  <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                      <span className="min-w-0 truncate font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {activeInstall.meta}
                      </span>
                      <div className="flex shrink-0 items-center gap-0.5">
                        <SiteCopyButton text={activeInstall.code} locale={locale} />
                        <a
                          href={activeInstall.openUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={t("打开源文件", "Open source file")}
                          className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <ArrowUpRight
                            className="size-3.5"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                          />
                        </a>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-baseline gap-3 px-4 py-3.5">
                      {activeInstall.prefix ? (
                        <span
                          aria-hidden="true"
                          className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)] select-none"
                        >
                          {activeInstall.prefix}
                        </span>
                      ) : null}
                      <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
                        {activeInstall.code}
                      </code>
                    </div>
                  </div>
                </section>

                {/* 2. Prompt Presets */}
                <section className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("提示词预设", "Prompts")}
                    </h2>
                    <div className="tone-no-scrollbar max-w-full overflow-x-auto">
                      <ToneSegmentedControl<PromptPreset>
                        ariaLabel={t("提示词预设", "Prompt presets")}
                        size="sm"
                        value={promptPreset}
                        onChange={setPromptPreset}
                        options={PROMPT_PRESETS.map((preset) => ({
                          value: preset,
                          label: promptTemplates[preset].label,
                        }))}
                      />
                    </div>
                  </div>

                  <div className="relative overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    <ToneCopyButton
                      value={activePrompt.text}
                      variant="ghost"
                      size="icon-sm"
                      locale={locale}
                      className="absolute top-2.5 right-2.5 z-10 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                    />
                    <pre
                      id="ai-prompt-panel"
                      className="tone-no-scrollbar overflow-x-auto p-4 pr-12 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.75] whitespace-pre-wrap text-[var(--tone-ink)] sm:p-5 sm:pr-14"
                    >
                      {activePrompt.text}
                    </pre>
                  </div>
                </section>

                {/* 3. Unified Verify & Debug Tool (CLI + Browser Inspector combined) */}
                <section className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("验收与探针", "Verify & Inspect")}
                    </h2>
                    <ToneSegmentedControl<VerifyToolMode>
                      ariaLabel={t("切换验收工具", "Switch verification tool")}
                      size="sm"
                      value={verifyTool}
                      onChange={setVerifyTool}
                      options={[
                        { value: "cli", label: t("离线 CLI", "Offline CLI") },
                        { value: "inspector", label: t("浏览器探针", "Browser Inspector") },
                      ]}
                    />
                  </div>

                  {verifyTool === "cli" ? (
                    <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2">
                        <div className="tone-no-scrollbar max-w-full overflow-x-auto">
                          <ToneSegmentedControl<CliSnippetMode>
                            ariaLabel={t("CLI 常用命令", "CLI commands")}
                            size="sm"
                            value={cliMode}
                            onChange={setCliMode}
                            options={CLI_SNIPPET_MODES.map((mode) => ({
                              value: mode,
                              label: cliSnippets[mode].label,
                            }))}
                          />
                        </div>
                        <div className="flex shrink-0 items-center gap-0.5">
                          <SiteCopyButton text={activeCli.code} locale={locale} />
                          <a
                            href={toneCliUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t("查看 tone.mjs", "Open tone.mjs")}
                            className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <ArrowUpRight
                              className="size-3.5"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </a>
                        </div>
                      </div>

                      <div className="space-y-1.5 px-4 py-3.5">
                        <div className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {activeCli.title}
                        </div>
                        <div className="flex min-w-0 items-baseline gap-3">
                          <span
                            aria-hidden="true"
                            className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)] select-none"
                          >
                            $
                          </span>
                          <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
                            {activeCli.code}
                          </code>
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-3 py-2">
                        <ToneSegmentedControl<InspectorInstallMode>
                          ariaLabel={t("探针加载方式", "Inspector loader")}
                          size="sm"
                          value={inspectorMode}
                          onChange={setInspectorMode}
                          options={INSPECTOR_MODES.map((mode) => ({
                            value: mode,
                            label: (
                              <span className="font-mono">{inspectorSnippets[mode].label}</span>
                            ),
                          }))}
                        />
                        <div className="flex shrink-0 items-center gap-0.5">
                          <SiteCopyButton text={activeInspector.code} locale={locale} />
                          <a
                            href={inspectorUrl}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t("查看 tone-inspector.js", "Open tone-inspector.js")}
                            className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <ArrowUpRight
                              className="size-3.5"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </a>
                        </div>
                      </div>

                      <div className="space-y-1.5 px-4 py-3.5">
                        <div className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {t(
                            "tone-inspector.js · {length} 条实机视觉卫士",
                            "tone-inspector.js · {length} live visual guards",
                            { length: TONE_VISUAL_AUDIT_RULES_CATALOG.length }
                          )}
                        </div>
                        <div className="flex min-w-0 items-baseline gap-3">
                          {activeInspector.prefix ? (
                            <span
                              aria-hidden="true"
                              className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)] select-none"
                            >
                              {activeInspector.prefix}
                            </span>
                          ) : null}
                          <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
                            {activeInspector.code}
                          </code>
                        </div>
                      </div>
                    </div>
                  )}
                </section>

                {/* 4. Progressive Retrieval Funnel */}
                <section className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("四层渐进检索", "4-Layer Progressive Retrieval")}
                    </h2>
                    <a
                      href={retrievalMapUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>retrieval-map.json</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </a>
                  </div>

                  <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                    {progressiveLayers.map((layer) => (
                      <li
                        key={layer.key}
                        className="flex min-w-0 items-center justify-between gap-3 px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                          <div className="flex shrink-0 items-baseline gap-2.5 sm:w-44">
                            <span className="tone-tabular inline-flex min-w-[24px] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
                              {layer.level}
                            </span>
                            <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium whitespace-nowrap text-[var(--tone-ink)]">
                              {layer.title}
                            </span>
                            <span className="tone-tabular font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:hidden">
                              {layer.budget}
                            </span>
                          </div>

                          <div className="flex min-w-0 flex-1 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                            <code className="min-w-0 truncate font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
                              {layer.pathLabel}
                            </code>
                            {layer.secondaryLink ? (
                              <a
                                href={layer.secondaryLink.url}
                                target="_blank"
                                rel="noreferrer"
                                className="tone-focus inline-flex items-center gap-0.5 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                              >
                                <span>{layer.secondaryLink.label}</span>
                                <ArrowUpRight
                                  className="size-3"
                                  strokeWidth={1.5}
                                  absoluteStrokeWidth
                                />
                              </a>
                            ) : null}
                          </div>
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5">
                          <span className="tone-tabular hidden shrink-0 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] sm:inline">
                            {layer.budget}
                          </span>
                          <div className="flex shrink-0 items-center gap-0.5">
                            <SiteCopyButton text={layer.copyUrl} locale={locale} />
                            <a
                              href={layer.openUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={t("打开 {level} {title}", "Open {level} {title}", {
                                level: layer.level,
                                title: layer.title,
                              })}
                              className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                            >
                              <ArrowUpRight
                                className="size-3.5"
                                strokeWidth={1.5}
                                absoluteStrokeWidth
                              />
                            </a>
                          </div>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>
            ) : activeTab === "genui" ? (
              <React.Suspense fallback={<AiSdkDemosFallback locale={locale} />}>
                <LazyAiSdkDemos locale={locale} origin={origin} />
              </React.Suspense>
            ) : (
              <div className="space-y-12">
                {/* 1. Categorized Static Endpoints */}
                <section className="min-w-0 space-y-4">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("静态端点", "Static Endpoints")}
                    </h2>
                    <Link
                      to={getLocalizedComparisonsRoute(locale)}
                      className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] text-[length:calc(13.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>{t("双赛道客观横向对比", "Objective Comparisons")}</span>
                      <ArrowRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </Link>
                  </div>

                  <div className="tone-no-scrollbar max-w-full overflow-x-auto">
                    <ToneSegmentedControl<EndpointCategory>
                      ariaLabel={t("筛选端点分类", "Filter endpoint category")}
                      size="sm"
                      value={endpointCategory}
                      onChange={setEndpointCategory}
                      options={ENDPOINT_CATEGORIES.map((category) => ({
                        value: category,
                        label: endpointCategoryLabels[category],
                      }))}
                    />
                  </div>

                  <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                    {visibleEndpoints.map((ep) => (
                      <li
                        key={ep.key}
                        className="flex min-w-0 items-center justify-between gap-3 px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                      >
                        <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                          <span className="shrink-0 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] sm:w-52">
                            {ep.title}
                          </span>
                          <code className="min-w-0 flex-1 truncate font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                            {ep.path}
                          </code>
                        </div>

                        <div className="flex shrink-0 items-center gap-0.5">
                          <SiteCopyButton text={ep.url} locale={locale} />
                          <a
                            href={ep.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={t("打开 {title}", "Open {title}", { title: ep.title })}
                            className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                          >
                            <ArrowUpRight
                              className="size-3.5"
                              strokeWidth={1.5}
                              absoluteStrokeWidth
                            />
                          </a>
                        </div>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* 2. Native Tokens — Direct Static File URLs */}
                <section className="min-w-0 space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("原生端变量", "Native Tokens")}
                    </h2>

                    <div className="tone-no-scrollbar max-w-full overflow-x-auto">
                      <ToneSegmentedControl<NativePlatform>
                        ariaLabel={t("原生平台", "Native platform")}
                        size="sm"
                        value={nativePlatform}
                        onChange={setNativePlatform}
                        options={(
                          [
                            "swiftui",
                            "compose",
                            "flutter",
                            "react-native",
                            "arkui",
                            "wxss",
                          ] as const
                        ).map((platform) => ({
                          value: platform,
                          label: nativeBridges[platform].label,
                        }))}
                      />
                    </div>
                  </div>

                  <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                      <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                        {activeNative.file} · {activeNative.meta}
                      </span>
                      <div className="flex items-center gap-0.5">
                        <SiteCopyButton text={activeNative.url} locale={locale} />
                        <a
                          href={activeNative.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={t("查看 {file}", "Open {file}", { file: activeNative.file })}
                          className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <ArrowUpRight
                            className="size-3.5"
                            strokeWidth={1.5}
                            absoluteStrokeWidth
                          />
                        </a>
                      </div>
                    </div>

                    <div className="flex min-w-0 items-baseline px-4 py-3.5">
                      <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                        {activeNative.url}
                      </code>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-4 py-3 text-[length:calc(13px*var(--tone-font-scale,1))]">
                      <div className="flex min-w-0 flex-wrap items-baseline gap-x-2.5 gap-y-0.5">
                        <span className="font-medium text-[var(--tone-ink)]">
                          {activeNative.pkgSummary}
                        </span>
                        <code className="font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                          {activeNative.pkgName}
                        </code>
                      </div>
                      <a
                        href={activeNative.pkgUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] font-mono text-[length:calc(12.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                      >
                        <span>{t("查看仓库包", "Open package")}</span>
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </a>
                    </div>
                  </div>
                </section>
              </div>
            )}
          </div>
        </div>
      </section>
    </main>
  );
}
