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
import * as React from "react";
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

type DeliveryTab = "agent" | "local" | "prompt" | "css" | "figma";
type ShellPlatform = "unix" | "powershell";
type CssPresetFormat = "tailwind-v4" | "shadcn" | "tokens-css" | "design-md";
type TokenJsonFormat = "dtcg" | "figma";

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
      setCssFormat("tailwind-v4");
      setCopiedKey(null);
    }
  }, [system, activeInitialScene]);

  // On-demand single-file prompt assembly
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

  // On-demand Tailwind v4 / shadcn/ui / tokens.css / DESIGN.md generation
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

  // On-demand W3C DTCG / Figma Variables JSON fetch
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
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.cherrybook.cc";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";

  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const zipUrl = `${origin}/packs/${slug}/bundle.zip${cjkQuery}`;
  const mcpUrl = `${origin}/mcp`;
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
        <Dialog.Overlay className="fixed inset-0 z-[1000] bg-black/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-[1001] flex max-h-[86vh] w-[min(92vw,680px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[16px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] p-7 text-[var(--gallery-ink)] shadow-2xl focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <Dialog.Title className="text-base font-medium tracking-tight">
                {system.name[locale]}
              </Dialog.Title>
              <span className="rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2 py-0.5 text-[10px] font-medium text-[var(--gallery-muted)]">
                {system.kind === "theme" ? copy.home.galleries.theme : copy.home.galleries.brand}
              </span>
            </div>
            <Dialog.Description className="sr-only">{copy.delivery.description}</Dialog.Description>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close"
                className="rounded-[6px] p-1 text-[var(--gallery-muted)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* ARIA Compliant Segmented Tabs */}
          <div
            role="tablist"
            aria-label={system.name[locale]}
            className="mt-5 flex flex-wrap items-center gap-5 border-b border-[var(--gallery-border)] text-xs"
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
                  className={`-mb-px pb-2.5 transition-colors focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none ${
                    active
                      ? "border-b border-[var(--gallery-ink)] font-medium text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Body */}
          <div
            id={`tn-delivery-panel-${tab}`}
            role="tabpanel"
            aria-labelledby={`tn-delivery-tab-${tab}`}
            className="mt-6 flex-1 space-y-4 overflow-y-auto"
          >
            {tab === "agent" ? (
              <div className="space-y-3">
                <div className="rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4">
                  <pre className="font-mono text-xs leading-relaxed whitespace-pre-wrap text-[var(--gallery-secondary)]">
                    {agentPrompt}
                  </pre>
                  <div className="mt-4 flex justify-end">
                    <button
                      type="button"
                      onClick={() => handleCopy("agent", agentPrompt)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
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

                <div className="space-y-3 rounded-[12px] border border-[var(--gallery-border)] p-4 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <div className="text-[11px] text-[var(--gallery-muted)]">
                        {copy.delivery.mcpHint}
                      </div>
                      <code className="block truncate font-mono text-xs text-[var(--gallery-ink)]">
                        {mcpUrl}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("mcp", mcpUrl)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--gallery-subtle)]"
                    >
                      {copiedKey === "mcp" ? (
                        <Check className="h-3.5 w-3.5" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      <span>{copiedKey === "mcp" ? copy.actions.copied : copy.actions.copy}</span>
                    </button>
                  </div>

                  <div className="border-t border-[var(--gallery-border)] pt-3">
                    <div className="mb-2 flex items-center justify-between gap-2">
                      <span className="text-[11px] text-[var(--gallery-muted)]">
                        {copy.delivery.mcpConfigTitle}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy("mcp-json", mcpConfigJson)}
                        className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[var(--gallery-ink)] hover:opacity-75"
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
                    <pre className="overflow-x-auto rounded-[8px] bg-[var(--gallery-bg)] p-3 font-mono text-[11px] leading-relaxed text-[var(--gallery-secondary)]">
                      {mcpConfigJson}
                    </pre>
                  </div>
                </div>
              </div>
            ) : tab === "local" ? (
              <div className="space-y-4">
                {/* One-Click ToneNote CLI Quick Pull */}
                <div className="space-y-2 rounded-[12px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] p-4">
                  <div className="space-y-0.5">
                    <div className="text-xs font-medium text-[var(--gallery-ink)]">
                      {copy.delivery.cliTitle}
                    </div>
                    <div className="text-[11px] text-[var(--gallery-muted)]">
                      {copy.delivery.cliHint}
                    </div>
                  </div>
                  <div className="flex items-center justify-between gap-2 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 py-2.5">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Terminal className="h-4 w-4 shrink-0 text-[var(--gallery-ink)]" />
                      <code className="truncate font-mono text-xs text-[var(--gallery-ink)]">
                        {cliCommand}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("cli", cliCommand)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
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

                {/* Direct Shell ZIP Fetch Fallback */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[11px] font-medium text-[var(--gallery-muted)]">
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
                          className={`rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors ${
                            shellPlatform === plat.id
                              ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                              : "border-[var(--gallery-border)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                          }`}
                        >
                          {plat.label}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-4 py-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <Terminal className="h-4 w-4 shrink-0 text-[var(--gallery-muted)]" />
                      <code className="truncate font-mono text-xs text-[var(--gallery-secondary)]">
                        {activeLocalCommand}
                      </code>
                    </div>
                    <button
                      type="button"
                      onClick={() => handleCopy("local", activeLocalCommand)}
                      className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--gallery-subtle)]"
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

                <div className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--gallery-border)] px-4 py-3 text-xs">
                  <div className="min-w-0 space-y-0.5">
                    <div className="font-mono text-[var(--gallery-ink)]">tonenote-{slug}.zip</div>
                    <div className="truncate text-[11px] text-[var(--gallery-muted)]">
                      {copy.delivery.zipContentsHint}
                    </div>
                  </div>
                  <a
                    href={zipUrl}
                    download={`tonenote-${slug}.zip`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--gallery-ink)] hover:bg-[var(--gallery-subtle)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.actions.downloadZip}</span>
                  </a>
                </div>
              </div>
            ) : tab === "prompt" ? (
              <div className="space-y-3.5">
                {/* Quick Presets */}
                <div className="flex flex-wrap items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => applyPreset("slim")}
                    className="rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.delivery.presetSlim}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("current")}
                    className="rounded-full border border-[var(--gallery-border)] px-2.5 py-1 text-[11px] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.delivery.presetCurrent}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("core")}
                    className="rounded-full border border-[var(--gallery-border)] px-2.5 py-1 text-[11px] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.delivery.presetCore}
                  </button>
                  <button
                    type="button"
                    onClick={() => applyPreset("full")}
                    className="rounded-full border border-[var(--gallery-border)] px-2.5 py-1 text-[11px] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.delivery.presetFull}
                  </button>
                </div>

                {/* Scene Checkboxes + Live Size/Token Badge + Copy */}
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
                          className={`rounded-[7px] border px-2.5 py-1 text-xs transition-colors ${
                            checked
                              ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                              : "border-[var(--gallery-border)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                          }`}
                        >
                          {scene.title[locale]}
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {!promptLoading && promptText ? (
                      <span className="font-mono text-[11px] text-[var(--gallery-muted)] tabular-nums">
                        {promptText.length.toLocaleString()} chars ·{" "}
                        {formatTokenCount(promptText.length)}
                      </span>
                    ) : null}
                    <button
                      type="button"
                      disabled={promptLoading || !promptText}
                      onClick={() => handleCopy("prompt", promptText)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85 disabled:opacity-50"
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

                <pre className="max-h-[32vh] overflow-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4 font-mono text-[11px] leading-relaxed text-[var(--gallery-secondary)]">
                  {promptLoading ? copy.delivery.loadingPayload : promptText}
                </pre>
              </div>
            ) : tab === "css" ? (
              <div className="space-y-3.5">
                <p className="text-xs leading-relaxed text-[var(--gallery-muted)]">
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
                            className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                              active
                                ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                                : "border-[var(--gallery-border)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                            }`}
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
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--gallery-subtle)] disabled:opacity-50"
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
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85 disabled:opacity-50"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{activeCssMeta.downloadLabel}</span>
                    </button>
                  </div>
                </div>

                <pre className="max-h-[32vh] overflow-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4 font-mono text-[11px] leading-relaxed text-[var(--gallery-secondary)]">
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
                <p className="text-xs leading-relaxed text-[var(--gallery-muted)]">
                  {copy.delivery.figmaHint}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      aria-pressed={tokenFormat === "figma"}
                      onClick={() => setTokenFormat("figma")}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                        tokenFormat === "figma"
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                          : "border-[var(--gallery-border)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                      }`}
                    >
                      {copy.delivery.formatFigma}
                    </button>
                    <button
                      type="button"
                      aria-pressed={tokenFormat === "dtcg"}
                      onClick={() => setTokenFormat("dtcg")}
                      className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors ${
                        tokenFormat === "dtcg"
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                          : "border-[var(--gallery-border)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                      }`}
                    >
                      {copy.delivery.formatDtcg}
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={tokenJsonLoading || !tokenJsonText}
                      onClick={() => handleCopy("figma-json", tokenJsonText)}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1.5 text-xs font-medium hover:bg-[var(--gallery-subtle)] disabled:opacity-50"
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
                      className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>{copy.actions.downloadJson}</span>
                    </a>
                  </div>
                </div>

                <pre className="max-h-[32vh] overflow-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4 font-mono text-[11px] leading-relaxed text-[var(--gallery-secondary)]">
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

          {/* Quiet Footer Row */}
          <div className="mt-6 flex items-center justify-between border-t border-[var(--gallery-border)] pt-4 text-xs text-[var(--gallery-muted)]">
            <label className="flex cursor-pointer items-center gap-2 hover:text-[var(--gallery-ink)]">
              <input
                type="checkbox"
                checked={cjkEnabled}
                onChange={(e) => setCjkEnabled(e.target.checked)}
                className="accent-[var(--gallery-ink)]"
              />
              <span>{copy.delivery.cjkToggle}</span>
            </label>

            <a
              href={skillUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 font-mono hover:text-[var(--gallery-ink)]"
            >
              <span>SKILL.md</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
