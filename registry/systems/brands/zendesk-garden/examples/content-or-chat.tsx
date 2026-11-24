import {
  CheckCircle2,
  ChevronDown,
  Clock,
  History,
  Inbox,
  Lock,
  MessageSquare,
  Plus,
  Search,
  Send,
  Sparkles,
  User,
  Users,
  X,
} from "lucide-react";
import * as React from "react";
import {
  CanopyLeafMark,
  ZgdButton,
  ZgdIcon,
  ZgdTicketStatus,
  type ZgdLocale,
  type ZgdTicketState,
} from "../primitives";

interface TicketMessage {
  id: string;
  kind: "customer" | "public" | "internal";
  author: string;
  time: string;
  body: { zh: string; en: string };
}

interface SupportMacro {
  id: string;
  slash: string;
  name: { zh: string; en: string };
  tag: string;
  mode: "public" | "internal";
  nextStatus?: ZgdTicketState;
  snippet: { zh: string; en: string };
}

interface WorkbenchTicket {
  id: string;
  subject: { zh: string; en: string };
  requester: string;
  email: string;
  org: string;
  plan: string;
  csat: string;
  sla: string;
  channel: string;
  assignee: string;
  priority: "Urgent" | "High" | "Normal" | "Low";
  type: "Incident" | "Question" | "Problem" | "Task";
  status: ZgdTicketState;
  tags: string[];
  history: { id: string; title: { zh: string; en: string }; date: string; csat: string }[];
  messages: TicketMessage[];
}

const INITIAL_TICKETS: WorkbenchTicket[] = [
  {
    id: "#48291",
    subject: {
      zh: "欧盟 VAT 发票抬头显示旧注册地址",
      en: "EU VAT invoice shows previous billing address",
    },
    requester: "Mia Lindqvist",
    email: "mia@nordiccraft.example",
    org: "Nordic Craft Studio",
    plan: "Business Annual",
    csat: "98% (12)",
    sla: "00:42m",
    channel: "Email · EU Desk",
    assignee: "S. Lind",
    priority: "High",
    type: "Task",
    status: "open",
    tags: ["billing_eu", "vat_invoice"],
    history: [
      {
        id: "#47902",
        title: { zh: "年度账单币种切换至 EUR", en: "Switch annual billing to EUR" },
        date: "Oct 14",
        csat: "5/5",
      },
      {
        id: "#47118",
        title: { zh: "新增财务只读席位", en: "Add finance light-agent seat" },
        date: "Sep 02",
        csat: "5/5",
      },
    ],
    messages: [
      {
        id: "m-1",
        kind: "customer",
        author: "Mia Lindqvist · Nordic Craft Studio",
        time: "10:12 CET",
        body: {
          zh: "您好，我们刚刚收到 11 月订阅的欧盟 VAT 发票，但上面仍显示搬迁前的哥本哈根旧办公地址，麻烦协助更新为 SE556891-0102 并重发 PDF。",
          en: "Hi team, our November EU VAT invoice still shows our old Copenhagen office address. Could you update it to SE556891-0102 and send a revised PDF?",
        },
      },
      {
        id: "m-2",
        kind: "internal",
        author: "S. Lind (Finance Ops)",
        time: "10:19 CET",
        body: {
          zh: "已在税务台账核验 SE556891-0102 有效，旧发票 INV-9041 已冲红，可输入 /vat 或点击右侧宏补发修正版 PDF。",
          en: "Verified VAT ID SE556891-0102 in tax ledger and issued credit note for INV-9041. Type /vat or apply the Reissue VAT macro.",
        },
      },
    ],
  },
  {
    id: "#48295",
    subject: {
      zh: "SAML 2.0 证书更新后坐席无法自动映射角色",
      en: "SAML 2.0 role mapping broken after cert rotation",
    },
    requester: "Henrik Dahl",
    email: "h.dahl@kattegat.example",
    org: "Kattegat Freight",
    plan: "Enterprise",
    csat: "94% (19)",
    sla: "00:18m",
    channel: "Web · Priority",
    assignee: "Unassigned",
    priority: "Urgent",
    type: "Incident",
    status: "new",
    tags: ["sso_saml", "enterprise_eu"],
    history: [
      {
        id: "#48011",
        title: { zh: "配置 SCIM 成员自动入离职", en: "Configure SCIM provisioning" },
        date: "Nov 03",
        csat: "5/5",
      },
      {
        id: "#46890",
        title: { zh: "IP 白名单网关扩容", en: "Expand IP allowlist CIDR" },
        date: "Aug 19",
        csat: "4/5",
      },
    ],
    messages: [
      {
        id: "m-10",
        kind: "customer",
        author: "Henrik Dahl · Kattegat Freight",
        time: "10:44 CET",
        body: {
          zh: "我们在 Okta 轮换了年度 X.509 签名证书后，12 位北欧坐席重新登录时均被降级为只读权限，请优先排查断言字段映射。",
          en: "After rotating our annual X.509 certificate in Okta, 12 Nordic agents dropped to light-agent read-only roles on sign-in. Please assist urgently.",
        },
      },
    ],
  },
  {
    id: "#48288",
    subject: {
      zh: "请求导出 Q3 工单满意度调查原始 CSV",
      en: "Request Q3 CSAT survey raw CSV export",
    },
    requester: "Clara Novak",
    email: "clara@veltro.example",
    org: "Veltro Design",
    plan: "Growth",
    csat: "100% (7)",
    sla: "03:15h",
    channel: "Email · EU Desk",
    assignee: "E. Solberg",
    priority: "Normal",
    type: "Question",
    status: "pending",
    tags: ["csat_export", "gdpr"],
    history: [
      {
        id: "#47551",
        title: { zh: "帮助中心自定义域名 SSL", en: "Custom Help Center SSL cert" },
        date: "Sep 28",
        csat: "5/5",
      },
    ],
    messages: [
      {
        id: "m-20",
        kind: "customer",
        author: "Clara Novak · Veltro Design",
        time: "08:50 CET",
        body: {
          zh: "我们需要向合规委员会提交 Q3 客服满意度明细，请问如何导出不包含客户邮箱的脱敏 CSV？",
          en: "We need Q3 satisfaction records for our compliance review. How can we export an anonymized CSV without customer emails?",
        },
      },
      {
        id: "m-21",
        kind: "public",
        author: "E. Solberg · HearthLine Support",
        time: "09:12 CET",
        body: {
          zh: "您好 Clara，您可以在「分析报表 → CSAT」中勾选 GDPR 脱敏模式直接导出。如需我们附带历史 Q2 数据，请随时回复确认。",
          en: "Hi Clara, you can enable GDPR Redaction under Analytics → CSAT before exporting CSV. Let us know if you also need Q2 archives included.",
        },
      },
    ],
  },
];

