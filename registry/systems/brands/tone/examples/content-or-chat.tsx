"use client";

import {
  Check,
  ChevronDown,
  ChevronRight,
  Code2,
  Cpu,
  FileDiff,
  GitBranch,
  MessageSquare,
  Network,
  PanelLeft,
  PanelRight,
  Plus,
  RotateCcw,
} from "lucide-react";
import * as React from "react";
import {
  ToneActionSheet,
  ToneAgentTree,
  type ToneAgentTreeNode,
  type ToneCitationSource,
  type ToneDiffHunk,
  ToneDiffViewer,
  ToneMobileHeader,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneTokenMeter,
} from "../extensions";
import { ToneStreamMarkdown } from "../modules/ai-stream";
import {
  ToneApprovalCard,
  ToneBadge,
  ToneButton,
  ToneChatMessage,
  ToneCodeBlock,
  ToneCollapse,
  ToneIconPlus,
  ToneIconRefresh,
  ToneLocaleProvider,
  ToneMark,
  type ToneMentionChip,
  ToneMotionRoot,
  TonePresence,
  TonePromptComposer,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneThinkingShimmer,
  ToneToaster,
  ToneToolTrace,
  type ToneToolTraceStep,
  ToneTooltip,
  ToneTooltipProvider,
  ToneTransitionPanel,
  useToneToast,
} from "../primitives";

type Locale = "zh" | "en";
type ArtifactTab = "diff" | "code" | "agents";
type ApprovalStatus = "pending" | "approved" | "rejected";

interface ChatSession {
  id: string;
  titleZh: string;
  titleEn: string;
  branch: string;
  timeZh: string;
  timeEn: string;
  userPromptZh: string;
  userPromptEn: string;
  assistantMdZh: string;
  assistantMdEn: string;
  file: string;
  code: string;
}

interface FollowUpTurn {
  id: string;
  role: "user" | "assistant";
  timestamp: string;
  markdown: string;
  streaming?: boolean;
  thinkingText?: string;
  steps?: ToneToolTraceStep[];
  traceTitle?: string;
}

const MODELS = [
  { value: "tone-r2", label: "Tone-R2" },
  { value: "claude-sonnet", label: "Claude Sonnet" },
  { value: "deepseek-v4", label: "DeepSeek-V4" },
] as const;

const INITIAL_MENTIONS: ReadonlyArray<ToneMentionChip> = [
  { id: "m-file", label: "@sqlite-wal.ts", kind: "file" },
  { id: "m-cmd", label: "/canary", kind: "command" },
];

