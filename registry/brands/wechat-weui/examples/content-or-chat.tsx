import { FileCheck2, MoreHorizontal, Plus, Send } from "lucide-react";
import * as React from "react";
import { BambooChatMark, WuiActionSheet, WuiBadge, WuiButton } from "../primitives";

interface ChatMessage {
  id: string;
  sender: "peer" | "self";
  avatar: string;
  time: string;
  text: { zh: string; en: string };
  card?: {
    appName: { zh: string; en: string };
    title: { zh: string; en: string };
    meta: { zh: string; en: string };
  };
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m-1",
    sender: "peer",
    avatar: "林",
    time: "14:22",
    text: {
      zh: "华南区 Q4 移动微应用的设计令牌已经更新，麻烦核对一下暗色模式主按钮对比度。",
      en: "Updated the Q4 mobile mini-app tokens — could you verify dark mode primary button contrast?",
    },
  },
  {
    id: "m-2",
    sender: "peer",
    avatar: "林",
    time: "14:23",
    text: {
      zh: "已把验收单发到下面这张微应用卡片里了：",
      en: "Shared the sign-off ticket card right below:",
    },
    card: {
      appName: { zh: "翠信审批微应用", en: "BambooTalk Approvals" },
      title: { zh: "WeUI 翠绿双极对比度验收 #402", en: "WeUI Emerald Contrast Audit #402" },
      meta: { zh: "状态：待你最终确认", en: "Status: Awaiting your confirmation" },
    },
  },
  {
    id: "m-3",
    sender: "self",
    avatar: "我",
    time: "14:25",
    text: {
      zh: "实测亮色 #057A3D 白字 5.44:1，暗色 #07C160 深墨 7.15:1，完全通过 WCAG AA+！",
      en: "Verified: Light #057A3D white text hits 5.44:1 and Dark #07C160 deep ink hits 7.15:1 — AA+ passed!",
    },
  },
];

export default function WuiContentOrChatExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [sheetOpen, setSheetOpen] = React.useState(false);
  const [cardApproved, setCardApproved] = React.useState(false);

  const sendMessage = (textRaw: string) => {
    const trimmed = textRaw.trim();
    if (!trimmed) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "self",
        avatar: isZh ? "我" : "ME",
        time: "14:30",
        text: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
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
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Mobile Chat Navigation Bar */}
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold sm:text-base">
                {isZh ? "产品研发联调群 (12)" : "Mobile Platform Sync (12)"}
              </h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {isZh ? "翠信端到端加密会话" : "Encrypted BambooTalk channel"}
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
            className="wui-ctrl wui-focus inline-flex h-8 w-8 cursor-pointer items-center justify-center border text-[var(--wui-ink)]"
          >
            <MoreHorizontal size={16} />
          </button>
        </div>
      </header>

      {/* Chat Stream Shell */}
      <main className="mx-auto flex max-w-3xl flex-col space-y-4 px-4 py-5 sm:px-6">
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
            14:22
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
                      backgroundColor: isSelf ? "var(--wui-bubble-self)" : "var(--wui-bubble-peer)",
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
                          onClick={() => setCardApproved(true)}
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

        {/* Mobile Chat Composer Bar */}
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
            onClick={() => setSheetOpen(true)}
            aria-label={isZh ? "展开快捷操作" : "Open quick actions"}
            style={{
              backgroundColor: "var(--wui-bg-surface)",
              borderColor: "var(--wui-hairline)",
              borderRadius: "var(--wui-radius-sm)",
            }}
            className="wui-ctrl wui-focus flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center border text-[var(--wui-ink)]"
          >
            <Plus size={16} />
          </button>
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder={isZh ? "输入消息并回车发送…" : "Type a message..."}
            style={{
              backgroundColor: "var(--wui-bg-surface)",
              color: "var(--wui-ink)",
              borderColor: "var(--wui-hairline)",
              borderRadius: "var(--wui-radius-sm)",
            }}
            className="wui-ctrl wui-focus min-w-0 flex-1 border px-3 py-2 text-sm placeholder:text-[var(--wui-ink-muted)]"
          />
          <WuiButton variant="primary" size="sm" type="submit">
            <Send size={13} />
            <span>{isZh ? "发送" : "Send"}</span>
          </WuiButton>
        </form>

        {/* Bottom 12px ActionSheet */}
        <WuiActionSheet
          open={sheetOpen}
          title={isZh ? "发送快捷回执或微应用卡片" : "Send quick reply or chat command"}
          cancelLabel={isZh ? "取消" : "Cancel"}
          onClose={() => setSheetOpen(false)}
          actions={[
            {
              id: "quick-ok",
              label: isZh ? "快捷回复：收到，马上同步构建" : "Quick reply: Confirmed, syncing now",
              onSelect: () =>
                sendMessage(
                  isZh
                    ? "收到，马上同步构建并更新暗色预览。"
                    : "Confirmed, syncing build and dark previews now."
                ),
            },
            {
              id: "approve-card",
              label: isZh ? "直接签署 #402 验收卡片" : "Sign Off Audit Card #402",
              onSelect: () => setCardApproved(true),
            },
            {
              id: "clear-draft",
              label: isZh ? "清空输入草稿" : "Clear Draft",
              destructive: true,
              onSelect: () => setDraft(""),
            },
          ]}
        />
      </main>
    </div>
  );
}
