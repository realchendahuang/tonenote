import {
  ToneAgentPlanCard,
  ToneAgentTree,
  ToneDiffViewer,
  ToneReasoningPanel,
  ToneSourcesBar,
  ToneTokenMeter,
  type ToneAgentPlanStep,
  type ToneDiffHunk,
} from "@registry/systems/brands/tone/extensions";
import {
  ToneApprovalCard,
  ToneButton,
  ToneChatMessage,
  TonePromptComposer,
  ToneToolTrace,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import * as React from "react";
import type { ComponentDocEntry } from "./types";

const LazyStreamMarkdownDemo = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.StreamMarkdownHeavyDemo }))
);
const LazyInlineReviewDemo = React.lazy(() =>
  import("./heavy-demos").then((m) => ({ default: m.InlineReviewHeavyDemo }))
);

function PromptComposerDemo({ locale }: { locale: Locale }) {
  const [val, setVal] = React.useState("");
  const [streaming, setStreaming] = React.useState(false);
  const [mentions, setMentions] = React.useState([
    { id: "1", label: "glass.tsx", kind: "file" as const },
  ]);

  return (
    <div className="w-full max-w-lg">
      <TonePromptComposer
        value={val}
        onChange={setVal}
        streaming={streaming}
        onSubmit={() => {
          if (!val.trim()) return;
          setStreaming(true);
          setVal("");
          window.setTimeout(() => setStreaming(false), 1200);
        }}
        onStop={() => setStreaming(false)}
        mentions={mentions}
        onRemoveMention={(id) => setMentions((m) => m.filter((item) => item.id !== id))}
        placeholder={locale === "zh" ? "输入指令，Enter 发送..." : "Ask anything, Enter to send..."}
      />
    </div>
  );
}

function ChatMessageDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [streaming, setStreaming] = React.useState(false);

  return (
    <div className="w-full max-w-lg space-y-3">
      <div className="flex items-center justify-between gap-2">
        <span className="font-mono text-[11px] text-[var(--tone-ink-muted)]">
          session · tokens-audit
        </span>
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => setStreaming(false)}
            className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
              !streaming
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "已完成" : "Complete"}
          </button>
          <button
            type="button"
            onClick={() => setStreaming(true)}
            className={`rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-xs transition-colors ${
              streaming
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "流式输出" : "Streaming"}
          </button>
        </div>
      </div>
      <div className="space-y-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-4 shadow-[var(--tone-shadow-xs)]">
        <ToneChatMessage
          role="user"
          timestamp="14:02"
          content={
            isZh
              ? "检查一下 tokens.css 亮暗双极的正文与次级文案对比度是否满足 WCAG AA。"
              : "Audit light and dark text contrast pairs in tokens.css against WCAG AA."
          }
        />
        <ToneChatMessage
          role="assistant"
          timestamp="14:02"
          streaming={streaming}
          copyText="Primary ink 15.4:1, muted ink 5.1:1, accent #0B7FFF passes AA."
          content={
            isZh
              ? streaming
                ? "已扫描 12 组语义文字对：--tone-ink 对比度 15.4:1，--tone-ink-muted 对比度 5.1:1，正在校验玻璃浮层…"
                : "已扫描 12 组亮暗语义文字对：\n• --tone-ink / --tone-bg-surface：15.4:1（AAA）\n• --tone-ink-muted / --tone-bg-surface：5.1:1（AA）\n• --tone-accent-ink 信号蓝：4.8:1（AA）"
              : streaming
                ? "Audited 12 semantic pairs: --tone-ink at 15.4:1, --tone-ink-muted at 5.1:1, checking glass bars…"
                : "Audited 12 bipolar semantic pairs:\n• --tone-ink on surface: 15.4:1 (AAA)\n• --tone-ink-muted on surface: 5.1:1 (AA)\n• --tone-accent-ink signal blue: 4.8:1 (AA)"
          }
        />
      </div>
    </div>
  );
}

function ReasoningPanelDemo({ locale }: { locale: Locale }) {
  const isZh = locale === "zh";
  const [status, setStatus] = React.useState<"thinking" | "done">("done");
  return (
    <div className="w-full max-w-md space-y-3">
      <div className="flex justify-center">
        <div className="inline-flex rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] p-0.5">
          <button
            type="button"
            onClick={() => setStatus("thinking")}
            className={`rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs transition-colors ${
              status === "thinking"
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "思考中" : "Thinking"}
          </button>
          <button
            type="button"
            onClick={() => setStatus("done")}
            className={`rounded-[var(--tone-radius-sm)] px-3 py-1 text-xs transition-colors ${
              status === "done"
                ? "bg-[var(--tone-bg-surface)] font-medium text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
            }`}
          >
            {isZh ? "已完成" : "Done"}
          </button>
        </div>
      </div>
      <ToneReasoningPanel
        status={status}
        durationSec={1.8}
        defaultOpen
        locale={locale}
        steps={
          isZh
            ? ["读取 manifest.json 组件索引", "匹配导出 Props 签名", "生成交互预览配置"]
            : [
                "Read manifest.json symbol index",
                "Match exported prop signatures",
                "Assemble demo specs",
              ]
        }
      />
    </div>
  );
}

