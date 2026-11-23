import {
  Ban,
  BarChart3,
  Clock,
  MessageSquare,
  Pin,
  Radio,
  Send,
  Shield,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  TwcButton,
  TwcIcon,
  TwcInput,
  TwcLiveBadge,
  TwcPanel,
  type TwcRole,
  TwcRoleBadge,
  TwcTag,
  TwcTopBar,
} from "../primitives";

interface ChatLine {
  id: string;
  time: string;
  user: string;
  role: TwcRole;
  text: { zh: string; en: string };
  redacted?: boolean;
}

const SEED_CHAT: ChatLine[] = [
  {
    id: "m1",
    time: "21:12",
    user: "KiraNova",
    role: "broadcaster",
    text: {
      zh: "进入最终区段！这把如果无伤过二阶段就能破 38 分大关！",
      en: "Entering the final sector! Clean phase-2 parry puts us on sub-38 WR pace!",
    },
  },
  {
    id: "m2",
    time: "21:13",
    user: "KiraMod",
    role: "mod",
    text: {
      zh: "大家保持节奏，下方投票正在决定下一轮挑战路线。",
      en: "Keep the hype clean folks — vote in the pinned poll for the next challenge route.",
    },
  },
  {
    id: "m3",
    time: "21:13",
    user: "Nyx_88",
    role: "sub",
    text: {
      zh: "刚刚那个滞空反重力漂移太丝滑了，帧数稳得离谱！",
      en: "That mid-air anti-grav drift was unreal, zero frames lost!",
    },
  },
  {
    id: "m4",
    time: "21:14",
    user: "SoraDev",
    role: "vip",
    text: {
      zh: "已经剪好高光片段了，这波绝对进本周速通集锦！",
      en: "Clipped that boss phase already, instant highlight of the week!",
    },
  },
  {
    id: "m5",
    time: "21:14",
    user: "PulsePilot",
    role: "hype",
    text: {
      zh: "狂热列车冲冲冲，投了硬核无装备路线！",
      en: "Hype Train rolling! Voted for the hardcore zero-upgrade route!",
    },
  },
];

function userNameColor(role: TwcRole): string {
  switch (role) {
    case "broadcaster":
      return "var(--twc-live-ink)";
    case "mod":
      return "var(--twc-mod-ink)";
    case "vip":
      return "var(--twc-vip-ink)";
    case "sub":
      return "var(--twc-sub-ink)";
    case "hype":
      return "var(--twc-hype-ink)";
  }
}

