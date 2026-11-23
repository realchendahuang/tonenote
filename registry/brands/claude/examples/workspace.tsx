import * as React from "react";
import {
  Check,
  CheckCircle2,
  Clock,
  Code2,
  Copy,
  Eye,
  FileCode2,
  FolderGit2,
  GitCommitHorizontal,
  PanelLeftClose,
  PanelLeftOpen,
  Pin,
  Plus,
} from "lucide-react";
import {
  ClaudeButton,
  ClaudeComposerShell,
  ClaudeSegmentedPill,
  ClaudeToolCallTrace,
  WarmRayMark,
} from "../primitives";

type Locale = "zh" | "en";

interface AgentSession {
  id: string;
  group: "pinned" | "scheduled" | "recents";
  repo: string;
  title: string;
  prompt: string;
  summaryIntro: string;
  summaryAfter: string;
  inlineEndpoint: string;
  traceReadLabel: string;
  traceTestLabel: string;
  toolReads: string[];
  toolTest: string[];
  rootCausePrefix: string;
  rootCauseFn: string;
  rootCauseText: string;
}

const COPY: Record<
  Locale,
  {
    newSession: string;
    pinned: string;
    scheduled: string;
    recents: string;
    contextWindow: string;
    patchApproved: string;
    filesReady: string;
    inspectDiff: string;
    approvePatch: string;
    approved: string;
    composerPlaceholder: string;
    effortLabel: string;
    permissionLabel: string;
    tabs: Array<{ value: "diff" | "preview" | "code"; label: string }>;
    copy: string;
    copied: string;
    previewLabel: string;
    previewBadge: string;
    previewDesc: string;
    seatsLabel: string;
    apiUsageLabel: string;
    confirmPay: string;
    sessions: AgentSession[];
  }
