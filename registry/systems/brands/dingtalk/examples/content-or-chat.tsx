import {
  BellRing,
  BookOpen,
  Check,
  CheckCircle2,
  FileCheck2,
  ListTodo,
  Send,
  ShieldCheck,
  Slash,
  Sparkles,
  Users,
  X,
} from "lucide-react";
import * as React from "react";
import {
  DingSparkMark,
  DtApprovalStatus,
  DtButton,
  DtIcon,
  DtReadReceiptBadge,
  type DtApprovalState,
} from "../primitives";

interface UnreadMember {
  id: string;
  name: { zh: string; en: string };
  role: { zh: string; en: string };
}

interface EmbeddedOaCard {
  ticketId: string;
  title: { zh: string; en: string };
  amount: string;
  applicant: { zh: string; en: string };
  status: DtApprovalState;
}

interface ChatMessage {
  id: string;
  sender: "self" | "peer" | "ai";
  author: { zh: string; en: string };
  role?: { zh: string; en: string };
  initials: string;
  time: string;
  body: { zh: string; en: string };
  readCount?: number;
  totalCount?: number;
  unreadList?: UnreadMember[];
  dinged?: boolean;
  oaCard?: EmbeddedOaCard;
  aiBullets?: { zh: string[]; en: string[] };
}

interface ChatChannel {
  id: string;
  name: { zh: string; en: string };
  tag: { zh: string; en: string };
  members: number;
  unreadBadge: number;
  preview: { zh: string; en: string };
  time: string;
  messages: ChatMessage[];
}

