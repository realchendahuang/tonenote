import {
  CheckCircle2,
  FileText,
  Hash,
  Pin,
  Search,
  Send,
  Sparkles,
  Table2,
  X,
} from "lucide-react";
import * as React from "react";
import { FeishuWingMark, FsAvatar, FsButton, FsIcon, FsTag } from "../primitives";

interface ReactionItem {
  emoji: string;
  count: number;
  reacted: boolean;
}

interface ChatMessage {
  id: string;
  sender: string;
  initials: string;
  tone: "blue" | "mint" | "purple" | "warning";
  roleZh: string;
  roleEn: string;
  time: string;
  pinned?: boolean;
  topicZh?: string;
  topicEn?: string;
  bodyZh: string;
  bodyEn: string;
  docCard?: { titleZh: string; titleEn: string; tagZh: string; tagEn: string };
  reactions: ReactionItem[];
}

interface ChannelItem {
  id: string;
  nameZh: string;
  nameEn: string;
  deptZh: string;
  deptEn: string;
  unread: number;
  previewZh: string;
  previewEn: string;
}

const CHANNELS: ChannelItem[] = [
  {
    id: "q4-launch",
    nameZh: "Q4 国际版协同发布大群",
    nameEn: "Q4 Global Release War Room",
    deptZh: "项目组",
    deptEn: "Project",
    unread: 3,
    previewZh: "周明哲：新加坡节点压测报告已更新到云文档",
    previewEn: "Mingzhe: Singapore benchmark posted to Docs",
  },
  {
    id: "design-sys",
    nameZh: "Universe 设计语言评审",
    nameEn: "Universe Design Critique",
    deptZh: "设计部",
    deptEn: "Design",
    unread: 0,
    previewZh: "陈书瑶：多维表格甘特视图圆角规范已定稿",
    previewEn: "Shuyao: Bitable Gantt radii spec finalized",
  },
  {
    id: "sec-ops",
    nameZh: "企业安全与 SSO 治理",
    nameEn: "Enterprise SSO & SecOps",
    deptZh: "内部",
    deptEn: "Internal",
    unread: 1,
    previewZh: "苏远：SAML 证书自动轮换脚本已部署",
    previewEn: "Yuan: SAML auto-rotation script deployed",
  },
];

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    sender: "林知行",
    initials: "林",
    tone: "blue",
    roleZh: "产研负责人",
    roleEn: "Product Lead",
    time: "14:05",
    pinned: true,
    topicZh: "话题置顶 · Q4 上线检查清单与风险同步",
    topicEn: "Pinned Topic · Q4 Launch Checklist & Risk Sync",
    bodyZh:
      "各位请在本周四 16:00 前完成各自模块的灰度验收，并将异常项直接记录在关联的多维表格中。已完成模块请点一个赞确认。",
    bodyEn:
      "Please complete canary sign-off for your modules by Thursday 16:00 and log any anomalies in the linked Bitable tracker. React once verified.",
    docCard: {
      titleZh: "Q4 全球化发布验收总表 · 多维表格",
      titleEn: "Q4 Global Launch Verification · Bitable",
      tagZh: "可编辑 · 14 条记录",
      tagEn: "Editable · 14 rows",
    },
    reactions: [
      { emoji: "👍", count: 9, reacted: true },
      { emoji: "🔥", count: 4, reacted: false },
      { emoji: "🎉", count: 3, reacted: false },
    ],
  },
  {
    id: "m2",
    sender: "周明哲",
    initials: "周",
    tone: "mint",
    roleZh: "基础架构",
    roleEn: "Infra",
    time: "14:18",
    bodyZh:
      "新加坡与东京边缘 SSO 节点刚跑完 3 万并发回源测试，P99 稳定在 92ms，零异常抖动。完整压测指标已写入架构评审云文档。",
    bodyEn:
      "Singapore and Tokyo edge SSO nodes just cleared 30k concurrent logins at 92ms P99 with zero jitter. Full report is attached to the RFC Doc.",
    reactions: [
      { emoji: "🚀", count: 6, reacted: false },
      { emoji: "👀", count: 2, reacted: false },
    ],
  },
  {
    id: "m3",
    sender: "陈书瑶",
    initials: "陈",
    tone: "purple",
    roleZh: "交互设计",
    roleEn: "Design",
    time: "14:24",
    bodyZh:
      "多维表格的甘特视图与看板卡片已全部收口为 6px–8px 利落圆角，暗色模式下状态标签文字对比度已全部校准。",
    bodyEn:
      "Bitable Gantt bars and Kanban cards now align on crisp 6px–8px radii, and all soft status tags are calibrated for dark mode legibility.",
    reactions: [{ emoji: "👏", count: 5, reacted: true }],
  },
];

