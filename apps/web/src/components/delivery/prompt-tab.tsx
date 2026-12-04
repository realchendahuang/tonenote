import type { Locale, SystemSceneId, SystemSceneIndexEntry } from "@tonenote/core";
import { Check, Copy } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";
import { formatTokenCount } from "./types";

export function DeliveryPromptTab({
  locale,
  systemScenes,
  selectedScenes,
  promptText,
  promptLoading,
  copiedKey,
  onApplyPreset,
  onToggleScene,
  onCopy,
  copy,
}: {
  locale: Locale;
  systemScenes: readonly SystemSceneIndexEntry[];
  selectedScenes: readonly SystemSceneId[];
  promptText: string;
  promptLoading: boolean;
  copiedKey: string | null;
  onApplyPreset: (preset: "slim" | "current" | "core" | "full") => void;
  onToggleScene: (sceneId: SystemSceneId) => void;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center gap-1.5">
        <button
          type="button"
          onClick={() => onApplyPreset("slim")}
          className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {copy.delivery.presetSlim}
        </button>
        <button
          type="button"
          onClick={() => onApplyPreset("current")}
          className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {copy.delivery.presetCurrent}
        </button>
        <button
          type="button"
          onClick={() => onApplyPreset("core")}
          className="tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
        >
          {copy.delivery.presetCore}
        </button>
        <button
          type="button"
          onClick={() => onApplyPreset("full")}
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
                onClick={() => onToggleScene(scene.id)}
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
              {promptText.length.toLocaleString()} chars · {formatTokenCount(promptText.length)}
            </span>
          ) : null}
          <button
            type="button"
            disabled={promptLoading || !promptText}
            onClick={() => onCopy("prompt", promptText)}
            className="tone-pressable tone-focus inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {copiedKey === "prompt" ? (
              <Check className="h-3.5 w-3.5" />
            ) : (
              <Copy className="h-3.5 w-3.5" />
            )}
            <span>{copiedKey === "prompt" ? copy.actions.copied : copy.actions.copy}</span>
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
  );
}
