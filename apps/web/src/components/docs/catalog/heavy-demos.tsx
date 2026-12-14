import "@xyflow/react/dist/base.css";
import {
  ToneInlineReview,
  ToneStreamMarkdown,
} from "@registry/systems/brands/tone/modules/ai-stream";
import {
  ToneAgentStudioBlock,
  ToneAiWorkspaceBlock,
  ToneAnalyticsDashboardBlock,
  ToneAuthGlassBlock,
  ToneBillingTeamBlock,
  ToneEditorialPortalBlock,
  ToneIssueWorkspaceBlock,
  ToneKnowledgeDocsBlock,
  ToneOnboardingWizardBlock,
  ToneSettingsWorkspaceBlock,
} from "@registry/systems/brands/tone/modules/blocks";
import {
  ToneVirtualDataGrid,
  type ToneVirtualGridColumn,
} from "@registry/systems/brands/tone/modules/data-grid";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import type { Locale } from "@tonenote/core";
import { RotateCcw } from "lucide-react";
import * as React from "react";

interface GridRow extends Record<string, unknown> {
  id: string;
  service: string;
  region: string;
  latencyMs: number;
  requests: number;
  status: "healthy" | "degraded";
}

const REGIONS = ["ap-northeast-1", "ap-southeast-1", "eu-central-1", "us-east-1"] as const;
const SERVICES = [
  "edge-router",
  "auth-gateway",
  "registry-cdn",
  "stream-worker",
  "search-index",
] as const;

const GRID_ROWS: GridRow[] = Array.from({ length: 200 }, (_, i) => ({
  id: `node-${String(i + 1).padStart(3, "0")}`,
  service: SERVICES[i % SERVICES.length],
  region: REGIONS[i % REGIONS.length],
  latencyMs: 12 + ((i * 17) % 68),
  requests: 4200 + ((i * 937) % 48000),
  status: i % 11 === 0 ? "degraded" : "healthy",
}));

function renderGridStatusCell(row: GridRow) {
  return (
    <ToneBadge tone={row.status === "healthy" ? "success" : "warning"} dot>
      {row.status}
    </ToneBadge>
  );
}

export function VirtualDataGridHeavyDemo({ locale }: { locale: Locale }) {
  const columns = React.useMemo<ToneVirtualGridColumn<GridRow>[]>(
    () => [
      { id: "id", accessorKey: "id", header: "ID", size: 112, sortable: true, pinnable: true },
      {
        id: "service",
        accessorKey: "service",
        header: locale === "zh" ? "服务" : "Service",
        size: 150,
        sortable: true,
      },
      {
        id: "region",
        accessorKey: "region",
        header: locale === "zh" ? "区域" : "Region",
        size: 150,
        sortable: true,
      },
      {
        id: "latencyMs",
        accessorKey: "latencyMs",
        header: locale === "zh" ? "延迟" : "Latency",
        size: 110,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => `${row.latencyMs} ms`,
      },
      {
        id: "requests",
        accessorKey: "requests",
        header: locale === "zh" ? "请求数" : "Requests",
        size: 120,
        align: "right",
        numeric: true,
        sortable: true,
        cell: (row) => row.requests.toLocaleString(),
      },
      {
        id: "status",
        accessorKey: "status",
        header: locale === "zh" ? "状态" : "Status",
        size: 120,
        cell: renderGridStatusCell,
      },
    ],
    [locale]
  );

  return (
    <div className="w-full min-w-0">
      <ToneVirtualDataGrid
        data={GRID_ROWS}
        columns={columns}
        getRowId={(r) => r.id}
        height={340}
        enableFiltering
        locale={locale}
      />
    </div>
  );
}

export function AuthGlassBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="flex w-full justify-center py-2">
      <ToneAuthGlassBlock brand="Tone Studio" defaultEmail="dev@tonenote.dev" locale={locale} />
    </div>
  );
}

export function SettingsWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneSettingsWorkspaceBlock contained locale={locale} />
    </div>
  );
}

export function AiWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAiWorkspaceBlock locale={locale} />
    </div>
  );
}

export function AnalyticsDashboardBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAnalyticsDashboardBlock rowCount={240} locale={locale} />
    </div>
  );
}

export function EditorialPortalBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneEditorialPortalBlock brandName="Tone UI" locale={locale} />
    </div>
  );
}

export function AgentStudioBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneAgentStudioBlock locale={locale} />
    </div>
  );
}

export function IssueWorkspaceBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneIssueWorkspaceBlock locale={locale} />
    </div>
  );
}

export function BillingTeamBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneBillingTeamBlock locale={locale} />
    </div>
  );
}

export function OnboardingWizardBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneOnboardingWizardBlock locale={locale} />
    </div>
  );
}

export function KnowledgeDocsBlockHeavyDemo({ locale }: { locale: Locale }) {
  return (
    <div className="w-full min-w-0">
      <ToneKnowledgeDocsBlock locale={locale} />
    </div>
  );
}

const STREAM_SAMPLE_ZH = `### 流式文档渲染

边缘连接池已切换至 \`WAL\` 单写者模式，跨区域查询延迟显著下降：

- 已生成 \`registry.json\`（124 个条目）
- 已校验 \`manifest.json\`（全量类型安全）
- 12 区域冷启动 P99 由 \`218 ms\` 降至 \`34 ms\`

\`\`\`bash
pnpm validate:registry
\`\`\``;

const STREAM_SAMPLE_EN = `### Streaming Markdown

Edge connection pools now run single-writer \`WAL\` leases with zero read blocking:

- Compiled \`registry.json\` (124 verified items)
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
        <span className="flex items-center gap-2 text-[14px] font-medium text-[var(--tone-ink-muted)]">
          <span
            className={[
              "h-2 w-2 rounded-full",
              streaming ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-success)]",
            ].join(" ")}
          />
          {streaming
            ? isZh
              ? "流式输出中..."
              : "Streaming..."
            : isZh
              ? "流式 Markdown"
              : "Stream Markdown"}
        </span>
        <ToneButton variant="outline" size="sm" onClick={replay}>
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
          <ToneButton variant="outline" size="sm" onClick={() => setStatus("pending")}>
            {isZh ? "重置审阅态" : "Reset review"}
          </ToneButton>
        </div>
      ) : null}
    </div>
  );
}
