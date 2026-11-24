import {
  ArrowRight,
  BookOpen,
  Check,
  Copy,
  FileCode2,
  PanelRightClose,
  PanelRightOpen,
  Send,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";
import {
  CarbonAiLabel,
  CarbonAiSurface,
  CarbonButton,
  CarbonGridMark,
  CarbonIcon,
  CarbonNotification,
  CarbonTabs,
  CarbonTag,
  type CarbonAiExplainability,
  type CarbonLocale,
} from "../primitives";

type SnippetTab = "cli" | "rest" | "terraform";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  textZh: string;
  textEn: string;
  aiMeta?: CarbonAiExplainability;
}

const CODE_SNIPPETS: Record<SnippetTab, string> = {
  cli: `# Enforce FIPS 140-3 mTLS & AI provenance header
carbon-ctl mesh apply \\
  --cluster prod-ledger-east-01 \\
  --tls-profile fips-140-3 \\
  --ai-audit-label required`,
  rest: `POST /v2/clusters/prod-ledger-east-01/policies
Authorization: Bearer cbn_live_9f41...a02d
Content-Type: application/json

{
  "tlsProfile": "FIPS_140_3",
  "aiExplainability": { "requireAiLabel": true, "minConfidence": 0.9 }
}`,
  terraform: `resource "carbon_mesh_policy" "zero_trust_ledger" {
  cluster_id          = "prod-ledger-east-01"
  tls_profile         = "fips-140-3"
  require_ai_label    = true
  audit_retention_day = 365
}`,
};

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    role: "user",
    textZh: "eu-central-02 启用 FIPS 140-3 后，对推理 P95 延迟有何影响？",
    textEn: "How does enabling FIPS 140-3 on eu-central-02 affect inference P95 latency?",
  },
  {
    id: "m2",
    role: "assistant",
    textZh:
      "基于近 14 天基准遥测，开启硬件 AES-NI 加速的 FIPS 140-3 mTLS 仅增加 1.4 ms 握手开销；当启用 Envoy TLS 会话复用（session_ticket_timeout=12h）时，稳态推理 P95 保持在 14.8 ms 以内。",
    textEn:
      "Based on 14-day telemetry benchmarks, hardware-accelerated FIPS 140-3 mTLS adds only 1.4 ms on cold handshakes. With Envoy session ticket reuse (12h), steady-state P95 stays under 14.8 ms.",
    aiMeta: {
      model: "Granite-3.2-Docs-RAG",
      confidence: 97,
      summary:
        "Synthesized from eu-central-02 hardware crypto benchmark logs and Runbook §4.2 Envoy TLS tuning.",
      sources: [
        "runbook://fips-140-3-mesh.md#L84",
        "bench://eu-central-02/aes-ni-p95",
        "envoy://session-reuse-guide",
      ],
      updatedAt: "Just now",
    },
  },
];

const QUICK_PROMPTS = [
  {
    id: "p1",
    zhLabel: "生成回滚演练命令",
    enLabel: "Generate rollback CLI",
    zhReply:
      "建议在执行策略回滚前先锁定审计快照：运行 `carbon-ctl mesh rollback --cluster prod-ledger-east-01 --snapshot rev-2026-11 --dry-run`，确认零未决连接后再移除 `--dry-run`。",
    enReply:
      "Lock an audit snapshot before rolling back: execute `carbon-ctl mesh rollback --cluster prod-ledger-east-01 --snapshot rev-2026-11 --dry-run` and verify zero active drains before committing.",
    confidence: 95,
    sources: ["runbook://rollback-protocol.md#L12", "cli://carbon-ctl-v11.6"],
  },
  {
    id: "p2",
    zhLabel: "校验 AI 合规门禁阈值",
    enLabel: "Verify AI compliance gate",
    zhReply:
      "当前 EU AI Act Tier-1 生产基线要求：所有自动生成的运维变更单必须满足置信度 >= 90%、附带至少 2 条知识库引用，并在界面中呈现可展开的 AILabel 溯源浮层。",
    enReply:
      "Active Tier-1 production baseline requires >= 90% grounded confidence, at least 2 verified runbook citations, and an interactive AILabel explainability popover on every generated change ticket.",
    confidence: 98,
    sources: ["policy://ai-governance-tier1.yaml", "spec://carbon-for-ai-label"],
  },
  {
    id: "p3",
    zhLabel: "对比 REST 与 Terraform 配置",
    enLabel: "Compare REST vs Terraform",
    zhReply:
      "REST API 适合紧急故障窗口的即时热修补（生效延迟 < 400ms）；长期基线策略应优先沉淀至 Terraform `carbon_mesh_policy` 资源，避免配置漂移。",
    enReply:
      "Use the REST endpoint for sub-400ms incident hotfixes; codify durable baseline rules in Terraform `carbon_mesh_policy` to eliminate configuration drift across environments.",
    confidence: 94,
    sources: ["docs://iac-drift-prevention.md", "api://v2-mesh-policies"],
  },
];