export default function TwitchLiveChatTheatre({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [messages, setMessages] = React.useState<ChatLine[]>(SEED_CHAT);
  const [pinnedId, setPinnedId] = React.useState<string>("m2");
  const [slowMode, setSlowMode] = React.useState<boolean>(false);
  const [subOnly, setSubOnly] = React.useState<boolean>(false);
  const [draft, setDraft] = React.useState<string>("");
  const [draftError, setDraftError] = React.useState<string | undefined>(undefined);
  const [pollVotes, setPollVotes] = React.useState<[number, number]>([642, 318]);
  const [votedOption, setVotedOption] = React.useState<0 | 1 | null>(null);

  const totalVotes = pollVotes[0] + pollVotes[1];
  const pctA = Math.round((pollVotes[0] / totalVotes) * 100);
  const pctB = 100 - pctA;

  const pinnedMsg = messages.find((m) => m.id === pinnedId && !m.redacted) ?? null;

  const handleVote = (idx: 0 | 1) => {
    if (votedOption === idx) return;
    setPollVotes((prev) => {
      const next: [number, number] = [prev[0], prev[1]];
      if (votedOption !== null) next[votedOption] -= 1;
      next[idx] += 1;
      return next;
    });
    setVotedOption(idx);
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) {
      setDraftError(isZh ? "请输入弹幕内容后再发送。" : "Enter a chat message before sending.");
      return;
    }
    setDraftError(undefined);
    const nextMsg: ChatLine = {
      id: `m-${Date.now()}`,
      time: "21:15",
      user: "You_Sub",
      role: "sub",
      text: { zh: cleaned, en: cleaned },
    };
    setMessages((prev) => [...prev, nextMsg]);
    setDraft("");
  };

  const redactMessage = (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, redacted: true } : m)));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <TwcTopBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Theatre Stage + Live Poll */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <TwcPanel
              accentTop
              title="KiraNova · Valkyrie Drift EX"
              subtitle={
                isZh
                  ? "星穹竞速无伤速通冲击 38 分世界纪录 · 剧院低延迟模式"
                  : "Hitless Any% Sub-38m World Record Push · Low-Latency Theatre"
              }
              headerRight={<TwcLiveBadge viewers="18,420" />}
            >
              <div className="space-y-4">
                {/* Simulated Live Broadcast Video Canvas */}
                <div
                  style={{
                    backgroundColor: "var(--twc-surface-inset)",
                    borderColor: "var(--twc-border-strong)",
                    borderRadius: "var(--twc-radius-md)",
                  }}
                  className="flex min-h-[200px] flex-col justify-between border p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <TwcTag tone="live">REC · 1080p60</TwcTag>
                    <span
                      style={{ color: "var(--twc-mod-ink)", fontFamily: "var(--twc-font-mono)" }}
                      className="twc-tabular inline-flex items-center gap-1 text-[11px] font-semibold"
                    >
                      <TwcIcon icon={Radio} size="xs" />
                      <span>SPLIT -00:14.28 PB PACE</span>
                    </span>
                  </div>

                  <div className="my-4 space-y-1">
                    <div
                      style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                      className="text-[11px] tracking-[0.08em] uppercase"
                    >
                      {isZh ? "主舞台实时画面 · 剧院模式" : "LIVE BROADCAST STAGE · THEATRE MODE"}
                    </div>
                    <div
                      style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
                      className="text-[24px] font-extrabold tracking-[-0.02em]"
                    >
                      Sector 09 · Orbital Citadel Boss
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--twc-divider)",
                      fontFamily: "var(--twc-font-mono)",
                    }}
                    className="twc-tabular flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px]"
                  >
                    <span style={{ color: "var(--twc-ink-secondary)" }}>
                      6000 kbps · 1.4s latency
                    </span>
                    <span style={{ color: "var(--twc-primary-ink)" }}>
                      {isZh ? "掉宝活动已开启 (78%)" : "Channel Drops Active (78%)"}
                    </span>
                  </div>
                </div>

                {/* Pinned Interactive Live Poll */}
                <div
                  style={{
                    backgroundColor: "var(--twc-surface-elevated)",
                    borderColor: "var(--twc-border)",
                    borderRadius: "var(--twc-radius-md)",
                  }}
                  className="space-y-3 border p-3.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-[13px] font-bold">
                      <span style={{ color: "var(--twc-primary-ink)" }}>
                        <TwcIcon icon={BarChart3} size="sm" />
                      </span>
                      <span>
                        {isZh
                          ? "直播间实时投票：下一轮挑战哪条路线？"
                          : "Live Poll: Next Challenge Run Route?"}
                      </span>
                    </div>
                    <span
                      style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                      className="twc-tabular text-[11px]"
                    >
                      {totalVotes} {isZh ? "票" : "votes"}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {[
                      {
                        idx: 0 as const,
                        label: isZh ? "无装备硬核一命通关" : "Zero-Upgrade Hardcore Ironman",
                        pct: pctA,
                      },
                      {
                        idx: 1 as const,
                        label: isZh ? "双人联机接力竞速" : "Co-op Tag-Team Relay Speedrun",
                        pct: pctB,
                      },
                    ].map((opt) => {
                      const picked = votedOption === opt.idx;
                      return (
                        <button
                          key={opt.idx}
                          type="button"
                          onClick={() => handleVote(opt.idx)}
                          aria-pressed={picked}
                          style={{
                            backgroundColor: "var(--twc-surface-inset)",
                            borderColor: picked ? "var(--twc-border-focus)" : "var(--twc-border)",
                            borderRadius: "var(--twc-radius-sm)",
                          }}
                          className="twc-live-motion twc-focus-ring block w-full cursor-pointer border p-2.5 text-left"
                        >
                          <div className="flex items-center justify-between gap-2 text-[12px] font-semibold">
                            <span style={{ color: "var(--twc-ink)" }}>{opt.label}</span>
                            <span
                              style={{
                                color: "var(--twc-primary-ink)",
                                fontFamily: "var(--twc-font-mono)",
                              }}
                              className="twc-tabular font-bold"
                            >
                              {opt.pct}%
                            </span>
                          </div>
                          <div
                            style={{
                              backgroundColor: "var(--twc-surface-elevated)",
                              borderRadius: "var(--twc-radius-pill)",
                            }}
                            className="mt-1.5 h-1.5 w-full overflow-hidden"
                          >
                            <div
                              style={{
                                width: `${opt.pct}%`,
                                backgroundColor: picked
                                  ? "var(--twc-primary)"
                                  : "var(--twc-brand-violet)",
                                transition: "width var(--twc-dur-hype) var(--twc-ease-live)",
                              }}
                              className="h-full"
                            />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </TwcPanel>
          </div>

          {/* Right: Role-Badged Live Chat Rail */}
          <div className="min-w-0 lg:col-span-5">
            <TwcPanel
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={MessageSquare} size="sm" />
                  <span>{isZh ? "实时弹幕流 (Stream Chat)" : "Live Stream Chat"}</span>
                </span>
              }
              headerRight={
                <div className="flex flex-wrap items-center gap-1.5">
                  <TwcTag active={slowMode} onClick={() => setSlowMode((s) => !s)}>
                    <TwcIcon icon={Clock} size="xs" />
                    <span>{slowMode ? "SLOW 10s" : "SLOW OFF"}</span>
                  </TwcTag>
                  <TwcTag active={subOnly} onClick={() => setSubOnly((s) => !s)}>
                    <TwcIcon icon={Sparkles} size="xs" />
                    <span>{subOnly ? "SUB-ONLY" : "ALL CHAT"}</span>
                  </TwcTag>
                </div>
              }
              bodyClassName="flex flex-col p-3.5 space-y-3"
            >
              {/* Pinned Chat Message Banner */}
              {pinnedMsg && (
                <div
                  style={{
                    backgroundColor: "var(--twc-primary-soft)",
                    borderColor: "var(--twc-border-focus)",
                    borderRadius: "var(--twc-radius-sm)",
                  }}
                  className="space-y-1 border-l-2 px-3 py-2"
                >
                  <div
                    style={{ color: "var(--twc-primary-ink)", fontFamily: "var(--twc-font-mono)" }}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase"
                  >
                    <TwcIcon icon={Pin} size="xs" />
                    <span>{isZh ? "置顶弹幕" : "Pinned by Mod"}</span>
                  </div>
                  <p style={{ color: "var(--twc-ink)" }} className="text-[12px] leading-snug">
                    <span className="font-bold">{pinnedMsg.user}: </span>
                    {pinnedMsg.text[locale]}
                  </p>
                </div>
              )}

              {/* Chat Feed Rows */}
              <div
                style={{
                  backgroundColor: "var(--twc-surface-inset)",
                  borderColor: "var(--twc-border)",
                  borderRadius: "var(--twc-radius-md)",
                }}
                className="max-h-[300px] space-y-1.5 overflow-y-auto border p-2.5"
              >
                {messages.map((msg) => (
                  <div
                    key={msg.id}
                    style={{
                      backgroundColor:
                        msg.id === pinnedId ? "var(--twc-primary-soft)" : "transparent",
                      borderRadius: "var(--twc-radius-sm)",
                    }}
                    className="twc-chat-in group flex items-start justify-between gap-2 px-2 py-1.5 text-[12.5px] leading-[1.45]"
                  >
                    <div className="min-w-0 flex-1 break-words">
                      <span
                        style={{
                          color: "var(--twc-ink-muted)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular mr-1.5 text-[10px]"
                      >
                        {msg.time}
                      </span>
                      <span className="mr-1.5 inline-flex align-middle">
                        <TwcRoleBadge role={msg.role} compact />
                      </span>
                      <span style={{ color: userNameColor(msg.role) }} className="mr-1 font-bold">
                        {msg.user}:
                      </span>
                      {msg.redacted ? (
                        <span style={{ color: "var(--twc-ink-muted)" }} className="italic">
                          {isZh ? "[该弹幕已被房管清理]" : "[Message removed by Moderator]"}
                        </span>
                      ) : (
                        <span style={{ color: "var(--twc-ink)" }}>{msg.text[locale]}</span>
                      )}
                    </div>

                    {!msg.redacted && (
                      <div className="flex shrink-0 items-center gap-1">
                        <button
                          type="button"
                          onClick={() => setPinnedId(msg.id)}
                          aria-label={
                            isZh ? `置顶 ${msg.user} 的弹幕` : `Pin message from ${msg.user}`
                          }
                          style={{ color: "var(--twc-ink-muted)" }}
                          className="twc-focus-ring cursor-pointer rounded-[3px] p-1 hover:opacity-100"
                        >
                          <TwcIcon icon={Pin} size="xs" />
                        </button>
                        {msg.role !== "broadcaster" && (
                          <button
                            type="button"
                            onClick={() => redactMessage(msg.id)}
                            aria-label={isZh ? `禁言清理 ${msg.user}` : `Timeout ${msg.user}`}
                            style={{ color: "var(--twc-live-ink)" }}
                            className="twc-focus-ring cursor-pointer rounded-[3px] p-1"
                          >
                            <TwcIcon icon={Ban} size="xs" />
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Chat Composer */}
              <form onSubmit={handleSend} className="space-y-2" noValidate>
                <TwcInput
                  value={draft}
                  onChange={(v) => {
                    setDraft(v);
                    if (draftError) setDraftError(undefined);
                  }}
                  error={draftError}
                  placeholder={
                    subOnly
                      ? isZh
                        ? "仅订阅者模式已开启 · 以 SUB 身份发送弹幕..."
                        : "Sub-Only active · Send message as Subscriber..."
                      : isZh
                        ? "发送一条实时弹幕..."
                        : "Send a live chat message..."
                  }
                />
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                    className="inline-flex items-center gap-1 text-[10.5px]"
                  >
                    <TwcIcon icon={Shield} size="xs" />
                    <span>
                      {slowMode
                        ? isZh
                          ? "慢速 10s 已开启"
                          : "Slow 10s ON"
                        : isZh
                          ? "AutoMod 守护中"
                          : "AutoMod Active"}
                    </span>
                  </span>
                  <TwcButton
                    type="submit"
                    variant="primary"
                    size="sm"
                    leftIcon={<TwcIcon icon={Send} size="xs" />}
                  >
                    {isZh ? "发送弹幕" : "Chat"}
                  </TwcButton>
                </div>
              </form>
            </TwcPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
