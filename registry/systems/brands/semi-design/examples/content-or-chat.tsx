import {
  Bot,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  Copy,
  FileText,
  Hash,
  Send,
  ShieldAlert,
  Sparkles,
  ThumbsDown,
  ThumbsUp,
  User,
} from "lucide-react";
import * as React from "react";
import {
  getSemiSkinClass,
  OrbitMark,
  SEMI_SKINS,
  SemiButton,
  SemiCard,
  SemiCheckbox,
  SemiIcon,
  type SemiSkinId,
  SemiSkinSwitcher,
  SemiTag,
} from "../primitives";

interface DialogueMessage {
  id: string;
  role: "assistant" | "operator";
  author: string;
  title: string;
  time: { zh: string; en: string };
  content: { zh: string; en: string };
  snippet?: { label: string; code: string };
  sources?: string[];
  actionLabel?: { zh: string; en: string };
  feedback?: "up" | "down" | null;
  adopted?: boolean;
}

interface ChannelThread {
  id: string;
  name: { zh: string; en: string };
  ticketId: string;
  tenant: string;
  priority: "high" | "normal";
  defaultSkin: SemiSkinId;
  summary: { zh: string; en: string };
  checklist: { id: string; label: { zh: string; en: string }; done: boolean }[];
  prompts: { zh: string; en: string }[];
  messages: DialogueMessage[];
}

