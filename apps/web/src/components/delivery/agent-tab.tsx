import { Check, Copy, Terminal } from "lucide-react";
import type { getGalleryCopy } from "@/lib/i18n";

export function DeliveryAgentTab({
  agentPrompt,
  shadcnThemeCmd,
  mcpUrl,
  mcpConfigJson,
  copiedKey,
  onCopy,
  copy,
}: {
  agentPrompt: string;
  shadcnThemeCmd: string;
  mcpUrl: string;
  mcpConfigJson: string;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  return (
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
            onClick={() => onCopy("agent", agentPrompt)}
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

      {/* Universal 1-line shadcn v3 theme install */}
      <div className="flex items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] px-4 py-3 shadow-[var(--tone-shadow-xs)]">
        <div className="flex min-w-0 items-center gap-2.5">
          <Terminal className="h-4 w-4 shrink-0 text-[var(--tone-ink-muted)]" />
          <code
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="truncate text-xs text-[var(--tone-ink)]"
          >
            {shadcnThemeCmd}
          </code>
        </div>
        <button
          type="button"
          onClick={() => onCopy("agent-shadcn", shadcnThemeCmd)}
          className="tone-surface tone-pressable tone-focus inline-flex h-8 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copiedKey === "agent-shadcn" ? (
            <Check className="h-3.5 w-3.5" />
          ) : (
            <Copy className="h-3.5 w-3.5" />
          )}
          <span>{copiedKey === "agent-shadcn" ? copy.actions.copied : copy.actions.copy}</span>
        </button>
      </div>

      <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-card)] p-4 text-[length:var(--tone-text-sm)] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0 space-y-0.5">
            <div className="text-[11px] text-[var(--tone-ink-muted)]">{copy.delivery.mcpHint}</div>
            <code
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="block truncate text-xs text-[var(--tone-ink)]"
            >
              {mcpUrl}
            </code>
          </div>
          <button
            type="button"
            onClick={() => onCopy("mcp", mcpUrl)}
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
              onClick={() => onCopy("mcp-json", mcpConfigJson)}
              className="tone-focus inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] px-1 py-0.5 text-[11px] font-medium text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-75"
            >
              {copiedKey === "mcp-json" ? (
                <Check className="h-3 w-3" />
              ) : (
                <Copy className="h-3 w-3" />
              )}
              <span>
                {copiedKey === "mcp-json" ? copy.actions.copied : copy.delivery.copyMcpConfig}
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
  );
}