const SESSIONS: ReadonlyArray<ChatSession> = [
  {
    id: "sess-wal",
    titleZh: "边缘冷启动与 WAL 锁优化",
    titleEn: "Edge Cold-Start & WAL Locks",
    branch: "edge-worker / v2.4",
    timeZh: "刚刚",
    timeEn: "Just now",
    userPromptZh: "v2.4.0 边缘节点冷启动 P99 抖动且 WAL 写锁超时，帮我定位并给出最小补丁。",
    userPromptEn:
      "v2.4.0 edge workers hit cold-start P99 spikes and WAL lock timeouts. Trace the pool and prepare a minimal patch.",
    assistantMdZh: `根因集中在冷启动全量预编译与共享读写池锁等待，已在 \`src/pool/sqlite-wal.ts\` 完成最小收口：

- **写入隔离**：收口为单写者租约（\`writer: 1\`）+ 8 路只读连接池，设置 \`busyTimeoutMs: 5000\`
- **惰性编译**：移除启动期 \`precompileAllStatements()\`，按首次命中路由惰性缓存计划

| 指标 | 优化前 | 优化后 | 变化 |
| --- | --- | --- | --- |
| 冷启动 P99 | 218ms | **41ms** | −81% |
| 峰值 RSS | 142MB | **88MB** | −38% |
| 回归测试 | 26 / 26 | **26 / 26** | 通过 |`,
    assistantMdEn: `Traced spikes to eager route precompilation and shared read-write pool locks. Prepared a minimal patch in \`src/pool/sqlite-wal.ts\`:

- **Write isolation**: Single-writer lease (\`writer: 1\`) + 8 reader connections with \`busyTimeoutMs: 5000\`
- **Lazy plans**: Replaced \`precompileAllStatements()\` with per-route lazy plan caching

| Metric | Before | After | Delta |
| --- | --- | --- | --- |
| Cold-start P99 | 218ms | **41ms** | −81% |
| Peak RSS | 142MB | **88MB** | −38% |
| Regression | 26 / 26 | **26 / 26** | Passing |`,
    file: "src/pool/sqlite-wal.ts",
    code: `import { createWalPool } from "./sqlite-wal";

export const pool = createWalPool("./data/runtime.db", {
  writer: 1,
  readers: 8,
  busyTimeoutMs: 5000,
  walAutocheckpoint: 1000,
});`,
  },
  {
    id: "sess-webhook",
    titleZh: "Webhook 幂等与死信重试",
    titleEn: "Webhook Idempotency & DLQ",
    branch: "billing / webhook-dlq",
    timeZh: "1 小时前",
    timeEn: "1h ago",
    userPromptZh: "支付回调偶发重复投递导致账单重复入账，帮我加上幂等键校验和退避重试。",
    userPromptEn:
      "Payment webhooks occasionally duplicate deliveries. Add idempotency key checks and backoff retries.",
    assistantMdZh: `已在 \`src/billing/webhook.ts\` 增加基于 \`event_id\` 的原子去重表，并启用指数退避死信队列：

- 校验 \`X-Tone-Signature\` HMAC-SHA256 与 5 分钟时间窗
- 写入 \`webhook_events(id PRIMARY KEY)\` 保证精确一次消费`,
    assistantMdEn: `Added atomic \`event_id\` deduplication in \`src/billing/webhook.ts\` paired with exponential backoff retries:

- Verify \`X-Tone-Signature\` HMAC-SHA256 within a 5m replay window
- Insert into \`webhook_events(id PRIMARY KEY)\` for exactly-once handling`,
    file: "src/billing/webhook.ts",
    code: `export async function handleWebhook(eventId: string, payload: unknown) {
  const inserted = await db.insertIgnore("webhook_events", { id: eventId });
  if (!inserted) return { status: "duplicate" as const };
  return processBillingEvent(payload);
}`,
  },
  {
    id: "sess-tokens",
    titleZh: "暗色主题 Portal 继承审计",
    titleEn: "Dark Mode Portal Scope Audit",
    branch: "ui / portal-theme",
    timeZh: "昨天",
    timeEn: "Yesterday",
    userPromptZh: "排查局部暗色容器内弹出 Select 和 Tooltip 偶尔退回白色背景的问题。",
    userPromptEn:
      "Audit why Select and Tooltip portals inside local dark containers occasionally fall back to light styling.",
    assistantMdZh: `定位到 \`useToneBasePortal\` 仅镜像了 \`data-tone-*\` 属性而未镜像 \`.dark\` 与 \`data-tone-mode\`：

- 已在弹层包裹器同步宿主 \`data-theme\`、\`data-tone-mode\` 与 \`.dark\`
- 补充 SSR 与浏览器暗色隔离单测，全部通过`,
    assistantMdEn: `\`useToneBasePortal\` mirrored \`data-tone-*\` attributes without mirroring \`.dark\` or \`data-tone-mode\`:

- Propagate host \`data-theme\`, \`data-tone-mode\`, and \`.dark\` to portal roots
- Verified dark isolation across Dialog, Select, and Tooltip`,
    file: "src/ui/portal.tsx",
    code: `const SCOPE_ATTRS = ["data-theme", "data-tone-mode", "data-tn-mode"] as const;
export function mirrorThemeScope(source: HTMLElement, portal: HTMLElement) {
  portal.classList.toggle("dark", Boolean(source.closest(".dark")));
}`,
  },
];

const INITIAL_DIFF_HUNKS: ReadonlyArray<ToneDiffHunk> = [
  {
    id: "hunk-pool",
    header: "@@ -18,5 +18,9 @@ export function openPool(dbPath: string)",
    decision: "pending",
    lines: [
      {
        kind: "context",
        oldLine: 18,
        newLine: 18,
        content: "export function openPool(dbPath: string) {",
      },
      {
        kind: "del",
        oldLine: 19,
        content: '  return createSharedPool(dbPath, { max: 16, mode: "rw" });',
      },
      { kind: "add", newLine: 19, content: "  return createWalPool(dbPath, {" },
      { kind: "add", newLine: 20, content: "    writer: 1," },
      { kind: "add", newLine: 21, content: "    readers: 8," },
      { kind: "add", newLine: 22, content: "    busyTimeoutMs: 5000," },
      { kind: "add", newLine: 23, content: "  });" },
      { kind: "context", oldLine: 20, newLine: 24, content: "}" },
    ],
  },
  {
    id: "hunk-lazy",
    header: "@@ -42,4 +46,5 @@ export function bootRoutes(app: EdgeRouter)",
    decision: "pending",
    lines: [
      {
        kind: "context",
        oldLine: 42,
        newLine: 46,
        content: "export function bootRoutes(app: EdgeRouter) {",
      },
      { kind: "del", oldLine: 43, content: "  app.precompileAllStatements();" },
      { kind: "add", newLine: 47, content: "  app.enableLazyPlanCache({ maxEntries: 256 });" },
      { kind: "context", oldLine: 44, newLine: 48, content: "}" },
    ],
  },
];

function formatNow(): string {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
}

