import { CheckCircle2, Clock, Lock, MessageSquare, Send, Sparkles, User } from "lucide-react";
import * as React from "react";
import {
  ZgdButton,
  ZgdIcon,
  ZgdTicketStatus,
  ZgdTopBar,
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
  name: { zh: string; en: string };
  tag: string;
  mode: "public" | "internal";
  snippet: { zh: string; en: string };
}

const INITIAL_THREAD: TicketMessage[] = [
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
      zh: "已在税务台账核验 SE556891-0102 有效，旧发票 INV-9041 已冲红，可直接使用“补发 VAT 发票”宏指令回复客户。",
      en: "Verified VAT ID SE556891-0102 in tax ledger and issued credit note for INV-9041. Safe to apply the Reissue VAT macro.",
    },
  },
];

const MACROS: SupportMacro[] = [
  {
    id: "macro-vat",
    name: { zh: "补发欧盟 VAT 修正发票", en: "Reissue Revised EU VAT Invoice" },
    tag: "vat_reissued",
    mode: "public",
    snippet: {
      zh: "您好 Mia，我们已将贵司欧盟 VAT 税号 SE556891-0102 同步至账单档案，并为您重新签发了修正版 PDF 发票（INV-9041-R1），请查阅附件。",
      en: "Hi Mia, we updated your billing profile with EU VAT ID SE556891-0102 and attached your revised invoice PDF (INV-9041-R1).",
    },
  },
  {
    id: "macro-escalate",
    name: { zh: "财务二线内部交接备注", en: "Internal Escalation · Billing Tier 2" },
    tag: "billing_tier2",
    mode: "internal",
    snippet: {
      zh: "@billing-ops 已核对原单号 INV-9041，请在日终结算批次前确认冲红凭证归档。",
      en: "@billing-ops Verified original INV-9041; please confirm credit note archival before end-of-day close.",
    },
  },
  {
    id: "macro-followup",
    name: { zh: "礼貌确认是否可关闭工单", en: "Calm Follow-Up & Close Check" },
    tag: "awaiting_confirm",
    mode: "public",
    snippet: {
      zh: "若修正后的账单信息均准确无误，您无需进一步操作；如有任何疑问，随时直接回复此邮件即可。",
      en: "If the updated invoice looks accurate, no further action is needed. Feel free to reply anytime if anything else comes up.",
    },
  },
];

