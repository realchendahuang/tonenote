import {
  ToneAgentPlanCard,
  ToneAgentTree,
  ToneArtifactCanvas,
  ToneChatThread,
  ToneContextTray,
  ToneDiffViewer,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneTokenMeter,
  ToneToolCallCard,
  type ToneAgentPlanStep,
  type ToneArtifactVersion,
  type ToneChatFeedback,
  type ToneChatThreadMessage,
  type ToneContextItem,
  type ToneDiffHunk,
  type ToneToolCallKind,
} from "@registry/systems/brands/tone/modules/ai";
import { ToneApprovalCard } from "@registry/systems/brands/tone/modules/ui/approval-card";
import { ToneBadge } from "@registry/systems/brands/tone/modules/ui/badge";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneChatMessage } from "@registry/systems/brands/tone/modules/ui/chat-message";
import {
  ToneModelSwitcher,
  type ToneModelOption,
  type ToneModelParams,
} from "@registry/systems/brands/tone/modules/ui/model-switcher";
import { TonePromptComposer } from "@registry/systems/brands/tone/modules/ui/prompt-composer";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneToolTrace } from "@registry/systems/brands/tone/modules/ui/tool-trace";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import { type LocaleCopyFn, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { ALDER_AI_MODELS, alderMemberName } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

const LazyStreamMarkdownDemo = React.lazy(() =>
  import("./heavy-demos-stream").then((m) => ({ default: m.StreamMarkdownHeavyDemo }))
);
const LazyInlineReviewDemo = React.lazy(() =>
  import("./heavy-demos-stream").then((m) => ({ default: m.InlineReviewHeavyDemo }))
);
const LazyAgentGraphDemo = React.lazy(() =>
  import("./heavy-demos-agent-graph").then((m) => ({ default: m.AgentGraphHeavyDemo }))
);

function PromptComposerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [val, setVal] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [mentions, setMentions] = React.useState([
    { id: "1", label: "qinghai-b3-telemetry.csv", kind: "file" as const },
    { id: "2", label: "tariff-rules.ts", kind: "file" as const },
  ]);
  const streamTimerRef = React.useRef<number | null>(null);

  const clearStreamTimer = React.useCallback(() => {
    if (streamTimerRef.current !== null) {
      window.clearTimeout(streamTimerRef.current);
      streamTimerRef.current = null;
    }
  }, []);

  React.useEffect(() => clearStreamTimer, [clearStreamTimer]);

  return (
    <div className="w-full max-w-lg">
      <TonePromptComposer
        locale={locale}
        value={val}
        onChange={setVal}
        streaming={streaming}
        onSubmit={() => {
          if (!val.trim()) return;
          clearStreamTimer();
          setStreaming(true);
          setVal("");
          streamTimerRef.current = window.setTimeout(() => {
            streamTimerRef.current = null;
            setStreaming(false);
          }, 1200);
        }}
        onStop={() => {
          clearStreamTimer();
          setStreaming(false);
        }}
        mentions={mentions}
        onRemoveMention={(id) => setMentions((m) => m.filter((item) => item.id !== id))}
        placeholder={t("输入指令，Enter 发送...", "Ask anything, Enter to send...")}
      />
    </div>
  );
}

function ChatMessageDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [streaming, setStreaming] = React.useState(false);

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          qinghai-b3-ops
        </span>
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("消息输出状态", "Message output state")}
          value={streaming ? "streaming" : "complete"}
          onChange={(next) => setStreaming(next === "streaming")}
          options={[
            { value: "complete", label: t("已完成", "Complete") },
            { value: "streaming", label: t("流式输出", "Streaming") },
          ]}
        />
      </div>
      <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <ToneChatMessage
          role="user"
          timestamp="14:02"
          content={t(
            "帮我整理一下今天产品评审会的核心结论和下一步待办。",
            "Summarize today's product review key decisions and next steps."
          )}
        />
        <ToneChatMessage
          role="assistant"
          timestamp="14:02"
          streaming={streaming}
          copyText="1. Simplified onboarding copy. 2. Dark mode contrast verified. 3. Release scheduled for Friday."
          content={
            streaming
              ? t(
                  "整理会议纪要：已确定精简首页说明文案、统一深色模式细节，接下来生成行动清单…",
                  "Summarizing review notes: simplified homepage copy and dark mode polish, drafting action items…"
                )
              : t(
                  "本次评审共确认 3 项结论：\n• 精简首页与引导文案，去掉生僻技术词\n• 统一深浅色卡片层级与移动端间距\n• 本周五前完成回归测试并发布上线",
                  "Here are the 3 key decisions from today's review:\n• Simplify onboarding copy for clarity\n• Align dark-mode surface hierarchy on mobile\n• Complete QA checks before Friday's release"
                )
          }
        />
      </div>
    </div>
  );
}

function ReasoningPanelDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"thinking" | "done">("done");
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("推理状态", "Reasoning status")}
          value={status}
          onChange={setStatus}
          options={[
            { value: "thinking", label: t("思考中", "Thinking") },
            { value: "done", label: t("已完成", "Done") },
          ]}
        />
      </div>
      <ToneReasoningPanel
        status={status}
        durationSec={1.8}
        defaultOpen
        locale={locale}
        steps={[
          t("读取 qinghai-b3-telemetry.csv 负荷序列", "Load qinghai-b3-telemetry.csv load series"),
          t("匹配华东峰谷电价规则 tariff-rules.ts", "Match tariff-rules.ts peak-valley windows"),
          t("生成储能充放电均衡建议", "Synthesize storage rebalance plan"),
        ]}
      />
    </div>
  );
}

function ApprovalCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  return (
    <div className="w-full max-w-md space-y-2.5">
      <ToneApprovalCard
        title={t("执行格尔木 B3 储能均衡演练", "Run Golmud B3 storage rebalance dry-run")}
        scope={["alder-cli rebalance --site qinghai-b3 --dry-run"]}
        status={status}
        onApprove={() => setStatus("approved")}
        onReject={() => setStatus("rejected")}
        locale={locale}
      />
      {status !== "pending" ? (
        <div className="flex justify-center">
          <ToneButton size="sm" variant="secondary" onClick={() => setStatus("pending")}>
            {t("重置为待审批", "Reset status")}
          </ToneButton>
        </div>
      ) : null}
    </div>
  );
}

function DiffViewerDemo({ locale }: { locale: Locale }) {
  const [hunks, setHunks] = React.useState<ToneDiffHunk[]>([
    {
      id: "h1",
      header: "@@ -12,4 +12,5 @@",
      decision: "pending",
      lines: [
        { kind: "context", oldLine: 12, newLine: 12, content: "export const eastChinaTariff = {" },
        { kind: "del", oldLine: 13, content: "  peakRateUsd: 0.148," },
        { kind: "add", newLine: 13, content: "  peakRateUsd: 0.162," },
        { kind: "add", newLine: 14, content: '  valleyWindow: "23:00-07:00",' },
        { kind: "context", oldLine: 14, newLine: 15, content: "};" },
      ],
    },
  ]);

  return (
    <div className="w-full">
      <ToneDiffViewer
        filename="billing/tariff-rules.ts"
        language="ts"
        hunks={hunks}
        locale={locale}
        onDecision={(id, decision) =>
          setHunks((prev) => prev.map((h) => (h.id === id ? { ...h, decision } : h)))
        }
        onApplyAll={() => setHunks((prev) => prev.map((h) => ({ ...h, decision: "accepted" })))}
      />
    </div>
  );
}