export default function IbmCarbonContentExample({ locale = "zh" }: { locale?: CarbonLocale }) {
  const isZh = locale === "zh";

  const [drawerOpen, setDrawerOpen] = React.useState(true);
  const [summaryReverted, setSummaryReverted] = React.useState(false);
  const [snippetTab, setSnippetTab] = React.useState<SnippetTab>("cli");
  const [copied, setCopied] = React.useState(false);
  const [checks, setChecks] = React.useState<Record<string, boolean>>({
    c1: true,
    c2: true,
    c3: false,
  });
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");

  const handleCopy = () => {
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  const pushPrompt = (
    promptText: string,
    replyZh: string,
    replyEn: string,
    confidence: number,
    sources: string[]
  ) => {
    const idBase = Date.now();
    setMessages((prev) => [
      ...prev,
      {
        id: `u-${idBase}`,
        role: "user",
        textZh: promptText,
        textEn: promptText,
      },
      {
        id: `a-${idBase}`,
        role: "assistant",
        textZh: replyZh,
        textEn: replyEn,
        aiMeta: {
          model: "Granite-3.2-Docs-RAG",
          confidence,
          summary: isZh
            ? "回答已依据当前企业运行手册 v4.2 章节执行严格引用对齐。"
            : "Response strictly grounded against Enterprise Runbook v4.2 document chunks.",
          sources,
          updatedAt: "Just now",
        },
      },
    ]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setDraft("");
    pushPrompt(
      cleaned,
      `已检索运行手册 v4.2 与遥测索引：针对「${cleaned}」，建议保持强制准入策略边界并验证 mTLS 证书有效期（当前剩余 14 天）。`,
      `Indexed Runbook v4.2 for "${cleaned}": keep mTLS admission gates active and verify KMS certificate TTL (14 days remaining).`,
      93,
      ["runbook://zero-trust-v4.2.md", "kms://cert-ttl-monitor"]
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cbn-bg)",
        color: "var(--cbn-ink)",
        fontFamily: "var(--cbn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* 48px Dark Carbon UI Shell */}
      <header
        style={{
          backgroundColor: "var(--cbn-shell-bg)",
          borderBottomColor: "var(--cbn-shell-border)",
          color: "var(--cbn-shell-ink)",
        }}
        className="flex h-12 items-center justify-between border-b px-4"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <CarbonGridMark className="h-5 w-5 text-[var(--cbn-shell-ink)]" />
          <span className="truncate text-sm">
            <span className="text-[var(--cbn-shell-ink-muted)]">Meridian AI</span>{" "}
            <span className="font-semibold text-[var(--cbn-shell-ink)]">
              {isZh ? "文档与可解释助手" : "Docs & Explainable Assistant"}
            </span>
          </span>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen((v) => !v)}
          className={`cbn-btn-motion cbn-focus inline-flex h-8 cursor-pointer items-center gap-2 px-3 text-xs ${
            drawerOpen
              ? "bg-[var(--cbn-blue-60)] text-[var(--cbn-ink-on-color)]"
              : "bg-[var(--cbn-shell-surface)] text-[var(--cbn-shell-ink)] hover:bg-[var(--cbn-shell-hover)]"
          }`}
        >
          <CarbonIcon icon={drawerOpen ? PanelRightClose : PanelRightOpen} size="sm" />
          <span className="hidden sm:inline">
            {drawerOpen
              ? isZh
                ? "收起 AI 抽屉"
                : "Hide AI Drawer"
              : isZh
                ? "打开 AI 抽屉"
                : "Open AI Drawer"}
          </span>
          <span className="sm:hidden">AI</span>
        </button>
      </header>

      <div className="grid min-h-[620px] lg:grid-cols-12">
        {/* Main Technical Documentation Pane */}
        <article
          className={`min-w-0 space-y-6 p-4 sm:p-8 ${
            drawerOpen ? "lg:col-span-7" : "lg:col-span-12"
          }`}
        >
          <div className="mx-auto max-w-3xl space-y-6">
            {/* Breadcrumb & Metadata */}
            <div className="space-y-3 border-b border-[var(--cbn-border-subtle)] pb-5">
              <div
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="flex flex-wrap items-center gap-2 text-xs text-[var(--cbn-ink-helper)]"
              >
                <span className="inline-flex items-center gap-1 text-[var(--cbn-link)]">
                  <CarbonIcon icon={BookOpen} size="sm" />
                  <span>{isZh ? "运行手册" : "Runbooks"}</span>
                </span>
                <span>/</span>
                <span>{isZh ? "零信任服务网格" : "Zero-Trust Mesh"}</span>
                <span>/</span>
                <span className="text-[var(--cbn-ink)]">v4.2</span>
              </div>

              <h1 className="text-2xl font-light tracking-tight text-[var(--cbn-ink)] sm:text-3xl">
                {isZh
                  ? "FIPS 140-3 双向 TLS 策略与 AI 治理接入规范"
                  : "FIPS 140-3 Mutual TLS & AI Governance Admission Spec"}
              </h1>

              <div className="flex flex-wrap items-center gap-2 text-xs">
                <CarbonTag tone="teal">FIPS 140-3</CarbonTag>
                <CarbonTag tone="blue">Carbon for AI</CarbonTag>
                <span
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="text-[var(--cbn-ink-helper)]"
                >
                  DOC-ID: CBN-SEC-402 · UPDATED 2026-11
                </span>
              </div>
            </div>

            {/* Carbon for AI Executive Summary Surface */}
            <CarbonAiSurface
              eyebrow={
                summaryReverted
                  ? isZh
                    ? "人工编写的原始摘要 · MANUAL"
                    : "AUTHORED MANUAL ABSTRACT"
                  : isZh
                    ? "AI 提炼执行摘要 · 点击右上角 AI 徽章核验来源"
                    : "AI EXECUTIVE BRIEF · CLICK AILABEL TO VERIFY"
              }
              title={
                isZh
                  ? "零停机升级关键结论（3 分钟速览）"
                  : "Zero-Downtime Rollout Summary (3-Min Brief)"
              }
              locale={locale}
              reverted={summaryReverted}
              onToggleRevert={() => setSummaryReverted((v) => !v)}
              meta={{
                model: "Granite-3.2-Docs-RAG",
                confidence: 96,
                summary: isZh
                  ? "从本手册第 2、4、7 节提取变更前置条件、回滚命令与合规门禁约束，无外部未验证推测。"
                  : "Extracted rollout gates, rollback commands, and compliance checks strictly from Sections 2, 4, and 7.",
                sources: [
                  "CBN-SEC-402 §2.1 Pre-flight Checks",
                  "CBN-SEC-402 §4.2 Envoy Session Reuse",
                  "CBN-SEC-402 §7.0 Emergency Rollback",
                ],
                updatedAt: "Rev 4.2",
              }}
            >
              <p className="text-sm leading-relaxed text-[var(--cbn-ink-secondary)]">
                {summaryReverted
                  ? isZh
                    ? "本规范定义多区域生产集群启用 FIPS 140-3 双向加密与 AILabel 审计头部的标准流程，适用于所有 Tier-1 金融与政务工作负载。"
                    : "This specification defines the standard procedure for enforcing FIPS 140-3 mutual TLS and mandatory AILabel provenance headers across Tier-1 regulated clusters."
                  : isZh
                    ? "① 开启 Envoy 12h 会话复用可将 mTLS 额外延迟压低至 1.4 ms 内；② 所有自动化变更单需显式声明 `--ai-audit-label required`；③ 若 P95 超过 30 ms，执行 `rev-2026-11` 原子回滚。"
                    : "1) Envoy 12h session reuse caps mTLS overhead under 1.4 ms; 2) Automated rollout tickets must pass `--ai-audit-label required`; 3) Roll back atomically to `rev-2026-11` if P95 exceeds 30 ms."}
              </p>
            </CarbonAiSurface>

            <CarbonNotification
              kind="warning"
              title={isZh ? "合规阻断提示：" : "Admission gate notice:"}
              subtitle={
                isZh
                  ? "未携带加密签名或缺少 AI 置信度元数据的部署请求将在准入层返回 HTTP 403。"
                  : "Unsigned payloads or AI-assisted manifests missing provenance metadata return HTTP 403 at admission."
              }
            />

            {/* Tabbed CLI / REST / Terraform Spec */}
            <div className="border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)]">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--cbn-border-subtle)] pr-3">
                <CarbonTabs
                  variant="contained"
                  value={snippetTab}
                  onChange={setSnippetTab}
                  items={[
                    { value: "cli", label: "Carbon CLI" },
                    { value: "rest", label: "REST API" },
                    { value: "terraform", label: "Terraform" },
                  ]}
                />
                <button
                  type="button"
                  onClick={handleCopy}
                  className="cbn-btn-motion cbn-focus my-1 inline-flex h-8 cursor-pointer items-center gap-1.5 bg-[var(--cbn-layer-02)] px-3 text-xs text-[var(--cbn-ink)] hover:bg-[var(--cbn-layer-hover-01)]"
                >
                  <CarbonIcon icon={copied ? Check : Copy} size="sm" />
                  <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制代码" : "Copy"}</span>
                </button>
              </div>
              <pre
                style={{ fontFamily: "var(--cbn-font-mono)" }}
                className="overflow-x-auto bg-[var(--cbn-layer-02)] p-4 text-xs leading-relaxed text-[var(--cbn-ink)]"
              >
                <code>{CODE_SNIPPETS[snippetTab]}</code>
              </pre>
            </div>

            {/* Pre-Flight Operator Checklist */}
            <div className="space-y-3 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] p-5">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm font-semibold text-[var(--cbn-ink)]">
                  <CarbonIcon icon={ShieldCheck} size="sm" className="text-[var(--cbn-link)]" />
                  <span>{isZh ? "发布前运维核查表" : "Pre-Flight Operator Checklist"}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--cbn-font-mono)" }}
                  className="text-xs text-[var(--cbn-ink-helper)]"
                >
                  {Object.values(checks).filter(Boolean).length} / 3
                </span>
              </div>

              <div className="divide-y divide-[var(--cbn-border-subtle)]">
                {[
                  {
                    id: "c1",
                    zh: "确认硬件 HSM 根证书已同步至 us-east / eu-central / ap-tokyo",
                    en: "Verify HSM root certificate synced across us-east, eu-central, and ap-tokyo",
                  },
                  {
                    id: "c2",
                    zh: "校验 Envoy TLS 会话票据轮换周期设置为 12 小时",
                    en: "Confirm Envoy TLS session ticket rotation is locked to 12 hours",
                  },
                  {
                    id: "c3",
                    zh: "运行 --dry-run 预检并导出 Carbon for AI 审计溯源报告",
                    en: "Run --dry-run preflight and archive Carbon for AI provenance report",
                  },
                ].map((item) => (
                  <label
                    key={item.id}
                    className="flex cursor-pointer items-start gap-3 py-2.5 text-xs text-[var(--cbn-ink)]"
                  >
                    <input
                      type="checkbox"
                      checked={Boolean(checks[item.id])}
                      onChange={() => setChecks((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      className="mt-0.5 h-4 w-4 shrink-0 cursor-pointer accent-[var(--cbn-blue-60)]"
                    />
                    <span
                      className={
                        checks[item.id]
                          ? "text-[var(--cbn-ink-helper)] line-through"
                          : "text-[var(--cbn-ink)]"
                      }
                    >
                      {isZh ? item.zh : item.en}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          </div>
        </article>

        {/* Right Carbon for AI Explainable Assistant Drawer */}
        {drawerOpen ? (
          <aside className="cbn-drawer-enter flex min-w-0 flex-col justify-between border-t border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] lg:col-span-5 lg:border-t-0 lg:border-l">
            <div>
              {/* Drawer Header */}
              <div className="flex items-center justify-between border-b border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] px-4 py-3.5">
                <div className="flex items-center gap-2">
                  <span
                    style={{ fontFamily: "var(--cbn-font-mono)" }}
                    className="inline-flex h-6 items-center border border-[var(--cbn-ai-label-border)] bg-[var(--cbn-blue-60)] px-1.5 text-[11px] font-semibold text-[var(--cbn-ink-on-color)]"
                  >
                    AI
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[var(--cbn-ink)]">
                      {isZh ? "运行手册 AI 副驾" : "Runbook AI Co-Pilot"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--cbn-font-mono)" }}
                      className="text-[10px] text-[var(--cbn-ink-helper)]"
                    >
                      GROUNDED RAG · CBN-SEC-402
                    </div>
                  </div>
                </div>
                <CarbonTag tone="blue">{isZh ? "已接地" : "Grounded"}</CarbonTag>
              </div>

              {/* Conversation Thread */}
              <div className="space-y-4 p-4">
                {messages.map((msg) =>
                  msg.role === "user" ? (
                    <div
                      key={msg.id}
                      className="ml-6 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-3.5 text-xs leading-relaxed text-[var(--cbn-ink)]"
                    >
                      <div
                        style={{ fontFamily: "var(--cbn-font-mono)" }}
                        className="mb-1 text-[10px] uppercase text-[var(--cbn-ink-helper)]"
                      >
                        {isZh ? "运维工程师 · YOU" : "OPERATOR · YOU"}
                      </div>
                      <p>{isZh ? msg.textZh : msg.textEn}</p>
                    </div>
                  ) : (
                    <div key={msg.id} className="cbn-ai-surface p-4 text-xs leading-relaxed">
                      <div className="mb-2 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 font-semibold text-[var(--cbn-ink)]">
                          <CarbonIcon
                            icon={FileCode2}
                            size="sm"
                            className="text-[var(--cbn-link)]"
                          />
                          <span>{isZh ? "可解释回答" : "Explained Answer"}</span>
                        </div>
                        {msg.aiMeta ? <CarbonAiLabel meta={msg.aiMeta} locale={locale} /> : null}
                      </div>
                      <p className="text-[var(--cbn-ink-secondary)]">
                        {isZh ? msg.textZh : msg.textEn}
                      </p>
                      {msg.aiMeta ? (
                        <div className="mt-3 flex flex-wrap items-center gap-1.5 border-t border-[var(--cbn-border-subtle)] pt-2.5">
                          {msg.aiMeta.sources.map((s) => (
                            <span
                              key={s}
                              style={{ fontFamily: "var(--cbn-font-mono)" }}
                              className="bg-[var(--cbn-layer-01)] px-1.5 py-0.5 text-[10px] text-[var(--cbn-link)]"
                            >
                              {s}
                            </span>
                          ))}
                        </div>
                      ) : null}
                    </div>
                  )
                )}
              </div>
            </div>

            {/* Preset Enterprise Prompt Chips & 0px Input Composer */}
            <div className="space-y-3 border-t border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-02)] p-4">
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS.map((qp) => (
                  <button
                    key={qp.id}
                    type="button"
                    onClick={() =>
                      pushPrompt(
                        isZh ? qp.zhLabel : qp.enLabel,
                        qp.zhReply,
                        qp.enReply,
                        qp.confidence,
                        qp.sources
                      )
                    }
                    className="cbn-btn-motion cbn-focus inline-flex cursor-pointer items-center gap-1.5 border border-[var(--cbn-border-subtle)] bg-[var(--cbn-layer-01)] px-2.5 py-1.5 text-[11px] text-[var(--cbn-ink)] hover:border-[var(--cbn-blue-60)] hover:text-[var(--cbn-link)]"
                  >
                    <CarbonIcon icon={Terminal} size="sm" />
                    <span>{isZh ? qp.zhLabel : qp.enLabel}</span>
                    <CarbonIcon icon={ArrowRight} size="sm" />
                  </button>
                ))}
              </div>

              <form onSubmit={handleSubmit} className="flex items-stretch gap-px">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? "向当前运行手册提问（附带引用溯源）…"
                      : "Ask this runbook (with grounded citations)…"
                  }
                  style={{ borderRadius: "0px" }}
                  className="cbn-focus h-10 min-w-0 flex-1 border-0 border-b border-[var(--cbn-border-strong)] bg-[var(--cbn-field-01)] px-3 text-xs text-[var(--cbn-ink)] placeholder:text-[var(--cbn-ink-placeholder)]"
                />
                <CarbonButton
                  type="submit"
                  variant="primary"
                  size="md"
                  aria-label={isZh ? "发送提问" : "Send question"}
                >
                  <CarbonIcon icon={Send} size="sm" />
                </CarbonButton>
              </form>
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
