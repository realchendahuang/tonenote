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

const STATION_BATCH = ALDER_METRICS.fleetSyncBatch;

const STREAM_SAMPLE_ZH = `### 格尔木 B3 储能遥测巡检简报

边缘写入网关已切换至 15 秒压缩遥测帧，跨区域采集延迟显著下降：

- 已校验 \`${STATION_BATCH}\` 座储能场站（\`${ALDER_METRICS.onlineInverters.toLocaleString("en-US")}\` 台在线逆变器）
- 已核对 \`tariff-rules.ts\` 华东峰谷电价窗口与低温充电倍率限幅
- 5 区域遥测 P95 延迟由 \`112 ms\` 降至 \`${ALDER_METRICS.telemetryP95Ms} ms\`

\`\`\`bash
alder-cli telemetry verify --site qinghai-b3
\`\`\``;

const STREAM_SAMPLE_EN = `### Golmud B3 Telemetry Verification Summary

Edge ingest gateways now run 15-second compressed telemetry frames with zero write contention:

- Verified \`${STATION_BATCH}\` storage stations (\`${ALDER_METRICS.onlineInverters.toLocaleString("en-US")}\` online inverters)
- Audited \`tariff-rules.ts\` peak-valley windows and sub-zero C-rate caps
- Reduced 5-region telemetry P95 latency from \`112 ms\` to \`${ALDER_METRICS.telemetryP95Ms} ms\`

\`\`\`bash
alder-cli telemetry verify --site qinghai-b3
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

  return (
    <div className="w-full max-w-lg overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)]">
      <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-4 py-2">
        <ToneBadge size="md" tone={streaming ? "accent" : "success"}>
          {streaming ? t("流式输出中...", "Streaming...") : t("流式 Markdown", "Stream Markdown")}
        </ToneBadge>
        <ToneButton variant="secondary" size="sm" onClick={replay}>
          <RotateCcw className="h-3 w-3" />
          <span>{t("重播流式输出", "Replay stream")}</span>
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
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"pending" | "accepted" | "reverted">("pending");

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <div className="mb-3 flex items-center justify-between text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="font-mono text-[var(--tone-ink-muted)]">client-pool.ts:42</span>
          <ToneBadge
            tone={status === "accepted" ? "success" : status === "reverted" ? "warning" : "neutral"}
          >
            {status === "accepted"
              ? t("已采纳", "Accepted")
              : status === "reverted"
                ? t("已回退", "Reverted")
                : t("待审阅", "Pending")}
          </ToneBadge>
        </div>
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
      </div>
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