function createInitialPlanSteps(t: LocaleCopyFn): ToneAgentPlanStep[] {
  return [
    {
      id: "1",
      title: t("拉取格尔木 B3 遥测快照", "Fetch Golmud B3 telemetry snapshot"),
      status: "done",
    },
    {
      id: "2",
      title: t("校准低温峰谷充放电阈值", "Calibrate sub-zero charge thresholds"),
      status: "in_progress",
    },
    {
      id: "3",
      title: t("校验 36 台 PCS 限幅签名", "Verify 36 PCS limit checksums"),
      status: "pending",
    },
  ];
}

function AgentPlanCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [steps, setSteps] = React.useState<ToneAgentPlanStep[]>(() => createInitialPlanSteps(t));

  React.useEffect(() => {
    setSteps(createInitialPlanSteps(t));
  }, [t]);

  return (
    <div className="w-full max-w-md">
      <ToneAgentPlanCard
        title={t("执行计划", "Execution Plan")}
        steps={steps}
        editable
        locale={locale}
        onToggleStep={(id) =>
          setSteps((prev) =>
            prev.map((s) =>
              s.id === id ? { ...s, status: s.status === "done" ? "pending" : "done" } : s
            )
          )
        }
        onAddStep={(title) =>
          setSteps((prev) => [...prev, { id: String(Date.now()), title, status: "pending" }])
        }
        onRemoveStep={(id) => setSteps((prev) => prev.filter((s) => s.id !== id))}
      />
    </div>
  );
}

function ModelSwitcherDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const tMeta = useLocaleCopy("components-meta", locale);
  const [model, setModel] = React.useState("claude-sonnet-4.5");
  const [params, setParams] = React.useState<ToneModelParams>({
    temperature: 0.3,
    reasoning: true,
  });

  const models = React.useMemo<ToneModelOption[]>(
    () =>
      ALDER_AI_MODELS.map((m) => ({
        value: m.value,
        label: m.label,
        group: tMeta(m.groupZh, m.groupEn),
        provider: m.provider,
        contextWindow: m.contextWindow,
        badge: "badge" in m ? m.badge : undefined,
      })),
    [tMeta]
  );

  const selected = models.find((m) => m.value === model) ?? models[0];

  return (
    <div className="w-full max-w-md space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <ToneModelSwitcher
          models={models}
          value={model}
          onValueChange={setModel}
          params={params}
          onParamsChange={setParams}
          showParams
          searchable
          locale={locale}
        />
        <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {selected.contextWindow} ctx
        </span>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--tone-border-subtle)] pt-3 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        <span>{selected.provider}</span>
        <div className="flex items-center gap-2">
          <span>temp {(params.temperature ?? 0.3).toFixed(1)}</span>
          <span>·</span>
          <span>{params.reasoning ? t("推理已开", "reasoning on") : t("直接回答", "direct")}</span>
        </div>
      </div>
    </div>
  );
}

const ARTIFACT_CODE_V1 = `export function LatencyBanner() {
  return (
    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
      <div className="text-[14px] text-[var(--tone-ink-muted)]">Edge P95</div>
      <div className="font-mono text-xl">28 ms</div>
    </div>
  );
}`;

const ARTIFACT_CODE_V2 = `export function LatencyBanner() {
  return (
    <div className="tone-card flex items-center justify-between p-4">
      <div>
        <div className="text-[14px] text-[var(--tone-ink-muted)]">Edge P95 · Tokyo</div>
        <div className="tone-tabular mt-0.5 font-mono text-2xl font-semibold">19 ms</div>
      </div>
      <ToneBadge tone="success">SLO 99.98%</ToneBadge>
    </div>
  );
}`;

const ARTIFACT_HUNKS: readonly ToneDiffHunk[] = [
  {
    id: "artifact-h1",
    header: "@@ -1,8 +1,11 @@",
    lines: [
      { kind: "context", oldLine: 1, newLine: 1, content: "export function LatencyBanner() {" },
      { kind: "context", oldLine: 2, newLine: 2, content: "  return (" },
      {
        kind: "del",
        oldLine: 3,
        content:
          '    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">',
      },
      {
        kind: "del",
        oldLine: 4,
        content: '      <div className="text-[14px] text-[var(--tone-ink-muted)]">Edge P95</div>',
      },
      { kind: "del", oldLine: 5, content: '      <div className="font-mono text-xl">28 ms</div>' },
      {
        kind: "add",
        newLine: 3,
        content: '    <div className="tone-card flex items-center justify-between p-4">',
      },
      { kind: "add", newLine: 4, content: "      <div>" },
      {
        kind: "add",
        newLine: 5,
        content:
          '        <div className="text-[14px] text-[var(--tone-ink-muted)]">Edge P95 · Tokyo</div>',
      },
      {
        kind: "add",
        newLine: 6,
        content:
          '        <div className="tone-tabular font-mono text-2xl font-semibold">19 ms</div>',
      },
      { kind: "add", newLine: 7, content: "      </div>" },
      {
        kind: "add",
        newLine: 8,
        content: '      <ToneBadge tone="success">SLO 99.98%</ToneBadge>',
      },
      { kind: "context", oldLine: 6, newLine: 9, content: "    </div>" },
    ],
  },
];

function ArtifactCanvasDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [downloadNote, setDownloadNote] = React.useState<string | null>(null);

  const versions = React.useMemo<ToneArtifactVersion[]>(
    () => [
      {
        id: "v1",
        label: "v1",
        timestamp: "14:06",
        summary: t("初始静态指标卡", "Initial metric card"),
        filename: "latency-banner.tsx",
        language: "tsx",
        code: ARTIFACT_CODE_V1,
        hunks: ARTIFACT_HUNKS,
        outline: [
          { id: "o1", label: "LatencyBanner", level: 1, meta: "L1" },
          { id: "o2", label: t("标题与延迟读数", "Header & readout"), level: 2, meta: "L4" },
        ],
        preview: (
          <div className="rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              Edge P95
            </div>
            <div className="tone-tabular mt-1 font-mono text-xl font-semibold text-[var(--tone-ink)]">
              28 ms
            </div>
          </div>
        ),
      },
      {
        id: "v2",
        label: "v2",
        timestamp: "14:12",
        summary: t("加入区域标注与 SLO 徽章", "Added region label & SLO badge"),
        filename: "latency-banner.tsx",
        language: "tsx",
        code: ARTIFACT_CODE_V2,
        hunks: ARTIFACT_HUNKS,
        outline: [
          { id: "o1", label: "LatencyBanner", level: 1, meta: "L1" },
          {
            id: "o2",
            label: t("区域与 P95 读数", "Region & P95 readout"),
            level: 2,
            meta: "L5",
          },
          { id: "o3", label: "ToneBadge (SLO)", level: 2, meta: "L8" },
        ],
        preview: (
          <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  Edge P95 · Tokyo
                </div>
                <div className="tone-tabular mt-0.5 font-mono text-2xl font-semibold text-[var(--tone-ink)]">
                  19 ms
                </div>
              </div>
              <ToneBadge tone="success">SLO 99.98%</ToneBadge>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <div>
                <div className="text-[var(--tone-ink-muted)]">P50</div>
                <div className="font-mono font-medium text-[var(--tone-ink)]">11 ms</div>
              </div>
              <div>
                <div className="text-[var(--tone-ink-muted)]">Cache</div>
                <div className="font-mono font-medium text-[var(--tone-ink)]">97.2%</div>
              </div>
              <div>
                <div className="text-[var(--tone-ink-muted)]">Errors</div>
                <div className="font-mono font-medium text-[var(--tone-success-ink)]">0.01%</div>
              </div>
            </div>
          </div>
        ),
      },
    ],
    [t]
  );

  return (
    <div className="w-full space-y-2">
      <ToneArtifactCanvas
        title={t("延迟监控卡片组件", "Latency Banner Artifact")}
        typeLabel="React TSX"
        versions={versions}
        defaultVersionId="v2"
        defaultViewMode="preview"
        locale={locale}
        onDownload={(_content, filename) =>
          setDownloadNote(t("已导出 {filename}", "Exported {filename}", { filename }))
        }
      />
      {downloadNote ? (
        <div className="text-right font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {downloadNote}
        </div>
      ) : null}
    </div>
  );
}

function ChatThreadDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [branchIdx, setBranchIdx] = React.useState(2);
  const [feedbackMap, setFeedbackMap] = React.useState<Record<string, ToneChatFeedback>>({});
  const [extraCount, setExtraCount] = React.useState(0);

  const branchBodies = [
    t(
      "方案 A：直接在 SQL 查询中为 `tenant_id, created_at` 建复合索引，可将 P95 从 420ms 降至 38ms。",
      "Option A: Add a composite index on (tenant_id, created_at) to cut P95 from 420ms to 38ms."
    ),
    t(
      "方案 B：在复合索引基础上增加游标分页（keyset pagination），彻底消除深翻页的 OFFSET 全表扫描。",
      "Option B: Pair the composite index with keyset pagination to eliminate deep OFFSET scans."
    ),
    t(
      "方案 C：结合读写分离与只读副本路由，把分析类聚合查询从主库剥离，同时保留事务一致性。",
      "Option C: Route read-heavy analytics to a replica while keeping transactional writes isolated."
    ),
  ];

  const activeReply = branchBodies[branchIdx - 1] ?? branchBodies[0];

  const leadAuthor = alderMemberName("zhiyao", locale);
  const baseMessages: ToneChatThreadMessage[] = [
    {
      id: "m1",
      role: "user",
      author: leadAuthor,
      timestamp: "09:14",
      content: t(
        "遥测表超过 50 万条记录后翻页变慢，怎么在不改网关接口的前提下优化？",
        "Telemetry pagination slows past 500k rows. How can we optimize without breaking the API?"
      ),
    },
    {
      id: "m2",
      role: "assistant",
      author: "Claude 4.5 Sonnet",
      timestamp: "09:14",
      content: activeReply,
      copyText: activeReply,
      feedback: feedbackMap.m2 ?? null,
      branch: {
        current: branchIdx,
        total: branchBodies.length,
        onChange: (next) => setBranchIdx(next),
      },
      onRegenerate: () => setBranchIdx((cur) => (cur % branchBodies.length) + 1),
      meta: (
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("预估 37ms", "est. 37ms")}
        </span>
      ),
    },
    {
      id: "m3",
      role: "user",
      author: leadAuthor,
      timestamp: "09:16",
      content: t(
        "请给出方案 B 对应的迁移 SQL 与回滚语句。",
        "Share the migration SQL and rollback statement for Option B."
      ),
    },
    {
      id: "m4",
      role: "assistant",
      author: "Claude 4.5 Sonnet",
      timestamp: "09:16",
      feedback: feedbackMap.m4 ?? null,
      copyText:
        "CREATE INDEX CONCURRENTLY idx_telemetry_site_ts ON site_frames (site_id, recorded_at DESC, id DESC);",
      content: t(
        "建议在线构建避免锁表：\nCREATE INDEX CONCURRENTLY idx_telemetry_site_ts ON site_frames (site_id, recorded_at DESC, id DESC);\n回滚直接执行 DROP INDEX CONCURRENTLY 即可。",
        "Build online to avoid write locks:\nCREATE INDEX CONCURRENTLY idx_telemetry_site_ts ON site_frames (site_id, recorded_at DESC, id DESC);\nRollback with DROP INDEX CONCURRENTLY."
      ),
    },
  ];

  const extraMessages: ToneChatThreadMessage[] = Array.from({ length: extraCount }, (_, i) => ({
    id: `extra-${i + 1}`,
    role: i % 2 === 0 ? "user" : "assistant",
    author: i % 2 === 0 ? leadAuthor : "Claude 4.5 Sonnet",
    timestamp: `09:${17 + i}`,
    content:
      i % 2 === 0
        ? t(
            "补充核对第 {v0} 项：staging 环境写入峰值如何？",
            "Follow-up #{v0}: what is the write peak on staging?",
            { v0: i + 1 }
          )
        : t(
            "staging 写入峰值约 1.2k/s，CONCURRENTLY 建索引期间 CPU 增幅低于 8%。",
            "Staging peaks around 1.2k writes/s; CONCURRENTLY index build stays under +8% CPU."
          ),
  }));

  return (
    <div className="w-full space-y-2.5">
      <div className="flex justify-end">
        <ToneButton size="sm" variant="secondary" onClick={() => setExtraCount((c) => c + 2)}>
          {t("追加对话消息", "Append turns")}
        </ToneButton>
      </div>
      <ToneChatThread
        className="h-[340px]"
        locale={locale}
        messages={[...baseMessages, ...extraMessages]}
        onFeedback={(id, value) => setFeedbackMap((prev) => ({ ...prev, [id]: value }))}
      />
    </div>
  );
}

function ToolCallCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [kind, setKind] = React.useState<ToneToolCallKind>("terminal");

  const tabs: ReadonlyArray<{ id: ToneToolCallKind; label: string }> = [
    { id: "terminal", label: "Terminal" },
    { id: "sql", label: "SQL" },
    { id: "search", label: "Search" },
    { id: "generic", label: "JSON" },
  ];

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex justify-center">
        <ToneSegmentedControl
          size="sm"
          locale={locale}
          ariaLabel={t("工具调用展示形态", "Tool call layout kind")}
          value={kind}
          onChange={setKind}
          options={tabs.map((tab) => ({ value: tab.id, label: tab.label }))}
        />
      </div>

      {kind === "terminal" && (
        <ToneToolCallCard
          kind="terminal"
          toolName="run_command"
          title={t("校验格尔木 B3 遥测流", "Verify Golmud B3 telemetry feed")}
          status="success"
          durationMs={612}
          command="alder-cli telemetry verify --site qinghai-b3"
          exitCode={0}
          logs={[
            "✓ Loaded 46 stations from telemetry/qinghai-b3.json",
            "✓ Verified 1,482 inverter heartbeats within 37 ms P95",
            "✓ All PCS sub-zero charge limits match tariff-rules.ts",
          ]}
          locale={locale}
        />
      )}

      {kind === "sql" && (
        <ToneToolCallCard
          kind="sql"
          toolName="postgres_query"
          title={t("查询近 24h 高延迟遥测路由", "Query slow telemetry routes (24h)")}
          status="success"
          durationMs={84}
          query="SELECT route, p95_ms, error_rate FROM gateway_metrics ORDER BY p95_ms DESC LIMIT 3;"
          sqlResult={{
            columns: ["route", "p95_ms", "error_rate"],
            rows: [
              ["/v1/reports/2026-q3/export", 214, "0.08%"],
              ["/v1/sites/rotterdam-p4/frames", 84, "0.02%"],
              ["/v1/sites/qinghai-b3/telemetry", 37, "0.00%"],
            ],
            rowCount: 3,
          }}
          locale={locale}
        />
      )}

      {kind === "search" && (
        <ToneToolCallCard
          kind="search"
          toolName="docs_search"
          title={t("检索无障碍焦点规范", "Search focus management guidelines")}
          status="success"
          durationMs={245}
          searchQuery="base-ui dialog focus trap aria-modal"
          searchResults={[
            {
              title: "Dialog Accessibility — Base UI",
              domain: "base-ui.com",
              url: "https://base-ui.com/react/components/dialog",
              snippet: "Focus moves inside the popup on open and returns to trigger on close.",
            },
            {
              title: "WAI-ARIA Authoring Practices: Modal Dialog",
              domain: "w3.org",
              url: "https://www.w3.org/WAI/ARIA/apg/patterns/dialog-modal/",
              snippet:
                "Escape closes the dialog and Tab cycles strictly within focusable controls.",
            },
          ]}
          locale={locale}
        />
      )}

      {kind === "generic" && (
        <ToneToolCallCard
          kind="generic"
          toolName="deploy_worker"
          title={t("推送边缘配置", "Push edge config")}
          status="success"
          durationMs={430}
          input={{ environment: "production", region: "global", canaryPercent: 25 }}
          output={{ revision: "rev-8421", healthy: true, edgePops: 312 }}
          locale={locale}
        />
      )}
    </div>
  );
}

