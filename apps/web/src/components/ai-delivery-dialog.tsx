import * as React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { Check, Copy, Download, ExternalLink, Terminal, X } from "lucide-react";
import { buildSingleFilePrompt, type BrandSceneId } from "@tonenote/core";
import { tonenoteBundle } from "@tonenote/core/generated";
import { useGallery } from "@/state/gallery-store";
import { getGalleryCopy } from "@/lib/i18n";

export function AiDeliveryDialog() {
  const { locale, cjkEnabled, setCjkEnabled, deliveryBrandSlug, closeDelivery } = useGallery();
  const copy = getGalleryCopy(locale);
  const [tab, setTab] = React.useState<"agent" | "local" | "prompt">("agent");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);
  const [selectedScenes, setSelectedScenes] = React.useState<BrandSceneId[]>([
    "primitives",
    "landing",
    "workspace",
  ]);

  const brand = React.useMemo(
    () => tonenoteBundle.brands.find((b) => b.manifest.slug === deliveryBrandSlug),
    [deliveryBrandSlug]
  );

  React.useEffect(() => {
    if (brand) {
      setSelectedScenes(["primitives", "landing", "workspace"]);
      setTab("agent");
    }
  }, [brand?.manifest.slug]);

  if (!brand) return null;

  const slug = brand.manifest.slug;
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.cherrybook.cc";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";

  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const zipUrl = `${origin}/packs/${slug}/bundle.zip${cjkQuery}`;

  const agentPrompt =
    locale === "zh"
      ? `请先阅读 ${brand.manifest.name.en} 设计系统的 SKILL 入口：${skillUrl}\n依目录按需查阅 DESIGN.md、tokens.css 与对应场景 examples/*.tsx，保持现有工程结构与状态逻辑不变，以同一视觉法度重构界面。`
      : `Read ${brand.manifest.name.en}'s SKILL.md entry: ${skillUrl}\nInspect DESIGN.md, tokens.css, and the matching examples/*.tsx scenes on demand, then apply the design system cleanly within this codebase.`;

  const localCommand = `mkdir -p .tonenote/${slug} && curl -fsSL "${zipUrl}" -o /tmp/tn-${slug}.zip && unzip -oq /tmp/tn-${slug}.zip -d .tonenote && rm -f /tmp/tn-${slug}.zip`;

  const singleFilePrompt = buildSingleFilePrompt(brand, {
    sceneIds: selectedScenes,
    includeCjk: cjkEnabled,
  });

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1600);
    } catch {
      // ignore
    }
  };

  const toggleScene = (sceneId: BrandSceneId) => {
    setSelectedScenes((prev) =>
      prev.includes(sceneId) ? prev.filter((id) => id !== sceneId) : [...prev, sceneId]
    );
  };

  return (
    <Dialog.Root open={Boolean(brand)} onOpenChange={(open) => !open && closeDelivery()}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/35 backdrop-blur-[2px]" />
        <Dialog.Content className="fixed top-1/2 left-1/2 z-50 flex max-h-[86vh] w-[min(92vw,660px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[16px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] p-7 text-[var(--gallery-ink)] shadow-2xl focus:outline-none">
          {/* Header */}
          <div className="flex items-center justify-between">
            <Dialog.Title className="text-base font-medium tracking-tight">
              {brand.manifest.name[locale]}
            </Dialog.Title>
            <Dialog.Close asChild>
              <button
                type="button"
                aria-label="Close"
                className="rounded-[6px] p-1 text-[var(--gallery-muted)] hover:bg-[var(--gallery-subtle)] hover:text-[var(--gallery-ink)]"
              >
                <X className="h-4 w-4" />
              </button>
            </Dialog.Close>
          </div>

          {/* Quiet Segmented Tabs */}
          <div className="mt-5 flex items-center gap-5 border-b border-[var(--gallery-border)] text-xs">
            {(
              [
                { id: "agent", label: copy.delivery.tabAgent },
                { id: "local", label: copy.delivery.tabLocal },
                { id: "prompt", label: copy.delivery.tabPrompt },
              ] as const
            ).map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`pb-2.5 -mb-px transition-colors ${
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
          <div className="mt-6 flex-1 space-y-5 overflow-y-auto">
            {tab === "agent" ? (
              <div className="rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4">
                <pre className="whitespace-pre-wrap font-mono text-xs leading-relaxed text-[var(--gallery-secondary)]">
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
            ) : tab === "local" ? (
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-4 py-3">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Terminal className="h-4 w-4 shrink-0 text-[var(--gallery-muted)]" />
                    <code className="truncate font-mono text-xs text-[var(--gallery-secondary)]">
                      {localCommand}
                    </code>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleCopy("local", localCommand)}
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

                <div className="flex items-center justify-between rounded-[12px] border border-[var(--gallery-border)] px-4 py-3 text-xs">
                  <span className="font-mono text-[var(--gallery-muted)]">
                    tonenote-{slug}.zip
                  </span>
                  <a
                    href={zipUrl}
                    download={`tonenote-${slug}.zip`}
                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{copy.actions.downloadZip}</span>
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-1.5">
                    {brand.manifest.scenes.map((scene) => {
                      const checked = selectedScenes.includes(scene.id);
                      return (
                        <button
                          key={scene.id}
                          type="button"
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

                  <button
                    type="button"
                    onClick={() => handleCopy("prompt", singleFilePrompt)}
                    className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--gallery-ink)] px-3.5 py-1.5 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
                  >
                    {copiedKey === "prompt" ? (
                      <Check className="h-3.5 w-3.5" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}</span>
                  </button>
                </div>

                <pre className="max-h-[34vh] overflow-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-4 font-mono text-[11px] leading-relaxed text-[var(--gallery-secondary)]">
                  {singleFilePrompt}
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
