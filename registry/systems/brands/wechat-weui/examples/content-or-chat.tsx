import {
  Camera,
  FileCheck2,
  FileText,
  MapPin,
  Mic,
  MoreHorizontal,
  Plus,
  Send,
  Smile,
  Wallet,
} from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCellGroup,
  WuiToast,
} from "../primitives";

interface ChatMessage {
  id: string;
  sender: "peer" | "self";
  avatar: string;
  author: string;
  time: string;
  text: { zh: string; en: string };
  card?: {
    appName: { zh: string; en: string };
    title: { zh: string; en: string };
    meta: { zh: string; en: string };
  };
}

interface ThreadRoom {
  id: string;
  avatar: string;
  name: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  time: string;
  initialMessages: ChatMessage[];
}

const THREADS: ThreadRoom[] = [
  {
    id: "launch",
    avatar: "发",
    name: { zh: "华南开放日筹备群 (12)", en: "Open Day Launch Squad (12)" },
    subtitle: { zh: "企业内部加密群聊", en: "Encrypted workspace group" },
    time: "14:25",
    initialMessages: [
      {
        id: "m-1",
        sender: "peer",
        avatar: "林",
        author: "林晨",
        time: "14:22",
        text: {
          zh: "各位，3 号楼中庭的扫码签到台已经通电测试完毕，下午三点开始接待访客。",
          en: "Atrium QR check-in kiosks in Building 3 are live and tested. Doors open at 15:00.",
        },
      },
      {
        id: "m-2",
        sender: "peer",
        avatar: "林",
        author: "林晨",
        time: "14:23",
        text: {
          zh: "差旅与茶歇物料结算单发到群里了，麻烦负责人确认一下：",
          en: "Shared the catering & venue settlement card below for quick sign-off:",
        },
        card: {
          appName: { zh: "翠信审批小程序", en: "BambooTalk Approvals" },
          title: { zh: "Q4 开放日物料采购单 #402", en: "Q4 Open Day Venue Settlement #402" },
          meta: {
            zh: "金额：¥3,480 · 附 2 张电子发票",
            en: "Total: ¥3,480 · 2 e-invoices attached",
          },
        },
      },
      {
        id: "m-3",
        sender: "self",
        avatar: "我",
        author: "我",
        time: "14:25",
        text: {
          zh: "收到，发票抬头和预算科目我都核对无误，我现在直接点卡片签字确认。",
          en: "Checked the VAT header and cost center — signing off on the mini-app card right now.",
        },
      },
    ],
  },
  {
    id: "infra",
    avatar: "运",
    name: { zh: "基础设施值班组 (6)", en: "Core Infra On-Call (6)" },
    subtitle: { zh: "自动同步告警通知", en: "Alert notifications linked" },
    time: "13:40",
    initialMessages: [
      {
        id: "m-4",
        sender: "peer",
        avatar: "周",
        author: "周明",
        time: "13:38",
        text: {
          zh: "华东区只读副本已完成无损切流，当前 P99 稳定在 38ms，今晚例行演练提前收工。",
          en: "East read-replica failover completed cleanly. P99 holding at 38ms — drill wrapped early.",
        },
      },
      {
        id: "m-5",
        sender: "self",
        avatar: "我",
        author: "我",
        time: "13:40",
        text: {
          zh: "漂亮！辛苦大家，晚间班车预约码我顺手发一下。",
          en: "Awesome work everyone — dropping the late shuttle pass in a moment.",
        },
      },
    ],
  },
];

