import * as React from "react";
import {
  CheckSquare,
  GitPullRequest,
  MessageSquare,
  Milestone,
  Square,
  Tag,
  Users,
} from "lucide-react";
import {
  PrimerButton,
  PrimerIcon,
  PrimerLabel,
  PrimerStatePill,
  PrimerThemeWrapper,
  type PrimerLabelTone,
  type PrimerPullStatus,
} from "../primitives";

interface TaskItem {
  id: string;
  textZh: string;
  textEn: string;
  done: boolean;
}

interface ReactionState {
  emoji: string;
  count: number;
  active: boolean;
}

interface ThreadComment {
  id: string;
  author: string;
  roleZh: string;
  roleEn: string;
  timeZh: string;
  timeEn: string;
  bodyZh: string;
  bodyEn: string;
  reactions: ReactionState[];
}

const INITIAL_TASKS: TaskItem[] = [
  {
    id: "t1",
    textZh: "启用 QUIC 0-RTT 连接复用并缓存边缘节点 TLS 会话票据",
    textEn: "Enable QUIC 0-RTT connection pooling with edge TLS session ticket reuse",
    done: true,
  },
  {
    id: "t2",
    textZh: "在 isolate 预热池中将冷启动 P95 延迟从 38ms 压降至 12ms 以内",
    textEn: "Lower isolate warm-pool cold start P95 latency from 38ms to under 12ms",
    done: true,
  },
  {
    id: "t3",
    textZh: "支持 ReadableStream 零拷贝双向透传与背压信号自动传播",
    textEn: "Support zero-copy ReadableStream passthrough with automatic backpressure propagation",
    done: true,
  },
  {
    id: "t4",
    textZh: "补充 20 个全球边缘 PoP 节点的混沌故障注入回归测试",
    textEn: "Add chaos failover regression suite across 20 global edge PoP nodes",
    done: false,
  },
];

const INITIAL_COMMENTS: ThreadComment[] = [
  {
    id: "c1",
    author: "kaito-dev",
    roleZh: "维护者",
    roleEn: "Maintainer",
    timeZh: "2 小时前",
    timeEn: "2 hours ago",
    bodyZh:
      "已在亚太与欧洲金丝雀节点完成压测：开启 `zeroCopyPassthrough: true` 后，64MB 流式响应的峰值堆内存下降了 71%，P99 尾延迟稳定在 14.2ms。",
    bodyEn:
      "Benchmarked on APAC and EU canary PoPs: enabling `zeroCopyPassthrough: true` cut peak heap allocation by 71% on 64MB streams while keeping P99 at 14.2ms.",
    reactions: [
      { emoji: "👍", count: 9, active: true },
      { emoji: "🚀", count: 5, active: false },
      { emoji: "👀", count: 3, active: false },
    ],
  },
  {
    id: "c2",
    author: "sara-infra",
    roleZh: "架构评审",
    roleEn: "Infra Reviewer",
    timeZh: "48 分钟前",
    timeEn: "48 minutes ago",
    bodyZh:
      "建议把 `idleTimeoutMs` 的默认值收紧至 `30_000`，避免低频租户长时间占用上游 HTTP/3 连接槽位。",
    bodyEn:
      "Recommend tightening default `idleTimeoutMs` to `30_000` so low-traffic tenants release idle upstream HTTP/3 slots promptly.",
    reactions: [
      { emoji: "👍", count: 6, active: false },
      { emoji: "❤️", count: 4, active: true },
    ],
  },
];

