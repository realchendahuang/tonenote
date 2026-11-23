import {
  CheckCircle2,
  Diamond,
  Headphones,
  Mic,
  MicOff,
  Send,
  Trophy,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  EmeraldNexusMark,
  XbxAlert,
  XbxBadge,
  XbxButton,
  XbxGamerscorePill,
  XbxGuideTabs,
  XbxIcon,
  XbxInput,
  XbxPanel,
  XbxPromptBar,
} from "../primitives";

type GuideTab = "party" | "achievements" | "resume";

interface PartyMember {
  id: string;
  tag: string;
  game: string;
  speaking: boolean;
  muted: boolean;
  pingMs: number;
}

interface AchievementItem {
  id: string;
  title: { zh: string; en: string };
  detail: { zh: string; en: string };
  points: number;
  rarePct: string;
  unlocked: boolean;
}

const INITIAL_PARTY: PartyMember[] = [
  {
    id: "m1",
    tag: "EmeraldVanguard",
    game: "Starfall Horizon 6",
    speaking: true,
    muted: false,
    pingMs: 14,
  },
  {
    id: "m2",
    tag: "KestrelDrift#88",
    game: "Starfall Horizon 6",
    speaking: false,
    muted: false,
    pingMs: 22,
  },
  { id: "m3", tag: "MossForge_CN", game: "Apex Tarmac", speaking: false, muted: true, pingMs: 29 },
];

const INITIAL_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "ach-1",
    title: { zh: "零碰擦大师赛", en: "Untouched Twilight Lap" },
    detail: {
      zh: "在大师难度下零碰撞完成暮光环道并夺冠",
      en: "Win the Twilight Circuit on Master difficulty with zero collisions",
    },
    points: 100,
    rarePct: "0.8%",
    unlocked: true,
  },
  {
    id: "ach-2",
    title: { zh: "轨道空降先遣队", en: "Orbital Drop Vanguard" },
    detail: {
      zh: "与 3 名语音派对队友在 12 分钟内突破第 7 扇区",
      en: "Clear Sector 7 under 12 minutes with a full 3-player party",
    },
    points: 50,
    rarePct: "4.6%",
    unlocked: false,
  },
  {
    id: "ach-3",
    title: { zh: "极速热切达人", en: "Chronicle Archivist" },
    detail: {
      zh: "收集星域前哨全部 24 枚加密日志核心",
      en: "Recover all 24 encrypted telemetry cores across the frontier",
    },
    points: 75,
    rarePct: "2.1%",
    unlocked: false,
  },
];

