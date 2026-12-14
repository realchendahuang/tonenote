import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import { useToneMotionTransition } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { TONE_UI_VERSION } from "@tonenote/core";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { AiSdkDemos } from "@/components/site/ai-sdk-demos";
import { SiteCopyButton } from "@/components/site/code";
import { FrameSection, column } from "@/components/site/frame";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;
const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";
const SKILL_SCRIPT_PREFIX = "node ~/.agents/skills/tone-ui/scripts/tone.mjs";

type ConnectMode = "skill" | "mcp" | "prompt";
type SkillInstallMethod = "curl" | "skills" | "cli";
type NativePlatform = "swiftui" | "compose" | "wxss";

const CONNECT_MODES: readonly ConnectMode[] = ["skill", "mcp", "prompt"];

export function AiPage() {
  const { locale, cjkEnabled, setCjkEnabled } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";

  const [connectMode, setConnectMode] = React.useState<ConnectMode>("skill");
  const [installMethod, setInstallMethod] = React.useState<SkillInstallMethod>("curl");
  const [nativePlatform, setNativePlatform] = React.useState<NativePlatform>("swiftui");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const copyTimerRef = React.useRef<number | null>(null);
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();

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
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";
  const skillUrl = `${origin}/packs/tone/SKILL.md${cjkQuery}`;
  const tokensUrl = `${origin}/packs/tone/tokens.css${cjkQuery}`;
  const designUrl = `${origin}/packs/tone/DESIGN.md${cjkQuery}`;
  const llmsUrl = `${origin}/r/tone/llms.txt`;
  const registryUrl = `${origin}/r/tone/registry.json`;
  const wellKnownUrl = `${origin}/.well-known/skills/index.json`;
  const auditRulesUrl = `${origin}/api/audit/rules`;
  const mcpUrl = `${origin}/mcp`;

  const installCommands: Record<SkillInstallMethod, string> = {
    curl: `curl -fsSL ${origin}/skill/install.sh | sh`,
    skills: `npx skills add ${origin}`,
    cli: `npx @tonenote/cli skill install --global${cjkEnabled ? " --cjk" : ""}`,
  };
  const activeInstallCommand = installCommands[installMethod];

  const skillWorkflow = [
    {
      key: "sync",
      label: isZh ? "同步更新" : "Update",
      args: cjkEnabled ? "sync --cjk" : "sync",
      fullCmd: `${SKILL_SCRIPT_PREFIX} ${cjkEnabled ? "sync --cjk" : "sync"}`,
    },
    {
      key: "doc",
      label: isZh ? "查组件" : "Inspect",
      args: "doc button dialog shells",
      fullCmd: `${SKILL_SCRIPT_PREFIX} doc button dialog shells`,
    },
    {
      key: "audit",
      label: isZh ? "代码检查" : "Check",
      args: "audit src/",
      fullCmd: `${SKILL_SCRIPT_PREFIX} audit src/`,
    },
  ] as const;

  const agentPrompt = isZh
    ? [
        "请用 Tone UI 写这个界面，按下面 3 步来：",
        "",
        "1. 先读设计规范",
        `   ${skillUrl}`,
        "",
        "2. 引入基础样式",
        `   ${tokensUrl}`,
        "",
        "3. 从组件目录按需查 Props 和源码，写完用 POST /api/audit 检查一遍",
        `   ${llmsUrl}`,
      ].join("\n")
    : [
        "Build this interface with Tone UI in 3 steps:",
        "",
        "1. Read the design guidelines",
        `   ${skillUrl}`,
        "",
        "2. Import the base CSS tokens",
        `   ${tokensUrl}`,
        "",
        "3. Look up components for exact props and source, then check with POST /api/audit",
        `   ${llmsUrl}`,
      ].join("\n");

  const mcpSnippet = JSON.stringify(
    {
      mcpServers: {
        tonenote: {
          url: mcpUrl,
        },
      },
    },
    null,
    2
  );

  const mcpTools = [
    { name: "search_components", desc: isZh ? "找组件" : "Search components" },
    { name: "get_component_spec", desc: isZh ? "查组件源码" : "Component source" },
    { name: "get_tone_catalog", desc: isZh ? "查生成式目录" : "Generative catalog" },
    { name: "get_design_tokens", desc: isZh ? "查样式变量" : "CSS tokens" },
    { name: "audit_ui_compliance", desc: isZh ? "检查代码" : "Check UI" },
    { name: "get_system_skill", desc: isZh ? "读使用规范" : "Guidelines" },
    { name: "get_system_file", desc: isZh ? "读文档" : "Docs" },
  ] as const;

  const endpoints = [
    {
      key: "skill",
      title: isZh ? "Skill 说明" : "Agent Skill",
      path: `/packs/tone/SKILL.md${cjkQuery}`,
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
      path: `/packs/tone/tokens.css${cjkQuery}`,
      url: tokensUrl,
    },
    {
      key: "tone-css",
      title: isZh ? "纯 CSS 配方" : "Pure CSS Core",
      path: `/packs/tone/tone.css${cjkQuery}`,
      url: `${origin}/packs/tone/tone.css${cjkQuery}`,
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
      path: `/packs/tone/DESIGN.md${cjkQuery}`,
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
      key: "audit",
      title: isZh ? "代码检查接口" : "Audit API",
      path: "POST /api/audit",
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
    { label: string; meta: string; file: string; url: string; cmd: string }
  > = {
    swiftui: {
      label: "SwiftUI",
      meta: "iOS 26",
      file: "ToneTokens.swift",
      url: `${origin}/r/tone/native/ToneTokens.swift`,
      cmd: `curl -fsSLO ${origin}/r/tone/native/ToneTokens.swift`,
    },
    compose: {
      label: "Jetpack Compose",
      meta: "Android",
      file: "ToneTheme.kt",
      url: `${origin}/r/tone/native/ToneTheme.kt`,
      cmd: `curl -fsSLO ${origin}/r/tone/native/ToneTheme.kt`,
    },
    wxss: {
      label: isZh ? "微信小程序" : "Mini Program",
      meta: "WXSS",
      file: "tone.wxss",
      url: `${origin}/r/tone/native/tone.wxss`,
      cmd: `curl -fsSLO ${origin}/r/tone/native/tone.wxss`,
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

  const handleModeKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>, idx: number) => {
    let nextIdx: number | null = null;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % CONNECT_MODES.length;
    else if (e.key === "ArrowLeft")
      nextIdx = (idx - 1 + CONNECT_MODES.length) % CONNECT_MODES.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = CONNECT_MODES.length - 1;
    if (nextIdx === null) return;
    e.preventDefault();
    const nextMode = CONNECT_MODES[nextIdx]!;
    setConnectMode(nextMode);
    document.getElementById(`ai-tab-${nextMode}`)?.focus();
  };

  const modeLabels: Record<ConnectMode, string> = {
    skill: "Skill",
    mcp: "MCP",
    prompt: isZh ? "提示词" : "Prompt",
  };

  return (
    <main className="tone-vt-main">
      {/* ── Band 1: Centered Calm Title + Unified Single-Focus Connect Stage ── */}
      <section className="relative w-full">
        <div
          className={`${column} bg-[var(--tone-bg)] px-6 pt-14 pb-16 sm:px-10 sm:pt-18 sm:pb-20`}
        >
          <div className="mx-auto max-w-[780px] text-center">
            <h1 className="tone-display-heading text-[32px] text-[var(--tone-ink)] sm:text-[44px]">
              {isZh ? "给 AI 用" : "For AI"}
            </h1>
          </div>

          <div className="mx-auto mt-10 max-w-[780px] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-specular-top),var(--tone-shadow-xs)] sm:mt-12">
            {/* Stage Rail: 3 Primary Modes + Quiet CJK Typography Switch */}
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] px-4 sm:px-6">
              <LayoutGroup id={`ai-connect-${groupId}`}>
                <div
                  role="tablist"
                  aria-label={isZh ? "接入方式" : "Integration method"}
                  className="-mb-px flex items-center gap-5 sm:gap-6"
                >
                  {CONNECT_MODES.map((mode, idx) => {
                    const active = connectMode === mode;
                    return (
                      <button
                        key={mode}
                        id={`ai-tab-${mode}`}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        aria-controls={`ai-panel-${mode}`}
                        tabIndex={active ? 0 : -1}
                        onClick={() => setConnectMode(mode)}
                        onKeyDown={(e) => handleModeKeyDown(e, idx)}
                        className={`tone-focus relative inline-flex h-12 cursor-pointer items-center text-[14px] whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] ${
                          active
                            ? "font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        <span>{modeLabels[mode]}</span>
                        {active ? (
                          <motion.span
                            layoutId="ai-connect-tab-line"
                            transition={pillTransition}
                            aria-hidden="true"
                            className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] rounded-full bg-[var(--tone-accent)]"
                          />
                        ) : null}
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>

              <button
                type="button"
                role="switch"
                aria-checked={cjkEnabled}
                onClick={() => setCjkEnabled(!cjkEnabled)}
                className="tone-touch-target tone-focus tone-pressable inline-flex h-8 shrink-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-2 text-[14px] whitespace-nowrap text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] sm:px-2.5"
              >
                <span
                  aria-hidden="true"
                  className={`size-2 rounded-full transition-colors duration-[var(--tone-dur-micro)] ${
                    cjkEnabled ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]"
                  }`}
                />
                <span className={cjkEnabled ? "font-medium text-[var(--tone-ink)]" : undefined}>
                  {isZh ? "中文排版" : "CJK"}
                </span>
              </button>
            </div>

            {/* Panel 1: Agent Skill */}
            {connectMode === "skill" && (
              <div id="ai-panel-skill" role="tabpanel" aria-labelledby="ai-tab-skill">
                <div className="p-4 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <LayoutGroup id={`ai-install-${groupId}`}>
                      <div
                        role="radiogroup"
                        aria-label={isZh ? "安装命令" : "Install command"}
                        className="inline-flex items-center gap-1"
                      >
                        {(
                          [
                            { id: "curl", label: "curl" },
                            { id: "skills", label: "skills" },
                            { id: "cli", label: "CLI" },
                          ] as const
                        ).map((tab) => {
                          const active = installMethod === tab.id;
                          return (
                            <button
                              key={tab.id}
                              type="button"
                              role="radio"
                              aria-checked={active}
                              onClick={() => setInstallMethod(tab.id)}
                              className={`tone-touch-target tone-focus tone-pressable relative inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 font-mono text-[13.5px] whitespace-nowrap ${
                                active
                                  ? "font-medium text-[var(--tone-ink)]"
                                  : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                              }`}
                            >
                              {active ? (
                                <motion.span
                                  layoutId="ai-install-method-pill"
                                  transition={pillTransition}
                                  style={{ borderRadius: 6 }}
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-stage)]"
                                />
                              ) : null}
                              <span className="relative z-10">{tab.label}</span>
                            </button>
                          );
                        })}
                      </div>
                    </LayoutGroup>

                    <ToneButton
                      variant="primary"
                      size="sm"
                      className="min-w-[82px]"
                      onClick={() => void handleCopy("install", activeInstallCommand)}
                    >
                      <span aria-hidden="true" className="icon-swap">
                        <Copy
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey !== "install"}
                        />
                        <Check
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey === "install"}
                        />
                      </span>
                      <span>
                        {copiedKey === "install" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </ToneButton>
                  </div>

                  <div className="mt-4 flex min-w-0 items-baseline gap-3 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-4 py-3.5">
                    <span
                      aria-hidden="true"
                      className="font-mono text-[14px] text-[var(--tone-ink-faint)] select-none"
                    >
                      $
                    </span>
                    <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[14px] leading-[1.6] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                      {activeInstallCommand}
                    </code>
                  </div>
                </div>

                {/* Daily Commands: Clean Full-Width Rows (Zero Truncation) */}
                <div className="divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] px-4 sm:px-6">
                  {skillWorkflow.map((item) => (
                    <div
                      key={item.key}
                      className="flex min-w-0 items-center justify-between gap-3 py-3"
                    >
                      <div className="flex min-w-0 flex-1 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-4">
                        <span className="shrink-0 text-[14px] text-[var(--tone-ink-muted)] sm:w-28">
                          {item.label}
                        </span>
                        <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] whitespace-nowrap">
                          <span className="text-[var(--tone-ink-faint)]">tone.mjs </span>
                          <span className="text-[var(--tone-ink)]">{item.args}</span>
                        </code>
                      </div>
                      <SiteCopyButton text={item.fullCmd} locale={locale} className="shrink-0" />
                    </div>
                  ))}
                </div>

                {/* Quiet Footer Bar */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/55 px-4 py-3 text-[13px] text-[var(--tone-ink-faint)] sm:px-6">
                  <span>Antigravity · Claude · Cursor · Codex</span>
                  <span className="tone-tabular font-mono">
                    {TONE_UI_DISPLAY_VERSION} · {isZh ? "自动同步" : "Auto-sync"}
                  </span>
                </div>
              </div>
            )}

            {/* Panel 2: Remote MCP */}
            {connectMode === "mcp" && (
              <div id="ai-panel-mcp" role="tabpanel" aria-labelledby="ai-tab-mcp">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[13.5px] text-[var(--tone-ink-muted)]">
                      mcp.json
                    </span>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      className="min-w-[82px]"
                      onClick={() => void handleCopy("mcp", mcpSnippet)}
                    >
                      <span aria-hidden="true" className="icon-swap">
                        <Copy
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey !== "mcp"}
                        />
                        <Check
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey === "mcp"}
                        />
                      </span>
                      <span>{copiedKey === "mcp" ? copy.actions.copied : copy.actions.copy}</span>
                    </ToneButton>
                  </div>

                  <pre className="tone-no-scrollbar mt-4 overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-5 py-4 font-mono text-[13.5px] leading-[1.7] text-[var(--tone-ink)]">
                    <code>
                      {"{\n  "}
                      <span className="tok-attr">&quot;mcpServers&quot;</span>
                      {": {\n    "}
                      <span className="tok-attr">&quot;tonenote&quot;</span>
                      {": {\n      "}
                      <span className="tok-attr">&quot;url&quot;</span>
                      {": "}
                      <span className="tok-string">&quot;{mcpUrl}&quot;</span>
                      {"\n    }\n  }\n}"}
                    </code>
                  </pre>
                </div>

                <div className="grid gap-x-8 gap-y-2.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/55 px-5 py-4 sm:grid-cols-2 sm:px-6">
                  {mcpTools.map((tool) => (
                    <div
                      key={tool.name}
                      className="flex items-baseline justify-between gap-3 text-[13.5px]"
                    >
                      <code className="font-mono text-[var(--tone-ink)]">{tool.name}</code>
                      <span className="shrink-0 text-[var(--tone-ink-muted)]">{tool.desc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Panel 3: Direct Prompt */}
            {connectMode === "prompt" && (
              <div id="ai-panel-prompt" role="tabpanel" aria-labelledby="ai-tab-prompt">
                <div className="p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-[14px] text-[var(--tone-ink-muted)]">
                      {isZh ? "发给任意 AI" : "Paste into any AI"}
                    </span>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      className="min-w-[82px]"
                      onClick={() => void handleCopy("prompt", agentPrompt)}
                    >
                      <span aria-hidden="true" className="icon-swap">
                        <Copy
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey !== "prompt"}
                        />
                        <Check
                          className="size-3.5"
                          strokeWidth={1.5}
                          absoluteStrokeWidth
                          data-shown={copiedKey === "prompt"}
                        />
                      </span>
                      <span>
                        {copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </ToneButton>
                  </div>

                  <pre className="tone-no-scrollbar mt-4 overflow-x-auto rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] p-5 font-mono text-[13.5px] leading-[1.75] whitespace-pre-wrap text-[var(--tone-ink)]">
                    {agentPrompt}
                  </pre>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* ── Band 2: Runtime SDK & Generative UI, Source Endpoints & Native Tokens on the Same 780px Axis ── */}
      <FrameSection inner="px-6 py-14 sm:px-10 md:py-16">
        <div className="mx-auto max-w-[780px] space-y-14">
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

          {/* Native Styles — Single Full-Width Command Bar (Zero Truncation) */}
          <section className="min-w-0">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="text-[18px] font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]">
                {isZh ? "原生端变量" : "Native Tokens"}
              </h2>

              <LayoutGroup id={`ai-native-${groupId}`}>
                <div
                  role="tablist"
                  aria-label={isZh ? "原生平台" : "Native platform"}
                  className="inline-flex items-center gap-1"
                >
                  {(["swiftui", "compose", "wxss"] as const).map((platform) => {
                    const active = nativePlatform === platform;
                    return (
                      <button
                        key={platform}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setNativePlatform(platform)}
                        className={`tone-touch-target tone-focus tone-pressable relative inline-flex h-8 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-2.5 text-[14px] whitespace-nowrap ${
                          active
                            ? "font-medium text-[var(--tone-ink)]"
                            : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        }`}
                      >
                        {active ? (
                          <motion.span
                            layoutId="ai-native-platform-pill"
                            transition={pillTransition}
                            style={{ borderRadius: 6 }}
                            aria-hidden="true"
                            className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-stage)]"
                          />
                        ) : null}
                        <span className="relative z-10">{nativeBridges[platform].label}</span>
                      </button>
                    );
                  })}
                </div>
              </LayoutGroup>
            </div>

            <div className="mt-4 overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
              <div className="flex h-10 items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] pr-1.5 pl-4">
                <span className="font-mono text-[13px] text-[var(--tone-ink-muted)]">
                  {activeNative.file} · {activeNative.meta}
                </span>
                <div className="flex items-center gap-0.5">
                  <SiteCopyButton text={activeNative.cmd} locale={locale} />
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

              <div className="flex min-w-0 items-baseline gap-3 px-4 py-3.5">
                <span
                  aria-hidden="true"
                  className="font-mono text-[13.5px] text-[var(--tone-ink-faint)] select-none"
                >
                  $
                </span>
                <code className="tone-no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13.5px] [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] sm:whitespace-nowrap">
                  {activeNative.cmd}
                </code>
              </div>
            </div>
          </section>
        </div>
      </FrameSection>
    </main>
  );
}