function ApprovalCardDemo({ locale }: { locale: Locale }) {
  const [status, setStatus] = React.useState<"pending" | "approved" | "rejected">("pending");
  return (
    <div className="w-full max-w-md space-y-2.5">
      <ToneApprovalCard
        title={locale === "zh" ? "执行数据库迁移脚本" : "Run schema migration"}
        scope={["pnpm db:migrate --env=staging"]}
        status={status}
        onApprove={() => setStatus("approved")}
        onReject={() => setStatus("rejected")}
        locale={locale}
      />
      {status !== "pending" ? (
        <div className="flex justify-center">
          <ToneButton size="sm" variant="outline" onClick={() => setStatus("pending")}>
            {locale === "zh" ? "重置为待审批" : "Reset status"}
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
        { kind: "context", oldLine: 12, newLine: 12, content: "export const tokens = {" },
        { kind: "del", oldLine: 13, content: '  radius: "6px",' },
        { kind: "add", newLine: 13, content: '  radius: "8px",' },
        { kind: "add", newLine: 14, content: '  border: "1px solid var(--tone-border)",' },
        { kind: "context", oldLine: 14, newLine: 15, content: "};" },
      ],
    },
  ]);

  return (
    <div className="w-full">
      <ToneDiffViewer
        filename="src/tokens.ts"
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

function AgentPlanCardDemo({ locale }: { locale: Locale }) {
  const [steps, setSteps] = React.useState<ToneAgentPlanStep[]>([
    { id: "1", title: locale === "zh" ? "扫描组件接口" : "Scan component exports", status: "done" },
    {
      id: "2",
      title: locale === "zh" ? "生成文档示例" : "Generate interactive demos",
      status: "in_progress",
    },
    {
      id: "3",
      title: locale === "zh" ? "运行类型检查" : "Run typecheck & lint",
      status: "pending",
    },
  ]);

  return (
    <div className="w-full max-w-md">
      <ToneAgentPlanCard
        title={locale === "zh" ? "执行计划" : "Execution Plan"}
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

export const AI_ENTRIES: readonly ComponentDocEntry[] = [
  {
    slug: "prompt-composer",
    name: "Prompt Composer",
    nameZh: "AI 提示输入框",
    exportName: "TonePromptComposer",
    category: "ai",
    registryItem: "primitives",
    keywords: ["chat", "input", "llm", "mention", "composer", "对话框输入"],
    code: `import { TonePromptComposer } from "@/components/tone/primitives";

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
      <div className="w-44 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 text-left">
        <div className="text-[10px] text-[var(--tone-ink-faint)]">Ask anything...</div>
        <div className="mt-2 flex items-center justify-between">
          <span className="rounded bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 font-mono text-[9px]">
            @glass.tsx
          </span>
          <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[var(--tone-primary)] text-[10px] text-[var(--tone-ink-on-primary)]">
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
    category: "ai",
    registryItem: "primitives",
    keywords: ["message", "assistant", "user", "conversation", "对话消息"],
    code: `import { ToneChatMessage } from "@/components/tone/primitives";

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
      <div className="w-44 space-y-1.5 text-[10px]">
        <div className="ml-auto w-28 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)] px-2 py-1 text-right font-medium text-[var(--tone-ink)]">
          Audit contrast
        </div>
        <div className="w-36 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 py-1 text-left text-[var(--tone-ink-secondary)] shadow-[var(--tone-shadow-xs)]">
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
    category: "ai",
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
          <div className="flex h-36 w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "加载 Markdown 渲染器..." : "Loading Markdown renderer..."}
          </div>
        }
      >
        <LazyStreamMarkdownDemo locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left font-mono text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="font-semibold text-[var(--tone-ink)]">### Summary</div>
        <div className="text-[var(--tone-ink-secondary)]">- registry.json</div>
        <div className="text-[var(--tone-accent-ink)]">
          `validate`
          <span className="ml-0.5 inline-block h-2.5 w-1 bg-[var(--tone-accent)] align-middle" />
        </div>
      </div>
    ),
  },
  {
    slug: "reasoning-panel",
    name: "Reasoning Panel",
    nameZh: "推理过程面板",
    exportName: "ToneReasoningPanel",
    category: "ai",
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px]">
        <div className="flex justify-between font-medium text-[var(--tone-ink)]">
          <span>Thought</span>
          <span className="font-mono text-[var(--tone-ink-faint)]">1.8s</span>
        </div>
        <div className="mt-1 text-[9px] text-[var(--tone-ink-muted)]">3 reasoning steps</div>
      </div>
    ),
  },
  {
    slug: "tool-trace",
    name: "Tool Trace",
    nameZh: "工具调用轨迹",
    exportName: "ToneToolTrace",
    category: "ai",
    registryItem: "primitives",
    keywords: ["tool", "agent", "mcp", "execution", "trace", "工具调用"],
    code: `import { ToneToolTrace } from "@/components/tone/primitives";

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
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 font-mono text-[9px]">
        <div className="flex justify-between">
          <span className="text-[var(--tone-success-ink)]">✓ read_file</span>
          <span className="text-[var(--tone-ink-faint)]">38ms</span>
        </div>
        <div className="flex justify-between">
          <span className="text-[var(--tone-success-ink)]">✓ edit_file</span>
          <span className="text-[var(--tone-ink-faint)]">120ms</span>
        </div>
      </div>
    ),
  },
  {
    slug: "inline-review",
    name: "Inline Review",
    nameZh: "行内修订审阅",
    exportName: "ToneInlineReview",
    category: "ai",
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
          <div className="flex h-28 w-full items-center justify-center text-xs text-[var(--tone-ink-muted)]">
            {locale === "zh" ? "加载行内审阅..." : "Loading inline review..."}
          </div>
        }
      >
        <LazyInlineReviewDemo locale={locale} />
      </React.Suspense>
    ),
    renderThumbnail: () => (
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2.5 text-left font-mono text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="rounded bg-[var(--tone-danger-soft)] px-1.5 py-0.5 text-[var(--tone-danger-ink)] line-through">
          radius: 4px
        </div>
        <div className="rounded bg-[var(--tone-success-soft)] px-1.5 py-0.5 text-[var(--tone-success-ink)]">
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
    category: "ai",
    registryItem: "primitives",
    keywords: ["hitl", "permission", "confirm", "agent", "审批", "授权"],
    code: `import { ToneApprovalCard } from "@/components/tone/primitives";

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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px]">
        <div className="font-medium text-[var(--tone-ink)]">Run migration</div>
        <div className="mt-2 flex justify-end gap-1">
          <span className="rounded border border-[var(--tone-border)] px-1.5 py-0.5 text-[9px]">
            Reject
          </span>
          <span className="rounded bg-[var(--tone-primary)] px-1.5 py-0.5 text-[9px] text-[var(--tone-ink-on-primary)]">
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
    category: "ai",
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
      <div className="w-44 overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-left font-mono text-[9px]">
        <div className="bg-[var(--tone-danger-soft)] px-2 py-0.5 text-[var(--tone-danger-ink)]">
          - radius: 6px
        </div>
        <div className="bg-[var(--tone-success-soft)] px-2 py-0.5 text-[var(--tone-success-ink)]">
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
    category: "ai",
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
      <div className="w-44 space-y-1.5 text-left font-mono text-[9px]">
        <div className="flex items-center gap-1.5">
          <span className="w-14 truncate text-[var(--tone-ink)]">coord</span>
          <span className="h-2 flex-1 rounded-full bg-[var(--tone-primary)]/85" />
        </div>
        <div className="flex items-center gap-1.5 pl-2">
          <span className="w-12 truncate text-[var(--tone-ink-muted)]">build</span>
          <span className="ml-2 h-2 w-12 rounded-full bg-[var(--tone-accent)]" />
        </div>
        <div className="flex items-center gap-1.5 pl-2">
          <span className="w-12 truncate text-[var(--tone-ink-muted)]">qa</span>
          <span className="ml-10 h-2 w-10 rounded-full bg-[var(--tone-success)]" />
        </div>
      </div>
    ),
  },
  {
    slug: "token-meter",
    name: "Token Meter",
    nameZh: "上下文用量计",
    exportName: "ToneTokenMeter",
    category: "ai",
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
    renderThumbnail: () => (
      <ToneTokenMeter usedTokens={48200} maxTokens={128000} model="tone-4.5" />
    ),
  },
  {
    slug: "sources-bar",
    name: "Sources Bar",
    nameZh: "引用来源条",
    exportName: "ToneSourcesBar",
    category: "ai",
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
      <div className="w-44 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px] shadow-[var(--tone-shadow-xs)]">
        <div className="flex items-center gap-1.5 font-mono">
          <span className="rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-0.5 text-[var(--tone-ink)]">
            [1] base-ui.com
          </span>
          <span className="rounded-full border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-1.5 py-0.5 text-[var(--tone-ink-muted)]">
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
    category: "ai",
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
      <div className="w-44 space-y-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-2 text-left text-[10px]">
        <div className="text-[var(--tone-success-ink)]">✓ Scan exports</div>
        <div className="font-medium text-[var(--tone-ink)]">● Generate demos</div>
        <div className="text-[var(--tone-ink-faint)]">○ Typecheck</div>
      </div>
    ),
  },
];
