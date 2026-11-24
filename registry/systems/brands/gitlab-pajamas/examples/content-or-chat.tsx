import {
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  GitBranch,
  GitMerge,
  MessageSquare,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  GlBadge,
  GlBreadcrumb,
  GlButton,
  GlCard,
  GlLabel,
  GlPipelineMiniGraph,
  GlWeightBadge,
  GlpIcon,
  TanukiPrismMark,
  type GlpStageNode,
} from "../primitives";

interface ReviewComment {
  id: string;
  author: string;
  role: string;
  timestamp: string;
  body: { zh: string; en: string };
}

interface DiffThread {
  id: string;
  file: string;
  line: number;
  resolved: boolean;
  diffLines: Array<{ type: "ctx" | "add" | "del"; code: string }>;
  comments: ReviewComment[];
}

const MR_PIPELINE: GlpStageNode[] = [
  { id: "lint", name: "Lint", status: "passed", duration: "0m 28s", job: "golangci-lint" },
  { id: "test", name: "Test", status: "passed", duration: "1m 42s", job: "go:test-race" },
  { id: "sast", name: "SAST", status: "passed", duration: "0m 51s", job: "semgrep:sast-v4" },
  { id: "pkg", name: "Package", status: "passed", duration: "0m 39s", job: "kaniko:build-oci" },
  { id: "stage", name: "Staging", status: "passed", duration: "1m 04s", job: "helm:rollout-stage" },
];

const INITIAL_THREADS: DiffThread[] = [
  {
    id: "thread-1",
    file: "pkg/tls/rotator.go",
    line: 88,
    resolved: false,
    diffLines: [
      { type: "ctx", code: "func (r *CertRotator) Reload(ctx context.Context) error {" },
      { type: "del", code: "-  cert, err := tls.LoadX509KeyPair(r.certPath, r.keyPath)" },
      { type: "add", code: "+  cert, err := r.loadVerifiedLeaf(ctx, r.certPath, r.keyPath)" },
      { type: "add", code: "+  r.mu.Lock(); r.current = cert; r.mu.Unlock()" },
    ],
    comments: [
      {
        id: "c1",
        author: "h.chen",
        role: "Code Owner",
        timestamp: "12m ago",
        body: {
          zh: "建议使用 atomic.Pointer[tls.Certificate] 替代读写锁，避免高并发握手路径出现锁竞争。",
          en: "Consider swapping sync.RWMutex for atomic.Pointer[tls.Certificate] so hot TLS handshakes stay lock-free.",
        },
      },
      {
        id: "c2",
        author: "lin.zhou",
        role: "Author",
        timestamp: "5m ago",
        body: {
          zh: "已采纳，已补充基准测试验证 80k req/s 握手下零锁竞争。",
          en: "Adopted—added a benchmark verifying zero contention at 80k handshakes/sec.",
        },
      },
    ],
  },
];

