import { ToneCopyButton } from "@registry/systems/brands/tone/modules/ui/copy-button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { useRouterState } from "@tanstack/react-router";
import {
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
  type Locale,
} from "@tonenote/core";
import { ArrowUpRight } from "lucide-react";
import * as React from "react";
import { AiProgressiveStage } from "@/components/site/ai-progressive-stage";
import { SiteCopyButton } from "@/components/site/code";
import { column } from "@/components/site/frame";
import { useLocaleCopy } from "@/lib/i18n";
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
      <div className="tone-skeleton h-28 w-full rounded-[var(--tone-radius-lg)]" />
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="tone-skeleton h-72 w-full rounded-[var(--tone-radius-lg)]" />
        <div className="tone-skeleton h-72 w-full rounded-[var(--tone-radius-lg)]" />
      </div>
    </section>
  );
}

const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";
const GITHUB_PACKAGES_URL = "https://github.com/realchendahuang/tonenote/tree/main/packages";
const SKILL_SCRIPT_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

type AiPageTab = "quickstart" | "genui" | "api";
type InstallMode = "npx" | "curl";
type PromptPreset = "align" | "build" | "review";
type EndpointCategory = "progressive" | "guides" | "genui" | "packages" | "all";
type NativePlatform = "swiftui" | "compose" | "flutter" | "react-native" | "arkui" | "wxss";

