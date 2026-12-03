import {
  BookOpen,
  Check,
  ChevronDown,
  Cpu,
  GitBranch,
  MessageSquare,
  Network,
  RotateCcw,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  ToneActionSheet,
  ToneAgentTree,
  type ToneAgentTreeNode,
  ToneCitationChip,
  type ToneCitationSource,
  type ToneDiffHunk,
  ToneDiffViewer,
  ToneMobileHeader,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneTokenMeter,
} from "../extensions";
import {
  ToneMark,
  ToneAccordion,
  ToneApprovalCard,
  ToneBadge,
  ToneBreadcrumb,
  ToneButton,
  ToneCard,
  ToneChatMessage,
  ToneCodeBlock,
  ToneIconPlus,
  ToneIconRefresh,
  type ToneMentionChip,
  ToneMotionRoot,
  TonePresence,
  TonePromptComposer,
  ToneRevealItem,
  ToneSceneReveal,
  ToneScrollHeader,
  ToneSegmentedControl,
  ToneTabs,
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
type SceneTab = "ai" | "docs";
type AiSubTab = "chat" | "agents";
type ApprovalStatus = "pending" | "approved" | "rejected";

interface WorkbenchTurn {
  id: string;
  role: "user" | "assistant";
  timestamp: string;
  content: React.ReactNode;
  copyText?: string;
  streaming?: boolean;
  thinkingText?: string;
  traceTitle?: string;
  steps?: ToneToolTraceStep[];
  showApproval?: boolean;
}

const MODELS = [
  { value: "tone-r2", label: "Tone-R2" },
  { value: "claude-sonnet", label: "Claude Sonnet" },
  { value: "deepseek-v4", label: "DeepSeek-V4" },
] as const;

const INITIAL_MENTIONS: ReadonlyArray<ToneMentionChip> = [
  { id: "m-file", label: "@sqlite-wal.ts", kind: "file" },
  { id: "m-skill", label: "@edge-audit", kind: "skill" },
  { id: "m-cmd", label: "/canary", kind: "command" },
];

const CODE_SNIPPET = `import { createWalPool } from "./sqlite-wal";

export const pool = createWalPool("./data/runtime.db", {
  writer: 1,
  readers: 8,
  busyTimeoutMs: 5000,
  walAutocheckpoint: 1000,
});`;

function formatNow(): string {
  const now = new Date();
  const hh = String(now.getHours()).padStart(2, "0");
  const mm = String(now.getMinutes()).padStart(2, "0");
  return `${hh}:${mm}`;
}

function buildInitialSteps(locale: Locale, simulating: boolean): ToneToolTraceStep[] {
  const isZh = locale === "zh";
  return [
    {
      id: "st-1",
      tool: "trace_coldstart",
      label: isZh
        ? "采样 1,240 次边缘请求 · 定位冷启动路由编译"
        : "Sampled 1,240 edge requests · isolated eager route compile",
      status: "done",
      durationMs: 148,
    },
    {
      id: "st-2",
      tool: "edit_file",
      label: isZh
        ? simulating
          ? "正在校验 src/pool/sqlite-wal.ts 锁租约补丁..."
          : "生成 src/pool/sqlite-wal.ts · 单写者租约与 8 路读池补丁"
        : simulating
          ? "Validating lock lease patch in src/pool/sqlite-wal.ts..."
          : "Prepared src/pool/sqlite-wal.ts · single-writer lease + 8-reader patch",
      status: simulating ? "running" : "done",
      durationMs: simulating ? undefined : 116,
    },
    {
      id: "st-3",
      tool: "run_tests",
      label: isZh
        ? "回归门禁 26/26 通过 · P99 218ms -> 41ms · RSS -38%"
        : "26/26 regression checks passed · P99 218ms -> 41ms · RSS -38%",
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
      title: isZh ? "src/pool/sqlite-wal.ts · 连接池锁租约实现" : "src/pool/sqlite-wal.ts · WAL Lease Pool",
      domain: "edge-worker/repo",
      excerpt: isZh
        ? "单写者租约（writer: 1）配合 8 路只读连接池，设置 busyTimeoutMs: 5000 与 walAutocheckpoint: 1000，消除高并发写锁冲突。"
        : "Single-writer lease (writer: 1) paired with an 8-reader pool, busyTimeoutMs: 5000, and walAutocheckpoint: 1000 eliminates write contention.",
      confidence: 0.98,
      publishedAt: "v2.4.0",
    },
    {
      id: "src-bench",
      index: 2,
      title: isZh ? "bench/12-region-coldstart.md · 12 区域冷启动采样" : "bench/12-region-coldstart.md · 12-Region Soak",
      domain: "telemetry.edge",
      excerpt: isZh
        ? "按路由惰性编译启用后，12 个边缘区域冷启动 P99 由 218ms 收敛至 41ms，常驻峰值内存从 142MB 降至 88MB（-38%）。"
        : "Lazy per-route compilation cuts 12-region cold-start P99 from 218ms to 41ms and reduces peak RSS from 142MB to 88MB (-38%).",
      confidence: 0.96,
      publishedAt: "2026-12-02",
    },
  ];
}

const INITIAL_DIFF_HUNKS: ReadonlyArray<ToneDiffHunk> = [
  {
    id: "hunk-pool",
    header: "@@ -18,5 +18,9 @@ export function openPool(dbPath: string)",
    decision: "pending",
    lines: [
      { kind: "context", oldLine: 18, newLine: 18, content: "export function openPool(dbPath: string) {" },
      { kind: "del", oldLine: 19, content: '  return createSharedPool(dbPath, { max: 16, mode: "rw" });' },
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
      { kind: "context", oldLine: 42, newLine: 46, content: "export function bootRoutes(app: EdgeRouter) {" },
      { kind: "del", oldLine: 43, content: "  app.precompileAllStatements();" },
      { kind: "add", newLine: 47, content: "  app.enableLazyPlanCache({ maxEntries: 256 });" },
      { kind: "context", oldLine: 44, newLine: 48, content: "}" },
    ],
  },
];

function buildAgentTreeNodes(locale: Locale): ReadonlyArray<ToneAgentTreeNode> {
  const isZh = locale === "zh";
  return [
    {
      id: "ag-root",
      name: isZh ? "coordinator · 发布排障编排" : "coordinator · Release Triage",
      role: "orchestrator",
      status: "done",
      startMs: 0,
      durationMs: 396,
      tokens: 18420,
      input: { release: "REL-204", target: "edge-worker/v2.4", regions: 12 },
      output: { p99BeforeMs: 218, p99AfterMs: 41, rssDelta: "-38%", tests: "26/26" },
      children: [
        {
          id: "ag-trace",
          name: isZh ? "trace-profiler · 冷启动采样" : "trace-profiler · Cold-Start Trace",
          role: "telemetry",
          status: "done",
          startMs: 12,
          durationMs: 148,
          tokens: 5210,
          input: { sampleSize: 1240, metric: "p99_coldstart_ms" },
          output: { hotspot: "precompileAllStatements", sharePct: 71.4 },
        },
        {
          id: "ag-patch",
          name: isZh ? "wal-patcher · 连接池最小补丁" : "wal-patcher · Minimal Pool Patch",
          role: "coder",
          status: "done",
          startMs: 152,
          durationMs: 116,
          tokens: 7840,
          input: { file: "src/pool/sqlite-wal.ts", constraint: "zero-breaking-api" },
          output: { hunks: 2, addedLines: 6, removedLines: 2 },
        },
        {
          id: "ag-verify",
          name: isZh ? "gate-verifier · 回归测试" : "gate-verifier · Soak Gate",
          role: "qa",
          status: "done",
          startMs: 264,
          durationMs: 132,
          tokens: 5370,
          input: { suite: "edge-worker:test", soakTxns: 10000 },
          output: { passed: 26, failed: 0, sqliteBusyCount: 0, peakRssMb: 88 },
        },
      ],
    },
  ];
}

function buildFollowUp(
  prompt: string,
  locale: Locale
): { text: string; steps: ToneToolTraceStep[]; traceTitle: string } {
  const isZh = locale === "zh";
  const lower = prompt.toLowerCase();

  if (lower.includes("wal") || lower.includes("锁") || lower.includes("lock")) {
    return {
      traceTitle: isZh ? "WAL 锁队列核查 · 2 步完成" : "WAL lock queue audit · 2 steps",
      steps: [
        {
          id: `f-${Date.now()}-1`,
          tool: "inspect_wal",
          label: isZh
            ? "写锁等待 P99 从 63ms 收敛至 4.2ms"
            : "Write lock wait P99 converged from 63ms to 4.2ms",
          status: "done",
          durationMs: 74,
        },
        {
          id: `f-${Date.now()}-2`,
          tool: "check_readers",
          label: isZh
            ? "8 路只读连接零阻塞 · 0 次 SQLITE_BUSY"
            : "8 reader connections non-blocking · 0 SQLITE_BUSY",
          status: "done",
          durationMs: 58,
        },
      ],
      text: isZh
        ? "单写者租约生效后，WAL 写事务排队深度峰值不超过 3，8 路只读查询直接读取一致性快照，无锁冲突重试。"
        : "With the single-writer lease active, write queue depth stays at or below 3 while all 8 readers serve consistent WAL snapshots with zero busy retries.",
    };
  }

  return {
    traceTitle: isZh ? "边缘压测采样 · 2 步完成" : "Edge soak telemetry · 2 steps",
    steps: [
      {
        id: `f-${Date.now()}-1`,
        tool: "sample_regions",
        label: isZh
          ? "12 个边缘区域冷启动 P99 稳定在 34ms–41ms"
          : "Cold-start P99 holds 34ms–41ms across 12 edge regions",
        status: "done",
        durationMs: 88,
      },
      {
        id: `f-${Date.now()}-2`,
        tool: "heap_snapshot",
        label: isZh
          ? "10,000 次事务压测后峰值 RSS 88MB · 0 句柄泄漏"
          : "Peak RSS 88MB after 10,000 txn soak · 0 leaked descriptors",
        status: "done",
        durationMs: 66,
      },
    ],
    text: isZh
      ? "补丁在 12 区域连续压测中表现稳定：首包编译已延后至首次命中路由，峰值内存下降 38%，可按 10% -> 100% 灰度放量。"
      : "The patch stays steady across all 12 regions: lazy route compilation trims cold starts to 41ms and reduces peak RSS by 38%, ready for staged 10% -> 100% rollout.",
  };
}

function ContentOrChatInner({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const { toast } = useToneToast();

  const [tab, setTab] = React.useState<SceneTab>("ai");
  const [aiSubTab, setAiSubTab] = React.useState<AiSubTab>("chat");
  const [modelSheetOpen, setModelSheetOpen] = React.useState(false);
  const [simulatingTrace, setSimulatingTrace] = React.useState(false);
  const [approvalStatus, setApprovalStatus] = React.useState<ApprovalStatus>("pending");
  const [mentions, setMentions] = React.useState<ToneMentionChip[]>([...INITIAL_MENTIONS]);
  const [model, setModel] = React.useState<string>(MODELS[0].value);
  const [contextPct, setContextPct] = React.useState(38);
  const [draft, setDraft] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [extraTurns, setExtraTurns] = React.useState<WorkbenchTurn[]>([]);
  const [diffHunks, setDiffHunks] = React.useState<ToneDiffHunk[]>(() =>
    INITIAL_DIFF_HUNKS.map((h) => ({ ...h }))
  );

  const streamTimerRef = React.useRef<number | null>(null);
  const simTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (streamTimerRef.current !== null) window.clearTimeout(streamTimerRef.current);
      if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
    };
  }, []);

  React.useEffect(() => {
    setExtraTurns([]);
    setStreaming(false);
    setSimulatingTrace(false);
  }, [locale]);

  const initialSteps = React.useMemo(
    () => buildInitialSteps(locale, simulatingTrace),
    [locale, simulatingTrace]
  );
  const citationSources = React.useMemo(() => buildCitationSources(locale), [locale]);
  const agentTreeNodes = React.useMemo(() => buildAgentTreeNodes(locale), [locale]);
  const activeModelLabel = MODELS.find((m) => m.value === model)?.label ?? "Tone-R2";
  const usedTokens = Math.round((contextPct / 100) * 128000);

  const handleDiffDecision = (hunkId: string, decision: "accepted" | "rejected" | "pending") => {
    setDiffHunks((prev) =>
      prev.map((h) => (h.id === hunkId ? { ...h, decision } : h))
    );
    toast({
      title:
        decision === "accepted"
          ? isZh
            ? `已接受代码块 ${hunkId}`
            : `Accepted ${hunkId}`
          : decision === "rejected"
            ? isZh
              ? `已拒绝代码块 ${hunkId}`
              : `Rejected ${hunkId}`
            : isZh
              ? `已重置代码块 ${hunkId}`
              : `Reset ${hunkId}`,
      tone: decision === "accepted" ? "success" : "neutral",
    });
  };

  const handleApplyAllDiffs = () => {
    setDiffHunks((prev) => prev.map((h) => ({ ...h, decision: "accepted" })));
    toast({
      title: isZh ? "已全部接受 2 处补丁变更" : "Accepted all 2 diff hunks",
      tone: "success",
    });
  };

  const triggerShimmerDemo = () => {
    if (simTimerRef.current !== null) window.clearTimeout(simTimerRef.current);
    setSimulatingTrace((prev) => {
      const next = !prev;
      if (next) {
        simTimerRef.current = window.setTimeout(() => {
          setSimulatingTrace(false);
        }, 2800);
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
            ? "已批准执行 REL-204 灰度补丁"
            : "Approved REL-204 canary patch"
          : isZh
            ? "已暂缓执行 REL-204 补丁"
            : "Declined REL-204 patch",
      tone: next === "approved" ? "success" : "neutral",
      action: {
        label: isZh ? "撤销" : "Undo",
        onClick: () => setApprovalStatus("pending"),
      },
    });
  };

  const handleStopStreaming = () => {
    if (streamTimerRef.current !== null) {
      window.clearTimeout(streamTimerRef.current);
      streamTimerRef.current = null;
    }
    setStreaming(false);
    setExtraTurns((prev) =>
      prev.map((item) =>
        item.streaming
          ? {
              ...item,
              streaming: false,
              thinkingText: undefined,
              content: isZh ? "已停止生成当前诊断步骤。" : "Stopped generating response.",
              copyText: isZh ? "已停止生成当前诊断步骤。" : "Stopped generating response.",
            }
          : item
      )
    );
    toast({
      title: isZh ? "已中止回复生成" : "Generation stopped",
      tone: "neutral",
    });
  };

  const handleSubmit = () => {
    const trimmed = draft.trim();
    if (!trimmed || streaming) return;
    const stamp = formatNow();
    const userId = `u-${Date.now()}`;
    const assistantId = `a-${Date.now() + 1}`;
    const followUp = buildFollowUp(trimmed, locale);

    setDraft("");
    setStreaming(true);
    setContextPct((prev) => Math.min(94, prev + 6));
    setExtraTurns((prev) => [
      ...prev,
      {
        id: userId,
        role: "user",
        timestamp: stamp,
        content: trimmed,
      },
      {
        id: assistantId,
        role: "assistant",
        timestamp: stamp,
        streaming: true,
        thinkingText: isZh ? "正在检索边缘日志与 WAL 指标..." : "Inspecting edge traces & WAL...",
        content: isZh ? "正在汇总压测数据与连接池状态" : "Collecting pool metrics and soak traces",
      },
    ]);

    streamTimerRef.current = window.setTimeout(() => {
      setStreaming(false);
      setExtraTurns((prev) =>
        prev.map((item) =>
          item.id === assistantId
            ? {
                ...item,
                streaming: false,
                thinkingText: undefined,
                traceTitle: followUp.traceTitle,
                steps: followUp.steps,
                content: followUp.text,
                copyText: followUp.text,
              }
            : item
        )
      );
      streamTimerRef.current = null;
    }, 1400);
  };

  const baseAssistantCopy = isZh
    ? "已将全量查询计划改为按路由惰性编译，并在 src/pool/sqlite-wal.ts 收口单写者租约 + 8 路只读池；冷启动 P99 从 218ms 降至 41ms，26/26 回归测试通过。"
    : "Switched route plans to lazy compilation and isolated writes behind a single-writer lease plus an 8-reader pool in src/pool/sqlite-wal.ts; cold-start P99 dropped from 218ms to 41ms with 26/26 tests green.";

  const accordionItems = React.useMemo(
    () => [
      {
        id: "wal-pragma",
        title: isZh ? "WAL PRAGMA 参数矩阵" : "WAL PRAGMA Matrix",
        meta: "4 params",
        content: (
          <div style={{ fontFamily: "var(--tone-font-mono)" }} className="space-y-1 text-xs">
            <div>journal_mode = WAL · synchronous = NORMAL</div>
            <div>busy_timeout = 5000 · wal_autocheckpoint = 1000</div>
          </div>
        ),
      },
      {
        id: "bench-regions",
        title: isZh ? "12 区域冷启动基准" : "12-Region Cold-Start Benchmark",
        meta: "P99 41ms",
        content: (
          <div className="tone-tabular space-y-1 text-xs">
            <div>HKG 36ms · NRT 38ms · SIN 41ms · FRA 39ms · IAD 34ms</div>
            <div>Peak RSS: 142MB -&gt; 88MB (-38%)</div>
          </div>
        ),
      },
      {
        id: "rollback-gate",
        title: isZh ? "灰度自动回滚条件" : "Canary Rollback Threshold",
        meta: "3m window",
        content: (
          <p className="tone-wrap-phrase">
            {isZh
              ? "任意边缘区域连续 3 分钟 P99 > 120ms 或 SQLITE_BUSY > 0.1% 时，自动切回上一稳定版本。"
              : "Automatically revert to the previous build if any edge region exceeds 120ms P99 or 0.1% SQLITE_BUSY for 3 consecutive minutes."}
          </p>
        ),
      },
    ],
    [isZh]
  );

  return (
    <div
      style={{
        backgroundColor: "var(--tone-bg)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        fontSize: "var(--tone-text-base)",
      }}
      className="@container flex min-h-dvh w-full flex-col overflow-x-clip antialiased"
    >
      {/* Mobile Compact Header (< 640px): Safe-Area Top + Bottom-Sheet Model Switcher */}
      <ToneMobileHeader
        title="edge-worker / v2.4"
        align="left"
        safeTop
        className="@[640px]:hidden"
        left={<ToneMark className="h-5 w-5 shrink-0" />}
        right={
          <ToneButton
            variant="outline"
            size="sm"
            className="tone-touch-target"
            aria-label={isZh ? "切换模型" : "Switch model"}
            onClick={() => setModelSheetOpen(true)}
          >
            <Cpu size={13} />
            <span className="max-w-[92px] truncate">{activeModelLabel}</span>
            <ChevronDown size={12} />
          </ToneButton>
        }
      />

      {/* Mobile Compact View Bar (< 640px) */}
      <div className="tone-chrome-glass-bar flex items-center justify-between gap-2 border-b border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3.5 py-2 @[640px]:hidden">
        <ToneTabs<SceneTab>
          variant="segmented"
          size="sm"
          ariaLabel={isZh ? "工作台视图切换" : "Workbench view switcher"}
          value={tab}
          onChange={setTab}
          items={[
            {
              value: "ai",
              label: isZh ? "AI 协作" : "AI",
              icon: <Terminal size={13} />,
            },
            {
              value: "docs",
              label: isZh ? "文档" : "Docs",
              icon: <BookOpen size={13} />,
            },
          ]}
        />
        <ToneTokenMeter
          usedTokens={usedTokens}
          maxTokens={128000}
          cacheHitRate={0.86}
          estimatedCostUsd={0.042}
          model={activeModelLabel}
          align="end"
          locale={locale}
        />
      </div>

      {/* Desktop Scroll-Aware Top Bar (>= 640px) */}
      <ToneScrollHeader className="z-20 hidden px-4 py-2.5 @[640px]:block @[720px]:px-6">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <ToneMark className="h-6 w-6 shrink-0" />
            <span
              style={{
                fontFamily: "var(--tone-font-mono)",
                fontSize: "var(--tone-text-xs)",
              }}
              className="inline-flex min-w-0 items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-1 font-medium text-[var(--tone-ink-secondary)]"
            >
              <GitBranch size={12} className="shrink-0 text-[var(--tone-ink-muted)]" />
              <span className="truncate">edge-worker / v2.4</span>
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ToneTabs<SceneTab>
              variant="segmented"
              size="sm"
              ariaLabel={isZh ? "工作台视图切换" : "Workbench view switcher"}
              value={tab}
              onChange={setTab}
              items={[
                {
                  value: "ai",
                  label: isZh ? "AI 协作" : "AI Workbench",
                  icon: <Terminal size={13} />,
                },
                {
                  value: "docs",
                  label: isZh ? "文档阅读" : "Doc Reader",
                  icon: <BookOpen size={13} />,
                },
              ]}
            />

            <div className="hidden items-center @[820px]:flex">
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
            </div>
          </div>
        </div>
      </ToneScrollHeader>

      {/* Smooth Crossfade + Height-Morph Switch: AI Workbench <-> Docs Reader */}
      <ToneTransitionPanel activeKey={tab} direction={tab === "docs" ? 1 : -1} className="flex flex-1 flex-col">
      {tab === "ai" ? (
        <div className="flex flex-1 flex-col justify-between">
          <div className="tone-overscroll-contain flex-1 px-4 py-5 @[680px]:px-6 @[680px]:py-6">
            <div className="mx-auto max-w-[740px] space-y-5">
              {/* Clean AI Workbench Sub-Tab: Chat & Approval <-> Multi-Agent Execution Tree */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--tone-border-subtle)] pb-3">
                <ToneSegmentedControl<AiSubTab>
                  size="sm"
                  ariaLabel={isZh ? "AI 工作台子视图" : "AI workbench sub-view"}
                  value={aiSubTab}
                  onChange={setAiSubTab}
                  options={[
                    {
                      value: "chat",
                      label: isZh ? "对话与审批" : "Chat & Approval",
                      icon: <MessageSquare size={12} />,
                    },
                    {
                      value: "agents",
                      label: isZh ? "Multi-Agent 执行树" : "Agent Tree",
                      icon: <Network size={12} />,
                    },
                  ]}
                />
                <div className="flex items-center gap-2">
                  <ToneBadge tone="neutral">REL-204</ToneBadge>
                  <span
                    style={{ fontSize: "var(--tone-text-xs)" }}
                    className="tone-tabular text-[var(--tone-ink-faint)]"
                  >
                    396ms · 26/26
                  </span>
                </div>
              </div>

              <ToneTransitionPanel activeKey={aiSubTab} direction={aiSubTab === "agents" ? 1 : -1}>
                {aiSubTab === "chat" ? (
                  <div className="space-y-6">
                    {/* Turn 1: User Bubble */}
                    <ToneRevealItem delay={0} y={16}>
                      <ToneChatMessage
                        role="user"
                        content={
                          isZh
                            ? "v2.4.0 发布前，边缘节点出现冷启动 P99 抖动和 SQLite WAL 写锁超时。帮我排查连接池路径、给出最小补丁，并准备回归门禁确认。"
                            : "Before shipping v2.4.0, edge workers saw cold-start P99 spikes and SQLite WAL write lock timeouts. Trace the pool path, prepare a minimal patch, and verify regression gates."
                        }
                      />
                    </ToneRevealItem>

                    {/* Turn 2: Reasoning Panel + Tool Trace + Cited Reply + Interactive DiffViewer + Approval */}
                    <section className="space-y-4">
                      <ToneRevealItem
                        delay={0.1}
                        y={14}
                        className="flex flex-wrap items-center justify-between gap-2"
                      >
                        <ToneBadge tone="ai" dot>
                          {activeModelLabel}
                        </ToneBadge>
                        <ToneButton variant="ghost" size="sm" onClick={triggerShimmerDemo}>
                          <ToneIconRefresh size={13} active={simulatingTrace} />
                          <span>
                            {simulatingTrace
                              ? isZh
                                ? "停止"
                                : "Stop"
                              : isZh
                                ? "重新推理"
                                : "Re-run"}
                          </span>
                        </ToneButton>
                      </ToneRevealItem>

                      {/* Collapsible Reasoning Trace */}
                      <ToneRevealItem delay={0.14} y={14}>
                        <ToneReasoningPanel
                          status={simulatingTrace ? "thinking" : "done"}
                          durationSec={1.4}
                          steps={
                            isZh
                              ? [
                                  "检索 12 个边缘区域冷启动日志：71.4% 耗时集中在 bootRoutes 全量预编译 SQL。",
                                  "核对 SQLite WAL 写锁等待堆栈：共享读写池导致事务与 checkpoint 互锁。",
                                  "收敛最小补丁：单写者租约 + 8 路只读池 + 按路由惰性计划缓存，回归 26/26 全绿。",
                                ]
                              : [
                                  "Inspected 12-region cold-start traces: 71.4% spent in eager bootRoutes SQL precompilation.",
                                  "Checked WAL lock wait stacks: shared rw pool deadlocked writes against checkpoints.",
                                  "Prepared minimal patch: single-writer lease + 8 readers + lazy route plan cache, 26/26 green.",
                                ]
                          }
                          locale={locale}
                        />
                      </ToneRevealItem>

                      <ToneRevealItem delay={0.2} y={14}>
                        <ToneToolTrace
                          steps={initialSteps}
                          title={isZh ? "执行轨迹 · 3 步完成" : "Tool trace · 3 steps completed"}
                          defaultOpen={false}
                        />
                      </ToneRevealItem>

                      <ToneRevealItem delay={0.26} y={16}>
                        <div className="space-y-2.5">
                          <ToneChatMessage
                            role="assistant"
                            timestamp="14:20"
                            copyText={baseAssistantCopy}
                            actions={
                              <ToneTooltip content={isZh ? "重新采样边缘节点" : "Re-run edge probe"}>
                                <ToneButton
                                  variant="ghost"
                                  size="sm"
                                  onClick={() => {
                                    triggerShimmerDemo();
                                    toast({
                                      title: isZh ? "已重新触发边缘节点校验" : "Re-ran edge verification",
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
                              isZh ? (
                                <p className="tone-wrap-phrase">
                                  根因集中在冷启动全量预编译与写连接共享池锁等待。补丁已在{" "}
                                  <code
                                    style={{
                                      fontFamily: "var(--tone-font-mono)",
                                      fontSize: "var(--tone-text-sm)",
                                    }}
                                    className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5"
                                  >
                                    src/pool/sqlite-wal.ts
                                  </code>{" "}
                                  <ToneCitationChip source={citationSources[0]} />{" "}
                                  改为按路由惰性编译，并将写入收口至单写者租约与 8 路只读池（
                                  <code
                                    style={{
                                      fontFamily: "var(--tone-font-mono)",
                                      fontSize: "var(--tone-text-sm)",
                                    }}
                                    className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5"
                                  >
                                    busy_timeout=5000
                                  </code>
                                  ）。实测 12 区域冷启动 P99 降至{" "}
                                  <span className="tone-tabular font-semibold">41ms</span>，峰值 RSS 下降{" "}
                                  <span className="tone-tabular font-semibold">38%</span>{" "}
                                  <ToneCitationChip source={citationSources[1]} />。
                                </p>
                              ) : (
                                <p className="tone-wrap-phrase">
                                  Cold-start spikes traced to eager query compilation and shared write-pool
                                  locks. The patch in{" "}
                                  <code
                                    style={{
                                      fontFamily: "var(--tone-font-mono)",
                                      fontSize: "var(--tone-text-sm)",
                                    }}
                                    className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5"
                                  >
                                    src/pool/sqlite-wal.ts
                                  </code>{" "}
                                  <ToneCitationChip source={citationSources[0]} />{" "}
                                  defers compilation per route and isolates writes behind a single-writer
                                  lease with 8 readers (
                                  <code
                                    style={{
                                      fontFamily: "var(--tone-font-mono)",
                                      fontSize: "var(--tone-text-sm)",
                                    }}
                                    className="rounded-[var(--tone-radius-xs)] bg-[var(--tone-bg-muted)] px-1.5 py-0.5"
                                  >
                                    busy_timeout=5000
                                  </code>
                                  ), bringing P99 to <span className="tone-tabular font-semibold">41ms</span>{" "}
                                  and peak RSS down <span className="tone-tabular font-semibold">38%</span>{" "}
                                  <ToneCitationChip source={citationSources[1]} />.
                                </p>
                              )
                            }
                          />
                          <ToneSourcesBar sources={citationSources} locale={locale} />
                        </div>
                      </ToneRevealItem>

                      {/* Interactive Hunk-by-Hunk Diff Viewer (Accept / Reject + Unified / Split) */}
                      <ToneRevealItem viewportTrigger y={16}>
                        <ToneDiffViewer
                          filename="src/pool/sqlite-wal.ts"
                          language="TypeScript"
                          hunks={diffHunks}
                          onDecision={handleDiffDecision}
                          onApplyAll={handleApplyAllDiffs}
                          locale={locale}
                        />
                      </ToneRevealItem>

                      <ToneRevealItem viewportTrigger y={16}>
                        <ToneApprovalCard
                          title={
                            isZh
                              ? "允许应用边缘连接池补丁并开启灰度"
                              : "Approve Edge Pool Patch & Canary Rollout"
                          }
                          scope={[
                            "src/pool/sqlite-wal.ts (+6 / -2)",
                            "pnpm --filter edge-worker test (26/26)",
                            "deploy --canary 10% -> 100%",
                          ]}
                          status={approvalStatus}
                          onApprove={() => handleApproval("approved")}
                          onReject={() => handleApproval("rejected")}
                          approveLabel={isZh ? "批准发布" : "Approve"}
                          rejectLabel={isZh ? "暂缓" : "Decline"}
                          locale={locale}
                        />
                      </ToneRevealItem>
                    </section>

                    {/* Dynamic Follow-Up Turns */}
                    {extraTurns.map((turn) => (
                      <div key={turn.id} className="space-y-3">
                        {turn.thinkingText && <ToneThinkingShimmer text={turn.thinkingText} />}
                        {turn.steps && turn.steps.length > 0 && (
                          <ToneToolTrace steps={turn.steps} title={turn.traceTitle} defaultOpen />
                        )}
                        <ToneChatMessage
                          role={turn.role}
                          timestamp={turn.timestamp}
                          streaming={turn.streaming}
                          copyText={turn.copyText}
                          content={turn.content}
                        />
                      </div>
                    ))}
                  </div>
                ) : (
                  /* Dedicated Multi-Agent Execution Tree Sub-View (Spacious, Uncluttered) */
                  <section className="space-y-4">
                    <ToneAgentTree
                      nodes={agentTreeNodes}
                      totalDurationMs={396}
                      locale={locale}
                    />
                  </section>
                )}
              </ToneTransitionPanel>
            </div>
          </div>

          {/* Floating Bottom Liquid Glass Composer Shell with Safe-Area Bottom Clearance */}
          <ToneRevealItem
            viewportTrigger
            y={18}
            className="tone-pb-safe sticky bottom-0 z-10 bg-gradient-to-t from-[var(--tone-bg)] via-[var(--tone-bg)]/85 to-transparent px-3.5 pt-3 pb-[max(16px,var(--tone-safe-bottom))] @[680px]:sticky @[680px]:px-6 @[680px]:pt-4 @[680px]:pb-24"
          >
            <div className="mx-auto max-w-[740px] space-y-2">
              <TonePresence show={mentions.length === 0} variant="blur-scale">
                <div className="flex items-center">
                  <ToneButton
                    variant="ghost"
                    size="sm"
                    onClick={() => setMentions([...INITIAL_MENTIONS])}
                  >
                    <ToneIconPlus size={12} />
                    <span>{isZh ? "恢复上下文芯片" : "Restore mentions"}</span>
                  </ToneButton>
                </div>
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
                placeholder={
                  isZh
                    ? "继续追问 WAL 锁分布、区域冷启动或输入指令..."
                    : "Ask about WAL locks, regional cold starts, or next steps..."
                }
              />
            </div>
          </ToneRevealItem>
        </div>
      ) : (
        /* Secondary View: Pure-Sans Technical Documentation Reader */
        <article className="tone-pb-safe flex-1 px-4 pt-6 pb-[max(24px,var(--tone-safe-bottom))] @[680px]:px-8 @[680px]:pt-9 @[680px]:pb-28">
          <div className="mx-auto max-w-[68ch] space-y-7">
            <ToneRevealItem delay={0} y={14}>
              <header className="space-y-4 border-b border-[var(--tone-border)] pb-5">
                <ToneBreadcrumb
                  items={[
                    {
                      label: isZh ? "工程手册" : "Engineering",
                      onClick: () => setTab("ai"),
                    },
                    {
                      label: isZh ? "边缘运行时" : "Edge Runtime",
                      onClick: () =>
                        toast({
                          title: isZh ? "当前位于边缘运行时目录" : "Viewing Edge Runtime docs",
                          tone: "neutral",
                        }),
                    },
                    {
                      label: isZh ? "SQLite WAL 连接池规范" : "SQLite WAL Pool Spec",
                    },
                  ]}
                />

                <h1
                  style={{ fontSize: "var(--tone-text-2xl)" }}
                  className="tone-display-heading text-[var(--tone-ink)]"
                >
                  {isZh ? "SQLite WAL 连接池与冷启动收敛" : "SQLite WAL Pooling & Cold-Start Guide"}
                </h1>

                <div
                  style={{ fontSize: "var(--tone-text-sm)" }}
                  className="flex flex-wrap items-center gap-2.5 text-[var(--tone-ink-faint)]"
                >
                  <ToneBadge tone="neutral">v2.4.0</ToneBadge>
                  <span className="tone-tabular">2026-12-02</span>
                  <span>·</span>
                  <span className="tone-tabular">{isZh ? "4 分钟" : "4 min read"}</span>
                </div>
              </header>
            </ToneRevealItem>

            <ToneRevealItem delay={0.08} y={16}>
              <section className="space-y-3">
                <h2
                  style={{ fontSize: "var(--tone-text-lg)" }}
                  className="font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
                >
                  {isZh ? "1. 单写者租约与只读池隔离" : "1. Single-Writer Lease & Reader Isolation"}
                </h2>
                <p className="tone-wrap-phrase leading-[1.75] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "边缘节点在高并发写入下若共用普通读写连接池，多个事务会在 WAL 检查点处触发锁竞争，导致长尾超时。将写入统一收敛至单写者租约通道，并配合独立 8 路只读连接池，可在不增加额外进程开销的前提下消除 SQLITE_BUSY。"
                    : "Sharing a generic read-write pool under bursty edge writes creates contention around WAL checkpoints. Routing mutations through a single-writer lease while serving queries from an isolated 8-reader pool eliminates SQLITE_BUSY without extra process overhead."}
                </p>
              </section>
            </ToneRevealItem>

            {/* Multi-Tab Crisp Code Block with Animated Copy */}
            <ToneRevealItem viewportTrigger y={16}>
              <ToneCodeBlock
                locale={locale}
                tabs={[
                  { id: "wal-ts", label: "src/pool/sqlite-wal.ts", code: CODE_SNIPPET },
                  {
                    id: "pragma-sql",
                    label: "pragma.sql",
                    code: `PRAGMA journal_mode = WAL;\nPRAGMA synchronous = NORMAL;\nPRAGMA busy_timeout = 5000;\nPRAGMA wal_autocheckpoint = 1000;`,
                  },
                ]}
              />
            </ToneRevealItem>

            <ToneRevealItem viewportTrigger y={16}>
              <section className="space-y-3">
                <h2
                  style={{ fontSize: "var(--tone-text-lg)" }}
                  className="font-semibold tracking-[-0.02em] text-[var(--tone-ink)]"
                >
                  {isZh ? "2. 按路由惰性编译查询计划" : "2. Lazy Per-Route Plan Compilation"}
                </h2>
                <p className="tone-wrap-phrase leading-[1.75] text-[var(--tone-ink-secondary)]">
                  {isZh
                    ? "启动阶段不再一次性预编译全部 SQL 模板，而是按首次请求路由按需编译并缓存字节码。12 个边缘区域压测显示首包 P99 由 218ms 收敛至 41ms，常驻内存峰值下降 38%。"
                    : "Instead of compiling every prepared statement during cold boot, routes compile and cache statements on first hit. Across 12 edge regions, cold-start P99 drops from 218ms to 41ms and peak resident memory falls by 38%."}
                </p>
              </section>
            </ToneRevealItem>

            {/* Collapsible Technical Appendix Accordion */}
            <ToneRevealItem viewportTrigger y={16}>
              <section className="space-y-2">
                <h3
                  style={{ fontSize: "var(--tone-text-base)" }}
                  className="font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
                >
                  {isZh ? "技术附录" : "Technical Appendix"}
                </h3>
                <ToneCard style={{ paddingInline: "var(--tone-card-p)" }} className="py-1">
                  <ToneAccordion items={accordionItems} type="multiple" defaultValue={["wal-pragma"]} />
                </ToneCard>
              </section>
            </ToneRevealItem>
          </div>
        </article>
      )}
      </ToneTransitionPanel>

      {/* Mobile Model Switcher Bottom Sheet */}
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
    <div className="min-h-dvh w-full">
      <ToneMotionRoot>
        <ToneTooltipProvider>
          <ToneToaster>
            <ToneSceneReveal className="min-h-dvh">
              <ContentOrChatInner locale={locale} />
            </ToneSceneReveal>
          </ToneToaster>
        </ToneTooltipProvider>
      </ToneMotionRoot>
    </div>
  );
}