const MACROS: SupportMacro[] = [
  {
    id: "macro-vat",
    slash: "/vat",
    name: { zh: "补发欧盟 VAT 修正发票", en: "Reissue Revised EU VAT Invoice" },
    tag: "vat_reissued",
    mode: "public",
    nextStatus: "solved",
    snippet: {
      zh: "您好，我们已将贵司最新欧盟 VAT 税号同步至账单档案，并重新签发了修正版 PDF 发票（INV-9041-R1），请查收附件。",
      en: "Hi there, we updated your billing profile with the revised EU VAT ID and attached your reissued invoice PDF (INV-9041-R1).",
    },
  },
  {
    id: "macro-saml",
    slash: "/saml",
    name: { zh: "SAML 双证书过渡修复指南", en: "SAML Dual-Cert Role Restore" },
    tag: "saml_guided",
    mode: "public",
    nextStatus: "pending",
    snippet: {
      zh: "您好 Henrik，请开启「24 小时双证书并行」并核对 custom_role 断言大小写，我们已在后台为您保留了全部坐席组权限。",
      en: "Hi Henrik, please enable 24h dual-certificate overlap and verify the custom_role claim casing; all agent group permissions remain intact.",
    },
  },
  {
    id: "macro-escalate",
    slash: "/tier2",
    name: { zh: "账务 / 安全二线内部交接备注", en: "Internal Escalation · Tier 2" },
    tag: "escalated_tier2",
    mode: "internal",
    nextStatus: "open",
    snippet: {
      zh: "@tier2-ops 已完成一线日志复核，请在 SLA 截止前介入确认并补充处理回执。",
      en: "@tier2-ops Completed Tier-1 verification; please pick up before SLA window and confirm resolution details.",
    },
  },
  {
    id: "macro-followup",
    slash: "/close",
    name: { zh: "礼貌确认是否可关闭工单", en: "Calm Follow-Up & Close Check" },
    tag: "awaiting_confirm",
    mode: "public",
    nextStatus: "pending",
    snippet: {
      zh: "若当前方案已妥善解决您的问题，您无需进一步操作；如有任何疑问，随时直接回复此邮件即可。",
      en: "If everything looks right on your side, no further action is needed. Reply anytime if anything else comes up.",
    },
  },
];

