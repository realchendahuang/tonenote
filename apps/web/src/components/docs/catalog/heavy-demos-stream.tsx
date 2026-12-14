import {
  ToneInlineReview,
  ToneStreamMarkdown,
} from "@registry/systems/brands/tone/modules/ai-stream";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { RotateCcw } from "lucide-react";
import * as React from "react";
import { COMPONENT_CATALOG_INDEX } from "../catalog-index";

const CATALOG_COUNT = COMPONENT_CATALOG_INDEX.length;

const STREAM_SAMPLE_ZH = `### 流式文档渲染

边缘连接池已切换至 \`WAL\` 单写者模式，跨区域查询延迟显著下降：

- 已生成 \`registry.json\`（${CATALOG_COUNT} 个组件条目）
- 已校验 \`manifest.json\`（全量类型安全）
- 12 区域冷启动 P99 由 \`218 ms\` 降至 \`34 ms\`

\`\`\`bash
pnpm validate:registry
\`\`\``;

const STREAM_SAMPLE_EN = `### Streaming Markdown

Edge connection pools now run single-writer \`WAL\` leases with zero read blocking:

- Compiled \`registry.json\` (${CATALOG_COUNT} catalog components)
- Audited \`manifest.json\` strict prop signatures
- Reduced 12-region P99 latency from \`218 ms\` to \`34 ms\`

\`\`\`bash
pnpm validate:registry
\`\`\``;

/**
 * Restored live streaming typewriter animation + Replay button from orig showcase.tsx.
 */
export function StreamMarkdownHeavyDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const fullText = isZh ? STREAM_SAMPLE_ZH : STREAM_SAMPLE_EN;
  const [cursor, setCursor] = React.useState(fullText.length);
  const [streaming, setStreaming] = React.useState(false);

  React.useEffect(() => {
    setCursor(fullText.length);
    setStreaming(false);
  }, [fullText]);

  React.useEffect(() => {
    if (!streaming) return;
    const id = window.setInterval(() => {
      setCursor((prev) => {
        if (prev >= fullText.length) {
          setStreaming(false);
          return fullText.length;
        }
        return Math.min(fullText.length, prev + 5);
      });
    }, 28);
    return () => window.clearInterval(id);
  }, [streaming, fullText.length]);

  const replay = () => {
    setCursor(10);
    setStreaming(true);
  };

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2">
        <ToneBadge size="md" tone={streaming ? "accent" : "success"}>
          {streaming
            ? isZh
              ? "流式输出中..."
              : "Streaming..."
            : isZh
              ? "流式 Markdown"
              : "Stream Markdown"}
        </ToneBadge>
        <ToneButton variant="secondary" size="sm" onClick={replay}>
          <RotateCcw className="h-3 w-3" />
          <span>{isZh ? "重播流式输出" : "Replay stream"}</span>
        </ToneButton>
      </div>
      <div className="p-4">
        <ToneStreamMarkdown
          mode="streaming"
          isAnimating={streaming}
          caret={streaming ? "block" : undefined}
        >
          {fullText.slice(0, cursor)}
        </ToneStreamMarkdown>
      </div>
    </div>
  );
}

export function InlineReviewHeavyDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<"pending" | "accepted" | "reverted">("pending");

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="mb-3 flex items-center justify-between text-[13px]">
          <span className="font-mono text-[var(--tone-ink-muted)]">client-pool.ts:42</span>
          <ToneBadge
            tone={status === "accepted" ? "success" : status === "reverted" ? "warning" : "neutral"}
          >
            {status}
          </ToneBadge>
        </div>
        <ToneInlineReview
          original="maxRetries: 1, timeoutMs: 2000, keepAlive: false"
          proposed="maxRetries: 3, timeoutMs: 5000, keepAlive: true"
          confidence={0.96}
          source={{ label: "client-pool.ts:42" }}
          status={status}
          onStatusChange={setStatus}
          rationale={
            isZh
              ? "开启长连接与指数退避，可减少 92% 的瞬时连接抖动。"
              : "Keep-alive with bounded retries removes 92% of connection spikes."
          }
          locale={locale}
        />
      </div>
      {status !== "pending" ? (
        <div className="flex justify-end">
          <ToneButton variant="secondary" size="sm" onClick={() => setStatus("pending")}>
            {isZh ? "重置审阅态" : "Reset review"}
          </ToneButton>
        </div>
      ) : null}
    </div>
  );
}
