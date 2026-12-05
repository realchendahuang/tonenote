import { Dialog } from "@base-ui/react/dialog";
import { ToneButton, ToneSwitch } from "@registry/systems/brands/tone/primitives";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import { Check, Copy, Download, ExternalLink, Sparkles, X } from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { useGallery } from "@/state/gallery-store";

export function AiDeliveryDialog() {
  const { locale, cjkEnabled, setCjkEnabled, deliverySystemSlug, closeDelivery } = useGallery();
  const copy = getGalleryCopy(locale);
  const [copied, setCopied] = React.useState(false);

  const system = React.useMemo(
    () => tonenoteGalleryIndex.systems.find((s) => s.slug === deliverySystemSlug),
    [deliverySystemSlug]
  );

  React.useEffect(() => {
    setCopied(false);
  }, [deliverySystemSlug, cjkEnabled, locale]);

  if (!system) return null;

  const slug = system.slug;
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.chendahuang.com";
  const cjkQuery = cjkEnabled ? "?cjk=1" : "";
  const skillUrl = `${origin}/packs/${slug}/SKILL.md${cjkQuery}`;
  const zipUrl = `${origin}/packs/${slug}/bundle.zip${cjkQuery}`;

  const agentPrompt =
    locale === "zh"
      ? `读取 ${skillUrl}，按 ${system.name.en} 规范实现当前界面。`
      : `Read ${skillUrl} and apply ${system.name.en} to this codebase.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(agentPrompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // ignore clipboard errors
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
          className="tone-chrome-glass-elevated tone-popup-motion fixed top-1/2 left-1/2 z-[1001] flex w-[min(92vw,520px)] -translate-x-1/2 -translate-y-1/2 flex-col overflow-hidden rounded-[var(--tone-radius-2xl)] border font-sans text-[var(--tone-ink)] focus-visible:outline-none"
        >
          {/* Header & Prompt Body */}
          <div className="relative z-10 space-y-4 p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <div className="flex min-w-0 items-center gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] bg-[var(--tone-accent-soft)] text-[var(--tone-accent-ink)]">
                  <Sparkles className="h-3.5 w-3.5" />
                </span>
                <Dialog.Title className="truncate text-[15px] font-semibold tracking-[-0.02em] text-[var(--tone-ink)]">
                  {system.name[locale]}
                </Dialog.Title>
              </div>
              <Dialog.Description className="sr-only">
                {copy.delivery.description}
              </Dialog.Description>
              <Dialog.Close
                aria-label="Close"
                className="tone-pressable tone-focus tone-touch-target inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              >
                <X className="h-4 w-4" />
              </Dialog.Close>
            </div>

            <pre className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]/80 p-3.5 font-mono text-[13px] leading-relaxed [overflow-wrap:anywhere] whitespace-pre-wrap text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
              {agentPrompt}
            </pre>

            <div className="flex items-center justify-between gap-3 pt-0.5">
              <div className="flex items-center gap-3.5 font-mono text-xs">
                <a
                  href={skillUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  <span>SKILL.md</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
                <a
                  href={slug === "tone" ? "/r/tone/llms.txt" : "/llms.txt"}
                  target="_blank"
                  rel="noreferrer"
                  className="tone-focus inline-flex items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                >
                  <span>llms.txt</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>

              <ToneButton variant="primary" size="sm" onClick={handleCopy}>
                {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? copy.actions.copied : copy.actions.copy}</span>
              </ToneButton>
            </div>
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