interface SlashCommandSpec {
  id: "summary" | "approval" | "todo" | "policy";
  cmdZh: string;
  cmdEn: string;
  descZh: string;
  descEn: string;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const SLASH_COMMANDS: SlashCommandSpec[] = [
  {
    id: "summary",
    cmdZh: "/总结纪要",
    cmdEn: "/summarize",
    descZh: "提炼当前群聊结论、决策与责任人",
    descEn: "Extract key decisions and owners from this thread",
    icon: Sparkles,
  },
  {
    id: "approval",
    cmdZh: "/发起审批",
    cmdEn: "/approval",
    descZh: "在群内直接生成一张可批复 OA 审批卡片",
    descEn: "Insert an interactive OA approval card into chat",
    icon: FileCheck2,
  },
  {
    id: "todo",
    cmdZh: "/创建待办",
    cmdEn: "/todo",
    descZh: "将讨论事项转为带截止时间的团队待办",
    descEn: "Turn discussion items into assigned DING tasks",
    icon: ListTodo,
  },
  {
    id: "policy",
    cmdZh: "/查制度",
    cmdEn: "/policy",
    descZh: "检索企业差旅、采购与信息安全规章",
    descEn: "Search corporate travel, procurement, and security rules",
    icon: BookOpen,
  },
];

const INITIAL_CHANNELS: ChatChannel[] = [
  {
    id: "east-delivery",
    name: { zh: "Q4 华东交付作战群", en: "Q4 East Delivery War Room" },
    tag: { zh: "内部群", en: "Internal" },
    members: 20,
    unreadBadge: 2,
    preview: { zh: "OA-2026-0842 审批卡片待确认", en: "OA-2026-0842 approval card pending" },
    time: "10:24",
    messages: [
      {
        id: "m1",
        sender: "peer",
        author: { zh: "林致远", en: "Zhiyuan Lin" },
        role: { zh: "交付总监", en: "Delivery Lead" },
        initials: "林",
        time: "10:12",
        body: {
          zh: "各位早，苏州基地 MES 网关压测窗口定在周四 18:00 前关闭。硬件扩容单如果今天过审，运维组今晚就能上架。",
          en: "Morning team — Suzhou MES gateway stress window closes Thu 18:00. If compute expansion clears OA today, infra deploys tonight.",
        },
      },
      {
        id: "m2",
        sender: "self",
        author: { zh: "我", en: "You" },
        initials: "我",
        time: "10:16",
        body: {
          zh: "已同步压测清单与双十一峰值值班排班表，请华东研发和运维同学在今天 12:00 前完成确认。",
          en: "Shared the stress checklist and peak-traffic on-call schedule. Please confirm before 12:00 today.",
        },
        readCount: 18,
        totalCount: 20,
        dinged: false,
        unreadList: [
          {
            id: "u-zw",
            name: { zh: "张伟", en: "Wei Zhang" },
            role: { zh: "后端架构 · 研发中心", en: "Backend Arch · R&D" },
          },
          {
            id: "u-xjy",
            name: { zh: "许嘉怡", en: "Jiayi Xu" },
            role: { zh: "客户总监 · 华东销售", en: "Account Lead · East Sales" },
          },
        ],
      },
      {
        id: "m3",
        sender: "peer",
        author: { zh: "OA 审批助手", en: "OA Approval Bot" },
        role: { zh: "工作通知", en: "Workflow" },
        initials: "OA",
        time: "10:24",
        body: {
          zh: "陈明远发起了采购审批，已关联本群作为抄送协作组：",
          en: "Mingyuan Chen submitted a procurement approval linked to this group:",
        },
        oaCard: {
          ticketId: "OA-2026-0842",
          title: { zh: "Q4 华东集群 GPU 推理节点扩容申请", en: "Q4 East Cluster GPU Expansion" },
          amount: "¥128,000",
          applicant: { zh: "陈明远 · 产品研发中心", en: "Mingyuan Chen · R&D" },
          status: "pending",
        },
      },
    ],
  },
  {
    id: "rd-all",
    name: { zh: "产品研发中心大群", en: "Product & R&D All-Hands" },
    tag: { zh: "部门群", en: "Dept" },
    members: 164,
    unreadBadge: 0,
    preview: { zh: "AI 助理已生成本周架构评审纪要", en: "AI Assistant posted weekly arch notes" },
    time: "09:40",
    messages: [
      {
        id: "rd1",
        sender: "ai",
        author: { zh: "钉钉 AI 助理", en: "DingTalk AI Assistant" },
        role: { zh: "自动纪要", en: "Auto Summary" },
        initials: "AI",
        time: "09:40",
        body: {
          zh: "已根据「周二架构同步会」整理核心结论与行动项：",
          en: "Summarized key outcomes from Tuesday Architecture Sync:",
        },
        aiBullets: {
          zh: [
            "网关鉴权服务切换至区域多活集群，预计周三 22:00 灰度 20% 流量。",
            "移动端明水印组件升级至 v2.4，降低暗色模式下 GPU 合成开销。",
          ],
          en: [
            "Auth gateway migrates to multi-region active cluster; 20% canary Wed 22:00.",
            "Mobile watermark layer upgraded to v2.4 with lower dark-mode compositing cost.",
          ],
        },
      },
    ],
  },
  {
    id: "finance-dm",
    name: { zh: "周宁 · 财务负责人", en: "Ning Zhou · Finance Lead" },
    tag: { zh: "同事", en: "Org" },
    members: 2,
    unreadBadge: 0,
    preview: { zh: "等保复测合同电子章已盖好", en: "Compliance contract e-seal completed" },
    time: "昨天",
    messages: [
      {
        id: "f1",
        sender: "peer",
        author: { zh: "周宁", en: "Ning Zhou" },
        role: { zh: "财务与供应链", en: "Finance & Supply" },
        initials: "周",
        time: "昨天 17:45",
        body: {
          zh: "OA-2026-0835 年度安全复测合同已完成电子用印，回执和发票抬头我同步归档到群文件了。",
          en: "OA-2026-0835 security audit contract e-seal is complete. Receipt and billing details are uploaded to group files.",
        },
      },
    ],
  },
];

export default function DingTalkEnterpriseChat({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [channels, setChannels] = React.useState<ChatChannel[]>(INITIAL_CHANNELS);
  const [activeChannelId, setActiveChannelId] = React.useState<string>(INITIAL_CHANNELS[0].id);
  const [openReceiptMsgId, setOpenReceiptMsgId] = React.useState<string | null>("m2");
  const [draft, setDraft] = React.useState("");
  const [slashOpen, setSlashOpen] = React.useState(false);

  const activeChannel = channels.find((c) => c.id === activeChannelId) ?? channels[0];

  const handleDraftChange = (val: string) => {
    setDraft(val);
    if (val.startsWith("/")) {
      setSlashOpen(true);
    } else if (slashOpen && !val.includes("/")) {
      setSlashOpen(false);
    }
  };

  const triggerDingOnMessage = (msgId: string, markAllRead = false) => {
    setChannels((prev) =>
      prev.map((ch) => {
        if (ch.id !== activeChannel.id) return ch;
        return {
          ...ch,
          messages: ch.messages.map((m) => {
            if (m.id !== msgId) return m;
            if (markAllRead && m.totalCount) {
              return {
                ...m,
                dinged: true,
                readCount: m.totalCount,
                unreadList: [],
              };
            }
            return {
              ...m,
              dinged: true,
            };
          }),
        };
      })
    );
  };

  const handleOaCardAction = (msgId: string, next: DtApprovalState) => {
    setChannels((prev) =>
      prev.map((ch) => {
        if (ch.id !== activeChannel.id) return ch;
        return {
          ...ch,
          messages: ch.messages.map((m) =>
            m.id === msgId && m.oaCard
              ? { ...m, oaCard: { ...m.oaCard, status: next } }
              : m
          ),
        };
      })
    );
  };

  const executeSlashCommand = (cmd: SlashCommandSpec) => {
    setSlashOpen(false);
    setDraft("");

    const nowLabel = isZh ? "刚刚" : "Just now";
    let aiMessage: ChatMessage;

    if (cmd.id === "summary") {
      aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        author: { zh: "钉钉 AI 助理", en: "DingTalk AI Assistant" },
        role: { zh: "/总结纪要", en: "/summarize" },
        initials: "AI",
        time: nowLabel,
        body: {
          zh: "已基于本群最近讨论自动生成结构化纪要：",
          en: "Generated structured thread summary from recent messages:",
        },
        aiBullets: {
          zh: [
            "核心里程碑：苏州基地 MES 网关压测需于周四 18:00 前闭环验收。",
            "待办阻塞：OA-2026-0842（¥128,000）待审批通过后安排今晚集群上架。",
            "未读跟进：值班表已读 18/20，建议 11:30 前对未读 2 人触发 DING 提醒。",
          ],
          en: [
            "Milestone: Close Suzhou MES gateway stress verification by Thu 18:00.",
            "Blocker: Approve OA-2026-0842 (¥128,000) to unlock tonight's infra rollout.",
            "Follow-up: On-call schedule sits at 18/20 read — DING remaining 2 members.",
          ],
        },
      };
    } else if (cmd.id === "approval") {
      aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        author: { zh: "钉钉 AI 助理 · 审批", en: "DingTalk AI · OA" },
        role: { zh: "/发起审批", en: "/approval" },
        initials: "AI",
        time: nowLabel,
        body: {
          zh: "已为你草拟群内 OA 审批卡片，相关负责人可直接点击批复：",
          en: "Drafted an in-chat OA approval card ready for instant sign-off:",
        },
        oaCard: {
          ticketId: "OA-2026-0849",
          title: { zh: "苏州压测期间弹性带宽临时加购", en: "Temporary Bandwidth Boost for Stress Test" },
          amount: "¥18,600",
          applicant: { zh: "我 · AI 助理快捷发起", en: "You · via AI Assistant" },
          status: "pending",
        },
      };
    } else if (cmd.id === "todo") {
      aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        author: { zh: "钉钉 AI 助理 · 待办", en: "DingTalk AI · Tasks" },
        role: { zh: "/创建待办", en: "/todo" },
        initials: "AI",
        time: nowLabel,
        body: {
          zh: "已自动拆解 2 条团队待办并同步到责任人日程：",
          en: "Created 2 DING action items synced to assignee calendars:",
        },
        aiBullets: {
          zh: [
            "【今日 12:00】张伟、许嘉怡完成大促值班排班表确认（已开启到期前 15 分钟 DING）。",
            "【周四 18:00】陈明远上传苏州 MES 网关压测验收报告至群知识库。",
          ],
          en: [
            "[Today 12:00] Wei Zhang & Jiayi Xu confirm peak-traffic roster (15m pre-due DING active).",
            "[Thu 18:00] Mingyuan Chen uploads Suzhou MES stress verification report.",
          ],
        },
      };
    } else {
      aiMessage = {
        id: `ai-${Date.now()}`,
        sender: "ai",
        author: { zh: "钉钉 AI 助理 · 制度库", en: "DingTalk AI · Policy" },
        role: { zh: "/查制度", en: "/policy" },
        initials: "AI",
        time: nowLabel,
        body: {
          zh: "已命中《2026 星海数科采购与云资源审批制度》第 4.2 条：",
          en: "Matched Section 4.2 of Xinghai 2026 Procurement & Cloud Policy:",
        },
        aiBullets: {
          zh: [
            "单笔 ¥100,000 以上云资源扩容需依次经由部门负责人、财务复核两级签批。",
            "紧急大促扩容支持先走「加急 DING 审批」绿色通道，2 小时内自动升级抄送 CFO。",
          ],
          en: [
            "Cloud expansions above ¥100,000 require Department Lead plus Finance two-tier approval.",
            "Peak-traffic urgent requests qualify for the DING Fast-Track with 2-hour SLA escalation.",
          ],
        },
      };
    }

    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === activeChannel.id
          ? {
              ...ch,
              preview: { zh: `${cmd.cmdZh} 已完成`, en: `${cmd.cmdEn} completed` },
              time: nowLabel,
              messages: [...ch.messages, aiMessage],
            }
          : ch
      )
    );
  };

  const handleSendText = () => {
    const clean = draft.trim();
    if (!clean) return;

    const matchedCmd = SLASH_COMMANDS.find(
      (c) => clean.startsWith(c.cmdZh) || clean.toLowerCase().startsWith(c.cmdEn)
    );
    if (matchedCmd) {
      executeSlashCommand(matchedCmd);
      return;
    }

    const msgId = `self-${Date.now()}`;
    const newMsg: ChatMessage = {
      id: msgId,
      sender: "self",
      author: { zh: "我", en: "You" },
      initials: "我",
      time: isZh ? "刚刚" : "Just now",
      body: { zh: clean, en: clean },
      readCount: Math.max(1, activeChannel.members - 2),
      totalCount: activeChannel.members,
      dinged: false,
      unreadList: [
        {
          id: "u-1",
          name: { zh: "张伟", en: "Wei Zhang" },
          role: { zh: "后端架构 · 研发中心", en: "Backend Arch · R&D" },
        },
        {
          id: "u-2",
          name: { zh: "许嘉怡", en: "Jiayi Xu" },
          role: { zh: "客户总监 · 华东销售", en: "Account Lead · East Sales" },
        },
      ],
    };

    setChannels((prev) =>
      prev.map((ch) =>
        ch.id === activeChannel.id
          ? {
              ...ch,
              preview: { zh: clean, en: clean },
              time: isZh ? "刚刚" : "Just now",
              messages: [...ch.messages, newMsg],
            }
          : ch
      )
    );
    setDraft("");
    setSlashOpen(false);
  };

  return (
    <div
      className="flex min-h-[700px] w-full pb-24"
      style={{
        backgroundColor: "var(--dt-bg-canvas)",
        color: "var(--dt-ink)",
        fontFamily: "var(--dt-font-sans)",
      }}
    >
      {/* Left Org-Verified Enterprise Chat List */}
      <aside
        className="hidden w-[268px] shrink-0 flex-col border-r md:flex"
        style={{
          backgroundColor: "var(--dt-bg-sidebar)",
          borderColor: "var(--dt-border)",
        }}
      >
        <div
          className="flex items-center justify-between border-b px-4 py-3.5"
          style={{ borderColor: "var(--dt-border)" }}
        >
          <div className="flex items-center gap-2">
            <DingSparkMark className="h-5 w-5" />
            <span className="text-[14px] font-semibold">
              {isZh ? "企业消息" : "Enterprise IM"}
            </span>
          </div>
          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 text-[11px] font-medium"
            style={{
              borderRadius: "var(--dt-radius-pill)",
              backgroundColor: "var(--dt-primary-soft)",
              color: "var(--dt-primary-text)",
            }}
          >
            <DtIcon icon={ShieldCheck} size="xs" />
            <span>{isZh ? "组织认证" : "Verified"}</span>
          </span>
        </div>

        <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2.5">
          {channels.map((ch) => {
            const active = ch.id === activeChannel.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setActiveChannelId(ch.id);
                  setOpenReceiptMsgId(null);
                  setChannels((prev) =>
                    prev.map((item) => (item.id === ch.id ? { ...item, unreadBadge: 0 } : item))
                  );
                }}
                className="dt-control flex w-full cursor-pointer items-start gap-2.5 p-2.5 text-left"
                style={{
                  borderRadius: "var(--dt-radius-md)",
                  backgroundColor: active ? "var(--dt-bg-elevated)" : "transparent",
                  border: `1px solid ${active ? "var(--dt-border)" : "transparent"}`,
                  boxShadow: active ? "var(--dt-shadow-card)" : "none",
                }}
              >
                <span
                  className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center text-[12px] font-semibold"
                  style={{
                    borderRadius: "var(--dt-radius-sm)",
                    backgroundColor: active ? "var(--dt-primary)" : "var(--dt-primary-soft)",
                    color: active ? "var(--dt-primary-fg)" : "var(--dt-primary-text)",
                  }}
                >
                  <DtIcon icon={Users} size="sm" />
                </span>
                <div className="min-w-0 flex-1 space-y-0.5">
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[13px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                      {ch.name[locale]}
                    </span>
                    <span className="dt-tabular shrink-0 font-mono text-[10.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                      {ch.time}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-1.5">
                    <span className="truncate text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                      {ch.preview[locale]}
                    </span>
                    {ch.unreadBadge > 0 ? (
                      <span
                        className="dt-tabular flex h-4 min-w-4 shrink-0 items-center justify-center px-1 font-mono text-[10px] font-semibold"
                        style={{
                          borderRadius: "var(--dt-radius-pill)",
                          backgroundColor: "var(--dt-danger)",
                          color: "#ffffff",
                        }}
                      >
                        {ch.unreadBadge}
                      </span>
                    ) : null}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Center Conversation Pane */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Conversation Header */}
        <header
          className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-3 sm:px-6"
          style={{
            backgroundColor: "var(--dt-bg-canvas)",
            borderColor: "var(--dt-border)",
          }}
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <h1 className="truncate text-[15px] font-semibold" style={{ color: "var(--dt-ink)" }}>
              {activeChannel.name[locale]}
            </h1>
            <span
              className="shrink-0 px-2 py-0.5 text-[11px] font-medium"
              style={{
                borderRadius: "var(--dt-radius-xs)",
                backgroundColor: "var(--dt-primary-soft)",
                color: "var(--dt-primary-text)",
              }}
            >
              {activeChannel.tag[locale]}
            </span>
            <span className="dt-tabular shrink-0 font-mono text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
              {isZh ? `${activeChannel.members} 人` : `${activeChannel.members} members`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <DtButton
              variant="soft"
              size="sm"
              onClick={() => setSlashOpen((v) => !v)}
            >
              <DtIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "/ AI 助理" : "/ AI Assistant"}</span>
            </DtButton>
          </div>
        </header>

        {/* Mobile Channel Switcher */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto border-b px-4 py-2 md:hidden"
          style={{ borderColor: "var(--dt-border)", backgroundColor: "var(--dt-bg-sidebar)" }}
        >
          {channels.map((ch) => {
            const active = ch.id === activeChannel.id;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveChannelId(ch.id)}
                className="dt-control shrink-0 cursor-pointer px-3 py-1 text-[12px] font-medium"
                style={{
                  borderRadius: "var(--dt-radius-pill)",
                  backgroundColor: active ? "var(--dt-primary)" : "var(--dt-bg-elevated)",
                  color: active ? "var(--dt-primary-fg)" : "var(--dt-ink-secondary)",
                  border: `1px solid ${active ? "transparent" : "var(--dt-border)"}`,
                }}
              >
                {ch.name[locale]}
              </button>
            );
          })}
        </div>

        {/* Message Stream */}
        <div className="min-h-0 flex-1 overflow-y-auto px-4 py-5 sm:px-6">
          <div className="mx-auto max-w-3xl space-y-5">
            {activeChannel.messages.map((msg) => {
              const isSelf = msg.sender === "self";
              const isAi = msg.sender === "ai";
              const receiptExpanded = openReceiptMsgId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`dt-slide-up flex gap-3 ${isSelf ? "flex-row-reverse" : "flex-row"}`}
                >
                  {/* Avatar */}
                  <div
                    className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center text-[12px] font-semibold"
                    style={{
                      borderRadius: "var(--dt-radius-sm)",
                      backgroundColor: isAi
                        ? "var(--dt-brand-blue)"
                        : isSelf
                          ? "var(--dt-primary)"
                          : "var(--dt-bg-subtle)",
                      color: isAi
                        ? "#ffffff"
                        : isSelf
                          ? "var(--dt-primary-fg)"
                          : "var(--dt-ink)",
                    }}
                  >
                    {isAi ? <DtIcon icon={Sparkles} size="xs" /> : msg.initials}
                  </div>

                  {/* Message Column */}
                  <div className={`min-w-0 max-w-[85%] space-y-1.5 ${isSelf ? "items-end text-right" : "items-start"}`}>
                    <div
                      className={`flex flex-wrap items-center gap-2 text-[11.5px] ${
                        isSelf ? "justify-end" : "justify-start"
                      }`}
                      style={{ color: "var(--dt-ink-muted)" }}
                    >
                      <span className="font-medium" style={{ color: "var(--dt-ink-secondary)" }}>
                        {msg.author[locale]}
                      </span>
                      {msg.role ? <span>· {msg.role[locale]}</span> : null}
                      <span className="dt-tabular font-mono">{msg.time}</span>
                    </div>

                    {/* Message Surface */}
                    <div
                      className="space-y-3 p-3.5 text-left text-[14px] leading-[1.6]"
                      style={{
                        borderRadius: "var(--dt-radius-md)",
                        backgroundColor: isAi
                          ? "var(--dt-bg-ai)"
                          : isSelf
                            ? "var(--dt-bg-bubble)"
                            : "var(--dt-bg-surface)",
                        border: `1px solid ${
                          isAi
                            ? "var(--dt-primary-border)"
                            : isSelf
                              ? "var(--dt-primary-border)"
                              : "var(--dt-border)"
                        }`,
                        color: "var(--dt-ink)",
                      }}
                    >
                      <p>{msg.body[locale]}</p>

                      {/* AI Structured Bullets */}
                      {msg.aiBullets ? (
                        <ul className="space-y-1.5 text-[13px]" style={{ color: "var(--dt-ink-secondary)" }}>
                          {msg.aiBullets[locale].map((line, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <span
                                className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full"
                                style={{ backgroundColor: "var(--dt-brand-blue)" }}
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      ) : null}

                      {/* Embedded Interactive OA Approval Card inside Chat */}
                      {msg.oaCard ? (
                        <div
                          className="space-y-3 p-3.5"
                          style={{
                            borderRadius: "var(--dt-radius-sm)",
                            backgroundColor: "var(--dt-bg-elevated)",
                            border: "1px solid var(--dt-border)",
                          }}
                        >
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <span style={{ color: "var(--dt-primary-text)" }}>
                                <DtIcon icon={FileCheck2} size="sm" />
                              </span>
                              <span className="dt-tabular font-mono text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                                {msg.oaCard.ticketId}
                              </span>
                            </div>
                            <DtApprovalStatus status={msg.oaCard.status} locale={locale} />
                          </div>

                          <div className="space-y-0.5">
                            <div className="text-[14px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                              {msg.oaCard.title[locale]}
                            </div>
                            <div className="dt-tabular flex flex-wrap items-center gap-3 text-[12px]" style={{ color: "var(--dt-ink-muted)" }}>
                              <span>{msg.oaCard.applicant[locale]}</span>
                              <span className="font-mono font-semibold" style={{ color: "var(--dt-ink)" }}>
                                {msg.oaCard.amount}
                              </span>
                            </div>
                          </div>

                          {msg.oaCard.status === "pending" ? (
                            <div
                              className="flex flex-wrap items-center gap-2 border-t pt-2.5"
                              style={{ borderColor: "var(--dt-border)" }}
                            >
                              <DtButton
                                variant="primary"
                                size="sm"
                                onClick={() => handleOaCardAction(msg.id, "approved")}
                              >
                                <DtIcon icon={Check} size="xs" />
                                <span>{isZh ? "群内直接同意" : "Approve Here"}</span>
                              </DtButton>
                              <DtButton
                                variant="danger"
                                size="sm"
                                onClick={() => handleOaCardAction(msg.id, "rejected")}
                              >
                                {isZh ? "驳回" : "Reject"}
                              </DtButton>
                            </div>
                          ) : (
                            <div className="flex items-center justify-between border-t pt-2 text-[12px]" style={{ borderColor: "var(--dt-border)", color: "var(--dt-ink-muted)" }}>
                              <span>
                                {msg.oaCard.status === "approved"
                                  ? isZh
                                    ? "已完成批复并回写工作台 OA"
                                    : "Signed off and synced to Workbench OA"
                                  : isZh
                                    ? "已驳回并通知发起人"
                                    : "Rejected and applicant notified"}
                              </span>
                              <button
                                type="button"
                                onClick={() => handleOaCardAction(msg.id, "pending")}
                                className="cursor-pointer font-medium hover:opacity-80"
                                style={{ color: "var(--dt-primary-text)" }}
                              >
                                {isZh ? "重置" : "Reset"}
                              </button>
                            </div>
                          )}
                        </div>
                      ) : null}
                    </div>

                    {/* Signature Clickable DING Read-Receipt Counter + Unread Roster Popover */}
                    {isSelf && msg.readCount !== undefined && msg.totalCount !== undefined ? (
                      <div className="flex flex-col items-end gap-2">
                        <DtReadReceiptBadge
                          readCount={msg.readCount}
                          totalCount={msg.totalCount}
                          dinged={msg.dinged}
                          expanded={receiptExpanded}
                          locale={locale}
                          onClick={() =>
                            setOpenReceiptMsgId((curr) => (curr === msg.id ? null : msg.id))
                          }
                        />

                        {receiptExpanded ? (
                          <div
                            className="dt-slide-up w-full max-w-[320px] space-y-3 p-3.5 text-left"
                            style={{
                              borderRadius: "var(--dt-radius-lg)",
                              backgroundColor: "var(--dt-bg-elevated)",
                              border: "1px solid var(--dt-border)",
                              boxShadow: "var(--dt-shadow-popover)",
                            }}
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-[12.5px] font-semibold" style={{ color: "var(--dt-ink)" }}>
                                {msg.unreadList && msg.unreadList.length > 0
                                  ? isZh
                                    ? `未读成员（${msg.unreadList.length} 人）`
                                    : `Unread (${msg.unreadList.length})`
                                  : isZh
                                    ? "全员已读确认"
                                    : "All Members Confirmed"}
                              </span>
                              <button
                                type="button"
                                aria-label={isZh ? "关闭回执详情" : "Close receipt details"}
                                onClick={() => setOpenReceiptMsgId(null)}
                                className="cursor-pointer p-0.5 hover:opacity-75"
                                style={{ color: "var(--dt-ink-muted)" }}
                              >
                                <DtIcon icon={X} size="xs" />
                              </button>
                            </div>

                            {msg.unreadList && msg.unreadList.length > 0 ? (
                              <>
                                <div className="space-y-1.5">
                                  {msg.unreadList.map((u) => (
                                    <div
                                      key={u.id}
                                      className="flex items-center justify-between gap-2 px-2.5 py-1.5 text-[12px]"
                                      style={{
                                        borderRadius: "var(--dt-radius-sm)",
                                        backgroundColor: "var(--dt-bg-surface)",
                                      }}
                                    >
                                      <div>
                                        <div className="font-medium" style={{ color: "var(--dt-ink)" }}>
                                          {u.name[locale]}
                                        </div>
                                        <div className="text-[11px]" style={{ color: "var(--dt-ink-muted)" }}>
                                          {u.role[locale]}
                                        </div>
                                      </div>
                                      <span
                                        className="text-[11px] font-medium"
                                        style={{
                                          color: msg.dinged ? "var(--dt-warning-ink)" : "var(--dt-ink-muted)",
                                        }}
                                      >
                                        {msg.dinged
                                          ? isZh
                                            ? "已 DING"
                                            : "DING sent"
                                          : isZh
                                            ? "未读"
                                            : "Unread"}
                                      </span>
                                    </div>
                                  ))}
                                </div>

                                <div className="flex items-center gap-2 pt-0.5">
                                  <DtButton
                                    variant="primary"
                                    size="sm"
                                    className="flex-1"
                                    onClick={() => triggerDingOnMessage(msg.id, false)}
                                  >
                                    <DtIcon icon={BellRing} size="xs" />
                                    <span>{msg.dinged ? (isZh ? "再次 DING" : "DING Again") : isZh ? "一键 DING 催办" : "DING Unread"}</span>
                                  </DtButton>
                                  <DtButton
                                    variant="soft"
                                    size="sm"
                                    onClick={() => triggerDingOnMessage(msg.id, true)}
                                  >
                                    <DtIcon icon={CheckCircle2} size="xs" />
                                    <span>{isZh ? "模拟全读" : "Mark Read"}</span>
                                  </DtButton>
                                </div>
                              </>
                            ) : (
                              <p className="text-[12px]" style={{ color: "var(--dt-success-ink)" }}>
                                {isZh
                                  ? "全部成员已确认阅读本条消息。"
                                  : "Every recipient in this group has read this message."}
                              </p>
                            )}
                          </div>
                        ) : null}
                      </div>
                    ) : null}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Bottom Enterprise Composer + Interactive '/' AI Assistant Slash Command Bar */}
        <div
          className="relative border-t px-4 pt-3 pb-4 sm:px-6"
          style={{
            backgroundColor: "var(--dt-bg-canvas)",
            borderColor: "var(--dt-border)",
          }}
        >
          <div className="mx-auto max-w-3xl space-y-2.5">
            {/* Floating Slash Command Palette */}
            {slashOpen ? (
              <div
                className="dt-slide-up space-y-1 p-2"
                style={{
                  borderRadius: "var(--dt-radius-lg)",
                  backgroundColor: "var(--dt-bg-elevated)",
                  border: "1px solid var(--dt-primary-border)",
                  boxShadow: "var(--dt-shadow-popover)",
                }}
              >
                <div className="flex items-center justify-between px-2.5 py-1">
                  <span
                    className="inline-flex items-center gap-1.5 text-[11.5px] font-semibold"
                    style={{ color: "var(--dt-primary-text)" }}
                  >
                    <DtIcon icon={Sparkles} size="xs" />
                    <span>{isZh ? "AI 助理快捷指令（点选或回车执行）" : "AI Assistant Slash Commands"}</span>
                  </span>
                  <button
                    type="button"
                    aria-label={isZh ? "关闭指令菜单" : "Close command palette"}
                    onClick={() => setSlashOpen(false)}
                    className="cursor-pointer p-0.5 hover:opacity-75"
                    style={{ color: "var(--dt-ink-muted)" }}
                  >
                    <DtIcon icon={X} size="xs" />
                  </button>
                </div>

                <div className="grid gap-1 sm:grid-cols-2">
                  {SLASH_COMMANDS.map((cmd) => (
                    <button
                      key={cmd.id}
                      type="button"
                      onClick={() => executeSlashCommand(cmd)}
                      className="dt-control flex cursor-pointer items-start gap-2.5 p-2.5 text-left"
                      style={{
                        borderRadius: "var(--dt-radius-sm)",
                        backgroundColor: "var(--dt-bg-surface)",
                      }}
                    >
                      <span
                        className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center"
                        style={{
                          borderRadius: "var(--dt-radius-xs)",
                          backgroundColor: "var(--dt-primary-soft)",
                          color: "var(--dt-primary-text)",
                        }}
                      >
                        <DtIcon icon={cmd.icon} size="xs" />
                      </span>
                      <div className="min-w-0">
                        <div className="font-mono text-[12.5px] font-semibold" style={{ color: "var(--dt-primary-text)" }}>
                          {isZh ? cmd.cmdZh : cmd.cmdEn}
                        </div>
                        <div className="truncate text-[11.5px]" style={{ color: "var(--dt-ink-muted)" }}>
                          {isZh ? cmd.descZh : cmd.descEn}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Quick Slash Chips Bar */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-[11.5px] font-medium" style={{ color: "var(--dt-ink-muted)" }}>
                <DtIcon icon={Slash} size="xs" />
                <span>{isZh ? "AI 助理：" : "AI:"}</span>
              </span>
              {SLASH_COMMANDS.map((cmd) => (
                <button
                  key={cmd.id}
                  type="button"
                  onClick={() => executeSlashCommand(cmd)}
                  className="dt-control cursor-pointer px-2.5 py-1 font-mono text-[11.5px] font-medium hover:opacity-85"
                  style={{
                    borderRadius: "var(--dt-radius-pill)",
                    backgroundColor: "var(--dt-primary-soft)",
                    border: "1px solid var(--dt-primary-border)",
                    color: "var(--dt-primary-text)",
                  }}
                >
                  {isZh ? cmd.cmdZh : cmd.cmdEn}
                </button>
              ))}
            </div>

            {/* Composer Field */}
            <div
              className="dt-field-ring flex items-end gap-2 p-2.5"
              style={{
                borderRadius: "var(--dt-radius-md)",
                backgroundColor: "var(--dt-bg-surface)",
                border: "1px solid var(--dt-border)",
              }}
            >
              <textarea
                rows={2}
                value={draft}
                onChange={(e) => handleDraftChange(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Escape") {
                    setSlashOpen(false);
                  } else if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSendText();
                  }
                }}
                placeholder={
                  isZh
                    ? "输入消息，或键入 / 唤起 AI 助理（/总结纪要 /发起审批 /创建待办 /查制度）"
                    : "Message team, or type / for AI Assistant (/summarize, /approval, /todo, /policy)"
                }
                className="min-w-0 flex-1 resize-none bg-transparent px-1.5 text-[13.5px] leading-[1.55] focus:outline-none"
                style={{ color: "var(--dt-ink)" }}
              />
              <DtButton
                variant="primary"
                size="sm"
                disabled={!draft.trim()}
                onClick={handleSendText}
              >
                <DtIcon icon={Send} size="xs" />
                <span>{isZh ? "发送" : "Send"}</span>
              </DtButton>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
