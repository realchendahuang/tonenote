import {
  Ban,
  Check,
  Clock,
  Coins,
  MessageSquare,
  Pin,
  Radio,
  Scissors,
  Send,
  Shield,
  Sparkles,
  Trophy,
} from "lucide-react";
import * as React from "react";
import {
  TwcAlert,
  TwcButton,
  TwcEmote,
  type TwcEmoteId,
  TwcIcon,
  TwcInput,
  TwcLiveBadge,
  TwcPanel,
  type TwcRole,
  TwcRoleBadge,
  TwcStreamArt,
  TwcTag,
  TwcTopBar,
} from "../primitives";

interface ChatLine {
  id: string;
  time: string;
  user: string;
  role: TwcRole;
  text: { zh: string; en: string };
  emote?: TwcEmoteId;
  heldByAutoMod?: boolean;
  redacted?: boolean;
}

const SEED_CHAT: ChatLine[] = [
  {
    id: "m1",
    time: "21:12",
    user: "KiraNova",
    role: "broadcaster",
    text: {
      zh: "进入第 9 区轨道堡垒！竞猜倒计时最后 60 秒，相信我还是反买？",
      en: "Entering Sector 09 Citadel! Final 60s on Predictions — Believers or Doubters?",
    },
    emote: "hype",
  },
  {
    id: "m2",
    time: "21:13",
    user: "KiraMod",
    role: "mod",
    text: {
      zh: "竞猜池已经破 120K 频道点数！请文明讨论，禁止刷屏链接。",
      en: "Prediction pool just crossed 120K points! Keep chat clean, no spam links.",
    },
    emote: "gg",
  },
  {
    id: "m3",
    time: "21:13",
    user: "Arcane01",
    role: "founder",
    text: {
      zh: "全押蓝方 BELIEVE！二阶段弹反稳如机器！",
      en: "All-in BLUE Believe! Phase-2 parry timing is locked in!",
    },
    emote: "crown",
  },
  {
    id: "m4",
    time: "21:14",
    user: "SoraDev",
    role: "vip",
    text: {
      zh: "刚剪好 24 秒的高光片段，这波反重力超车绝了",
      en: "Trimmed a 24s clip of that anti-grav overtake already",
    },
    emote: "clutch",
  },
  {
    id: "m5",
    time: "21:14",
    user: "Nyx_88",
    role: "sub",
    text: {
      zh: "粉方赔率太香了，先押 500 试水哈哈",
      en: "Pink return multiplier is too juicy, tossing 500 on Doubters!",
    },
    emote: "fire",
  },
  {
    id: "m6",
    time: "21:14",
    user: "Guest_992",
    role: "hype",
    text: {
      zh: "FREE DROPS CLICK HERE >> promo-link.example",
      en: "FREE DROPS CLICK HERE >> promo-link.example",
    },
    heldByAutoMod: true,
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
    case "founder":
      return "var(--twc-founder-ink)";
    case "sub":
      return "var(--twc-sub-ink)";
    case "hype":
      return "var(--twc-hype-ink)";
  }
}

