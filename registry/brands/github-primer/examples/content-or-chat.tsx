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
  PrimerThemeSwitcher,
  PrimerThemeWrapper,
  type PrimerLabelTone,
  type PrimerPullStatus,
  type PrimerSubTheme,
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
    textZh: "为 Dark Default (#0d1117) 与 Dark Dimmed (#22272e) 校准 Diff 槽位透明度",
    textEn: "Calibrate DiffBlob gutter alpha for Dark Default (#0d1117) and Dimmed (#22272e)",
    done: true,
  },
  {
    id: "t2",
    textZh: "在 Dark High Contrast (#0a0c10) 下将边框对比提升至 #7a828e",
    textEn: "Raise structural border luminance to #7a828e in Dark High Contrast (#0a0c10)",
    done: true,
  },
  {
    id: "t3",
    textZh: "验证 Unified 与 Split 视图在 390px 窄屏下的零横向溢出",
    textEn: "Verify zero horizontal overflow in Unified and Split diff views at 390px",
    done: true,
  },
  {
    id: "t4",
    textZh: "同步键盘焦点环 2px solid --prm-focus 至所有表单控件",
    textEn: "Roll out 2px solid --prm-focus rings across all repository form controls",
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
      "已在本地跑完四套主题的对比度检查，Dark High Contrast 下删除行文字从 `#f85149` 提亮至 `#ffb8b6` 后，对比度达到 9.2:1（AAA）。",
    bodyEn:
      "Ran WCAG checks across all 4 themes — lifting deletion text to `#ffb8b6` in Dark High Contrast brings contrast to 9.2:1 (AAA).",
    reactions: [
      { emoji: "👍", count: 9, active: true },
      { emoji: "🚀", count: 5, active: false },
      { emoji: "👀", count: 3, active: false },
    ],
  },
  {
    id: "c2",
    author: "sara-a11y",
    roleZh: "无障碍评审",
    roleEn: "A11y Reviewer",
    timeZh: "48 分钟前",
    timeEn: "48 minutes ago",
    bodyZh:
      "建议在行内评审回复框保留 `border-radius: 6px`，不要混入圆润气泡，这样可以与主 Diff 容器视觉完全统一。",
    bodyEn:
      "Keep the inline review box strictly at `border-radius: 6px` so it nests seamlessly inside the diff container.",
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
  const [subTheme, setSubTheme] = React.useState<PrimerSubTheme>("auto");
  const [issueStatus, setIssueStatus] = React.useState<PrimerPullStatus>("open");
  const [tasks, setTasks] = React.useState<TaskItem[]>(INITIAL_TASKS);
  const [comments, setComments] = React.useState<ThreadComment[]>(INITIAL_COMMENTS);
  const [composerTab, setComposerTab] = React.useState<"write" | "preview">("write");
  const [draft, setDraft] = React.useState("");
  const [selectedLabels, setSelectedLabels] = React.useState<string[]>([
    "accessibility",
    "primer-tokens",
    "dark-hc",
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
    { name: "accessibility", tone: "purple" },
    { name: "primer-tokens", tone: "blue" },
    { name: "dark-hc", tone: "green" },
    { name: "diff-engine", tone: "amber" },
    { name: "priority:high", tone: "red" },
  ];

  const toggleLabel = (name: string) => {
    setSelectedLabels((prev) =>
      prev.includes(name) ? prev.filter((l) => l !== name) : [...prev, name]
    );
  };

  return (
    <PrimerThemeWrapper theme={subTheme} className="px-4 py-6 sm:px-6 lg:px-8">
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
                  ? "为 DiffBlob 行号槽补充 Dark High Contrast (#0a0c10) 令牌"
                  : "Add Dark High Contrast (#0a0c10) border tokens to DiffBlob gutters"}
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

            <div className="shrink-0">
              <PrimerThemeSwitcher
                value={subTheme}
                onChange={setSubTheme}
                locale={locale}
              />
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
                    ? "为了满足 WCAG AAA 级无障碍评审需求，我们需要在三档暗色主题切换时自动增强 Diff 槽位与焦点环对比度："
                    : "To guarantee WCAG AAA code-review contrast across all three dark themes, DiffBlob gutters and keyboard focus outlines should adapt cleanly via Primer tokens:"}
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
                  <code>{`.prm-theme-dark-hc {
  --prm-bg: #0a0c10;
  --prm-border: #7a828e;
  --prm-diff-add-gutter: rgba(43, 216, 83, 0.42);
  --prm-diff-del-gutter: rgba(255, 106, 105, 0.42);
}`}</code>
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
                  <span>v2.4 Primer Parity</span>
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
