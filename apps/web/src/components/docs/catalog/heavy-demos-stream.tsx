import {
  ToneInlineReview,
  ToneStreamMarkdown,
} from "@registry/systems/brands/tone/modules/ai-stream";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { RotateCcw } from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";
import { ALDER_METRICS } from "./demo-universe";

const SYNC_BATCH = ALDER_METRICS.workspaceSyncBatch;

const STREAM_SAMPLE_ZH = `### ToneNote 文档同步巡检简报

文档同步服务已切换至 15 秒增量快照协议，跨区域合并延迟显著下降：

- 已校验 \`${SYNC_BATCH}\` 个工作区（\`${ALDER_METRICS.activeDocs.toLocaleString("en-US")}\` 份活跃文档）
- 已核对 \`sync-policy.ts\` 冲突合并策略与弱网离线自动保存阈值
- 5 区域同步 P95 延迟由 \`112 ms\` 降至 \`${ALDER_METRICS.syncP95Ms} ms\`

\`\`\`bash
tonenote sync verify --workspace handbook-v3
\`\`\``;

const STREAM_SAMPLE_EN = `### ToneNote Doc Sync Verification Summary

Doc sync services now stream 15-second incremental snapshots with zero write contention:

- Verified \`${SYNC_BATCH}\` workspaces (\`${ALDER_METRICS.activeDocs.toLocaleString("en-US")}\` active docs)
- Audited \`sync-policy.ts\` conflict merge rules and offline auto-save thresholds
- Reduced 5-region sync P95 latency from \`112 ms\` to \`${ALDER_METRICS.syncP95Ms} ms\`

\`\`\`bash
tonenote sync verify --workspace handbook-v3
\`\`\``;

/**
 * Restored live streaming typewriter animation + Replay button from orig showcase.tsx.
 */
export function StreamMarkdownHeavyDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const fullText = t(STREAM_SAMPLE_ZH, STREAM_SAMPLE_EN);
  const [cursor, setCursor] = React.useState(fullText.length);
  const [streaming, setStreaming] = React.useState(false);

  React.useEffect(() => {
    setCursor(fullText.length);
    setStreaming(false);
  }, [fullText]);

  React.useEffect(() => {
    if (!streaming) return;
    if (cursor >= fullText.length) {
      setStreaming(false);
      return;
    }
    const id = window.setInterval(() => {
      setCursor((prev) => Math.min(fullText.length, prev + 5));
    }, 28);
    return () => window.clearInterval(id);
  }, [streaming, cursor, fullText.length]);

  const replay = () => {
    setCursor(10);
    setStreaming(true);
  };

  const replayLabel = t("重播流式输出", "Replay stream");

  return (
    <div className="relative w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="absolute end-3 top-3 flex items-center gap-1.5">
        {streaming ? (
          <ToneBadge size="sm" tone="accent">
            {t("流式输出中...", "Streaming...")}
          </ToneBadge>
        ) : (
          <ToneButton
            variant="ghost"
            size="icon-sm"
            onClick={replay}
            aria-label={replayLabel}
            title={replayLabel}
          >
            <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </ToneButton>
        )}
      </div>
      <ToneStreamMarkdown
        mode="streaming"
        isAnimating={streaming}
        caret={streaming ? "block" : undefined}
        className="[&_h3:first-child]:pe-10"
      >
        {fullText.slice(0, cursor)}
      </ToneStreamMarkdown>
    </div>
  );
}

export function InlineReviewHeavyDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"pending" | "accepted" | "reverted">("pending");

  return (
    <div className="w-full max-w-lg space-y-3">
      <ToneInlineReview
        original="maxRetries: 1, timeoutMs: 2000, keepAlive: false"
        proposed="maxRetries: 3, timeoutMs: 5000, keepAlive: true"
        confidence={0.96}
        source={{ label: "client-pool.ts:42" }}
        status={status}
        onStatusChange={setStatus}
        rationale={t(
          "开启长连接与指数退避，可减少 92% 的瞬时连接抖动。",
          "Keep-alive with bounded retries removes 92% of connection spikes."
        )}
        locale={locale}
      />
      {status !== "pending" ? (
        <div className="flex justify-end">
          <ToneButton variant="secondary" size="sm" onClick={() => setStatus("pending")}>
            {t("重置审阅态", "Reset review")}
          </ToneButton>
        </div>
      ) : null}
    </div>
  );
}
