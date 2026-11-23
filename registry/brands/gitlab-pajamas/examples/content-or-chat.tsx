import {
  CheckCircle2,
  GitBranch,
  GitMerge,
  MessageSquare,
  Play,
  RefreshCw,
  ShieldCheck,
} from "lucide-react";
import * as React from "react";
import {
  ForgeFlowMark,
  GlpButton,
  GlpCard,
  GlpIcon,
  GlpPipelineChain,
  GlpScopedLabel,
  type GlpStageNode,
  GlpStatusPill,
  GlpWeightBadge,
} from "../primitives";

interface ReviewThread {
  id: string;
  author: string;
  role: string;
  file: string;
  body: { zh: string; en: string };
  resolved: boolean;
}

const INITIAL_MR_STAGES: GlpStageNode[] = [
  { id: "build", name: "Build", status: "passed", duration: "1m 04s", job: "build:linux-arm64" },
  { id: "unit", name: "Test", status: "passed", duration: "2m 11s", job: "jest:unit-suite" },
  { id: "sast", name: "SAST", status: "passed", duration: "0m 52s", job: "sec:sast-policy" },
  { id: "e2e", name: "Staging", status: "failed", duration: "1m 18s", job: "e2e:canary-probe" },
  { id: "prod", name: "Deploy", status: "manual", duration: "—", job: "deploy:prod-eu" },
];

const INITIAL_THREADS: ReviewThread[] = [
  {
    id: "th-1",
    author: "h.chen",
    role: "Code Owner",
    file: "runner/pool/warm_queue.go:142",
    body: {
      zh: "请确保预热池在优雅停机时释放未认领的 Pod 租约，避免跨命名空间残留。",
      en: "Ensure the warm pool releases unclaimed pod leases on SIGTERM so nothing leaks across namespaces.",
    },
    resolved: true,
  },
  {
    id: "th-2",
    author: "s.kumar",
    role: "AppSec",
    file: ".forge-ci.yml:48",
    body: {
      zh: "SAST 规则集已升级至 v4.2，Staging 探针超时重跑通过即可满足自动合并条件。",
      en: "SAST ruleset v4.2 is clean. Once the flaky staging probe is retried green, merge policy is satisfied.",
    },
    resolved: false,
  },
];

