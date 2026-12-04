import * as Dialog from "@radix-ui/react-dialog";
import {
  buildShadcnCssVariables,
  buildSingleFilePrompt,
  buildTailwindV4ThemeCss,
  renderDesignMd,
  renderTokensCss,
  type SystemManifest,
  type SystemSceneId,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Check, Copy, Download, ExternalLink, Terminal, X } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { TONE_SPRING_SNAPPY } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import {
  DEFAULT_SYSTEM_SCENES,
  fetchPackText,
  fetchSystemPackForPrompt,
  getCachedSystemManifest,
  loadSystemManifest,
  loadSystemPack,
} from "@/lib/pack-client";
import { useGallery } from "@/state/gallery-store";

type DeliveryTab = "agent" | "registry" | "local" | "prompt" | "css" | "figma";
type ShellPlatform = "unix" | "powershell";
type CssPresetFormat = "tailwind-v4" | "shadcn" | "tokens-css" | "design-md";
type TokenJsonFormat = "dtcg" | "figma";
type ToneRegistryPackage =
  | "all"
  | "base"
  | "glass"
  | "avatar"
  | "empty-state"
  | "icons"
  | "charts"
  | "mobile"
  | "ai";

const TONE_REGISTRY_PACKAGES: readonly ToneRegistryPackage[] = [
  "all",
  "base",
  "glass",
  "avatar",
  "empty-state",
  "icons",
  "charts",
  "mobile",
  "ai",
];

const TONE_NATIVE_EXPORTS = [
  { id: "swiftui", label: "SwiftUI", file: "ToneTokens.swift" },
  { id: "compose", label: "Compose", file: "ToneTheme.kt" },
  { id: "wxss", label: "WXSS", file: "tone.wxss" },
] as const;

function formatTokenCount(charCount: number): string {
  const estTokens = Math.max(1, Math.round(charCount / 4));
  if (estTokens >= 1000) {
    return `~${(estTokens / 1000).toFixed(1)}k tokens`;
  }
  return `~${estTokens} tokens`;
}