export default function GitLabPajamasContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [approvedByMe, setApprovedByMe] = React.useState(true);
  const [merged, setMerged] = React.useState(false);
  const [sastExpanded, setSastExpanded] = React.useState(true);
  const [sastDismissed, setSastDismissed] = React.useState(false);
  const [threads, setThreads] = React.useState<DiffThread[]>(INITIAL_THREADS);
  const [replyDraft, setReplyDraft] = React.useState("");

  const approvalCount = approvedByMe ? 2 : 1;
  const unresolvedCount = threads.filter((t) => !t.resolved).length;
  const canMerge = approvalCount >= 2 && unresolvedCount === 0 && !merged;

  const toggleResolve = (threadId: string) => {
    setThreads((prev) =>
      prev.map((t) => (t.id === threadId ? { ...t, resolved: !t.resolved } : t))
    );
  };

  const handleReply = (e: React.FormEvent, threadId: string) => {
    e.preventDefault();
    const text = replyDraft.trim();
    if (!text) return;
    setThreads((prev) =>
      prev.map((t) =>
        t.id === threadId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: `c-${Date.now()}`,
                  author: "you",
                  role: "Maintainer",
                  timestamp: isZh ? "刚刚" : "just now",
                  body: { zh: text, en: text },
                },
              ],
            }
          : t
      )
    );
    setReplyDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Project Breadcrumb Bar */}
      <div
        style={{
          backgroundColor: "var(--glp-bg-surface)",
          borderColor: "var(--glp-border)",
        }}
        className="border-b px-4 py-2.5 sm:px-6 lg:px-8"
      >
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TanukiPrismMark className="h-5 w-5" />
            <GlBreadcrumb
              items={[
                { label: "acme-cloud" },
                { label: "edge-gateway" },
                { label: isZh ? "合并请求" : "Merge requests" },
                { label: "!1842", current: true },
              ]}
            />
          </div>
          <GlWeightBadge weight={8} />
        </div>
      </div>

      <div className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6 lg:px-8">
        {/* Authentic GitLab Merge Request Header */}
        <header className="space-y-2.5">
          <div className="flex flex-wrap items-center gap-2">
            <GlBadge
              status={merged ? "indigo" : "passed"}
              label={merged ? (isZh ? "已合并 Merged" : "Merged") : isZh ? "开启中 Open" : "Open"}
            />
            <span style={{ color: "var(--glp-indigo-ink)" }} className="glp-mono text-xs font-bold">
              !1842
            </span>
            <GlLabel scope="workflow" value="in-review" tone="indigo" />
            <GlLabel scope="security" value="mtls" tone="passed" />
          </div>

          <h1 className="glp-display text-xl font-bold tracking-[-0.025em] sm:text-2xl">
            {isZh
              ? "实现边缘网关零停机 mTLS 客户端证书自动轮换"
              : "feat(tls): zero-downtime mTLS certificate rotation for edge gateway"}
          </h1>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span style={{ color: "var(--glp-ink-secondary)" }}>
              <strong>@lin.zhou</strong> {isZh ? "请求合入" : "requested to merge"}
            </span>
            <span className="inline-flex items-center gap-1">
              <GlpIcon icon={GitBranch} size="xs" className="text-[var(--glp-ink-muted)]" />
              <code
                style={{
                  backgroundColor: "var(--glp-bg-subtle)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="glp-mono px-1.5 py-0.5 text-[11px]"
              >
                feat/mtls-rotation
              </code>
            </span>
            <span style={{ color: "var(--glp-ink-muted)" }}>→</span>
            <code
              style={{
                backgroundColor: "var(--glp-bg-subtle)",
                borderRadius: "var(--glp-radius-sm)",
              }}
              className="glp-mono px-1.5 py-0.5 text-[11px]"
            >
              main
            </code>
            <span
              style={{ color: "var(--glp-passed-ink)" }}
              className="glp-mono glp-tabular font-semibold"
            >
              +164
            </span>
            <span
              style={{ color: "var(--glp-failed-ink)" }}
              className="glp-mono glp-tabular font-semibold"
            >
              −38
            </span>
          </div>
        </header>

        {/* Stacked GitLab Merge Request Widgets */}
        <div
          style={{
            backgroundColor: "var(--glp-bg-surface)",
            borderColor: "var(--glp-border)",
            borderRadius: "var(--glp-radius-md)",
            boxShadow: "var(--glp-shadow-card)",
          }}
          className="divide-y divide-[var(--glp-border)] border"
        >
          {/* Widget 1: Pipeline Passed with Mini Stage Dots */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-center gap-2.5">
              <GlBadge status="passed" compact />
              <div className="min-w-0 text-xs">
                <span className="font-semibold">
                  {isZh ? "流水线 #904218 已通过" : "Pipeline #904218 passed"}
                </span>{" "}
                <span style={{ color: "var(--glp-ink-muted)" }} className="glp-mono text-[11px]">
                  for 84a9c2f · 4m 44s
                </span>
              </div>
            </div>
            <GlPipelineMiniGraph stages={MR_PIPELINE} compact />
          </div>

          {/* Widget 2: Code Owners & Security Approvals (2/2) + Approve/Revoke + Merge */}
          <div className="flex flex-col justify-between gap-3 px-4 py-3.5 sm:flex-row sm:items-center">
            <div className="flex min-w-0 items-start gap-2.5">
              <GlpIcon
                icon={ShieldCheck}
                size="md"
                className={
                  approvalCount >= 2
                    ? "mt-0.5 text-[var(--glp-passed-ink)]"
                    : "mt-0.5 text-[var(--glp-warning-ink)]"
                }
              />
              <div className="min-w-0 space-y-0.5">
                <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                  <span>
                    {merged
                      ? isZh
                        ? "已由 @you 合并至 main (commit 84a9c2f)"
                        : "Merged into main by @you (commit 84a9c2f)"
                      : approvalCount >= 2
                        ? isZh
                          ? "Code Owners 与安全审批已全部满足"
                          : "Ready to merge · Code Owner & AppSec approvals met"
                        : isZh
                          ? "需要 1 名额外 Code Owner 批准后方可合并"
                          : "Requires 1 more Code Owner approval before merge"}
                  </span>
                  <GlBadge
                    status={approvalCount >= 2 ? "passed" : "warning"}
                    label={`${approvalCount}/2`}
                    compact
                  />
                </div>
                <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                  {isZh
                    ? `已批准：@h.chen${approvedByMe ? "、@you" : ""} · 未解决评审线程：${unresolvedCount}`
                    : `Approved by @h.chen${approvedByMe ? ", @you" : ""} · Unresolved threads: ${unresolvedCount}`}
                </div>
              </div>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <GlButton
                variant={approvedByMe ? "default" : "indigo"}
                size="sm"
                disabled={merged}
                onClick={() => setApprovedByMe((v) => !v)}
              >
                <GlpIcon icon={CheckCircle2} size="xs" />
                <span>
                  {approvedByMe
                    ? isZh
                      ? "撤销批准"
                      : "Revoke approval"
                    : isZh
                      ? "批准 MR"
                      : "Approve"}
                </span>
              </GlButton>
              <GlButton
                variant="confirm"
                size="sm"
                disabled={!canMerge}
                onClick={() => setMerged(true)}
              >
                <GlpIcon icon={GitMerge} size="xs" />
                <span>{merged ? (isZh ? "已合并" : "Merged") : isZh ? "立即合并" : "Merge"}</span>
              </GlButton>
            </div>
          </div>

          {/* Widget 3: Expandable SAST Vulnerability Diff Widget */}
          <div className="px-4 py-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => setSastExpanded((v) => !v)}
                className="glp-focus-ring flex cursor-pointer items-center gap-2 rounded text-left text-xs font-semibold"
              >
                <GlpIcon icon={sastExpanded ? ChevronDown : ChevronRight} size="xs" />
                <GlpIcon
                  icon={sastDismissed ? ShieldCheck : ShieldAlert}
                  size="sm"
                  className={
                    sastDismissed ? "text-[var(--glp-passed-ink)]" : "text-[var(--glp-warning-ink)]"
                  }
                />
                <span>
                  {sastDismissed
                    ? isZh
                      ? "SAST 安全扫描：0 项新增漏洞（1 项测试误报已确认忽略）"
                      : "Security scanning: 0 new vulnerabilities (1 test fixture dismissed)"
                    : isZh
                      ? "SAST 安全扫描检测到 1 项中危提示（0 严重 · 0 高危）"
                      : "Security scanning detected 1 medium finding (0 critical · 0 high)"}
                </span>
              </button>
              <GlBadge
                status={sastDismissed ? "passed" : "warning"}
                label={sastDismissed ? "SAST Clean" : "1 Medium"}
                compact
              />
            </div>

            {sastExpanded ? (
              <div
                style={{
                  backgroundColor: "var(--glp-bg-canvas)",
                  borderColor: "var(--glp-border)",
                  borderRadius: "var(--glp-radius-sm)",
                }}
                className="glp-panel-in mt-3 flex flex-col justify-between gap-2.5 border p-3 sm:flex-row sm:items-center"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                    <GlBadge
                      status={sastDismissed ? "neutral" : "warning"}
                      label="CWE-295"
                      compact
                    />
                    <span className="glp-mono text-[11px]">
                      pkg/tls/rotator_test.go:44 — InsecureSkipVerify in local test harness
                    </span>
                  </div>
                  <p style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                    {isZh
                      ? "仅存在于单元测试自签名证书夹具中，生产二进制构建不包含此代码路径。"
                      : "Scoped strictly to self-signed unit test fixture; excluded from production binaries."}
                  </p>
                </div>
                <GlButton variant="default" size="sm" onClick={() => setSastDismissed((d) => !d)}>
                  {sastDismissed
                    ? isZh
                      ? "恢复标记"
                      : "Undo dismiss"
                    : isZh
                      ? "确认为测试误报"
                      : "Dismiss finding"}
                </GlButton>
              </div>
            ) : null}
          </div>
        </div>

        {/* Inline Code Diff Review Thread */}
        {threads.map((thread) => (
          <GlCard
            key={thread.id}
            header={
              <div className="flex flex-wrap items-center gap-2">
                <GlpIcon icon={MessageSquare} size="sm" />
                <span className="glp-mono text-xs">{thread.file}</span>
                <span style={{ color: "var(--glp-ink-muted)" }} className="glp-mono text-[11px]">
                  L{thread.line}
                </span>
              </div>
            }
            actions={
              <GlButton
                variant={thread.resolved ? "default" : "indigo"}
                size="sm"
                onClick={() => toggleResolve(thread.id)}
              >
                <span>
                  {thread.resolved
                    ? isZh
                      ? "重新打开线程"
                      : "Reopen thread"
                    : isZh
                      ? "解决讨论线程"
                      : "Resolve thread"}
                </span>
              </GlButton>
            }
            bodyClassName="p-0"
          >
            {/* Unified Inline Code Diff Preview */}
            <div
              style={{
                backgroundColor: "var(--glp-bg-code)",
                borderColor: "var(--glp-border)",
              }}
              className="overflow-x-auto border-b py-2"
            >
              {thread.diffLines.map((ln, idx) => (
                <div
                  key={idx}
                  style={{
                    backgroundColor:
                      ln.type === "add"
                        ? "var(--glp-passed-soft)"
                        : ln.type === "del"
                          ? "var(--glp-failed-soft)"
                          : "transparent",
                    color:
                      ln.type === "add"
                        ? "var(--glp-passed-ink)"
                        : ln.type === "del"
                          ? "var(--glp-failed-ink)"
                          : "var(--glp-ink-secondary)",
                    fontFamily: "var(--glp-font-mono)",
                  }}
                  className="px-4 py-0.5 text-[11px] whitespace-pre"
                >
                  {ln.code}
                </div>
              ))}
            </div>

            {/* Thread Comments */}
            <div className="divide-y divide-[var(--glp-border)]">
              {thread.comments.map((cm) => (
                <div key={cm.id} className="space-y-1.5 px-4 py-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs">
                    <span className="font-bold">@{cm.author}</span>
                    <GlBadge status="indigo" label={cm.role} compact hideIcon />
                    <span style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                      {cm.timestamp}
                    </span>
                  </div>
                  <p style={{ color: "var(--glp-ink)" }} className="text-xs leading-relaxed">
                    {cm.body[isZh ? "zh" : "en"]}
                  </p>
                </div>
              ))}

              {/* Live Reply Composer */}
              <form
                onSubmit={(e) => handleReply(e, thread.id)}
                className="flex flex-col gap-2 p-4 sm:flex-row"
              >
                <input
                  type="text"
                  value={replyDraft}
                  onChange={(e) => setReplyDraft(e.target.value)}
                  placeholder={isZh ? "回复行内代码评审..." : "Reply to this diff thread..."}
                  aria-label={isZh ? "回复代码评审" : "Reply to code review"}
                  style={{
                    backgroundColor: "var(--glp-bg-surface)",
                    borderColor: "var(--glp-border-strong)",
                    borderRadius: "var(--glp-radius-sm)",
                    color: "var(--glp-ink)",
                  }}
                  className="glp-input-shell min-w-0 flex-1 border px-3 py-1.5 text-xs outline-none"
                />
                <GlButton type="submit" variant="confirm" size="sm">
                  <span>{isZh ? "发表回复" : "Reply"}</span>
                </GlButton>
              </form>
            </div>
          </GlCard>
        ))}
      </div>
    </div>
  );
}
