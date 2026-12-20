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
import { ToneThinkingShimmer } from "@registry/systems/brands/tone/modules/ui/thinking-shimmer";
import type { ToneToolTraceStep } from "@registry/systems/brands/tone/modules/ui/tool-trace";
import { ToneToolTrace } from "@registry/systems/brands/tone/modules/ui/tool-trace";
import type { Locale } from "@tonenote/core";
import { ChevronDown, ChevronRight, Play, RotateCcw } from "lucide-react";
import * as React from "react";
import { type LocaleCopyFn, resolveLocaleCopy, useLocaleCopy } from "@/lib/i18n";
import { useHostDarkMode } from "../optical-demo-stage";
import { ALDER_AI_MODELS, alderMemberName } from "./demo-universe";
import type { ComponentDocEntry } from "./types";

type HeavyStreamModule = typeof import("./heavy-demos-stream");
type HeavyAgentGraphModule = typeof import("./heavy-demos-agent-graph");

let heavyStreamPromise: Promise<HeavyStreamModule> | null = null;
let resolvedHeavyStream: HeavyStreamModule | null = null;

export function preloadHeavyDemosStream(): Promise<HeavyStreamModule> {
  if (resolvedHeavyStream) return Promise.resolve(resolvedHeavyStream);
  if (!heavyStreamPromise) {
    heavyStreamPromise = import("./heavy-demos-stream")
      .then((mod) => {
        resolvedHeavyStream = mod;
        return mod;
      })
      .catch((err) => {
        heavyStreamPromise = null;
        throw err;
      });
  }
  return heavyStreamPromise;
}

let heavyAgentGraphPromise: Promise<HeavyAgentGraphModule> | null = null;
let resolvedHeavyAgentGraph: HeavyAgentGraphModule | null = null;

export function preloadHeavyDemosAgentGraph(): Promise<HeavyAgentGraphModule> {
  if (resolvedHeavyAgentGraph) return Promise.resolve(resolvedHeavyAgentGraph);
  if (!heavyAgentGraphPromise) {
    heavyAgentGraphPromise = import("./heavy-demos-agent-graph")
      .then((mod) => {
        resolvedHeavyAgentGraph = mod;
        return mod;
      })
      .catch((err) => {
        heavyAgentGraphPromise = null;
        throw err;
      });
  }
  return heavyAgentGraphPromise;
}

const LazyStreamMarkdownDemo = React.lazy(() =>
  preloadHeavyDemosStream().then((m) => ({ default: m.StreamMarkdownHeavyDemo }))
);
const LazyInlineReviewDemo = React.lazy(() =>
  preloadHeavyDemosStream().then((m) => ({ default: m.InlineReviewHeavyDemo }))
);
const LazyAgentGraphDemo = React.lazy(() =>
  preloadHeavyDemosAgentGraph().then((m) => ({ default: m.AgentGraphHeavyDemo }))
);

function PromptComposerDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [val, setVal] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [mentions, setMentions] = React.useState([
    { id: "1", label: "handbook-v3.md", kind: "file" as const },
    { id: "2", label: "sync-protocol.ts", kind: "file" as const },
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
          handbook-review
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
      <div className="space-y-4 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4">
        <ToneChatMessage
          role="user"
          author={t("林知遥", "Zhiyao Lin")}
          timestamp="14:02"
          content={t(
            "帮我整理一下今天产品评审会的核心结论和下一步待办。",
            "Summarize today's product review key decisions and next steps."
          )}
        />
        <ToneChatMessage
          role="assistant"
          author="Tone Assistant"
          timestamp="14:02"
          streaming={streaming}
          copyText="1. Simplified onboarding copy. 2. Dark mode contrast verified. 3. Release scheduled for Friday."
          content={
            streaming ? (
              t(
                "整理会议纪要：已确定精简首页说明文案、统一深色模式细节，接下来生成行动清单…",
                "Summarizing review notes: simplified homepage copy and dark mode polish, drafting action items…"
              )
            ) : (
              <div className="space-y-1.5">
                <p>{t("本次评审共确认 3 项结论：", "Key decisions from today's review:")}</p>
                <ul className="list-disc space-y-1 ps-4 text-[var(--tone-ink-secondary)]">
                  <li>
                    {t(
                      "精简首页与引导文案，去掉生僻技术词",
                      "Simplify onboarding copy for clarity"
                    )}
                  </li>
                  <li>
                    {t(
                      "统一深浅色卡片层级与移动端间距",
                      "Align dark-mode surface hierarchy on mobile"
                    )}
                  </li>
                  <li>
                    {t(
                      "本周五前完成回归测试并发布上线",
                      "Complete QA checks before Friday's release"
                    )}
                  </li>
                </ul>
              </div>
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
          t("读取 handbook-v3.md 修订记录", "Load handbook-v3.md revision log"),
          t("核对 sync-protocol.ts 游标上限规则", "Verify sync-protocol.ts keyset cursor cap"),
          t("生成修订摘要与上线检查结论", "Synthesize review summary and rollout notes"),
        ]}
      />
    </div>
  );
}

function ReasoningPanelThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"thinking" | "done">("done");
  const [open, setOpen] = React.useState(true);
  const [activeStep, setActiveStep] = React.useState(2);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const steps = [
    t("读取目录索引", "Read docs index"),
    t("校验游标规则", "Check cursor cap"),
    t("汇总审校意见", "Draft summary"),
  ];

  const handleReplay = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setOpen(true);
    setStatus("thinking");
    setActiveStep(0);
    timerRef.current = window.setTimeout(() => {
      setActiveStep(1);
      timerRef.current = window.setTimeout(() => {
        setActiveStep(2);
        setStatus("done");
        timerRef.current = null;
      }, 420);
    }, 420);
  };

  return (
    <div className="w-full max-w-[260px] overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start">
      <div className="flex items-center justify-between gap-2 px-2.5 py-2">
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
          className="tone-focus flex min-w-0 flex-1 cursor-pointer items-center gap-1.5 text-[length:calc(12px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
        >
          {open ? (
            <ChevronDown className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
          ) : (
            <ChevronRight className="size-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
          )}
          <span className="truncate">
            {status === "thinking" ? t("思考中…", "Thinking…") : t("已完成 · 1.8s", "Done · 1.8s")}
          </span>
        </button>
        <button
          type="button"
          aria-label={t("重放推理步骤", "Replay reasoning steps")}
          onClick={handleReplay}
          className="tone-focus inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
        >
          <RotateCcw className="size-3" strokeWidth={1.6} />
        </button>
      </div>
      {open ? (
        <div className="space-y-1 border-t border-[var(--tone-border-subtle)] px-2.5 py-2">
          {steps.map((step, idx) => (
            <div
              key={step}
              className={
                idx === activeStep
                  ? "flex items-center gap-1.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]"
                  : "flex items-center gap-1.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]"
              }
            >
              <span
                className={
                  idx <= activeStep
                    ? "h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-accent)]"
                    : "h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--tone-border-strong)]"
                }
              />
              <span className="truncate">{step}</span>
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function ApprovalCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  return (
    <div className="w-full max-w-md space-y-2.5">
      <ToneApprovalCard
        title={t("发布《产品设计规范手册 v3.4》", "Publish Design Handbook v3.4 dry-run")}
        scope={["tonenote publish handbook-v3 --dry-run"]}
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
        { kind: "context", oldLine: 12, newLine: 12, content: "export const syncPolicy = {" },
        { kind: "del", oldLine: 13, content: "  pageCap: 50," },
        { kind: "add", newLine: 13, content: "  pageCap: 100," },
        { kind: "add", newLine: 14, content: "  reconnectDebounceSec: 90," },
        { kind: "context", oldLine: 14, newLine: 15, content: "};" },
      ],
    },
  ]);

  return (
    <div className="w-full">
      <ToneDiffViewer
        filename="sync/reconnect-policy.ts"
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
      title: t("拉取 handbook-v3 修订快照", "Fetch handbook-v3 revision snapshot"),
      status: "done",
    },
    {
      id: "2",
      title: t("校验游标分页与离线防抖规则", "Verify cursor cap & reconnect debounce"),
      status: "in_progress",
    },
    {
      id: "3",
      title: t("核对 148 份文档外链完整性", "Audit 148 docs external links"),
      status: "pending",
    },
  ];
}

function cyclePlanStatus(status: ToneAgentPlanStep["status"]): ToneAgentPlanStep["status"] {
  if (status === "pending") return "in_progress";
  if (status === "in_progress") return "done";
  return "pending";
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
            prev.map((s) => (s.id === id ? { ...s, status: cyclePlanStatus(s.status) } : s))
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

const ARTIFACT_CODE_V1 = `export function SyncStatusCard() {
  return (
    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">
      <div className="text-[14px] text-[var(--tone-ink-muted)]">Sync P95</div>
      <div className="font-mono text-xl">84 ms</div>
    </div>
  );
}`;

const ARTIFACT_CODE_V2 = `export function SyncStatusCard() {
  return (
    <div className="tone-card space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <div>
          <div className="text-[14px] text-[var(--tone-ink-muted)]">Sync P95 · cn-east-1</div>
          <div className="tone-tabular mt-0.5 font-mono text-2xl font-semibold">37 ms</div>
        </div>
        <ToneBadge tone="success">Uptime 99.47%</ToneBadge>
      </div>
      <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[14px]">
        <div><span className="text-[var(--tone-ink-muted)]">Docs</span> 148</div>
        <div><span className="text-[var(--tone-ink-muted)]">Cache</span> 97.2%</div>
        <div><span className="text-[var(--tone-ink-muted)]">Errors</span> 0.01%</div>
      </div>
    </div>
  );
}`;

const ARTIFACT_HUNKS_V1: readonly ToneDiffHunk[] = [
  {
    id: "artifact-v1-h1",
    header: "@@ -0,0 +1,8 @@",
    lines: [
      { kind: "add", newLine: 1, content: "export function SyncStatusCard() {" },
      { kind: "add", newLine: 2, content: "  return (" },
      {
        kind: "add",
        newLine: 3,
        content:
          '    <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-3">',
      },
      {
        kind: "add",
        newLine: 4,
        content: '      <div className="text-[14px] text-[var(--tone-ink-muted)]">Sync P95</div>',
      },
      { kind: "add", newLine: 5, content: '      <div className="font-mono text-xl">84 ms</div>' },
      { kind: "add", newLine: 6, content: "    </div>" },
      { kind: "add", newLine: 7, content: "  );" },
      { kind: "add", newLine: 8, content: "}" },
    ],
  },
];

const ARTIFACT_HUNKS_V2: readonly ToneDiffHunk[] = [
  {
    id: "artifact-v2-h1",
    header: "@@ -1,8 +1,17 @@",
    lines: [
      { kind: "context", oldLine: 1, newLine: 1, content: "export function SyncStatusCard() {" },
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
        content: '      <div className="text-[14px] text-[var(--tone-ink-muted)]">Sync P95</div>',
      },
      { kind: "del", oldLine: 5, content: '      <div className="font-mono text-xl">84 ms</div>' },
      { kind: "add", newLine: 3, content: '    <div className="tone-card space-y-3 p-4">' },
      {
        kind: "add",
        newLine: 4,
        content: '      <div className="flex items-center justify-between gap-2">',
      },
      {
        kind: "add",
        newLine: 6,
        content:
          '          <div className="text-[14px] text-[var(--tone-ink-muted)]">Sync P95 · cn-east-1</div>',
      },
      {
        kind: "add",
        newLine: 7,
        content:
          '          <div className="tone-tabular mt-0.5 font-mono text-2xl font-semibold">37 ms</div>',
      },
      {
        kind: "add",
        newLine: 9,
        content: '        <ToneBadge tone="success">Uptime 99.47%</ToneBadge>',
      },
      {
        kind: "add",
        newLine: 12,
        content:
          '        <div><span className="text-[var(--tone-ink-muted)]">Docs</span> 148</div>',
      },
      {
        kind: "add",
        newLine: 13,
        content:
          '        <div><span className="text-[var(--tone-ink-muted)]">Cache</span> 97.2%</div>',
      },
      {
        kind: "add",
        newLine: 14,
        content:
          '        <div><span className="text-[var(--tone-ink-muted)]">Errors</span> 0.01%</div>',
      },
      { kind: "context", oldLine: 6, newLine: 16, content: "    </div>" },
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
        summary: t("初始同步读数卡", "Initial sync readout card"),
        filename: "sync-status-card.tsx",
        language: "tsx",
        code: ARTIFACT_CODE_V1,
        hunks: ARTIFACT_HUNKS_V1,
        outline: [
          { id: "o1", label: "SyncStatusCard", level: 1, meta: "L1" },
          { id: "o2", label: t("标题与延迟读数", "Header & readout"), level: 2, meta: "L4" },
        ],
        preview: (
          <div className="rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
            <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
              {t("同步延迟 P95", "Sync P95")}
            </div>
            <div className="tone-tabular mt-1 font-mono text-xl font-semibold text-[var(--tone-ink)]">
              84 ms
            </div>
          </div>
        ),
      },
      {
        id: "v2",
        label: "v2",
        timestamp: "14:12",
        summary: t("补充区域、可用率与文档分项指标", "Added region, uptime & docs breakdown"),
        filename: "sync-status-card.tsx",
        language: "tsx",
        code: ARTIFACT_CODE_V2,
        hunks: ARTIFACT_HUNKS_V2,
        outline: [
          { id: "o1", label: "SyncStatusCard", level: 1, meta: "L1" },
          {
            id: "o2",
            label: t("区域与延迟读数", "Region & P95 readout"),
            level: 2,
            meta: "L5",
          },
          { id: "o3", label: t("可用率徽标", "Uptime badge"), level: 2, meta: "L8" },
        ],
        preview: (
          <div className="space-y-3 rounded-[var(--tone-radius-md)] bg-[var(--tone-bg-subtle)] p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
                  {t("同步延迟 P95 · cn-east-1", "Sync P95 · cn-east-1")}
                </div>
                <div className="tone-tabular mt-0.5 font-mono text-2xl font-semibold text-[var(--tone-ink)]">
                  37 ms
                </div>
              </div>
              <ToneBadge tone="success">{t("可用率 99.47%", "Uptime 99.47%")}</ToneBadge>
            </div>
            <div className="grid grid-cols-3 gap-2 border-t border-[var(--tone-border-subtle)] pt-3 text-[length:calc(14px*var(--tone-font-scale,1))]">
              <div>
                <div className="text-[var(--tone-ink-muted)]">{t("文档数", "Docs")}</div>
                <div className="tone-tabular font-mono font-medium text-[var(--tone-ink)]">148</div>
              </div>
              <div>
                <div className="text-[var(--tone-ink-muted)]">{t("缓存命中", "Cache")}</div>
                <div className="tone-tabular font-mono font-medium text-[var(--tone-ink)]">
                  97.2%
                </div>
              </div>
              <div>
                <div className="text-[var(--tone-ink-muted)]">{t("错误率", "Errors")}</div>
                <div className="tone-tabular font-mono font-medium text-[var(--tone-success-ink)]">
                  0.01%
                </div>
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
        title={t("同步状态卡片", "Sync Status Card")}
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
        <div className="text-end font-mono text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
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

  const branches = [
    {
      latencyMs: 38,
      reply: t(
        "方案 A：直接在 SQL 查询中为 `workspace_id, updated_at` 建复合索引，可将 P95 从 420ms 降至 38ms。",
        "Option A: Add a composite index on (workspace_id, updated_at) to cut P95 from 420ms to 38ms."
      ),
      followUp: t(
        "请给出方案 A 对应的复合索引语句。",
        "Share the composite index statement for Option A."
      ),
      followUpReply: t(
        "在线创建复合索引：\nCREATE INDEX CONCURRENTLY idx_doc_rev_ws_ts ON doc_revisions (workspace_id, updated_at DESC);",
        "Create the index online:\nCREATE INDEX CONCURRENTLY idx_doc_rev_ws_ts ON doc_revisions (workspace_id, updated_at DESC);"
      ),
      copySql:
        "CREATE INDEX CONCURRENTLY idx_doc_rev_ws_ts ON doc_revisions (workspace_id, updated_at DESC);",
    },
    {
      latencyMs: 24,
      reply: t(
        "方案 B：在复合索引基础上增加游标分页（keyset pagination），彻底消除深翻页的 OFFSET 全表扫描。",
        "Option B: Pair the composite index with keyset pagination to eliminate deep OFFSET scans."
      ),
      followUp: t(
        "请给出方案 B 对应的迁移 SQL 与回滚语句。",
        "Share the migration SQL and rollback statement for Option B."
      ),
      followUpReply: t(
        "建议在线构建避免锁表：\nCREATE INDEX CONCURRENTLY idx_doc_rev_ws_cursor ON doc_revisions (workspace_id, updated_at DESC, id DESC);\n回滚直接执行 DROP INDEX CONCURRENTLY 即可。",
        "Build online to avoid write locks:\nCREATE INDEX CONCURRENTLY idx_doc_rev_ws_cursor ON doc_revisions (workspace_id, updated_at DESC, id DESC);\nRollback with DROP INDEX CONCURRENTLY."
      ),
      copySql:
        "CREATE INDEX CONCURRENTLY idx_doc_rev_ws_cursor ON doc_revisions (workspace_id, updated_at DESC, id DESC);",
    },
    {
      latencyMs: 19,
      reply: t(
        "方案 C：结合读写分离与只读副本路由，把修订检索查询从主库剥离，同时保留事务一致性。",
        "Option C: Route read-heavy revision queries to a replica while keeping writes isolated."
      ),
      followUp: t(
        "方案 C 的只读副本延迟保护阈值怎么设置？",
        "What replication lag threshold should Option C enforce?"
      ),
      followUpReply: t(
        "建议副本复制延迟超过 150ms 时自动回退主库，并在网关响应头透出 X-Read-Source 便于排查。",
        "Fallback to primary when replica lag exceeds 150ms, and emit X-Read-Source for tracing."
      ),
      copySql: "SET replica_lag_fallback_ms = 150;",
    },
  ];

  const activeBranch = branches[branchIdx - 1] ?? branches[0];

  const leadAuthor = alderMemberName("zhiyao", locale);
  const baseMessages: ToneChatThreadMessage[] = [
    {
      id: "m1",
      role: "user",
      author: leadAuthor,
      timestamp: "09:14",
      content: t(
        "文档修订表超过 50 万条记录后翻页变慢，怎么在不改接口的前提下优化？",
        "Document revision pagination slows past 500k rows. How can we optimize without breaking the API?"
      ),
    },
    {
      id: "m2",
      role: "assistant",
      author: ALDER_AI_MODELS[0].label,
      timestamp: "09:14",
      content: activeBranch.reply,
      copyText: activeBranch.reply,
      feedback: feedbackMap.m2 ?? null,
      branch: {
        current: branchIdx,
        total: branches.length,
        onChange: (next) => setBranchIdx(next),
      },
      onRegenerate: () => setBranchIdx((cur) => (cur % branches.length) + 1),
      meta: (
        <span className="tone-tabular text-[length:calc(13px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {t("预估 {ms}ms", "est. {ms}ms", { ms: activeBranch.latencyMs })}
        </span>
      ),
    },
    {
      id: "m3",
      role: "user",
      author: leadAuthor,
      timestamp: "09:16",
      content: activeBranch.followUp,
    },
    {
      id: "m4",
      role: "assistant",
      author: ALDER_AI_MODELS[0].label,
      timestamp: "09:16",
      feedback: feedbackMap.m4 ?? null,
      copyText: activeBranch.copySql,
      content: activeBranch.followUpReply,
    },
  ];

  const extraMessages: ToneChatThreadMessage[] = Array.from({ length: extraCount }, (_, i) => ({
    id: `extra-${i + 1}`,
    role: i % 2 === 0 ? "user" : "assistant",
    author: i % 2 === 0 ? leadAuthor : ALDER_AI_MODELS[0].label,
    timestamp: `09:${17 + i}`,
    content:
      i % 2 === 0
        ? t(
            "补充核对第 {v0} 项：预发环境写入峰值如何？",
            "Follow-up #{v0}: what is the write peak on staging?",
            { v0: i + 1 }
          )
        : t(
            "预发写入峰值约 1.2k/s，CONCURRENTLY 建索引期间 CPU 增幅低于 8%。",
            "Staging peaks around 1.2k writes/s; CONCURRENTLY index build stays under +8% CPU."
          ),
  }));

  return (
    <div className="w-full space-y-2.5">
      <div className="flex items-center justify-end gap-2">
        {extraCount > 0 ? (
          <ToneButton size="sm" variant="ghost" onClick={() => setExtraCount(0)}>
            {t("重置对话", "Reset")}
          </ToneButton>
        ) : null}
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

function ScreenshotToolPreview({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const hostRef = React.useRef<HTMLDivElement | null>(null);
  const isDark = useHostDarkMode(hostRef);
  const [imageSrc, setImageSrc] = React.useState<string | undefined>(undefined);

  React.useEffect(() => {
    const el = hostRef.current;
    if (!el || typeof window === "undefined") return;
    const cs = window.getComputedStyle(el);
    const bg = cs.getPropertyValue("--tone-bg").trim() || "Canvas";
    const surface = cs.getPropertyValue("--tone-bg-surface").trim() || "Canvas";
    const subtle = cs.getPropertyValue("--tone-bg-subtle").trim() || "Canvas";
    const border = cs.getPropertyValue("--tone-border").trim() || "GrayText";
    const ink = cs.getPropertyValue("--tone-ink").trim() || "CanvasText";
    const muted = cs.getPropertyValue("--tone-ink-muted").trim() || "GrayText";
    const accent = cs.getPropertyValue("--tone-accent").trim() || "Highlight";
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 240">
      <rect width="640" height="240" fill="${bg}"/>
      <rect x="20" y="18" width="128" height="204" rx="10" fill="${surface}" stroke="${border}"/>
      <rect x="36" y="38" width="76" height="10" rx="5" fill="${ink}" opacity="0.85"/>
      <rect x="36" y="64" width="94" height="8" rx="4" fill="${muted}" opacity="0.45"/>
      <rect x="36" y="84" width="84" height="8" rx="4" fill="${muted}" opacity="0.35"/>
      <rect x="36" y="104" width="68" height="8" rx="4" fill="${muted}" opacity="0.35"/>
      <rect x="164" y="18" width="456" height="204" rx="10" fill="${surface}" stroke="${border}"/>
      <rect x="188" y="40" width="210" height="16" rx="6" fill="${ink}" opacity="0.9"/>
      <rect x="188" y="70" width="380" height="9" rx="4" fill="${muted}" opacity="0.45"/>
      <rect x="188" y="88" width="330" height="9" rx="4" fill="${muted}" opacity="0.35"/>
      <rect x="188" y="118" width="124" height="74" rx="8" fill="${subtle}" stroke="${border}"/>
      <rect x="204" y="136" width="52" height="8" rx="4" fill="${accent}"/>
      <rect x="204" y="154" width="88" height="12" rx="4" fill="${ink}" opacity="0.8"/>
      <rect x="328" y="118" width="124" height="74" rx="8" fill="${subtle}" stroke="${border}"/>
      <rect x="344" y="136" width="60" height="8" rx="4" fill="${muted}" opacity="0.5"/>
      <rect x="344" y="154" width="74" height="12" rx="4" fill="${ink}" opacity="0.8"/>
      <rect x="468" y="118" width="128" height="74" rx="8" fill="${subtle}" stroke="${border}"/>
      <rect x="484" y="136" width="48" height="8" rx="4" fill="${muted}" opacity="0.5"/>
      <rect x="484" y="154" width="80" height="12" rx="4" fill="${ink}" opacity="0.8"/>
    </svg>`;
    setImageSrc(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
  }, [isDark]);

  return (
    <div ref={hostRef} className="w-full">
      <ToneToolCallCard
        kind="screenshot"
        toolName="browser_capture"
        title={t("截取 handbook-v3 首屏预览", "Capture handbook-v3 viewport")}
        status="success"
        durationMs={318}
        url="https://tonenote.app/handbook/v3"
        viewportLabel="1440 × 900"
        imageSrc={imageSrc}
        imageAlt={t("ToneNote 手册页面截图预览", "ToneNote handbook screenshot preview")}
        locale={locale}
      />
    </div>
  );
}

function ToolCallCardDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [kind, setKind] = React.useState<ToneToolCallKind>("terminal");

  const tabs: ReadonlyArray<{ id: ToneToolCallKind; label: string }> = [
    { id: "terminal", label: t("终端", "Terminal") },
    { id: "sql", label: "SQL" },
    { id: "search", label: t("检索", "Search") },
    { id: "screenshot", label: t("截图", "Screenshot") },
    { id: "generic", label: "JSON" },
  ];

  return (
    <div className="w-full max-w-xl space-y-3">
      <div className="flex flex-wrap justify-center">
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
          title={t("校验 handbook-v3 链接完整性", "Verify handbook-v3 link graph")}
          status="success"
          durationMs={612}
          command="tonenote audit --space handbook-v3"
          exitCode={0}
          logs={[
            "✓ Loaded 148 markdown documents from spaces/handbook-v3",
            "✓ Verified 412 internal cross-references within 37 ms P95",
            "✓ All bilingual glossary entries match glossary.json",
          ]}
          locale={locale}
        />
      )}

      {kind === "sql" && (
        <ToneToolCallCard
          kind="sql"
          toolName="postgres_query"
          title={t("查询近 24h 高延迟文档路由", "Query slow docs routes (24h)")}
          status="success"
          durationMs={84}
          query="SELECT route, p95_ms, error_rate FROM docs_metrics ORDER BY p95_ms DESC LIMIT 3;"
          sqlResult={{
            columns: ["route", "p95_ms", "error_rate"],
            rows: [
              ["/v1/reports/2026-q3/export", 214, "0.08%"],
              ["/v1/docs/mobile-draft/revisions", 84, "0.02%"],
              ["/v1/docs/handbook-v3/sync", 37, "0.00%"],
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
          title={t("检索离线同步与冲突合并规范", "Search offline sync & merge spec")}
          status="success"
          durationMs={245}
          searchQuery="keyset cursor reconnect debounce 90s"
          searchResults={[
            {
              title: t("文档同步协议 v3.4 — ToneNote", "Doc Sync Spec v3.4 — ToneNote"),
              domain: "tonenote.app",
              url: "https://tonenote.app/docs/sync-protocol",
              snippet: t(
                "列表接口统一返回不透明游标，单页上限 100 条。",
                "List endpoints return opaque keyset cursors capped at 100 rows."
              ),
            },
            {
              title: t("弱网重连防抖说明 — ToneNote 指南", "Reconnect Debounce Guide — ToneNote"),
              domain: "handbook.tonenote.app",
              url: "https://handbook.tonenote.app/guides/offline",
              snippet: t(
                "断线后静默等待 90 秒自动重试，减少打断写作。",
                "Waits 90 seconds before surfacing the offline banner."
              ),
            },
          ]}
          locale={locale}
        />
      )}

      {kind === "screenshot" && <ScreenshotToolPreview locale={locale} />}

      {kind === "generic" && (
        <ToneToolCallCard
          kind="generic"
          toolName="publish_space"
          title={t("推送手册发布配置", "Push handbook release config")}
          status="success"
          durationMs={430}
          input={{ space: "handbook-v3", region: "global", canaryPercent: 25 }}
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
      label: t("空间写作规范与术语约束", "Workspace rules & glossary"),
      detail: t("docs-rules.md · 已固定", "docs-rules.md · pinned"),
      tokens: 6400,
      enabled: true,
      pinned: true,
      priority: "high",
    },
    {
      id: "f1",
      category: "file",
      label: "handbook/sync-protocol.md",
      detail: t("当前编辑文档", "Active doc"),
      tokens: 28600,
      enabled: true,
      priority: "high",
    },
    {
      id: "hist",
      category: "history",
      label: t("历史审校讨论 (18 轮)", "Review history (18 turns)"),
      detail: t("可压缩摘要", "Compactable"),
      tokens: 46200,
      enabled: true,
      priority: "normal",
    },
    {
      id: "tool",
      category: "tool",
      label: t("外链巡检输出日志", "Link audit log"),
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
  const [undoSnapshot, setUndoSnapshot] = React.useState<{
    items: ToneContextItem[];
    removedCount: number;
  } | null>(null);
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
    setUndoSnapshot(null);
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
    setItems((prev) => {
      const next = prev.filter((item) => item.pinned || item.priority !== "low");
      const removedCount = prev.length - next.length;
      if (removedCount > 0) {
        setUndoSnapshot({ items: prev, removedCount });
      }
      return next;
    });
  };

  const handleUndo = () => {
    if (!undoSnapshot) return;
    setItems(undoSnapshot.items);
    setUndoSnapshot(null);
  };

  return (
    <div className="w-full max-w-lg space-y-2.5">
      <ToneContextTray
        title={t("上下文用量", "Context window")}
        items={items}
        maxTokens={128000}
        compacting={compacting}
        locale={locale}
        onToggleItem={(id, enabled) =>
          setItems((prev) => prev.map((it) => (it.id === id ? { ...it, enabled } : it)))
        }
        onRemoveItem={(id) => {
          setItems((prev) => {
            const next = prev.filter((it) => it.id !== id);
            if (next.length < prev.length) {
              setUndoSnapshot({ items: prev, removedCount: 1 });
            }
            return next;
          });
        }}
        onCompact={handleCompact}
        onPrune={handlePrune}
      />
      <div className="flex flex-wrap items-center justify-between gap-2">
        {undoSnapshot ? (
          <div className="flex items-center gap-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
            <span className="tone-tabular">
              {t("已裁剪 {n} 项", "Pruned {n} item(s)", { n: undoSnapshot.removedCount })}
            </span>
            <ToneButton size="sm" variant="secondary" onClick={handleUndo}>
              {t("撤销", "Undo")}
            </ToneButton>
          </div>
        ) : (
          <span />
        )}
        <ToneButton
          size="sm"
          variant="ghost"
          onClick={() => {
            setItems(createInitialContextItems(t));
            setUndoSnapshot(null);
          }}
        >
          {t("重置示例条目", "Reset items")}
        </ToneButton>
      </div>
    </div>
  );
}

function ToolTraceDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [stage, setStage] = React.useState<2 | 3>(2);
  const [playing, setPlaying] = React.useState(false);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const steps: ToneToolTraceStep[] = [
    {
      id: "1",
      tool: "read_file",
      label: "handbook-v3.md",
      status: stage >= 1 ? "done" : "running",
      durationMs: 38,
    },
    {
      id: "2",
      tool: "edit_file",
      label: "sync-protocol.md",
      status: "done",
      durationMs: 120,
    },
    {
      id: "3",
      tool: "audit_links",
      label: "tonenote audit",
      status: stage >= 3 ? "done" : "running",
      durationMs: stage >= 3 ? 412 : undefined,
    },
  ];

  const handleReplay = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStage(2);
    setPlaying(true);
    timerRef.current = window.setTimeout(() => {
      setStage(3);
      setPlaying(false);
      timerRef.current = null;
    }, 900);
  };

  return (
    <div className="w-full max-w-md space-y-2.5">
      <div className="flex items-center justify-end gap-2">
        <ToneButton
          size="sm"
          variant="secondary"
          disabled={playing}
          onClick={() => setStage((s) => (s === 2 ? 3 : 2))}
        >
          {stage === 2 ? t("完成当前步", "Finish step") : t("回到运行中", "Set running")}
        </ToneButton>
        <ToneButton size="sm" variant="ghost" disabled={playing} onClick={handleReplay}>
          <RotateCcw className="size-3.5" strokeWidth={1.6} />
          {t("重放", "Replay")}
        </ToneButton>
      </div>
      <ToneToolTrace defaultOpen locale={locale} steps={steps} />
    </div>
  );
}

function ToolTraceThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [stepIdx, setStepIdx] = React.useState(2);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const rows = [
    { tool: "read_file", ms: "38ms" },
    { tool: "edit_file", ms: "120ms" },
    { tool: "audit_links", ms: "412ms" },
  ];

  const handleReplay = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setStepIdx(0);
    timerRef.current = window.setTimeout(() => {
      setStepIdx(1);
      timerRef.current = window.setTimeout(() => {
        setStepIdx(2);
        timerRef.current = null;
      }, 380);
    }, 380);
  };

  return (
    <div className="w-full max-w-[244px] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
      <div className="mb-1.5 flex items-center justify-between gap-2">
        <span className="font-mono text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {stepIdx + 1} / 3
        </span>
        <button
          type="button"
          aria-label={t("重放轨迹", "Replay trace")}
          onClick={handleReplay}
          className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-accent-ink)] hover:bg-[var(--tone-bg-hover)]"
        >
          <Play className="size-2.5" strokeWidth={1.8} />
          {t("重放", "Run")}
        </button>
      </div>
      <div className="space-y-1">
        {rows.map((row, idx) => {
          const isDone = idx < stepIdx || (stepIdx === 2 && idx === 2);
          const isActive = idx === stepIdx && stepIdx < 2;
          return (
            <div
              key={row.tool}
              className="flex items-center justify-between gap-2 font-mono text-[length:calc(11.5px*var(--tone-font-scale,1))]"
            >
              <span className="flex items-center gap-1.5 text-[var(--tone-ink)]">
                <span
                  className={
                    isActive
                      ? "h-1.5 w-1.5 rounded-full bg-[var(--tone-accent)]"
                      : isDone
                        ? "h-1.5 w-1.5 rounded-full bg-[var(--tone-success)]"
                        : "h-1.5 w-1.5 rounded-full bg-[var(--tone-border-strong)]"
                  }
                />
                {row.tool}
              </span>
              <span className="tone-tabular text-[var(--tone-ink-faint)]">
                {isDone ? row.ms : isActive ? "…" : "—"}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function AgentTreeDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [selectedId, setSelectedId] = React.useState<string | null>("c1");
  const [phase, setPhase] = React.useState<0 | 1 | 2>(2);
  const timerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleSimulate = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current);
    setPhase(0);
    timerRef.current = window.setTimeout(() => {
      setPhase(1);
      timerRef.current = window.setTimeout(() => {
        setPhase(2);
        timerRef.current = null;
      }, 600);
    }, 600);
  };

  const nodes = [
    {
      id: "root",
      name: "docs-coordinator",
      role: "planner",
      status: phase < 2 ? ("running" as const) : ("done" as const),
      startMs: 0,
      durationMs: 1400,
      tokens: 2450,
      input: { space: "handbook-v3" },
      output: { tracks: ["index", "links"] },
      children: [
        {
          id: "c1",
          name: "doc-indexer",
          role: "worker",
          status: phase === 0 ? ("running" as const) : ("done" as const),
          startMs: 180,
          durationMs: 620,
          tokens: 1120,
          input: { docs: 148 },
          output: { indexed: 148 },
        },
        {
          id: "c2",
          name: "link-verifier",
          role: "qa",
          status:
            phase === 0
              ? ("queued" as const)
              : phase === 1
                ? ("running" as const)
                : ("done" as const),
          startMs: 820,
          durationMs: 540,
          tokens: 890,
          input: { links: 412 },
          output: { broken: 0 },
        },
      ],
    },
  ];

  return (
    <div className="w-full space-y-2.5">
      <div className="flex justify-end">
        <ToneButton size="sm" variant="secondary" onClick={handleSimulate}>
          <Play className="size-3.5" strokeWidth={1.6} />
          {t("模拟执行", "Simulate")}
        </ToneButton>
      </div>
      <ToneAgentTree
        totalDurationMs={1400}
        defaultExpandedIds={["root"]}
        selectedNodeId={selectedId}
        onSelectNode={(node) => setSelectedId(node?.id ?? null)}
        locale={locale}
        nodes={nodes}
      />
    </div>
  );
}

function AgentTreeThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [expanded, setExpanded] = React.useState(true);
  const [selected, setSelected] = React.useState<"root" | "c1" | "c2">("c1");
  const meta: Record<"root" | "c1" | "c2", string> = {
    root: "1.4s · 2,450 tok",
    c1: "620ms · 1,120 tok",
    c2: "540ms · 890 tok",
  };

  return (
    <div className="w-full max-w-[252px] space-y-1.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
      <div className="flex items-center gap-1.5">
        <button
          type="button"
          aria-expanded={expanded}
          aria-label={expanded ? t("折叠分支", "Collapse branch") : t("展开分支", "Expand branch")}
          onClick={() => setExpanded((e) => !e)}
          className="tone-focus flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)]"
        >
          {expanded ? <ChevronDown className="size-3" /> : <ChevronRight className="size-3" />}
        </button>
        <button
          type="button"
          onClick={() => setSelected("root")}
          className={
            selected === "root"
              ? "tone-focus flex flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))]"
              : "tone-focus flex flex-1 cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] hover:bg-[var(--tone-bg-hover)]"
          }
        >
          <span className="font-medium text-[var(--tone-ink)]">coordinator</span>
          <span className="h-1.5 w-16 rounded-[var(--tone-radius-pill)] bg-[var(--tone-chart-1)]" />
        </button>
      </div>
      {expanded ? (
        <div className="space-y-1 ps-5">
          {(
            [
              { id: "c1", label: "doc-indexer", w: "w-10" },
              { id: "c2", label: "link-verifier", w: "w-8" },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSelected(item.id)}
              className={
                selected === item.id
                  ? "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-selected)] px-1.5 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))]"
                  : "tone-focus flex w-full cursor-pointer items-center justify-between gap-2 rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 text-[length:calc(11.5px*var(--tone-font-scale,1))] hover:bg-[var(--tone-bg-hover)]"
              }
            >
              <span className="truncate text-[var(--tone-ink-secondary)]">{item.label}</span>
              <span
                className={`h-1.5 ${item.w} rounded-[var(--tone-radius-pill)] bg-[var(--tone-chart-2)]`}
              />
            </button>
          ))}
        </div>
      ) : null}
      <div className="tone-tabular border-t border-[var(--tone-border-subtle)] pt-1 text-end font-mono text-[length:calc(12px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
        {selected}: {meta[selected]}
      </div>
    </div>
  );
}

function SourcesBarThumb({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  const [activeId, setActiveId] = React.useState<string | null>("1");
  const sources = [
    {
      id: "1",
      chip: "[1] sync-protocol.md",
      excerpt: t("游标分页单页上限 100 条。", "Keyset cursors capped at 100 rows."),
    },
    {
      id: "2",
      chip: "[2] offline-guide.md",
      excerpt: t("弱网断线 90 秒静默重连。", "90s silent reconnect before alert."),
    },
  ];
  const active = sources.find((s) => s.id === activeId) ?? null;

  return (
    <div className="w-full max-w-[256px] space-y-1.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
      <div className="flex flex-wrap items-center gap-1.5 font-mono text-[length:calc(12px*var(--tone-font-scale,1))]">
        {sources.map((src) => (
          <button
            key={src.id}
            type="button"
            aria-pressed={activeId === src.id}
            onClick={() => setActiveId((cur) => (cur === src.id ? null : src.id))}
            className={
              activeId === src.id
                ? "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2 py-0.5 text-[var(--tone-ink-on-primary)]"
                : "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)]"
            }
          >
            {src.chip}
          </button>
        ))}
      </div>
      {active ? (
        <div className="line-clamp-1 text-[length:calc(11.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {active.excerpt}
        </div>
      ) : null}
    </div>
  );
}

function ModelSwitcherThumb({ locale }: { locale: Locale }) {
  const tMeta = useLocaleCopy("components-meta", locale);
  const [model, setModel] = React.useState("claude-sonnet-4.5");
  const [params, setParams] = React.useState<ToneModelParams>({
    temperature: 0.3,
    reasoning: true,
  });
  const models = React.useMemo<ToneModelOption[]>(
    () =>
      ALDER_AI_MODELS.slice(0, 3).map((m) => ({
        value: m.value,
        label: m.label,
        group: tMeta(m.groupZh, m.groupEn),
        provider: m.provider,
        contextWindow: m.contextWindow,
        badge: "badge" in m ? m.badge : undefined,
      })),
    [tMeta]
  );

  return (
    <div className="w-full max-w-[248px] rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5">
      <ToneModelSwitcher
        models={models}
        value={model}
        onValueChange={setModel}
        params={params}
        onParamsChange={setParams}
        showParams
        locale={locale}
      />
    </div>
  );
}

function AgentGraphDemo({ locale }: { locale: Locale }) {
  const t = useLocaleCopy("components-blocks", locale);
  if (resolvedHeavyAgentGraph) {
    const Resolved = resolvedHeavyAgentGraph.AgentGraphHeavyDemo;
    return <Resolved locale={locale} />;
  }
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
    nameZh: "对话输入框",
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
    renderThumbnail: (locale) => (
      <div className="w-52 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-muted)]">
          {resolveLocaleCopy(locale, "components-blocks", "输入问题…", "Ask anything...")}
        </div>
        <div className="mt-2 flex items-center justify-between">
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
            @handbook-v3.md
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
      <ToneChatMessage role="user" content="Summarize Q3 release notes." />
      <ToneChatMessage role="assistant" content="Three key updates ready for review." />
    </div>
  );
}`,
    props: [
      {
        name: "role",
        type: '"user" | "assistant" | "system"',
        descriptionZh: "消息发送角色。",
        descriptionEn: "Message sender role.",
      },
      {
        name: "content",
        type: "ReactNode",
        descriptionZh: "消息正文（支持纯文本或结构化 JSX 列表）。",
        descriptionEn: "Message body content (plain text or structured JSX).",
      },
      {
        name: "timestamp",
        type: "string",
        descriptionZh: "可选时间戳文案。",
        descriptionEn: "Optional timestamp string.",
      },
      {
        name: "copyText",
        type: "string",
        descriptionZh: "启用一键复制按钮并指定要复制的纯文本。",
        descriptionEn: "Plain text copied by the inline copy button.",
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
    renderThumbnail: (locale) => (
      <div className="w-52 space-y-1.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
        <div className="ms-auto w-36 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-2.5 py-1 text-end font-medium text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-blocks", "整理修订摘要", "Summarize notes")}
        </div>
        <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-start text-[var(--tone-ink-secondary)]">
          {resolveLocaleCopy(locale, "components-blocks", "3 项待办已生成", "3 actions drafted")}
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
    <ToneStreamMarkdown content={"### Summary\\n- Docs synced\\n- \`glossary.json\` verified"} />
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
    renderDemo: (locale) => {
      if (resolvedHeavyStream) {
        const Resolved = resolvedHeavyStream.StreamMarkdownHeavyDemo;
        return <Resolved locale={locale} />;
      }
      return (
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
      );
    },
    renderThumbnail: (locale) => (
      <div className="w-52 space-y-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-3 text-start">
        <div className="text-[length:calc(13px*var(--tone-font-scale,1))] font-semibold tracking-tight text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-blocks", "执行摘要", "Summary")}
        </div>
        <div className="flex items-center gap-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-[var(--tone-ink-muted)]"
          />
          <code className="font-mono">glossary.json</code>
        </div>
        <div className="flex items-center gap-1.5 text-[length:calc(12.5px*var(--tone-font-scale,1))] text-[var(--tone-ink-secondary)]">
          <span
            aria-hidden="true"
            className="size-1 shrink-0 rounded-full bg-[var(--tone-ink-muted)]"
          />
          <span className="inline-flex items-center">
            <code className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-bg-muted)] px-1 py-px font-mono text-[var(--tone-accent-ink)]">
              validate
            </code>
            <span
              aria-hidden="true"
              className="ms-1 inline-block h-3 w-1 rounded-[min(var(--tone-radius-sm),1px)] bg-[var(--tone-accent)]"
            />
          </span>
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
      steps={["Read handbook-v3.md", "Verify cursor cap rule"]}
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
    renderThumbnail: (locale) => <ReasoningPanelThumb locale={locale} />,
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
        { id: "1", tool: "read_file", label: "handbook-v3.md", status: "done", durationMs: 42 },
        { id: "2", tool: "audit_links", label: "tonenote audit", status: "done", durationMs: 412 },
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
    renderDemo: (locale) => <ToolTraceDemo locale={locale} />,
    renderThumbnail: (locale) => <ToolTraceThumb locale={locale} />,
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
      original="pageCap: 50"
      proposed="pageCap: 100"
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
    renderDemo: (locale) => {
      if (resolvedHeavyStream) {
        const Resolved = resolvedHeavyStream.InlineReviewHeavyDemo;
        return <Resolved locale={locale} />;
      }
      return (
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
      );
    },
    renderThumbnail: () => (
      <div className="w-52 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-danger-soft)] px-2 py-0.5 text-[var(--tone-danger-ink)] line-through">
          pageCap: 50
        </div>
        <div className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-success-soft)] px-2 py-0.5 text-[var(--tone-success-ink)]">
          pageCap: 100
        </div>
      </div>
    ),
  },
  {
    slug: "approval-card",
    name: "Approval Card",
    nameZh: "操作审批卡",
    exportName: "ToneApprovalCard",
    category: "blocks",
    registryItem: "approval-card",
    keywords: ["hitl", "permission", "confirm", "agent", "审批", "授权"],
    code: `import { ToneApprovalCard } from "@/components/ui/approval-card";

export function Example() {
  return (
    <ToneApprovalCard
      title="Publish Design Handbook v3.4"
      scope={["tonenote publish handbook-v3 --dry-run"]}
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
    renderThumbnail: (locale) => (
      <div className="w-52 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-start">
        <div className="text-[length:calc(14px*var(--tone-font-scale,1))] font-medium text-[var(--tone-ink)]">
          {resolveLocaleCopy(locale, "components-blocks", "发布手册 v3.4", "Publish handbook")}
        </div>
        <div className="mt-2 flex justify-end gap-1.5">
          <span className="rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))]">
            {resolveLocaleCopy(locale, "components-blocks", "拒绝", "Reject")}
          </span>
          <span className="rounded-[var(--tone-radius-sm)] bg-[var(--tone-primary)] px-2 py-0.5 text-[length:calc(14px*var(--tone-font-scale,1))] text-[var(--tone-ink-on-primary)]">
            {resolveLocaleCopy(locale, "components-blocks", "批准", "Approve")}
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
      filename="sync/reconnect-policy.ts"
      hunks={[
        {
          id: "h1",
          header: "@@ -12,2 +12,2 @@",
          lines: [
            { kind: "del", oldLine: 12, content: "pageCap: 50," },
            { kind: "add", newLine: 12, content: "pageCap: 100," },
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
      <div className="w-52 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-start font-mono text-[length:calc(13px*var(--tone-font-scale,1))]">
        <div className="bg-[var(--tone-danger-soft)] px-2.5 py-1 text-[var(--tone-danger-ink)]">
          - pageCap: 50
        </div>
        <div className="bg-[var(--tone-success-soft)] px-2.5 py-1 text-[var(--tone-success-ink)]">
          + pageCap: 100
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
    renderDemo: (locale) => <AgentTreeDemo locale={locale} />,
    renderThumbnail: (locale) => <AgentTreeThumb locale={locale} />,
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
      model="claude-sonnet-4.5"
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
        model="claude-sonnet-4.5"
        cacheHitRate={0.78}
        estimatedCostUsd={0.14}
        tokensPerSec={92}
        breakdown={{ system: 4200, history: 18400, files: 21000, output: 4600 }}
        locale={locale}
      />
    ),
    renderThumbnail: (locale) => (
      <ToneTokenMeter
        locale={locale}
        usedTokens={48200}
        maxTokens={128000}
        model="claude-sonnet-4.5"
        cacheHitRate={0.78}
        estimatedCostUsd={0.14}
        tokensPerSec={92}
        breakdown={{ system: 4200, history: 18400, files: 21000, output: 4600 }}
      />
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
        { id: "1", index: 1, title: "Doc Sync Spec v3.4", domain: "tonenote.app", excerpt: "Opaque keyset cursors capped at 100 rows." },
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
              title: resolveLocaleCopy(
                locale,
                "components-blocks",
                "文档同步协议 v3.4",
                "Doc Sync Spec v3.4"
              ),
              domain: "tonenote.app",
              excerpt: resolveLocaleCopy(
                locale,
                "components-blocks",
                "列表接口统一返回不透明游标，按更新时间倒序并限制单页 100 条。",
                "List endpoints return opaque keyset cursors sorted by updated_at desc, capped at 100 rows."
              ),
              confidence: 0.95,
            },
            {
              id: "2",
              index: 2,
              title: resolveLocaleCopy(
                locale,
                "components-blocks",
                "弱网离线编辑指南",
                "Offline Editing Guide"
              ),
              domain: "handbook.tonenote.app",
              excerpt: resolveLocaleCopy(
                locale,
                "components-blocks",
                "断网切换时先等待 90 秒静默重连，避免频繁弹出提示打断写作。",
                "Waits 90 seconds for silent reconnect during brief drops to keep writing calm."
              ),
              confidence: 0.92,
            },
          ]}
        />
      </div>
    ),
    renderThumbnail: (locale) => <SourcesBarThumb locale={locale} />,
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
        descriptionZh: "启用内置搜索框（超过 5 项自动开启）。",
        descriptionEn: "Enable built-in search filter (auto-enabled above 5 models).",
      },
    ],
    renderDemo: (locale) => <ModelSwitcherDemo locale={locale} />,
    renderThumbnail: (locale) => <ModelSwitcherThumb locale={locale} />,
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
      title="Sync Status Card"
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
        descriptionZh: "多版本产物列表（预览 / 代码 / 差异 / 大纲）。",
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
  },
  {
    slug: "chat-thread",
    name: "Chat Thread",
    nameZh: "对话流",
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
        descriptionZh: "消息列表，支持分支切换、复制与反馈。",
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
        descriptionZh: "距底部超出该阈值（px）时暂停自动贴底。",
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
  },
  {
    slug: "tool-call-card",
    name: "Tool Call Card",
    nameZh: "工具调用卡",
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
      query="SELECT route, p95_ms FROM docs_metrics ORDER BY p95_ms DESC LIMIT 2;"
      sqlResult={{
        columns: ["route", "p95_ms"],
        rows: [
          ["/v1/reports/2026-q3/export", 214],
          ["/v1/docs/mobile-draft/revisions", 84],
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
        descriptionZh: "检索形态下的命中结果列表。",
        descriptionEn: "Search result entries for search kind.",
      },
    ],
    renderDemo: (locale) => <ToolCallCardDemo locale={locale} />,
  },
  {
    slug: "context-tray",
    name: "Context Tray",
    nameZh: "上下文用量面板",
    exportName: "ToneContextTray",
    category: "blocks",
    registryItem: "ai",
    wideStage: true,
    keywords: ["context", "budget", "tokens", "compact", "prune", "上下文管理", "窗口预算"],
    code: `import { ToneContextTray } from "@/components/tone/ai";
import * as React from "react";

export function Example() {
  const [items, setItems] = React.useState([
    { id: "sys", category: "system" as const, label: "System rules", tokens: 6400, enabled: true, pinned: true },
    { id: "f1", category: "file" as const, label: "handbook/sync-protocol.md", tokens: 28600, enabled: true },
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
        descriptionZh: "按 system / file / history / tool 分类的上下文条目。",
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
  },
  {
    slug: "agent-graph",
    name: "Agent Graph",
    nameZh: "智能体编排图",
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
        descriptionZh: "图节点数组，自动按拓扑分层排布。",
        descriptionEn: "DAG nodes auto-arranged via topological BFS layers.",
      },
      {
        name: "edges",
        type: "ReadonlyArray<ToneAgentGraphEdge>",
        descriptionZh: "节点连线，支持关键路径高亮与重试回边。",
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
        descriptionZh: "初始缩放比例（0.6–1.4）。",
        descriptionEn: "Initial canvas zoom level (0.6–1.4).",
      },
    ],
    renderDemo: (locale) => <AgentGraphDemo locale={locale} />,
  },
  {
    slug: "thinking-shimmer",
    name: "Thinking Shimmer",
    nameZh: "思考微光文案",
    exportName: "ToneThinkingShimmer",
    category: "blocks",
    registryItem: "thinking-shimmer",
    keywords: ["thinking", "shimmer", "loading", "reasoning", "ai", "思考微光", "加载文案"],
    code: `import { ToneThinkingShimmer } from "@/components/ui/thinking-shimmer";

export function Example() {
  return <ToneThinkingShimmer text="Analyzing context and design tokens..." />;
}`,
    props: [
      {
        name: "text",
        type: "string",
        descriptionZh: "流式推理或加载期间显示的微光文案。",
        descriptionEn: "Shimmering status text displayed during reasoning or generation.",
      },
      {
        name: "className",
        type: "string",
        descriptionZh: "附加类名。",
        descriptionEn: "Optional extra class names.",
      },
    ],
    renderDemo: (locale) => (
      <div className="flex flex-col items-center gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-5 py-4">
        <ToneThinkingShimmer
          text={resolveLocaleCopy(
            locale,
            "components-blocks",
            "正在检索组件契约与对比度指标…",
            "Checking component contracts and contrast ratios…"
          )}
        />
      </div>
    ),
    renderThumbnail: (locale) => (
      <ToneThinkingShimmer
        text={resolveLocaleCopy(locale, "components-blocks", "正在思考与校验…", "Thinking…")}
      />
    ),
  },
];