function downloadTextFile(filename: string, content: string, mimeType: string) {
  if (typeof window === "undefined" || !content) return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

export function AiDeliveryDialog() {
  const {
    locale,
    cjkEnabled,
    setCjkEnabled,
    deliverySystemSlug,
    deliveryInitialScene,
    closeDelivery,
  } = useGallery();
  const copy = getGalleryCopy(locale);

  const [tab, setTab] = React.useState<DeliveryTab>("agent");
  const [selectedRegistryPkg, setSelectedRegistryPkg] = React.useState<ToneRegistryPackage>("all");
  const [shellPlatform, setShellPlatform] = React.useState<ShellPlatform>("unix");
  const [cssFormat, setCssFormat] = React.useState<CssPresetFormat>("tailwind-v4");
  const [tokenFormat, setTokenFormat] = React.useState<TokenJsonFormat>("figma");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [selectedScenes, setSelectedScenes] = React.useState<SystemSceneId[]>(["landing"]);

  const [promptText, setPromptText] = React.useState<string>("");
  const [promptLoading, setPromptLoading] = React.useState<boolean>(false);
  const [cssExportText, setCssExportText] = React.useState<string>("");
  const [cssExportLoading, setCssExportLoading] = React.useState<boolean>(false);
  const [tokenJsonText, setTokenJsonText] = React.useState<string>("");
  const [tokenJsonLoading, setTokenJsonLoading] = React.useState<boolean>(false);

  const system = React.useMemo(
    () => tonenoteGalleryIndex.systems.find((s) => s.slug === deliverySystemSlug),
    [deliverySystemSlug]
  );

  const [manifest, setManifest] = React.useState<SystemManifest | null>(() =>
    deliverySystemSlug ? getCachedSystemManifest(deliverySystemSlug) : null
  );

  React.useEffect(() => {
    if (!system) {
      setManifest(null);
      return;
    }
    const cached = getCachedSystemManifest(system.slug);
    if (cached) {
      setManifest(cached);
      return;
    }
    let active = true;
    loadSystemManifest(system.slug)
      .then((loaded) => {
        if (active) setManifest(loaded);
      })
      .catch(() => {
        if (active) setManifest(null);
      });
    return () => {
      active = false;
    };
  }, [system]);

  const activeManifest = system && manifest?.slug === system.slug ? manifest : null;
  const systemScenes = activeManifest?.scenes ?? DEFAULT_SYSTEM_SCENES;

  const activeInitialScene: SystemSceneId = React.useMemo(() => {
    if (deliveryInitialScene && systemScenes.some((s) => s.id === deliveryInitialScene)) {
      return deliveryInitialScene;
    }
    return systemScenes[0]?.id ?? "landing";
  }, [systemScenes, deliveryInitialScene]);

  React.useEffect(() => {
    if (system) {
      setSelectedScenes([activeInitialScene]);
      setTab("agent");
      setSelectedRegistryPkg("all");
      setCssFormat("tailwind-v4");
      setCopiedKey(null);
    }
  }, [system, activeInitialScene]);

  React.useEffect(() => {
    if (!system || tab !== "prompt") return;
    let active = true;
    setPromptLoading(true);
    fetchSystemPackForPrompt(system.slug, selectedScenes)
      .then((pack) => {
        if (!active) return;
        const text = buildSingleFilePrompt(pack, {
          sceneIds: selectedScenes,
          includeCjk: cjkEnabled,
        });
        setPromptText(text);
        setPromptLoading(false);
      })
      .catch(() => {
        if (active) {
          setPromptText("");
          setPromptLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, tab, selectedScenes, cjkEnabled]);

  React.useEffect(() => {
    if (!system || tab !== "css") return;
    let active = true;
    setCssExportLoading(true);
    const load = async () => {
      if (cssFormat === "design-md") {
        const designMd = await fetchPackText(`/packs/${system.slug}/DESIGN.md`);
        return renderDesignMd({ designMd }, { includeCjk: cjkEnabled });
      }
      const { manifest: loadedManifest, tokensCss } = await loadSystemPack(system.slug);
      if (cssFormat === "tailwind-v4") {
        return buildTailwindV4ThemeCss(
          { manifest: loadedManifest, tokensCss },
          { includeCjk: cjkEnabled }
        );
      }
      if (cssFormat === "shadcn") {
        return buildShadcnCssVariables(
          { manifest: loadedManifest, tokensCss },
          { includeCjk: cjkEnabled }
        );
      }
      return renderTokensCss({ manifest: loadedManifest, tokensCss }, { includeCjk: cjkEnabled });
    };

    load()
      .then((text) => {
        if (active) {
          setCssExportText(text);
          setCssExportLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setCssExportText("");
          setCssExportLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, tab, cssFormat, cjkEnabled]);

  React.useEffect(() => {
    if (!system || tab !== "figma") return;
    let active = true;
    setTokenJsonLoading(true);
    const endpoint =
      tokenFormat === "dtcg"
        ? `/packs/${system.slug}/tokens.json`
        : `/packs/${system.slug}/figma-variables.json`;
    fetchPackText(endpoint)
      .then((json) => {
        if (active) {
          setTokenJsonText(json);
          setTokenJsonLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setTokenJsonText("");
          setTokenJsonLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, tab, tokenFormat]);

  if (!system) return null;

  const slug = system.slug;
  const isTone = slug === "tone";
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.cherrybook.cc";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";

  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const zipUrl = `${origin}/packs/${slug}/bundle.zip${cjkQuery}`;
  const mcpUrl = `${origin}/mcp`;
  const toneLlmsUrl = `${origin}/r/tone/llms.txt`;
  const toneRegistryIndexUrl = `${origin}/r/tone/registry.json`;
  const toneRegistryCmd = `npx shadcn@latest add ${origin}/r/tone/${selectedRegistryPkg}.json`;
  const toneComponentsJson = JSON.stringify(
    {
      registries: {
        "@tone": `${origin}/r/tone/{name}.json`,
      },
    },
    null,
    2
  );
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
  const activeTokenUrl =
    tokenFormat === "dtcg"
      ? `${origin}/packs/${slug}/tokens.json`
      : `${origin}/packs/${slug}/figma-variables.json`;
  const activeTokenFilename =
    tokenFormat === "dtcg" ? `${slug}.tokens.json` : `${slug}.figma-variables.json`;

  const kindNounZh = system.kind === "theme" ? "风格主题" : "品牌参考";
  const kindNounEn = system.kind === "theme" ? "style theme" : "design system";
  const agentPrompt =
    locale === "zh"
      ? `请先阅读 ${system.name.en} ${kindNounZh}的 SKILL 入口：${skillUrl}\n依目录按需查阅 DESIGN.md、tokens.css 与对应场景 examples/*.tsx，保持现有工程结构与状态逻辑不变，以同一视觉法度重构界面。`
      : `Read ${system.name.en}'s SKILL.md entry: ${skillUrl}\nInspect DESIGN.md, tokens.css, and the matching examples/*.tsx scenes on demand, then apply this ${kindNounEn} cleanly within this codebase.`;

  const cliCommand = `npx @tonenote/cli pull ${slug}${cjkEnabled ? " --cjk" : ""}`;
  const unixCommand = `mkdir -p .tonenote/${slug} && curl -fsSL "${zipUrl}" -o /tmp/tn-${slug}.zip && unzip -oq /tmp/tn-${slug}.zip -d .tonenote && rm -f /tmp/tn-${slug}.zip`;
  const powershellCommand = `New-Item -ItemType Directory -Force -Path ".tonenote\\${slug}" | Out-Null; Invoke-WebRequest -Uri "${zipUrl}" -OutFile "$env:TEMP\\tn-${slug}.zip"; Expand-Archive -Force "$env:TEMP\\tn-${slug}.zip" -DestinationPath ".tonenote"; Remove-Item "$env:TEMP\\tn-${slug}.zip"`;
  const activeLocalCommand = shellPlatform === "unix" ? unixCommand : powershellCommand;

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore clipboard errors
    }
  };

  const toggleScene = (sceneId: SystemSceneId) => {
    setSelectedScenes((prev) =>
      prev.includes(sceneId) ? prev.filter((id) => id !== sceneId) : [...prev, sceneId]
    );
  };

  const applyPreset = (preset: "slim" | "current" | "core" | "full") => {
    if (preset === "slim") {
      setSelectedScenes([]);
    } else if (preset === "current") {
      setSelectedScenes([activeInitialScene]);
    } else if (preset === "core") {
      setSelectedScenes(Array.from(new Set<SystemSceneId>(["primitives", activeInitialScene])));
    } else {
      setSelectedScenes(systemScenes.map((s) => s.id));
    }
  };

  const tabItems: Array<{ id: DeliveryTab; label: string }> = isTone
    ? [
        { id: "agent", label: copy.delivery.tabAgent },
        { id: "registry", label: copy.delivery.tabRegistry },
        { id: "local", label: copy.delivery.tabLocal },
        { id: "prompt", label: copy.delivery.tabPrompt },
        { id: "css", label: copy.delivery.tabCss },
        { id: "figma", label: copy.delivery.tabFigma },
      ]
    : [
        { id: "agent", label: copy.delivery.tabAgent },
        { id: "local", label: copy.delivery.tabLocal },
        { id: "prompt", label: copy.delivery.tabPrompt },
        { id: "css", label: copy.delivery.tabCss },
        { id: "figma", label: copy.delivery.tabFigma },
      ];

  const cssFormatMeta: Record<
    CssPresetFormat,
    { label: string; hint: string; filename: string; mime: string; downloadLabel: string }
  > = {
    "tailwind-v4": {
      label: copy.delivery.formatTailwindV4,
      hint: copy.delivery.cssHintTailwind,
      filename: `${slug}.tailwind-v4.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    shadcn: {
      label: copy.delivery.formatShadcn,
      hint: copy.delivery.cssHintShadcn,
      filename: `${slug}.shadcn-theme.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    "tokens-css": {
      label: copy.delivery.formatTokensCss,
      hint: copy.delivery.cssHintTokens,
      filename: `${slug}.tokens.css`,
      mime: "text/css;charset=utf-8",
      downloadLabel: copy.actions.downloadCss,
    },
    "design-md": {
      label: copy.delivery.formatDesignMd,
      hint: copy.delivery.cssHintDesign,
      filename: `${slug}.DESIGN.md`,
      mime: "text/markdown;charset=utf-8",
      downloadLabel: copy.actions.downloadMd,
    },
  };
  const activeCssMeta = cssFormatMeta[cssFormat];

  return (
    <Dialog.Root open={Boolean(system)} onOpenChange={(open) => !open && closeDelivery()}>
      <Dialog.Portal>
        <Dialog.Overlay
          style={{ backgroundColor: "var(--tone-scrim)" }}
          className="tone-modal-scrim fixed inset-0 z-[1000]"
        />
        <Dialog.Content
          data-tone-glass-surface="true"
          style={{ fontFamily: "var(--tone-font-sans)" }}
          className="tone-chrome-glass-elevated fixed top-1/2 left-1/2 z-[1001] flex max-h-[86vh] w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[var(--tone-radius-2xl)] border p-6 text-[var(--tone-ink)] focus-visible:outline-none sm:p-7"
        >
          {/* Header */}
          <div className="relative z-10 flex items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <Dialog.Title className="truncate text-[length:var(--tone-text-lg)] font-semibold tracking-[-0.015em]">
                {system.name[locale]}
              </Dialog.Title>
              <span className="shrink-0 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-0.5 text-[11px] font-medium text-[var(--tone-ink-secondary)]">
                {system.kind === "theme" ? copy.home.galleries.theme : copy.home.galleries.brand}
              </span>
            </div>
            <Dialog.Description className="sr-only">{copy.delivery.description}</Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close"
                className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* Segmented Underline Tabs */}
          <LayoutGroup id="delivery-dialog-tabs">
            <div
              role="tablist"
              aria-label={system.name[locale]}
              className="tone-no-scrollbar tone-scroll-fade-r relative z-10 mt-5 flex items-center gap-4 overflow-x-auto border-b border-[var(--tone-glass-border)] text-[length:var(--tone-text-sm)] sm:gap-5"
            >
              {tabItems.map((item) => {
                const active = tab === item.id;
                return (
                  <button
                    key={item.id}
                    id={`tn-delivery-tab-${item.id}`}
                    role="tab"
                    type="button"
                    aria-selected={active}
                    aria-controls={`tn-delivery-panel-${item.id}`}
                    onClick={() => {
                      setTab(item.id);
                      setCopiedKey(null);
                    }}
                    className={[
                      "tone-focus relative shrink-0 cursor-pointer pb-2.5 font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {item.label}
                    {active ? (
                      <motion.span
                        layoutId="delivery-tab-underline"
                        transition={TONE_SPRING_SNAPPY}
                        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[1.5px] bg-[var(--tone-primary)]"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          {/* Body (Opaque Content Cards Inside Floating Glass Dialog) */}
          <div
            id={`tn-delivery-panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tn-delivery-tab-${tab}`}
            className="tone-overscroll-contain relative z-10 mt-5 flex-1 space-y-4 overflow-y-auto pr-0.5"
          >
            {tab === "agent" ? (
              <div className="space-y-3">
                <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
                  <pre
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3 text-xs leading-relaxed whitespace-pre-wrap text-[var(--tone-ink-secondary)]"
                  >
                    {agentPrompt}
                  </pre>
                  <div className="mt-3.5 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy("agent", agentPrompt)}
                      className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-primary-hover)]"
                    >
                      {copiedKey === "agent" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === "agent" ? copy.actions.copied : copy.actions.copy}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 text-[length:var(--tone-text-sm)] shadow-[var(--tone-shadow-xs)]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0 space-y-0.5">
                      <div className="text-[11px] text-[var(--tone-ink-muted)]">
                        {copy.delivery.mcpHint}
                      </div>
                      <code
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="block truncate text-xs text-[var(--tone-ink)]"
                      >
                        {mcpUrl}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("mcp", mcpUrl)}
                      className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium shadow-[var(--tone-shadow-xs)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      {copiedKey === "mcp" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === "mcp" ? copy.actions.copied : copy.actions.copy}</span>
                    </button>
                  </div>

                  <div className="border-t border-[var(--tone-border)] pt-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[var(--tone-ink-muted)]">
                        {copy.delivery.mcpConfigTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("mcp-json", mcpConfigJson)}
                        className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[11px] font-medium text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-75"
                      >
                        {copiedKey === "mcp-json" ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>
                          {copiedKey === "mcp-json"
                            ? copy.actions.copied
                            : copy.delivery.copyMcpConfig}
                        </span>
                      </button>
                    </div>
                    <pre
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-code-surface overflow-x-auto p-3 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                    >
                      {mcpConfigJson}
                    </pre>
                  </div>
                </div>
              </div>
            ) : tab === "registry" && isTone ? (
              <div className="space-y-3">
                <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                      {copy.delivery.registryTitle}
                    </span>
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="flex items-center gap-3 text-[11px]"
                    >
                      <a
                        href={toneRegistryIndexUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                      >
                        <span>registry.json</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={toneLlmsUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                      >
                        <span>llms.txt</span>
                        <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>

                  <div
                    role="group"
                    aria-label={copy.delivery.registryPackagesLabel}
                    className="flex flex-wrap items-center gap-1.5"
                  >
                    {TONE_REGISTRY_PACKAGES.map((pkg) => {
                      const active = selectedRegistryPkg === pkg;
                      return (
                        <button
                          key={pkg}
                          type="button"
                          aria-pressed={active}
                          onClick={() => {
                            setSelectedRegistryPkg(pkg);
                            setCopiedKey(null);
                          }}
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className={[
                            "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            active
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {pkg}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink)]" />
                      <code
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="truncate text-xs text-[var(--tone-ink)]"
                      >
                        {toneRegistryCmd}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy(`registry-${selectedRegistryPkg}`, toneRegistryCmd)}
                      className="tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
                    >
                      {copiedKey === `registry-${selectedRegistryPkg}` ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedKey === `registry-${selectedRegistryPkg}`
                          ? copy.actions.copied
                          : copy.actions.copy}
                      </span>
                    </button>
                  </div>

                  <div className="border-t border-[var(--tone-border)] pt-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="text-[11px] text-[var(--tone-ink-muted)]"
                      >
                        {copy.delivery.registryComponentsJsonTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("tone-components-json", toneComponentsJson)}
                        className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[11px] font-medium text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-75"
                      >
                        {copiedKey === "tone-components-json" ? (
                          <Check className="h-3 w-3" />
                        ) : (
                          <Copy className="h-3 w-3" />
                        )}
                        <span>
                          {copiedKey === "tone-components-json"
                            ? copy.actions.copied
                            : copy.delivery.copyComponentsJson}
                        </span>
                      </button>
                    </div>
                    <pre
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-code-surface overflow-x-auto p-3 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                    >
                      {toneComponentsJson}
                    </pre>
                  </div>
                </div>

                <div className="space-y-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
                  <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                    {copy.delivery.nativeExportsTitle}
                  </div>
                  <div className="divide-y divide-[var(--tone-border-subtle)] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)]">
                    {TONE_NATIVE_EXPORTS.map((target) => {
                      const targetUrl = `${origin}/r/tone/native/${target.file}`;
                      const curlCmd = `curl -fsSL "${targetUrl}" -o ${target.file}`;
                      const curlCopyId = `native-curl-${target.id}`;
                      const isCurlCopied = copiedKey === curlCopyId;
                      return (
                        <div
                          key={target.id}
                          className="flex flex-wrap items-center justify-between gap-2 px-3 py-2"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span className="inline-flex shrink-0 items-center rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-secondary)]">
                              {target.label}
                            </span>
                            <code
                              style={{ fontFamily: "var(--tone-font-mono)" }}
                              className="truncate text-xs text-[var(--tone-ink)]"
                            >
                              {target.file}
                            </code>
                          </div>
                          <div className="flex shrink-0 items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => handleCopy(curlCopyId, curlCmd)}
                              title={curlCmd}
                              className="tone-surface tone-pressable tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                            >
                              {isCurlCopied ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <Copy className="h-3 w-3" />
                              )}
                              <span style={{ fontFamily: "var(--tone-font-mono)" }}>
                                {isCurlCopied ? copy.actions.copied : copy.delivery.copyCurl}
                              </span>
                            </button>
                            <a
                              href={targetUrl}
                              download={target.file}
                              aria-label={target.file}
                              title={target.file}
                              className="tone-surface tone-pressable tone-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-md)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                            >
                              <Download className="h-3.5 w-3.5" />
                            </a>
                            <a
                              href={targetUrl}
                              target="_blank"
                              rel="noreferrer"
                              aria-label={`${copy.delivery.openFile} ${target.file}`}
                              title={targetUrl}
                              className="tone-surface tone-pressable tone-focus inline-flex h-7 w-7 items-center justify-center rounded-[var(--tone-radius-md)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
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
            ) : tab === "local" ? (
              <div className="space-y-4">
                <div className="space-y-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 shadow-[var(--tone-shadow-xs)]">
                  <div className="space-y-0.5">
                    <div className="text-[length:var(--tone-text-caption)] font-semibold text-[var(--tone-ink)]">
                      {copy.delivery.cliTitle}
                    </div>
                    <div className="text-[11px] text-[var(--tone-ink-muted)]">
                      {copy.delivery.cliHint}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink)]" />
                      <code
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="truncate text-xs text-[var(--tone-ink)]"
                      >
                        {cliCommand}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("cli", cliCommand)}
                      className="tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
                    >
                      {copiedKey === "cli" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === "cli" ? copy.actions.copied : copy.actions.copy}</span>
                    </button>
                  </div>
                </div>

                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
                      {copy.delivery.shellFallbackTitle}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {(
                        [
                          { id: "unix", label: copy.delivery.shellUnix },
                          { id: "powershell", label: copy.delivery.shellPs },
                        ] as const
                      ).map((plat) => (
                        <button
                          key={plat.id}
                          type="button"
                          aria-pressed={shellPlatform === plat.id}
                          onClick={() => setShellPlatform(plat.id)}
                          className={[
                            "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            shellPlatform === plat.id
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {plat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
                      <code
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="truncate text-xs text-[var(--tone-ink-secondary)]"
                      >
                        {activeLocalCommand}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("local", activeLocalCommand)}
                      className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                    >
                      {copiedKey === "local" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === "local" ? copy.actions.copied : copy.actions.copy}</span>
                    </button>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 text-[length:var(--tone-text-sm)] shadow-[var(--tone-shadow-xs)]">
                  <div className="min-w-0 space-y-0.5">
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="font-medium text-[var(--tone-ink)]"
                    >
                      tonenote-{slug}.zip
                    </div>
                    <div className="truncate text-[11px] text-[var(--tone-ink-muted)]">
                      {copy.delivery.zipContentsHint}
                    </div>
                  </div>
                  <a
                    href={zipUrl}
                    download={`tonenote-${slug}.zip`}
                    className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3.5 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.actions.downloadZip}</span>
                  </a>
                </div>
              </div>
            ) : tab === "prompt" ? (
              <div className="space-y-3.5">
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPreset("slim")}
                    className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {copy.delivery.presetSlim}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("current")}
                    className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {copy.delivery.presetCurrent}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("core")}
                    className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {copy.delivery.presetCore}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("full")}
                    className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
                  >
                    {copy.delivery.presetFull}
                  </button>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {systemScenes.map((scene) => {
                      const checked = selectedScenes.includes(scene.id);
                      return (
                        <button
                          key={scene.id}
                          type="button"
                          aria-pressed={checked}
                          onClick={() => toggleScene(scene.id)}
                          className={[
                            "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2.5 py-1 text-[length:var(--tone-text-sm)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                            checked
                              ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                              : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                          ].join(" ")}
                        >
                          {scene.title[locale]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {!promptLoading && promptText ? (
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular text-[11px] text-[var(--tone-ink-muted)]"
                      >
                        {promptText.length.toLocaleString()} chars ·{" "}
                        {formatTokenCount(promptText.length)}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      disabled={promptLoading || !promptText}
                      onClick={() => handleCopy("prompt", promptText)}
                      className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {copiedKey === "prompt" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </button>
                  </div>
                </div>

                <pre
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-code-surface max-h-[32vh] overflow-auto p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {promptLoading ? copy.delivery.loadingPayload : promptText}
                </pre>
              </div>
            ) : tab === "css" ? (
              <div className="space-y-3.5">
                <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                  {activeCssMeta.hint}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {(["tailwind-v4", "shadcn", "tokens-css", "design-md"] as const).map(
                      (formatId) => {
                        const active = cssFormat === formatId;
                        return (
                          <button
                            key={formatId}
                            type="button"
                            aria-pressed={active}
                            onClick={() => {
                              setCssFormat(formatId);
                              setCopiedKey(null);
                            }}
                            className={[
                              "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                              active
                                ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                                : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                            ].join(" ")}
                          >
                            {cssFormatMeta[formatId].label}
                          </button>
                        );
                      }
                    )}
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={cssExportLoading || !cssExportText}
                      onClick={() => handleCopy(`css-${cssFormat}`, cssExportText)}
                      className="tone-surface tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {copiedKey === `css-${cssFormat}` ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedKey === `css-${cssFormat}` ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </button>
                    <button
                      type="button"
                      disabled={cssExportLoading || !cssExportText}
                      onClick={() =>
                        downloadTextFile(activeCssMeta.filename, cssExportText, activeCssMeta.mime)
                      }
                      className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{activeCssMeta.downloadLabel}</span>
                    </button>
                  </div>
                </div>

                <pre
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-code-surface max-h-[32vh] overflow-auto p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {cssExportLoading
                    ? copy.delivery.loadingPayload
                    : cssExportText.slice(0, 16000) +
                      (cssExportText.length > 16000
                        ? `\n… (copy or download ${activeCssMeta.filename} for complete file)`
                        : "")}
                </pre>
              </div>
            ) : (
              <div className="space-y-3.5">
                <p className="text-[length:var(--tone-text-sm)] leading-relaxed text-[var(--tone-ink-muted)]">
                  {copy.delivery.figmaHint}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      aria-pressed={tokenFormat === "figma"}
                      onClick={() => setTokenFormat("figma")}
                      className={[
                        "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        tokenFormat === "figma"
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {copy.delivery.formatFigma}
                    </button>
                    <button
                      type="button"
                      aria-pressed={tokenFormat === "dtcg"}
                      onClick={() => setTokenFormat("dtcg")}
                      className={[
                        "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-3 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                        tokenFormat === "dtcg"
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {copy.delivery.formatDtcg}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={tokenJsonLoading || !tokenJsonText}
                      onClick={() => handleCopy("figma-json", tokenJsonText)}
                      className="tone-surface tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {copiedKey === "figma-json" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>
                        {copiedKey === "figma-json" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </button>
                    <a
                      href={activeTokenUrl}
                      download={activeTokenFilename}
                      className="tone-pressable tone-focus inline-flex h-8 items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{copy.actions.downloadJson}</span>
                    </a>
                  </div>
                </div>

                <pre
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-code-surface max-h-[32vh] overflow-auto p-4 text-[11px] leading-relaxed text-[var(--tone-ink-secondary)]"
                >
                  {tokenJsonLoading
                    ? copy.delivery.loadingPayload
                    : tokenJsonText.slice(0, 14000) +
                      (tokenJsonText.length > 14000
                        ? "\n… (download full JSON for all tokens)"
                        : "")}
                </pre>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="tone-chrome-glass-footer relative z-10 mt-6 flex items-center justify-between border-t pt-4 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            <label className="flex cursor-pointer items-center gap-2 transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]">
              <input
                type="checkbox"
                checked={cjkEnabled}
                onChange={(e) => setCjkEnabled(e.target.checked)}
                className="accent-[var(--tone-accent)]"
              />
              <span>{copy.delivery.cjkToggle}</span>
            </label>

            <div className="flex items-center gap-4">
              {isTone ? (
                <a
                  href={toneLlmsUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-secondary)] hover:text-[var(--tone-ink)] hover:underline"
                >
                  <span>llms.txt</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              ) : null}
              <a
                href={skillUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-accent-ink)] hover:underline"
              >
                <span>SKILL.md</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