const INITIAL_CHANNELS: ChannelThread[] = [
  {
    id: "ch-clearing",
    name: { zh: "结算网关延迟排障", en: "Clearing Latency Triage" },
    ticketId: "REQ-4079",
    tenant: "orbit-supply-cn",
    priority: "high",
    defaultSkin: "default",
    summary: {
      zh: "华东分账节点晚高峰 P99 升至 410ms，AI 助手已定位连接池队列积压并生成热切换方案。",
      en: "East-China clearing P99 rose to 410ms during peak; Copilot isolated connection pool queueing and drafted a hot-switch plan.",
    },
    checklist: [
      {
        id: "ck-1",
        label: { zh: "确认备活通道水位 < 45%", en: "Verify standby channel load < 45%" },
        done: true,
      },
      {
        id: "ck-2",
        label: {
          zh: "启用幂等去重键防止重复入账",
          en: "Enable idempotency guard for replay safety",
        },
        done: true,
      },
      {
        id: "ck-3",
        label: {
          zh: "通知华东财务值班群同步窗口",
          en: "Notify East-China treasury on-call channel",
        },
        done: false,
      },
      {
        id: "ck-4",
        label: {
          zh: "回放 5 分钟影子流量验证 P99 < 80ms",
          en: "Replay 5m shadow traffic to confirm P99 < 80ms",
        },
        done: false,
      },
    ],
    prompts: [
      { zh: "生成回滚 YAML", en: "Draft rollback YAML" },
      { zh: "核对受影响商户数", en: "Count impacted merchants" },
      { zh: "起草值班通告", en: "Draft on-call notice" },
    ],
    messages: [
      {
        id: "m-1",
        role: "operator",
        author: "Su Qian",
        title: "Settlement SRE",
        time: { zh: "14:12", en: "14:12" },
        content: {
          zh: "华东 SH-02 清分队列积压超过 1,800 笔，请分析最近 15 分钟慢查询并给出无损分流配置。",
          en: "SH-02 clearing queue crossed 1,800 pending batches. Analyze the last 15m slow queries and draft a lossless traffic split.",
        },
      },
      {
        id: "m-2",
        role: "assistant",
        author: "Orbit Copilot",
        title: "AI Ops Assistant",
        time: { zh: "14:12", en: "14:12" },
        content: {
          zh: "已检索过去 15 分钟链路追踪：92% 延迟来自批次锁竞争（表 ledger_batch_lock）。建议先将 35% 新增清分流平滑切至 HZ-01 双活集群，并开启批量合并提交。",
          en: "Analyzed 15m distributed traces: 92% latency comes from batch lock contention on ledger_batch_lock. Shift 35% incoming batches to HZ-01 active standby and enable micro-batch commits.",
        },
        snippet: {
          label: "routing-split-sh02.yaml",
          code: `trafficPolicy:\n  cluster: orbit-supply-cn\n  weights:\n    sh-02-primary: 65\n    hz-01-standby: 35\n  idempotencyWindow: 300s`,
        },
        sources: ["Runbook #RB-204", "Trace sh02-9941a"],
        actionLabel: { zh: "采纳并生成审批单", en: "Adopt as Approval Draft" },
        feedback: null,
        adopted: false,
      },
    ],
  },
  {
    id: "ch-quota",
    name: { zh: "EMEA 大客户配额评审", en: "EMEA Quota Review" },
    ticketId: "REQ-4074",
    tenant: "orbit-eu-west",
    priority: "normal",
    defaultSkin: "teal",
    summary: {
      zh: "北欧零售客户申请将月度 API 配额从 20M 提升至 50M，正在核对阶梯计费合同与限流桶参数。",
      en: "Nordic retail account requested a monthly API quota increase from 20M to 50M; checking tiered billing and burst buckets.",
    },
    checklist: [
      {
        id: "qk-1",
        label: {
          zh: "法务确认阶梯单价补充协议已归档",
          en: "Legal confirmed addendum pricing signed",
        },
        done: true,
      },
      {
        id: "qk-2",
        label: { zh: "开启 85% / 95% 双级用量告警", en: "Enable 85% & 95% usage threshold alerts" },
        done: true,
      },
      {
        id: "qk-3",
        label: { zh: "同步法兰克福边缘网关突发上限", en: "Sync Frankfurt edge gateway burst cap" },
        done: false,
      },
    ],
    prompts: [
      { zh: "测算月度峰值带宽", en: "Estimate peak bandwidth" },
      { zh: "检查合同到期日", en: "Verify contract expiry" },
      { zh: "生成计费变更摘要", en: "Summarize billing impact" },
    ],
    messages: [
      {
        id: "q-1",
        role: "operator",
        author: "M. Lindholm",
        title: "Account Ops",
        time: { zh: "11:40", en: "11:40" },
        content: {
          zh: "客户 Q4 促销下周上线，请核查 eu-west-1 网关承载余量并生成配额变更脚本。",
          en: "Customer Q4 promotion starts next week. Verify eu-west-1 gateway headroom and generate the quota update snippet.",
        },
      },
      {
        id: "q-2",
        role: "assistant",
        author: "Orbit Copilot",
        title: "AI Ops Assistant",
        time: { zh: "11:41", en: "11:41" },
        content: {
          zh: "法兰克福节点当前峰值利用率 51%，放行 50M/月配额后预计峰值利用率升至 63%，处于安全区间。已准备阶梯配额策略与 85% 自动提醒规则。",
          en: "Frankfurt edge currently peaks at 51% capacity; raising to 50M/mo lifts peak utilization to 63%, safely within SLA headroom. Prepared quota policy with 85% auto-alerting.",
        },
        snippet: {
          label: "quota-eu-west.json",
          code: `{\n  "tenant": "orbit-eu-west",\n  "monthlyQuota": 50000000,\n  "burstQps": 4500,\n  "alertThresholds": [0.85, 0.95]\n}`,
        },
        sources: ["Contract #EU-882", "Capacity Dashboard"],
        actionLabel: { zh: "同步至计费网关", en: "Stage to Metering Gateway" },
        feedback: null,
        adopted: false,
      },
    ],
  },
  {
    id: "ch-iam",
    name: { zh: "零信任密钥轮换预案", en: "Zero-Trust Key Rotation" },
    ticketId: "REQ-4082",
    tenant: "orbit-apac-fin",
    priority: "high",
    defaultSkin: "indigo",
    summary: {
      zh: "针对 142 个生产服务账号实施 24 小时短期凭证轮换，并自动剥离只读审计账号的写入权限。",
      en: "Enforcing 24h short-lived credentials across 142 production service accounts while removing write scopes from audit roles.",
    },
    checklist: [
      {
        id: "ik-1",
        label: {
          zh: "扫描历史 30 天内仍在使用的静态密钥",
          en: "Audit static keys used in last 30 days",
        },
        done: true,
      },
      {
        id: "ik-2",
        label: {
          zh: "开启双凭证 2 小时平滑重叠窗口",
          en: "Enable 2h dual-credential overlap window",
        },
        done: false,
      },
      {
        id: "ik-3",
        label: { zh: "演练吊销异常时的一键回退指令", en: "Dry-run emergency revoke fallback" },
        done: false,
      },
    ],
    prompts: [
      { zh: "列出高风险服务账号", en: "List high-risk accounts" },
      { zh: "生成双窗切换步骤", en: "Generate overlap rollout" },
      { zh: "输出审计合规报告", en: "Export compliance summary" },
    ],
    messages: [
      {
        id: "i-1",
        role: "operator",
        author: "Lin Wei",
        title: "SecOps Lead",
        time: { zh: "09:25", en: "09:25" },
        content: {
          zh: "请确认 142 个服务账号中有多少尚未接入 OIDC 短期签发，并给出灰度分批清单。",
          en: "Check how many of the 142 service accounts still rely on static secrets and draft a phased rotation plan.",
        },
      },
      {
        id: "i-2",
        role: "assistant",
        author: "Orbit Copilot",
        title: "AI Ops Assistant",
        time: { zh: "09:25", en: "09:25" },
        content: {
          zh: "共扫描 142 个账号：136 个已支持 OIDC 自动续期，仅 6 个旧版对账脚本需要开启 2 小时双密钥过渡窗口。建议分 3 批在低峰期完成切换。",
          en: "Scanned 142 accounts: 136 already support OIDC auto-renewal; 6 legacy reconciliation jobs require a 2-hour dual-key overlap window. Recommended 3 off-peak rollout waves.",
        },
        snippet: {
          label: "oidc-rotation-policy.yaml",
          code: `rotation:\n  ttl: 24h\n  overlapWindow: 2h\n  waves: [20, 50, 72]\n  revokeLegacyAfter: 48h`,
        },
        sources: ["IAM Audit #SEC-519", "OIDC Policy Guide"],
        actionLabel: { zh: "下发灰度轮换计划", en: "Queue Rotation Waves" },
        feedback: null,
        adopted: false,
      },
    ],
  },
];

