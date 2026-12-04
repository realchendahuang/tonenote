import * as Dialog from "@radix-ui/react-dialog";
import { buildSingleFilePrompt, type SystemManifest, type SystemSceneId } from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { ExternalLink, X } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { DeliveryAgentTab } from "@/components/delivery/agent-tab";
import { DeliveryCssTab } from "@/components/delivery/css-tab";
import { DeliveryFigmaTab } from "@/components/delivery/figma-tab";
import { DeliveryLocalTab } from "@/components/delivery/local-tab";
import { DeliveryPromptTab } from "@/components/delivery/prompt-tab";
import { DeliveryRegistryNativeTab } from "@/components/delivery/registry-native-tab";
import {
  getNativeExportTargets,
  type CssPresetFormat,
  type DeliveryTab,
  type ShellPlatform,
  type TokenJsonFormat,
  type ToneRegistryPackage,
} from "@/components/delivery/types";
import { TONE_SPRING_SNAPPY } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import {
  DEFAULT_SYSTEM_SCENES,
  fetchPackText,
  fetchSystemPackForPrompt,
  getCachedSystemManifest,
  loadSystemManifest,
} from "@/lib/pack-client";
import { useGallery } from "@/state/gallery-store";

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

  // Fetch compiled Tailwind v4, shadcn, tokens.css, and DESIGN.md directly from Worker endpoints
  React.useEffect(() => {
    if (!system || tab !== "css") return;
    let active = true;
    setCssExportLoading(true);
    const cjkParam = cjkEnabled ? "?cjk=1" : "";
    const endpointMap: Record<CssPresetFormat, string> = {
      "tailwind-v4": `/packs/${system.slug}/tailwind-v4.css${cjkParam}`,
      shadcn: `/packs/${system.slug}/shadcn-theme.css${cjkParam}`,
      "tokens-css": `/packs/${system.slug}/tokens.css${cjkParam}`,
      "design-md": `/packs/${system.slug}/DESIGN.md${cjkParam}`,
    };

    fetchPackText(endpointMap[cssFormat])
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
  const shadcnThemeCmd = isTone
    ? `npx shadcn@latest add ${origin}/r/tone/all.json`
    : `npx shadcn@latest add ${origin}/r/${slug}/theme.json${cjkQuery}`;
  const nativeTargets = getNativeExportTargets(origin, slug);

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

  const tabItems: Array<{ id: DeliveryTab; label: string }> = [
    { id: "agent", label: copy.delivery.tabAgent },
    { id: "registry", label: copy.delivery.tabRegistry },
    { id: "local", label: copy.delivery.tabLocal },
    { id: "prompt", label: copy.delivery.tabPrompt },
    { id: "css", label: copy.delivery.tabCss },
    { id: "figma", label: copy.delivery.tabFigma },
  ];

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

          {/* Body */}
          <div
            id={`tn-delivery-panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tn-delivery-tab-${tab}`}
            className="tone-overscroll-contain relative z-10 mt-5 flex-1 space-y-4 overflow-y-auto pr-0.5"
          >
            {tab === "agent" ? (
              <DeliveryAgentTab
                agentPrompt={agentPrompt}
                shadcnThemeCmd={shadcnThemeCmd}
                mcpUrl={mcpUrl}
                mcpConfigJson={mcpConfigJson}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                copy={copy}
              />
            ) : tab === "registry" ? (
              <DeliveryRegistryNativeTab
                isTone={isTone}
                slug={slug}
                origin={origin}
                cjkQuery={cjkQuery}
                selectedRegistryPkg={selectedRegistryPkg}
                onSelectRegistryPkg={(pkg) => {
                  setSelectedRegistryPkg(pkg);
                  setCopiedKey(null);
                }}
                nativeTargets={nativeTargets}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                copy={copy}
              />
            ) : tab === "local" ? (
              <DeliveryLocalTab
                slug={slug}
                cliCommand={cliCommand}
                shellPlatform={shellPlatform}
                onSelectPlatform={setShellPlatform}
                activeLocalCommand={activeLocalCommand}
                zipUrl={zipUrl}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                copy={copy}
              />
            ) : tab === "prompt" ? (
              <DeliveryPromptTab
                locale={locale}
                systemScenes={systemScenes}
                selectedScenes={selectedScenes}
                promptText={promptText}
                promptLoading={promptLoading}
                copiedKey={copiedKey}
                onApplyPreset={applyPreset}
                onToggleScene={toggleScene}
                onCopy={handleCopy}
                copy={copy}
              />
            ) : tab === "css" ? (
              <DeliveryCssTab
                slug={slug}
                cssFormat={cssFormat}
                onSelectCssFormat={(format) => {
                  setCssFormat(format);
                  setCopiedKey(null);
                }}
                cssExportText={cssExportText}
                cssExportLoading={cssExportLoading}
                shadcnThemeCmd={shadcnThemeCmd}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                copy={copy}
              />
            ) : (
              <DeliveryFigmaTab
                tokenFormat={tokenFormat}
                onSelectTokenFormat={setTokenFormat}
                tokenJsonText={tokenJsonText}
                tokenJsonLoading={tokenJsonLoading}
                activeTokenUrl={activeTokenUrl}
                activeTokenFilename={activeTokenFilename}
                nativeTargets={nativeTargets}
                copiedKey={copiedKey}
                onCopy={handleCopy}
                copy={copy}
              />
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