export default function FeishuMessengerAndAi({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeChannel, setActiveChannel] = React.useState("q4-launch");
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [aiOpen, setAiOpen] = React.useState(true);
  const [aiActionMode, setAiActionMode] = React.useState<"summary" | "tasks">("summary");
  const [exportedTasks, setExportedTasks] = React.useState(false);

  const toggleReaction = (msgId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        return {
          ...m,
          reactions: m.reactions.map((r) =>
            r.emoji === emoji
              ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
              : r
          ),
        };
      })
    );
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const content = draft.trim();
    if (!content) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: isZh ? "苏远（我）" : "Yuan Su (You)",
        initials: "苏",
        tone: "warning",
        roleZh: "安全工程",
        roleEn: "Security",
        time: "14:32",
        bodyZh: content,
        bodyEn: content,
        reactions: [{ emoji: "👍", count: 1, reacted: true }],
      },
    ]);
    setDraft("");
  };

  const selectedChannel = CHANNELS.find((c) => c.id === activeChannel) ?? CHANNELS[0];

  return (
    <div
      className="flex min-h-[680px] flex-col pb-24"
      style={{
        backgroundColor: "var(--fs-bg-canvas)",
        color: "var(--fs-ink)",
        fontFamily: "var(--fs-font-sans)",
      }}
    >
      {/* Top Messenger Chrome */}
      <header
        className="flex flex-wrap items-center justify-between gap-3 border-b px-4 py-2.5"
        style={{
          borderColor: "var(--fs-border)",
          backgroundColor: "var(--fs-bg-elevated)",
        }}
      >
        <div className="flex items-center gap-2.5">
          <FeishuWingMark className="h-5 w-5" />
          <span className="text-[14px] font-semibold">
            {isZh ? selectedChannel.nameZh : selectedChannel.nameEn}
          </span>
          <FsTag tone="mint">{isZh ? selectedChannel.deptZh : selectedChannel.deptEn}</FsTag>
          <span className="fs-tabular hidden font-mono text-[12px] sm:inline" style={{ color: "var(--fs-ink-muted)" }}>
            28 {isZh ? "人" : "members"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <FsButton variant={aiOpen ? "ai" : "outline"} size="sm" onClick={() => setAiOpen((v) => !v)}>
            <FsIcon icon={Sparkles} size="xs" />
            <span>{isZh ? "飞书智能伙伴" : "Feishu AI"}</span>
          </FsButton>
        </div>
      </header>

      {/* 3-Column Messenger + Collapsible Feishu AI Companion */}
      <div className="flex min-w-0 flex-1 flex-col lg:flex-row">
        {/* Left Conversation Rail */}
        <aside
          className="w-full shrink-0 border-b p-3 lg:w-64 lg:border-r lg:border-b-0"
          style={{
            backgroundColor: "var(--fs-bg-sidebar)",
            borderColor: "var(--fs-border)",
          }}
        >
          <div
            className="mb-3 flex items-center gap-2 px-2.5 py-1.5 text-[12.5px]"
            style={{
              borderRadius: "var(--fs-radius-sm)",
              backgroundColor: "var(--fs-bg-elevated)",
              border: "1px solid var(--fs-border)",
              color: "var(--fs-ink-muted)",
            }}
          >
            <FsIcon icon={Search} size="xs" />
            <span>{isZh ? "搜索会话、文档或成员" : "Search chats, docs, people"}</span>
          </div>

          <div className="space-y-1">
            {CHANNELS.map((ch) => {
              const active = ch.id === activeChannel;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => setActiveChannel(ch.id)}
                  className="fs-control w-full cursor-pointer p-2.5 text-left focus-visible:outline-none"
                  style={{
                    borderRadius: "var(--fs-radius-sm)",
                    backgroundColor: active ? "var(--fs-bg-active)" : "transparent",
                  }}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className="flex min-w-0 items-center gap-1.5 text-[13px] font-medium"
                      style={{ color: active ? "var(--fs-primary-text)" : "var(--fs-ink)" }}
                    >
                      <FsIcon icon={Hash} size="xs" />
                      <span className="truncate">{isZh ? ch.nameZh : ch.nameEn}</span>
                    </span>
                    {ch.unread > 0 ? (
                      <span
                        className="fs-tabular inline-flex h-4.5 min-w-4.5 shrink-0 items-center justify-center px-1 font-mono text-[10.5px] font-semibold"
                        style={{
                          borderRadius: "var(--fs-radius-pill)",
                          backgroundColor: "var(--fs-primary)",
                          color: "var(--fs-primary-fg)",
                        }}
                      >
                        {ch.unread}
                      </span>
                    ) : null}
                  </div>
                  <p
                    className="mt-1 truncate text-[12px]"
                    style={{ color: "var(--fs-ink-muted)" }}
                  >
                    {isZh ? ch.previewZh : ch.previewEn}
                  </p>
                </button>
              );
            })}
          </div>
        </aside>

        {/* Center Message Thread with Pinned Topic Cards & Emoji Reactions */}
        <section className="flex min-w-0 flex-1 flex-col justify-between">
          <div className="space-y-4 p-4 sm:p-5">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className="fs-panel-in p-3.5"
                style={{
                  borderRadius: "var(--fs-radius-md)",
                  backgroundColor: msg.pinned ? "var(--fs-bg-surface)" : "var(--fs-bg-elevated)",
                  border: `1px solid ${msg.pinned ? "var(--fs-primary-border)" : "var(--fs-border)"}`,
                }}
              >
                {msg.pinned ? (
                  <div
                    className="mb-2.5 flex items-center gap-1.5 border-b pb-2 text-[12px] font-medium"
                    style={{
                      borderColor: "var(--fs-border)",
                      color: "var(--fs-primary-text)",
                    }}
                  >
                    <FsIcon icon={Pin} size="xs" />
                    <span>{isZh ? msg.topicZh : msg.topicEn}</span>
                  </div>
                ) : null}

                <div className="flex items-start gap-3">
                  <FsAvatar initials={msg.initials} tone={msg.tone} size="md" online />
                  <div className="min-w-0 flex-1 space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-[12.5px]">
                      <span className="font-semibold" style={{ color: "var(--fs-ink)" }}>
                        {msg.sender}
                      </span>
                      <FsTag tone="neutral">{isZh ? msg.roleZh : msg.roleEn}</FsTag>
                      <span
                        className="fs-tabular font-mono text-[11.5px]"
                        style={{ color: "var(--fs-ink-muted)" }}
                      >
                        {msg.time}
                      </span>
                    </div>

                    <p className="text-[14px] leading-[1.68]" style={{ color: "var(--fs-ink)" }}>
                      {isZh ? msg.bodyZh : msg.bodyEn}
                    </p>

                    {msg.docCard ? (
                      <div
                        className="flex flex-wrap items-center justify-between gap-2 p-2.5"
                        style={{
                          borderRadius: "var(--fs-radius-sm)",
                          backgroundColor: "var(--fs-bg-elevated)",
                          border: "1px solid var(--fs-border)",
                        }}
                      >
                        <div className="flex min-w-0 items-center gap-2">
                          <span
                            className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                            style={{
                              borderRadius: "var(--fs-radius-xs)",
                              backgroundColor: "var(--fs-primary-soft)",
                              color: "var(--fs-primary-text)",
                            }}
                          >
                            <FsIcon icon={Table2} size="sm" />
                          </span>
                          <div className="min-w-0">
                            <div className="truncate text-[13px] font-medium">
                              {isZh ? msg.docCard.titleZh : msg.docCard.titleEn}
                            </div>
                            <div className="text-[11.5px]" style={{ color: "var(--fs-ink-muted)" }}>
                              {isZh ? msg.docCard.tagZh : msg.docCard.tagEn}
                            </div>
                          </div>
                        </div>
                        <FsButton variant="outline" size="sm">
                          <FsIcon icon={FileText} size="xs" />
                          <span>{isZh ? "打开视图" : "Open View"}</span>
                        </FsButton>
                      </div>
                    ) : null}

                    {/* Clickable Emoji Reactions */}
                    <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
                      {msg.reactions.map((rx) => (
                        <button
                          key={rx.emoji}
                          type="button"
                          aria-pressed={rx.reacted}
                          onClick={() => toggleReaction(msg.id, rx.emoji)}
                          className="fs-control inline-flex cursor-pointer items-center gap-1 px-2 py-0.5 text-[12px] font-medium focus-visible:outline-none"
                          style={{
                            borderRadius: "var(--fs-radius-sm)",
                            backgroundColor: rx.reacted
                              ? "var(--fs-primary-soft)"
                              : "var(--fs-bg-subtle)",
                            border: `1px solid ${
                              rx.reacted ? "var(--fs-primary-border)" : "var(--fs-border-subtle)"
                            }`,
                            color: rx.reacted ? "var(--fs-primary-text)" : "var(--fs-ink-secondary)",
                          }}
                        >
                          <span>{rx.emoji}</span>
                          <span className="fs-tabular font-mono text-[11.5px]">{rx.count}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom Message Composer */}
          <form
            onSubmit={handleSend}
            className="border-t p-3.5"
            style={{
              borderColor: "var(--fs-border)",
              backgroundColor: "var(--fs-bg-elevated)",
            }}
          >
            <div
              className="fs-field-ring flex items-center gap-2 px-3 py-1.5"
              style={{
                borderRadius: "var(--fs-radius-sm)",
                backgroundColor: "var(--fs-bg-surface)",
                border: "1px solid var(--fs-border)",
              }}
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh
                    ? "发送消息至 Q4 国际版协同发布大群（支持 @成员 或粘贴云文档链接）"
                    : "Message Q4 Global Release War Room (paste Docs or Bitable links)"
                }
                className="h-8 min-w-0 flex-1 bg-transparent text-[13.5px] focus:outline-none"
                style={{ color: "var(--fs-ink)" }}
              />
              <FsButton type="submit" variant="primary" size="sm" disabled={!draft.trim()}>
                <FsIcon icon={Send} size="xs" />
                <span>{isZh ? "发送" : "Send"}</span>
              </FsButton>
            </div>
          </form>
        </section>

        {/* Collapsible Right Feishu AI Companion Side Panel */}
        {aiOpen ? (
          <aside
            className="fs-panel-in w-full shrink-0 border-t p-4 lg:w-80 lg:border-t-0 lg:border-l"
            style={{
              backgroundColor: "var(--fs-bg-surface)",
              borderColor: "var(--fs-border)",
            }}
          >
            <div className="flex items-center justify-between gap-2 pb-3">
              <div className="flex items-center gap-2">
                <span
                  className="inline-flex h-7 w-7 items-center justify-center"
                  style={{
                    borderRadius: "var(--fs-radius-sm)",
                    backgroundColor: "var(--fs-ai-soft)",
                    color: "var(--fs-primary-text)",
                    border: "1px solid var(--fs-ai-border)",
                  }}
                >
                  <FsIcon icon={Sparkles} size="sm" />
                </span>
                <div>
                  <div className="text-[13.5px] font-semibold">
                    {isZh ? "飞书智能伙伴" : "Feishu AI"}
                  </div>
                  <div className="text-[11.5px]" style={{ color: "var(--fs-ink-muted)" }}>
                    {isZh ? "已读取当前群聊上下文" : "Reading active thread"}
                  </div>
                </div>
              </div>
              <button
                type="button"
                aria-label={isZh ? "收起智能伙伴面板" : "Close AI panel"}
                onClick={() => setAiOpen(false)}
                className="fs-control inline-flex h-7 w-7 cursor-pointer items-center justify-center"
                style={{
                  borderRadius: "var(--fs-radius-sm)",
                  color: "var(--fs-ink-muted)",
                }}
              >
                <FsIcon icon={X} size="sm" />
              </button>
            </div>

            <div className="mb-3 flex gap-1.5">
              <FsButton
                variant={aiActionMode === "summary" ? "ai" : "outline"}
                size="sm"
                className="flex-1"
                onClick={() => setAiActionMode("summary")}
              >
                {isZh ? "提炼群聊结论" : "Thread Summary"}
              </FsButton>
              <FsButton
                variant={aiActionMode === "tasks" ? "ai" : "outline"}
                size="sm"
                className="flex-1"
                onClick={() => setAiActionMode("tasks")}
              >
                {isZh ? "抽取待办清单" : "Action Items"}
              </FsButton>
            </div>

            <div
              className="space-y-3 p-3.5 text-[13px] leading-[1.65]"
              style={{
                borderRadius: "var(--fs-radius-md)",
                backgroundColor: "var(--fs-bg-elevated)",
                border: "1px solid var(--fs-ai-border)",
              }}
            >
              {aiActionMode === "summary" ? (
                <>
                  <div className="font-semibold" style={{ color: "var(--fs-primary-text)" }}>
                    {isZh ? "核心进展与决策摘要" : "Key Progress & Decisions"}
                  </div>
                  <ul className="space-y-2" style={{ color: "var(--fs-ink-secondary)" }}>
                    <li>
                      {isZh
                        ? "• 截止时间：各模块灰度验收需于周四 16:00 前完成。"
                        : "• Deadline: All module canary sign-offs due Thursday 16:00."}
                    </li>
                    <li>
                      {isZh
                        ? "• 性能达标：新加坡/东京 SSO 边缘节点 P99 回源已压至 92ms。"
                        : "• Performance: SG/Tokyo edge SSO P99 verified at 92ms."}
                    </li>
                    <li>
                      {isZh
                        ? "• 视觉收口：多维表格甘特与看板卡片圆角规范已对齐。"
                        : "• UI Polish: Bitable Gantt & Kanban radii aligned."}
                    </li>
                  </ul>
                </>
              ) : (
                <>
                  <div className="font-semibold" style={{ color: "var(--fs-primary-text)" }}>
                    {isZh ? "可回写多维表格的任务行" : "Actions Ready for Bitable"}
                  </div>
                  <div className="space-y-2">
                    {[
                      {
                        zh: "复核周四灰度发布异常记录并归档",
                        en: "Review Thursday canary anomalies",
                        owner: "@林知行",
                      },
                      {
                        zh: "将新加坡节点压测图表关联至发布总表",
                        en: "Attach SG load test chart to tracker",
                        owner: "@周明哲",
                      },
                    ].map((task) => (
                      <div
                        key={task.owner}
                        className="flex items-start justify-between gap-2 p-2"
                        style={{
                          borderRadius: "var(--fs-radius-xs)",
                          backgroundColor: "var(--fs-bg-surface)",
                        }}
                      >
                        <span className="text-[12.5px]">{isZh ? task.zh : task.en}</span>
                        <FsTag tone="blue">{task.owner}</FsTag>
                      </div>
                    ))}
                  </div>
                  <FsButton
                    variant="primary"
                    size="sm"
                    className="w-full"
                    onClick={() => setExportedTasks(true)}
                  >
                    <FsIcon icon={exportedTasks ? CheckCircle2 : Table2} size="xs" />
                    <span>
                      {exportedTasks
                        ? isZh
                          ? "已同步 2 条记录至多维表格"
                          : "Synced 2 rows to Bitable"
                        : isZh
                          ? "一键写入 Q4 发布总表"
                          : "Export to Q4 Bitable"}
                    </span>
                  </FsButton>
                </>
              )}
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
