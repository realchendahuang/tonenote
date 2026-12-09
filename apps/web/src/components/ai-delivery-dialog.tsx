import { Dialog } from "@base-ui/react/dialog";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSwitch } from "@registry/systems/brands/tone/modules/ui/switch";
import { Check, Code2, Copy, ExternalLink, FileText, Sparkles, Terminal, X } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

const GITHUB_SOURCE_URL =
  "https://github.com/realchendahuang/tonenote/tree/main/registry/systems/brands/tone";

type SkillInstallMethod = "curl" | "skills" | "cli";

export function AiDeliveryDialog() {
  const { locale, cjkEnabled, setCjkEnabled, deliverySystemSlug, closeDelivery } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";

  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [installMethod, setInstallMethod] = React.useState<SkillInstallMethod>("curl");

  const system = deliverySystemSlug
    ? {
        slug: "tone",
        name: { zh: "Tone UI", en: "Tone UI" },
      }
    : null;

  React.useEffect(() => {
    setCopiedKey(null);
  }, [deliverySystemSlug, locale, cjkEnabled, installMethod]);

  if (!system) return null;

  const slug = system.slug;
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";
  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const tokensUrl = `${origin}/packs/${slug}/tokens.css${cjkQuery}`;
  const llmsUrl = `${origin}/r/tone/llms.txt`;
  const wellKnownUrl = `${origin}/.well-known/skills/index.json`;

  const skillInstallCommands: Record<SkillInstallMethod, string> = {
    curl: `curl -fsSL ${origin}/skill/install.sh | sh`,
    skills: `npx skills add ${origin}`,
    cli: `npx @tonenote/cli skill install --global${cjkEnabled ? " --cjk" : ""}`,
  };
  const activeInstallCommand = skillInstallCommands[installMethod];

  const agentPrompt = isZh
    ? [
        "请按以下 3 步使用 Tone UI 实现当前界面：",
        `1. 先读取设计规范与红线：${skillUrl}`,
        `2. 读取并引入基础样式变量：${tokensUrl}`,
        `3. 查看组件索引 ${llmsUrl}，按需拉取对应组件文档（如 ${origin}/r/tone/docs/button.md）直接复用其中的 Props 与完整源码，不要凭记忆手写替代样式。`,
      ].join("\n")
    : [
        "Follow these 3 steps to implement this UI with Tone UI:",
        `1. Read the design rules & redlines: ${skillUrl}`,
        `2. Fetch and import the base tokens: ${tokensUrl}`,
        `3. Check ${llmsUrl} and fetch each needed component doc (e.g. ${origin}/r/tone/docs/button.md) to reuse its exact Props and full TSX source instead of guessing.`,
      ].join("\n");

  const resources = [
    {
      key: "well-known",
      icon: Terminal,
      title: "Live Skill",
      file: "/.well-known/skills/index.json",
      description: isZh
        ? "ETag 实时联动官网真源与本地合规自检"
        : "ETag live-synced Agent Skill & compliance audit",
      url: wellKnownUrl,
    },
    {
      key: "skill",
      icon: FileText,
      title: "Agent Skill",
      file: `SKILL.md${cjkQuery}`,
      description: isZh
        ? "设计规范、交互红线与 AI 执行步骤"
        : "Design rules, redlines & AI workflow",
      url: skillUrl,
    },
    {
      key: "llms",
      icon: FileText,
      title: "llms.txt",
      file: "/r/tone/llms.txt",
      description: isZh
        ? "自动从源码生成：全部组件索引与 .md 源码直链"
        : "Auto-generated from source: index + per-component .md docs",
      url: llmsUrl,
    },
    {
      key: "tokens",
      icon: Code2,
      title: "Design Tokens",
      file: `tokens.css${cjkQuery}`,
      description: isZh
        ? "最新 --tone-* 语义变量真源，构建自动同步"
        : "Latest --tone-* semantic CSS variables",
      url: tokensUrl,
    },
    {
      key: "github",
      icon: Code2,
      title: "GitHub Source",
      file: "realchendahuang/tonenote",
      description: isZh
        ? "直接浏览或引用仓库最新组件源码文件"
        : "Browse or link directly to component source files",
      url: GITHUB_SOURCE_URL,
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
      // Ignore clipboard permission failures in restricted contexts.
    }
  };

  return (
    <Dialog.Root
      open={Boolean(system)}
      onOpenChange={(open) => {
        if (!open) closeDelivery();
      }}
    >
      <Dialog.Portal>
        <Dialog.Backdrop
          style={{ backgroundColor: "var(--tone-scrim)" }}
          className="tone-modal-scrim fixed inset-0 z-[var(--tone-z-modal)] transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        />
        <Dialog.Popup
          data-tone-glass-surface="true"
          className="tone-glass-floating tone-popup-motion fixed top-1/2 left-1/2 z-[var(--tone-z-modal)] flex max-h-[min(86dvh,720px)] w-[min(92vw,580px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[28px] font-sans text-[var(--tone-ink)] focus-visible:outline-none"
        >
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-3 border-b border-[var(--tone-border-subtle)] px-5 py-4 sm:px-6">
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]">
                <Sparkles className="h-3.5 w-3.5" />
              </span>
              <Dialog.Title className="truncate text-[15px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                {system.name[locale]}
              </Dialog.Title>
              <span className="rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--tone-ink-muted)]">
                AI Native
              </span>
            </div>
            <Dialog.Description className="sr-only">{copy.delivery.description}</Dialog.Description>
            <Dialog.Close
              aria-label={isZh ? "关闭" : "Close"}
              className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          {/* Body: Live-Sync Skill Installer + Structured Prompt + Direct Context Files */}
          <div className="relative z-10 flex-1 space-y-5 overflow-y-auto px-5 py-5 sm:px-6">
            {/* Live-Sync Skill Installer (Website SSOT) */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                    {isZh ? "安装实时同步 Skill" : "Live-Sync Skill"}
                  </span>
                  <div
                    role="radiogroup"
                    aria-label={isZh ? "安装方式" : "Install method"}
                    className="inline-flex items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-0.5"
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
                          className={`tone-focus cursor-pointer rounded-[calc(var(--tone-radius-md)-2px)] px-2 py-0.5 font-mono text-[11px] font-medium transition-colors ${
                            active
                              ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                          }`}
                        >
                          {tab.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
                <ToneButton
                  variant="primary"
                  size="sm"
                  onClick={() => void handleCopy("install", activeInstallCommand)}
                >
                  {copiedKey === "install" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === "install" ? copy.actions.copied : copy.actions.copy}</span>
                </ToneButton>
              </div>
              <pre className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)]">
                {activeInstallCommand}
              </pre>
            </div>

            {/* Structured 3-Step Prompt */}
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                  {isZh ? "给 AI 的提示词" : "Prompt for AI"}
                </span>
                <ToneButton
                  variant="outline"
                  size="sm"
                  onClick={() => void handleCopy("prompt", agentPrompt)}
                >
                  {copiedKey === "prompt" ? (
                    <Check className="h-3.5 w-3.5" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}</span>
                </ToneButton>
              </div>
              <pre className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)]">
                {agentPrompt}
              </pre>
            </div>

            {/* Direct AI Endpoints & Source */}
            <div className="space-y-2">
              <span className="block text-xs font-medium text-[var(--tone-ink-secondary)]">
                {isZh ? "直接接入文件与源码" : "Context Files & Source"}
              </span>
              <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                {resources.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <div className="flex min-w-0 items-start gap-2.5">
                        <Icon className="mt-0.5 h-4 w-4 shrink-0 text-[var(--tone-ink-faint)]" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[13px] font-medium text-[var(--tone-ink)]">
                              {item.title}
                            </span>
                            <code className="truncate font-mono text-[11px] text-[var(--tone-ink-faint)]">
                              {item.file}
                            </code>
                          </div>
                          <p className="mt-0.5 text-xs text-[var(--tone-ink-muted)]">
                            {item.description}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => void handleCopy(item.key, item.url)}
                          aria-label={`${copy.actions.copy} ${item.title}`}
                          className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          {copiedKey === item.key ? (
                            <>
                              <Check className="h-3 w-3 text-[var(--tone-success)]" />
                              <span>{copy.actions.copied}</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3" />
                              <span>{copy.actions.copy}</span>
                            </>
                          )}
                        </button>
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open ${item.title}`}
                          className="tone-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                        >
                          <ExternalLink className="h-3.5 w-3.5" />
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Clean Neutral Footer Well */}
          <div className="relative z-10 flex items-center justify-between gap-4 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)]/70 px-5 py-3.5 text-xs text-[var(--tone-ink-muted)] sm:px-6">
            <ToneSwitch
              checked={cjkEnabled}
              onCheckedChange={setCjkEnabled}
              label={copy.delivery.cjkToggle}
              locale={locale}
            />
            <span className="truncate font-mono text-[11px] text-[var(--tone-ink-faint)]">
              Antigravity · Claude · Cursor · Codex
            </span>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
