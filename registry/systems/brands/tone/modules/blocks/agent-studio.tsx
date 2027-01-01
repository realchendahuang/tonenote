"use client";

import { Check, ChevronDown, Code2, Cpu, Database, Eye, FileDiff } from "lucide-react";
import * as React from "react";
import {
  ToneAgentGraph,
  ToneChatThread,
  ToneContextTray,
  type ToneDiffHunk,
  ToneDiffViewer,
  ToneTokenMeter,
} from "../ai";
import { ToneStreamMarkdown } from "../ai-stream";
import { toneCn } from "../cn";
import { ToneDynamicPill } from "../fluid";
import { triggerToneSound, type ToneLocale } from "../format";
import { TONE_ICON_STROKE, ToneIcon } from "../icons";
import { ToneSplitPane } from "../patterns";
import { triggerToneHaptic, useToneLocale } from "../runtime";
import { ToneApprovalCard } from "../ui/approval-card";
import { ToneButton } from "../ui/button";
import { ToneCodeBlock } from "../ui/code-block";
import { ToneCopyButton } from "../ui/copy-button";
import { TonePromptComposer } from "../ui/prompt-composer";
import { ToneSegmentedControl } from "../ui/segmented-control";
import { ToneTransitionPanel } from "../ui/transition-panel";

/* --- 6. ToneAgentStudioBlock (ContextTray + ChatThread + TelemetryTrace + ArtifactPane + AgentGraph) --- */

export interface ToneAgentStudioBlockProps {
  /** Render inside a bounded embedded card (default `true`); pass `false` for full-viewport standalone studio */
  contained?: boolean;
  /** Optional studio title */
  title?: string;
  /** Initial active right-pane canvas view */
  defaultArtifactView?: "preview" | "code" | "diff" | "outline";
  locale?: ToneLocale;
  className?: string;
}

type StudioArtifactViewMode = "preview" | "code" | "diff";

interface StudioArtifactRevision {
  id: "v1" | "v2";
  shortLabel: string;
  summary: string;
  code: string;
  hunks: ReadonlyArray<ToneDiffHunk>;
  kpis: ReadonlyArray<{ label: string; value: string; delta: string; baseline: string }>;
  latencyBars: ReadonlyArray<{
    label: string;
    beforeMs: number;
    afterMs: number;
    delta: string;
  }>;
  poolRows: ReadonlyArray<{
    param: string;
    before: string;
    after: string;
    effect: string;
  }>;
  checks: ReadonlyArray<{ id: string; label: string; detail: string }>;
}