export default function GitLabPajamasContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [stages, setStages] = React.useState<GlpStageNode[]>(INITIAL_MR_STAGES);
  const [selectedStageId, setSelectedStageId] = React.useState("e2e");
  const [approvedByMe, setApprovedByMe] = React.useState(false);
  const [merged, setMerged] = React.useState(false);
  const [retrying, setRetrying] = React.useState(false);
  const [threads, setThreads] = React.useState<ReviewThread[]>(INITIAL_THREADS);
  const [replyDraft, setReplyDraft] = React.useState("");

  const approvalCount = approvedByMe ? 2 : 1;
  const pipelineFailed = stages.some((s) => s.status === "failed");
  const unresolvedCount = threads.filter((t) => !t.resolved).length;
  const canMerge = approvalCount >= 2 && !pipelineFailed && unresolvedCount === 0 && !merged;

  const selectedStage = stages.find((s) => s.id === selectedStageId) ?? stages[0];

  const handleRetryFailed = () => {
    setRetrying(true);
    window.setTimeout(() => {
      setStages((prev) =>
        prev.map((st) => (st.id === "e2e" ? { ...st, status: "passed", duration: "1m 06s" } : st))
      );
      setRetrying(false);
    }, 420);
  };

  const handleRunManual = () => {
    setStages((prev) =>
      prev.map((st) => (st.id === "prod" ? { ...st, status: "passed", duration: "0m 49s" } : st))
    );
  };

  const toggleResolve = (id: string) => {
    setThreads((prev) => prev.map((t) => (t.id === id ? { ...t, resolved: !t.resolved } : t)));
  };

  const addReply = (e: React.FormEvent) => {
    e.preventDefault();
    const text = replyDraft.trim();
    if (!text) return;
    setThreads((prev) => [
      ...prev,
      {
        id: `th-${prev.length + 1}`,
        author: "you",
        role: "Maintainer",
        file: "MR !1842",
        body: { zh: text, en: text },
        resolved: true,
      },
    ]);
    setReplyDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--glp-bg-canvas)",
        color: "var(--glp-ink)",
        fontFamily: "var(--glp-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        {/* MR Header */}
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <ForgeFlowMark className="h-5 w-5" />
            <GlpStatusPill
              status={merged ? "indigo" : "passed"}
              label={merged ? (isZh ? "已合并 Merged" : "Merged") : isZh ? "开启中 Open" : "Open"}
            />
            <span
              style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-indigo-ink)" }}
              className="text-xs font-bold"
            >
              !1842
            </span>
            <GlpWeightBadge weight={5} />
            <GlpScopedLabel scope="workflow" value="in review" tone="indigo" />
          </div>
          <h1 className="text-lg font-bold tracking-[-0.02em] sm:text-xl">
            {isZh
              ? "为 K8s Runner 弹性池新增冷启动预热队列"
              : "Add warm-pool pre-allocation for Kubernetes autoscaling runners"}
          </h1>
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <GlpIcon icon={GitBranch} size="xs" className="text-[var(--glp-ink-muted)]" />
            <code
              style={{
                backgroundColor: "var(--glp-bg-subtle)",
                borderRadius: "var(--glp-radius-sm)",
                fontFamily: "var(--glp-font-mono)",
              }}
              className="px-1.5 py-0.5 text-[11px]"
            >
              feat/runner-warm-pool
            </code>
            <span style={{ color: "var(--glp-ink-muted)" }}>→</span>
            <code
              style={{
                backgroundColor: "var(--glp-bg-subtle)",
                borderRadius: "var(--glp-radius-sm)",
                fontFamily: "var(--glp-font-mono)",
              }}
              className="px-1.5 py-0.5 text-[11px]"
            >
              main
            </code>
            <span
              style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-passed-ink)" }}
              className="glp-tabular font-semibold"
            >
              +184
            </span>
            <span
              style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-failed-ink)" }}
              className="glp-tabular font-semibold"
            >
              −42
            </span>
          </div>
        </header>

        {/* Connected CI/CD Pipeline Widget */}
        <GlpCard
          header={
            <div className="flex flex-wrap items-center gap-2">
              <span>{isZh ? "流水线 #904218" : "Pipeline #904218"}</span>
              <GlpStatusPill status={pipelineFailed ? "failed" : "passed"} compact />
            </div>
          }
          actions={
            <div className="flex flex-wrap items-center gap-1.5">
              {pipelineFailed ? (
                <GlpButton
                  variant="default"
                  size="sm"
                  loading={retrying}
                  onClick={handleRetryFailed}
                >
                  <GlpIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "重试失败阶段" : "Retry failed"}</span>
                </GlpButton>
              ) : (
                <GlpButton variant="dashed" size="sm" onClick={handleRunManual}>
                  <GlpIcon icon={Play} size="xs" />
                  <span>{isZh ? "执行手动部署" : "Run manual job"}</span>
                </GlpButton>
              )}
            </div>
          }
          bodyClassName="space-y-3 p-4"
        >
          <div className="overflow-x-auto py-1">
            <GlpPipelineChain
              stages={stages}
              selectedId={selectedStage.id}
              onSelect={(st) => setSelectedStageId(st.id)}
            />
          </div>
          <div
            style={{
              backgroundColor: "var(--glp-bg-code)",
              borderColor: "var(--glp-border)",
              borderRadius: "var(--glp-radius-sm)",
              fontFamily: "var(--glp-font-mono)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-[11px]"
          >
            <span>
              {selectedStage.name}: <strong>{selectedStage.job}</strong>
            </span>
            <span style={{ color: "var(--glp-ink-muted)" }} className="glp-tabular">
              {selectedStage.duration}
            </span>
          </div>
        </GlpCard>

        {/* Merge Request Approval Widget */}
        <GlpCard
          elevated
          header={
            <div className="flex flex-wrap items-center gap-2">
              <GlpIcon icon={ShieldCheck} size="sm" className="text-[var(--glp-indigo-ink)]" />
              <span>{isZh ? "Merge Request 审批与合并门禁" : "Merge Request Approval Widget"}</span>
            </div>
          }
          actions={
            <GlpStatusPill
              status={approvalCount >= 2 ? "passed" : "warning"}
              label={`${approvalCount}/2 ${isZh ? "已批准" : "Approvals"}`}
              compact
            />
          }
          bodyClassName="space-y-3.5 p-4"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="space-y-1">
              <div className="text-xs font-semibold">
                {merged
                  ? isZh
                    ? "变更已合入 main 分支（提交 84a9c2f）。"
                    : "Changes merged into main (commit 84a9c2f)."
                  : approvalCount >= 2
                    ? isZh
                      ? "已满足 Code Owners 与 AppSec 双重审批要求。"
                      : "All required Code Owner & AppSec approval rules are satisfied."
                    : isZh
                      ? "还需要 1 位 Maintainer 批准方可解锁合并按钮。"
                      : "Requires 1 additional Maintainer approval before merging."}
              </div>
              <div style={{ color: "var(--glp-ink-muted)" }} className="text-[11px]">
                {isZh
                  ? `未解决讨论：${unresolvedCount} · 失败阶段：${pipelineFailed ? 1 : 0} · SAST 漏洞：0`
                  : `Unresolved threads: ${unresolvedCount} · Failed stages: ${pipelineFailed ? 1 : 0} · SAST findings: 0`}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GlpButton
                variant={approvedByMe ? "default" : "indigo"}
                size="sm"
                disabled={merged}
                onClick={() => setApprovedByMe((v) => !v)}
              >
                <GlpIcon icon={CheckCircle2} size="xs" />
                <span>
                  {approvedByMe
                    ? isZh
                      ? "撤销我的批准"
                      : "Revoke approval"
                    : isZh
                      ? "批准此 MR"
                      : "Approve"}
                </span>
              </GlpButton>
              <GlpButton
                variant="confirm"
                size="sm"
                disabled={!canMerge}
                onClick={() => setMerged(true)}
              >
                <GlpIcon icon={GitMerge} size="xs" />
                <span>{merged ? (isZh ? "已合并" : "Merged") : isZh ? "立即合并" : "Merge"}</span>
              </GlpButton>
            </div>
          </div>
        </GlpCard>

        {/* Review Discussion Threads */}
        <GlpCard
          header={
            <div className="flex items-center gap-2">
              <GlpIcon icon={MessageSquare} size="sm" />
              <span>{isZh ? "代码评审讨论线程" : "Code Review Threads"}</span>
            </div>
          }
          actions={
            <GlpStatusPill
              status={unresolvedCount === 0 ? "passed" : "orange"}
              label={
                unresolvedCount === 0
                  ? isZh
                    ? "全部已解决"
                    : "All resolved"
                  : isZh
                    ? `${unresolvedCount} 条待解决`
                    : `${unresolvedCount} unresolved`
              }
              compact
            />
          }
          bodyClassName="divide-y divide-[var(--glp-border)] p-0"
        >
          {threads.map((th) => (
            <div key={th.id} className="space-y-2 px-4 py-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="font-bold">@{th.author}</span>
                  <GlpStatusPill status="indigo" label={th.role} compact />
                  <code
                    style={{ fontFamily: "var(--glp-font-mono)", color: "var(--glp-ink-muted)" }}
                    className="text-[10px]"
                  >
                    {th.file}
                  </code>
                </div>
                <GlpButton variant="default" size="sm" onClick={() => toggleResolve(th.id)}>
                  <span>
                    {th.resolved
                      ? isZh
                        ? "重新打开"
                        : "Reopen"
                      : isZh
                        ? "标记已解决"
                        : "Resolve thread"}
                  </span>
                </GlpButton>
              </div>
              <p
                style={{
                  color: th.resolved ? "var(--glp-ink-muted)" : "var(--glp-ink)",
                }}
                className="text-xs leading-relaxed"
              >
                {isZh ? th.body.zh : th.body.en}
              </p>
            </div>
          ))}

          <form onSubmit={addReply} className="flex flex-col gap-2 p-4 sm:flex-row">
            <input
              type="text"
              value={replyDraft}
              onChange={(e) => setReplyDraft(e.target.value)}
              placeholder={
                isZh ? "输入代码评审说明或部署备注..." : "Write a review comment or release note..."
              }
              aria-label={isZh ? "评审评论" : "Review comment"}
              style={{
                backgroundColor: "var(--glp-bg-surface)",
                borderColor: "var(--glp-border-strong)",
                borderRadius: "var(--glp-radius-sm)",
                color: "var(--glp-ink)",
              }}
              className="glp-input-shell min-w-0 flex-1 border px-3 py-1.5 text-xs outline-none"
            />
            <GlpButton type="submit" variant="confirm" size="sm">
              <span>{isZh ? "发表评论" : "Comment"}</span>
            </GlpButton>
          </form>
        </GlpCard>
      </div>
    </div>
  );
}