function createInitialContextItems(t: LocaleCopyFn): ToneContextItem[] {
  return [
    {
      id: "sys",
      category: "system",
      label: t("系统规则与架构约束", "System policy & rules"),
      detail: "CLAUDE.md · pinned",
      tokens: 6400,
      enabled: true,
      pinned: true,
      priority: "high",
    },
    {
      id: "f1",
      category: "file",
      label: "registry/systems/brands/tone/modules/ai.tsx",
      detail: t("当前编辑文件", "Active file"),
      tokens: 28600,
      enabled: true,
      priority: "high",
    },
    {
      id: "hist",
      category: "history",
      label: t("历史对话记录 (18 轮)", "Conversation history (18 turns)"),
      detail: t("可压缩摘要", "Compactable"),
      tokens: 46200,
      enabled: true,
      priority: "normal",
    },
    {
      id: "tool",
      category: "tool",
      label: t("测试输出日志 (vitest)", "Test output log (vitest)"),
      detail: t("低优先级 · 可裁剪", "Low priority · prunable"),
      tokens: 18400,
      enabled: true,
      priority: "low",
    },
  ];
}

function ContextTrayDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [items, setItems] = React.useState<ToneContextItem[]>(() => createInitialContextItems(t));
  const [compacting, setCompacting] = React.useState(false);
  const compactTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (compactTimerRef.current !== null) {
        window.clearTimeout(compactTimerRef.current);
      }
    };
  }, []);

  React.useEffect(() => {
    setItems(createInitialContextItems(t));
  }, [t]);

  const handleCompact = () => {
    if (compactTimerRef.current !== null) {
      window.clearTimeout(compactTimerRef.current);
    }
    setCompacting(true);
    compactTimerRef.current = window.setTimeout(() => {
      compactTimerRef.current = null;
      setItems((prev) =>
        prev.map((item) =>
          item.category === "history"
            ? {
                ...item,
                tokens: Math.max(8400, Math.round(item.tokens * 0.4)),
                detail: t("已压缩为要点摘要", "Compacted to summary"),
              }
            : item
        )
      );
      setCompacting(false);
    }, 500);
  };

  const handlePrune = () => {
    setItems((prev) => prev.filter((item) => item.pinned || item.priority !== "low"));
  };

  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ToneContextTray
        title={t("当前会话上下文", "Session Context Budget")}
        items={items}
        maxTokens={128000}
        compacting={compacting}
        locale={locale}
        onToggleItem={(id, enabled) =>
          setItems((prev) => prev.map((it) => (it.id === id ? { ...it, enabled } : it)))
        }
        onRemoveItem={(id) => setItems((prev) => prev.filter((it) => it.id !== id))}
        onCompact={handleCompact}
        onPrune={handlePrune}
      />
      <div className="flex justify-end">
        <ToneButton
          size="sm"
          variant="ghost"
          onClick={() => setItems(createInitialContextItems(t))}
        >
          {t("重置示例条目", "Reset items")}
        </ToneButton>
      </div>
    </div>
  );
}

function AgentGraphDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  return (
    <React.Suspense
      fallback={
        <div className="flex h-64 w-full items-center justify-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("加载拓扑画布...", "Loading agent graph...")}
        </div>
      }
    >
      <LazyAgentGraphDemo locale={locale} />
    </React.Suspense>
  );
}