> = {
  en: {
    newSession: "New session",
    pinned: "Pinned",
    scheduled: "Scheduled",
    recents: "Recents",
    contextWindow: "Context window",
    patchApproved: "Patch approved",
    filesReady: "2 files ready for review",
    inspectDiff: "Inspect diff",
    approvePatch: "Approve patch",
    approved: "Approved",
    composerPlaceholder: "Describe a task or ask a follow-up...",
    effortLabel: "Extra high",
    permissionLabel: "Auto permissions",
    tabs: [
      { value: "diff", label: "Diff" },
      { value: "preview", label: "Preview" },
      { value: "code", label: "Code" },
    ],
    copy: "Copy",
    copied: "Copied",
    previewLabel: "Checkout safeguard",
    previewBadge: "Idempotent",
    previewDesc: "Workspace seats and batch archive — November invoice",
    seatsLabel: "Active seats (4)",
    apiUsageLabel: "API usage",
    confirmPay: "Confirm payment",
    sessions: [
      {
        id: "checkout-bug",
        group: "recents",
        repo: "acme-storefront",
        title: "Fix double-charge bug in checkout",
        prompt:
          "We are seeing duplicate charges when customers double-click the pay button. Can you trace and fix it?",
        summaryIntro: "I reproduced the race condition: the checkout form fires two",
        inlineEndpoint: "POST /charges",
        summaryAfter:
          "requests before the first response returns. Tracing where the idempotency key is assigned.",
        traceReadLabel: "Read 3 files, searched the checkout flow",
        traceTestLabel: "Ran verification suite against duplicate submit",
        toolReads: [
          "read src/checkout/submitPayment.ts (lines 1-94)",
          "read src/api/charges.ts (lines 18-76)",
          "grep createCharge across 14 files -> 3 matches",
        ],
        toolTest: [
          "pnpm test src/checkout/idempotency.spec.ts",
          "14 passed (0 failed) in 1.24s",
        ],
        rootCausePrefix: "Root cause:",
        rootCauseFn: "createCharge()",
        rootCauseText:
          "generates a fresh idempotency key per invocation instead of binding one key per checkout attempt. I pinned the key to the draft session and locked the submit control while a request is in flight.",
      },
      {
        id: "webhook-replay",
        group: "pinned",
        repo: "acme-storefront",
        title: "Harden webhook signature verification",
        prompt:
          "Audit our incoming billing webhook handler and enforce constant-time HMAC checks with a 5-minute replay window.",
        summaryIntro: "I audited the webhook verifier and tightened timestamp tolerance inside",
        inlineEndpoint: "src/webhooks/verify.ts",
        summaryAfter: "to reject stale signatures before enqueueing jobs.",
        traceReadLabel: "Read 2 files, checked HMAC comparison path",
        traceTestLabel: "Verified 18 replay & tampered-signature cases",
        toolReads: [
          "read src/webhooks/verify.ts (lines 1-92)",
          "read src/webhooks/router.ts (lines 1-74)",
        ],
        toolTest: [
          "pnpm test src/webhooks/verify.spec.ts",
          "18 passed (0 failed) in 0.84s",
        ],
        rootCausePrefix: "Root cause:",
        rootCauseFn: "verifySignature()",
        rootCauseText:
          "compared hex digests with === and skipped timestamp skew checks. Switched to crypto.timingSafeEqual and rejected payloads older than 300 seconds.",
      },
      {
        id: "weekly-audit",
        group: "scheduled",
        repo: "acme-storefront",
        title: "Weekly dependency & license audit",
        prompt:
          "Run the scheduled dependency check and flag any packages with breaking minor releases or license changes.",
        summaryIntro: "Scheduled run completed against the lockfile manifest for",
        inlineEndpoint: "pnpm-lock.yaml",
        summaryAfter: "with zero high-severity findings.",
        traceReadLabel: "Scanned 64 direct dependencies",
        traceTestLabel: "Verified SPDX allowlist & advisories",
        toolReads: [
          "read package.json & pnpm-lock.yaml",
          "scan 64 direct dependencies against SPDX allowlist",
        ],
        toolTest: [
          "audit --prod --json",
          "0 critical advisories, 2 minor patch updates queued",
        ],
        rootCausePrefix: "Summary:",
        rootCauseFn: "lockfile",
        rootCauseText:
          "remains clean with zero license drift. Two non-breaking patch releases are ready for review in the diff tab.",
      },
    ],
  },
  zh: {
    newSession: "新建会话",
    pinned: "已置顶",
    scheduled: "定时任务",
    recents: "最近会话",
    contextWindow: "上下文占用",
    patchApproved: "补丁已批准",
    filesReady: "2 个文件待审阅",
    inspectDiff: "查看 Diff",
    approvePatch: "批准补丁",
    approved: "已批准",
    composerPlaceholder: "描述要交付的任务，或继续追问...",
    effortLabel: "超高推理",
    permissionLabel: "自动权限",
    tabs: [
      { value: "diff", label: "差异" },
      { value: "preview", label: "预览" },
      { value: "code", label: "源码" },
    ],
    copy: "复制",
    copied: "已复制",
    previewLabel: "结账防重扣校验",
    previewBadge: "已幂等",
    previewDesc: "工作区席位与批处理归档 — 11 月账单",
    seatsLabel: "活跃席位（4）",
    apiUsageLabel: "API 用量",
    confirmPay: "确认支付",
    sessions: [
      {
        id: "checkout-bug",
        group: "recents",
        repo: "acme-storefront",
        title: "修复结账双击重复扣款问题",
        prompt: "用户在结账页连续双击支付按钮时会出现重复扣款，请帮忙定位根因并修复。",
        summaryIntro: "已复现该竞态问题：结账表单在首个响应返回前触发了两次",
        inlineEndpoint: "POST /charges",
        summaryAfter: "请求。正在追踪幂等键的生成位置。",
        traceReadLabel: "已读取 3 个文件，检索结账提交链路",
        traceTestLabel: "已运行重复提交验证测试集",
        toolReads: [
          "read src/checkout/submitPayment.ts (lines 1-94)",
          "read src/api/charges.ts (lines 18-76)",
          "grep createCharge across 14 files -> 3 matches",
        ],
        toolTest: [
          "pnpm test src/checkout/idempotency.spec.ts",
          "14 passed (0 failed) in 1.24s",
        ],
        rootCausePrefix: "根因定位：",
        rootCauseFn: "createCharge()",
        rootCauseText:
          "每次调用都会生成全新幂等键，而未与当前结账尝试绑定。现已将幂等键固定在草稿会话上，并在请求进行中锁定支付按钮。",
      },
      {
        id: "webhook-replay",
        group: "pinned",
        repo: "acme-storefront",
        title: "加固 Webhook 签名与防重放校验",
        prompt: "审查账单回调入口，改为常量时间 HMAC 校验并限制 5 分钟重放窗口。",
        summaryIntro: "已完成回调验签巡检，并收紧了",
        inlineEndpoint: "src/webhooks/verify.ts",
        summaryAfter: "中的时间戳容差，入队前直接拦截过期签名。",
        traceReadLabel: "已读取 2 份源码，核对 HMAC 比较逻辑",
        traceTestLabel: "已通过 18 组重放与篡改签名用例",
        toolReads: [
          "read src/webhooks/verify.ts (lines 1-92)",
          "read src/webhooks/router.ts (lines 1-74)",
        ],
        toolTest: [
          "pnpm test src/webhooks/verify.spec.ts",
          "18 passed (0 failed) in 0.84s",
        ],
        rootCausePrefix: "根因定位：",
        rootCauseFn: "verifySignature()",
        rootCauseText:
          "先前直接用 === 比较摘要且未校验时间偏移。现已改用 crypto.timingSafeEqual，并拒绝超过 300 秒的过期请求。",
      },
      {
        id: "weekly-audit",
        group: "scheduled",
        repo: "acme-storefront",
        title: "每周依赖与开源协议巡检",
        prompt: "执行例行依赖检查，标记存在破坏性变更或开源协议变动的包。",
        summaryIntro: "已基于锁文件清单完成例行巡检，检查对象：",
        inlineEndpoint: "pnpm-lock.yaml",
        summaryAfter: "，未发现高危安全公告。",
        traceReadLabel: "已扫描 64 个直接依赖项",
        traceTestLabel: "已完成 SPDX 协议白名单核验",
        toolReads: [
          "read package.json & pnpm-lock.yaml",
          "scan 64 direct dependencies against SPDX allowlist",
        ],
        toolTest: [
          "audit --prod --json",
          "0 critical advisories, 2 minor patch updates queued",
        ],
        rootCausePrefix: "巡检结论：",
        rootCauseFn: "lockfile",
        rootCauseText:
          "无协议漂移与高危漏洞，另有 2 个非破坏性小版本补丁待在右侧差异面板审阅。",
      },
    ],
  },
};