export default function ZendeskGardenContentExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [tickets, setTickets] = React.useState<WorkbenchTicket[]>(INITIAL_TICKETS);
  const [activeTicketId, setActiveTicketId] = React.useState<string>("#48291");
  const [composerMode, setComposerMode] = React.useState<"public" | "internal">("public");
  const [draft, setDraft] = React.useState("");
  const [newTagInput, setNewTagInput] = React.useState("");
  const [macroSearch, setMacroSearch] = React.useState("");
  const [macroDrawerOpen, setMacroDrawerOpen] = React.useState(false);
  const [submitStatus, setSubmitStatus] = React.useState<ZgdTicketState>("solved");
  const [submitMenuOpen, setSubmitMenuOpen] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const ticket = tickets.find((t) => t.id === activeTicketId) ?? tickets[0];
  const isInternal = composerMode === "internal";

  const slashMatch = draft.trim().startsWith("/") ? draft.trim().toLowerCase() : null;
  const slashMacros = slashMatch
    ? MACROS.filter(
        (m) =>
          m.slash.includes(slashMatch) ||
          m.name.en.toLowerCase().includes(slashMatch.slice(1)) ||
          m.name.zh.toLowerCase().includes(slashMatch.slice(1))
      )
    : [];

  const filteredRailMacros = React.useMemo(() => {
    const q = macroSearch.trim().toLowerCase();
    if (!q) return MACROS;
    return MACROS.filter(
      (m) =>
        m.slash.includes(q) ||
        m.tag.includes(q) ||
        m.name.zh.toLowerCase().includes(q) ||
        m.name.en.toLowerCase().includes(q)
    );
  }, [macroSearch]);

  const updateActiveTicket = (updater: (t: WorkbenchTicket) => WorkbenchTicket) => {
    setTickets((prev) => prev.map((t) => (t.id === ticket.id ? updater(t) : t)));
  };

  const applyMacro = (macro: SupportMacro) => {
    setComposerMode(macro.mode);
    setDraft(isZh ? macro.snippet.zh : macro.snippet.en);
    if (macro.nextStatus) setSubmitStatus(macro.nextStatus);
    updateActiveTicket((t) => ({
      ...t,
      tags: t.tags.includes(macro.tag) ? t.tags : [...t.tags, macro.tag],
    }));
    setMacroDrawerOpen(false);
    setToast(
      isZh
        ? `已套用宏「${macro.name.zh}」并自动添加标签 ${macro.tag}`
        : `Applied macro "${macro.name.en}" and added tag ${macro.tag}`
    );
  };

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = newTagInput
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9_]/g, "_");
    if (!cleaned) return;
    updateActiveTicket((t) => ({
      ...t,
      tags: t.tags.includes(cleaned) ? t.tags : [...t.tags, cleaned],
    }));
    setNewTagInput("");
  };

  const removeTag = (tag: string) => {
    updateActiveTicket((t) => ({
      ...t,
      tags: t.tags.filter((item) => item !== tag),
    }));
  };

  const handleSubmit = (nextStatus: ZgdTicketState) => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    updateActiveTicket((t) => ({
      ...t,
      status: nextStatus,
      messages: [
        ...t.messages,
        {
          id: `m-${Date.now()}`,
          kind: isInternal ? "internal" : "public",
          author: isInternal
            ? isZh
              ? "S. Lind (内部备注)"
              : "S. Lind (Internal Note)"
            : isZh
              ? "S. Lind · HearthLine 支持"
              : "S. Lind · HearthLine Support",
          time: isZh ? "刚刚" : "Just now",
          body: { zh: trimmed, en: trimmed },
        },
      ],
    }));
    setDraft("");
    setSubmitMenuOpen(false);
    setToast(
      isZh
        ? `已提交${isInternal ? "内部备注" : "公开回复"}，工单 ${ticket.id} 状态更新为 ${nextStatus.toUpperCase()}。`
        : `Posted ${isInternal ? "internal note" : "public reply"} and marked ${ticket.id} as ${nextStatus.toUpperCase()}.`
    );
  };

  const statusSubmitLabel: Record<ZgdTicketState, { zh: string; en: string }> = {
    new: { zh: "提交为新工单", en: "Submit as New" },
    open: { zh: "提交为处理中", en: "Submit as Open" },
    pending: { zh: "提交为待客户回复", en: "Submit as Pending" },
    solved: { zh: "提交并解决", en: "Submit as Solved" },
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="flex min-h-full w-full overflow-x-hidden"
    >
      {/* Left Deep Kale Global Icon Rail */}
      <nav
        aria-label={isZh ? "坐席主导航轨" : "Agent Workspace Rail"}
        style={{
          backgroundColor: "var(--zgd-kale)",
          borderColor: "var(--zgd-kale-border)",
          color: "var(--zgd-kale-ink)",
        }}
        className="hidden w-14 shrink-0 flex-col items-center justify-between border-r py-3 sm:flex"
      >
        <div className="flex flex-col items-center gap-3">
          <CanopyLeafMark compact />
          <div className="flex flex-col items-center gap-1.5 pt-2">
            {[
              { id: "#48291", icon: Inbox, title: "#48291" },
              { id: "#48295", icon: MessageSquare, title: "#48295" },
              { id: "#48288", icon: Users, title: "#48288" },
            ].map((item) => {
              const active = activeTicketId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  title={item.title}
                  aria-label={`Open ticket ${item.id}`}
                  onClick={() => setActiveTicketId(item.id)}
                  style={{
                    backgroundColor: active ? "var(--zgd-kale-hover)" : "transparent",
                    color: active ? "var(--zgd-kale-ink)" : "var(--zgd-kale-muted)",
                    borderColor: active ? "var(--zgd-kale-border)" : "transparent",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus flex h-9 w-9 items-center justify-center border"
                >
                  <ZgdIcon icon={item.icon} size="md" />
                </button>
              );
            })}
          </div>
        </div>
        <span
          style={{
            backgroundColor: "var(--zgd-sand)",
            color: "var(--zgd-terracotta-ink)",
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full font-mono text-[11px] font-bold"
        >
          SL
        </span>
      </nav>

      {/* Main Workbench Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Multi-Ticket Tab Bar */}
        <header
          style={{
            backgroundColor: "var(--zgd-surface-warm)",
            borderColor: "var(--zgd-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3 pt-2"
        >
          <div className="flex min-w-0 flex-wrap items-center gap-1">
            {tickets.map((t) => {
              const active = t.id === ticket.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setActiveTicketId(t.id);
                    setDraft("");
                    setMacroDrawerOpen(false);
                  }}
                  style={{
                    backgroundColor: active ? "var(--zgd-surface)" : "transparent",
                    borderColor: active ? "var(--zgd-border)" : "transparent",
                    borderTopColor: active ? "var(--zgd-primary)" : "transparent",
                    color: active ? "var(--zgd-ink)" : "var(--zgd-ink-secondary)",
                  }}
                  className="zgd-focus inline-flex max-w-[200px] items-center gap-1.5 rounded-t border-x border-t-2 px-3 py-1.5 text-xs font-semibold transition-colors"
                >
                  <span
                    style={{
                      backgroundColor:
                        t.status === "solved"
                          ? "var(--zgd-solved)"
                          : t.status === "pending"
                            ? "var(--zgd-pending)"
                            : t.status === "new"
                              ? "var(--zgd-new)"
                              : "var(--zgd-open)",
                    }}
                    className="h-2 w-2 shrink-0 rounded-full"
                  />
                  <span className="font-mono font-bold">{t.id}</span>
                  <span style={{ color: "var(--zgd-ink-muted)" }} className="truncate">
                    {t.requester.split(" ")[0]}
                  </span>
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-2 pb-1.5">
            <span
              style={{
                backgroundColor: "var(--zgd-sand)",
                color: "var(--zgd-terracotta-ink)",
                borderRadius: "var(--zgd-radius-sm)",
              }}
              className="zgd-tabular inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[11px] font-bold"
            >
              <ZgdIcon icon={Clock} size="xs" />
              <span>SLA {ticket.sla}</span>
            </span>
          </div>
        </header>

        <main className="mx-auto w-full max-w-6xl space-y-4 px-4 py-4 sm:px-6">
          {/* Active Ticket Subject Banner */}
          <section className="zgd-pane flex flex-wrap items-center justify-between gap-3 px-4 py-3">
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-mono text-xs font-bold">{ticket.id}</span>
                <ZgdTicketStatus status={ticket.status} locale={locale} />
                <span style={{ color: "var(--zgd-ink-muted)" }} className="text-xs">
                  {ticket.channel}
                </span>
              </div>
              <h1 className="truncate text-base font-bold">
                {isZh ? ticket.subject.zh : ticket.subject.en}
              </h1>
            </div>
            <div className="flex items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--zgd-solved-soft)",
                  color: "var(--zgd-solved-ink)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="px-2 py-1 font-mono text-[11px] font-bold"
              >
                CSAT {ticket.csat}
              </span>
            </div>
          </section>

          {toast ? (
            <div
              role="status"
              style={{
                backgroundColor: "var(--zgd-solved-soft)",
                borderColor: "var(--zgd-solved)",
                color: "var(--zgd-solved-ink)",
                borderRadius: "var(--zgd-radius-md)",
              }}
              className="zgd-pane-reveal flex items-center justify-between gap-2 border px-4 py-2 text-xs font-semibold"
            >
              <span className="inline-flex items-center gap-1.5">
                <ZgdIcon icon={CheckCircle2} size="xs" />
                <span>{toast}</span>
              </span>
              <button type="button" onClick={() => setToast(null)} className="zgd-focus underline">
                {isZh ? "关闭" : "Dismiss"}
              </button>
            </div>
          ) : null}

          {/* Signature Three-Pane Low-Fatigue Workbench */}
          <div className="grid gap-4 lg:grid-cols-12">
            {/* Left Pane (3 cols): Interactive Ticket Properties & Editable Tags */}
            <aside className="zgd-pane min-w-0 space-y-3.5 p-4 lg:col-span-3">
              <h2
                style={{ color: "var(--zgd-ink-muted)" }}
                className="font-mono text-[10px] font-bold tracking-[0.06em] uppercase"
              >
                {isZh ? "工单属性" : "TICKET PROPERTIES"}
              </h2>

              <div className="space-y-3 text-xs">
                <label className="block space-y-1">
                  <span style={{ color: "var(--zgd-ink-secondary)" }} className="font-semibold">
                    {isZh ? "负责坐席" : "Assignee"}
                  </span>
                  <select
                    value={ticket.assignee}
                    onChange={(e) =>
                      updateActiveTicket((t) => ({ ...t, assignee: e.target.value }))
                    }
                    className="zgd-input w-full px-2.5 py-1.5 text-xs font-semibold"
                  >
                    {["S. Lind", "E. Solberg", "M. Holm", "Unassigned"].map((a) => (
                      <option key={a} value={a}>
                        {a}
                      </option>
                    ))}
                  </select>
                </label>

                <div className="grid grid-cols-2 gap-2">
                  <label className="block space-y-1">
                    <span style={{ color: "var(--zgd-ink-secondary)" }} className="font-semibold">
                      {isZh ? "优先级" : "Priority"}
                    </span>
                    <select
                      value={ticket.priority}
                      onChange={(e) =>
                        updateActiveTicket((t) => ({
                          ...t,
                          priority: e.target.value as WorkbenchTicket["priority"],
                        }))
                      }
                      className="zgd-input w-full px-2 py-1.5 text-xs font-semibold"
                    >
                      {(["Urgent", "High", "Normal", "Low"] as const).map((p) => (
                        <option key={p} value={p}>
                          {p}
                        </option>
                      ))}
                    </select>
                  </label>

                  <label className="block space-y-1">
                    <span style={{ color: "var(--zgd-ink-secondary)" }} className="font-semibold">
                      {isZh ? "工单类型" : "Type"}
                    </span>
                    <select
                      value={ticket.type}
                      onChange={(e) =>
                        updateActiveTicket((t) => ({
                          ...t,
                          type: e.target.value as WorkbenchTicket["type"],
                        }))
                      }
                      className="zgd-input w-full px-2 py-1.5 text-xs font-semibold"
                    >
                      {(["Incident", "Question", "Problem", "Task"] as const).map((tp) => (
                        <option key={tp} value={tp}>
                          {tp}
                        </option>
                      ))}
                    </select>
                  </label>
                </div>

                {/* Editable Tags */}
                <div className="space-y-1.5 pt-1">
                  <span
                    style={{ color: "var(--zgd-ink-secondary)" }}
                    className="block font-semibold"
                  >
                    {isZh ? "工单标签 (Tags)" : "Tags"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ticket.tags.map((tag) => (
                      <span
                        key={tag}
                        style={{
                          backgroundColor: "var(--zgd-surface-warm)",
                          borderColor: "var(--zgd-border)",
                          color: "var(--zgd-ink-secondary)",
                          borderRadius: "var(--zgd-radius-sm)",
                        }}
                        className="inline-flex items-center gap-1 border px-2 py-0.5 font-mono text-[10px] font-semibold"
                      >
                        <span>{tag}</span>
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          aria-label={`Remove tag ${tag}`}
                          className="zgd-focus rounded hover:opacity-70"
                        >
                          <ZgdIcon icon={X} size="xs" />
                        </button>
                      </span>
                    ))}
                  </div>
                  <form onSubmit={handleAddTag} className="flex gap-1 pt-1">
                    <input
                      type="text"
                      value={newTagInput}
                      onChange={(e) => setNewTagInput(e.target.value)}
                      placeholder={isZh ? "添加标签..." : "Add tag..."}
                      className="zgd-input min-w-0 flex-1 px-2 py-1 font-mono text-[11px]"
                    />
                    <button
                      type="submit"
                      aria-label={isZh ? "添加标签" : "Add tag"}
                      style={{
                        backgroundColor: "var(--zgd-surface-warm)",
                        borderColor: "var(--zgd-border)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus flex h-7 w-7 shrink-0 items-center justify-center border"
                    >
                      <ZgdIcon icon={Plus} size="xs" />
                    </button>
                  </form>
                </div>
              </div>
            </aside>

            {/* Center Pane (6 cols): Conversation Thread + Dual-Mode Composer */}
            <section className="min-w-0 space-y-4 lg:col-span-6">
              <div className="zgd-pane space-y-3 p-4">
                {ticket.messages.map((msg) => {
                  const isNote = msg.kind === "internal";
                  const isCust = msg.kind === "customer";
                  return (
                    <article
                      key={msg.id}
                      style={{
                        backgroundColor: isNote
                          ? "var(--zgd-note-bg)"
                          : isCust
                            ? "var(--zgd-bg)"
                            : "var(--zgd-primary-soft)",
                        borderColor: isNote
                          ? "var(--zgd-note-border)"
                          : isCust
                            ? "var(--zgd-border)"
                            : "var(--zgd-primary)",
                        color: isNote ? "var(--zgd-note-ink)" : "var(--zgd-ink)",
                        borderRadius: "var(--zgd-radius-md)",
                      }}
                      className="zgd-pane-reveal space-y-1.5 border p-3.5"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold">
                          {isNote ? <ZgdIcon icon={Lock} size="xs" /> : null}
                          <span>{msg.author}</span>
                        </span>
                        <span
                          style={{
                            color: isNote ? "var(--zgd-note-ink)" : "var(--zgd-ink-muted)",
                          }}
                          className="zgd-tabular font-mono text-[11px]"
                        >
                          {msg.time}
                        </span>
                      </div>
                      <p className="text-xs leading-relaxed sm:text-sm">
                        {isZh ? msg.body.zh : msg.body.en}
                      </p>
                    </article>
                  );
                })}
              </div>

              {/* Signature Public Reply vs Warm Ochre Internal Note Composer */}
              <div
                style={{
                  backgroundColor: isInternal ? "var(--zgd-note-bg)" : "var(--zgd-surface)",
                  borderColor: isInternal ? "var(--zgd-note-border)" : "var(--zgd-border)",
                  borderRadius: "var(--zgd-radius-md)",
                }}
                className="relative space-y-3 border p-4 transition-colors"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => setComposerMode("public")}
                      style={{
                        backgroundColor: !isInternal ? "var(--zgd-primary)" : "transparent",
                        color: !isInternal ? "var(--zgd-ink-on-primary)" : "var(--zgd-note-ink)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                    >
                      <ZgdIcon icon={MessageSquare} size="xs" />
                      <span>{isZh ? "公开回复" : "Public Reply"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setComposerMode("internal")}
                      style={{
                        backgroundColor: isInternal ? "var(--zgd-note-border)" : "transparent",
                        color: isInternal ? "var(--zgd-ink)" : "var(--zgd-ink-secondary)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold"
                    >
                      <ZgdIcon icon={Lock} size="xs" />
                      <span>{isZh ? "内部备注" : "Internal Note"}</span>
                    </button>
                  </div>
                  <span
                    style={{
                      color: isInternal ? "var(--zgd-note-ink)" : "var(--zgd-ink-muted)",
                    }}
                    className="text-[11px] font-semibold"
                  >
                    {isInternal
                      ? isZh
                        ? "仅团队坐席可见 · 不会发给客户"
                        : "Private to agents — never emailed"
                      : `${isZh ? "回复给" : "To"} ${ticket.email}`}
                  </span>
                </div>

                {/* Inline / Slash-Macro Autocomplete Popup */}
                {slashMacros.length > 0 ? (
                  <div
                    style={{
                      backgroundColor: "var(--zgd-surface)",
                      borderColor: "var(--zgd-primary)",
                      boxShadow: "var(--zgd-shadow-md)",
                      borderRadius: "var(--zgd-radius-md)",
                    }}
                    className="zgd-pane-reveal space-y-1 border p-2"
                  >
                    <div
                      style={{ color: "var(--zgd-primary-ink)" }}
                      className="px-2 py-0.5 font-mono text-[10px] font-bold uppercase"
                    >
                      {isZh ? "匹配到的 / 快捷宏指令" : "MATCHING / SLASH MACROS"}
                    </div>
                    {slashMacros.map((m) => (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => applyMacro(m)}
                        style={{ borderRadius: "var(--zgd-radius-sm)" }}
                        className="zgd-focus zgd-row-interactive flex w-full items-center justify-between gap-2 px-2.5 py-1.5 text-left text-xs"
                      >
                        <span className="font-semibold">
                          <span
                            style={{ color: "var(--zgd-primary-ink)" }}
                            className="mr-1.5 font-mono font-bold"
                          >
                            {m.slash}
                          </span>
                          {isZh ? m.name.zh : m.name.en}
                        </span>
                        <span
                          style={{ color: "var(--zgd-ink-muted)" }}
                          className="font-mono text-[10px]"
                        >
                          +{m.tag}
                        </span>
                      </button>
                    ))}
                  </div>
                ) : null}

                <textarea
                  rows={3}
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={
                    isInternal
                      ? isZh
                        ? "撰写内部备注，或输入 /tier2 调出交接宏..."
                        : "Write a private internal note, or type /tier2 for macros..."
                      : isZh
                        ? "撰写温和清晰的客户回复，或输入 /vat、/saml 触发快捷宏..."
                        : "Write a calm public reply, or type /vat or /saml for slash macros..."
                  }
                  style={{
                    backgroundColor: isInternal ? "var(--zgd-note-bg)" : "var(--zgd-surface)",
                    color: isInternal ? "var(--zgd-note-ink)" : "var(--zgd-ink)",
                    borderColor: isInternal ? "var(--zgd-note-border)" : "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus w-full border p-3 text-xs leading-relaxed sm:text-sm"
                />

                {/* Composer Footer: Apply Macro Drawer + Submit Status Split Button */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="relative">
                    <ZgdButton
                      size="sm"
                      variant="basic"
                      onClick={() => setMacroDrawerOpen((v) => !v)}
                    >
                      <ZgdIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "插入宏指令" : "Apply Macro"}</span>
                      <ZgdIcon icon={ChevronDown} size="xs" />
                    </ZgdButton>

                    {macroDrawerOpen ? (
                      <div
                        style={{
                          backgroundColor: "var(--zgd-surface)",
                          borderColor: "var(--zgd-border)",
                          boxShadow: "var(--zgd-shadow-md)",
                          borderRadius: "var(--zgd-radius-md)",
                        }}
                        className="zgd-pane-reveal absolute bottom-full left-0 z-20 mb-2 w-64 border p-1.5"
                      >
                        {MACROS.map((m) => (
                          <button
                            key={m.id}
                            type="button"
                            onClick={() => applyMacro(m)}
                            style={{ borderRadius: "var(--zgd-radius-sm)" }}
                            className="zgd-focus zgd-row-interactive flex w-full items-center justify-between gap-2 px-2.5 py-2 text-left text-xs"
                          >
                            <span className="truncate font-semibold">
                              {isZh ? m.name.zh : m.name.en}
                            </span>
                            <span
                              style={{ color: "var(--zgd-primary-ink)" }}
                              className="shrink-0 font-mono text-[10px]"
                            >
                              {m.slash}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>

                  {/* Submit Split Button (Pending / Open / Solved) */}
                  <div className="relative inline-flex items-stretch">
                    <ZgdButton
                      size="sm"
                      variant="primary"
                      disabled={!draft.trim()}
                      onClick={() => handleSubmit(submitStatus)}
                      className="rounded-r-none"
                    >
                      <ZgdIcon icon={Send} size="xs" />
                      <span>
                        {isZh
                          ? statusSubmitLabel[submitStatus].zh
                          : statusSubmitLabel[submitStatus].en}
                      </span>
                    </ZgdButton>
                    <button
                      type="button"
                      onClick={() => setSubmitMenuOpen((v) => !v)}
                      aria-label={isZh ? "选择提交状态" : "Select submit status"}
                      style={{
                        backgroundColor: "var(--zgd-primary-hover)",
                        color: "var(--zgd-ink-on-primary)",
                        borderTopRightRadius: "var(--zgd-radius-sm)",
                        borderBottomRightRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus flex items-center px-2 transition-opacity hover:opacity-90"
                    >
                      <ZgdIcon icon={ChevronDown} size="xs" />
                    </button>

                    {submitMenuOpen ? (
                      <div
                        style={{
                          backgroundColor: "var(--zgd-surface)",
                          borderColor: "var(--zgd-border)",
                          boxShadow: "var(--zgd-shadow-md)",
                          borderRadius: "var(--zgd-radius-md)",
                        }}
                        className="zgd-pane-reveal absolute right-0 bottom-full z-20 mb-2 w-48 border p-1.5"
                      >
                        {(["open", "pending", "solved"] as const).map((st) => (
                          <button
                            key={st}
                            type="button"
                            onClick={() => {
                              setSubmitStatus(st);
                              setSubmitMenuOpen(false);
                            }}
                            style={{
                              backgroundColor:
                                submitStatus === st ? "var(--zgd-primary-soft)" : "transparent",
                              borderRadius: "var(--zgd-radius-sm)",
                            }}
                            className="zgd-focus zgd-row-interactive flex w-full items-center justify-between px-2.5 py-1.5 text-left text-xs font-semibold"
                          >
                            <span>
                              {isZh ? statusSubmitLabel[st].zh : statusSubmitLabel[st].en}
                            </span>
                          </button>
                        ))}
                      </div>
                    ) : null}
                  </div>
                </div>
              </div>
            </section>

            {/* Right Pane (3 cols): Customer Context + Interaction History + Quick Macros */}
            <aside className="min-w-0 space-y-4 lg:col-span-3">
              {/* Customer Context Card */}
              <div className="zgd-pane space-y-3 p-4">
                <div className="flex items-center gap-2.5">
                  <span
                    style={{
                      backgroundColor: "var(--zgd-sand)",
                      color: "var(--zgd-terracotta-ink)",
                    }}
                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full"
                  >
                    <ZgdIcon icon={User} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold">{ticket.requester}</div>
                    <div style={{ color: "var(--zgd-ink-muted)" }} className="truncate text-[11px]">
                      {ticket.org}
                    </div>
                  </div>
                </div>

                <dl className="space-y-1.5 text-[11px]">
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--zgd-ink-muted)" }}>{isZh ? "套餐" : "Plan"}</dt>
                    <dd className="font-semibold">{ticket.plan}</dd>
                  </div>
                  <div className="flex justify-between gap-2">
                    <dt style={{ color: "var(--zgd-ink-muted)" }}>Email</dt>
                    <dd className="truncate font-mono">{ticket.email}</dd>
                  </div>
                </dl>

                {/* Past Interaction History */}
                <div
                  style={{ borderColor: "var(--zgd-border-subtle)" }}
                  className="space-y-1.5 border-t pt-2.5"
                >
                  <div
                    style={{ color: "var(--zgd-ink-muted)" }}
                    className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase"
                  >
                    <ZgdIcon icon={History} size="xs" />
                    <span>{isZh ? "历史交互记录" : "INTERACTION HISTORY"}</span>
                  </div>
                  {ticket.history.map((h) => (
                    <button
                      key={h.id}
                      type="button"
                      onClick={() =>
                        setToast(
                          isZh
                            ? `历史工单 ${h.id}（${h.date}）客户满意度 ${h.csat}。`
                            : `Past ticket ${h.id} (${h.date}) closed with CSAT ${h.csat}.`
                        )
                      }
                      style={{
                        backgroundColor: "var(--zgd-bg)",
                        borderColor: "var(--zgd-border-subtle)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus zgd-row-interactive block w-full border px-2.5 py-1.5 text-left text-[11px]"
                    >
                      <div className="flex items-center justify-between font-mono text-[10px]">
                        <span className="font-bold">{h.id}</span>
                        <span style={{ color: "var(--zgd-solved-ink)" }}>{h.csat}</span>
                      </div>
                      <div style={{ color: "var(--zgd-ink-secondary)" }} className="truncate">
                        {isZh ? h.title.zh : h.title.en}
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Searchable One-Click Macro Rail */}
              <div className="zgd-well space-y-2.5 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                    <ZgdIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "一键宏指令" : "Quick Macros"}</span>
                  </span>
                  <span style={{ color: "var(--zgd-ink-muted)" }} className="font-mono text-[10px]">
                    {filteredRailMacros.length}
                  </span>
                </div>

                <div className="relative">
                  <span
                    style={{ color: "var(--zgd-ink-muted)" }}
                    className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2"
                  >
                    <ZgdIcon icon={Search} size="xs" />
                  </span>
                  <input
                    type="search"
                    value={macroSearch}
                    onChange={(e) => setMacroSearch(e.target.value)}
                    placeholder={isZh ? "筛选宏或 / 指令..." : "Filter macros or /cmd..."}
                    className="zgd-input w-full py-1 pr-2.5 pl-7 text-[11px]"
                  />
                </div>

                <div className="space-y-2">
                  {filteredRailMacros.map((macro) => (
                    <button
                      key={macro.id}
                      type="button"
                      onClick={() => applyMacro(macro)}
                      style={{
                        backgroundColor: "var(--zgd-surface)",
                        borderColor: "var(--zgd-border)",
                        borderRadius: "var(--zgd-radius-sm)",
                      }}
                      className="zgd-focus zgd-row-interactive w-full border p-2.5 text-left transition-colors"
                    >
                      <div className="flex items-center justify-between gap-1 text-xs">
                        <span className="truncate font-bold">
                          {isZh ? macro.name.zh : macro.name.en}
                        </span>
                        <span
                          style={{ color: "var(--zgd-primary-ink)" }}
                          className="shrink-0 font-mono text-[10px] font-bold"
                        >
                          {macro.slash}
                        </span>
                      </div>
                      <div className="mt-1.5 flex items-center justify-between gap-2 font-mono text-[10px]">
                        <span
                          style={{
                            color:
                              macro.mode === "internal"
                                ? "var(--zgd-note-ink)"
                                : "var(--zgd-primary-ink)",
                          }}
                          className="font-bold uppercase"
                        >
                          {macro.mode}
                        </span>
                        <span style={{ color: "var(--zgd-ink-muted)" }}>+{macro.tag}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </main>
      </div>
    </div>
  );
}
