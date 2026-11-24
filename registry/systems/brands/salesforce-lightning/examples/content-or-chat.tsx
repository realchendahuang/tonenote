import {
  Calendar,
  Check,
  CheckSquare,
  ChevronDown,
  ChevronRight,
  Mail,
  MessageSquare,
  PhoneCall,
  Send,
  ThumbsUp,
  UserPlus,
} from "lucide-react";
import * as React from "react";
import {
  LdsBadge,
  LdsButton,
  LdsCard,
  LdsIcon,
  LdsLightningHeader,
  LdsObjectBadge,
  LdsUtilityBar,
} from "../primitives";

type ActivityType = "call" | "email" | "task" | "chatter";

interface ActivityEntry {
  id: string;
  type: ActivityType;
  author: string;
  title: string;
  detail: string;
  outcome?: string;
  time: string;
  done: boolean;
  likes: number;
  liked: boolean;
  replies: Array<{ id: string; author: string; text: string }>;
}

export default function LightningContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [composerTab, setComposerTab] = React.useState<ActivityType>("call");
  const [filterType, setFilterType] = React.useState<"all" | ActivityType>("all");
  const [subject, setSubject] = React.useState("");
  const [notes, setNotes] = React.useState("");
  const [outcome, setOutcome] = React.useState(isZh ? "已接通 · 积极推进" : "Connected · Positive");
  const [followingAccount, setFollowingAccount] = React.useState(true);
  const [expandedId, setExpandedId] = React.useState<string | null>("a1");
  const [replyDrafts, setReplyDrafts] = React.useState<Record<string, string>>({});
  const [statusBanner, setStatusBanner] = React.useState<string | null>(null);

  const [entries, setEntries] = React.useState<ActivityEntry[]>([
    {
      id: "a1",
      type: "call",
      author: "Lin Yue",
      title: isZh ? "安全合规架构复核通话" : "Security Compliance Architecture Call",
      detail: isZh
        ? "与 Northstar IT Security Lead 确认 SOC2 Type II 审计附件、SAML 2.0 单点登录与区域加密密钥要求，技术评审无阻塞项。"
        : "Reviewed SOC2 Type II attestation packet, SAML 2.0 SSO scope, and regional KMS encryption keys with IT Security Lead; zero technical blockers.",
      outcome: isZh ? "已接通 · 技术通过" : "Connected · Technical Sign-off",
      time: "14:20",
      done: true,
      likes: 3,
      liked: false,
      replies: [
        {
          id: "r1",
          author: "David Park (SecOps)",
          text: isZh
            ? "已归档 SOC2 附件至采购合规库。"
            : "Archived SOC2 attestation to procurement compliance vault.",
        },
      ],
    },
    {
      id: "a2",
      type: "chatter",
      author: "Kenji Sato",
      title: isZh
        ? "@Lin Yue 多年度阶梯折扣审批已通过"
        : "@Lin Yue Multi-year tiered discount approved",
      detail: isZh
        ? "Deal Desk 已核准 3 年期 650 席位 14% 阶梯折扣，主报价 Q-4102 可直接发送客户采购团队。"
        : "Deal Desk approved 14% tiered multi-year discount for 650 seats; Primary Quote Q-4102 is cleared to send.",
      time: "12:40",
      done: true,
      likes: 4,
      liked: true,
      replies: [],
    },
    {
      id: "a3",
      type: "email",
      author: "Lin Yue",
      title: isZh
        ? "发送 FY27 多区域报价单 v3 与上线里程碑"
        : "Sent FY27 Multi-Region Quote v3 & Rollout Plan",
      detail: isZh
        ? "附带 3 年期席位阶梯折扣、亚太/欧洲双活部署方案与分阶段培训排期。"
        : "Included 3-year tiered seat schedule, APAC/EU active-active deployment brief, and phased enablement plan.",
      time: "11:05",
      done: true,
      likes: 1,
      liked: false,
      replies: [],
    },
    {
      id: "a4",
      type: "task",
      author: "Claire Moreau",
      title: isZh ? "法务主服务协议 (MSA) 红线终审" : "Legal MSA Redline Final Sign-Off",
      detail: isZh
        ? "跟进法务团队确认第 8.2 条数据驻留补充条款，争取周五前完成双方签署。"
        : "Follow up with legal counsel on Clause 8.2 regional data residency addendum ahead of Friday signature.",
      time: isZh ? "明日截止" : "Due Tomorrow",
      done: false,
      likes: 0,
      liked: false,
      replies: [],
    },
  ]);

  const visibleEntries = entries.filter((e) =>
    filterType === "all" ? true : e.type === filterType
  );

  const addActivity = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subject.trim()) return;
    const created: ActivityEntry = {
      id: `a-${Date.now()}`,
      type: composerTab,
      author: "Lin Yue",
      title: subject.trim(),
      detail:
        notes.trim() ||
        (isZh
          ? "通过客户活动与 Chatter 面板实时记录。"
          : "Logged live via Account Activity & Chatter."),
      outcome: composerTab === "call" ? outcome : undefined,
      time: isZh ? "刚刚" : "Just now",
      done: composerTab !== "task",
      likes: 0,
      liked: false,
      replies: [],
    };
    setEntries((prev) => [created, ...prev]);
    setExpandedId(created.id);
    setSubject("");
    setNotes("");
    setStatusBanner(isZh ? "新活动已写入客户时间线" : "New activity posted to account timeline");
  };

  const addReply = (entryId: string, e: React.FormEvent) => {
    e.preventDefault();
    const text = (replyDrafts[entryId] ?? "").trim();
    if (!text) return;
    setEntries((prev) =>
      prev.map((item) =>
        item.id === entryId
          ? {
              ...item,
              replies: [...item.replies, { id: `rep-${Date.now()}`, author: "Lin Yue", text }],
            }
          : item
      )
    );
    setReplyDrafts((prev) => ({ ...prev, [entryId]: "" }));
  };

  const toggleLike = (entryId: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === entryId
          ? { ...item, liked: !item.liked, likes: item.liked ? item.likes - 1 : item.likes + 1 }
          : item
      )
    );
  };

  const iconFor = (type: ActivityType) =>
    type === "call"
      ? PhoneCall
      : type === "email"
        ? Mail
        : type === "task"
          ? CheckSquare
          : MessageSquare;

  const bgFor = (type: ActivityType) =>
    type === "call"
      ? "var(--lds-obj-contact)"
      : type === "email"
        ? "var(--lds-brand)"
        : type === "task"
          ? "var(--lds-obj-opportunity)"
          : "var(--lds-obj-account)";

  return (
    <div
      style={{
        backgroundColor: "var(--lds-bg)",
        color: "var(--lds-ink)",
        fontFamily: "var(--lds-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <LdsLightningHeader
        locale={locale}
        activeTab="chatter"
        onQuickAction={(msg) => setStatusBanner(msg)}
      />

      <div className="mx-auto max-w-6xl space-y-4 px-4 pt-4 sm:px-6 lg:px-8">
        {/* Account Highlights Record Header */}
        <LdsCard className="overflow-hidden">
          <div
            style={{
              backgroundColor: "var(--lds-surface-alt)",
              borderBottom: "1px solid var(--lds-border-subtle)",
            }}
            className="flex flex-wrap items-center justify-between gap-3 p-4"
          >
            <div className="flex min-w-0 items-center gap-3">
              <LdsObjectBadge object="account" size="lg" />
              <div className="min-w-0">
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[10px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "战略企业客户 · ACCOUNT" : "ENTERPRISE ACCOUNT · ACC-2091"}
                </div>
                <h1 className="truncate text-base font-bold sm:text-lg">
                  Northstar Global Freight
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              <LdsButton
                variant={followingAccount ? "outline" : "neutral"}
                size="sm"
                onClick={() => setFollowingAccount((v) => !v)}
              >
                {followingAccount ? <LdsIcon icon={Check} size="xs" /> : null}
                <span>
                  {followingAccount
                    ? isZh
                      ? "已关注客户"
                      : "Following"
                    : isZh
                      ? "关注客户"
                      : "Follow"}
                </span>
              </LdsButton>
              <LdsButton
                variant="brand"
                size="sm"
                onClick={() => {
                  setComposerTab("task");
                  setSubject(isZh ? "安排 Q4 签前高层同步会议" : "Schedule Q4 Pre-Sign Exec Sync");
                  setStatusBanner(isZh ? "已预填跟进任务模板" : "Pre-filled follow-up task draft");
                }}
              >
                <LdsIcon icon={Calendar} size="xs" />
                <span>{isZh ? "预约高层复盘" : "Schedule Sync"}</span>
              </LdsButton>
            </div>
          </div>

          <div className="lds-tabular grid grid-cols-2 gap-3 p-4 sm:grid-cols-4">
            {[
              { k: isZh ? "年合同额 (ARR)" : "Annual Revenue", v: "$480,000" },
              { k: isZh ? "活跃商机" : "Open Opps", v: "2 ($745K)" },
              { k: isZh ? "活跃工单" : "Open Cases", v: "1 (Priority 2)" },
              { k: isZh ? "客户健康分" : "Health Score", v: "92 / 100" },
            ].map((stat) => (
              <div key={stat.k}>
                <div
                  style={{ color: "var(--lds-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  {stat.k}
                </div>
                <div
                  style={{ fontFamily: "var(--lds-font-mono)" }}
                  className="mt-0.5 text-xs font-bold"
                >
                  {stat.v}
                </div>
              </div>
            ))}
          </div>
        </LdsCard>

        {statusBanner ? (
          <div
            style={{
              backgroundColor: "var(--lds-bg-sky)",
              border: "1px solid var(--lds-brand)",
              color: "var(--lds-brand-ink)",
              borderRadius: "var(--lds-radius-xs)",
            }}
            className="lds-panel-in flex items-center justify-between px-3.5 py-2 text-xs font-bold"
          >
            <span>{statusBanner}</span>
            <button
              type="button"
              onClick={() => setStatusBanner(null)}
              className="cursor-pointer text-[11px] underline"
            >
              {isZh ? "知道了" : "Dismiss"}
            </button>
          </div>
        ) : null}

        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left: Unified Chatter & Activity Composer + Filterable Vertical Timeline */}
          <LdsCard className="min-w-0 space-y-4 p-4 sm:p-5 lg:col-span-8">
            <div className="flex flex-wrap items-center gap-1.5 border-b border-[var(--lds-border-subtle)] pb-3">
              {(
                [
                  { id: "call", icon: PhoneCall, label: isZh ? "记录通话" : "Log a Call" },
                  { id: "email", icon: Mail, label: isZh ? "发送邮件" : "Email" },
                  { id: "task", icon: CheckSquare, label: isZh ? "新建任务" : "New Task" },
                  {
                    id: "chatter",
                    icon: MessageSquare,
                    label: isZh ? "Chatter 动态" : "Chatter Post",
                  },
                ] as const
              ).map((t) => (
                <LdsButton
                  key={t.id}
                  variant={composerTab === t.id ? "brand" : "neutral"}
                  size="sm"
                  onClick={() => setComposerTab(t.id)}
                >
                  <LdsIcon icon={t.icon} size="xs" />
                  <span>{t.label}</span>
                </LdsButton>
              ))}
            </div>

            <form onSubmit={addActivity} className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <div
                  style={{
                    backgroundColor: "var(--lds-surface)",
                    border: "1px solid var(--lds-border)",
                    borderRadius: "var(--lds-radius-xs)",
                  }}
                  className="lds-input-shell min-w-0 flex-1 px-3 py-1.5"
                >
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder={
                      composerTab === "chatter"
                        ? isZh
                          ? "输入 @成员 并分享商机进展…"
                          : "Mention @teammate and share a deal update…"
                        : isZh
                          ? "输入活动主题（如：确认 Q4 续约合同签署日）…"
                          : "Enter activity subject (e.g. Confirm Q4 signing date)…"
                    }
                    style={{ color: "var(--lds-ink)" }}
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
                {composerTab === "call" ? (
                  <select
                    value={outcome}
                    onChange={(e) => setOutcome(e.target.value)}
                    aria-label={isZh ? "通话结果" : "Call Outcome"}
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border)",
                      color: "var(--lds-ink)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="h-8 px-2 text-xs font-semibold outline-none"
                  >
                    <option value={isZh ? "已接通 · 积极推进" : "Connected · Positive"}>
                      {isZh ? "已接通 · 积极推进" : "Connected · Positive"}
                    </option>
                    <option value={isZh ? "已留言 · 待回电" : "Left Voicemail"}>
                      {isZh ? "已留言 · 待回电" : "Left Voicemail"}
                    </option>
                    <option value={isZh ? "需法务介入" : "Legal Follow-Up"}>
                      {isZh ? "需法务介入" : "Legal Follow-Up"}
                    </option>
                  </select>
                ) : null}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div
                  style={{
                    backgroundColor: "var(--lds-surface-alt)",
                    border: "1px solid var(--lds-border)",
                    borderRadius: "var(--lds-radius-xs)",
                  }}
                  className="lds-input-shell min-w-0 flex-1 px-3 py-1.5"
                >
                  <input
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder={
                      isZh
                        ? "补充纪要细节、合同条款号或关键决策人意见（可选）…"
                        : "Add notes, clause references, or stakeholder feedback (optional)…"
                    }
                    style={{ color: "var(--lds-ink)" }}
                    className="w-full bg-transparent text-xs outline-none"
                  />
                </div>
                <LdsButton type="submit" variant="brand">
                  <LdsIcon icon={Send} size="xs" />
                  <span>{isZh ? "写入时间线" : "Post Activity"}</span>
                </LdsButton>
              </div>
            </form>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--lds-border-subtle)] pt-3">
              <div className="flex flex-wrap items-center gap-1.5">
                {(
                  [
                    { id: "all", label: isZh ? "全部活动" : "All" },
                    { id: "call", label: isZh ? "通话" : "Calls" },
                    { id: "email", label: isZh ? "邮件" : "Emails" },
                    { id: "task", label: isZh ? "任务" : "Tasks" },
                    { id: "chatter", label: "Chatter" },
                  ] as const
                ).map((f) => (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => setFilterType(f.id)}
                    style={{
                      backgroundColor:
                        filterType === f.id ? "var(--lds-brand)" : "var(--lds-surface-alt)",
                      color:
                        filterType === f.id
                          ? "var(--lds-ink-on-brand)"
                          : "var(--lds-ink-secondary)",
                      borderRadius: "var(--lds-radius-pill)",
                    }}
                    className="lds-btn-motion cursor-pointer px-2.5 py-1 text-[11px] font-bold"
                  >
                    {f.label}
                  </button>
                ))}
              </div>
              <LdsBadge tone="neutral">
                {visibleEntries.length} {isZh ? "条记录" : "items"}
              </LdsBadge>
            </div>

            {/* Vertical Activity Timeline */}
            <div className="space-y-3">
              {visibleEntries.map((entry) => {
                const Icon = iconFor(entry.type);
                const isExpanded = expandedId === entry.id;
                return (
                  <div
                    key={entry.id}
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border-subtle)",
                      borderRadius: "var(--lds-radius-sm)",
                    }}
                    className="lds-panel-in space-y-2.5 p-3.5"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex min-w-0 items-start gap-2.5">
                        <button
                          type="button"
                          onClick={() => setExpandedId(isExpanded ? null : entry.id)}
                          style={{ color: "var(--lds-ink-muted)" }}
                          className="mt-1 cursor-pointer"
                          aria-label={isZh ? "展开或收起详情" : "Toggle details"}
                        >
                          <LdsIcon icon={isExpanded ? ChevronDown : ChevronRight} size="xs" />
                        </button>
                        <span
                          style={{
                            backgroundColor: bgFor(entry.type),
                            color: "var(--lds-ink-on-brand)",
                            borderRadius: "var(--lds-radius-sm)",
                          }}
                          className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center"
                        >
                          <LdsIcon icon={Icon} size="xs" />
                        </span>
                        <div className="min-w-0 space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold">{entry.title}</span>
                            {entry.outcome ? (
                              <LdsBadge tone="brand">{entry.outcome}</LdsBadge>
                            ) : null}
                          </div>
                          <div style={{ color: "var(--lds-ink-muted)" }} className="text-[11px]">
                            {entry.author} · {entry.time}
                          </div>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => toggleLike(entry.id)}
                          style={{
                            backgroundColor: entry.liked
                              ? "var(--lds-brand-soft)"
                              : "var(--lds-surface)",
                            color: entry.liked ? "var(--lds-brand-ink)" : "var(--lds-ink-muted)",
                            border: "1px solid var(--lds-border-subtle)",
                            borderRadius: "var(--lds-radius-pill)",
                          }}
                          className="lds-btn-motion inline-flex cursor-pointer items-center gap-1 px-2 py-0.5 text-[10px] font-bold"
                        >
                          <LdsIcon icon={ThumbsUp} size="xs" />
                          <span className="lds-tabular">{entry.likes}</span>
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setEntries((prev) =>
                              prev.map((item) =>
                                item.id === entry.id ? { ...item, done: !item.done } : item
                              )
                            )
                          }
                          className="lds-focus-ring cursor-pointer rounded-full"
                        >
                          <LdsBadge tone={entry.done ? "green" : "amber"}>
                            {entry.done ? (isZh ? "已完成" : "Done") : isZh ? "待跟进" : "Open"}
                          </LdsBadge>
                        </button>
                      </div>
                    </div>

                    {isExpanded ? (
                      <div className="space-y-2.5 pl-11">
                        <p
                          style={{ color: "var(--lds-ink-secondary)" }}
                          className="text-xs leading-relaxed"
                        >
                          {entry.detail}
                        </p>

                        {entry.replies.length > 0 ? (
                          <div className="space-y-1.5 border-l-2 border-[var(--lds-border)] pl-3">
                            {entry.replies.map((r) => (
                              <div key={r.id} className="text-[11px]">
                                <span className="font-bold">{r.author}: </span>
                                <span style={{ color: "var(--lds-ink-secondary)" }}>{r.text}</span>
                              </div>
                            ))}
                          </div>
                        ) : null}

                        <form
                          onSubmit={(e) => addReply(entry.id, e)}
                          className="flex items-center gap-1.5 pt-1"
                        >
                          <input
                            type="text"
                            value={replyDrafts[entry.id] ?? ""}
                            onChange={(e) =>
                              setReplyDrafts((prev) => ({ ...prev, [entry.id]: e.target.value }))
                            }
                            placeholder={isZh ? "添加一条评论回复…" : "Write a comment reply…"}
                            style={{
                              backgroundColor: "var(--lds-surface)",
                              border: "1px solid var(--lds-border)",
                              color: "var(--lds-ink)",
                              borderRadius: "var(--lds-radius-xs)",
                            }}
                            className="min-w-0 flex-1 px-2.5 py-1 text-[11px] outline-none"
                          />
                          <LdsButton type="submit" variant="neutral" size="sm">
                            {isZh ? "回复" : "Reply"}
                          </LdsButton>
                        </form>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </LdsCard>

          {/* Right: Buying Committee & Related Deals */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <LdsCard className="space-y-3 p-4">
              <div className="flex items-center justify-between border-b border-[var(--lds-border-subtle)] pb-2.5">
                <div className="flex items-center gap-2">
                  <LdsObjectBadge object="contact" size="sm" />
                  <h2 className="text-xs font-bold">
                    {isZh ? "客户决策委员会" : "Buying Committee"}
                  </h2>
                </div>
                <LdsBadge tone="green">{isZh ? "4 位干系人" : "4 Active"}</LdsBadge>
              </div>
              <div className="space-y-2">
                {[
                  {
                    name: "Elena Vance",
                    role: "VP Supply Chain",
                    tag: isZh ? "签署人" : "Sponsor",
                  },
                  {
                    name: "David Park",
                    role: "IT Security Lead",
                    tag: isZh ? "安全复核" : "SecOps",
                  },
                  {
                    name: "Claire Moreau",
                    role: "Procurement Counsel",
                    tag: isZh ? "法务" : "Legal",
                  },
                ].map((person) => (
                  <div
                    key={person.name}
                    style={{
                      backgroundColor: "var(--lds-surface-alt)",
                      border: "1px solid var(--lds-border-subtle)",
                      borderRadius: "var(--lds-radius-xs)",
                    }}
                    className="flex items-center justify-between gap-2 p-2.5"
                  >
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold">{person.name}</div>
                      <div
                        style={{ color: "var(--lds-ink-muted)" }}
                        className="truncate text-[10px]"
                      >
                        {person.role}
                      </div>
                    </div>
                    <LdsButton
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setComposerTab("email");
                        setSubject(
                          isZh
                            ? `致 ${person.name} · 签署进度确认`
                            : `To ${person.name} · Deal Sign-off`
                        );
                      }}
                    >
                      <LdsIcon icon={Mail} size="xs" />
                      <span>{person.tag}</span>
                    </LdsButton>
                  </div>
                ))}
              </div>
            </LdsCard>

            <LdsCard className="space-y-3 p-4">
              <div className="flex items-center gap-2 border-b border-[var(--lds-border-subtle)] pb-2.5">
                <LdsObjectBadge object="case" size="sm" />
                <h2 className="text-xs font-bold">
                  {isZh ? "关联工单与风险项" : "Related Service Cases"}
                </h2>
              </div>
              <div
                style={{
                  backgroundColor: "var(--lds-amber-soft)",
                  border: "1px solid var(--lds-amber)",
                  borderRadius: "var(--lds-radius-xs)",
                }}
                className="space-y-1.5 p-3"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span style={{ color: "var(--lds-amber-ink)" }}>CAS-1192 · SAML SSO</span>
                  <LdsBadge tone="amber">P2</LdsBadge>
                </div>
                <p
                  style={{ color: "var(--lds-ink-secondary)" }}
                  className="text-[11px] leading-relaxed"
                >
                  {isZh
                    ? "客户要求在生产上线前完成双区域 SAML 证书自动轮换验证。"
                    : "Customer requested automated dual-region SAML certificate rotation verification prior to go-live."}
                </p>
                <LdsButton
                  variant="neutral"
                  size="sm"
                  onClick={() =>
                    setStatusBanner(
                      isZh
                        ? "已催办工单 CAS-1192 并抄送解决方案架构师"
                        : "Escalated CAS-1192 to Solutions Architect"
                    )
                  }
                >
                  <LdsIcon icon={UserPlus} size="xs" />
                  <span>{isZh ? "通知架构师加急" : "Ping Solutions Architect"}</span>
                </LdsButton>
              </div>
            </LdsCard>
          </div>
        </div>
      </div>

      <LdsUtilityBar locale={locale} />
    </div>
  );
}