export default function SemiContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channels, setChannels] = React.useState<ChannelThread[]>(INITIAL_CHANNELS);
  const [activeId, setActiveId] = React.useState<string>(INITIAL_CHANNELS[0].id);
  const [skin, setSkin] = React.useState<SemiSkinId>("default");
  const [draft, setDraft] = React.useState("");
  const [copiedId, setCopiedId] = React.useState<string | null>(null);
  const [approvedTicketIds, setApprovedTicketIds] = React.useState<Record<string, boolean>>({});

  const activeChannel = channels.find((c) => c.id === activeId) ?? channels[0];
  const completedChecks = activeChannel.checklist.filter((c) => c.done).length;
  const allChecked = completedChecks === activeChannel.checklist.length;
  const isTicketReady = Boolean(approvedTicketIds[activeChannel.ticketId]);

  const handleSelectChannel = (ch: ChannelThread) => {
    setActiveId(ch.id);
    setSkin(ch.defaultSkin);
  };

  const handleCopyCode = (msgId: string) => {
    setCopiedId(msgId);
    window.setTimeout(() => setCopiedId((prev) => (prev === msgId ? null : prev)), 1500);
  };

  const handleFeedback = (msgId: string, fb: "up" | "down") => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id !== activeChannel.id
          ? ch
          : {
              ...ch,
              messages: ch.messages.map((m) =>
                m.id === msgId ? { ...m, feedback: m.feedback === fb ? null : fb } : m
              ),
            }
      )
    );
  };

  const handleAdopt = (msgId: string) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id !== activeChannel.id
          ? ch
          : {
              ...ch,
              messages: ch.messages.map((m) => (m.id === msgId ? { ...m, adopted: true } : m)),
            }
      )
    );
  };

  const handleToggleCheck = (checkId: string) => {
    setChannels((prev) =>
      prev.map((ch) =>
        ch.id !== activeChannel.id
          ? ch
          : {
              ...ch,
              checklist: ch.checklist.map((item) =>
                item.id === checkId ? { ...item, done: !item.done } : item
              ),
            }
      )
    );
  };

  const sendMessage = (text: string) => {
    const cleaned = text.trim();
    if (!cleaned) return;
    const nowId = `u-${Date.now()}`;
    const replyId = `a-${Date.now() + 1}`;
    const userMsg: DialogueMessage = {
      id: nowId,
      role: "operator",
      author: isZh ? "当前值班工程师" : "On-Call Engineer",
      title: "Platform Ops",
      time: { zh: "刚刚", en: "Just now" },
      content: { zh: cleaned, en: cleaned },
    };
    const aiReply: DialogueMessage = {
      id: replyId,
      role: "assistant",
      author: "Orbit Copilot",
      title: "AI Ops Assistant",
      time: { zh: "刚刚", en: "Just now" },
      content: {
        zh: `已基于工单 ${activeChannel.ticketId}（${activeChannel.tenant}）实时遥测生成补充建议：建议优先保留 10% 金丝雀观察 10 分钟，确认错误率 < 0.02% 后再全量推进。`,
        en: `Generated live recommendation for ${activeChannel.ticketId} (${activeChannel.tenant}): hold a 10% canary slice for 10 minutes and promote once error rate stays below 0.02%.`,
      },
      sources: [`Ticket ${activeChannel.ticketId}`, "Live Telemetry"],
      actionLabel: { zh: "附加至审批回执", en: "Attach to Approval Log" },
      feedback: null,
      adopted: false,
    };

    setChannels((prev) =>
      prev.map((ch) =>
        ch.id !== activeChannel.id ? ch : { ...ch, messages: [...ch.messages, userMsg, aiReply] }
      )
    );
    setDraft("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  const activeSkinMeta = SEMI_SKINS.find((s) => s.id === skin) ?? SEMI_SKINS[0];

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className={`${getSemiSkinClass(skin)} min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6`}
    >
      <div className="mx-auto max-w-6xl space-y-4">
        {/* Top Copilot Workspace Bar */}
        <SemiCard className="p-4">
          <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-center">
            <div className="flex min-w-0 items-center gap-2.5">
              <OrbitMark className="h-7 w-7" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-sm font-bold text-[var(--smi-ink)]">
                    {isZh
                      ? "Orbit Copilot · AI 运营协同对话台"
                      : "Orbit Copilot · AI Ops Workbench"}
                  </h1>
                  <SemiTag tone="primary" dot>
                    {activeChannel.ticketId}
                  </SemiTag>
                  <SemiTag tone="neutral">{activeSkinMeta.label[locale]}</SemiTag>
                </div>
                <p className="truncate text-xs text-[var(--smi-ink-muted)]">
                  {activeChannel.summary[locale]}
                </p>
              </div>
            </div>
            <SemiSkinSwitcher skin={skin} onChange={setSkin} locale={locale} />
          </div>
        </SemiCard>

        {/* Three-Column Semi AI Ops Shell */}
        <div className="grid items-start gap-4 lg:grid-cols-12">
          {/* Left: Switchable Operational Channels */}
          <SemiCard className="min-w-0 space-y-2 p-3 lg:col-span-3">
            <div className="flex items-center justify-between px-1.5 py-1">
              <span className="text-[11px] font-bold tracking-[0.04em] text-[var(--smi-ink-muted)] uppercase">
                {isZh ? "进行中协同频道" : "Active Threads"}
              </span>
              <SemiTag tone="neutral">{channels.length}</SemiTag>
            </div>
            <div className="space-y-1.5">
              {channels.map((ch) => {
                const selected = ch.id === activeChannel.id;
                const doneCnt = ch.checklist.filter((c) => c.done).length;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleSelectChannel(ch)}
                    style={{
                      backgroundColor: selected ? "var(--smi-primary-soft)" : "transparent",
                      borderColor: selected ? "var(--smi-primary-border)" : "transparent",
                      borderRadius: "var(--smi-radius-sm)",
                    }}
                    className="smi-ctrl w-full cursor-pointer border p-2.5 text-left hover:bg-[var(--smi-fill-0)]"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span
                        className={`inline-flex min-w-0 items-center gap-1 text-xs font-bold ${
                          selected ? "text-[var(--smi-primary)]" : "text-[var(--smi-ink)]"
                        }`}
                      >
                        <SemiIcon icon={Hash} size="xs" />
                        <span className="truncate">{ch.name[locale]}</span>
                      </span>
                      {ch.priority === "high" && (
                        <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--smi-danger)]" />
                      )}
                    </div>
                    <div className="mt-1 flex items-center justify-between text-[11px] text-[var(--smi-ink-muted)]">
                      <span style={{ fontFamily: "var(--smi-font-mono)" }}>{ch.ticketId}</span>
                      <span className="smi-tabular">
                        {doneCnt}/{ch.checklist.length} {isZh ? "核查" : "checks"}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </SemiCard>

          {/* Center: Semi AI Chat Dialogue & Prompt Input */}
          <SemiCard className="flex min-w-0 flex-col gap-4 p-4 lg:col-span-6">
            <div
              style={{ borderColor: "var(--smi-border)" }}
              className="flex flex-wrap items-center justify-between gap-2 border-b pb-3"
            >
              <div className="flex items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--smi-primary-soft)",
                    color: "var(--smi-primary)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="flex h-7 w-7 items-center justify-center"
                >
                  <SemiIcon icon={Bot} size="sm" />
                </span>
                <div>
                  <div className="text-xs font-bold text-[var(--smi-ink)]">
                    {activeChannel.name[locale]}
                  </div>
                  <div className="text-[11px] text-[var(--smi-ink-muted)]">
                    {activeChannel.tenant} · {activeChannel.messages.length}{" "}
                    {isZh ? "条对话记录" : "messages"}
                  </div>
                </div>
              </div>
              <SemiTag tone={activeChannel.priority === "high" ? "danger" : "primary"}>
                {activeChannel.priority === "high"
                  ? isZh
                    ? "P1 加急排障"
                    : "P1 Urgent"
                  : isZh
                    ? "标准评审"
                    : "Standard"}
              </SemiTag>
            </div>

            {/* Dialogue Messages */}
            <div className="space-y-3.5">
              {activeChannel.messages.map((msg) => {
                const isAi = msg.role === "assistant";
                return (
                  <div
                    key={msg.id}
                    style={{
                      backgroundColor: isAi ? "var(--smi-fill-0)" : "var(--smi-bg-surface)",
                      borderColor: isAi ? "var(--smi-border)" : "var(--smi-primary-border)",
                      borderRadius: "var(--smi-radius-md)",
                    }}
                    className="smi-fade-up space-y-2.5 border p-3.5 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          style={{
                            backgroundColor: isAi ? "var(--smi-primary)" : "var(--smi-fill-2)",
                            color: isAi ? "var(--smi-ink-on-primary)" : "var(--smi-ink)",
                            borderRadius: "var(--smi-radius-xs)",
                          }}
                          className="flex h-5 w-5 items-center justify-center"
                        >
                          <SemiIcon icon={isAi ? Sparkles : User} size="xs" />
                        </span>
                        <span className="font-bold text-[var(--smi-ink)]">{msg.author}</span>
                        <span className="text-[11px] text-[var(--smi-ink-muted)]">{msg.title}</span>
                      </div>
                      <span className="smi-tabular text-[11px] text-[var(--smi-ink-muted)]">
                        {msg.time[locale]}
                      </span>
                    </div>

                    <p className="leading-relaxed text-[var(--smi-ink-secondary)]">
                      {msg.content[locale]}
                    </p>

                    {msg.snippet && (
                      <div
                        style={{
                          backgroundColor: "var(--smi-bg-surface)",
                          borderColor: "var(--smi-border-strong)",
                          borderRadius: "var(--smi-radius-sm)",
                        }}
                        className="overflow-hidden border"
                      >
                        <div
                          style={{
                            backgroundColor: "var(--smi-fill-0)",
                            borderColor: "var(--smi-border)",
                          }}
                          className="flex items-center justify-between border-b px-3 py-1.5"
                        >
                          <span
                            style={{ fontFamily: "var(--smi-font-mono)" }}
                            className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--smi-ink)]"
                          >
                            <SemiIcon
                              icon={Code2}
                              size="xs"
                              className="text-[var(--smi-primary)]"
                            />
                            <span>{msg.snippet.label}</span>
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopyCode(msg.id)}
                            className="inline-flex cursor-pointer items-center gap-1 text-[11px] font-medium text-[var(--smi-ink-muted)] hover:text-[var(--smi-ink)]"
                          >
                            <SemiIcon icon={copiedId === msg.id ? Check : Copy} size="xs" />
                            <span>
                              {copiedId === msg.id
                                ? isZh
                                  ? "已复制"
                                  : "Copied"
                                : isZh
                                  ? "复制"
                                  : "Copy"}
                            </span>
                          </button>
                        </div>
                        <pre
                          style={{ fontFamily: "var(--smi-font-mono)" }}
                          className="overflow-x-auto p-3 text-[11px] leading-relaxed text-[var(--smi-ink)]"
                        >
                          {msg.snippet.code}
                        </pre>
                      </div>
                    )}

                    {isAi && (
                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <div className="flex flex-wrap items-center gap-1.5">
                          {(msg.sources ?? []).map((src) => (
                            <SemiTag key={src} tone="neutral">
                              <SemiIcon icon={FileText} size="xs" />
                              <span>{src}</span>
                            </SemiTag>
                          ))}
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            aria-label="Helpful"
                            onClick={() => handleFeedback(msg.id, "up")}
                            style={{
                              backgroundColor:
                                msg.feedback === "up"
                                  ? "var(--smi-primary-soft)"
                                  : "var(--smi-fill-1)",
                              color:
                                msg.feedback === "up"
                                  ? "var(--smi-primary)"
                                  : "var(--smi-ink-muted)",
                              borderRadius: "var(--smi-radius-xs)",
                            }}
                            className="smi-ctrl cursor-pointer p-1.5"
                          >
                            <SemiIcon icon={ThumbsUp} size="xs" />
                          </button>
                          <button
                            type="button"
                            aria-label="Not helpful"
                            onClick={() => handleFeedback(msg.id, "down")}
                            style={{
                              backgroundColor:
                                msg.feedback === "down"
                                  ? "var(--smi-danger-soft)"
                                  : "var(--smi-fill-1)",
                              color:
                                msg.feedback === "down"
                                  ? "var(--smi-danger-ink)"
                                  : "var(--smi-ink-muted)",
                              borderRadius: "var(--smi-radius-xs)",
                            }}
                            className="smi-ctrl cursor-pointer p-1.5"
                          >
                            <SemiIcon icon={ThumbsDown} size="xs" />
                          </button>
                          {msg.actionLabel && (
                            <SemiButton
                              variant={msg.adopted ? "secondary" : "primary"}
                              size="sm"
                              onClick={() => handleAdopt(msg.id)}
                            >
                              <SemiIcon icon={msg.adopted ? CheckCircle2 : Sparkles} size="xs" />
                              <span>
                                {msg.adopted
                                  ? isZh
                                    ? "已采纳方案"
                                    : "Adopted"
                                  : msg.actionLabel[locale]}
                              </span>
                            </SemiButton>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Prompt Chips & Input Composer */}
            <div style={{ borderColor: "var(--smi-border)" }} className="space-y-2.5 border-t pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {activeChannel.prompts.map((p) => (
                  <button
                    key={p.en}
                    type="button"
                    onClick={() => sendMessage(p[locale])}
                    style={{
                      backgroundColor: "var(--smi-fill-0)",
                      borderColor: "var(--smi-border)",
                      borderRadius: "var(--smi-radius-xs)",
                    }}
                    className="smi-ctrl cursor-pointer border px-2.5 py-1 text-[11px] font-medium text-[var(--smi-ink-secondary)] hover:bg-[var(--smi-fill-1)] hover:text-[var(--smi-ink)]"
                  >
                    + {p[locale]}
                  </button>
                ))}
              </div>
              <form onSubmit={handleSubmit} className="flex items-center gap-2">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isZh
                      ? `向 Orbit Copilot 追问 ${activeChannel.ticketId} 细节或追加评论…`
                      : `Ask Orbit Copilot about ${activeChannel.ticketId} or add a note…`
                  }
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderColor: "var(--smi-border-strong)",
                    borderRadius: "var(--smi-radius-sm)",
                    color: "var(--smi-ink)",
                  }}
                  className="smi-ctrl smi-input-focus min-w-0 flex-1 border px-3 py-2 text-xs outline-none"
                />
                <SemiButton type="submit" variant="primary" size="md">
                  <SemiIcon icon={Send} size="xs" />
                  <span>{isZh ? "发送" : "Send"}</span>
                </SemiButton>
              </form>
            </div>
          </SemiCard>

          {/* Right: Pre-Flight Sign-Off Checklist */}
          <SemiCard className="min-w-0 space-y-4 p-4 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--smi-ink)]">
                <SemiIcon icon={ClipboardCheck} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "上线人工复核单" : "Release Checklist"}</span>
              </span>
              <span className="smi-tabular text-[11px] font-semibold text-[var(--smi-primary)]">
                {completedChecks}/{activeChannel.checklist.length}
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--smi-fill-1)",
                borderRadius: "var(--smi-radius-xs)",
              }}
              className="h-1.5 w-full overflow-hidden"
            >
              <div
                style={{
                  width: `${Math.round((completedChecks / activeChannel.checklist.length) * 100)}%`,
                  backgroundColor: allChecked ? "var(--smi-success)" : "var(--smi-primary)",
                }}
                className="h-full transition-all duration-200"
              />
            </div>

            <div className="space-y-2.5">
              {activeChannel.checklist.map((item) => (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="flex items-start gap-2.5 p-2.5"
                >
                  <div className="pt-0.5">
                    <SemiCheckbox
                      checked={item.done}
                      onChange={() => handleToggleCheck(item.id)}
                      ariaLabel={item.label[locale]}
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => handleToggleCheck(item.id)}
                    className={`cursor-pointer text-left text-xs leading-snug ${
                      item.done
                        ? "text-[var(--smi-ink-muted)] line-through"
                        : "font-medium text-[var(--smi-ink)]"
                    }`}
                  >
                    {item.label[locale]}
                  </button>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: isTicketReady
                  ? "var(--smi-success-soft)"
                  : "var(--smi-warning-soft)",
                borderRadius: "var(--smi-radius-sm)",
              }}
              className="space-y-2 p-3 text-xs"
            >
              <div className="flex items-center gap-1.5 font-semibold">
                <SemiIcon
                  icon={isTicketReady ? CheckCircle2 : ShieldAlert}
                  size="xs"
                  className={
                    isTicketReady
                      ? "text-[var(--smi-success-ink)]"
                      : "text-[var(--smi-warning-ink)]"
                  }
                />
                <span
                  style={{
                    color: isTicketReady ? "var(--smi-success-ink)" : "var(--smi-warning-ink)",
                  }}
                >
                  {isTicketReady
                    ? isZh
                      ? `${activeChannel.ticketId} 已通过变更闸门`
                      : `${activeChannel.ticketId} Cleared Gate`
                    : allChecked
                      ? isZh
                        ? "全部复核项已完成，可立即放行"
                        : "All checks complete — ready to release"
                      : isZh
                        ? "勾选完所有复核项后解锁放行"
                        : "Complete all checks to unlock release"}
                </span>
              </div>
              <SemiButton
                variant={isTicketReady ? "secondary" : "primary"}
                size="sm"
                className="w-full"
                disabled={!allChecked && !isTicketReady}
                onClick={() =>
                  setApprovedTicketIds((prev) => ({
                    ...prev,
                    [activeChannel.ticketId]: !prev[activeChannel.ticketId],
                  }))
                }
              >
                {isTicketReady
                  ? isZh
                    ? "撤回放行状态"
                    : "Revoke Clearance"
                  : isZh
                    ? "签署并放行变更"
                    : "Sign & Release Change"}
              </SemiButton>
            </div>
          </SemiCard>
        </div>
      </div>
    </div>
  );
}