const PROMPT_PRESETS: readonly PromptPreset[] = ["align", "build", "review"];
const ENDPOINT_CATEGORIES: readonly EndpointCategory[] = [
  "progressive",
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
  const searchStr = useRouterState({ select: (s) => s.location.searchStr });

  const urlTab = React.useMemo(
    () => parseAiPageTab(new URLSearchParams(searchStr).get("tab")),
    [searchStr]
  );

  const [activeTab, setActiveTab] = React.useState<AiPageTab>(urlTab);
  const [installMode, setInstallMode] = React.useState<InstallMode>("npx");
  const [promptPreset, setPromptPreset] = React.useState<PromptPreset>("align");
  const [endpointCategory, setEndpointCategory] = React.useState<EndpointCategory>("progressive");
  const [nativePlatform, setNativePlatform] = React.useState<NativePlatform>("swiftui");
  const [origin, setOrigin] = React.useState(CANONICAL_SITE_ORIGIN);

  React.useEffect(() => {
    setActiveTab(urlTab);
  }, [urlTab]);

  React.useEffect(() => {
    document.title = t("给 AI 用 ｜ Tone UI", "For AI — Tone UI");
  }, [t]);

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

  const llmsTxtUrl = `${origin}/llms.txt`;
  const llmsFullTxtUrl = `${origin}/llms-full.txt`;
  const toneLlmsUrl = `${origin}/r/tone/llms.txt`;
  const principlesUrl = `${origin}/r/tone/principles.json`;
  const contractsUrl = `${origin}/r/tone/contracts.json`;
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
  const intentsUrl = `${origin}/r/tone/index/intents.md`;
  const coreTokensUrl = `${origin}/r/tone/tokens/core.md`;
  const recipesIndexUrl = `${origin}/r/tone/recipes/index.md`;
  const retrievalMapUrl = `${origin}/r/tone/retrieval-map.json`;
  const slugIndexUrl = `${origin}/r/tone/slug-index.json`;
  const inspectorUrl = `${origin}/packs/tone/tone-inspector.js`;
  const toneCssUrl = `${origin}/packs/tone/tone.css`;
  const skillUrl = `${origin}/packs/tone/SKILL.md`;
  const toneCliUrl = `${origin}/.well-known/skills/tone-ui/scripts/tone.mjs`;
  const tokensUrl = `${origin}/packs/tone/tokens.css`;
  const designUrl = `${origin}/packs/tone/DESIGN.md`;
  const registryUrl = `${origin}/r/tone/registry.json`;
  const wellKnownUrl = `${origin}/.well-known/skills/index.json`;
  const auditRulesUrl = `${origin}/r/tone/audit-rules.json`;

  const installOptions: Record<InstallMode, { label: string; code: string; openUrl: string }> = {
    npx: {
      label: "npx skills",
      code: "npx skills add realchendahuang/tonenote",
      openUrl: wellKnownUrl,
    },
    curl: {
      label: "curl",
      code: `curl -fsSL ${installShUrl} | sh`,
      openUrl: installShUrl,
    },
  };
  const activeInstall = installOptions[installMode];

  const promptTemplates: Record<PromptPreset, { label: string; text: string }> = {
    align: {
      label: t("对齐项目", "Align"),
      text: t(
        [
          "请用 Tone UI 渐进披露协议对齐当前项目（每轮只拉所需卡，禁止整包读取 tokens.css / docs/）：",
          "1. 读 L0 入口：{startUrl}",
          "2. 跑闭环：{SKILL_SCRIPT_PREFIX} guide align workdir && {SKILL_SCRIPT_PREFIX} scan src/ --write-plan",
          "3. 改完验收：{SKILL_SCRIPT_PREFIX} audit src/ --align && {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --motion",
        ].join("\n"),
        [
          "Align this project to Tone UI using progressive disclosure (never dump tokens.css or docs/):",
          "1. Read L0 router: {startUrl}",
          "2. Pull guide & plan: {SKILL_SCRIPT_PREFIX} guide align workdir && {SKILL_SCRIPT_PREFIX} scan src/ --write-plan",
          "3. Gate before finish: {SKILL_SCRIPT_PREFIX} audit src/ --align && {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --motion",
        ].join("\n"),
        { startUrl, SKILL_SCRIPT_PREFIX }
      ),
    },
    build: {
      label: t("新建界面", "Build"),
      text: t(
        [
          "请按 Tone UI 渐进披露构建新界面（单轮 <= 4 张组件卡 / <= 10 KB）：",
          "1. 读 L0 路由：{startUrl}",
          "2. 拉配方与组件卡：{SKILL_SCRIPT_PREFIX} recipe dashboard && {SKILL_SCRIPT_PREFIX} api button card input",
          "3. 交付前执行：{SKILL_SCRIPT_PREFIX} audit src/ --align && {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --motion",
        ].join("\n"),
        [
          "Build this screen with Tone UI progressive disclosure (<= 4 API cards / <= 10 KB per turn):",
          "1. Read L0 router: {startUrl}",
          "2. Fetch recipe & APIs: {SKILL_SCRIPT_PREFIX} recipe dashboard && {SKILL_SCRIPT_PREFIX} api button card input",
          "3. Gate before finish: {SKILL_SCRIPT_PREFIX} audit src/ --align && {SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --motion",
        ].join("\n"),
        { startUrl, SKILL_SCRIPT_PREFIX }
      ),
    },
    review: {
      label: t("独立盲审", "Blind Review"),
      text: t(
        [
          "请按物理隔离协议只读盲审（不改源码；主代理只读派发协议，不预读评分细则）：",
          "1. 主代理：{SKILL_SCRIPT_PREFIX} guide review-dispatch",
          "2. 视觉评审子代理：{SKILL_SCRIPT_PREFIX} guide critic --role reviewer",
          "3. 免装单文件快速审图：{reviewUrl}",
        ].join("\n"),
        [
          "Run a read-only isolated review (no source edits; author reads dispatch only):",
          "1. Author: {SKILL_SCRIPT_PREFIX} guide review-dispatch",
          "2. Visual critic: {SKILL_SCRIPT_PREFIX} guide critic --role reviewer",
          "3. Zero-install standalone review: {reviewUrl}",
        ].join("\n"),
        { SKILL_SCRIPT_PREFIX, reviewUrl }
      ),
    },
  };
  const activePrompt = promptTemplates[promptPreset];

  const verifyCommands: readonly {
    readonly key: string;
    readonly label: string;
    readonly note?: string;
    readonly code: string;
    readonly prefix: string | null;
  }[] = [
    {
      key: "scan",
      label: t("扫描计划", "Scan plan"),
      code: `${SKILL_SCRIPT_PREFIX} scan src/ --write-plan`,
      prefix: "$",
    },
    {
      key: "fix",
      label: t("自动修复", "Auto-fix"),
      note: t("写入文件 · 需确认", "Writes files · confirm"),
      code: `${SKILL_SCRIPT_PREFIX} fix src/ --write`,
      prefix: "$",
    },
    {
      key: "audit",
      label: t("静态审计", "Static audit"),
      code: `${SKILL_SCRIPT_PREFIX} audit src/ --align --receipt`,
      prefix: "$",
    },
    {
      key: "init-gate",
      label: t("写入门禁", "Init gate"),
      note: t("写入文件 · 需确认", "Writes files · confirm"),
      code: `${SKILL_SCRIPT_PREFIX} init --gate`,
      prefix: "$",
    },
    {
      key: "verify",
      label: t("真机验收", "CDP verify"),
      code: `${SKILL_SCRIPT_PREFIX} verify http://localhost:3000 --motion`,
      prefix: "$",
    },
    {
      key: "inspector",
      label: t("实时探针", "Inspector"),
      code: `<script src="${inspectorUrl}" defer></script>`,
      prefix: null,
    },
  ];

  const endpoints: readonly EndpointItem[] = [
    {
      key: "skill",
      category: "progressive",
      title: t("极简 Skill 宪章 (<= 4.5 KB)", "Slim Skill Charter (<= 4.5 KB)"),
      path: "/packs/tone/SKILL.md",
      url: skillUrl,
    },
    {
      key: "start",
      category: "progressive",
      title: t("L0 总入口路由 (<= 2.5 KB)", "L0 Start Router (<= 2.5 KB)"),
      path: "/r/tone/start.md",
      url: startUrl,
    },
    {
      key: "lite",
      category: "progressive",
      title: t("L0 轻量保底 (<= 4 KB)", "L0 Lite Golden-15 (<= 4 KB)"),
      path: "/r/tone/lite.md",
      url: liteUrl,
    },
    {
      key: "llms",
      category: "progressive",
      title: t("站点总索引 (llms.txt)", "Site Index (llms.txt)"),
      path: "/llms.txt",
      url: llmsTxtUrl,
    },
    {
      key: "llms-full",
      category: "progressive",
      title: t("展开索引 (llms-full.txt)", "Expanded Index (llms-full.txt)"),
      path: "/llms-full.txt",
      url: llmsFullTxtUrl,
    },
    {
      key: "tone-llms",
      category: "progressive",
      title: t("组件与架构目录", "Component & Arch Directory"),
      path: "/r/tone/llms.txt",
      url: toneLlmsUrl,
    },
    {
      key: "intents",
      category: "progressive",
      title: t("L1 意图组件路由", "L1 Intent Router"),
      path: "/r/tone/index/intents.md",
      url: intentsUrl,
    },
    {
      key: "core-tokens",
      category: "progressive",
      title: t("L1 核心语义变量", "L1 Core Tokens"),
      path: "/r/tone/tokens/core.md",
      url: coreTokensUrl,
    },
    {
      key: "recipes-index",
      category: "progressive",
      title: t("L1 黄金页面配方", "L1 Recipes Index"),
      path: "/r/tone/recipes/index.md",
      url: recipesIndexUrl,
    },
    {
      key: "api-sample",
      category: "progressive",
      title: t("L2 组件 API 卡 (<= 3.5 KB)", "L2 Component API Card (<= 3.5 KB)"),
      path: "/r/tone/api/button.md",
      url: `${origin}/r/tone/api/button.md`,
    },
    {
      key: "retrieval-map",
      category: "progressive",
      title: t("渐进检索索引", "Retrieval Map"),
      path: "/r/tone/retrieval-map.json",
      url: retrievalMapUrl,
    },
    {
      key: "slug-index",
      category: "progressive",
      title: t("轻量组件检索表", "Compact Slug Index"),
      path: "/r/tone/slug-index.json",
      url: slugIndexUrl,
    },
    {
      key: "tone-cli",
      category: "progressive",
      title: t("离线 Skill CLI (tone.mjs)", "Offline Skill CLI (tone.mjs)"),
      path: "/.well-known/skills/tone-ui/scripts/tone.mjs",
      url: toneCliUrl,
    },
    {
      key: "well-known",
      category: "progressive",
      title: t("Skill 列表（含 SHA-256）", "Skill Index (with SHA-256)"),
      path: "/.well-known/skills/index.json",
      url: wellKnownUrl,
    },
    {
      key: "guide-align",
      category: "guides",
      title: t("对齐协议指南", "Alignment Guide"),
      path: "/r/tone/guides/align.md",
      url: alignGuideUrl,
    },
    {
      key: "guide-workdir",
      category: "guides",
      title: t(".tone/ 工作区隔离", ".tone/ Workspace Guide"),
      path: "/r/tone/guides/workdir.md",
      url: workdirGuideUrl,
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
      key: "review-md",
      category: "guides",
      title: t("免装通用评审单文件", "Standalone Review Skill"),
      path: "/skill/review.md",
      url: reviewUrl,
    },
    {
      key: "audit-rules",
      category: "guides",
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
      key: "principles",
      category: "guides",
      title: t("设计原则映射 (P0/P1)", "Design Principles (P0/P1)"),
      path: "/r/tone/principles.json",
      url: principlesUrl,
    },
    {
      key: "browser-inspector",
      category: "guides",
      title: t("浏览器实时探针", "Browser Inspector"),
      path: "/packs/tone/tone-inspector.js",
      url: inspectorUrl,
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
      key: "contracts",
      category: "packages",
      title: t("统一 DOM 契约 v1", "DOM Contracts v1"),
      path: "/r/tone/contracts.json",
      url: contractsUrl,
    },
    {
      key: "tone-css",
      category: "packages",
      title: t("纯 CSS 配方", "Pure CSS Core"),
      path: "/packs/tone/tone.css",
      url: toneCssUrl,
    },
    {
      key: "tokens",
      category: "packages",
      title: t("样式变量（L3 · 请用 --out）", "CSS Tokens (L3 · use --out)"),
      path: "/packs/tone/tokens.css",
      url: tokensUrl,
    },
    {
      key: "design",
      category: "packages",
      title: t("完整设计规范（L3）", "Full Design Guide (L3)"),
      path: "/packs/tone/DESIGN.md",
      url: designUrl,
    },
    {
      key: "vanilla-js",
      category: "packages",
      title: t("原生 JS 运行时", "Vanilla JS Runtime"),
      path: "/packs/tone/tone-vanilla.js",
      url: `${origin}/packs/tone/tone-vanilla.js`,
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
      key: "github",
      category: "packages",
      title: t("GitHub 源码", "GitHub"),
      path: "realchendahuang/tonenote",
      url: GITHUB_SOURCE_URL,
    },
  ];

  const endpointCategoryLabels: Record<EndpointCategory, string> = {
    progressive: t("渐进入口", "Progressive"),
    guides: t("指南与门禁", "Guides & Audit"),
    genui: t("GenUI 协议", "GenUI"),
    packages: t("样式与包", "Packages"),
    all: t("全部 ({length})", "All ({length})", { length: endpoints.length }),
  };

  const visibleEndpoints =
    endpointCategory === "all"
      ? endpoints
      : endpoints.filter((ep) => ep.category === endpointCategory);

  const nativeBridges: Record<
    NativePlatform,
    { label: string; file: string; url: string; pkgName: string; pkgUrl: string }
  > = {
    swiftui: {
      label: "SwiftUI",
      file: "ToneTokens.swift",
      url: `${origin}/r/tone/native/ToneTokens.swift`,
      pkgName: "packages/native-swift",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-swift`,
    },
    compose: {
      label: "Compose",
      file: "ToneTheme.kt",
      url: `${origin}/r/tone/native/ToneTheme.kt`,
      pkgName: "packages/native-kotlin",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-kotlin`,
    },
    flutter: {
      label: "Flutter",
      file: "ToneTokens.dart",
      url: `${origin}/r/tone/native/ToneTokens.dart`,
      pkgName: "packages/core/src/export-native/flutter.ts",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/flutter.ts`,
    },
    "react-native": {
      label: "React Native",
      file: "ToneTokens.rn.ts",
      url: `${origin}/r/tone/native/ToneTokens.rn.ts`,
      pkgName: "packages/core/src/export-native/react-native.ts",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/react-native.ts`,
    },
    arkui: {
      label: t("鸿蒙 ArkUI", "ArkUI"),
      file: "ToneTokens.ets",
      url: `${origin}/r/tone/native/ToneTokens.ets`,
      pkgName: "packages/core/src/export-native/arkui.ts",
      pkgUrl: `${GITHUB_PACKAGES_URL}/core/src/export-native/arkui.ts`,
    },
    wxss: {
      label: t("小程序", "WXSS"),
      file: "tone.wxss",
      url: `${origin}/r/tone/native/tone.wxss`,
      pkgName: "packages/native-miniprogram",
      pkgUrl: `${GITHUB_PACKAGES_URL}/native-miniprogram`,
    },
  };
  const activeNative = nativeBridges[nativePlatform];

  return (
    <main className="tone-vt-main flex-1 bg-[var(--tone-bg)] text-[var(--tone-ink)]">
      {/* ── Header: Quiet Centered Title + Single Top Switcher ── */}
      <header className="w-full">
        <div className={`${column} pt-12 pb-6 sm:px-4 sm:pt-16 sm:pb-8`}>
          <div className="mx-auto flex max-w-[820px] flex-col items-center gap-6 text-center">
            <h1 className="tone-display-heading text-[length:calc(32px*var(--tone-font-scale,1))] text-[var(--tone-ink)] sm:text-[length:calc(44px*var(--tone-font-scale,1))]">
              {t("给 AI 用", "For AI")}
            </h1>

            <div className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto pe-6 sm:[mask-image:none] sm:pe-0">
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
      </header>

      {/* ── Active Stage ── */}
      <div className="w-full">
        <div className={`${column} pt-4 pb-16 sm:px-4 sm:pt-6 sm:pb-24`}>
          {activeTab === "quickstart" ? (
            <div className="space-y-14 sm:space-y-16">
              {/* §1 Action Strip: One-Line Install + Slim Prompt Presets */}
              <section className="mx-auto max-w-[820px] min-w-0 space-y-6">
                {/* Single Flat Install Bar */}
                <div className="space-y-3">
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
                      ]}
                    />
                  </div>

                  <div className="flex min-w-0 items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
                    <div className="flex min-w-0 flex-1 items-baseline gap-3">
                      <span
                        aria-hidden="true"
                        className="font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-faint)] select-none"
                      >
                        $
                      </span>
                      <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.6] break-words whitespace-pre-wrap text-[var(--tone-ink)]">
                        {activeInstall.code}
                      </code>
                    </div>

                    <div className="flex shrink-0 items-center gap-0.5">
                      <SiteCopyButton text={activeInstall.code} locale={locale} />
                      <a
                        href={activeInstall.openUrl}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t("打开源文件", "Open source file")}
                        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </a>
                    </div>
                  </div>
                </div>

                {/* Slim Prompt Presets (3-4 lines each) */}
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("提示词预设", "Prompts")}
                    </h2>
                    <div className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto pe-6 sm:[mask-image:none] sm:pe-0">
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

                  <div className="flex min-w-0 items-start gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    <pre
                      id="ai-prompt-panel"
                      className="min-w-0 flex-1 p-4 pe-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.75] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:p-5 sm:pe-2 sm:text-[length:calc(13.5px*var(--tone-font-scale,1))]"
                    >
                      {activePrompt.text}
                    </pre>
                    <ToneCopyButton
                      value={activePrompt.text}
                      variant="ghost"
                      size="icon-sm"
                      locale={locale}
                      className="tone-touch-target me-2.5 mt-2.5 shrink-0 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)] sm:me-3 sm:mt-3"
                    />
                  </div>
                </div>
              </section>

              {/* §2 Centerpiece Interactive Stage: Progressive Disclosure */}
              <div className="mx-auto max-w-[1080px]">
                <AiProgressiveStage locale={locale} origin={origin} />
              </div>

              {/* §3 Compact Verification Strip (Zero Nested Controls) */}
              <section className="mx-auto max-w-[820px] min-w-0 space-y-3">
                <div className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                      {t("验收与探针", "Verify & Inspect")}
                    </h2>
                    <a
                      href={toneCliUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-touch-target tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-sm)] px-1 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span>tone.mjs</span>
                      <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                    </a>
                  </div>
                  <p className="text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55] text-[var(--tone-ink-muted)]">
                    {t(
                      "tone.mjs 负责渐进查卡与静态/CDP 门禁；@tonenote/cli（tonenote）负责项目初始化、安装组件与 GenUI。",
                      "tone.mjs handles progressive API lookup and static/CDP gates; @tonenote/cli (tonenote) handles project init, add, and GenUI."
                    )}
                  </p>
                </div>

                <ul className="divide-y divide-[var(--tone-border-subtle)] border-y border-[var(--tone-border-subtle)]">
                  {verifyCommands.map((item) => (
                    <li
                      key={item.key}
                      className="flex min-w-0 items-center justify-between gap-3 px-2 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      <div className="flex min-w-0 flex-1 flex-col gap-1 sm:flex-row sm:items-baseline sm:gap-4">
                        <div className="flex shrink-0 flex-wrap items-baseline gap-x-2 gap-y-0.5 sm:w-32 sm:flex-col">
                          <span className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
                            {item.label}
                          </span>
                          {item.note ? (
                            <span className="text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                              {item.note}
                            </span>
                          ) : null}
                        </div>
                        <code className="min-w-0 flex-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] leading-[1.55] [overflow-wrap:anywhere] text-[var(--tone-ink-secondary)]">
                          {item.prefix ? `${item.prefix} ` : ""}
                          {item.code}
                        </code>
                      </div>

                      <div className="shrink-0">
                        <SiteCopyButton text={item.code} locale={locale} />
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          ) : activeTab === "genui" ? (
            <div className="mx-auto max-w-[1120px]">
              <React.Suspense fallback={<AiSdkDemosFallback locale={locale} />}>
                <LazyAiSdkDemos locale={locale} origin={origin} />
              </React.Suspense>
            </div>
          ) : (
            <div className="mx-auto max-w-[880px] space-y-12">
              {/* 1. Categorized Static Endpoints (Ordered L0 -> L1 -> L2 -> Runtime) */}
              <section className="min-w-0 space-y-4">
                <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                  {t("静态端点", "Static Endpoints")}
                </h2>

                <div className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto pe-6 md:[mask-image:none] md:pe-0">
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
                        <span className="shrink-0 text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)] sm:w-56">
                          {ep.title}
                        </span>
                        <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.5] [overflow-wrap:anywhere] text-[var(--tone-ink-muted)]">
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

              {/* 2. Flat 6-Platform Native Token Bridge */}
              <section className="min-w-0 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-[length:calc(18px*var(--tone-font-scale,1))] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                    {t("原生端变量", "Native Tokens")}
                  </h2>

                  <div className="tone-no-scrollbar tone-scroll-fade-r max-w-full overflow-x-auto pe-6 md:[mask-image:none] md:pe-0">
                    <ToneSegmentedControl<NativePlatform>
                      ariaLabel={t("原生平台", "Native platform")}
                      size="sm"
                      value={nativePlatform}
                      onChange={setNativePlatform}
                      options={(
                        ["swiftui", "compose", "flutter", "react-native", "arkui", "wxss"] as const
                      ).map((platform) => ({
                        value: platform,
                        label: nativeBridges[platform].label,
                      }))}
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <code className="min-w-0 flex-1 font-mono text-[length:calc(13.5px*var(--tone-font-scale,1))] leading-[1.5] [overflow-wrap:anywhere] text-[var(--tone-ink)]">
                      {activeNative.url}
                    </code>
                    <div className="flex shrink-0 items-center gap-0.5">
                      <SiteCopyButton text={activeNative.url} locale={locale} />
                      <a
                        href={activeNative.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={t("查看 {file}", "Open {file}", { file: activeNative.file })}
                        className="tone-touch-target tone-focus tone-pressable tone-press-icon inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        <ArrowUpRight className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                      </a>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                    <code className="font-mono">{activeNative.pkgName}</code>
                    <a
                      href={activeNative.pkgUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-touch-target tone-focus inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-sm)] py-0.5 font-mono font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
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
    </main>
  );
}