export const AI_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "prompt-composer",
    name: "Prompt Composer",
    nameZh: "AI 提示输入框",
    exportName: "TonePromptComposer",
    category: "blocks",
    registryItem: "prompt-composer",
    keywords: ["chat", "input", "llm", "mention", "composer", "对话框输入"],
    code: `import * as React from "react";
import { TonePromptComposer } from "@/components/ui/prompt-composer";

export function Example() {
  const [val, setVal] = React.useState("");
  return <TonePromptComposer value={val} onChange={setVal} onSubmit={() => setVal("")} />;
}`,
    props: [
      {
        name: "value",
        type: "string",
        descriptionZh: "当前输入内容。",
        descriptionEn: "Input value.",
      },
      {
        name: "streaming",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "流式输出时切换为停止按钮。",
        descriptionEn: "Show stop button while streaming.",
      },
    ],
    renderDemo: (locale) => <PromptComposerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          Ask anything...
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
            @glass.tsx
          </span>
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]">
            ↑
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "chat-message",
    name: "Chat Message",
    nameZh: "对话气泡",
    exportName: "ToneChatMessage",
    category: "blocks",
    registryItem: "chat-message",
    keywords: ["message", "assistant", "user", "conversation", "对话消息"],
    code: `import { ToneChatMessage } from "@/components/ui/chat-message";

export function Example() {
  return (
    <div className="space-y-3">
      <ToneChatMessage role="user" content="Check token contrast ratios." />
      <ToneChatMessage role="assistant" content="All text pairs pass WCAG AA (>= 4.5:1)." />
    </div>
  );
}`,
    props: [
      {
        name: "role",
        type: '"user" | "assistant"',
        descriptionZh: "消息发送角色。",
        descriptionEn: "Message sender role.",
      },
      {
        name: "streaming",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "流式输出光标动画。",
        descriptionEn: "Show streaming cursor.",
      },
    ],
    renderDemo: (locale) => <ChatMessageDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 space-y-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="ml-auto w-36 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-2.5 py-1 text-right font-medium text-[var(--tone-ink)]">
          Audit contrast
        </div>
        <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-left text-[var(--tone-ink-secondary)]">
          15.4:1 · WCAG AAA
        </div>
      </div>
    ),
  },
  {
    slug: "stream-markdown",
    name: "Stream Markdown",
    nameZh: "流式 Markdown",
    exportName: "ToneStreamMarkdown",
    category: "blocks",
    registryItem: "ai-stream",
    keywords: ["markdown", "streamdown", "llm", "render", "流式渲染"],
    code: `import { ToneStreamMarkdown } from "@/components/tone/ai-stream";

export function Example() {
  return (
    <ToneStreamMarkdown content={"### Summary\\n- Tokens synced\\n- \`registry.json\` verified"} />
  );
}`,
    props: [
      {
        name: "content",
        type: "string",
        descriptionZh: "待流式解析的 Markdown 文本。",
        descriptionEn: "Markdown string to render.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"sm"',
        descriptionZh: "排版字号。",
        descriptionEn: "Typography scale.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense
        fallback={
          <div className="flex h-36 w-full items-center justify-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(
              locale,
              "components-blocks",
              "加载 Markdown 渲染器...",
              "Loading Markdown renderer..."
            )}
          </div>
        }
      >
        <LazyStreamMarkdownDemo locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="font-semibold text-[var(--tone-ink)]">### Summary</div>
        <div className="text-[var(--tone-ink-secondary)]">- registry.json</div>
        <div className="text-[var(--tone-accent-ink)]">
          `validate`
          <span className="ml-0.5 inline-block h-3 w-1 bg-[var(--tone-accent)] align-middle" />
        </div>
      </div>
    ),
  },
  {
    slug: "reasoning-panel",
    name: "Reasoning Panel",
    nameZh: "推理过程面板",
    exportName: "ToneReasoningPanel",
    category: "blocks",
    registryItem: "ai",
    keywords: ["thinking", "cot", "chain", "reasoning", "思考过程"],
    code: `import { ToneReasoningPanel } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneReasoningPanel
      status="done"
      durationSec={1.8}
      defaultOpen
      steps={["Read manifest.json", "Verify exported prop types"]}
    />
  );
}`,
    props: [
      {
        name: "status",
        type: '"thinking" | "done"',
        descriptionZh: "思考中或已完成态。",
        descriptionEn: "Thinking or completed state.",
      },
      {
        name: "steps",
        type: "ReadonlyArray<string>",
        descriptionZh: "分步推理要点。",
        descriptionEn: "Reasoning step list.",
      },
    ],
    renderDemo: (locale) => <ReasoningPanelDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-48 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          <span>Thought</span>
          <span className="font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            1.8s
          </span>
        </div>
        <div className="mt-1 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          3 steps
        </div>
      </div>
    ),
  },
  {
    slug: "tool-trace",
    name: "Tool Trace",
    nameZh: "工具调用轨迹",
    exportName: "ToneToolTrace",
    category: "blocks",
    registryItem: "tool-trace",
    keywords: ["tool", "agent", "mcp", "execution", "trace", "工具调用"],
    code: `import { ToneToolTrace } from "@/components/ui/tool-trace";

export function Example() {
  return (
    <ToneToolTrace
      defaultOpen
      steps={[
        { id: "1", tool: "read_file", label: "registry.json", status: "done", durationMs: 42 },
        { id: "2", tool: "typecheck", label: "tsc --noEmit", status: "done", durationMs: 840 },
      ]}
    />
  );
}`,
    props: [
      {
        name: "steps",
        type: "ReadonlyArray<ToneToolTraceStep>",
        descriptionZh: "工具执行步骤列表。",
        descriptionEn: "Tool execution steps.",
      },
      {
        name: "defaultOpen",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "默认展开详情。",
        descriptionEn: "Start expanded.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-md">
        <ToneToolTrace
          defaultOpen
          locale={locale}
          steps={[
            { id: "1", tool: "read_file", label: "manifest.json", status: "done", durationMs: 38 },
            {
              id: "2",
              tool: "edit_file",
              label: "component-catalog.tsx",
              status: "done",
              durationMs: 120,
            },
            { id: "3", tool: "run_test", label: "vitest run", status: "running" },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex justify-between">
          <span className="text-[var(--tone-success-ink)]">✓ read_file</span>
          <span className="text-[var(--tone-ink-muted)]">38ms</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--tone-success-ink)]">✓ edit_file</span>
          <span className="text-[var(--tone-ink-muted)]">120ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "inline-review",
    name: "Inline Review",
    nameZh: "行内修订审阅",
    exportName: "ToneInlineReview",
    category: "blocks",
    registryItem: "ai-stream",
    keywords: ["suggestion", "accept", "revert", "diff", "edit", "行内建议"],
    code: `import { ToneInlineReview } from "@/components/tone/ai-stream";

export function Example() {
  return (
    <ToneInlineReview
      original="border-radius: 4px"
      proposed="border-radius: var(--tone-radius-md)"
      confidence={0.94}
    />
  );
}`,
    props: [
      {
        name: "original",
        type: "string",
        descriptionZh: "原始文本。",
        descriptionEn: "Baseline text.",
      },
      {
        name: "proposed",
        type: "string",
        descriptionZh: "建议替换文本。",
        descriptionEn: "Proposed replacement.",
      },
    ],
    renderDemo: (locale) => (
      <React.Suspense
        fallback={
          <div className="flex h-28 w-full items-center justify-center text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            {resolveLocaleCopy(
              locale,
              "components-blocks",
              "加载行内审阅...",
              "Loading inline review..."
            )}
          </div>
        }
      >
        <LazyInlineReviewDemo locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 py-0.5 text-[var(--tone-danger-ink)] line-through">
          radius: 4px
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 py-0.5 text-[var(--tone-success-ink)]">
          radius: --tone-md
        </div>
      </div>
    ),
  },
  {
    slug: "approval-card",
    name: "Approval Card",
    nameZh: "权限审批卡",
    exportName: "ToneApprovalCard",
    category: "blocks",
    registryItem: "approval-card",
    keywords: ["hitl", "permission", "confirm", "agent", "审批", "授权"],
    code: `import { ToneApprovalCard } from "@/components/ui/approval-card";

export function Example() {
  return (
    <ToneApprovalCard
      title="Run schema migration"
      scope={["pnpm db:migrate"]}
      status="pending"
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "待审批操作标题。",
        descriptionEn: "Action title.",
      },
      {
        name: "status",
        type: '"pending" | "approved" | "rejected"',
        defaultValue: '"pending"',
        descriptionZh: "当前审批状态。",
        descriptionEn: "Approval status.",
      },
    ],
    renderDemo: (locale) => <ApprovalCardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          Run migration
        </div>
        <div className="mt-2 flex justify-end gap-1.5">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
            Reject
          </span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]">
            Approve
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "diff-viewer",
    name: "Diff Viewer",
    nameZh: "代码差异视图",
    exportName: "ToneDiffViewer",
    category: "blocks",
    registryItem: "ai",
    keywords: ["code", "patch", "git", "review", "hunk", "差异对比"],
    wideStage: true,
    code: `import { ToneDiffViewer } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneDiffViewer
      filename="src/tokens.ts"
      hunks={[
        {
          id: "h1",
          header: "@@ -12,2 +12,2 @@",
          lines: [
            { kind: "del", oldLine: 12, content: 'radius: "6px",' },
            { kind: "add", newLine: 12, content: 'radius: "8px",' },
          ],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "filename",
        type: "string",
        descriptionZh: "目标文件路径。",
        descriptionEn: "File path.",
      },
      {
        name: "hunks",
        type: "ReadonlyArray<ToneDiffHunk>",
        descriptionZh: "变更代码区块数组。",
        descriptionEn: "Diff hunks.",
      },
    ],
    renderDemo: (locale) => <DiffViewerDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="bg-[var(--tone-danger-soft)] px-2.5 py-1 text-[var(--tone-danger-ink)]">
          - radius: 6px
        </div>
        <div className="bg-[var(--tone-success-soft)] px-2.5 py-1 text-[var(--tone-success-ink)]">
          + radius: 8px
        </div>
      </div>
    ),
  },
  {
    slug: "agent-tree",
    name: "Agent Tree",
    nameZh: "多智能体执行树",
    exportName: "ToneAgentTree",
    category: "blocks",
    registryItem: "ai",
    keywords: ["subagent", "timeline", "waterfall", "trace", "执行树"],
    wideStage: true,
    code: `import { ToneAgentTree } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneAgentTree
      totalDurationMs={1400}
      defaultExpandedIds={["root"]}
      nodes={[
        {
          id: "root",
          name: "coordinator",
          status: "done",
          startMs: 0,
          durationMs: 1400,
          children: [
            { id: "c1", name: "builder", status: "done", startMs: 180, durationMs: 620 },
          ],
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "nodes",
        type: "ReadonlyArray<ToneAgentTreeNode>",
        descriptionZh: "嵌套调用节点树。",
        descriptionEn: "Execution tree nodes.",
      },
      {
        name: "totalDurationMs",
        type: "number",
        descriptionZh: "时间轴总跨度（ms）。",
        descriptionEn: "Total trace span in ms.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full">
        <ToneAgentTree
          totalDurationMs={1400}
          defaultExpandedIds={["root"]}
          locale={locale}
          nodes={[
            {
              id: "root",
              name: "coordinator",
              role: "planner",
              status: "done",
              startMs: 0,
              durationMs: 1400,
              tokens: 2450,
              children: [
                {
                  id: "c1",
                  name: "registry-builder",
                  role: "worker",
                  status: "done",
                  startMs: 180,
                  durationMs: 620,
                  tokens: 1120,
                },
                {
                  id: "c2",
                  name: "verifier",
                  role: "qa",
                  status: "done",
                  startMs: 820,
                  durationMs: 540,
                  tokens: 890,
                },
              ],
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-52 space-y-1.5 text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex items-center gap-2">
          <span className="w-14 truncate text-[var(--tone-ink)]">coord</span>
          <span className="h-2 flex-1 rounded-full bg-[var(--tone-primary)]/85" />
        </div>
        <div className="flex items-center gap-2 pl-2">
          <span className="w-12 truncate text-[var(--tone-ink-muted)]">build</span>
          <span className="ml-2 h-2 w-14 rounded-full bg-[var(--tone-accent)]" />
        </div>
        <div className="flex items-center gap-2 pl-2">
          <span className="w-12 truncate text-[var(--tone-ink-muted)]">qa</span>
          <span className="ml-10 h-2 w-12 rounded-full bg-[var(--tone-success)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "token-meter",
    name: "Token Meter",
    nameZh: "Token 用量条",
    exportName: "ToneTokenMeter",
    category: "blocks",
    registryItem: "ai",
    keywords: ["context", "window", "llm", "cost", "budget", "Token计数"],
    code: `import { ToneTokenMeter } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneTokenMeter
      usedTokens={48200}
      maxTokens={128000}
      model="tone-4.5"
      cacheHitRate={0.78}
      estimatedCostUsd={0.14}
    />
  );
}`,
    props: [
      {
        name: "usedTokens",
        type: "number",
        descriptionZh: "已消耗 Token 数。",
        descriptionEn: "Consumed tokens.",
      },
      {
        name: "maxTokens",
        type: "number",
        descriptionZh: "上下文窗口上限。",
        descriptionEn: "Context window limit.",
      },
    ],
    renderDemo: (locale) => (
      <ToneTokenMeter
        usedTokens={48200}
        maxTokens={128000}
        model="tone-4.5"
        cacheHitRate={0.78}
        estimatedCostUsd={0.14}
        tokensPerSec={92}
        breakdown={{ system: 4200, history: 18400, files: 21000, output: 4600 }}
        locale={locale}
      />
    ),
    renderThumbnail: (locale) => (
      <ToneTokenMeter locale={locale} usedTokens={48200} maxTokens={128000} model="tone-4.5" />
    ),
  },
  {
    slug: "sources-bar",
    name: "Sources Bar",
    nameZh: "引用来源条",
    exportName: "ToneSourcesBar",
    category: "blocks",
    registryItem: "ai",
    keywords: ["citation", "rag", "references", "grounding", "引用来源"],
    code: `import { ToneSourcesBar } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneSourcesBar
      defaultExpanded
      sources={[
        { id: "1", index: 1, title: "Base UI Spec", domain: "base-ui.com", excerpt: "Headless primitives." },
      ]}
    />
  );
}`,
    props: [
      {
        name: "sources",
        type: "ReadonlyArray<ToneCitationSource>",
        descriptionZh: "来源列表。",
        descriptionEn: "Citation sources.",
      },
      {
        name: "defaultExpanded",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "默认展开摘录卡片。",
        descriptionEn: "Expand source excerpts by default.",
      },
    ],
    renderDemo: (locale) => (
      <div className="w-full max-w-lg">
        <ToneSourcesBar
          defaultExpanded
          locale={locale}
          sources={[
            {
              id: "1",
              index: 1,
              title: "Base UI Primitives",
              domain: "base-ui.com",
              excerpt: "Accessible unstyled React components for dialogs, menus, and forms.",
              confidence: 0.95,
            },
            {
              id: "2",
              index: 2,
              title: "Tailwind CSS v4",
              domain: "tailwindcss.com",
              excerpt: "CSS-first design tokens and utility engine.",
              confidence: 0.92,
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: () => (
      <div className="w-56 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex items-center gap-1.5 font-mono">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink)]">
            [1] base-ui.com
          </span>
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]">
            +1
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "agent-plan-card",
    name: "Agent Plan Card",
    nameZh: "任务规划清单",
    exportName: "ToneAgentPlanCard",
    category: "blocks",
    registryItem: "ai",
    keywords: ["checklist", "plan", "todo", "agent", "steps", "任务清单"],
    code: `import { ToneAgentPlanCard } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneAgentPlanCard
      title="Execution Plan"
      steps={[
        { id: "1", title: "Scan exports", status: "done" },
        { id: "2", title: "Run typecheck", status: "in_progress" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "steps",
        type: "ReadonlyArray<ToneAgentPlanStep>",
        descriptionZh: "计划步骤数组。",
        descriptionEn: "Plan steps.",
      },
      {
        name: "editable",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "允许增删与勾选步骤。",
        descriptionEn: "Allow adding/removing steps.",
      },
    ],
    renderDemo: (locale) => <AgentPlanCardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="text-[var(--tone-success-ink)]">✓ Scan exports</div>
        <div className="font-medium text-[var(--tone-ink)]">● Generate demos</div>
        <div className="text-[var(--tone-ink-muted)]">○ Typecheck</div>
      </div>
    ),
  },
  {
    slug: "model-switcher",
    name: "Model Switcher",
    nameZh: "模型切换器",
    exportName: "ToneModelSwitcher",
    category: "blocks",
    registryItem: "model-switcher",
    keywords: ["model", "llm", "selector", "temperature", "reasoning", "模型切换", "参数调节"],
    code: `import { ToneModelSwitcher } from "@/components/ui/model-switcher";
import * as React from "react";

export function Example() {
  const [model, setModel] = React.useState("claude-sonnet-4.5");
  const [params, setParams] = React.useState({ temperature: 0.3, reasoning: true });

  return (
    <ToneModelSwitcher
      value={model}
      onValueChange={setModel}
      params={params}
      onParamsChange={setParams}
      showParams
      models={[
        { value: "claude-sonnet-4.5", label: "Claude 4.5 Sonnet", group: "Flagship", contextWindow: "200K" },
        { value: "deepseek-v4.1-flash", label: "DeepSeek V4.1 Flash", group: "Fast", contextWindow: "128K" },
      ]}
    />
  );
}`,
    props: [
      {
        name: "models",
        type: "ReadonlyArray<ToneModelOption>",
        descriptionZh: "可选模型列表，支持分组、上下文窗口与角标。",
        descriptionEn: "Available models with grouping, context window, and badge metadata.",
      },
      {
        name: "value",
        type: "string",
        descriptionZh: "当前选中的模型标识。",
        descriptionEn: "Currently active model value.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        descriptionZh: "切换模型时的回调函数。",
        descriptionEn: "Callback fired when a model is selected.",
      },
      {
        name: "params",
        type: "ToneModelParams",
        descriptionZh: "模型参数（温度与推理开关）。",
        descriptionEn: "Optional model parameters (temperature and reasoning toggle).",
      },
      {
        name: "showParams",
        type: "boolean",
        descriptionZh: "是否展示底部温度与推理模式参数条。",
        descriptionEn: "Show parameter tuning controls in the popover footer.",
      },
      {
        name: "searchable",
        type: "boolean",
        descriptionZh: "是否启用内置模型搜索框（超过 5 项默认开启）。",
        descriptionEn: "Enable built-in search filter (auto-enabled above 5 models).",
      },
    ],
    renderDemo: (locale) => <ModelSwitcherDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          <span>Claude 4.5 Sonnet</span>
          <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
            200K ▾
          </span>
        </div>
        <div className="mt-1.5 flex items-center justify-between border-t border-[var(--tone-border-subtle)] pt-1.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>temp 0.3</span>
          <span className="text-[var(--tone-accent-ink)]">reasoning</span>
        </div>
      </div>
    ),
  },
  {
    slug: "artifact-canvas",
    name: "Artifact Canvas",
    nameZh: "产物分屏画布",
    exportName: "ToneArtifactCanvas",
    category: "blocks",
    registryItem: "ai",
    keywords: [
      "artifact",
      "canvas",
      "preview",
      "diff",
      "outline",
      "versions",
      "产物画布",
      "分屏预览",
    ],
    wideStage: true,
    code: `import { ToneArtifactCanvas } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneArtifactCanvas
      title="Latency Banner"
      typeLabel="React TSX"
      defaultVersionId="v2"
      versions={[
        { id: "v1", label: "v1", code: "export const v = 1;", preview: <div>v1 preview</div> },
        { id: "v2", label: "v2", code: "export const v = 2;", preview: <div>v2 preview</div> },
      ]}
    />
  );
}`,
    props: [
      {
        name: "title",
        type: "string",
        descriptionZh: "产物画布顶栏标题。",
        descriptionEn: "Header title for the artifact canvas.",
      },
      {
        name: "versions",
        type: "ReadonlyArray<ToneArtifactVersion>",
        descriptionZh: "多版本产物列表，支持版本切换与预览/代码/差异/大纲内容。",
        descriptionEn: "Version snapshots containing preview, code, diff hunks, and outline.",
      },
      {
        name: "defaultViewMode",
        type: '"preview" | "code" | "diff" | "outline"',
        defaultValue: '"preview"',
        descriptionZh: "默认展示的视图模式。",
        descriptionEn: "Initial view mode tab.",
      },
      {
        name: "defaultViewport",
        type: '"desktop" | "mobile"',
        defaultValue: '"desktop"',
        descriptionZh: "预览模式下的默认视口尺寸。",
        descriptionEn: "Initial preview viewport width.",
      },
    ],
    renderDemo: (locale) => <ArtifactCanvasDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left">
        <div className="flex items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="font-medium text-[var(--tone-ink)]">v2 · TSX</span>
          <span className="text-[var(--tone-ink-muted)]">Preview</span>
        </div>
        <div className="flex items-center justify-between px-2.5 py-2">
          <div>
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              Edge P95
            </div>
            <div className="font-mono text-[length:calc(14px*var(--tone-font-scale,1))] font-semibold text-[var(--tone-ink)]">
              19 ms
            </div>
          </div>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-1.5 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-success-ink)]">
            99.98%
          </span>
        </div>
      </div>
    ),
  },
  {
    slug: "chat-thread",
    name: "Chat Thread",
    nameZh: "对话流容器",
    exportName: "ToneChatThread",
    category: "blocks",
    registryItem: "ai",
    keywords: ["thread", "conversation", "branch", "feedback", "scroll", "对话流", "消息分支"],
    wideStage: true,
    code: `import { ToneChatThread } from "@/components/tone/ai";
import * as React from "react";

export function Example() {
  const [branch, setBranch] = React.useState(2);

  return (
    <ToneChatThread
      className="h-[320px]"
      messages={[
        { id: "1", role: "user", content: "Optimize 500k-row order pagination." },
        {
          id: "2",
          role: "assistant",
          content: "Use keyset pagination with a composite (tenant_id, created_at) index.",
          copyText: "Use keyset pagination with a composite (tenant_id, created_at) index.",
          branch: { current: branch, total: 3, onChange: setBranch },
        },
      ]}
    />
  );
}`,
    props: [
      {
        name: "messages",
        type: "ReadonlyArray<ToneChatThreadMessage>",
        descriptionZh: "对话消息列表，支持分支切换、复制、点赞点踩与重新生成。",
        descriptionEn: "Ordered thread messages with optional branch navigation and feedback.",
      },
      {
        name: "streaming",
        type: "boolean",
        defaultValue: "false",
        descriptionZh: "流式输出时自动贴底跟随。",
        descriptionEn: "Auto-stick scroll position while streaming.",
      },
      {
        name: "stickThreshold",
        type: "number",
        defaultValue: "64",
        descriptionZh: "距底部超过该距离时暂停自动跟随，并显示回到底部按钮。",
        descriptionEn: "Distance in px from bottom before auto-stick pauses.",
      },
      {
        name: "onFeedback",
        type: "(messageId: string, value: ToneChatFeedback) => void",
        descriptionZh: "消息点赞/点踩反馈回调。",
        descriptionEn: "Fired when a message receives thumbs up/down feedback.",
      },
      {
        name: "onRegenerate",
        type: "(messageId: string) => void",
        descriptionZh: "点击重新生成按钮时的回调。",
        descriptionEn: "Fired when the user requests regenerating an assistant turn.",
      },
    ],
    renderDemo: (locale) => <ChatThreadDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="ml-auto w-36 truncate rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-recessed)] px-2 py-1 text-[var(--tone-ink)]">
          Optimize query
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-1 text-[var(--tone-ink-secondary)]">
          Keyset index · 38ms
        </div>
        <div className="flex items-center justify-between font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>← 2 / 3 →</span>
        </div>
      </div>
    ),
  },
  {
    slug: "tool-call-card",
    name: "Tool Call Card",
    nameZh: "工具调用结果卡",
    exportName: "ToneToolCallCard",
    category: "blocks",
    registryItem: "ai",
    keywords: ["tool", "terminal", "sql", "search", "mcp", "result", "工具结果", "调用卡片"],
    code: `import { ToneToolCallCard } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneToolCallCard
      kind="sql"
      toolName="postgres_query"
      title="Query slow endpoints"
      status="success"
      durationMs={84}
      query="SELECT route, p95_ms FROM edge_metrics ORDER BY p95_ms DESC LIMIT 2;"
      sqlResult={{
        columns: ["route", "p95_ms"],
        rows: [
          ["/api/export/csv", 214],
          ["/api/search/vector", 132],
        ],
      }}
    />
  );
}`,
    props: [
      {
        name: "kind",
        type: '"terminal" | "sql" | "search" | "screenshot" | "generic"',
        defaultValue: '"generic"',
        descriptionZh: "工具调用展示形态。",
        descriptionEn: "Specialized result layout kind.",
      },
      {
        name: "toolName",
        type: "string",
        descriptionZh: "工具函数或命令名称。",
        descriptionEn: "Invoked tool identifier.",
      },
      {
        name: "status",
        type: '"queued" | "running" | "success" | "error"',
        descriptionZh: "执行状态。",
        descriptionEn: "Execution lifecycle status.",
      },
      {
        name: "durationMs",
        type: "number",
        descriptionZh: "执行耗时（毫秒）。",
        descriptionEn: "Execution duration in milliseconds.",
      },
      {
        name: "sqlResult",
        type: "ToneToolSqlResult",
        descriptionZh: "SQL 形态下的列名与行数据。",
        descriptionEn: "Tabular columns and rows for SQL kind.",
      },
      {
        name: "searchResults",
        type: "ReadonlyArray<ToneToolSearchResult>",
        descriptionZh: "Search 形态下的检索命中列表。",
        descriptionEn: "Search result entries for search kind.",
      },
    ],
    renderDemo: (locale) => <ToolCallCardDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg-subtle)] px-2.5 py-1">
          <span className="truncate text-[var(--tone-success-ink)]">✓ postgres_query</span>
          <span className="text-[var(--tone-ink-muted)]">84ms</span>
        </div>
        <div className="space-y-0.5 px-2.5 py-1.5 text-[var(--tone-ink-muted)]">
          <div className="truncate text-[var(--tone-ink)]">SELECT route, p95_ms</div>
          <div>3 rows</div>
        </div>
      </div>
    ),
  },
  {
    slug: "context-tray",
    name: "Context Tray",
    nameZh: "上下文用量面板",
    exportName: "ToneContextTray",
    category: "blocks",
    registryItem: "ai",
    keywords: ["context", "budget", "tokens", "compact", "prune", "上下文管理", "窗口预算"],
    code: `import { ToneContextTray } from "@/components/tone/ai";
import * as React from "react";

export function Example() {
  const [items, setItems] = React.useState([
    { id: "sys", category: "system" as const, label: "System rules", tokens: 6400, enabled: true, pinned: true },
    { id: "f1", category: "file" as const, label: "modules/ai.tsx", tokens: 28600, enabled: true },
    { id: "h1", category: "history" as const, label: "History (18 turns)", tokens: 46200, enabled: true },
  ]);

  return (
    <ToneContextTray
      items={items}
      maxTokens={128000}
      onToggleItem={(id, enabled) =>
        setItems((prev) => prev.map((it) => (it.id === id ? { ...it, enabled } : it)))
      }
      onRemoveItem={(id) => setItems((prev) => prev.filter((it) => it.id !== id))}
    />
  );
}`,
    props: [
      {
        name: "items",
        type: "ReadonlyArray<ToneContextItem>",
        descriptionZh: "上下文条目列表，按 system / file / history / tool 分类统计。",
        descriptionEn: "Context entries categorized by system, file, history, or tool.",
      },
      {
        name: "maxTokens",
        type: "number",
        descriptionZh: "模型上下文窗口上限。",
        descriptionEn: "Maximum context window token capacity.",
      },
      {
        name: "onToggleItem",
        type: "(id: string, enabled: boolean) => void",
        descriptionZh: "勾选启用或停用单个上下文条目。",
        descriptionEn: "Toggle inclusion of an individual context item.",
      },
      {
        name: "onCompact",
        type: "() => void",
        descriptionZh: "触发历史上下文压缩回调。",
        descriptionEn: "Handler for compacting conversation history.",
      },
      {
        name: "onPrune",
        type: "() => void",
        descriptionZh: "触发低优先级上下文裁剪回调。",
        descriptionEn: "Handler for pruning low-priority entries.",
      },
    ],
    renderDemo: (locale) => <ContextTrayDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left">
        <div className="flex items-center justify-between font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
          <span className="font-medium text-[var(--tone-ink)]">Context</span>
          <span className="text-[var(--tone-ink-muted)]">99.6k / 128k</span>
        </div>
        <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-[var(--tone-bg-recessed)]">
          <span className="w-1/6 bg-[var(--tone-chart-1)]" />
          <span className="w-1/4 bg-[var(--tone-chart-2)]" />
          <span className="w-1/3 bg-[var(--tone-chart-3)]" />
        </div>
        <div className="flex justify-between font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          <span>Compact</span>
          <span>Prune</span>
        </div>
      </div>
    ),
  },
  {
    slug: "agent-graph",
    name: "Agent Graph",
    nameZh: "多智能体 DAG 图",
    exportName: "ToneAgentGraph",
    category: "blocks",
    registryItem: "ai",
    keywords: ["dag", "graph", "workflow", "multi-agent", "pipeline", "拓扑图", "编排图"],
    wideStage: true,
    code: `import { ToneAgentGraph } from "@/components/tone/ai";

export function Example() {
  return (
    <ToneAgentGraph
      title="Docs Build Pipeline"
      nodes={[
        { id: "planner", name: "planner", status: "done", durationMs: 420 },
        { id: "author", name: "demo-author", status: "done", durationMs: 1460 },
        { id: "verify", name: "verifier", status: "running", durationMs: 640 },
      ]}
      edges={[
        { from: "planner", to: "author", critical: true },
        { from: "author", to: "verify", critical: true },
      ]}
    />
  );
}`,
    props: [
      {
        name: "nodes",
        type: "ReadonlyArray<ToneAgentGraphNode>",
        descriptionZh: "有向无环图节点数组，自动按拓扑分层排布。",
        descriptionEn: "DAG nodes auto-arranged via topological BFS layers.",
      },
      {
        name: "edges",
        type: "ReadonlyArray<ToneAgentGraphEdge>",
        descriptionZh: "节点连线定义，支持关键路径高亮与重试回边。",
        descriptionEn: "Directed edges supporting critical path and retry arcs.",
      },
      {
        name: "selectedNodeId",
        type: "string | null",
        descriptionZh: "受控的当前选中节点 ID。",
        descriptionEn: "Controlled active node ID.",
      },
      {
        name: "onSelectNode",
        type: "(node: ToneAgentGraphNode | null) => void",
        descriptionZh: "点击节点检查详情时的回调。",
        descriptionEn: "Fired when a node is selected or deselected.",
      },
      {
        name: "defaultZoom",
        type: "number",
        defaultValue: "1",
        descriptionZh: "初始画布缩放比例（0.6–1.4）。",
        descriptionEn: "Initial canvas zoom level (0.6–1.4).",
      },
    ],
    renderDemo: (locale) => <AgentGraphDemo locale={locale} />,
    renderThumbnail: () => (
      <div className="w-56 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="flex items-center justify-between gap-1">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-success-ink)]">
            plan
          </span>
          <span className="text-[var(--tone-ink-muted)]">→</span>
          <div className="flex flex-col gap-1">
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-1.5 py-0.5 text-[var(--tone-ink)]">
              audit
            </span>
            <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-1.5 py-0.5 text-[var(--tone-ink)]">
              build
            </span>
          </div>
          <span className="text-[var(--tone-ink-muted)]">→</span>
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-accent)] bg-[var(--tone-accent-soft)] px-1.5 py-0.5 text-[var(--tone-accent-ink)]">
            qa
          </span>
        </div>
      </div>
    ),
  },
];
