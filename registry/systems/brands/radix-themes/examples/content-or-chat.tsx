import { CheckCircle2, FileText, GitPullRequest, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  RadixAlert,
  RadixBadge,
  RadixButton,
  RadixCard,
  RadixSegmented,
  ScaleFrameMark,
} from "../primitives";

interface ReviewComment {
  id: string;
  author: string;
  initials: string;
  role: string;
  time: string;
  resolved?: boolean;
  body: { zh: string; en: string };
}

const INITIAL_COMMENTS: ReviewComment[] = [
  {
    id: "c1",
    author: "Claire Lin",
    initials: "CL",
    role: "Staff Engineer",
    time: "14m ago",
    resolved: true,
    body: {
      zh: "欧盟区域计量聚合器已通过幂等键压测，重复事件去重延迟控制在 1.4ms 以内。",
      en: "EU metering aggregator passed idempotency load testing; duplicate event dedupe stays under 1.4ms.",
    },
  },
  {
    id: "c2",
    author: "Marcus Weber",
    initials: "MW",
    role: "Billing Lead",
    time: "6m ago",
    body: {
      zh: "建议在账单周期结束前 24 小时触发预结账快照，方便客户提前核对超额阶梯费用。",
      en: "Recommend emitting a pre-close invoice snapshot 24h before cycle end so teams can verify overage tiers early.",
    },
  },
];

export default function RadixThemesContentOrChatExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<"spec" | "rollout" | "api">("spec");
  const [approved, setApproved] = React.useState(false);
  const [comments, setComments] = React.useState<ReviewComment[]>(INITIAL_COMMENTS);
  const [draft, setDraft] = React.useState("");

  const handlePost = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      {
        id: `c-${Date.now()}`,
        author: isZh ? "林远" : "Alex Chen",
        initials: "AC",
        role: isZh ? "产品架构师" : "Product Architect",
        time: isZh ? "刚刚" : "Just now",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--rdx-bg-canvas)",
        backgroundImage: "var(--rdx-glass-glow)",
        color: "var(--rdx-ink)",
        fontFamily: "var(--rdx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Document Header */}
        <header
          style={{ borderColor: "var(--rdx-border)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex min-w-0 items-center gap-3">
            <ScaleFrameMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <RadixBadge variant="soft" tone="indigo">
                  RFC-214
                </RadixBadge>
                <RadixBadge variant="soft" tone={approved ? "success" : "warning"} dot>
                  {approved ? (isZh ? "已批准发布" : "Approved") : isZh ? "评审中" : "In Review"}
                </RadixBadge>
              </div>
              <h1 className="mt-1 truncate text-lg font-bold tracking-[-0.025em] sm:text-xl">
                {isZh
                  ? "多区域实时用量计量与阶梯账单引擎"
                  : "Multi-Region Real-Time Usage Metering & Tiered Billing"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <RadixSegmented
              ariaLabel={isZh ? "文档章节" : "Document section"}
              value={section}
              onChange={setSection}
              options={[
                { value: "spec", label: isZh ? "架构设计" : "Architecture" },
                { value: "rollout", label: isZh ? "灰度计划" : "Rollout" },
                { value: "api", label: "API Schema" },
              ]}
            />
            <RadixButton
              variant={approved ? "soft" : "classic"}
              size="sm"
              onClick={() => setApproved((v) => !v)}
            >
              <CheckCircle2 size={13} />
              <span>
                {approved
                  ? isZh
                    ? "已批准 RFC"
                    : "Approved"
                  : isZh
                    ? "批准此提案"
                    : "Approve RFC"}
              </span>
            </RadixButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Structured Engineering RFC Document */}
          <RadixCard
            variant="classic"
            title={
              section === "spec"
                ? isZh
                  ? "1. 边缘聚合与幂等计费管道"
                  : "1. Edge Aggregation & Idempotent Metering"
                : section === "rollout"
                  ? isZh
                    ? "2. 分阶段区域上线检查表"
                    : "2. Regional Rollout Milestones"
                  : isZh
                    ? "3. Metering Ingest API 协议"
                    : "3. Metering Ingest API Contract"
            }
            action={<FileText size={14} style={{ color: "var(--rdx-ink-muted)" }} />}
            className="lg:col-span-7"
          >
            <div className="space-y-4 p-5">
              {section === "spec" ? (
                <>
                  <p
                    style={{ color: "var(--rdx-ink-secondary)" }}
                    className="text-[13.5px] leading-[1.7]"
                  >
                    {isZh
                      ? "为了满足企业客户在欧盟、北美与亚太三地数据驻留要求，新计量引擎将事件接收与 60 秒窗口聚合下沉至区域边缘节点，仅向中心账单库同步脱敏后的小时级汇总凭证。"
                      : "To satisfy enterprise data-residency requirements across EU, US, and APAC, the new metering pipeline performs event ingestion and 60-second windowed aggregation at the regional edge, syncing only signed hourly summaries to central billing."}
                  </p>

                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                    {[
                      { k: isZh ? "去重窗口" : "Dedupe Window", v: "24 hours" },
                      { k: isZh ? "P99 写入延迟" : "P99 Ingest", v: "18 ms" },
                      { k: isZh ? "账单对账精度" : "Reconciliation", v: "99.999%" },
                    ].map((m) => (
                      <div
                        key={m.k}
                        style={{
                          backgroundColor: "var(--rdx-bg-subtle)",
                          borderColor: "var(--rdx-border)",
                          borderRadius: "var(--rdx-radius-3)",
                        }}
                        className="border p-3"
                      >
                        <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[11px]">
                          {m.k}
                        </div>
                        <div
                          style={{ fontFamily: "var(--rdx-font-mono)" }}
                          className="rdx-tabular mt-0.5 text-sm font-bold"
                        >
                          {m.v}
                        </div>
                      </div>
                    ))}
                  </div>

                  <RadixAlert
                    tone="iris"
                    title={isZh ? "向后兼容性保障" : "Backward Compatibility"}
                  >
                    {isZh
                      ? "现有 v1 计量客户端无需修改 SDK，网关将自动基于 request_id 生成确定性幂等键。"
                      : "Existing v1 metering clients require zero SDK changes; the edge gateway derives deterministic idempotency keys from request_id."}
                  </RadixAlert>
                </>
              ) : section === "rollout" ? (
                <div className="space-y-2.5">
                  {[
                    {
                      phase: "Phase 1 · Shadow Mode",
                      region: "eu-central-1",
                      status: "success" as const,
                      note: isZh
                        ? "双写影子流量比对 7 天，账单偏差 0.000%"
                        : "7-day shadow write parity verified with 0.000% variance",
                    },
                    {
                      phase: "Phase 2 · Pro Team Cutover",
                      region: "us-east-1 + ap-northeast-1",
                      status: "indigo" as const,
                      note: isZh
                        ? "切换 35% 活跃 Pro 工作区至边缘实时账单预览"
                        : "Migrating 35% of active Pro workspaces to live edge billing",
                    },
                    {
                      phase: "Phase 3 · Enterprise GA",
                      region: "Global",
                      status: "neutral" as const,
                      note: isZh
                        ? "向全部企业客户开放预结账快照与自定义 Webhook 告警"
                        : "Enable pre-close invoice snapshots and custom webhooks globally",
                    },
                  ].map((step) => (
                    <div
                      key={step.phase}
                      style={{
                        backgroundColor: "var(--rdx-bg-subtle)",
                        borderColor: "var(--rdx-border)",
                        borderRadius: "var(--rdx-radius-3)",
                      }}
                      className="flex items-start justify-between gap-3 border p-3.5"
                    >
                      <div className="min-w-0">
                        <div className="text-xs font-bold">{step.phase}</div>
                        <p style={{ color: "var(--rdx-ink-secondary)" }} className="mt-1 text-xs">
                          {step.note}
                        </p>
                      </div>
                      <RadixBadge variant="soft" tone={step.status}>
                        {step.region}
                      </RadixBadge>
                    </div>
                  ))}
                </div>
              ) : (
                <div
                  style={{
                    backgroundColor: "var(--rdx-bg-subtle)",
                    borderColor: "var(--rdx-border)",
                    borderRadius: "var(--rdx-radius-3)",
                  }}
                  className="overflow-x-auto border p-4"
                >
                  <pre
                    style={{ fontFamily: "var(--rdx-font-mono)", color: "var(--rdx-ink)" }}
                    className="text-xs leading-relaxed"
                  >{`POST /v2/metering/events
Idempotency-Key: evt_92a84c10e7d2

{
  "account_id": "CUS-4810",
  "metric": "edge_compute_ms",
  "quantity": 18420,
  "region": "eu-central-1",
  "timestamp": "2026-11-24T10:15:00Z"
}`}</pre>
                </div>
              )}

              <div
                style={{ borderColor: "var(--rdx-border)" }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3.5 text-xs"
              >
                <span
                  style={{ color: "var(--rdx-ink-muted)" }}
                  className="inline-flex items-center gap-1.5"
                >
                  <GitPullRequest size={13} />
                  <span>PR #1482 · feat/regional-metering</span>
                </span>
                <RadixBadge variant="outline" tone="success">
                  14/14 Checks Passed
                </RadixBadge>
              </div>
            </div>
          </RadixCard>

          {/* Right: Live Engineering Discussion Thread */}
          <RadixCard
            variant="surface"
            title={isZh ? "团队评审讨论" : "Review Thread"}
            subtitle={isZh ? `${comments.length} 条评审意见` : `${comments.length} comments`}
            action={<MessageSquare size={14} style={{ color: "var(--rdx-primary-ink)" }} />}
            className="lg:col-span-5"
          >
            <div className="space-y-4 p-4">
              <div className="space-y-3">
                {comments.map((c) => (
                  <div
                    key={c.id}
                    style={{
                      backgroundColor: "var(--rdx-bg-surface)",
                      borderColor: "var(--rdx-border)",
                      borderRadius: "var(--rdx-radius-3)",
                    }}
                    className="rdx-panel-in space-y-2 border p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            backgroundColor: "var(--rdx-primary-soft)",
                            color: "var(--rdx-primary-ink)",
                          }}
                          className="flex h-6 w-6 items-center justify-center rounded-full text-[10px] font-bold"
                        >
                          {c.initials}
                        </span>
                        <div>
                          <div className="text-xs font-semibold">{c.author}</div>
                          <div style={{ color: "var(--rdx-ink-muted)" }} className="text-[10px]">
                            {c.role} · {c.time}
                          </div>
                        </div>
                      </div>
                      {c.resolved && (
                        <RadixBadge variant="soft" tone="success">
                          {isZh ? "已采纳" : "Resolved"}
                        </RadixBadge>
                      )}
                    </div>
                    <p
                      style={{ color: "var(--rdx-ink-secondary)" }}
                      className="text-xs leading-relaxed"
                    >
                      {c.body[locale]}
                    </p>
                  </div>
                ))}
              </div>

              <form onSubmit={handlePost} className="space-y-2.5">
                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "补充关于计量延迟、账单快照或回滚策略的评审意见…"
                      : "Add a review comment on metering latency, snapshots, or rollout…"
                  }
                  style={{
                    backgroundColor: "var(--rdx-bg-surface)",
                    borderColor: "var(--rdx-border-strong)",
                    color: "var(--rdx-ink)",
                    borderRadius: "var(--rdx-radius-3)",
                  }}
                  className="rdx-focus w-full resize-none border p-2.5 text-xs outline-none"
                />
                <div className="flex justify-end">
                  <RadixButton type="submit" variant="classic" size="sm">
                    <Send size={12} />
                    <span>{isZh ? "发布评审意见" : "Post Comment"}</span>
                  </RadixButton>
                </div>
              </form>
            </div>
          </RadixCard>
        </div>
      </div>
    </div>
  );
}