function buildInitialSteps(locale: Locale, simulating: boolean): ToneToolTraceStep[] {
  const isZh = locale === "zh";
  return [
    {
      id: "st-1",
      tool: "trace_coldstart",
      label: isZh
        ? "采样 1,240 次请求 · 定位路由预编译"
        : "Sampled 1,240 requests · found eager compile",
      status: "done",
      durationMs: 148,
    },
    {
      id: "st-2",
      tool: "edit_file",
      label: isZh
        ? simulating
          ? "校验 sqlite-wal.ts 补丁..."
          : "更新 src/pool/sqlite-wal.ts 连接池"
        : simulating
          ? "Validating sqlite-wal.ts patch..."
          : "Updated src/pool/sqlite-wal.ts pool",
      status: simulating ? "running" : "done",
      durationMs: simulating ? undefined : 116,
    },
    {
      id: "st-3",
      tool: "run_tests",
      label: isZh ? "回归测试 26/26 通过" : "26/26 tests passed",
      status: "done",
      durationMs: 132,
    },
  ];
}

function buildCitationSources(locale: Locale): ReadonlyArray<ToneCitationSource> {
  const isZh = locale === "zh";
  return [
    {
      id: "src-wal",
      index: 1,
      title: isZh ? "src/pool/sqlite-wal.ts · WAL 连接池" : "src/pool/sqlite-wal.ts · WAL Pool",
      domain: "edge-worker/repo",
      excerpt: isZh
        ? "单写者租约配合 8 路只读池，设置 busyTimeoutMs: 5000。"
        : "Single-writer lease with 8 readers and busyTimeoutMs: 5000.",
      confidence: 0.98,
      publishedAt: "v2.4.0",
    },
    {
      id: "src-bench",
      index: 2,
      title: isZh
        ? "bench/12-region-coldstart.md · 冷启动基准"
        : "bench/12-region-coldstart.md · Cold-Start",
      domain: "metrics.edge",
      excerpt: isZh
        ? "惰性编译后冷启动 P99 41ms，峰值内存 88MB。"
        : "Lazy compile cuts P99 to 41ms and peak RSS to 88MB.",
      confidence: 0.96,
      publishedAt: "2026-12-02",
    },
  ];
}

function buildAgentTreeNodes(locale: Locale): ReadonlyArray<ToneAgentTreeNode> {
  const isZh = locale === "zh";
  return [
    {
      id: "ag-root",
      name: isZh ? "coordinator · 发布排障" : "coordinator · Triage",
      role: "orchestrator",
      status: "done",
      startMs: 0,
      durationMs: 396,
      tokens: 18420,
      input: { release: "REL-204", regions: 12 },
      output: { p99AfterMs: 41, rssDelta: "-38%", tests: "26/26" },
      children: [
        {
          id: "ag-trace",
          name: isZh ? "trace-profiler · 冷启动采样" : "trace-profiler · Trace",
          role: "profiler",
          status: "done",
          startMs: 12,
          durationMs: 148,
          tokens: 5210,
          output: { hotspot: "precompileAllStatements", sharePct: 71.4 },
        },
        {
          id: "ag-patch",
          name: isZh ? "wal-patcher · 连接池补丁" : "wal-patcher · Pool Patch",
          role: "coder",
          status: "done",
          startMs: 152,
          durationMs: 116,
          tokens: 7840,
          output: { hunks: 2, addedLines: 6, removedLines: 2 },
        },
        {
          id: "ag-verify",
          name: isZh ? "test-runner · 回归测试" : "test-runner · QA Suite",
          role: "qa",
          status: "done",
          startMs: 264,
          durationMs: 132,
          tokens: 5370,
          output: { passed: 26, failed: 0, peakRssMb: 88 },
        },
      ],
    },
  ];
}

function ContentOrChatInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [sessions, setSessions] = React.useState<ChatSession[]>(() => [...SESSIONS]);
  const [sessionId, setSessionId] = React.useState<string>(SESSIONS[0]!.id);
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const [inspectorOpen, setInspectorOpen] = React.useState(false);
  const [inlineArtifactOpen, setInlineArtifactOpen] = React.useState(true);
  const [artifactTab, setArtifactTab] = React.useState<ArtifactTab>("diff");
  const [modelSheetOpen, setModelSheetOpen] = React.useState(false);

  const [simulatingTrace, setSimulatingTrace] = React.useState(false);
  const [approvalStatus, setApprovalStatus] = React.useState<ApprovalStatus>("pending");
  const [mentions, setMentions] = React.useState<ToneMentionChip[]>([...INITIAL_MENTIONS]);
  const [model, setModel] = React.useState<string>(MODELS[0].value);
  const [contextPct, setContextPct] = React.useState(38);
  const [draft, setDraft] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [extraTurns, setExtraTurns] = React.useState<FollowUpTurn[]>([]);
  const [diffHunks, setDiffHunks] = React.useState<ToneDiffHunk[]>(() =>
    INITIAL_DIFF_HUNKS.map((h) => ({ ...h }))
  );

  const streamIntervalRef = React.useRef<number | null>(null);
  const simTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (streamIntervalRef.current !== null) window.clearInterval(streamIntervalRef.current);
      if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setExtraTurns([]);
    setStreaming(false);
    setSimulatingTrace(false);
  }, [locale, sessionId]);

  const activeSession = sessions.find((s) => s.id === sessionId) ?? sessions[0]!;
  const handleCreateSession = () => {
    const nextIndex = sessions.length + 1;
    const id = `sess-custom-${Date.now()}`;
    const created: ChatSession = {
      id,
      titleZh: `新排查会话 #${nextIndex}`,
      titleEn: `New Session #${nextIndex}`,
      branch: `fix/session-${nextIndex}`,
      timeZh: "刚刚",
      timeEn: "Just now",
      userPromptZh: "请扫描最近一次提交的性能回归并生成验证脚本。",
      userPromptEn:
        "Scan the latest commit for performance regressions and draft a verification check.",
      assistantMdZh:
        "已初始化隔离上下文并挂载仓库索引。你可以在下方输入具体文件路径、报错堆栈或使用 `/` 指令开始流式分析。",
      assistantMdEn:
        "Initialized a clean workspace context with repository indexing ready. Ask about any file, stack trace, or run a `/` command below.",
      file: "scripts/perf-check.ts",
      code: `export async function measureColdStart(samples = 10) {\n  const timings: number[] = [];\n  for (let i = 0; i < samples; i += 1) timings.push(32 + (i % 5));\n  return { p95Ms: Math.max(...timings), samples };\n}`,
    };
    setSessions((prev) => [created, ...prev]);
    setSessionId(id);
    setExtraTurns([]);
    setDraft("");
    toast({
      title: isZh ? `已新建会话 #${nextIndex}` : `Created Session #${nextIndex}`,
      tone: "info",
    });
  };
  const initialSteps = React.useMemo(
    () => buildInitialSteps(locale, simulatingTrace),
    [locale, simulatingTrace]
  );
  const citationSources = React.useMemo(() => buildCitationSources(locale), [locale]);
  const agentTreeNodes = React.useMemo(() => buildAgentTreeNodes(locale), [locale]);
  const activeModelLabel = MODELS.find((m) => m.value === model)?.label ?? "Tone-R2";
  const usedTokens = Math.round((contextPct / 100) * 128000);

  const handleDiffDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setDiffHunks((prev) => prev.map((h) => (h.id === hunkId ? { ...h, decision } : h)));
    toast({
      title:
        decision === "accepted"
          ? isZh
            ? `已接受 ${hunkId}`
            : `Accepted ${hunkId}`
          : decision === "rejected"
            ? isZh
              ? `已拒绝 ${hunkId}`
              : `Rejected ${hunkId}`
            : isZh
              ? `已重置 ${hunkId}`
              : `Reset ${hunkId}`,
      tone: decision === "accepted" ? "success" : "neutral",
    });
  };

  const handleApplyAllDiffs = () => {
    setDiffHunks((prev) => prev.map((h) => ({ ...h, decision: "accepted" })));
    toast({ title: isZh ? "已接受全部补丁变更" : "Accepted all diff hunks", tone: "success" });
  };

  const triggerShimmerDemo = () => {
    if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
    setSimulatingTrace((prev) => {
      const next = !prev;
      if (next) {
        simTimerRef.current = window.setTimeout(() => setSimulatingTrace(false), 2400);
      }
      return next;
    });
  };

  const handleApproval = (next: "approved" | "rejected") => {
    setApprovalStatus(next);
    toast({
      title:
        next === "approved"
          ? isZh
            ? "已批准执行灰度补丁"
            : "Approved canary patch"
          : isZh
            ? "已暂缓执行补丁"
            : "Declined patch",
      tone: next === "approved" ? "success" : "neutral",
      action: { label: isZh ? "撤销" : "Undo", onClick: () => setApprovalStatus("pending") },
    });
  };

  const handleStopStreaming = () => {
    if (streamIntervalRef.current !== null) {
      window.clearInterval(streamIntervalRef.current);
      streamIntervalRef.current = null;
    }
    setStreaming(false);
    setExtraTurns((prev) =>
      prev.map((item) =>
        item.streaming ? { ...item, streaming: false, thinkingText: undefined } : item
      )
    );
    toast({ title: isZh ? "已中止生成" : "Generation stopped", tone: "neutral" });
  };

  const handleSubmit = () => {
    const trimmed = draft.trim();
    if (!trimmed || streaming) return;
    const stamp = formatNow();
    const userId = `u-${Date.now()}`;
    const assistantId = `a-${Date.now() + 1}`;
    const fullReply = isZh
      ? `已完成对 **${trimmed.slice(0, 28)}** 的实时核查：\n\n- 12 个边缘区域冷启动 P99 稳定在 \`34ms–41ms\`\n- 写事务排队深度峰值 \`<= 3\`，\`0\` 次 \`SQLITE_BUSY\`\n- 已就绪，可按 \`10% -> 100%\` 灰度放量。`
      : `Verified **${trimmed.slice(0, 28)}** across all edge clusters:\n\n- Cold-start P99 holds \`34ms–41ms\` across 12 regions\n- Write queue depth stays \`<= 3\` with \`0\` \`SQLITE_BUSY\` errors\n- Ready for staged \`10% -> 100%\` canary rollout.`;

    setDraft("");
    setStreaming(true);
    setContextPct((prev) => Math.min(94, prev + 5));
    setExtraTurns((prev) => [
      ...prev,
      { id: userId, role: "user", timestamp: stamp, markdown: trimmed },
      {
        id: assistantId,
        role: "assistant",
        timestamp: stamp,
        streaming: true,
        thinkingText: isZh ? "正在采样边缘节点指标..." : "Sampling edge metrics...",
        markdown: "",
      },
    ]);

    let cursor = 0;
    const stepSize = 14;
    streamIntervalRef.current = window.setInterval(() => {
      cursor += stepSize;
      const done = cursor >= fullReply.length;
      const chunk = fullReply.slice(0, cursor);
      setExtraTurns((prev) =>
        prev.map((item) =>
          item.id === assistantId
            ? {
                ...item,
                markdown: chunk,
                streaming: !done,
                thinkingText: done ? undefined : item.thinkingText,
                traceTitle: done
                  ? isZh
                    ? "节点采样 · 2 步完成"
                    : "Edge probe · 2 steps"
                  : undefined,
                steps: done
                  ? [
                      {
                        id: `s-${assistantId}-1`,
                        tool: "sample_regions",
                        label: isZh ? "12 区域冷启动 P99 34–41ms" : "12 regions P99 34–41ms",
                        status: "done",
                        durationMs: 68,
                      },
                      {
                        id: `s-${assistantId}-2`,
                        tool: "check_wal",
                        label: isZh ? "0 次 SQLITE_BUSY 锁冲突" : "0 SQLITE_BUSY conflicts",
                        status: "done",
                        durationMs: 44,
                      },
                    ]
                  : undefined,
              }
            : item
        )
      );
      if (done && streamIntervalRef.current !== null) {
        window.clearInterval(streamIntervalRef.current);
        streamIntervalRef.current = null;
        setStreaming(false);
      }
    }, 45);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-full w-full flex-col overflow-x-clip antialiased"
    >
      {/* Mobile Header (< @3xl) */}
      <ToneMobileHeader
        title={activeSession.branch}
        align="left"
        className="@3xl:hidden"
        left={<ToneMark className="h-5 w-5 shrink-0" />}
        right={
          <ToneButton
            variant="outline"
            size="sm"
            aria-label={isZh ? "切换模型" : "Switch model"}
            onClick={() => setModelSheetOpen(true)}
          >
            <Cpu size={13} />
            <span className="max-w-[84px] truncate">{activeModelLabel}</span>
            <ChevronDown size={12} />
          </ToneButton>
        }
      />

      {/* Desktop Scroll-Aware Overlay Glass Workbench Top Bar (@3xl+) */}
      <ToneScrollHeader className="z-20 hidden h-12 items-center px-4 @3xl:flex">
        <div className="flex w-full items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2">
            <ToneTooltip content={isZh ? "会话栏" : "Toggle sessions"}>
              <ToneButton
                variant="ghost"
                size="icon"
                aria-label={isZh ? "切换会话栏" : "Toggle sessions"}
                onClick={() => setSidebarOpen((v) => !v)}
              >
                <PanelLeft size={14} />
              </ToneButton>
            </ToneTooltip>
            <ToneMark className="h-5 w-5 shrink-0" />
            <span
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="inline-flex min-w-0 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-secondary)]"
            >
              <GitBranch size={12} className="shrink-0 text-[var(--tone-ink-muted)]" />
              <span className="truncate">{activeSession.branch}</span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <ToneTokenMeter
              usedTokens={usedTokens}
              maxTokens={128000}
              breakdown={{
                system: Math.round(usedTokens * 0.14),
                history: Math.round(usedTokens * 0.34),
                files: Math.round(usedTokens * 0.42),
                output: Math.round(usedTokens * 0.1),
              }}
              cacheHitRate={0.86}
              estimatedCostUsd={0.042}
              tokensPerSec={94}
              model={activeModelLabel}
              align="end"
              locale={locale}
            />

            <ToneTooltip content={isZh ? "展开或收起右侧代码面板" : "Toggle side artifact panel"}>
              <ToneButton
                variant={inspectorOpen ? "secondary" : "outline"}
                size="sm"
                onClick={() => setInspectorOpen((v) => !v)}
                className="hidden @5xl:inline-flex"
              >
                <PanelRight size={14} />
                <span>
                  {inspectorOpen
                    ? isZh
                      ? "收起面板"
                      : "Hide Panel"
                    : isZh
                      ? "侧栏面板"
                      : "Side Panel"}
                </span>
              </ToneButton>
            </ToneTooltip>
          </div>
        </div>
      </ToneScrollHeader>

      {/* Spacious 2-Column Workspace Body (Optional Right Drawer Collapsible, Default Closed) */}
      <div className="flex min-h-0 flex-1">
        {/* Left Collapsible Session Rail (@4xl+) */}
        {sidebarOpen && (
          <aside className="hidden w-[232px] shrink-0 flex-col justify-between border-r border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5 @4xl:flex">
            <div className="space-y-3.5">
              <ToneButton
                variant="outline"
                size="sm"
                className="w-full justify-start"
                onClick={handleCreateSession}
              >
                <Plus size={13} />
                <span>{isZh ? "新建会话" : "New Session"}</span>
              </ToneButton>

              <div className="space-y-1">
                <div className="px-2 pb-1 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-faint)]">
                  {isZh ? "近期会话" : "Recent"}
                </div>
                {sessions.map((s) => {
                  const active = s.id === activeSession.id;
                  return (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => setSessionId(s.id)}
                      className={[
                        "tone-focus flex w-full cursor-pointer flex-col gap-0.5 rounded-[var(--tone-radius-md)] px-2.5 py-2 text-left transition-colors",
                        active
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <div className="flex items-center gap-1.5">
                        <MessageSquare size={12} className="shrink-0 opacity-70" />
                        <span className="truncate text-[length:var(--tone-text-caption)] font-medium">
                          {isZh ? s.titleZh : s.titleEn}
                        </span>
                      </div>
                      <span className="pl-4.5 font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                        {isZh ? s.timeZh : s.timeEn}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[length:var(--tone-text-caption)]">
              <span className="truncate font-medium text-[var(--tone-ink)]">
                {activeModelLabel}
              </span>
              <ToneBadge variant="plain" tone="ai" dot>
                Ready
              </ToneBadge>
            </div>
          </aside>
        )}

        {/* Main Stream Conversation Column */}
        <div className="flex min-w-0 flex-1 flex-col justify-between bg-[var(--tone-bg)]">
          <div className="flex-1 px-5 pt-6 pb-10 @3xl:px-8 @3xl:pb-12">
            <div className="mx-auto w-full max-w-[760px] space-y-6">
              {/* User Turn */}
              <ToneChatMessage
                role="user"
                content={isZh ? activeSession.userPromptZh : activeSession.userPromptEn}
              />

              {/* Assistant Turn: Reasoning + Markdown + Citations + Inline Code/Diff Review + Approval */}
              <section className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <ToneBadge tone="ai" dot>
                    {activeModelLabel}
                  </ToneBadge>
                  <ToneButton variant="ghost" size="sm" onClick={triggerShimmerDemo}>
                    <ToneIconRefresh size={13} active={simulatingTrace} />
                    <span>
                      {simulatingTrace ? (isZh ? "停止" : "Stop") : isZh ? "重新推理" : "Re-run"}
                    </span>
                  </ToneButton>
                </div>

                <ToneReasoningPanel
                  status={simulatingTrace ? "thinking" : "done"}
                  durationSec={1.4}
                  steps={
                    isZh
                      ? [
                          "71.4% 冷启动耗时来自 bootRoutes 全量预编译。",
                          "共享读写池导致写入与 checkpoint 锁等待。",
                          "改为单写者租约 + 8 路只读池 + 惰性计划缓存。",
                        ]
                      : [
                          "71.4% cold-start latency comes from eager bootRoutes compilation.",
                          "Shared rw pool blocks writes against checkpoints.",
                          "Split into single-writer lease, 8 readers, and lazy plan cache.",
                        ]
                  }
                  locale={locale}
                />

                <ToneToolTrace
                  steps={initialSteps}
                  title={isZh ? "执行轨迹 · 3 步完成" : "Tool trace · 3 steps"}
                  defaultOpen={false}
                />

                <div className="space-y-3">
                  <ToneChatMessage
                    role="assistant"
                    timestamp="14:20"
                    copyText={isZh ? activeSession.assistantMdZh : activeSession.assistantMdEn}
                    actions={
                      <ToneTooltip content={isZh ? "重新采样" : "Retry"}>
                        <ToneButton
                          variant="ghost"
                          size="sm"
                          onClick={() => {
                            triggerShimmerDemo();
                            toast({
                              title: isZh ? "已重新触发校验" : "Re-ran verification",
                              tone: "info",
                            });
                          }}
                        >
                          <RotateCcw size={12} />
                          <span>{isZh ? "重试" : "Retry"}</span>
                        </ToneButton>
                      </ToneTooltip>
                    }
                    content={
                      <ToneStreamMarkdown isAnimating={simulatingTrace}>
                        {isZh ? activeSession.assistantMdZh : activeSession.assistantMdEn}
                      </ToneStreamMarkdown>
                    }
                  />
                  <ToneSourcesBar sources={citationSources} locale={locale} />
                </div>

                {/* Inline Full-Width Change Review & Code Artifacts Card (Zero Clipping) */}
                {!inspectorOpen ? (
                  <div className="overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]">
                    <div className="flex flex-wrap items-center justify-between gap-2.5 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                      <button
                        type="button"
                        onClick={() => setInlineArtifactOpen((v) => !v)}
                        className="tone-focus inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-sm)] px-1 py-0.5 text-left transition-colors hover:bg-[var(--tone-bg-hover)]"
                      >
                        <ChevronRight
                          size={14}
                          className={`shrink-0 text-[var(--tone-ink-muted)] transition-transform duration-[var(--tone-dur-micro)] ease-[var(--tone-ease-out)] ${
                            inlineArtifactOpen ? "rotate-90" : ""
                          }`}
                        />
                        <FileDiff size={14} className="shrink-0 text-[var(--tone-ink-muted)]" />
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="truncate text-[length:var(--tone-text-sm)] font-semibold text-[var(--tone-ink)]"
                        >
                          {activeSession.file}
                        </span>
                        <span className="tone-tabular inline-flex items-center gap-1 font-mono text-[length:var(--tone-text-sm)]">
                          <span className="text-[var(--tone-success-ink)]">+6</span>
                          <span className="text-[var(--tone-danger-ink)]">−2</span>
                        </span>
                      </button>

                      <div className="flex items-center gap-2">
                        {inlineArtifactOpen && (
                          <ToneSegmentedControl<ArtifactTab>
                            size="sm"
                            surface="default"
                            rounded="default"
                            value={artifactTab}
                            onChange={setArtifactTab}
                            ariaLabel={isZh ? "变更审查视图" : "Artifact view"}
                            options={[
                              { value: "diff", label: "Diff", icon: <FileDiff size={12} /> },
                              {
                                value: "code",
                                label: isZh ? "源码" : "Code",
                                icon: <Code2 size={12} />,
                              },
                              { value: "agents", label: "Agents", icon: <Network size={12} /> },
                            ]}
                          />
                        )}
                      </div>
                    </div>

                    <ToneCollapse open={inlineArtifactOpen} unmountOnExit>
                      <div className="p-3">
                        <ToneTransitionPanel
                          activeKey={artifactTab}
                          direction={artifactTab === "diff" ? -1 : 1}
                        >
                          {artifactTab === "diff" && (
                            <ToneDiffViewer
                              filename={activeSession.file}
                              language="TypeScript"
                              hunks={diffHunks}
                              onDecision={handleDiffDecision}
                              onApplyAll={handleApplyAllDiffs}
                              locale={locale}
                            />
                          )}

                          {artifactTab === "code" && (
                            <ToneCodeBlock
                              locale={locale}
                              tabs={[
                                { id: "main", label: activeSession.file, code: activeSession.code },
                                {
                                  id: "pragma",
                                  label: "pragma.sql",
                                  code: `PRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\nPRAGMA wal_autocheckpoint = 1000;`,
                                },
                              ]}
                            />
                          )}

                          {artifactTab === "agents" && (
                            <ToneAgentTree
                              nodes={agentTreeNodes}
                              totalDurationMs={396}
                              locale={locale}
                            />
                          )}
                        </ToneTransitionPanel>
                      </div>
                    </ToneCollapse>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5 text-[length:var(--tone-text-caption)]">
                    <span className="inline-flex min-w-0 items-center gap-2 text-[var(--tone-ink-secondary)]">
                      <FileDiff size={13} className="shrink-0 text-[var(--tone-ink-muted)]" />
                      <span className="truncate font-mono">{activeSession.file}</span>
                      <span className="text-[var(--tone-ink-faint)]">
                        {isZh ? "· 已在右侧面板打开" : "· Open in side panel"}
                      </span>
                    </span>
                    <ToneButton variant="ghost" size="sm" onClick={() => setInspectorOpen(false)}>
                      {isZh ? "内嵌查看" : "View inline"}
                    </ToneButton>
                  </div>
                )}

                <ToneApprovalCard
                  title={isZh ? "应用连接池补丁" : "Apply Pool Patch"}
                  scope={[
                    `${activeSession.file} (+6 / -2)`,
                    "pnpm --filter edge-worker test (26/26)",
                  ]}
                  status={approvalStatus}
                  onApprove={() => handleApproval("approved")}
                  onReject={() => handleApproval("rejected")}
                  approveLabel={isZh ? "批准发布" : "Approve"}
                  rejectLabel={isZh ? "暂缓" : "Decline"}
                  locale={locale}
                />
              </section>

              {/* Dynamic Follow-Up Streaming Turns */}
              {extraTurns.map((turn) => (
                <div key={turn.id} className="space-y-2.5">
                  <ToneCollapse open={Boolean(turn.thinkingText)} unmountOnExit>
                    {turn.thinkingText && <ToneThinkingShimmer text={turn.thinkingText} />}
                  </ToneCollapse>
                  {turn.steps && turn.steps.length > 0 && (
                    <ToneToolTrace steps={turn.steps} title={turn.traceTitle} defaultOpen={false} />
                  )}
                  <ToneChatMessage
                    role={turn.role}
                    timestamp={turn.timestamp}
                    streaming={turn.streaming}
                    copyText={turn.markdown}
                    content={
                      turn.role === "assistant" ? (
                        <ToneStreamMarkdown isAnimating={Boolean(turn.streaming)} locale={locale}>
                          {turn.markdown}
                        </ToneStreamMarkdown>
                      ) : (
                        turn.markdown
                      )
                    }
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Clean Hairline Bottom Composer Dock */}
          <div className="sticky bottom-0 z-10 border-t border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-5 py-3.5 @3xl:px-8">
            <div className="mx-auto w-full max-w-[760px] space-y-2">
              <TonePresence show={mentions.length === 0} variant="blur-scale">
                <ToneButton
                  variant="ghost"
                  size="sm"
                  onClick={() => setMentions([...INITIAL_MENTIONS])}
                >
                  <ToneIconPlus size={12} />
                  <span>{isZh ? "恢复上下文" : "Restore mentions"}</span>
                </ToneButton>
              </TonePresence>

              <TonePromptComposer
                value={draft}
                onChange={setDraft}
                onSubmit={handleSubmit}
                onStop={handleStopStreaming}
                streaming={streaming}
                mentions={mentions}
                onRemoveMention={(id) =>
                  setMentions((prev) => prev.filter((item) => item.id !== id))
                }
                models={MODELS}
                model={model}
                onModelChange={setModel}
                contextPercent={contextPct}
                locale={locale}
                className="rounded-[var(--tone-radius-xl)]"
                placeholder={isZh ? "输入消息或 / 指令…" : "Ask a follow-up…"}
              />
            </div>
          </div>
        </div>

        {/* Optional Right Artifact / Diff / Agent Tree Drawer (@5xl+, Default Closed, Wide Enough for Full Diff Lines) */}
        <TonePresence
          show={inspectorOpen}
          variant="blur-scale"
          className="hidden w-[480px] shrink-0 flex-col border-l border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] @5xl:flex @6xl:w-[520px]"
        >
          <aside className="flex h-full w-full flex-col">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--tone-border)] px-3.5 py-2.5">
              <ToneSegmentedControl<ArtifactTab>
                size="sm"
                surface="default"
                rounded="default"
                value={artifactTab}
                onChange={setArtifactTab}
                ariaLabel={isZh ? "右侧检视面板" : "Artifact inspector tabs"}
                options={[
                  { value: "diff", label: "Diff", icon: <FileDiff size={12} /> },
                  { value: "code", label: isZh ? "源码" : "Code", icon: <Code2 size={12} /> },
                  { value: "agents", label: "Agents", icon: <Network size={12} /> },
                ]}
              />
              <span className="tone-tabular font-mono text-[length:var(--tone-text-sm)] text-[var(--tone-ink-faint)]">
                396ms
              </span>
            </div>

            <div className="tone-scrollbar flex-1 overflow-y-auto p-3.5">
              <ToneTransitionPanel
                activeKey={artifactTab}
                direction={artifactTab === "diff" ? -1 : 1}
              >
                {artifactTab === "diff" && (
                  <ToneDiffViewer
                    filename={activeSession.file}
                    language="TypeScript"
                    hunks={diffHunks}
                    onDecision={handleDiffDecision}
                    onApplyAll={handleApplyAllDiffs}
                    locale={locale}
                  />
                )}

                {artifactTab === "code" && (
                  <ToneCodeBlock
                    locale={locale}
                    tabs={[
                      { id: "main", label: activeSession.file, code: activeSession.code },
                      {
                        id: "pragma",
                        label: "pragma.sql",
                        code: `PRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\nPRAGMA wal_autocheckpoint = 1000;`,
                      },
                    ]}
                  />
                )}

                {artifactTab === "agents" && (
                  <ToneAgentTree nodes={agentTreeNodes} totalDurationMs={396} locale={locale} />
                )}
              </ToneTransitionPanel>
            </div>
          </aside>
        </TonePresence>
      </div>

      {/* Mobile Model Switcher */}
      <ToneActionSheet
        open={modelSheetOpen}
        onClose={() => setModelSheetOpen(false)}
        title={isZh ? "切换推理模型" : "Switch Model"}
        locale={locale}
        actions={MODELS.map((m) => ({
          id: m.value,
          label: m.label,
          icon: model === m.value ? <Check size={16} /> : <Cpu size={16} />,
          onSelect: () => {
            setModel(m.value);
            toast({
              title: isZh ? `已切换至 ${m.label}` : `Switched to ${m.label}`,
              tone: "neutral",
            });
          },
        }))}
      />
    </div>
  );
}

export default function ToneContentOrChatExample({ locale = "zh" }: { locale?: Locale }) {
  return (
    <div className="min-h-full w-full">
      <ToneLocaleProvider locale={locale}>
        <ToneMotionRoot>
          <ToneTooltipProvider>
            <ToneToaster>
              <div className="min-h-full">
                <ContentOrChatInner locale={locale} />
              </div>
            </ToneToaster>
          </ToneTooltipProvider>
        </ToneMotionRoot>
      </ToneLocaleProvider>
    </div>
  );
}