export default function WuiContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeThreadId, setActiveThreadId] = React.useState<string>("launch");
  const [msgByThread, setMsgByThread] = React.useState<Record<string, ChatMessage[]>>(() =>
    Object.fromEntries(THREADS.map((t) => [t.id, t.initialMessages]))
  );
  const [draft, setDraft] = React.useState("");
  const [plusOpen, setPlusOpen] = React.useState(false);
  const [voiceMode, setVoiceMode] = React.useState(false);
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [cardApproved, setCardApproved] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const activeThread = THREADS.find((t) => t.id === activeThreadId) ?? THREADS[0];
  const messages = msgByThread[activeThread.id] ?? [];

  const sendMessage = (textRaw: string) => {
    const trimmed = textRaw.trim();
    if (!trimmed) return;
    setMsgByThread((prev) => ({
      ...prev,
      [activeThread.id]: [
        ...(prev[activeThread.id] ?? []),
        {
          id: `m-${Date.now()}`,
          sender: "self",
          avatar: isZh ? "我" : "ME",
          author: isZh ? "我" : "Me",
          time: "14:30",
          text: { zh: trimmed, en: trimmed },
        },
      ],
    }));
    setDraft("");
    setPlusOpen(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage(draft);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      {/* Mobile Chat Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">{activeThread.name[locale]}</h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {activeThread.subtitle[locale]}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setSheetOpen(true)}
            aria-label={isZh ? "更多会话选项" : "More chat actions"}
            style={{
              backgroundColor: "var(--wui-bg-surface)",
              borderColor: "var(--wui-hairline)",
              borderRadius: "var(--wui-radius-sm)",
            }}
            className="wui-ctrl wui-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center border text-[var(--wui-ink)] hover:bg-[var(--wui-bg-active)]"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        <WuiToast message={toast} onClose={() => setToast(null)} />

        <div className="grid grid-cols-1 items-start gap-5 lg:grid-cols-12">
          {/* Left Thread Switcher (Desktop WeChat Split View) */}
          <div className="min-w-0 lg:col-span-4">
            <WuiCellGroup title={isZh ? "置顶会话列表" : "Pinned Conversations"}>
              {THREADS.map((room) => {
                const selected = room.id === activeThread.id;
                const lastMsg = (msgByThread[room.id] ?? []).slice(-1)[0];
                return (
                  <button
                    key={room.id}
                    type="button"
                    onClick={() => setActiveThreadId(room.id)}
                    style={{
                      backgroundColor: selected ? "var(--wui-brand-soft)" : "var(--wui-bg-surface)",
                    }}
                    className="wui-ctrl wui-focus flex w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left hover:bg-[var(--wui-bg-active)]"
                  >
                    <span
                      style={{
                        backgroundColor: selected
                          ? "var(--wui-brand-signature)"
                          : "var(--wui-bg-active)",
                        color: selected ? "var(--wui-ink-on-signature)" : "var(--wui-ink)",
                        borderRadius: "var(--wui-radius-sm)",
                      }}
                      className="flex h-10 w-10 shrink-0 items-center justify-center text-sm font-bold"
                    >
                      {room.avatar}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between gap-2">
                        <span className="truncate text-xs font-bold text-[var(--wui-ink)]">
                          {room.name[locale]}
                        </span>
                        <span
                          style={{ fontFamily: "var(--wui-font-mono)" }}
                          className="shrink-0 text-[10px] text-[var(--wui-ink-muted)]"
                        >
                          {room.time}
                        </span>
                      </div>
                      <p className="mt-0.5 truncate text-[11px] text-[var(--wui-ink-muted)]">
                        {lastMsg?.text[locale] ?? ""}
                      </p>
                    </div>
                  </button>
                );
              })}
            </WuiCellGroup>
          </div>

          {/* Right Chat Stream + Plus Drawer + Composer */}
          <div className="flex min-w-0 flex-col space-y-4 lg:col-span-8">
            <div className="text-center">
              <span
                style={{
                  backgroundColor: "var(--wui-bg-active)",
                  color: "var(--wui-ink-muted)",
                  borderRadius: "var(--wui-radius-xs)",
                  fontFamily: "var(--wui-font-mono)",
                }}
                className="wui-tabular px-2 py-0.5 text-[11px]"
              >
                {activeThread.time}
              </span>
            </div>

            <div className="space-y-4">
              {messages.map((msg) => {
                const isSelf = msg.sender === "self";
                return (
                  <div
                    key={msg.id}
                    className={`wui-bubble-in flex items-start gap-2.5 ${
                      isSelf ? "flex-row-reverse" : "flex-row"
                    }`}
                  >
                    <span
                      style={{
                        backgroundColor: isSelf ? "var(--wui-brand)" : "var(--wui-bg-surface)",
                        color: isSelf ? "var(--wui-ink-on-brand)" : "var(--wui-link)",
                        borderColor: isSelf ? "transparent" : "var(--wui-hairline)",
                        borderRadius: "var(--wui-radius-sm)",
                      }}
                      className="flex h-9 w-9 shrink-0 items-center justify-center border text-xs font-bold"
                    >
                      {msg.avatar}
                    </span>

                    <div
                      className={`min-w-0 max-w-[82%] space-y-2 ${isSelf ? "items-end" : "items-start"}`}
                    >
                      <div
                        style={{
                          backgroundColor: isSelf
                            ? "var(--wui-bubble-self)"
                            : "var(--wui-bubble-peer)",
                          color: isSelf ? "var(--wui-ink-on-bubble-self)" : "var(--wui-ink)",
                          borderColor: isSelf ? "transparent" : "var(--wui-hairline)",
                          borderRadius: "var(--wui-radius-sm)",
                        }}
                        className="border px-3.5 py-2.5 text-sm leading-relaxed break-words"
                      >
                        {msg.text[locale]}
                      </div>

                      {/* Embedded Mini-App Approval Card Bubble */}
                      {msg.card ? (
                        <div
                          style={{
                            backgroundColor: "var(--wui-bg-surface)",
                            borderColor: "var(--wui-hairline)",
                            borderRadius: "var(--wui-radius-md)",
                          }}
                          className="overflow-hidden border"
                        >
                          <div className="space-y-1.5 p-3.5">
                            <div className="flex items-center justify-between gap-2">
                              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--wui-brand-ink)]">
                                <FileCheck2 size={14} />
                                <span>{msg.card.appName[locale]}</span>
                              </span>
                              <WuiBadge tone={cardApproved ? "brand" : "orange"}>
                                {cardApproved
                                  ? isZh
                                    ? "已通过"
                                    : "Approved"
                                  : isZh
                                    ? "待确认"
                                    : "Pending"}
                              </WuiBadge>
                            </div>
                            <div className="text-sm font-semibold text-[var(--wui-ink)]">
                              {msg.card.title[locale]}
                            </div>
                            <div className="text-xs text-[var(--wui-ink-muted)]">
                              {msg.card.meta[locale]}
                            </div>
                          </div>
                          <div
                            style={{
                              backgroundColor: "var(--wui-bg-elevated)",
                              borderColor: "var(--wui-hairline)",
                            }}
                            className="flex items-center justify-between border-t px-3.5 py-2"
                          >
                            <span className="text-[11px] text-[var(--wui-ink-muted)]">
                              {isZh ? "小程序卡片" : "Mini-App Card"}
                            </span>
                            <WuiButton
                              variant={cardApproved ? "default" : "primary"}
                              size="sm"
                              onClick={() => {
                                setCardApproved(true);
                                setToast(
                                  isZh ? "已签署采购单 #402 并同步群聊" : "Signed off order #402"
                                );
                              }}
                            >
                              {cardApproved
                                ? isZh
                                  ? "已签字确认"
                                  : "Signed Off"
                                : isZh
                                  ? "立即确认通过"
                                  : "Approve Now"}
                            </WuiButton>
                          </div>
                        </div>
                      ) : null}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Mobile Chat Composer Bar with Voice Toggle & Plus Drawer */}
            <form
              onSubmit={handleSubmit}
              style={{
                backgroundColor: "var(--wui-bg-elevated)",
                borderColor: "var(--wui-hairline)",
                borderRadius: "var(--wui-radius-md)",
              }}
              className="flex items-center gap-2 border p-2.5"
            >
              <button
                type="button"
                onClick={() => setVoiceMode((v) => !v)}
                aria-label={isZh ? "切换语音输入" : "Toggle voice input"}
                style={{
                  backgroundColor: voiceMode ? "var(--wui-brand-soft)" : "var(--wui-bg-surface)",
                  color: voiceMode ? "var(--wui-brand-ink)" : "var(--wui-ink)",
                  borderColor: "var(--wui-hairline)",
                  borderRadius: "var(--wui-radius-sm)",
                }}
                className="wui-ctrl wui-focus flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border"
              >
                <Mic size={16} />
              </button>

              {voiceMode ? (
                <button
                  type="button"
                  onClick={() =>
                    sendMessage(
                      isZh
                        ? "[语音消息 6″] 没问题，三点准时在三号楼中庭碰面。"
                        : "[Voice 6s] Sounds good, see you at 15:00 in Building 3."
                    )
                  }
                  style={{
                    backgroundColor: "var(--wui-bg-surface)",
                    borderColor: "var(--wui-hairline)",
                    borderRadius: "var(--wui-radius-sm)",
                    color: "var(--wui-ink)",
                  }}
                  className="wui-ctrl wui-focus h-9 flex-1 cursor-pointer border text-xs font-bold hover:bg-[var(--wui-bg-active)]"
                >
                  {isZh ? "点击发送示例语音消息" : "Tap to send sample voice note"}
                </button>
              ) : (
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={isZh ? "输入消息并回车发送…" : "Type a message…"}
                  style={{
                    backgroundColor: "var(--wui-bg-surface)",
                    color: "var(--wui-ink)",
                    borderColor: "var(--wui-hairline)",
                    borderRadius: "var(--wui-radius-sm)",
                  }}
                  className="wui-ctrl wui-focus min-w-0 flex-1 border px-3 py-2 text-sm placeholder:text-[var(--wui-ink-muted)]"
                />
              )}

              <button
                type="button"
                onClick={() => setPlusOpen((v) => !v)}
                aria-label={isZh ? "展开更多功能" : "Toggle attachment tray"}
                style={{
                  backgroundColor: plusOpen ? "var(--wui-brand-soft)" : "var(--wui-bg-surface)",
                  color: plusOpen ? "var(--wui-brand-ink)" : "var(--wui-ink)",
                  borderColor: "var(--wui-hairline)",
                  borderRadius: "var(--wui-radius-sm)",
                }}
                className="wui-ctrl wui-focus flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border"
              >
                <Plus size={16} />
              </button>

              <WuiButton variant="primary" size="sm" type="submit">
                <Send size={13} />
                <span>{isZh ? "发送" : "Send"}</span>
              </WuiButton>
            </form>

            {/* Classic WeChat 4-Icon Plus Attachment Tray */}
            {plusOpen ? (
              <div
                style={{
                  backgroundColor: "var(--wui-bg-surface)",
                  borderColor: "var(--wui-hairline)",
                  borderRadius: "var(--wui-radius-md)",
                }}
                className="wui-sheet-up grid grid-cols-4 gap-3 border p-4 text-center"
              >
                {[
                  {
                    icon: Camera,
                    label: isZh ? "相册" : "Photos",
                    msg: isZh
                      ? "[图片] 3号楼中庭签到台实拍.jpg"
                      : "[Photo] Atrium check-in desk.jpg",
                  },
                  {
                    icon: FileText,
                    label: isZh ? "文件" : "File",
                    msg: isZh
                      ? "[文件] 开放日访客流程清单.pdf"
                      : "[File] Open Day Guest Checklist.pdf",
                  },
                  {
                    icon: MapPin,
                    label: isZh ? "位置" : "Location",
                    msg: isZh
                      ? "[位置] 深圳南山研发园区 3 号楼中庭"
                      : "[Location] Shenzhen Campus Bldg 3 Atrium",
                  },
                  {
                    icon: Wallet,
                    label: isZh ? "报销单" : "Expense",
                    msg: isZh
                      ? "[卡片] 活动茶歇预付凭证已同步财务"
                      : "[Card] Catering voucher synced to Finance",
                  },
                ].map((tool) => {
                  const Icon = tool.icon;
                  return (
                    <button
                      key={tool.label}
                      type="button"
                      onClick={() => sendMessage(tool.msg)}
                      className="wui-ctrl wui-focus flex cursor-pointer flex-col items-center gap-1.5 rounded-[8px] py-2 hover:bg-[var(--wui-bg-active)]"
                    >
                      <span
                        style={{
                          backgroundColor: "var(--wui-bg-elevated)",
                          borderColor: "var(--wui-hairline)",
                          borderRadius: "var(--wui-radius-md)",
                        }}
                        className="flex h-11 w-11 items-center justify-center border text-[var(--wui-ink)]"
                      >
                        <Icon size={18} />
                      </span>
                      <span className="text-[11px] font-medium text-[var(--wui-ink-secondary)]">
                        {tool.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            ) : null}

            {/* Quick Reply Chips */}
            <div className="flex flex-wrap items-center gap-2">
              <Smile size={14} style={{ color: "var(--wui-ink-muted)" }} />
              {[
                isZh ? "收到，马上到！" : "Got it, on my way!",
                isZh ? "发票已核对无误" : "Invoices verified",
                isZh ? "辛苦各位！" : "Thanks everyone!",
              ].map((reply) => (
                <button
                  key={reply}
                  type="button"
                  onClick={() => sendMessage(reply)}
                  style={{
                    backgroundColor: "var(--wui-bg-surface)",
                    borderColor: "var(--wui-hairline)",
                    color: "var(--wui-ink-secondary)",
                    borderRadius: "var(--wui-radius-pill)",
                  }}
                  className="wui-ctrl wui-focus cursor-pointer border px-3 py-1 text-xs font-medium hover:bg-[var(--wui-bg-active)]"
                >
                  {reply}
                </button>
              ))}
            </div>

            {/* Bottom 12px ActionSheet */}
            <WuiActionSheet
              open={sheetOpen}
              title={isZh ? "群聊快捷操作" : "Group Conversation Actions"}
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setSheetOpen(false)}
              actions={[
                {
                  id: "quick-ok",
                  label: isZh
                    ? "发送快捷回执：收到，马上同步"
                    : "Quick reply: Confirmed, syncing now",
                  onSelect: () =>
                    sendMessage(
                      isZh ? "收到，我这就同步最新日程安排。" : "Confirmed, syncing schedule now."
                    ),
                },
                {
                  id: "approve-card",
                  label: isZh ? "直接签署 #402 采购单" : "Sign Off Order #402",
                  onSelect: () => {
                    setCardApproved(true);
                    setToast(isZh ? "已签署采购单 #402" : "Signed off order #402");
                  },
                },
                {
                  id: "clear-draft",
                  label: isZh ? "清空输入草稿" : "Clear Draft",
                  destructive: true,
                  onSelect: () => setDraft(""),
                },
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
