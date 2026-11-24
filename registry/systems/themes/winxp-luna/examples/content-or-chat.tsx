import { Bell, FileText, MessageSquare, Send, Smile, User, Users, Zap } from "lucide-react";
import * as React from "react";
import {
  XpBadge,
  XpButton,
  XpIcon,
  XpInput,
  XpProgressBar,
  XpTaskPaneCard,
  XpWindow,
  type XpLocale,
} from "../primitives";

type Presence = "online" | "busy" | "away";

interface ChatMessage {
  id: string;
  sender: string;
  self: boolean;
  time: string;
  text: { zh: string; en: string };
  nudge?: boolean;
}

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "m1",
    sender: "Kira_2001",
    self: false,
    time: "21:14",
    text: {
      zh: "刚把新的 Luna 蓝色主题装好了！那个草绿色开始按钮看着真舒服 :)",
      en: "Just loaded the Luna Cobalt visual style! That grassy green Start pill looks awesome :)",
    },
  },
  {
    id: "m2",
    sender: "Alex_Lin",
    self: true,
    time: "21:15",
    text: {
      zh: "我也换上了，顺便把深色模式的 Zune 炭黑暖橙皮肤打包发给你。",
      en: "Same here! Sending over the dark Royale Noir / Zune orange theme archive right now.",
    },
  },
  {
    id: "m3",
    sender: "Kira_2001",
    self: false,
    time: "21:16",
    text: {
      zh: "收到！进度条绿块已经跑到 84% 了，今晚九点半局域网联机见！",
      en: "Got it! Segmented progress blocks just hit 84% — see you on the dorm LAN at 9:30!",
    },
  },
];

