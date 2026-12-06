import { Dialog } from "@base-ui/react/dialog";
import {
  TONE_SPRING_SNAPPY,
  ToneButton,
  ToneSwitch,
} from "@registry/systems/brands/tone/primitives";
import { TONE_UI_VERSION } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Check, Copy, Download, ExternalLink, Sparkles, Terminal, X } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import {
  formatShadcnAddCommand,
  usePackageManagerPreference,
  type PackageManager,
} from "@/components/docs/install-command";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

type DeliveryChannel = "agent" | "cli" | "native";

const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"] as const;
const TONE_SHORT_VERSION = `v${TONE_UI_VERSION.split(".").slice(0, 2).join(".")}`;

export function AiDeliveryDialog() {
  const { locale, cjkEnabled, setCjkEnabled, deliverySystemSlug, closeDelivery } = useGallery();
  const copy = getGalleryCopy(locale);
  const isZh = locale === "zh";

  const [channel, setChannel] = React.useState<DeliveryChannel>("agent");
  const [pm, setPm] = usePackageManagerPreference("pnpm");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const system = React.useMemo(
    () => tonenoteGalleryIndex.systems.find((s) => s.slug === deliverySystemSlug),
    [deliverySystemSlug]
  );

  React.useEffect(() => {
    setCopiedKey(null);
    setChannel("agent");
  }, [deliverySystemSlug, locale]);

  React.useEffect(() => {
    setCopiedKey(null);
  }, [cjkEnabled, pm, channel]);

  if (!system) return null;

  const slug = system.slug;
  const isTone = slug === "tone";
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";
  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const llmsUrl = isTone ? `${origin}/r/tone/llms.txt` : `${origin}/llms.txt`;
  const zipUrl = `${origin}/packs/${slug}/bundle.zip${cjkQuery}`;
  const mcpUrl = `${origin}/mcp`;

  const agentPrompt = isTone
    ? isZh
      ? `读取 ${skillUrl} 与 ${llmsUrl}，按 Tone UI 规范实现当前界面。`
      : `Read ${skillUrl} and ${llmsUrl}, then implement this UI with Tone UI.`
    : isZh
      ? `读取 ${skillUrl}，按 ${system.name.en} 规范实现当前界面。`
      : `Read ${skillUrl} and apply ${system.name.en} to this codebase.`;

  const mcpConfigJson = JSON.stringify(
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

  const baseInstallCmd = formatShadcnAddCommand(
    isTone ? `${origin}/r/tone/base.json` : `${origin}/r/${slug}/theme.json`,
    pm
  );
  const componentInstallCmd = formatShadcnAddCommand(
    isTone ? `${origin}/r/tone/glass.json` : `${origin}/r/${slug}/theme.json?cjk=1`,
    pm
  );

  const nativeExports = isTone
    ? ([
        {
          label: "SwiftUI · iOS 26 (.glassEffect Bridge)",
          file: "/r/tone/native/ToneTokens.swift",
          href: "/r/tone/native/ToneTokens.swift",
        },
        {
          label: "Jetpack Compose · Android",
          file: "/r/tone/native/ToneTheme.kt",
          href: "/r/tone/native/ToneTheme.kt",
        },
        {
          label: isZh ? "微信小程序 · WXSS" : "WeChat MiniProgram · WXSS",
          file: "/r/tone/native/tone.wxss",
          href: "/r/tone/native/tone.wxss",
        },
        {
          label: "W3C DTCG Tokens",
          file: "/packs/tone/tokens.json",
          href: "/packs/tone/tokens.json",
        },
        {
          label: "Design Spec",
          file: "/packs/tone/DESIGN.md",
          href: "/packs/tone/DESIGN.md",
        },
      ] as const)
    : ([
        {
          label: "SwiftUI (iOS 26)",
          file: "Tokens.swift",
          href: `/packs/${slug}/native/Tokens.swift`,
        },
        {
          label: "Jetpack Compose",
          file: "Theme.kt",
          href: `/packs/${slug}/native/Theme.kt`,
        },
        {
          label: isZh ? "微信小程序" : "WeChat MiniProgram",
          file: "tokens.wxss",
          href: `/packs/${slug}/native/tokens.wxss`,
        },
        {
          label: "W3C DTCG Tokens",
          file: "tokens.json",
          href: `/packs/${slug}/tokens.json`,
        },
        {
          label: "Design Spec",
          file: "DESIGN.md",
          href: `/packs/${slug}/DESIGN.md`,
        },
      ] as const);

  const tabs: ReadonlyArray<{ id: DeliveryChannel; label: string }> = [
    { id: "agent", label: "AI Agent / MCP" },
    { id: "cli", label: "shadcn CLI" },
    { id: "native", label: isZh ? "原生桥接 & Tokens" : "Native Bridges" },
  ];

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
          className="tone-modal-scrim fixed inset-0 z-[1000] transition-opacity duration-150 data-[ending-style]:opacity-0 data-[starting-style]:opacity-0"
        />
        <Dialog.Popup
          data-tone-glass-surface="true"
          className="tone-chrome-glass-elevated tone-popup-motion fixed top-1/2 left-1/2 z-[1001] flex max-h-[min(86dvh,640px)] w-[min(92vw,580px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[var(--tone-radius-2xl)] border font-sans text-[var(--tone-ink)] focus-visible:outline-none"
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
              <span className="tone-tabular rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--tone-ink-faint)]">
                {TONE_SHORT_VERSION}
              </span>
            </div>
            <Dialog.Description className="sr-only">{copy.delivery.description}</Dialog.Description>
            <Dialog.Close
              aria-label="Close"
              className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <X className="h-4 w-4" />
            </Dialog.Close>
          </div>

          {/* Segmented Channel Switcher (Recessed Track + Elevated Surface Pill) */}
          <div className="relative z-10 px-5 pt-4 sm:px-6">
            <LayoutGroup id="ai-delivery-channel-tabs">
              <div
                role="tablist"
                aria-label={isZh ? "交付通道" : "Delivery channels"}
                className="grid grid-cols-3 gap-1 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-1"
              >
                {tabs.map((item) => {
                  const active = channel === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setChannel(item.id)}
                      className={[
                        "tone-focus relative flex h-8 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] px-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {active ? (
                        <motion.span
                          layoutId="ai-delivery-tab-pill"
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        />
                      ) : null}
                      <span className="relative z-10">{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
          </div>

          {/* Scrollable Body */}
          <div className="relative z-10 flex-1 space-y-4 overflow-y-auto px-5 py-4 sm:px-6">
            {channel === "agent" ? (
              <>
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                      {isZh ? "Agent Skill 提示词" : "Agent Skill Prompt"}
                    </span>
                    <div className="flex items-center gap-3 font-mono text-[11px]">
                      <a
                        href={skillUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex items-center gap-1 rounded text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                      >
                        <span>SKILL.md</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={llmsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex items-center gap-1 rounded text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                      >
                        <span>llms.txt</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 shadow-[var(--tone-shadow-xs)]">
                    <pre className="min-w-0 flex-1 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)]">
                      {agentPrompt}
                    </pre>
                    <ToneButton
                      variant="primary"
                      size="sm"
                      onClick={() => void handleCopy("prompt", agentPrompt)}
                    >
                      {copiedKey === "prompt" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </ToneButton>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                      {isZh
                        ? "Remote MCP（Cursor / Claude Code / Windsurf）"
                        : "Remote MCP (Cursor / Claude Code / Windsurf)"}
                    </span>
                    <button
                      type="button"
                      onClick={() => void handleCopy("mcp", mcpConfigJson)}
                      className="tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                    >
                      {copiedKey === "mcp" ? (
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
                  </div>
                  <pre className="overflow-x-auto rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3.5 font-mono text-xs leading-relaxed text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
                    {mcpConfigJson}
                  </pre>
                </div>
              </>
            ) : channel === "cli" ? (
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="inline-flex items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
                    <Terminal className="mx-1.5 h-3.5 w-3.5 text-[var(--tone-ink-faint)]" />
                    {PACKAGE_MANAGERS.map((item) => {
                      const active = pm === item;
                      return (
                        <button
                          key={item}
                          type="button"
                          onClick={() => setPm(item)}
                          className={[
                            "tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] px-2 py-0.5 font-mono text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                              : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {item}
                        </button>
                      );
                    })}
                  </div>
                  <a
                    href={isTone ? "/r/tone/registry.json" : `/r/${slug}/theme.json`}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus inline-flex items-center gap-1 rounded font-mono text-[11px] text-[var(--tone-ink-muted)] transition-colors hover:text-[var(--tone-ink)]"
                  >
                    <span>{isTone ? "registry.json" : "theme.json"}</span>
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>

                {[
                  {
                    key: "cli-base",
                    label: isTone
                      ? isZh
                        ? "安装基础 Tokens 与 CSS 规范"
                        : "Install Base Tokens & Styles"
                      : isZh
                        ? "安装主题变量"
                        : "Install Theme Tokens",
                    cmd: baseInstallCmd,
                  },
                  {
                    key: "cli-comp",
                    label: isTone
                      ? isZh
                        ? "按需添加独立切片（如液态玻璃原语）"
                        : "Add a Modular Slice (e.g. Liquid Glass)"
                      : isZh
                        ? "安装主题变量（含 CJK 排印护栏）"
                        : "Install Theme Tokens (with CJK guardrails)",
                    cmd: componentInstallCmd,
                  },
                ].map((block) => (
                  <div key={block.key} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--tone-ink-secondary)]">
                        {block.label}
                      </span>
                      <button
                        type="button"
                        onClick={() => void handleCopy(block.key, block.cmd)}
                        className="tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-2 text-[11px] font-medium text-[var(--tone-ink-muted)] transition-colors hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                      >
                        {copiedKey === block.key ? (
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
                    </div>
                    <pre className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 font-mono text-xs leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]">
                      {block.cmd}
                    </pre>
                  </div>
                ))}
              </div>
            ) : (
              <div className="divide-y divide-[var(--tone-border-subtle)] overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
                {nativeExports.map((target) => (
                  <a
                    key={target.href}
                    href={target.href}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus group flex items-center justify-between gap-3 px-4 py-3 transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-subtle)]"
                  >
                    <div className="min-w-0">
                      <span className="block text-[13px] font-medium text-[var(--tone-ink)]">
                        {target.label}
                      </span>
                      <span className="block truncate font-mono text-[11px] text-[var(--tone-ink-faint)]">
                        {target.file}
                      </span>
                    </div>
                    <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-faint)] transition-colors group-hover:text-[var(--tone-ink)]" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Translucent Glass Footer Well */}
          <div className="tone-chrome-glass-footer relative z-10 flex items-center justify-between gap-4 border-t px-5 py-3.5 text-xs text-[var(--tone-ink-muted)] sm:px-6">
            <ToneSwitch
              checked={cjkEnabled}
              onCheckedChange={setCjkEnabled}
              label={copy.delivery.cjkToggle}
            />

            <a
              href={zipUrl}
              download={`${slug}.zip`}
              className="tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-xs)] font-medium text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{copy.actions.downloadZip}</span>
            </a>
          </div>
        </Dialog.Popup>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