function StudioSqlTrace({ isZh, locale }: { isZh: boolean; locale: ToneLocale }) {
  const [expanded, setExpanded] = React.useState(true);
  const sqlQuery = `SELECT pool_mode, p95_ms, tls_reuse FROM edge_metrics\nWHERE region = 'HKG' LIMIT 2;`;

  const rows: ReadonlyArray<[string, string, string]> = [
    ["shared_rw", "84 ms", "71.4%"],
    ["wal_isolated", "39 ms", "96.8%"],
  ];

  return (
    <div className="overflow-hidden rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)]">
      <button
        type="button"
        aria-expanded={expanded}
        onClick={() => {
          triggerToneHaptic("selection");
          triggerToneSound("tick");
          setExpanded((v) => !v);
        }}
        className="tone-focus flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-2 text-start transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
      >
        <div className="flex min-w-0 items-center gap-2">
          <Database
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className="shrink-0 text-[var(--tone-ink-muted)]"
          />
          <span
            style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
            className="truncate font-semibold text-[var(--tone-ink)]"
          >
            query_edge_telemetry
          </span>
          <span
            style={{ fontSize: "var(--tone-text-sm)" }}
            className="tone-tabular hidden truncate text-[var(--tone-ink-muted)] sm:inline"
          >
            {isZh ? "HKG 近 15 分钟 P95 采样" : "HKG 15m P95 sample"}
          </span>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <span className="inline-flex items-center gap-1 text-[length:var(--tone-text-xs)] text-[var(--tone-ink-secondary)]">
            <Check
              size={12}
              strokeWidth={TONE_ICON_STROKE}
              absoluteStrokeWidth
              aria-hidden="true"
            />
            <span className="tone-tabular font-mono text-[var(--tone-ink-muted)]">142ms</span>
          </span>
          <ChevronDown
            size={13}
            strokeWidth={TONE_ICON_STROKE}
            absoluteStrokeWidth
            aria-hidden="true"
            className={toneCn(
              "text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] motion-reduce:transition-none",
              expanded && "rotate-180"
            )}
          />
        </div>
      </button>

      {expanded && (
        <div className="border-t border-[var(--tone-border-subtle)]">
          {/* SQL Query Strip (hairline only, wraps cleanly, never clips mid-word) */}
          <div className="px-3 py-1.5">
            <div className="mb-0.5 flex items-center justify-between gap-2">
              <span
                style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                className="font-medium text-[var(--tone-ink-muted)]"
              >
                SQL
              </span>
              <ToneCopyButton
                value={sqlQuery}
                variant="ghost"
                size="icon-xs"
                aria-label={isZh ? "复制 SQL 查询" : "Copy SQL query"}
                locale={locale}
              />
            </div>
            <pre
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-sm)" }}
              className="tone-tabular m-0 leading-[1.45] break-words whitespace-pre-wrap text-[var(--tone-ink)]"
            >
              {sqlQuery}
            </pre>
          </div>

          {/* Telemetry Result Rows (hairline dividers only, zero nested boxes) */}
          <div className="border-t border-[var(--tone-border-subtle)] px-3 py-1.5">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-[var(--tone-border-subtle)]">
                  <th
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                    className="pb-1 text-start font-medium text-[var(--tone-ink-muted)]"
                  >
                    pool_mode
                  </th>
                  <th
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                    className="pb-1 text-end font-medium text-[var(--tone-ink-muted)]"
                  >
                    p95_ms
                  </th>
                  <th
                    style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
                    className="pb-1 text-end font-medium text-[var(--tone-ink-muted)]"
                  >
                    tls_reuse
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                {rows.map(([mode, p95, tls]) => (
                  <tr key={mode}>
                    <td
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                      }}
                      className="py-1 text-start font-medium text-[var(--tone-ink)]"
                    >
                      {mode}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                      className="tone-tabular py-1 text-end text-[var(--tone-ink-secondary)] tabular-nums"
                    >
                      {p95}
                    </td>
                    <td
                      style={{
                        fontFamily: "var(--tone-font-mono)",
                        fontSize: "var(--tone-text-sm)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                      className="tone-tabular py-1 text-end text-[var(--tone-ink-secondary)] tabular-nums"
                    >
                      {tls}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div
              style={{ fontSize: "var(--tone-text-xs)" }}
              className="tone-tabular mt-1 flex items-center justify-between text-[var(--tone-ink-muted)]"
            >
              <span>{isZh ? "返回 2 行" : "2 rows"}</span>
              <span
                style={{ fontVariantNumeric: "tabular-nums" }}
                className="tone-tabular font-mono tabular-nums"
              >
                {isZh ? "3 列" : "3 cols"}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function ToneAgentStudioBlock({
  contained = true,
  title,
  defaultArtifactView = "preview",
  locale,
  className = "",
}: ToneAgentStudioBlockProps) {
  const activeLocale = useToneLocale(locale);
  const isZh = activeLocale === "zh" || activeLocale === "zh-tw";

  const [showContext, setShowContext] = React.useState(false);
  const [rightPanelMode, setRightPanelMode] = React.useState<"artifact" | "graph">("artifact");
  const [artifactViewMode, setArtifactViewMode] = React.useState<StudioArtifactViewMode>(
    defaultArtifactView === "outline" ? "preview" : defaultArtifactView
  );
  const [activeVersionId, setActiveVersionId] = React.useState<"v1" | "v2">("v2");
  const [branchIdx, setBranchIdx] = React.useState(2);
  const [approvalStatus, setApprovalStatus] = React.useState<"pending" | "approved" | "rejected">(
    "pending"
  );
  const [prompt, setPrompt] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [extraMessages, setExtraMessages] = React.useState<
    Array<{ id: string; role: "user" | "assistant"; text: string }>
  >([]);
  const streamTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) {
        window.clearTimeout(streamTimerRef.current);
      }
    };
  }, []);

  const [contextItems, setContextItems] = React.useState([
    {
      id: "ctx-sys",
      category: "system" as const,
      label: "tone-ui-design-rules.md",
      detail: isZh ? "核心规范与配色约束" : "Design contract & token rules",
      tokens: 3400,
      enabled: true,
      pinned: true,
      priority: "high" as const,
    },
    {
      id: "ctx-wal",
      category: "file" as const,
      label: "src/pool/sqlite-wal.ts",
      detail: isZh ? "182 行" : "182 lines",
      tokens: 6820,
      enabled: true,
      priority: "high" as const,
    },
    {
      id: "ctx-hist",
      category: "history" as const,
      label: isZh ? "历史对话轮次 (6 轮)" : "Conversation history (6 turns)",
      tokens: 14200,
      enabled: true,
      priority: "normal" as const,
    },
    {
      id: "ctx-tool",
      category: "tool" as const,
      label: isZh ? "trace_edge_latency 采样输出" : "trace_edge_latency output",
      tokens: 4980,
      enabled: true,
      priority: "low" as const,
    },
  ]);

  const activeTokens = contextItems.filter((i) => i.enabled).reduce((sum, i) => sum + i.tokens, 0);

  const citations = React.useMemo(
    () => [
      {
        id: "c1",
        index: 1,
        title: "src/pool/sqlite-wal.ts",
        domain: "repo/edge-worker",
        excerpt: isZh
          ? "单写者租约配合 8 路只读连接池，busyTimeoutMs 设为 5000ms。"
          : "Single-writer lease with 8 readers and busyTimeoutMs set to 5000ms.",
        confidence: 0.98,
        publishedAt: "v2.4.1",
      },
      {
        id: "c2",
        index: 2,
        title: "bench/hkg-p95-report.md",
        domain: "metrics.edge",
        excerpt: isZh
          ? "HKG 节点在开启连接池复用后 P95 延迟从 84ms 降至 39ms。"
          : "HKG P95 latency dropped from 84ms to 39ms after warm socket reuse.",
        confidence: 0.95,
        publishedAt: "2026-12-04",
      },
    ],
    [isZh]
  );

  const branchReplies = React.useMemo(
    () =>
      isZh
        ? [
            "方案 A：仅将 `busyTimeoutMs` 提至 `5000ms`[1]，无需拆分读写连接池，适合最小改动热修。",
            "方案 B（推荐）：采用单写者租约与 8 路只读池[1]，并将 `keepAliveTimeout` 调至 `30s`[2]，HKG P95 预计降 **53%**。",
          ]
        : [
            "Option A: Raise `busyTimeoutMs` to `5000ms`[1] without splitting pools for a minimal hotfix.",
            "Option B (Recommended): Isolate a single writer lease with 8 readers[1] and raise `keepAliveTimeout` to `30s`[2], cutting HKG P95 latency by **53%**.",
          ],
    [isZh]
  );

  const handleSend = () => {
    const text = prompt.trim();
    if (!text || streaming) return;
    setPrompt("");
    setStreaming(true);
    const userId = `u-${Date.now()}`;
    const replyId = `a-${Date.now() + 1}`;
    setExtraMessages((prev) => [
      ...prev,
      { id: userId, role: "user", text },
      {
        id: replyId,
        role: "assistant",
        text: isZh
          ? `已同步更新右侧产物 v2 补丁并针对「${text.slice(0, 24)}」运行回归校验，26/26 断言全部通过[2]。`
          : `Updated v2 patch for "${text.slice(0, 24)}" and verified all 26/26 regression assertions[2].`,
      },
    ]);
    if (streamTimerRef.current !== null) {
      window.clearTimeout(streamTimerRef.current);
    }
    streamTimerRef.current = window.setTimeout(() => {
      setStreaming(false);
      streamTimerRef.current = null;
    }, 320);
  };

  const artifactRevisions = React.useMemo<Record<"v1" | "v2", StudioArtifactRevision>>(
    () => ({
      v1: {
        id: "v1",
        shortLabel: "v1",
        summary: isZh ? "仅延长忙等超时（保守热修）" : "Timeout bump only (minimal hotfix)",
        code: `import { createWalPool } from "./sqlite-wal";\n\nexport const pool = createWalPool("./data/runtime.db", {\n  max: 16,\n  mode: "rw",\n  busyTimeoutMs: 5000,\n});`,
        hunks: [
          {
            id: "h-studio-v1",
            header: "@@ -14,3 +14,4 @@ export const pool",
            lines: [
              {
                kind: "context",
                oldLine: 14,
                newLine: 14,
                content: 'export const pool = createWalPool("./data/runtime.db", {',
              },
              {
                kind: "context",
                oldLine: 15,
                newLine: 15,
                content: '  max: 16, mode: "rw",',
              },
              { kind: "add", newLine: 16, content: "  busyTimeoutMs: 5000," },
              { kind: "context", oldLine: 16, newLine: 17, content: "});" },
            ],
          },
        ],
        kpis: [
          {
            label: isZh ? "P95 延迟" : "P95 Latency",
            value: "61 ms",
            delta: "−27.4%",
            baseline: isZh ? "基线 84 ms" : "vs 84 ms",
          },
          {
            label: isZh ? "TLS 握手复用率" : "TLS Reuse",
            value: "74.2%",
            delta: "+2.8pp",
            baseline: isZh ? "基线 71.4%" : "vs 71.4%",
          },
          {
            label: isZh ? "写锁冲突" : "WAL Lock Errors",
            value: isZh ? "2 次/分" : "2 / min",
            delta: "−78%",
            baseline: isZh ? "500 req/s 压测" : "at 500 req/s",
          },
        ],
        latencyBars: [
          { label: "P50", beforeMs: 28, afterMs: 22, delta: "−21.4%" },
          { label: "P95", beforeMs: 84, afterMs: 61, delta: "−27.4%" },
          { label: "P99", beforeMs: 146, afterMs: 108, delta: "−26.0%" },
        ],
        poolRows: [
          {
            param: isZh ? "写连接并发" : "Writer concurrency",
            before: isZh ? "16 (共享)" : "16 (shared)",
            after: isZh ? "16 (共享)" : "16 (shared)",
            effect: isZh ? "读请求仍排队" : "Reads still queue",
          },
          {
            param: isZh ? "忙等超时" : "busyTimeoutMs",
            before: "1,000 ms",
            after: "5,000 ms",
            effect: isZh ? "缓解瞬时冲突" : "Absorbs brief spikes",
          },
        ],
        checks: [
          {
            id: "v1-c1",
            label: isZh ? "连接池基础回归单测" : "Baseline pool unit tests",
            detail: "26/26 · 138 ms",
          },
          {
            id: "v1-c2",
            label: isZh ? "HKG-01 10% 灰度回滚预案" : "HKG-01 10% canary rollback",
            detail: isZh ? "< 3s 切换" : "< 3s switch",
          },
        ],
      },
      v2: {
        id: "v2",
        shortLabel: "v2",
        summary: isZh
          ? "单写者租约 + 8 路只读池 · 30s 长连接"
          : "Single-writer lease + 8 readers · 30s keepalive",
        code: `import { createWalPool } from "./sqlite-wal";\n\nexport const pool = createWalPool("./data/runtime.db", {\n  writer: 1,\n  readers: 8,\n  busyTimeoutMs: 5000,\n  keepAliveTimeoutMs: 30_000,\n});`,
        hunks: [
          {
            id: "h-studio-1",
            header: "@@ -14,3 +14,7 @@ export const pool",
            lines: [
              {
                kind: "context",
                oldLine: 14,
                newLine: 14,
                content: "export const pool = createWalPool(dbPath, {",
              },
              {
                kind: "del",
                oldLine: 15,
                content: "  max: 16, mode: 'rw', keepAliveTimeoutMs: 5000,",
              },
              { kind: "add", newLine: 15, content: "  writer: 1," },
              { kind: "add", newLine: 16, content: "  readers: 8," },
              { kind: "add", newLine: 17, content: "  busyTimeoutMs: 5000," },
              { kind: "add", newLine: 18, content: "  keepAliveTimeoutMs: 30_000," },
              { kind: "context", oldLine: 16, newLine: 19, content: "});" },
            ],
          },
        ],
        kpis: [
          {
            label: isZh ? "P95 延迟" : "P95 Latency",
            value: "39 ms",
            delta: "−53.6%",
            baseline: isZh ? "基线 84 ms" : "vs 84 ms",
          },
          {
            label: isZh ? "TLS 握手复用率" : "TLS Reuse",
            value: "96.8%",
            delta: "+25.4pp",
            baseline: isZh ? "基线 71.4%" : "vs 71.4%",
          },
          {
            label: isZh ? "写锁冲突" : "WAL Lock Errors",
            value: "0",
            delta: "−100%",
            baseline: isZh ? "500 req/s 压测" : "at 500 req/s",
          },
        ],
        latencyBars: [
          { label: "P50", beforeMs: 28, afterMs: 14, delta: "−50.0%" },
          { label: "P95", beforeMs: 84, afterMs: 39, delta: "−53.6%" },
          { label: "P99", beforeMs: 146, afterMs: 62, delta: "−57.5%" },
        ],
        poolRows: [
          {
            param: isZh ? "写连接并发" : "Writer concurrency",
            before: isZh ? "16 (共享)" : "16 (shared)",
            after: isZh ? "1 (独占租约)" : "1 (leased)",
            effect: isZh ? "消除写锁争用" : "Zero write locks",
          },
          {
            param: isZh ? "只读连接数" : "Read connections",
            before: isZh ? "共享池" : "Shared",
            after: isZh ? "8 路并行" : "8 concurrent",
            effect: isZh ? "读请求零排队" : "No read queueing",
          },
          {
            param: isZh ? "长连接超时" : "keepAliveTimeout",
            before: "5,000 ms",
            after: "30,000 ms",
            effect: isZh ? "复用率 +25.4pp" : "+25.4pp reuse",
          },
          {
            param: isZh ? "忙等超时" : "busyTimeoutMs",
            before: "1,000 ms",
            after: "5,000 ms",
            effect: isZh ? "兜底突发写入" : "Burst write safety",
          },
        ],
        checks: [
          {
            id: "v2-c1",
            label: isZh ? "单写者租约与并发读单元测试" : "Single-writer lease & reader unit suite",
            detail: "26/26 · 142 ms",
          },
          {
            id: "v2-c2",
            label: isZh ? "500 req/s 混合读写 10 分钟压测" : "500 req/s mixed R/W 10m soak test",
            detail: isZh ? "0 冲突 · P99 62 ms" : "0 locks · P99 62 ms",
          },
          {
            id: "v2-c3",
            label: isZh ? "HKG-01 10% 灰度回滚预案校验" : "HKG-01 10% canary rollback probe",
            detail: isZh ? "< 3s 切换" : "< 3s switch",
          },
          {
            id: "v2-c4",
            label: isZh ? "WAL 自动检查点页数阈值检查" : "WAL autocheckpoint page threshold",
            detail: isZh ? "1,000 页" : "1,000 pages",
          },
        ],
      },
    }),
    [isZh]
  );

  const activeRevision = artifactRevisions[activeVersionId];

  const threadMessages = React.useMemo(
    () => [
      {
        id: "m-user-1",
        role: "user" as const,
        timestamp: "14:18",
        content: isZh
          ? "诊断 HKG 尾延迟，给出读写分离补丁并验证 WAL 无锁冲突。"
          : "Diagnose HKG tail latency, prepare a read/write isolation patch, and verify zero WAL locks.",
      },
      {
        id: "m-ai-1",
        role: "assistant" as const,
        author: "Tone-R2",
        timestamp: "14:20",
        copyText: branchReplies[branchIdx - 1] ?? branchReplies[1],
        branch: {
          current: branchIdx,
          total: branchReplies.length,
          onChange: (next: number) => setBranchIdx(next),
        },
        content: (
          <div className="space-y-2.5">
            <StudioSqlTrace isZh={isZh} locale={activeLocale} />
            <ToneStreamMarkdown mode="static" citations={citations} className="tone-tabular">
              {branchReplies[branchIdx - 1] ?? branchReplies[1]}
            </ToneStreamMarkdown>
            <ToneApprovalCard
              title={
                isZh ? "应用 v2 连接池补丁至 HKG 10% 灰度" : "Apply v2 pool patch to HKG 10% canary"
              }
              scope={["src/pool/sqlite-wal.ts (+4 / -1)", "pnpm --filter edge-worker test (26/26)"]}
              status={approvalStatus}
              onApprove={() => setApprovalStatus("approved")}
              onReject={() => setApprovalStatus("rejected")}
              locale={activeLocale}
              className="tone-tabular"
            />
          </div>
        ),
      },
      ...extraMessages.map((m) => ({
        id: m.id,
        role: m.role,
        timestamp: isZh ? "刚刚" : "Now",
        content:
          m.role === "assistant" ? (
            <ToneStreamMarkdown mode="static" citations={citations} className="tone-tabular">
              {m.text}
            </ToneStreamMarkdown>
          ) : (
            m.text
          ),
      })),
    ],
    [activeLocale, approvalStatus, branchIdx, branchReplies, citations, extraMessages, isZh]
  );

  const renderArtifactPane = () => {
    const maxLatencyMs = 160;
    return (
      <div className="flex h-full min-h-0 flex-col bg-[var(--tone-bg)]">
        {/* Single Restrained Right-Pane Toolbar Row */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-4 py-2">
          <div className="flex min-w-0 items-center gap-2">
            <h2
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-caption)" }}
              className="truncate font-semibold text-[var(--tone-ink)]"
            >
              sqlite-wal.ts
            </h2>
            <button
              type="button"
              onClick={() => {
                triggerToneHaptic("selection");
                triggerToneSound("tick");
                setActiveVersionId((v) => (v === "v2" ? "v1" : "v2"));
              }}
              aria-label={
                isZh
                  ? `切换版本（当前 ${activeRevision.shortLabel}）`
                  : `Switch version (current ${activeRevision.shortLabel})`
              }
              style={{ fontFamily: "var(--tone-font-mono)", fontSize: "var(--tone-text-xs)" }}
              className="tone-focus tone-tabular shrink-0 cursor-pointer rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] [@media(hover:none),(pointer:coarse)]:min-h-[44px]"
            >
              {activeRevision.shortLabel}
            </button>
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <ToneSegmentedControl<StudioArtifactViewMode>
              size="sm"
              value={artifactViewMode}
              onChange={setArtifactViewMode}
              ariaLabel={isZh ? "产物视图模式" : "Artifact view mode"}
              options={[
                {
                  value: "preview",
                  label: isZh ? "预览" : "Preview",
                  icon: <Eye size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
                {
                  value: "code",
                  label: isZh ? "代码" : "Code",
                  icon: <Code2 size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
                {
                  value: "diff",
                  label: "Diff",
                  icon: <FileDiff size={12} strokeWidth={TONE_ICON_STROKE} absoluteStrokeWidth />,
                },
              ]}
            />
            <ToneCopyButton
              value={activeRevision.code}
              label={isZh ? "复制" : "Copy"}
              copiedLabel={isZh ? "已复制" : "Copied"}
              variant="ghost"
              size="sm"
              locale={activeLocale}
            />
          </div>
        </div>

        {/* Right-Pane Content Canvas */}
        <div className="tone-scrollbar min-h-0 flex-1 overflow-y-auto px-5 py-3.5">
          {artifactViewMode === "preview" && (
            <div className="space-y-4">
              {/* Preview Header + 3 KPI Summary Metrics */}
              <section className="space-y-2.5">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3
                      style={{ fontSize: "var(--tone-text-caption)" }}
                      className="tone-tabular font-semibold text-[var(--tone-ink)]"
                    >
                      {isZh
                        ? `HKG-01 灰度性能预测 (${activeRevision.shortLabel})`
                        : `HKG-01 Canary Projection (${activeRevision.shortLabel})`}
                    </h3>
                    <p
                      style={{ fontSize: "var(--tone-text-sm)" }}
                      className="tone-tabular mt-0.5 text-[var(--tone-ink-muted)]"
                    >
                      {activeRevision.summary}
                    </p>
                  </div>
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular font-mono text-[var(--tone-ink-muted)]"
                  >
                    {isZh ? "HKG-01 · 15 分钟窗口" : "HKG-01 · 15m window"}
                  </span>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {activeRevision.kpis.map((kpi) => (
                    <div
                      key={kpi.label}
                      className="min-w-0 rounded-[var(--tone-radius-lg)] bg-[var(--tone-bg-subtle)] px-3.5 py-3"
                    >
                      <div
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="truncate text-[var(--tone-ink-muted)]"
                      >
                        {kpi.label}
                      </div>
                      <div className="mt-1 flex items-baseline justify-between gap-2">
                        <span
                          style={{ fontSize: "var(--tone-text-lg)" }}
                          className="tone-tabular truncate font-semibold tracking-[var(--tone-tracking-tight)] text-[var(--tone-ink)]"
                        >
                          {kpi.value}
                        </span>
                        <span
                          style={{ fontSize: "var(--tone-text-xs)" }}
                          className="tone-tabular shrink-0 font-medium text-[var(--tone-success-ink)]"
                        >
                          {kpi.delta}
                        </span>
                      </div>
                      <div
                        style={{ fontSize: "var(--tone-text-xs)" }}
                        className="tone-tabular mt-1 truncate text-[var(--tone-ink-muted)]"
                      >
                        {kpi.baseline}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Latency Distribution Comparison: shared_rw vs wal_isolated */}
              <section className="space-y-2.5 border-t border-[var(--tone-border-subtle)] pt-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh ? "延迟分位对比" : "Latency Distribution"}
                  </h3>
                  <div
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="flex items-center gap-3 font-mono text-[var(--tone-ink-muted)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
                      />
                      shared_rw
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink)]">
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
                      />
                      wal_isolated
                    </span>
                  </div>
                </div>

                <div className="space-y-2.5">
                  {activeRevision.latencyBars.map((row) => {
                    const beforePct = Math.min(
                      100,
                      Math.round((row.beforeMs / maxLatencyMs) * 100)
                    );
                    const afterPct = Math.min(100, Math.round((row.afterMs / maxLatencyMs) * 100));
                    return (
                      <div key={row.label} className="space-y-1">
                        <div
                          style={{ fontSize: "var(--tone-text-xs)" }}
                          className="tone-tabular flex items-center justify-between gap-2"
                        >
                          <span className="font-mono font-medium text-[var(--tone-ink)]">
                            {row.label}
                          </span>
                          <div
                            style={{ fontVariantNumeric: "tabular-nums" }}
                            className="tone-tabular flex items-center gap-2 font-mono tabular-nums"
                          >
                            <span
                              style={{ fontVariantNumeric: "tabular-nums" }}
                              className="tone-tabular text-[var(--tone-ink-muted)] tabular-nums"
                            >
                              {row.beforeMs} ms
                            </span>
                            <span className="text-[var(--tone-ink-muted)]">→</span>
                            <span
                              style={{ fontVariantNumeric: "tabular-nums" }}
                              className="tone-tabular font-semibold text-[var(--tone-ink)] tabular-nums"
                            >
                              {row.afterMs} ms
                            </span>
                            <span
                              style={{ fontVariantNumeric: "tabular-nums" }}
                              className="tone-tabular w-12 text-end font-medium text-[var(--tone-success-ink)] tabular-nums"
                            >
                              {row.delta}
                            </span>
                          </div>
                        </div>
                        <div className="space-y-1">
                          <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                            <div
                              style={{ width: `${beforePct}%` }}
                              className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]"
                            />
                          </div>
                          <div className="h-1.5 w-full overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)]">
                            <div
                              style={{ width: `${afterPct}%` }}
                              className="h-full rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]"
                            />
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Pool Configuration Comparison Table */}
                <div className="overflow-x-auto pt-1">
                  <table className="w-full border-collapse">
                    <thead>
                      <tr className="border-b border-[var(--tone-border)]">
                        <th
                          style={{ fontSize: "var(--tone-text-xs)" }}
                          className="py-1.5 text-start font-medium text-[var(--tone-ink-muted)]"
                        >
                          {isZh ? "连接池参数" : "Pool Parameter"}
                        </th>
                        <th
                          style={{
                            fontFamily: "var(--tone-font-mono)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="py-1.5 text-end font-medium text-[var(--tone-ink-muted)]"
                        >
                          shared_rw
                        </th>
                        <th
                          style={{
                            fontFamily: "var(--tone-font-mono)",
                            fontSize: "var(--tone-text-xs)",
                          }}
                          className="py-1.5 text-end font-medium text-[var(--tone-ink)]"
                        >
                          wal_isolated
                        </th>
                        <th
                          style={{ fontSize: "var(--tone-text-xs)" }}
                          className="py-1.5 text-end font-medium text-[var(--tone-ink-muted)]"
                        >
                          {isZh ? "收益" : "Effect"}
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[var(--tone-border-subtle)]">
                      {activeRevision.poolRows.map((item) => (
                        <tr key={item.param}>
                          <td
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="py-2 text-start font-medium text-[var(--tone-ink)]"
                          >
                            {item.param}
                          </td>
                          <td
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular py-2 text-end text-[var(--tone-ink-muted)]"
                          >
                            {item.before}
                          </td>
                          <td
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular py-2 text-end font-medium text-[var(--tone-ink)]"
                          >
                            {item.after}
                          </td>
                          <td
                            style={{ fontSize: "var(--tone-text-sm)" }}
                            className="tone-tabular py-2 text-end text-[var(--tone-ink-secondary)]"
                          >
                            {item.effect}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              {/* Rollout Verification Checklist */}
              <section className="space-y-2 border-t border-[var(--tone-border-subtle)] pt-3.5">
                <div className="flex items-center justify-between gap-2">
                  <h3
                    style={{ fontSize: "var(--tone-text-caption)" }}
                    className="font-semibold text-[var(--tone-ink)]"
                  >
                    {isZh ? "灰度发布核验清单" : "Rollout Verification Checklist"}
                  </h3>
                  <span
                    style={{ fontSize: "var(--tone-text-xs)", fontVariantNumeric: "tabular-nums" }}
                    className="tone-tabular font-medium text-[var(--tone-ink-secondary)] tabular-nums"
                  >
                    {isZh
                      ? `${activeRevision.checks.length} / ${activeRevision.checks.length} 已通过`
                      : `${activeRevision.checks.length} / ${activeRevision.checks.length} passed`}
                  </span>
                </div>

                <ul className="divide-y divide-[var(--tone-border-subtle)]">
                  {activeRevision.checks.map((chk) => (
                    <li key={chk.id} className="flex items-center justify-between gap-3 py-1.5">
                      <div className="flex min-w-0 items-center gap-2">
                        <Check
                          size={13}
                          strokeWidth={TONE_ICON_STROKE}
                          absoluteStrokeWidth
                          aria-hidden="true"
                          className="shrink-0 text-[var(--tone-success-ink)]"
                        />
                        <span
                          style={{ fontSize: "var(--tone-text-sm)" }}
                          className="tone-tabular truncate text-[var(--tone-ink)] tabular-nums"
                        >
                          {chk.label}
                        </span>
                      </div>
                      <span
                        style={{
                          fontFamily: "var(--tone-font-mono)",
                          fontSize: "var(--tone-text-xs)",
                          fontVariantNumeric: "tabular-nums",
                        }}
                        className="tone-tabular shrink-0 text-[var(--tone-ink-muted)] tabular-nums"
                      >
                        {chk.detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          )}

          {artifactViewMode === "code" && (
            <ToneCodeBlock
              title="src/pool/sqlite-wal.ts"
              code={activeRevision.code}
              language="ts"
              showLineNumbers
              locale={activeLocale}
            />
          )}

          {artifactViewMode === "diff" && (
            <ToneDiffViewer
              filename="src/pool/sqlite-wal.ts"
              language="ts"
              hunks={activeRevision.hunks}
              locale={activeLocale}
            />
          )}
        </div>
      </div>
    );
  };

  const renderChatColumn = () => (
    <div className="flex h-full min-h-0 flex-col bg-[var(--tone-bg)]">
      <ToneChatThread
        messages={threadMessages}
        streaming={streaming}
        locale={activeLocale}
        className="min-h-0 flex-1 rounded-none border-0 bg-transparent"
        scrollClassName="px-4 py-3"
      />
      <div className="shrink-0 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-3.5 py-2.5">
        <TonePromptComposer
          value={prompt}
          onChange={setPrompt}
          onSubmit={handleSend}
          onStop={() => setStreaming(false)}
          streaming={streaming}
          placeholder={
            isZh ? "追问或指令，例如「输出压测脚本」…" : "Ask a follow-up or request a revision…"
          }
          locale={activeLocale}
          className="p-2.5"
        />
      </div>
    </div>
  );

  const TitleTag = contained ? "span" : "h1";
  const MainTag = contained ? "div" : "main";

  return (
    <div
      data-slot={contained ? "card" : undefined}
      className={toneCn(
        "flex w-full min-w-0 flex-col",
        contained
          ? "tone-card h-[880px] overflow-hidden md:h-[640px]"
          : "min-h-dvh rounded-none border-0 bg-[var(--tone-bg)] shadow-none lg:h-dvh lg:overflow-hidden",
        className
      )}
    >
      {/* Top Studio Bar with DynamicPill + Single TokenMeter + Artifact/Graph Switch */}
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2.5">
        <div className="flex max-w-full min-w-0 flex-wrap items-center gap-x-3 gap-y-1.5">
          <div className="flex min-w-0 items-center gap-2">
            <ToneIcon icon={Cpu} size="sm" weight="duotone" className="shrink-0" />
            <TitleTag
              style={{
                fontSize: contained ? "var(--tone-text-caption)" : "var(--tone-text-base)",
              }}
              className="truncate font-semibold tracking-[var(--tone-tracking-heading)] text-[var(--tone-ink)]"
            >
              {title ?? (isZh ? "智能体工作室" : "Agent Studio")}
            </TitleTag>
          </div>
          <div className="max-w-full min-w-0">
            <ToneDynamicPill
              status={streaming ? "loading" : "success"}
              label={
                streaming
                  ? isZh
                    ? "正在更新产物…"
                    : "Updating artifact…"
                  : isZh
                    ? `产物 ${activeRevision.shortLabel} 已校验`
                    : `Artifact ${activeRevision.shortLabel} verified`
              }
              detail="396ms"
              progress={streaming ? 65 : 100}
              locale={activeLocale}
            />
          </div>
        </div>

        <div className="flex max-w-full min-w-0 flex-wrap items-center gap-2">
          <ToneTokenMeter
            usedTokens={activeTokens}
            maxTokens={128_000}
            cacheHitRate={88}
            estimatedCostUsd={0.038}
            tokensPerSec={96}
            model="tone-r2"
            onOpenTray={() => setShowContext((v) => !v)}
            locale={activeLocale}
          />
          <ToneButton
            variant={showContext ? "secondary" : "ghost"}
            size="sm"
            onClick={() => setShowContext((v) => !v)}
          >
            {isZh ? "上下文" : "Context"}
          </ToneButton>
          <ToneSegmentedControl<"artifact" | "graph">
            size="sm"
            value={rightPanelMode}
            onChange={setRightPanelMode}
            ariaLabel={isZh ? "右侧画布模式" : "Right studio panel"}
            options={[
              { value: "artifact", label: isZh ? "产物" : "Artifact" },
              { value: "graph", label: isZh ? "编排图" : "DAG Graph" },
            ]}
          />
        </div>
      </div>

      {/* Main Split Studio Canvas */}
      <MainTag className={toneCn("min-h-0 flex-1", !contained && "min-h-[600px] lg:min-h-0")}>
        <ToneSplitPane
          className="h-full rounded-none border-0"
          defaultRatio={showContext ? 0.24 : 0.46}
          collapsible="both"
          locale={activeLocale}
          first={
            showContext ? (
              <div className="h-full p-3">
                <ToneContextTray
                  items={contextItems}
                  maxTokens={128_000}
                  onToggleItem={(id, enabled) =>
                    setContextItems((prev) =>
                      prev.map((item) => (item.id === id ? { ...item, enabled } : item))
                    )
                  }
                  onRemoveItem={(id) =>
                    setContextItems((prev) => prev.filter((item) => item.id !== id))
                  }
                  onPrune={() =>
                    setContextItems((prev) => prev.filter((item) => item.priority !== "low"))
                  }
                  onCompact={() =>
                    setContextItems((prev) =>
                      prev.map((item) =>
                        item.category === "history"
                          ? { ...item, tokens: Math.round(item.tokens * 0.45) }
                          : item
                      )
                    )
                  }
                  locale={activeLocale}
                  className="h-full"
                />
              </div>
            ) : (
              renderChatColumn()
            )
          }
          second={
            showContext ? (
              renderChatColumn()
            ) : (
              <ToneTransitionPanel
                activeKey={rightPanelMode}
                direction={rightPanelMode === "graph" ? 1 : -1}
                className={contained ? "h-full" : "h-full [&>div]:h-full [&>div>div]:h-full"}
              >
                {rightPanelMode === "artifact" ? (
                  renderArtifactPane()
                ) : (
                  <div className="h-full p-3">
                    <ToneAgentGraph
                      title={isZh ? "多智能体并行排障" : "Multi-Agent Triage DAG"}
                      nodes={[
                        {
                          id: "n1",
                          name: "coordinator",
                          role: "router",
                          status: "done",
                          durationMs: 42,
                          tokens: 1200,
                        },
                        {
                          id: "n2",
                          name: "trace-profiler",
                          role: "profiler",
                          status: "done",
                          durationMs: 148,
                          tokens: 5210,
                        },
                        {
                          id: "n3",
                          name: "wal-auditor",
                          role: "storage",
                          status: "done",
                          durationMs: 132,
                          tokens: 4480,
                        },
                        {
                          id: "n4",
                          name: "patch-writer",
                          role: "coder",
                          status: "done",
                          durationMs: 116,
                          tokens: 7840,
                        },
                        {
                          id: "n5",
                          name: "qa-verifier",
                          role: "qa",
                          status: streaming ? "running" : "done",
                          durationMs: 98,
                          tokens: 3120,
                        },
                      ]}
                      edges={[
                        { from: "n1", to: "n2", critical: true },
                        { from: "n1", to: "n3" },
                        { from: "n2", to: "n4", critical: true },
                        { from: "n3", to: "n4" },
                        { from: "n4", to: "n5", critical: true, label: "26 tests" },
                      ]}
                      locale={activeLocale}
                      className="h-full"
                    />
                  </div>
                )}
              </ToneTransitionPanel>
            )
          }
          third={showContext ? renderArtifactPane() : undefined}
        />
      </MainTag>
    </div>
  );
}