export default function TwitchLiveChatTheatre({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Channel Points Prediction (Blue vs Pink live odds)
  const [bluePool, setBluePool] = React.useState(84200);
  const [pinkPool, setPinkPool] = React.useState(41800);
  const [blueBettors, setBlueBettors] = React.useState(412);
  const [pinkBettors, setPinkBettors] = React.useState(196);
  const [wallet, setWallet] = React.useState(14820);
  const [wagerSide, setWagerSide] = React.useState<"blue" | "pink" | null>(null);
  const [wagerTotal, setWagerTotal] = React.useState(0);

  // Clip Creator timeline trimmer
  const [clipStart, setClipStart] = React.useState(18);
  const [clipEnd, setClipEnd] = React.useState(44);
  const [clipTitle, setClipTitle] = React.useState(
    isZh ? "第 9 区无伤反重力极限漂移" : "Sector 09 Hitless Anti-Grav Drift"
  );
  const [publishedClip, setPublishedClip] = React.useState<string | null>(null);

  // Mod-filtered Live Chat
  const [messages, setMessages] = React.useState<ChatLine[]>(SEED_CHAT);
  const [chatFilter, setChatFilter] = React.useState<"all" | "staff" | "held">("all");
  const [pinnedId, setPinnedId] = React.useState<string>("m2");
  const [slowMode, setSlowMode] = React.useState<boolean>(false);
  const [subOnly, setSubOnly] = React.useState<boolean>(false);
  const [draft, setDraft] = React.useState<string>("");
  const [draftError, setDraftError] = React.useState<string | undefined>(undefined);

  const totalPool = bluePool + pinkPool;
  const bluePct = Math.round((bluePool / totalPool) * 100);
  const pinkPct = 100 - bluePct;
  const blueMult = (totalPool / Math.max(1, bluePool)).toFixed(2);
  const pinkMult = (totalPool / Math.max(1, pinkPool)).toFixed(2);

  const placeBet = (side: "blue" | "pink", amount: number) => {
    if (wallet < amount) return;
    if (wagerSide && wagerSide !== side) return;
    setWallet((w) => w - amount);
    if (side === "blue") {
      setBluePool((p) => p + amount);
      if (!wagerSide) setBlueBettors((b) => b + 1);
    } else {
      setPinkPool((p) => p + amount);
      if (!wagerSide) setPinkBettors((b) => b + 1);
    }
    setWagerSide(side);
    setWagerTotal((t) => t + amount);
  };

  const handlePublishClip = (e: React.FormEvent) => {
    e.preventDefault();
    const duration = Math.max(5, clipEnd - clipStart);
    setPublishedClip(
      isZh
        ? `已发布 ${duration}s 片段「${clipTitle.trim() || "高光时刻"}」· clips.pulsecast.live/wr-${clipStart}${clipEnd}`
        : `Published ${duration}s clip "${clipTitle.trim() || "Highlight"}" · clips.pulsecast.live/wr-${clipStart}${clipEnd}`
    );
  };

  const visibleMessages = messages.filter((m) => {
    if (chatFilter === "held") return Boolean(m.heldByAutoMod) && !m.redacted;
    if (chatFilter === "staff") {
      return !m.heldByAutoMod && (m.role === "broadcaster" || m.role === "mod" || m.role === "vip");
    }
    return !m.heldByAutoMod;
  });

  const heldCount = messages.filter((m) => m.heldByAutoMod && !m.redacted).length;
  const pinnedMsg =
    messages.find((m) => m.id === pinnedId && !m.redacted && !m.heldByAutoMod) ?? null;

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) {
      setDraftError(isZh ? "请输入弹幕内容后再发送。" : "Enter a chat message before sending.");
      return;
    }
    setDraftError(undefined);
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        time: "21:15",
        user: "You_Sub",
        role: "sub",
        text: { zh: cleaned, en: cleaned },
        emote: "hype",
      },
    ]);
    setDraft("");
  };

  const approveHeld = (id: string) => {
    setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, heldByAutoMod: false } : m)));
  };

  const redactMessage = (id: string) => {
    setMessages((prev) =>
      prev.map((m) => (m.id === id ? { ...m, redacted: true, heldByAutoMod: false } : m))
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-[1360px] space-y-4">
        <TwcTopBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left 7 Cols: Wide Dark Theatre Stage + Blue vs Pink Predictions + Clip Creator */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <TwcPanel
              accentTop
              title="KiraNova · Valkyrie Drift EX"
              subtitle={
                isZh
                  ? "剧场模式 · 实时频道点数竞猜与高光片段剪辑"
                  : "Theatre Mode · Live Channel Points Predictions & Clip Trimmer"
              }
              headerRight={<TwcLiveBadge viewers="18,420" />}
              bodyClassName="p-3.5 space-y-4"
            >
              {/* Wide 16:9 Theatre Player Frame */}
              <div
                style={{
                  borderColor: "var(--twc-border-strong)",
                  borderRadius: "var(--twc-radius-md)",
                  backgroundColor: "#09090b",
                }}
                className="relative aspect-video overflow-hidden border"
              >
                <TwcStreamArt artId="speedrun" />
                <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                  <TwcTag tone="live">THEATRE · 1080p60</TwcTag>
                  <span
                    style={{
                      backgroundColor: "rgba(14, 14, 16, 0.84)",
                      color: "#74eba4",
                      fontFamily: "var(--twc-font-mono)",
                    }}
                    className="twc-tabular inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 text-[10.5px] font-bold"
                  >
                    <TwcIcon icon={Radio} size="xs" />
                    <span>SPLIT -00:14.28 PB</span>
                  </span>
                </div>
              </div>

              {/* Interactive Channel Points Prediction Widget (Blue vs Pink Live Odds Bar) */}
              <div
                style={{
                  backgroundColor: "var(--twc-surface-elevated)",
                  borderColor: "var(--twc-border)",
                  borderRadius: "var(--twc-radius-md)",
                }}
                className="space-y-3 border p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-[13.5px] font-extrabold">
                    <span style={{ color: "var(--twc-primary-ink)" }}>
                      <TwcIcon icon={Trophy} size="sm" />
                    </span>
                    <span>
                      {isZh
                        ? "频道点数竞猜：第 9 区 Boss 能否一命无伤通关？"
                        : "Channel Points Prediction: Hitless Sector 09 Clear?"}
                    </span>
                  </div>
                  <span
                    style={{ color: "var(--twc-sub-ink)", fontFamily: "var(--twc-font-mono)" }}
                    className="twc-tabular inline-flex items-center gap-1 text-[11.5px] font-bold"
                  >
                    <TwcIcon icon={Coins} size="xs" />
                    <span>
                      {isZh ? "余额 " : "Points "}
                      {wallet.toLocaleString()}
                    </span>
                  </span>
                </div>

                {/* Live Split Blue vs Pink Odds Progress Bar */}
                <div className="space-y-1.5">
                  <div
                    style={{ fontFamily: "var(--twc-font-mono)" }}
                    className="twc-tabular flex items-center justify-between text-[11.5px] font-extrabold"
                  >
                    <span style={{ color: "var(--twc-predict-blue-ink)" }}>
                      {isZh ? "蓝方 · 必过" : "BLUE · YES"} {bluePct}% (1:{blueMult})
                    </span>
                    <span style={{ color: "var(--twc-ink-muted)" }}>
                      {(totalPool / 1000).toFixed(1)}K {isZh ? "总奖池" : "pool"}
                    </span>
                    <span style={{ color: "var(--twc-predict-pink-ink)" }}>
                      (1:{pinkMult}) {pinkPct}% {isZh ? "粉方 · 翻车" : "PINK · NO"}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--twc-surface-inset)",
                      borderRadius: "var(--twc-radius-pill)",
                    }}
                    className="flex h-3 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        width: `${bluePct}%`,
                        backgroundColor: "var(--twc-predict-blue)",
                        transition: "width var(--twc-dur-hype) var(--twc-ease-live)",
                      }}
                      className="h-full"
                    />
                    <div
                      style={{
                        width: `${pinkPct}%`,
                        backgroundColor: "var(--twc-predict-pink)",
                        transition: "width var(--twc-dur-hype) var(--twc-ease-live)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>

                {/* Blue vs Pink Wager Cards */}
                <div className="grid gap-2.5 sm:grid-cols-2">
                  {/* Blue Side */}
                  <div
                    style={{
                      backgroundColor: "var(--twc-predict-blue-soft)",
                      borderColor:
                        wagerSide === "blue" ? "var(--twc-predict-blue)" : "var(--twc-border)",
                      borderRadius: "var(--twc-radius-sm)",
                    }}
                    className="space-y-2 border p-2.5"
                  >
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span style={{ color: "var(--twc-predict-blue-ink)" }} className="font-bold">
                        {isZh ? "相信主播 · 无伤通关" : "Believe · Hitless Clear"}
                      </span>
                      <span
                        style={{
                          color: "var(--twc-ink-muted)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular text-[10.5px]"
                      >
                        {blueBettors} {isZh ? "人" : "voters"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[100, 500, 2500].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          disabled={wagerSide === "pink" || wallet < amt}
                          onClick={() => placeBet("blue", amt)}
                          style={{
                            backgroundColor: "var(--twc-surface)",
                            color: "var(--twc-predict-blue-ink)",
                            borderColor: "var(--twc-predict-blue)",
                            fontFamily: "var(--twc-font-mono)",
                          }}
                          className="twc-focus-ring flex-1 cursor-pointer rounded-[3px] border px-2 py-1 text-[11px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +{amt}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Pink Side */}
                  <div
                    style={{
                      backgroundColor: "var(--twc-predict-pink-soft)",
                      borderColor:
                        wagerSide === "pink" ? "var(--twc-predict-pink)" : "var(--twc-border)",
                      borderRadius: "var(--twc-radius-sm)",
                    }}
                    className="space-y-2 border p-2.5"
                  >
                    <div className="flex items-center justify-between text-[11.5px]">
                      <span style={{ color: "var(--twc-predict-pink-ink)" }} className="font-bold">
                        {isZh ? "反向毒奶 · 吃伤害" : "Doubt · Takes Hit"}
                      </span>
                      <span
                        style={{
                          color: "var(--twc-ink-muted)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular text-[10.5px]"
                      >
                        {pinkBettors} {isZh ? "人" : "voters"}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {[100, 500, 2500].map((amt) => (
                        <button
                          key={amt}
                          type="button"
                          disabled={wagerSide === "blue" || wallet < amt}
                          onClick={() => placeBet("pink", amt)}
                          style={{
                            backgroundColor: "var(--twc-surface)",
                            color: "var(--twc-predict-pink-ink)",
                            borderColor: "var(--twc-predict-pink)",
                            fontFamily: "var(--twc-font-mono)",
                          }}
                          className="twc-focus-ring flex-1 cursor-pointer rounded-[3px] border px-2 py-1 text-[11px] font-bold disabled:cursor-not-allowed disabled:opacity-40"
                        >
                          +{amt}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                {wagerSide && (
                  <div
                    style={{
                      color: "var(--twc-ink-secondary)",
                      fontFamily: "var(--twc-font-mono)",
                    }}
                    className="twc-tabular text-[11px]"
                  >
                    {isZh
                      ? `已下注 ${wagerTotal.toLocaleString()} 点至 ${wagerSide === "blue" ? "蓝方" : "粉方"} · 预计返还 ${Math.round(wagerTotal * Number(wagerSide === "blue" ? blueMult : pinkMult)).toLocaleString()} 点`
                      : `Wagered ${wagerTotal.toLocaleString()} pts on ${wagerSide.toUpperCase()} · Est. return ${Math.round(wagerTotal * Number(wagerSide === "blue" ? blueMult : pinkMult)).toLocaleString()} pts`}
                  </div>
                )}
              </div>

              {/* Clip Creator Timeline Trimmer */}
              <form
                onSubmit={handlePublishClip}
                style={{
                  backgroundColor: "var(--twc-surface-inset)",
                  borderColor: "var(--twc-border)",
                  borderRadius: "var(--twc-radius-md)",
                }}
                className="space-y-3 border p-3.5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[12.5px] font-bold">
                    <span style={{ color: "var(--twc-primary-ink)" }}>
                      <TwcIcon icon={Scissors} size="sm" />
                    </span>
                    <span>{isZh ? "高光片段时间轴剪辑器" : "Clip Creator Timeline Trimmer"}</span>
                  </span>
                  <span
                    style={{ color: "var(--twc-hype-ink)", fontFamily: "var(--twc-font-mono)" }}
                    className="twc-tabular text-[11px] font-bold"
                  >
                    00:{String(clipStart).padStart(2, "0")} → 00:{String(clipEnd).padStart(2, "0")}{" "}
                    ({Math.max(5, clipEnd - clipStart)}s)
                  </span>
                </div>

                {/* Visual timeline highlight bar */}
                <div
                  style={{
                    backgroundColor: "var(--twc-surface-elevated)",
                    borderColor: "var(--twc-border)",
                    borderRadius: "var(--twc-radius-xs)",
                  }}
                  className="relative h-7 w-full overflow-hidden border"
                >
                  <div
                    style={{
                      left: `${(clipStart / 60) * 100}%`,
                      width: `${Math.max(8, ((clipEnd - clipStart) / 60) * 100)}%`,
                      backgroundColor: "var(--twc-primary-soft)",
                      borderColor: "var(--twc-brand-violet)",
                    }}
                    className="absolute inset-y-0 border-x-2"
                  />
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="space-y-1">
                    <label
                      htmlFor="clip-start"
                      style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                      className="text-[10.5px]"
                    >
                      {isZh ? "起始秒" : "IN"}: 00:{String(clipStart).padStart(2, "0")}
                    </label>
                    <input
                      id="clip-start"
                      type="range"
                      min={0}
                      max={45}
                      value={clipStart}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setClipStart(v);
                        if (clipEnd - v < 5) setClipEnd(Math.min(60, v + 5));
                      }}
                      style={{ accentColor: "var(--twc-brand-violet)" }}
                      className="w-full cursor-pointer"
                    />
                  </div>
                  <div className="space-y-1">
                    <label
                      htmlFor="clip-end"
                      style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                      className="text-[10.5px]"
                    >
                      {isZh ? "结束秒" : "OUT"}: 00:{String(clipEnd).padStart(2, "0")}
                    </label>
                    <input
                      id="clip-end"
                      type="range"
                      min={10}
                      max={60}
                      value={clipEnd}
                      onChange={(e) => {
                        const v = Number(e.target.value);
                        setClipEnd(Math.max(clipStart + 5, v));
                      }}
                      style={{ accentColor: "var(--twc-brand-violet)" }}
                      className="w-full cursor-pointer"
                    />
                  </div>
                </div>

                <div className="flex flex-wrap items-end gap-2">
                  <div className="min-w-0 flex-1">
                    <TwcInput
                      value={clipTitle}
                      onChange={setClipTitle}
                      placeholder={
                        isZh ? "为片段起一个响亮的标题..." : "Add a punchy clip title..."
                      }
                    />
                  </div>
                  <TwcButton
                    type="submit"
                    variant="primary"
                    size="md"
                    leftIcon={<TwcIcon icon={Scissors} size="xs" />}
                  >
                    {isZh ? "发布片段" : "Publish Clip"}
                  </TwcButton>
                </div>

                {publishedClip && (
                  <TwcAlert tone="mod" title={isZh ? "片段已发布" : "Clip Published"}>
                    {publishedClip}
                  </TwcAlert>
                )}
              </form>
            </TwcPanel>
          </div>

          {/* Right 5 Cols: High-Density Live Chat with Filterable Mod Actions */}
          <div className="min-w-0 lg:col-span-5">
            <TwcPanel
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={MessageSquare} size="sm" />
                  <span>{isZh ? "实时弹幕与房管队列" : "Live Chat & Mod Queue"}</span>
                </span>
              }
              headerRight={
                <div className="flex flex-wrap items-center gap-1.5">
                  <TwcTag active={slowMode} onClick={() => setSlowMode((s) => !s)}>
                    <TwcIcon icon={Clock} size="xs" />
                    <span>{slowMode ? "SLOW 10s" : "SLOW"}</span>
                  </TwcTag>
                  <TwcTag active={subOnly} onClick={() => setSubOnly((s) => !s)}>
                    <TwcIcon icon={Sparkles} size="xs" />
                    <span>{subOnly ? "SUB-ONLY" : "ALL"}</span>
                  </TwcTag>
                </div>
              }
              bodyClassName="flex flex-col p-3.5 space-y-3"
            >
              {/* Mod View Filter Pills */}
              <div className="flex flex-wrap gap-1.5">
                <TwcTag active={chatFilter === "all"} onClick={() => setChatFilter("all")}>
                  {isZh ? "全部弹幕" : "All Chat"}
                </TwcTag>
                <TwcTag active={chatFilter === "staff"} onClick={() => setChatFilter("staff")}>
                  {isZh ? "房管与 VIP" : "Mods & VIP"}
                </TwcTag>
                <TwcTag
                  tone={heldCount > 0 ? "live" : "neutral"}
                  active={chatFilter === "held"}
                  onClick={() => setChatFilter("held")}
                >
                  {isZh ? `AutoMod 拦截 (${heldCount})` : `AutoMod Queue (${heldCount})`}
                </TwcTag>
              </div>

              {/* Pinned Banner */}
              {pinnedMsg && chatFilter !== "held" && (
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
                    <span>{isZh ? "房管置顶" : "Pinned by Mod"}</span>
                  </div>
                  <p style={{ color: "var(--twc-ink)" }} className="text-[12px] leading-snug">
                    <span className="font-bold">{pinnedMsg.user}: </span>
                    {pinnedMsg.text[locale]}
                  </p>
                </div>
              )}

              {/* High-Density Chat Rows */}
              <div
                style={{
                  backgroundColor: "var(--twc-surface-inset)",
                  borderColor: "var(--twc-border)",
                  borderRadius: "var(--twc-radius-md)",
                }}
                className="max-h-[430px] space-y-1.5 overflow-y-auto border p-2.5"
              >
                {visibleMessages.length === 0 ? (
                  <p
                    style={{ color: "var(--twc-ink-muted)" }}
                    className="py-8 text-center text-[12px]"
                  >
                    {isZh ? "当前队列已清空" : "Queue is clear"}
                  </p>
                ) : (
                  visibleMessages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        backgroundColor: msg.heldByAutoMod
                          ? "var(--twc-live-soft)"
                          : msg.id === pinnedId
                            ? "var(--twc-primary-soft)"
                            : "transparent",
                        borderRadius: "var(--twc-radius-sm)",
                      }}
                      className="twc-chat-in flex items-start justify-between gap-2 px-2 py-1.5 text-[12.5px] leading-[1.45]"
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
                          <>
                            <span style={{ color: "var(--twc-ink)" }}>{msg.text[locale]}</span>
                            {msg.emote && <TwcEmote id={msg.emote} />}
                          </>
                        )}
                      </div>

                      {!msg.redacted && (
                        <div className="flex shrink-0 items-center gap-1">
                          {msg.heldByAutoMod ? (
                            <button
                              type="button"
                              onClick={() => approveHeld(msg.id)}
                              aria-label={isZh ? "放行弹幕" : "Approve message"}
                              style={{ color: "var(--twc-mod-ink)" }}
                              className="twc-focus-ring cursor-pointer rounded-[3px] p-1"
                            >
                              <TwcIcon icon={Check} size="xs" />
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setPinnedId(msg.id)}
                              aria-label={
                                isZh ? `置顶 ${msg.user} 的弹幕` : `Pin message from ${msg.user}`
                              }
                              style={{ color: "var(--twc-ink-muted)" }}
                              className="twc-focus-ring cursor-pointer rounded-[3px] p-1"
                            >
                              <TwcIcon icon={Pin} size="xs" />
                            </button>
                          )}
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
                  ))
                )}
              </div>

              {/* Live Chat Composer */}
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
                        ? "仅订阅者模式 · 发送弹幕..."
                        : "Sub-Only active · Send chat..."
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
                          ? "AutoMod L3 守护中"
                          : "AutoMod L3 Active"}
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