export default function XboxFluentGuideOverlay({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<GuideTab>("party");
  const [members, setMembers] = React.useState<PartyMember[]>(INITIAL_PARTY);
  const [messages, setMessages] = React.useState<Array<{ id: string; from: string; text: string }>>(
    [
      {
        id: "msg-1",
        from: "KestrelDrift#88",
        text: isZh
          ? "第 7 扇区已清场，切 Quick Resume 准备开团！"
          : "Sector 7 is clear—hopping back via Quick Resume for the raid!",
      },
    ]
  );
  const [draft, setDraft] = React.useState("");
  const [achievements, setAchievements] = React.useState<AchievementItem[]>(INITIAL_ACHIEVEMENTS);
  const [recentUnlock, setRecentUnlock] = React.useState<AchievementItem | null>(null);
  const [activeSlot, setActiveSlot] = React.useState<string>("Starfall Horizon 6");

  const earnedBonus = achievements.filter((a) => a.unlocked).reduce((sum, a) => sum + a.points, 0);
  const totalGamerscore = 48620 + earnedBonus;

  const toggleMute = (id: string) => {
    setMembers((prev) =>
      prev.map((m) =>
        m.id === id ? { ...m, muted: !m.muted, speaking: m.muted ? m.speaking : false } : m
      )
    );
  };

  const sendMessage = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setMessages((prev) => [
      ...prev,
      { id: `msg-${prev.length + 1}`, from: "EmeraldVanguard", text: cleaned },
    ]);
    setDraft("");
  };

  const unlockAchievement = (id: string) => {
    setAchievements((prev) =>
      prev.map((a) => {
        if (a.id !== id || a.unlocked) return a;
        const next = { ...a, unlocked: true };
        setRecentUnlock(next);
        return next;
      })
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-4xl space-y-5">
        {/* Console Guide Overlay Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmeraldNexusMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--xbx-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "主机 GUIDE 侧滑刀片 · 实时叠加层" : "CONSOLE GUIDE BLADE · LIVE OVERLAY"}
              </div>
              <h1
                style={{ fontFamily: "var(--xbx-font-display)" }}
                className="text-[21px] leading-[1.12] font-extrabold sm:text-[24px]"
              >
                {isZh
                  ? "语音派对、成就追踪与 Quick Resume"
                  : "Party Voice, Achievements (G) & Quick Resume"}
              </h1>
            </div>
          </div>

          <XbxGamerscorePill
            score={totalGamerscore}
            delta={recentUnlock ? `+${recentUnlock.points} G` : undefined}
          />
        </header>

        {recentUnlock ? (
          <XbxAlert
            tone="gold"
            title={
              isZh
                ? `稀有钻石成就解锁：${recentUnlock.title.zh} (+${recentUnlock.points} G)`
                : `Rare Diamond Unlocked: ${recentUnlock.title.en} (+${recentUnlock.points} G)`
            }
            action={
              <XbxButton variant="default" size="sm" onClick={() => setRecentUnlock(null)}>
                {isZh ? "知道了" : "Dismiss"}
              </XbxButton>
            }
          >
            {isZh
              ? `仅 ${recentUnlock.rarePct} 的玩家达成此成就 · 已同步至 EmeraldBox Live 档案。`
              : `Unlocked by only ${recentUnlock.rarePct} of players · synced to your EmeraldBox profile.`}
          </XbxAlert>
        ) : null}

        {/* Guide Blade Container */}
        <XbxPanel blade className="space-y-4">
          <XbxGuideTabs
            value={tab}
            onChange={setTab}
            tabs={[
              { id: "party", label: isZh ? "语音派对" : "Party & Chat", count: members.length },
              {
                id: "achievements",
                label: isZh ? "成就 (G)" : "Achievements (G)",
                count: achievements.length,
              },
              { id: "resume", label: "Quick Resume", count: 3 },
            ]}
          />

          {/* Tab 1: Party Voice Roster & Live Chat */}
          {tab === "party" ? (
            <div className="xbx-blade-in space-y-4">
              <div className="space-y-2.5">
                {members.map((m) => (
                  <div
                    key={m.id}
                    style={{
                      backgroundColor: "var(--xbx-surface)",
                      borderColor:
                        m.speaking && !m.muted ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                      borderRadius: "var(--xbx-radius-md)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{
                          backgroundColor: m.muted
                            ? "var(--xbx-danger)"
                            : m.speaking
                              ? "var(--xbx-primary)"
                              : "var(--xbx-border-strong)",
                        }}
                        className={`h-2.5 w-2.5 shrink-0 rounded-full ${
                          m.speaking && !m.muted ? "xbx-voice-dot" : ""
                        }`}
                      />
                      <div className="min-w-0">
                        <div className="truncate text-[13.5px] font-bold">{m.tag}</div>
                        <div
                          style={{
                            color: "var(--xbx-ink-muted)",
                            fontFamily: "var(--xbx-font-mono)",
                          }}
                          className="xbx-tabular text-[11px]"
                        >
                          {m.game} · {m.pingMs} ms
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2">
                      <XbxBadge tone={m.muted ? "danger" : m.speaking ? "quick" : "neutral"}>
                        {m.muted
                          ? isZh
                            ? "已静音"
                            : "MUTED"
                          : m.speaking
                            ? isZh
                              ? "语音中"
                              : "SPEAKING"
                            : isZh
                              ? "待命"
                              : "IDLE"}
                      </XbxBadge>
                      <XbxButton
                        variant={m.muted ? "danger" : "default"}
                        size="sm"
                        leftIcon={<XbxIcon icon={m.muted ? MicOff : Mic} size="xs" />}
                        onClick={() => toggleMute(m.id)}
                      >
                        {m.muted ? (isZh ? "取消静音" : "Unmute") : isZh ? "静音" : "Mute"}
                      </XbxButton>
                    </div>
                  </div>
                ))}
              </div>

              {/* Party Text Chat */}
              <div
                style={{
                  backgroundColor: "var(--xbx-surface)",
                  borderColor: "var(--xbx-border)",
                  borderRadius: "var(--xbx-radius-md)",
                }}
                className="space-y-3 border p-3.5"
              >
                <div className="flex items-center justify-between text-[12px]">
                  <span className="inline-flex items-center gap-1.5 font-bold">
                    <XbxIcon icon={Headphones} size="xs" />
                    <span>{isZh ? "派对频道文字消息" : "Party Channel Text"}</span>
                  </span>
                  <span
                    style={{ color: "var(--xbx-primary-ink)" }}
                    className="inline-flex items-center gap-1 text-[11px] font-semibold"
                  >
                    <XbxIcon icon={Volume2} size="xs" />
                    <span>{isZh ? "语音降噪已开启" : "Noise Suppression On"}</span>
                  </span>
                </div>

                <div className="space-y-2">
                  {messages.map((msg) => (
                    <div
                      key={msg.id}
                      style={{
                        backgroundColor: "var(--xbx-surface-elevated)",
                        borderRadius: "var(--xbx-radius-sm)",
                      }}
                      className="px-3 py-2 text-[12.5px]"
                    >
                      <span style={{ color: "var(--xbx-primary-ink)" }} className="mr-2 font-bold">
                        {msg.from}
                      </span>
                      <span style={{ color: "var(--xbx-ink-secondary)" }}>{msg.text}</span>
                    </div>
                  ))}
                </div>

                <form onSubmit={sendMessage} className="flex flex-col gap-2 sm:flex-row">
                  <div className="min-w-0 flex-1">
                    <XbxInput
                      id="xbx-party-msg"
                      value={draft}
                      onChange={setDraft}
                      placeholder={isZh ? "发送快捷派对消息…" : "Send a quick party message…"}
                    />
                  </div>
                  <XbxButton
                    type="submit"
                    variant="primary"
                    size="md"
                    leftIcon={<XbxIcon icon={Send} size="xs" />}
                  >
                    {isZh ? "发送" : "Send"}
                  </XbxButton>
                </form>
              </div>
            </div>
          ) : null}

          {/* Tab 2: Achievement Gamerscore (G) Tracker */}
          {tab === "achievements" ? (
            <div className="xbx-blade-in space-y-3">
              {achievements.map((ach) => (
                <div
                  key={ach.id}
                  style={{
                    backgroundColor: "var(--xbx-surface)",
                    borderColor: ach.unlocked ? "var(--xbx-gold)" : "var(--xbx-border)",
                    borderRadius: "var(--xbx-radius-md)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
                >
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span style={{ color: "var(--xbx-gold-ink)" }}>
                        <XbxIcon icon={ach.unlocked ? Trophy : Diamond} size="sm" />
                      </span>
                      <span className="text-[14px] font-bold">
                        {isZh ? ach.title.zh : ach.title.en}
                      </span>
                      <XbxBadge tone="gold">+{ach.points} G</XbxBadge>
                      <XbxBadge tone="neutral">{ach.rarePct}</XbxBadge>
                    </div>
                    <p style={{ color: "var(--xbx-ink-secondary)" }} className="text-[12.5px]">
                      {isZh ? ach.detail.zh : ach.detail.en}
                    </p>
                  </div>

                  {ach.unlocked ? (
                    <span
                      style={{ color: "var(--xbx-primary-ink)" }}
                      className="inline-flex items-center gap-1 text-[12px] font-bold"
                    >
                      <XbxIcon icon={CheckCircle2} size="sm" />
                      <span>{isZh ? "已解锁" : "Unlocked"}</span>
                    </span>
                  ) : (
                    <XbxButton
                      variant="gold"
                      size="sm"
                      leftIcon={<XbxIcon icon={Trophy} size="xs" />}
                      onClick={() => unlockAchievement(ach.id)}
                    >
                      {isZh ? `模拟解锁 (+${ach.points} G)` : `Simulate Unlock (+${ach.points} G)`}
                    </XbxButton>
                  )}
                </div>
              ))}
            </div>
          ) : null}

          {/* Tab 3: Quick Resume Slot Switcher */}
          {tab === "resume" ? (
            <div className="xbx-blade-in space-y-3">
              {[
                {
                  name: "Starfall Horizon 6",
                  time: "4.1s",
                  state: isZh ? "轨道电梯 07 号平台" : "Orbital Lift Deck 07",
                },
                {
                  name: "Apex Tarmac Motorsport",
                  time: "4.8s",
                  state: isZh ? "雨战第 6 圈维修区" : "Wet Endurance Lap 6",
                },
                {
                  name: "Cinderborn Chronicles",
                  time: "3.9s",
                  state: isZh ? "灰烬堡垒营火" : "Ash Citadel Bonfire",
                },
              ].map((slot) => {
                const isCurrent = activeSlot === slot.name;
                return (
                  <div
                    key={slot.name}
                    style={{
                      backgroundColor: isCurrent
                        ? "var(--xbx-surface-elevated)"
                        : "var(--xbx-surface)",
                      borderColor: isCurrent ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                      borderRadius: "var(--xbx-radius-md)",
                    }}
                    className={`flex flex-wrap items-center justify-between gap-3 border p-3.5 ${
                      isCurrent ? "xbx-tile-active" : ""
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <span className="text-[14px] font-bold">{slot.name}</span>
                        <XbxBadge tone="quick">QR · {slot.time}</XbxBadge>
                      </div>
                      <div style={{ color: "var(--xbx-ink-muted)" }} className="mt-0.5 text-[12px]">
                        {slot.state}
                      </div>
                    </div>
                    <XbxButton
                      variant={isCurrent ? "default" : "primary"}
                      size="sm"
                      leftIcon={<XbxIcon icon={Zap} size="xs" />}
                      onClick={() => setActiveSlot(slot.name)}
                    >
                      {isCurrent
                        ? isZh
                          ? "当前前台"
                          : "Active Now"
                        : isZh
                          ? "立即切换"
                          : "Switch Now"}
                    </XbxButton>
                  </div>
                );
              })}
            </div>
          ) : null}
        </XbxPanel>

        <XbxPromptBar
          prompts={[
            { button: "A", label: isZh ? "选择操作" : "Select" },
            { button: "B", label: isZh ? "收起 Guide" : "Close Guide" },
            {
              button: "LB",
              label: isZh ? "左切页签" : "Prev Tab",
              onClick: () =>
                setTab(
                  tab === "party" ? "resume" : tab === "achievements" ? "party" : "achievements"
                ),
            },
            {
              button: "RB",
              label: isZh ? "右切页签" : "Next Tab",
              onClick: () =>
                setTab(
                  tab === "party" ? "achievements" : tab === "achievements" ? "resume" : "party"
                ),
            },
          ]}
          rightMeta={<span>{isZh ? `前台游戏：${activeSlot}` : `Foreground: ${activeSlot}`}</span>}
        />
      </div>
    </div>
  );
}
