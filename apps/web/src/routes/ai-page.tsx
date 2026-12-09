import { ToneGlass } from "@registry/systems/brands/tone/modules/glass";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { TONE_UI_VERSION } from "@tonenote/core";
import {
  Check,
  Code2,
  Copy,
  Cpu,
  ExternalLink,
  FileText,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";
import { column } from "@/components/site/frame";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

const TONE_UI_DISPLAY_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;
const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";

type SkillInstallMethod = "curl" | "skills" | "cli";

export function AiPage() {
  const { locale, cjkEnabled, setCjkEnabled } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";

  const [installMethod, setInstallMethod] = React.useState<SkillInstallMethod>("curl");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  React.useEffect(() => {
    document.title = isZh ? "给 AI 用 ｜ Tone UI" : "For AI — Tone UI";
  }, [isZh]);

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
      step: "01",
      label: isZh ? "实时同步" : "Sync",
      cmd: `node ~/.agents/skills/tone-ui/scripts/tone.mjs sync${cjkEnabled ? " --cjk" : ""}`,
    },
    {
      step: "02",
      label: isZh ? "查真实源码" : "Inspect",
      cmd: "node ~/.agents/skills/tone-ui/scripts/tone.mjs doc button dialog shells",
    },
    {
      step: "03",
      label: isZh ? "红线自检" : "Audit",
      cmd: "node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/",
    },
  ] as const;

  const agentPrompt = isZh
    ? [
        "请按以下 3 步使用 Tone UI 实现当前界面：",
        `1. 读取设计宪法与红线：${skillUrl}`,
        `2. 引入语义样式令牌：${tokensUrl}`,
        `3. 查阅组件索引 ${llmsUrl}，按需拉取单组件文档（如 ${origin}/r/tone/docs/button.md）复用真实 Props 与 TSX 源码，写完调用 POST ${origin}/api/audit 自检。`,
      ].join("\n")
    : [
        "Follow these 3 steps to build this UI with Tone UI:",
        `1. Read the design rules & redlines: ${skillUrl}`,
        `2. Import the base semantic tokens: ${tokensUrl}`,
        `3. Check ${llmsUrl}, fetch per-component docs (e.g. ${origin}/r/tone/docs/button.md) for exact Props and TSX source, and audit with POST ${origin}/api/audit.`,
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
    "search_components",
    "get_component_spec",
    "get_design_tokens",
    "audit_ui_compliance",
    "get_system_skill",
    "get_system_file",
  ] as const;

  const endpoints = [
    {
      key: "well-known",
      icon: Terminal,
      title: "Live Skill Index",
      path: "/.well-known/skills/index.json",
      url: wellKnownUrl,
    },
    {
      key: "skill",
      icon: FileText,
      title: "Agent Skill",
      path: `/packs/tone/SKILL.md${cjkQuery}`,
      url: skillUrl,
    },
    {
      key: "llms",
      icon: FileText,
      title: "Compact Index",
      path: "/r/tone/llms.txt",
      url: llmsUrl,
    },
    {
      key: "tokens",
      icon: Code2,
      title: "Design Tokens",
      path: `/packs/tone/tokens.css${cjkQuery}`,
      url: tokensUrl,
    },
    {
      key: "design",
      icon: FileText,
      title: "Design Spec",
      path: `/packs/tone/DESIGN.md${cjkQuery}`,
      url: designUrl,
    },
    {
      key: "registry",
      icon: Code2,
      title: "shadcn v3 Registry",
      path: "/r/tone/registry.json",
      url: registryUrl,
    },
    {
      key: "audit",
      icon: ShieldCheck,
      title: "RFC 2119 Audit API",
      path: "POST /api/audit",
      url: auditRulesUrl,
    },
    {
      key: "github",
      icon: Code2,
      title: "GitHub Source",
      path: "realchendahuang/tonenote",
      url: GITHUB_SOURCE_URL,
    },
  ] as const;

  const nativeBridges = [
    {
      key: "swiftui",
      platform: "SwiftUI · iOS 26",
      file: "ToneTokens.swift",
      cmd: `curl -fsSL ${origin}/r/tone/native/ToneTokens.swift -o ToneTokens.swift`,
    },
    {
      key: "compose",
      platform: "Jetpack Compose",
      file: "ToneTheme.kt",
      cmd: `curl -fsSL ${origin}/r/tone/native/ToneTheme.kt -o ToneTheme.kt`,
    },
    {
      key: "wxss",
      platform: isZh ? "微信小程序" : "Mini Program",
      file: "tone.wxss",
      cmd: `curl -fsSL ${origin}/r/tone/native/tone.wxss -o tone.wxss`,
    },
  ] as const;

  const handleCopy = async (key: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1600);
    } catch {
      // Ignore clipboard failures in restricted environments.
    }
  };

  return (
    <main className={`${column} tone-vt-main flex-1 px-6 py-10 sm:px-10 md:py-14`}>
      <div className="mx-auto max-w-4xl space-y-12">
        {/* Clean Architectural Page Header */}
        <section className="flex flex-wrap items-end justify-between gap-6 border-b border-[var(--site-border)] pb-7">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--tone-ink-faint)]">
              <Sparkles className="size-3.5 text-[var(--tone-accent)]" strokeWidth={1.75} />
              <span>AI Native · SSOT</span>
            </div>
            <h1 className="site-display text-[36px] text-[var(--site-fg)] sm:text-[42px]">
              {isZh ? "给 AI 用" : "For AI"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Harmonious Inline Variant Selector (replaces modal footer switch) */}
            <div
              role="radiogroup"
              aria-label={isZh ? "排版配置" : "Typography profile"}
              className="inline-flex h-8 items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] p-0.5"
            >
              {(
                [
                  { id: false, label: isZh ? "标准" : "Standard" },
                  { id: true, label: "CJK (?cjk=1)" },
                ] as const
              ).map((opt) => {
                const active = cjkEnabled === opt.id;
                return (
                  <button
                    key={String(opt.id)}
                    type="button"
                    role="radio"
                    aria-checked={active}
                    onClick={() => setCjkEnabled(opt.id)}
                    className={`tone-focus inline-flex h-[26px] press cursor-pointer items-center rounded-[calc(var(--tone-radius-md)-3px)] px-2.5 font-mono text-[11.5px] whitespace-nowrap transition-colors duration-150 ${
                      active
                        ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                        : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                    }`}
                  >
                    {opt.label}
                  </button>
                );
              })}
            </div>

            <ToneGlass
              rounded="pill"
              frost={20}
              interactive
              bezelWidth={12}
              className="inline-flex shrink-0 items-center gap-2 px-3.5 py-1.5 font-mono text-xs font-medium text-[var(--tone-ink)]"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]" />
              <span className="tone-tabular">{TONE_UI_DISPLAY_VERSION}</span>
              <span className="text-[var(--tone-border-strong)]">·</span>
              <span>ETag</span>
            </ToneGlass>
          </div>
        </section>

        {/* 01 · Live-Sync Global Agent Skill */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Terminal className="size-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.75} />
              <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
                {isZh ? "01 · 实时同步 Skill" : "01 · Live-Sync Skill"}
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <div
                role="radiogroup"
                aria-label={isZh ? "安装方式" : "Install method"}
                className="inline-flex h-8 items-center rounded-[var(--tone-radius-md)] border border-[var(--site-border)] bg-[var(--site-surface)] p-0.5"
              >
                {(
                  [
                    { id: "curl", label: "curl" },
                    { id: "skills", label: "npx skills" },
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
                      className={`tone-focus inline-flex h-[26px] press cursor-pointer items-center rounded-[calc(var(--tone-radius-md)-3px)] px-2.5 font-mono text-[11.5px] whitespace-nowrap transition-colors duration-150 ${
                        active
                          ? "bg-[var(--site-muted)] font-medium text-[var(--site-fg)]"
                          : "text-[var(--site-muted-fg)] hover:text-[var(--site-fg)]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <ToneButton
                variant="primary"
                size="sm"
                onClick={() => void handleCopy("install", activeInstallCommand)}
              >
                {copiedKey === "install" ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                <span>{copiedKey === "install" ? copy.actions.copied : copy.actions.copy}</span>
              </ToneButton>
            </div>
          </div>

          <div className="overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
            <div className="flex items-center justify-between gap-4 px-5 py-4">
              <pre className="no-scrollbar min-w-0 flex-1 overflow-x-auto font-mono text-[13px] leading-relaxed text-[var(--tone-ink)]">
                <code>{activeInstallCommand}</code>
              </pre>
              <span className="hidden shrink-0 font-mono text-[11px] text-[var(--tone-ink-faint)] sm:inline">
                Antigravity · Claude · Cursor · Codex
              </span>
            </div>

            <div className="grid divide-y divide-[var(--tone-border-subtle)] border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/70 md:grid-cols-3 md:divide-x md:divide-y-0">
              {skillWorkflow.map((item) => (
                <div key={item.step} className="flex flex-col justify-between gap-2 px-5 py-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-medium text-[var(--tone-ink-muted)]">
                      {item.step} · {item.label}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopy(`wf-${item.step}`, item.cmd)}
                      aria-label={`${copy.actions.copy} ${item.label}`}
                      className="tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 text-[11px] text-[var(--tone-ink-faint)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      {copiedKey === `wf-${item.step}` ? (
                        <Check className="size-3 text-[var(--tone-success)]" />
                      ) : (
                        <Copy className="size-3" />
                      )}
                    </button>
                  </div>
                  <code className="block truncate font-mono text-[11.5px] text-[var(--tone-ink-secondary)]">
                    {item.cmd}
                  </code>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 02 · Prompt + Remote MCP (2-Column Architectural Pair) */}
        <section className="grid gap-6 lg:grid-cols-2">
          {/* Prompt */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <FileText className="size-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.75} />
                <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
                  {isZh ? "02 · 提示词" : "02 · Prompt"}
                </h2>
              </div>
              <ToneButton
                variant="outline"
                size="sm"
                onClick={() => void handleCopy("prompt", agentPrompt)}
              >
                {copiedKey === "prompt" ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                <span>{copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}</span>
              </ToneButton>
            </div>
            <pre className="flex-1 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-5 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              {agentPrompt}
            </pre>
          </div>

          {/* Remote MCP */}
          <div className="flex flex-col space-y-3">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Cpu className="size-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.75} />
                <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
                  03 · Remote MCP
                </h2>
              </div>
              <ToneButton
                variant="outline"
                size="sm"
                onClick={() => void handleCopy("mcp", mcpSnippet)}
              >
                {copiedKey === "mcp" ? (
                  <Check className="size-3.5" />
                ) : (
                  <Copy className="size-3.5" />
                )}
                <span>{copiedKey === "mcp" ? copy.actions.copied : copy.actions.copy}</span>
              </ToneButton>
            </div>
            <div className="flex flex-1 flex-col justify-between overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
              <pre className="p-5 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)]">
                {mcpSnippet}
              </pre>
              <div className="flex flex-wrap gap-1.5 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/70 px-5 py-3">
                {mcpTools.map((tool) => (
                  <code
                    key={tool}
                    className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-surface)] px-2 py-0.5 font-mono text-[11px] text-[var(--tone-ink-muted)] shadow-[inset_0_0_0_1px_var(--tone-border-subtle)]"
                  >
                    {tool}
                  </code>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 04 · Live Source Endpoints */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Code2 className="size-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "04 · 真源端点" : "04 · Endpoints"}
            </h2>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[var(--tone-radius-xl)] bg-[var(--tone-border-subtle)] shadow-[var(--tone-shadow-xs)] sm:grid-cols-2">
            {endpoints.map((ep) => {
              const Icon = ep.icon;
              return (
                <div
                  key={ep.key}
                  className="flex items-center justify-between gap-3 bg-[var(--tone-bg-surface)] px-4 py-3.5 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <Icon
                      className="size-4 shrink-0 text-[var(--tone-ink-faint)]"
                      strokeWidth={1.5}
                    />
                    <div className="min-w-0">
                      <span className="block text-[13px] font-medium text-[var(--tone-ink)]">
                        {ep.title}
                      </span>
                      <code className="block truncate font-mono text-[11.5px] text-[var(--tone-ink-faint)]">
                        {ep.path}
                      </code>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-1">
                    <button
                      type="button"
                      onClick={() => void handleCopy(ep.key, ep.url)}
                      aria-label={`${copy.actions.copy} ${ep.title}`}
                      className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      {copiedKey === ep.key ? (
                        <>
                          <Check className="size-3 text-[var(--tone-success)]" />
                          <span>{copy.actions.copied}</span>
                        </>
                      ) : (
                        <>
                          <Copy className="size-3" />
                          <span>{copy.actions.copy}</span>
                        </>
                      )}
                    </button>
                    <a
                      href={ep.url}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${ep.title}`}
                      className="tone-focus inline-flex size-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      <ExternalLink className="size-3.5" />
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 05 · Native Token Bridges */}
        <section className="space-y-4">
          <div className="flex items-center gap-2">
            <Smartphone className="size-3.5 text-[var(--tone-ink-faint)]" strokeWidth={1.75} />
            <h2 className="text-xs font-semibold tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase">
              {isZh ? "05 · 原生端 Token" : "05 · Native Tokens"}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {nativeBridges.map((item) => (
              <div
                key={item.key}
                className="flex flex-col justify-between gap-3 rounded-[var(--tone-radius-xl)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-medium text-[var(--tone-ink)]">
                    {item.platform}
                  </span>
                  <button
                    type="button"
                    onClick={() => void handleCopy(`native-${item.key}`, item.cmd)}
                    aria-label={`${copy.actions.copy} ${item.file}`}
                    className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {copiedKey === `native-${item.key}` ? (
                      <Check className="size-3 text-[var(--tone-success)]" />
                    ) : (
                      <Copy className="size-3" />
                    )}
                    <span>
                      {copiedKey === `native-${item.key}` ? copy.actions.copied : item.file}
                    </span>
                  </button>
                </div>
                <code className="block truncate rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] px-3 py-2 font-mono text-[11px] text-[var(--tone-ink-secondary)]">
                  {item.cmd}
                </code>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