export default function ZendeskGardenContentExample({ locale = "zh" }: { locale?: ZgdLocale }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<TicketMessage[]>(INITIAL_THREAD);
  const [ticketStatus, setTicketStatus] = React.useState<ZgdTicketState>("open");
  const [composerMode, setComposerMode] = React.useState<"public" | "internal">("public");
  const [draft, setDraft] = React.useState("");
  const [tags, setTags] = React.useState<string[]>(["billing_eu", "vat_invoice"]);
  const [macroToast, setMacroToast] = React.useState<string | null>(null);

  const isInternal = composerMode === "internal";

  const applyMacro = (macro: SupportMacro) => {
    setComposerMode(macro.mode);
    setDraft(isZh ? macro.snippet.zh : macro.snippet.en);
    setTags((prev) => (prev.includes(macro.tag) ? prev : [...prev, macro.tag]));
    setMacroToast(
      isZh
        ? `已套用宏指令「${macro.name.zh}」并添加标签 ${macro.tag}`
        : `Applied macro "${macro.name.en}" and added tag ${macro.tag}`
    );
  };

  const handleSubmit = (nextStatus: ZgdTicketState) => {
    const trimmed = draft.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${prev.length + 1}`,
        kind: isInternal ? "internal" : "public",
        author: isInternal
          ? isZh
            ? "当前坐席 (内部备注)"
            : "Active Agent (Internal Note)"
          : isZh
            ? "当前坐席 · HearthLine 支持"
            : "Active Agent · HearthLine Support",
        time: isZh ? "刚刚" : "Just now",
        body: { zh: trimmed, en: trimmed },
      },
    ]);
    setTicketStatus(nextStatus);
    setDraft("");
  };

  return (
    <div
      style={{
        backgroundColor: "var(--zgd-bg)",
        color: "var(--zgd-ink)",
        fontFamily: "var(--zgd-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <ZgdTopBar
        locale={locale}
        section={isZh ? "工单 #48291 · 多栏对话与宏侧栏" : "Ticket #48291 · Conversation & Macros"}
      />

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-5 sm:px-6">
        {/* Ticket Header Strip */}
        <section className="zgd-pane flex flex-wrap items-center justify-between gap-3 px-5 py-3.5">
          <div className="min-w-0 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{ color: "var(--zgd-ink-muted)" }}
                className="font-mono text-xs font-bold"
              >
                #48291
              </span>
              <ZgdTicketStatus status={ticketStatus} locale={locale} />
              <span
                style={{
                  backgroundColor: "var(--zgd-sand)",
                  color: "var(--zgd-terracotta-ink)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="zgd-tabular inline-flex items-center gap-1 px-2 py-0.5 font-mono text-[11px] font-bold"
              >
                <ZgdIcon icon={Clock} size="xs" />
                <span>SLA 00:42m</span>
              </span>
            </div>
            <h1 className="truncate text-base font-bold sm:text-lg">
              {isZh
                ? "欧盟 VAT 发票抬头显示旧注册地址"
                : "EU VAT invoice shows previous billing address"}
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {tags.map((tag) => (
              <span
                key={tag}
                style={{
                  backgroundColor: "var(--zgd-surface-warm)",
                  borderColor: "var(--zgd-border)",
                  color: "var(--zgd-ink-secondary)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="border px-2 py-0.5 font-mono text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {macroToast ? (
          <div
            style={{
              backgroundColor: "var(--zgd-solved-soft)",
              borderColor: "var(--zgd-solved)",
              color: "var(--zgd-solved-ink)",
              borderRadius: "var(--zgd-radius-md)",
            }}
            className="flex items-center justify-between gap-2 border px-4 py-2 text-xs font-semibold"
          >
            <span className="inline-flex items-center gap-1.5">
              <ZgdIcon icon={CheckCircle2} size="xs" />
              <span>{macroToast}</span>
            </span>
            <button
              type="button"
              onClick={() => setMacroToast(null)}
              className="zgd-focus underline"
            >
              {isZh ? "关闭" : "Dismiss"}
            </button>
          </div>
        ) : null}

        {/* Signature Three-Pane Low-Fatigue Workbench */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left Pane (3 cols): Ticket Properties & Requester Context */}
          <aside className="zgd-pane min-w-0 space-y-4 p-4 lg:col-span-3">
            <div className="flex items-center gap-2">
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
                <div className="truncate text-xs font-bold">Mia Lindqvist</div>
                <div style={{ color: "var(--zgd-ink-muted)" }} className="truncate text-[11px]">
                  Nordic Craft Studio
                </div>
              </div>
            </div>

            <dl className="space-y-2.5 text-xs">
              {[
                [isZh ? "订阅套餐" : "Plan", "Business Annual"],
                [isZh ? "渠道来源" : "Channel", "Email · EU Desk"],
                [isZh ? "负责人" : "Assignee", "S. Lind"],
                [isZh ? "优先级别" : "Priority", isZh ? "高 · 账务类" : "High · Billing"],
                [isZh ? "客户满意度" : "CSAT History", "98% (12 tickets)"],
              ].map(([k, v]) => (
                <div
                  key={k}
                  style={{ borderColor: "var(--zgd-border-subtle)" }}
                  className="flex justify-between gap-2 border-b pb-2"
                >
                  <dt style={{ color: "var(--zgd-ink-muted)" }}>{k}</dt>
                  <dd className="text-right font-semibold">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>

          {/* Center Pane (6 cols): Threaded Conversation + Dual-Mode Composer */}
          <section className="min-w-0 space-y-4 lg:col-span-6">
            <div className="zgd-pane space-y-3 p-4">
              {messages.map((msg) => {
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
              className="space-y-3 border p-4 transition-colors"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => setComposerMode("public")}
                    style={{
                      backgroundColor: !isInternal ? "var(--zgd-primary)" : "transparent",
                      color: !isInternal ? "var(--zgd-ink-on-primary)" : "var(--zgd-ink-secondary)",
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
                      ? "仅内部坐席可见，不会发给客户"
                      : "Private to agents — never emailed"
                    : isZh
                      ? "发送给 mia@nordiccraft.example"
                      : "Emails mia@nordiccraft.example"}
                </span>
              </div>

              <textarea
                rows={3}
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isInternal
                    ? isZh
                      ? "记录内部排查备注或 @ 财务同事..."
                      : "Write an internal escalation note..."
                    : isZh
                      ? "撰写温和清晰的客户回复，或点击右侧宏指令一键填充..."
                      : "Write a calm public reply, or insert a macro from the right rail..."
                }
                style={{
                  backgroundColor: isInternal ? "var(--zgd-note-bg)" : "var(--zgd-surface)",
                  color: isInternal ? "var(--zgd-note-ink)" : "var(--zgd-ink)",
                  borderColor: isInternal ? "var(--zgd-note-border)" : "var(--zgd-border)",
                  borderRadius: "var(--zgd-radius-sm)",
                }}
                className="zgd-focus w-full border p-3 text-xs leading-relaxed sm:text-sm"
              />

              <div className="flex flex-wrap items-center justify-end gap-2">
                <ZgdButton
                  size="sm"
                  variant="basic"
                  disabled={!draft.trim()}
                  onClick={() => handleSubmit("pending")}
                >
                  {isZh ? "提交为待客户回复" : "Submit as Pending"}
                </ZgdButton>
                <ZgdButton
                  size="sm"
                  variant="primary"
                  disabled={!draft.trim()}
                  onClick={() => handleSubmit("solved")}
                >
                  <ZgdIcon icon={Send} size="xs" />
                  <span>{isZh ? "提交并解决" : "Submit as Solved"}</span>
                </ZgdButton>
              </div>
            </div>
          </section>

          {/* Right Pane (3 cols): One-Click Macro Rail */}
          <aside className="zgd-well min-w-0 space-y-3 p-4 lg:col-span-3">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold">
                <ZgdIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "一键宏指令 (Macros)" : "Quick Macros"}</span>
              </span>
              <span style={{ color: "var(--zgd-ink-muted)" }} className="font-mono text-[10px]">
                {MACROS.length}
              </span>
            </div>

            <div className="space-y-2.5">
              {MACROS.map((macro) => (
                <button
                  key={macro.id}
                  type="button"
                  onClick={() => applyMacro(macro)}
                  style={{
                    backgroundColor: "var(--zgd-surface)",
                    borderColor: "var(--zgd-border)",
                    borderRadius: "var(--zgd-radius-sm)",
                  }}
                  className="zgd-focus w-full border p-3 text-left transition-colors"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="text-xs font-bold">
                      {isZh ? macro.name.zh : macro.name.en}
                    </span>
                  </div>
                  <p
                    style={{ color: "var(--zgd-ink-muted)" }}
                    className="mt-1 line-clamp-2 text-[11px] leading-snug"
                  >
                    {isZh ? macro.snippet.zh : macro.snippet.en}
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 font-mono text-[10px]">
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
          </aside>
        </div>
      </main>
    </div>
  );
}