export default function WinXpLunaContentOrChat({ locale = "zh" }: { locale?: XpLocale }) {
  const isZh = locale === "zh";
  const [presence, setPresence] = React.useState<Presence>("online");
  const [messages, setMessages] = React.useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [transferPct, setTransferPct] = React.useState(84);
  const [nudgeFlash, setNudgeFlash] = React.useState(false);

  const BUDDIES = [
    { id: "kira", name: "Kira_2001", status: "online" as const, note: "♫ Listening: Chime.mp3" },
    {
      id: "momo",
      name: "Momo_CRT",
      status: "away" as const,
      note: isZh ? "离开 12 分钟" : "Idle 12m",
    },
    {
      id: "dev",
      name: "Kenji_LAN",
      status: "busy" as const,
      note: isZh ? "编译中..." : "Compiling...",
    },
  ];

  const sendMessage = (customText?: { zh: string; en: string }, isNudge = false) => {
    const body = customText ?? { zh: draft.trim(), en: draft.trim() };
    if (!body.zh && !body.en) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        sender: "Alex_Lin",
        self: true,
        time: `${hh}:${mm}`,
        text: body,
        nudge: isNudge,
      },
    ]);
    if (!customText) setDraft("");
    if (isNudge) {
      setNudgeFlash(true);
      window.setTimeout(() => setNudgeFlash(false), 380);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendMessage();
  };

  const presenceLabel: Record<
    Presence,
    { zh: string; en: string; tone: "green" | "orange" | "crimson" }
  > = {
    online: { zh: "联机 (Online)", en: "Online", tone: "green" },
    away: { zh: "离开 (Away)", en: "Away", tone: "orange" },
    busy: { zh: "忙碌 (Busy)", en: "Busy", tone: "crimson" },
  };

  return (
    <div className="wxp-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-6 sm:px-8 sm:py-10">
        <XpWindow
          title={
            isZh
              ? "LunaMessenger 2001 — 与 Kira_2001 对话中"
              : "LunaMessenger 2001 — Conversation with Kira_2001"
          }
          icon={<XpIcon icon={MessageSquare} size="sm" />}
          menuItems={
            isZh
              ? ["文件(F)", "操作(A)", "工具(T)", "表情(E)", "帮助(H)"]
              : ["File", "Actions", "Tools", "Emoticons", "Help"]
          }
          statusLeft={
            isZh
              ? "上次收到消息：21:16 · 对方使用 56K 宽带网关"
              : "Last message received at 21:16 · Connected via DSL Gateway"
          }
          statusRight={`STATUS: ${presence.toUpperCase()}`}
          className={nudgeFlash ? "ring-2 ring-[var(--wxp-orange)]" : ""}
        >
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Buddy Presence & Transfer Sidebar */}
            <aside className="wxp-pane min-w-0 space-y-3 p-4 lg:col-span-4">
              <XpTaskPaneCard
                title={isZh ? "我的在线状态" : "My Presence"}
                icon={<XpIcon icon={User} size="xs" />}
                accent
                defaultOpen
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="font-bold text-[var(--wxp-ink)]">Alex_Lin</span>
                  <XpBadge tone={presenceLabel[presence].tone}>
                    {isZh ? presenceLabel[presence].zh : presenceLabel[presence].en}
                  </XpBadge>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["online", "away", "busy"] as const).map((st) => (
                    <XpButton
                      key={st}
                      size="sm"
                      variant={presence === st ? "primary" : "default"}
                      onClick={() => setPresence(st)}
                    >
                      <span>
                        {isZh ? presenceLabel[st].zh.split(" ")[0] : presenceLabel[st].en}
                      </span>
                    </XpButton>
                  ))}
                </div>
              </XpTaskPaneCard>

              <XpTaskPaneCard
                title={isZh ? "好友列表 (3)" : "Buddy List (3)"}
                icon={<XpIcon icon={Users} size="xs" />}
                defaultOpen
              >
                <div className="space-y-2">
                  {BUDDIES.map((buddy) => (
                    <div
                      key={buddy.id}
                      style={{
                        borderColor: "var(--wxp-rule)",
                        backgroundColor: "var(--wxp-bg-elevated)",
                      }}
                      className="flex items-center justify-between gap-2 rounded-[3px] border px-2.5 py-2"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            style={{
                              backgroundColor:
                                buddy.status === "online"
                                  ? "var(--wxp-green)"
                                  : buddy.status === "away"
                                    ? "var(--wxp-orange)"
                                    : "var(--wxp-crimson)",
                            }}
                            className="h-2 w-2 shrink-0 rounded-full"
                          />
                          <span className="truncate font-bold text-[var(--wxp-ink)]">
                            {buddy.name}
                          </span>
                        </div>
                        <div className="truncate text-[11px] text-[var(--wxp-ink-muted)]">
                          {buddy.note}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </XpTaskPaneCard>

              <XpTaskPaneCard
                title={isZh ? "文件直传进度" : "Direct File Transfer"}
                icon={<XpIcon icon={FileText} size="xs" />}
                defaultOpen
              >
                <div className="space-y-2">
                  <div className="wxp-mono truncate text-[11px] font-semibold text-[var(--wxp-ink)]">
                    RoyaleNoir_Pack.zip (1.4 MB)
                  </div>
                  <XpProgressBar value={transferPct} />
                  <XpButton
                    size="sm"
                    variant="default"
                    className="w-full"
                    onClick={() => setTransferPct((p) => (p >= 100 ? 48 : Math.min(100, p + 16)))}
                  >
                    <span>
                      {transferPct >= 100
                        ? isZh
                          ? "重新发送压缩包"
                          : "Resend Archive"
                        : isZh
                          ? "加速传输 (+16%)"
                          : "Boost Transfer (+16%)"}
                    </span>
                  </XpButton>
                </div>
              </XpTaskPaneCard>
            </aside>

            {/* Right Conversation Transcript & Composer */}
            <div className="flex min-w-0 flex-col justify-between gap-4 p-4 sm:p-5 lg:col-span-8">
              {/* Contact Banner */}
              <div
                style={{
                  borderColor: "var(--wxp-rule)",
                  backgroundColor: "var(--wxp-bg-surface)",
                }}
                className="flex flex-wrap items-center justify-between gap-3 rounded-[4px] border px-3.5 py-2.5"
              >
                <div className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[4px] border border-[var(--wxp-cobalt)] bg-[var(--wxp-cobalt-soft)] text-xs font-bold text-[var(--wxp-cobalt-text)]">
                    K2
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[var(--wxp-ink)]">
                      Kira_2001 &lt;kira@lunadesk.net&gt;
                    </div>
                    <div className="truncate text-[11px] text-[var(--wxp-ink-muted)]">
                      {isZh
                        ? "个性签名：正在收集 2001 年桌面图标与壁纸"
                        : "Personal message: Archiving classic 2001 desktop skins"}
                    </div>
                  </div>
                </div>
                <XpBadge tone="green">{isZh ? "在线" : "ONLINE"}</XpBadge>
              </div>

              {/* Recessed Chat Log */}
              <div
                style={{
                  borderColor: "var(--wxp-rule-strong)",
                  backgroundColor: "var(--wxp-bg-sunken)",
                }}
                className="wxp-sunken min-h-[260px] space-y-3 rounded-[3px] p-4"
              >
                {messages.map((msg) => (
                  <div key={msg.id} className="min-w-0">
                    {msg.nudge ? (
                      <div
                        style={{
                          borderColor: "var(--wxp-orange)",
                          backgroundColor: "var(--wxp-orange-soft)",
                          color: "var(--wxp-orange-text)",
                        }}
                        className="inline-flex items-center gap-1.5 rounded-[3px] border px-2.5 py-1 text-xs font-bold"
                      >
                        <XpIcon icon={Zap} size="xs" />
                        <span>{isZh ? msg.text.zh : msg.text.en}</span>
                      </div>
                    ) : (
                      <div className="space-y-0.5">
                        <div className="flex items-center gap-2 text-[11px]">
                          <span
                            className={`font-bold ${msg.self ? "text-[var(--wxp-cobalt-text)]" : "text-[var(--wxp-green-text)]"}`}
                          >
                            {msg.sender}
                          </span>
                          <span className="wxp-mono text-[var(--wxp-ink-muted)]">({msg.time})</span>
                        </div>
                        <p className="pl-2 text-sm leading-relaxed text-[var(--wxp-ink)]">
                          {isZh ? msg.text.zh : msg.text.en}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Action Toolbar + Message Composer */}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <XpButton
                    size="sm"
                    variant="default"
                    onClick={() =>
                      sendMessage(
                        {
                          zh: "你向 Kira_2001 发送了一个闪屏震动提醒！",
                          en: "You just sent a Nudge to Kira_2001!",
                        },
                        true
                      )
                    }
                  >
                    <XpIcon icon={Bell} size="xs" />
                    <span>{isZh ? "发送闪屏震动" : "Send Nudge"}</span>
                  </XpButton>
                  <XpButton
                    size="sm"
                    variant="default"
                    onClick={() =>
                      sendMessage({
                        zh: "太赞了 :D 正在把 1024×768 晴空壁纸同步给你！",
                        en: "Awesome :D Syncing the 1024x768 meadow wallpaper over now!",
                      })
                    }
                  >
                    <XpIcon icon={Smile} size="xs" />
                    <span>{isZh ? "快捷回复 :D" : "Quick Reply :D"}</span>
                  </XpButton>
                </div>

                <div className="flex flex-col gap-2 sm:flex-row sm:items-end">
                  <div className="min-w-0 flex-1">
                    <XpInput
                      value={draft}
                      onChange={(e) => setDraft(e.target.value)}
                      placeholder={
                        isZh ? "输入即时消息并按回车发送..." : "Type a message to Kira_2001..."
                      }
                      aria-label={isZh ? "消息输入" : "Chat message"}
                    />
                  </div>
                  <XpButton type="submit" variant="primary" disabled={!draft.trim()}>
                    <XpIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送 (S)" : "Send"}</span>
                  </XpButton>
                </div>
              </form>
            </div>
          </div>
        </XpWindow>
      </div>
    </div>
  );
}