export default function GitHubPrimerIssueThread({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [issueStatus, setIssueStatus] = React.useState<PrimerPullStatus>("open");
  const [tasks, setTasks] = React.useState<TaskItem[]>(INITIAL_TASKS);
  const [comments, setComments] = React.useState<ThreadComment[]>(INITIAL_COMMENTS);
  const [composerTab, setComposerTab] = React.useState<"write" | "preview">("write");
  const [draft, setDraft] = React.useState("");
  const [selectedLabels, setSelectedLabels] = React.useState<string[]>([
    "performance",
    "edge-runtime",
    "http3",
  ]);

  const completedTasks = tasks.filter((t) => t.done).length;

  const toggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const toggleReaction = (commentId: string, emoji: string) => {
    setComments((prev) =>
      prev.map((c) => {
        if (c.id !== commentId) return c;
        return {
          ...c,
          reactions: c.reactions.map((r) =>
            r.emoji === emoji
              ? {
                  ...r,
                  active: !r.active,
                  count: r.active ? r.count - 1 : r.count + 1,
                }
              : r
          ),
        };
      })
    );
  };

  const postComment = () => {
    const body = draft.trim();
    if (!body) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: "you",
        roleZh: "协作者",
        roleEn: "Collaborator",
        timeZh: "刚刚",
        timeEn: "just now",
        bodyZh: body,
        bodyEn: body,
        reactions: [
          { emoji: "👍", count: 1, active: true },
          { emoji: "🚀", count: 0, active: false },
        ],
      },
    ]);
    setDraft("");
    setComposerTab("write");
  };

  const allLabels: { name: string; tone: PrimerLabelTone }[] = [
    { name: "performance", tone: "purple" },
    { name: "edge-runtime", tone: "blue" },
    { name: "http3", tone: "green" },
    { name: "streaming", tone: "amber" },
    { name: "priority:high", tone: "red" },
  ];

  const toggleLabel = (name: string) => {
    setSelectedLabels((prev) =>
      prev.includes(name) ? prev.filter((l) => l !== name) : [...prev, name]
    );
  };

  return (
    <PrimerThemeWrapper className="px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Issue Header */}
        <div
          style={{ borderColor: "var(--prm-border)" }}
          className="space-y-3 border-b pb-4"
        >
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-start">
            <div className="min-w-0 space-y-2">
              <h1
                style={{ fontFamily: "var(--prm-font-display)" }}
                className="text-xl font-semibold tracking-[-0.015em] text-[var(--prm-fg-strong)] sm:text-2xl"
              >
                {isZh
                  ? "降低跨区域冷启动延迟并支持流式 Body 零拷贝透传"
                  : "Reduce cross-region cold start latency with zero-copy stream passthrough"}
                <span className="ml-2 font-normal text-[var(--prm-fg-muted)]">
                  #1428
                </span>
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--prm-fg-muted)]">
                <PrimerStatePill status={issueStatus} locale={locale} />
                <span className="font-semibold text-[var(--prm-fg)]">@maya-chen</span>
                <span>
                  {isZh
                    ? `创建于 3 小时前 · ${comments.length} 条评论 · ${completedTasks}/${tasks.length} 项任务完成`
                    : `opened this issue 3 hours ago · ${comments.length} comments · ${completedTasks} of ${tasks.length} tasks`}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Discussion + Label Sidebar */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left Timeline */}
          <main className="min-w-0 space-y-5 lg:col-span-8">
            {/* Opening Markdown Issue Card */}
            <article
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 overflow-hidden rounded-[6px] border"
            >
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5 text-xs"
              >
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[var(--prm-fg-strong)]">
                    @maya-chen
                  </span>
                  <span className="text-[var(--prm-fg-muted)]">
                    {isZh ? "评论于 3 小时前" : "commented 3 hours ago"}
                  </span>
                </div>
                <PrimerLabel tone="blue">Author</PrimerLabel>
              </div>

              <div className="space-y-4 p-4 text-[13.5px] leading-relaxed">
                <p className="text-[var(--prm-fg)]">
                  {isZh
                    ? "为了把全球边缘节点的冷启动 P95 压进 12ms 预算内，计划在运行时网关中启用 QUIC 0-RTT 连接池与流式 Body 透传配置："
                    : "To hold global edge cold-start P95 under 12ms, we plan to enable QUIC 0-RTT connection pooling and zero-copy stream passthrough in the runtime gateway:"}
                </p>

                <pre
                  style={{
                    backgroundColor: "var(--prm-bg-subtle)",
                    borderColor: "var(--prm-border)",
                    color: "var(--prm-fg)",
                    fontFamily: "var(--prm-font-mono)",
                  }}
                  className="max-w-full overflow-x-auto rounded-[6px] border p-3 text-xs leading-relaxed"
                >
                  <code>{`export const edgeGatewayConfig = {
  transport: "quic-0rtt",
  zeroCopyPassthrough: true,
  idleTimeoutMs: 30_000,
  warmIsolatePoolSize: 64,
};`}</code>
                </pre>

                {/* Interactive Markdown Task List */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs font-semibold text-[var(--prm-fg-strong)]">
                    <span>{isZh ? "交付检查清单" : "Acceptance Checklist"}</span>
                    <span className="prm-tabular text-[var(--prm-fg-muted)]">
                      {completedTasks}/{tasks.length}
                    </span>
                  </div>
                  <div className="space-y-1.5">
                    {tasks.map((task) => (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleTask(task.id)}
                        className="prm-row prm-focus flex w-full cursor-pointer items-start gap-2 rounded-[6px] px-2 py-1.5 text-left text-[13px]"
                      >
                        <PrimerIcon
                          icon={task.done ? CheckSquare : Square}
                          size="sm"
                          className={`mt-0.5 ${
                            task.done
                              ? "text-[var(--prm-blue-fg)]"
                              : "text-[var(--prm-fg-muted)]"
                          }`}
                        />
                        <span
                          className={
                            task.done
                              ? "text-[var(--prm-fg-muted)] line-through"
                              : "text-[var(--prm-fg)]"
                          }
                        >
                          {isZh ? task.textZh : task.textEn}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </article>

            {/* Timeline Replies with Emoji Reactions */}
            {comments.map((comment) => (
              <article
                key={comment.id}
                style={{
                  backgroundColor: "var(--prm-bg)",
                  borderColor: "var(--prm-border)",
                }}
                className="prm-reveal min-w-0 overflow-hidden rounded-[6px] border"
              >
                <div
                  style={{
                    backgroundColor: "var(--prm-bg-subtle)",
                    borderColor: "var(--prm-border)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-[var(--prm-fg-strong)]">
                      @{comment.author}
                    </span>
                    <span className="text-[var(--prm-fg-muted)]">
                      {isZh ? comment.timeZh : comment.timeEn}
                    </span>
                  </div>
                  <PrimerLabel tone="neutral">
                    {isZh ? comment.roleZh : comment.roleEn}
                  </PrimerLabel>
                </div>

                <div className="space-y-3 p-4">
                  <p className="text-[13.5px] leading-relaxed text-[var(--prm-fg)]">
                    {isZh ? comment.bodyZh : comment.bodyEn}
                  </p>
                  <div className="flex flex-wrap items-center gap-1.5">
                    {comment.reactions.map((rx) => (
                      <button
                        key={rx.emoji}
                        type="button"
                        onClick={() => toggleReaction(comment.id, rx.emoji)}
                        style={{
                          backgroundColor: rx.active
                            ? "var(--prm-blue-muted)"
                            : "var(--prm-bg-subtle)",
                          borderColor: rx.active
                            ? "var(--prm-blue-fg)"
                            : "var(--prm-border)",
                          color: rx.active
                            ? "var(--prm-blue-fg)"
                            : "var(--prm-fg-muted)",
                        }}
                        className="prm-btn prm-focus prm-tabular inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-0.5 text-xs font-medium"
                      >
                        <span>{rx.emoji}</span>
                        <span>{rx.count}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </article>
            ))}

            {/* Write / Preview Markdown Composer */}
            <div
              style={{
                backgroundColor: "var(--prm-bg)",
                borderColor: "var(--prm-border)",
              }}
              className="min-w-0 overflow-hidden rounded-[6px] border"
            >
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex items-center gap-1 border-b px-3 pt-2"
              >
                {(["write", "preview"] as const).map((mode) => {
                  const active = composerTab === mode;
                  return (
                    <button
                      key={mode}
                      type="button"
                      onClick={() => setComposerTab(mode)}
                      style={{
                        backgroundColor: active ? "var(--prm-bg)" : "transparent",
                        borderColor: active ? "var(--prm-border)" : "transparent",
                        color: active ? "var(--prm-fg-strong)" : "var(--prm-fg-muted)",
                      }}
                      className="prm-focus -mb-px cursor-pointer rounded-t-[6px] border border-b-0 px-3 py-1.5 text-xs font-medium"
                    >
                      {mode === "write"
                        ? isZh
                          ? "编写 Write"
                          : "Write"
                        : isZh
                          ? "预览 Preview"
                          : "Preview"}
                    </button>
                  );
                })}
              </div>

              <div className="space-y-3 p-3.5">
                {composerTab === "write" ? (
                  <textarea
                    rows={3}
                    value={draft}
                    onChange={(e) => setDraft(e.target.value)}
                    placeholder={
                      isZh
                        ? "使用 Markdown 留下评审意见…"
                        : "Leave a comment using Markdown..."
                    }
                    style={{
                      backgroundColor: "var(--prm-bg-subtle)",
                      borderColor: "var(--prm-border)",
                      color: "var(--prm-fg)",
                    }}
                    className="prm-focus block w-full resize-none rounded-[6px] border p-2.5 text-[13px] leading-relaxed"
                  />
                ) : (
                  <div
                    style={{
                      backgroundColor: "var(--prm-bg-subtle)",
                      borderColor: "var(--prm-border)",
                    }}
                    className="min-h-[82px] rounded-[6px] border p-3 text-[13px] text-[var(--prm-fg)]"
                  >
                    {draft.trim() ||
                      (isZh ? "暂无预览内容" : "Nothing to preview")}
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[11.5px] text-[var(--prm-fg-muted)]">
                    {isZh ? "支持 GitHub Flavored Markdown" : "Markdown supported"}
                  </span>
                  <div className="flex flex-wrap items-center gap-2">
                    <PrimerButton
                      variant="default"
                      size="md"
                      onClick={() =>
                        setIssueStatus((s) => (s === "open" ? "closed" : "open"))
                      }
                    >
                      {issueStatus === "open"
                        ? isZh
                          ? "关闭 Issue"
                          : "Close issue"
                        : isZh
                          ? "重新打开 Issue"
                          : "Reopen issue"}
                    </PrimerButton>
                    <PrimerButton
                      variant="primary"
                      size="md"
                      disabled={!draft.trim()}
                      onClick={postComment}
                    >
                      <PrimerIcon icon={MessageSquare} size="xs" />
                      <span>{isZh ? "发表评论" : "Comment"}</span>
                    </PrimerButton>
                  </div>
                </div>
              </div>
            </div>
          </main>

          {/* Right Label & Metadata Sidebar */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            {/* Assignees */}
            <div
              style={{ borderColor: "var(--prm-border)" }}
              className="space-y-2 border-b pb-4"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--prm-fg-muted)]">
                <PrimerIcon icon={Users} size="xs" />
                <span>{isZh ? "负责人 Assignees" : "Assignees"}</span>
              </div>
              <div className="space-y-1.5 text-xs font-medium text-[var(--prm-fg-strong)]">
                <div>@maya-chen</div>
                <div>@kaito-dev</div>
              </div>
            </div>

            {/* Interactive Labels */}
            <div
              style={{ borderColor: "var(--prm-border)" }}
              className="space-y-2.5 border-b pb-4"
            >
              <div className="flex items-center justify-between text-xs font-semibold text-[var(--prm-fg-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <PrimerIcon icon={Tag} size="xs" />
                  <span>{isZh ? "标签 Labels (点击切换)" : "Labels (click to toggle)"}</span>
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {allLabels.map((lbl) => {
                  const active = selectedLabels.includes(lbl.name);
                  return (
                    <button
                      key={lbl.name}
                      type="button"
                      onClick={() => toggleLabel(lbl.name)}
                      className={`prm-focus cursor-pointer rounded-full transition-opacity ${
                        active ? "opacity-100" : "opacity-40 hover:opacity-75"
                      }`}
                    >
                      <PrimerLabel tone={lbl.tone}>{lbl.name}</PrimerLabel>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Milestone Progress */}
            <div
              style={{ borderColor: "var(--prm-border)" }}
              className="space-y-2 border-b pb-4"
            >
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--prm-fg-muted)]">
                <PrimerIcon icon={Milestone} size="xs" />
                <span>{isZh ? "里程碑 Milestone" : "Milestone"}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs font-semibold text-[var(--prm-fg-strong)]">
                  <span>v2.4 Edge Runtime</span>
                  <span className="prm-tabular text-[var(--prm-fg-muted)]">
                    {Math.round((completedTasks / tasks.length) * 100)}%
                  </span>
                </div>
                <div
                  style={{ backgroundColor: "var(--prm-bg-subtle)" }}
                  className="h-2 w-full overflow-hidden rounded-full"
                >
                  <div
                    style={{
                      backgroundColor: "var(--prm-green)",
                      width: `${Math.round((completedTasks / tasks.length) * 100)}%`,
                    }}
                    className="h-full transition-all duration-150"
                  />
                </div>
              </div>
            </div>

            {/* Linked Pull Request */}
            <div className="space-y-2">
              <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--prm-fg-muted)]">
                <PrimerIcon icon={GitPullRequest} size="xs" />
                <span>{isZh ? "关联 PR Development" : "Development"}</span>
              </div>
              <div
                style={{
                  backgroundColor: "var(--prm-bg-subtle)",
                  borderColor: "var(--prm-border)",
                }}
                className="flex items-center justify-between gap-2 rounded-[6px] border px-3 py-2 text-xs"
              >
                <span className="truncate font-medium text-[var(--prm-blue-fg)]">
                  #1429 stream-diff
                </span>
                <PrimerLabel tone="green">Open</PrimerLabel>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </PrimerThemeWrapper>
  );
}