const DIFF_LINES = [
  { kind: "ctx", line: "export async function createCharge(order: CheckoutOrder) {" },
  { kind: "del", line: "-  const idempotencyKey = crypto.randomUUID();" },
  { kind: "add", line: "+  const idempotencyKey = order.attemptKey ?? crypto.randomUUID();" },
  { kind: "ctx", line: "   return api.post('/charges', {" },
  { kind: "ctx", line: "     orderId: order.id," },
  { kind: "add", line: "+    headers: { 'Idempotency-Key': idempotencyKey }," },
  { kind: "ctx", line: "   });" },
  { kind: "ctx", line: "}" },
];

const ARTIFACT_CODE = `export function CheckoutActionBar({ inFlight, amount }: Props) {
  return (
    <button disabled={inFlight} aria-busy={inFlight}>
      {inFlight ? "Processing payment..." : \`Pay \${amount}\`}
    </button>
  );
}`;

export function ClaudeWorkspaceExample({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [sidebarOpen, setSidebarOpen] = React.useState(
    () => (typeof window !== "undefined" ? window.innerWidth >= 768 : true)
  );
  const [activeSessionId, setActiveSessionId] = React.useState<string>("checkout-bug");
  const [rightTab, setRightTab] = React.useState<"preview" | "diff" | "code">("diff");
  const [patchApproved, setPatchApproved] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [copied, setCopied] = React.useState(false);

  const session = t.sessions.find((s) => s.id === activeSessionId) ?? t.sessions[0];

  const handleCopy = () => {
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const renderGroup = (
    group: AgentSession["group"],
    heading: string,
    icon: React.ReactNode
  ) => {
    const items = t.sessions.filter((s) => s.group === group);
    return (
      <div className="space-y-1">
        <div
          style={{ color: "var(--claude-ink-faint)" }}
          className="px-2.5 pt-2 pb-1 text-[11px] font-medium"
        >
          {heading}
        </div>
        {items.map((item) => {
          const active = item.id === activeSessionId;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setActiveSessionId(item.id);
                setPatchApproved(false);
              }}
              style={{
                backgroundColor: active ? "var(--claude-bg-hover)" : "transparent",
                color: active ? "var(--claude-ink)" : "var(--claude-ink-secondary)",
              }}
              className="flex w-full items-center gap-2 rounded-[8px] px-2.5 py-2 text-left text-[12.5px] transition-colors hover:bg-[var(--claude-bg-hover)] hover:text-[var(--claude-ink)]"
            >
              <span style={{ color: "var(--claude-ink-muted)" }} className="shrink-0">
                {icon}
              </span>
              <span className="truncate font-medium">{item.title}</span>
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="cld-surface-app-dark flex min-h-[660px] flex-1 flex-col md:flex-row"
    >
      {/* Recessed Agent Session Sidebar */}
      {sidebarOpen ? (
        <aside
          style={{
            backgroundColor: "var(--claude-bg-recessed)",
            borderColor: "var(--claude-border)",
          }}
          className="flex w-full shrink-0 flex-col justify-between border-b p-3.5 md:w-64 md:border-r md:border-b-0"
        >
          <div className="space-y-4">
            <div className="flex items-center justify-between px-1">
              <div className="flex items-center gap-2">
                <span style={{ color: "var(--claude-clay)" }}>
                  <WarmRayMark className="h-4 w-4" />
                </span>
                <span
                  style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                  className="text-base"
                >
                  Solstice Code
                </span>
              </div>
              <button
                type="button"
                onClick={() => setSidebarOpen(false)}
                aria-label="Collapse sidebar"
                style={{ color: "var(--claude-ink-muted)" }}
                className="rounded-[6px] p-1 hover:bg-[var(--claude-bg-hover)] hover:text-[var(--claude-ink)]"
              >
                <PanelLeftClose className="h-4 w-4" strokeWidth={1.5} />
              </button>
            </div>

            <button
              type="button"
              style={{
                backgroundColor: "var(--claude-bg-elevated)",
                borderColor: "var(--claude-border)",
              }}
              className="claude-spring-press flex w-full items-center gap-2 rounded-[8px] border px-3 py-2 text-xs font-medium hover:bg-[var(--claude-bg-hover)]"
            >
              <Plus className="h-3.5 w-3.5 text-[var(--claude-clay)]" strokeWidth={1.65} />
              <span>{t.newSession}</span>
            </button>

            <div className="space-y-1">
              {renderGroup(
                "pinned",
                t.pinned,
                <Pin className="h-3.5 w-3.5" strokeWidth={1.65} />
              )}
              {renderGroup(
                "scheduled",
                t.scheduled,
                <Clock className="h-3.5 w-3.5" strokeWidth={1.65} />
              )}
              {renderGroup(
                "recents",
                t.recents,
                <GitCommitHorizontal className="h-3.5 w-3.5" strokeWidth={1.65} />
              )}
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--claude-bg)",
              borderColor: "var(--claude-border)",
            }}
            className="mt-6 space-y-2 rounded-[10px] border p-3 text-xs"
          >
            <div className="flex items-center justify-between">
              <span style={{ color: "var(--claude-ink-muted)" }}>{t.contextWindow}</span>
              <span
                style={{ fontFamily: "var(--claude-font-mono)", fontVariantNumeric: "tabular-nums" }}
                className="font-medium"
              >
                22%
              </span>
            </div>
            <div
              style={{ backgroundColor: "var(--claude-bg-hover)" }}
              className="h-1.5 overflow-hidden rounded-full"
            >
              <div
                style={{ backgroundColor: "var(--claude-mineral)", width: "22%" }}
                className="h-full rounded-full"
              />
            </div>
          </div>
        </aside>
      ) : null}

      {/* Main Agent Thread + Right Artifact/Diff Split Pane */}
      <div className="grid min-w-0 flex-1 grid-cols-1 lg:grid-cols-[1.08fr_0.92fr]">
        <section className="flex min-w-0 flex-col justify-between p-4 sm:p-7">
          <div className="min-w-0 space-y-5">
            <div className="flex flex-wrap items-center gap-1.5 text-[13px]">
              {!sidebarOpen ? (
                <button
                  type="button"
                  onClick={() => setSidebarOpen(true)}
                  aria-label="Expand sidebar"
                  style={{ color: "var(--claude-ink-muted)" }}
                  className="rounded-[6px] p-1 hover:bg-[var(--claude-bg-subtle)]"
                >
                  <PanelLeftOpen className="h-4 w-4" strokeWidth={1.5} />
                </button>
              ) : null}
              <FolderGit2
                className="h-4 w-4 shrink-0 text-[var(--claude-ink-muted)]"
                strokeWidth={1.5}
              />
              <span className="font-semibold">{session.repo}</span>
              <span style={{ color: "var(--claude-ink-faint)" }}>/</span>
              <span style={{ color: "var(--claude-ink-muted)" }} className="min-w-0 break-words">
                {session.title}
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--claude-agent-prompt-bg)",
                color: "var(--claude-agent-prompt-fg)",
              }}
              className="rounded-[12px] px-4 py-3 text-[14px] leading-relaxed break-words"
            >
              {session.prompt}
            </div>

            <div className="min-w-0 space-y-3 text-[14.5px] leading-[1.7] break-words">
              <p>
                {session.summaryIntro}{" "}
                <code
                  style={{
                    backgroundColor: "var(--claude-bg-subtle)",
                    borderColor: "var(--claude-border)",
                    fontFamily: "var(--claude-font-mono)",
                  }}
                  className="rounded-[6px] border px-1.5 py-0.5 text-[12.5px]"
                >
                  {session.inlineEndpoint}
                </code>{" "}
                {session.summaryAfter}
              </p>

              <div className="space-y-0.5 py-1">
                <ClaudeToolCallTrace
                  summary={session.traceReadLabel}
                  detailLines={session.toolReads}
                />
                <ClaudeToolCallTrace
                  summary={session.traceTestLabel}
                  detailLines={session.toolTest}
                />
              </div>

              <p>
                {session.rootCausePrefix}{" "}
                <code
                  style={{
                    backgroundColor: "var(--claude-bg-subtle)",
                    borderColor: "var(--claude-border)",
                    fontFamily: "var(--claude-font-mono)",
                  }}
                  className="rounded-[6px] border px-1.5 py-0.5 text-[12.5px]"
                >
                  {session.rootCauseFn}
                </code>{" "}
                {session.rootCauseText}
              </p>

              <div
                style={{
                  backgroundColor: "var(--claude-bg-card)",
                  borderColor: "var(--claude-border-strong)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border px-4 py-3"
              >
                <div className="flex items-center gap-3">
                  <div
                    style={{
                      backgroundColor: "var(--claude-bg-elevated)",
                      borderColor: "var(--claude-border)",
                    }}
                    className="flex h-9 w-9 items-center justify-center rounded-[8px] border"
                  >
                    {patchApproved ? (
                      <CheckCircle2
                        className="h-4 w-4 text-[var(--claude-mineral)]"
                        strokeWidth={1.5}
                      />
                    ) : (
                      <FileCode2
                        className="h-4 w-4 text-[var(--claude-clay)]"
                        strokeWidth={1.5}
                      />
                    )}
                  </div>
                  <div>
                    <div className="text-[13px] font-medium">
                      {patchApproved ? t.patchApproved : t.filesReady}
                    </div>
                    <div style={{ color: "var(--claude-ink-muted)" }} className="text-xs">
                      src/api/charges.ts (+2, -1)
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <ClaudeButton
                    variant="outline"
                    size="sm"
                    onClick={() => setRightTab("diff")}
                  >
                    {t.inspectDiff}
                  </ClaudeButton>
                  <ClaudeButton
                    variant="primary"
                    size="sm"
                    disabled={patchApproved}
                    onClick={() => setPatchApproved(true)}
                  >
                    {patchApproved ? t.approved : t.approvePatch}
                  </ClaudeButton>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6">
            <ClaudeComposerShell
              mode="agent"
              value={draft}
              onChange={setDraft}
              onSubmit={() => setDraft("")}
              modelLabel="Opus"
              effortLabel={t.effortLabel}
              permissionLabel={t.permissionLabel}
              placeholder={t.composerPlaceholder}
            />
          </div>
        </section>

        {/* Right Artifact / Diff / Code Split Pane */}
        <section
          style={{
            backgroundColor: "var(--claude-bg-recessed)",
            borderColor: "var(--claude-border)",
          }}
          className="flex min-w-0 flex-col border-t lg:border-t-0 lg:border-l"
        >
          <div
            style={{ borderColor: "var(--claude-border)" }}
            className="flex items-center justify-between gap-2 border-b px-4 py-3"
          >
            <ClaudeSegmentedPill value={rightTab} onChange={setRightTab} options={t.tabs} />

            <button
              type="button"
              onClick={handleCopy}
              style={{
                backgroundColor: "var(--claude-bg-elevated)",
                borderColor: "var(--claude-border)",
              }}
              className="claude-spring-press inline-flex items-center gap-1.5 rounded-[8px] border px-2.5 py-1.5 text-xs font-medium"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[var(--claude-mineral)]"
                    strokeWidth={1.65}
                  />
                  <span>{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" strokeWidth={1.65} />
                  <span>{t.copy}</span>
                </>
              )}
            </button>
          </div>

          <div className="flex min-w-0 flex-1 items-center justify-center p-4 sm:p-6">
            {rightTab === "diff" ? (
              <div
                style={{
                  backgroundColor: "var(--claude-bg)",
                  borderColor: "var(--claude-border)",
                }}
                className="w-full overflow-hidden rounded-[12px] border"
              >
                <div
                  style={{
                    borderColor: "var(--claude-border)",
                    color: "var(--claude-ink-muted)",
                    fontFamily: "var(--claude-font-mono)",
                  }}
                  className="flex items-center justify-between border-b px-4 py-2.5 text-[11.5px]"
                >
                  <span>src/api/charges.ts</span>
                  <span className="flex items-center gap-2">
                    <span style={{ color: "var(--claude-mineral)" }}>+2</span>
                    <span style={{ color: "var(--claude-error)" }}>-1</span>
                  </span>
                </div>
                <div
                  style={{ fontFamily: "var(--claude-font-mono)" }}
                  className="divide-y divide-transparent py-2 text-[12px] leading-relaxed"
                >
                  {DIFF_LINES.map((row, idx) => (
                    <div
                      key={idx}
                      style={{
                        backgroundColor:
                          row.kind === "add"
                            ? "color-mix(in srgb, var(--claude-mineral) 14%, transparent)"
                            : row.kind === "del"
                              ? "color-mix(in srgb, var(--claude-error) 14%, transparent)"
                              : "transparent",
                        color:
                          row.kind === "add"
                            ? "var(--claude-mineral)"
                            : row.kind === "del"
                              ? "var(--claude-error)"
                              : "var(--claude-ink-secondary)",
                      }}
                      className="overflow-x-auto px-4 py-1 whitespace-pre"
                    >
                      {row.line}
                    </div>
                  ))}
                </div>
              </div>
            ) : rightTab === "preview" ? (
              <div
                style={{
                  backgroundColor: "var(--claude-bg-elevated)",
                  borderColor: "var(--claude-border-strong)",
                  boxShadow: "var(--claude-shadow-md)",
                }}
                className="w-full max-w-sm space-y-5 rounded-[16px] border p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-[var(--claude-ink-muted)]">
                    <Eye className="h-3.5 w-3.5 text-[var(--claude-clay)]" strokeWidth={1.65} />
                    <span>{t.previewLabel}</span>
                  </div>
                  <span
                    style={{
                      backgroundColor:
                        "color-mix(in srgb, var(--claude-mineral) 16%, transparent)",
                      color: "var(--claude-mineral)",
                    }}
                    className="rounded-full px-2.5 py-0.5 text-[11px] font-medium"
                  >
                    {t.previewBadge}
                  </span>
                </div>

                <div>
                  <div
                    style={{
                      fontFamily: "var(--claude-font-serif)",
                      fontWeight: 500,
                      fontVariantNumeric: "tabular-nums",
                    }}
                    className="text-3xl"
                  >
                    $142.80
                  </div>
                  <p style={{ color: "var(--claude-ink-muted)" }} className="mt-1 text-xs">
                    {t.previewDesc}
                  </p>
                </div>

                <div
                  style={{ borderColor: "var(--claude-border)" }}
                  className="space-y-2 border-t pt-4 text-xs"
                >
                  <div className="flex justify-between">
                    <span style={{ color: "var(--claude-ink-muted)" }}>{t.seatsLabel}</span>
                    <span style={{ fontFamily: "var(--claude-font-mono)" }}>$100.00</span>
                  </div>
                  <div className="flex justify-between">
                    <span style={{ color: "var(--claude-ink-muted)" }}>{t.apiUsageLabel}</span>
                    <span style={{ fontFamily: "var(--claude-font-mono)" }}>$42.80</span>
                  </div>
                </div>

                <ClaudeButton variant="primary" className="w-full">
                  {t.confirmPay}
                </ClaudeButton>
              </div>
            ) : (
              <pre
                style={{
                  backgroundColor: "var(--claude-code-bg)",
                  borderColor: "var(--claude-border)",
                  fontFamily: "var(--claude-font-mono)",
                }}
                className="w-full overflow-x-auto rounded-[12px] border p-4 text-xs leading-relaxed"
              >
                <div className="mb-2 flex items-center gap-1.5 text-[11px] text-[var(--claude-ink-muted)]">
                  <Code2 className="h-3.5 w-3.5" strokeWidth={1.65} />
                  <span>CheckoutActionBar.tsx</span>
                </div>
                {ARTIFACT_CODE}
              </pre>
            )}
          </div>
        </section>
      </div>
    </div>
  );
}

export default ClaudeWorkspaceExample;
