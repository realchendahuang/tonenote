import {
  CheckCircle2,
  Coins,
  Flame,
  Gift,
  Heart,
  Maximize2,
  Minimize2,
  PanelLeftClose,
  PanelLeftOpen,
  Pause,
  Play,
  Radio,
  Search,
  Send,
  Sparkles,
  Star,
  Users,
  Volume2,
  VolumeX,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  PulseCastMark,
  TwcAlert,
  TwcAvatar,
  TwcButton,
  TwcEmote,
  type TwcEmoteId,
  TwcIcon,
  TwcLiveBadge,
  type TwcRole,
  TwcRoleBadge,
  TwcStreamArt,
  type TwcStreamArtId,
  TwcTag,
} from "../primitives";

interface LiveChannel {
  id: string;
  handle: string;
  initials: string;
  avatarBg: string;
  artId: TwcStreamArtId;
  title: { zh: string; en: string };
  game: string;
  viewers: string;
  uptime: string;
  tags: string[];
  hypeLevel: number;
  verified: boolean;
}

const CHANNELS: LiveChannel[] = [
  {
    id: "kiranova",
    handle: "KiraNova",
    initials: "KN",
    avatarBg: "#772ce8",
    artId: "speedrun",
    title: {
      zh: "【总决赛】星穹竞速无伤速通冲击 38 分世界纪录！",
      en: "[FINALS] Valkyrie Drift Hitless Any% Sub-38m WR Push!",
    },
    game: "Valkyrie Drift EX",
    viewers: "18.4K",
    uptime: "03:42:18",
    tags: ["Speedrun", "NoHit", "DropsOn"],
    hypeLevel: 4,
    verified: true,
  },
  {
    id: "pulsearena",
    handle: "PulseArena_GG",
    initials: "PA",
    avatarBg: "#c8102e",
    artId: "esports",
    title: {
      zh: "亚太战术联赛春季季后赛 BO5 · 主舞台双解说",
      en: "APAC Tactical League Spring Playoffs BO5 · Main Stage",
    },
    game: "Vanguard Protocol",
    viewers: "42.9K",
    uptime: "05:11:04",
    tags: ["Esports", "BO5", "1080p60"],
    hypeLevel: 5,
    verified: true,
  },
  {
    id: "minaspeed",
    handle: "MinaSpeedruns",
    initials: "MS",
    avatarBg: "#0f766e",
    artId: "boss",
    title: {
      zh: "空洞堡垒全收集 100% 路由演练 · 欢迎弹幕提问",
      en: "Hollow Bastion IX 100% Route Lab · Ask Anything",
    },
    game: "Hollow Bastion IX",
    viewers: "7.2K",
    uptime: "01:54:12",
    tags: ["100%", "Chill", "RouteLab"],
    hypeLevel: 3,
    verified: true,
  },
  {
    id: "hexforge",
    handle: "HexForgeLive",
    initials: "HF",
    avatarBg: "#2563eb",
    artId: "shader",
    title: {
      zh: "从零手写 WebGPU 粒子着色器与实时音频驱动舞台",
      en: "Building a WebGPU Audio-Reactive Shader Stage Live",
    },
    game: "Software & Dev",
    viewers: "4.6K",
    uptime: "02:15:40",
    tags: ["WebGPU", "LiveCode", "Shaders"],
    hypeLevel: 2,
    verified: false,
  },
  {
    id: "rythmia",
    handle: "NeonBeat_JP",
    initials: "NB",
    avatarBg: "#db2777",
    artId: "rhythm",
    title: {
      zh: "午夜高难全连挑战 · 240 BPM 音游冲榜夜",
      en: "Midnight Full-Combo Push · 240 BPM Arcade Chart",
    },
    game: "PulseBeat Arcade",
    viewers: "6.1K",
    uptime: "02:48:09",
    tags: ["Rhythm", "FC", "JP/EN"],
    hypeLevel: 3,
    verified: true,
  },
  {
    id: "kestrel",
    handle: "KestrelTactics",
    initials: "KT",
    avatarBg: "#b45309",
    artId: "tactical",
    title: {
      zh: "铁人高难机甲战棋终章攻坚 · 零阵亡通关",
      en: "Ironman Mecha Tactics Finale · Zero Casualties Run",
    },
    game: "Chrono Forge Tactics",
    viewers: "3.1K",
    uptime: "01:18:55",
    tags: ["Strategy", "Ironman", "BackseatOK"],
    hypeLevel: 2,
    verified: false,
  },
];

interface ChatMsg {
  id: string;
  user: string;
  role: TwcRole;
  text: { zh: string; en: string };
  emote?: TwcEmoteId;
}

const INITIAL_CHAT: ChatMsg[] = [
  {
    id: "c1",
    user: "KiraNova",
    role: "broadcaster",
    text: {
      zh: "欢迎来到总决赛冲刺！二阶段无伤就是世界纪录节奏",
      en: "Welcome to WR push night! Clean phase 2 puts us ahead of pace",
    },
    emote: "hype",
  },
  {
    id: "c2",
    user: "KiraMod",
    role: "mod",
    text: {
      zh: "欢迎新来的朋友，左下角掉宝任务进度实时累计中",
      en: "Welcome raiders! Channel Drops are active all stream long",
    },
    emote: "gg",
  },
  {
    id: "c3",
    user: "SoraDev",
    role: "vip",
    text: {
      zh: "刚刚那个反重力漂移切线太炸裂了，零失误！",
      en: "That anti-grav apex cut was insane, zero frames lost!",
    },
    emote: "clutch",
  },
  {
    id: "c4",
    user: "Arcane01",
    role: "founder",
    text: {
      zh: "连续第 24 个月打卡，今晚必须见证新纪录",
      en: "24-month founder checking in — tonight is the run!",
    },
    emote: "crown",
  },
  {
    id: "c5",
    user: "Nyx_88",
    role: "sub",
    text: {
      zh: "狂热列车 4 级起飞，再加把劲上 5 级！",
      en: "Hype Train Lv.4 rolling, let's push Lv.5!",
    },
    emote: "fire",
  },
];

function roleInk(role: TwcRole): string {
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

export default function TwitchLiveLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [navTab, setNavTab] = React.useState<"following" | "browse">("following");
  const [search, setSearch] = React.useState("");
  const [activeId, setActiveId] = React.useState<string>(CHANNELS[0].id);
  const [railCollapsed, setRailCollapsed] = React.useState(false);
  const [theatreMode, setTheatreMode] = React.useState(false);

  // Player controls
  const [playing, setPlaying] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [volume, setVolume] = React.useState(74);
  const [quality, setQuality] = React.useState<"1080p60" | "720p60" | "480p">("1080p60");

  // Engagement state
  const [followedIds, setFollowedIds] = React.useState<string[]>(["kiranova", "pulsearena"]);
  const [subbedIds, setSubbedIds] = React.useState<string[]>([]);
  const [giftCount, setGiftCount] = React.useState(0);
  const [hypePct, setHypePct] = React.useState(84);

  // Live Chat & Channel Points
  const [chatLines, setChatLines] = React.useState<ChatMsg[]>(INITIAL_CHAT);
  const [draft, setDraft] = React.useState("");
  const [selectedEmote, setSelectedEmote] = React.useState<TwcEmoteId | undefined>(undefined);
  const [points, setPoints] = React.useState(14820);
  const [bonusReady, setBonusReady] = React.useState(true);

  const activeChannel = CHANNELS.find((ch) => ch.id === activeId) ?? CHANNELS[0];
  const isFollowed = followedIds.includes(activeChannel.id);
  const isSubbed = subbedIds.includes(activeChannel.id);

  const recommended = React.useMemo(() => {
    const q = search.trim().toLowerCase();
    return CHANNELS.filter((ch) => {
      if (!q) return true;
      return (
        ch.handle.toLowerCase().includes(q) ||
        ch.game.toLowerCase().includes(q) ||
        ch.title.en.toLowerCase().includes(q) ||
        ch.title.zh.toLowerCase().includes(q) ||
        ch.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [search]);

  const sendChat = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned && !selectedEmote) return;
    setChatLines((prev) => [
      ...prev,
      {
        id: `msg-${Date.now()}`,
        user: "Viewer_Pro",
        role: isSubbed ? "sub" : "hype",
        text: { zh: cleaned || "冲冲冲！", en: cleaned || "Let's go!" },
        emote: selectedEmote,
      },
    ]);
    setDraft("");
    setSelectedEmote(undefined);
    setPoints((p) => p + 10);
  };

  const claimBonus = () => {
    setPoints((p) => p + 50);
    setBonusReady(false);
  };

  const giftSub = () => {
    setGiftCount((c) => c + 1);
    setHypePct((p) => Math.min(100, p + 6));
    setChatLines((prev) => [
      ...prev,
      {
        id: `gift-${Date.now()}`,
        user: "Viewer_Pro",
        role: "sub",
        text: {
          zh: `向 ${activeChannel.handle} 直播间赠予了 1 份社区订阅！`,
          en: `Gifted a Tier 1 community sub in ${activeChannel.handle}'s channel!`,
        },
        emote: "crown",
      },
    ]);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--twc-bg)",
        backgroundImage: "var(--twc-stage-glow)",
        color: "var(--twc-ink)",
        fontFamily: "var(--twc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden"
    >
      {/* Top Twitch Navigation Bar */}
      <nav
        aria-label={isZh ? "直播主导航" : "Primary Broadcast Navigation"}
        style={{
          backgroundColor: "var(--twc-surface)",
          borderColor: "var(--twc-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-3 border-b px-3.5 py-2"
      >
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2">
            <PulseCastMark className="h-6 w-6" />
            <span
              style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
              className="hidden text-[14px] font-extrabold tracking-[-0.02em] sm:inline"
            >
              PulseCast
            </span>
          </div>

          <div className="flex items-center gap-1">
            {(
              [
                { id: "following", label: isZh ? "关注" : "Following" },
                { id: "browse", label: isZh ? "浏览" : "Browse" },
              ] as const
            ).map((item) => {
              const active = navTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setNavTab(item.id)}
                  style={{
                    color: active ? "var(--twc-primary-ink)" : "var(--twc-ink)",
                    borderColor: active ? "var(--twc-brand-violet)" : "transparent",
                  }}
                  className="twc-live-motion twc-focus-ring cursor-pointer border-b-2 px-2 py-1 text-[13px] font-bold"
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Center Search Input */}
        <div
          style={{
            backgroundColor: "var(--twc-surface-inset)",
            borderColor: "var(--twc-border)",
            borderRadius: "var(--twc-radius-sm)",
          }}
          className="twc-input-shell flex h-[32px] w-full max-w-[320px] items-center gap-2 border px-2.5"
        >
          <span style={{ color: "var(--twc-ink-muted)" }}>
            <TwcIcon icon={Search} size="sm" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={isZh ? "搜索主播、游戏或标签..." : "Search channels, games, tags..."}
            style={{ color: "var(--twc-ink)" }}
            className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:opacity-65"
          />
        </div>

        {/* Right Drops / Bits / User Avatar */}
        <div className="flex items-center gap-2">
          <TwcTag tone="hype">
            <TwcIcon icon={Gift} size="xs" />
            <span className="hidden sm:inline">{isZh ? "掉宝 78%" : "Drops 78%"}</span>
          </TwcTag>
          <TwcTag tone="primary">
            <TwcIcon icon={Sparkles} size="xs" />
            <span>1,250 Bits</span>
          </TwcTag>
          <TwcAvatar initials="VP" accent="#6d28d9" size="sm" />
        </div>
      </nav>

      {/* Authentic 3-Column Broadcast Workspace */}
      <div className="mx-auto flex max-w-[1440px] flex-col lg:flex-row">
        {/* Left: Collapsible Followed Channels Rail */}
        {!theatreMode && (
          <aside
            aria-label={isZh ? "已关注频道列表" : "Followed Channels"}
            style={{
              backgroundColor: "var(--twc-surface)",
              borderColor: "var(--twc-border)",
            }}
            className={`shrink-0 border-b lg:border-r lg:border-b-0 ${
              railCollapsed ? "lg:w-[58px]" : "lg:w-[224px]"
            }`}
          >
            <div
              style={{ borderColor: "var(--twc-divider)" }}
              className="flex items-center justify-between border-b px-3 py-2.5"
            >
              {!railCollapsed && (
                <span
                  style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                  className="text-[10.5px] font-bold tracking-[0.06em] uppercase"
                >
                  {isZh ? "正在直播 · 关注" : "FOLLOWED CHANNELS"}
                </span>
              )}
              <button
                type="button"
                onClick={() => setRailCollapsed((c) => !c)}
                aria-label={railCollapsed ? "Expand sidebar" : "Collapse sidebar"}
                style={{ color: "var(--twc-ink-secondary)" }}
                className="twc-focus-ring cursor-pointer rounded-[4px] p-1"
              >
                <TwcIcon icon={railCollapsed ? PanelLeftOpen : PanelLeftClose} size="sm" />
              </button>
            </div>

            <div className="flex gap-1 overflow-x-auto p-2 lg:flex-col lg:overflow-x-visible">
              {CHANNELS.map((ch) => {
                const selected = ch.id === activeChannel.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveId(ch.id)}
                    aria-pressed={selected}
                    style={{
                      backgroundColor: selected ? "var(--twc-surface-elevated)" : "transparent",
                      borderColor: selected ? "var(--twc-border-focus)" : "transparent",
                      borderRadius: "var(--twc-radius-sm)",
                    }}
                    className={`twc-live-motion twc-focus-ring flex shrink-0 cursor-pointer items-center gap-2.5 border px-2 py-1.5 text-left ${
                      railCollapsed ? "justify-center" : "min-w-[168px] lg:min-w-0"
                    }`}
                  >
                    <TwcAvatar initials={ch.initials} accent={ch.avatarBg} size="sm" />
                    {!railCollapsed && (
                      <>
                        <div className="min-w-0 flex-1">
                          <div
                            style={{ color: "var(--twc-ink)" }}
                            className="truncate text-[12.5px] font-bold"
                          >
                            {ch.handle}
                          </div>
                          <div
                            style={{ color: "var(--twc-ink-muted)" }}
                            className="truncate text-[11px]"
                          >
                            {ch.game}
                          </div>
                        </div>
                        <div
                          style={{
                            color: "var(--twc-ink-secondary)",
                            fontFamily: "var(--twc-font-mono)",
                          }}
                          className="twc-tabular flex shrink-0 items-center gap-1 text-[11px] font-semibold"
                        >
                          <span
                            style={{ backgroundColor: "var(--twc-scarlet)" }}
                            className="h-1.5 w-1.5 rounded-full"
                          />
                          <span>{ch.viewers}</span>
                        </div>
                      </>
                    )}
                  </button>
                );
              })}
            </div>
          </aside>
        )}

        {/* Center: Live 16:9 Stream Stage Player + Streamer Header + Recommended Live Grid */}
        <main className="min-w-0 flex-1 space-y-4 p-3.5 sm:p-4">
          {/* 16:9 Live Stream Stage Player */}
          <div
            style={{
              backgroundColor: "#09090b",
              borderColor: "var(--twc-border-strong)",
              borderRadius: "var(--twc-radius-md)",
            }}
            className="relative overflow-hidden border"
          >
            <div className="relative aspect-video w-full">
              <TwcStreamArt artId={activeChannel.artId} />

              {/* Top-left LIVE & latency overlay */}
              <div className="absolute top-3 left-3 flex flex-wrap items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--twc-live)",
                    color: "var(--twc-ink-on-live)",
                    fontFamily: "var(--twc-font-mono)",
                  }}
                  className="inline-flex items-center gap-1 rounded-[3px] px-2 py-0.5 text-[10.5px] font-extrabold tracking-[0.06em]"
                >
                  <span className="twc-live-pulse h-1.5 w-1.5 rounded-full bg-white" />
                  <span>LIVE</span>
                </span>
                <span
                  style={{
                    backgroundColor: "rgba(14, 14, 16, 0.78)",
                    color: "#efeff1",
                    fontFamily: "var(--twc-font-mono)",
                  }}
                  className="twc-tabular rounded-[3px] px-2 py-0.5 text-[10.5px] font-semibold"
                >
                  {activeChannel.viewers} · {activeChannel.uptime}
                </span>
              </div>

              {!playing && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/55">
                  <span
                    style={{
                      backgroundColor: "var(--twc-brand-violet)",
                      color: "#ffffff",
                    }}
                    className="rounded-full px-4 py-1.5 text-[12px] font-bold"
                  >
                    {isZh ? "已暂停画面" : "Stream Paused"}
                  </span>
                </div>
              )}

              {/* Bottom Player Control Bar */}
              <div
                style={{
                  background: "linear-gradient(180deg, transparent 0%, rgba(9, 9, 11, 0.92) 100%)",
                }}
                className="absolute inset-x-0 bottom-0 flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 text-white"
              >
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setPlaying((p) => !p)}
                    aria-label={playing ? "Pause stream" : "Play stream"}
                    className="twc-focus-ring cursor-pointer rounded-[4px] bg-white/15 p-1.5 hover:bg-white/25"
                  >
                    <TwcIcon icon={playing ? Pause : Play} size="sm" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? "Unmute" : "Mute"}
                    className="twc-focus-ring cursor-pointer rounded-[4px] bg-white/15 p-1.5 hover:bg-white/25"
                  >
                    <TwcIcon icon={muted ? VolumeX : Volume2} size="sm" />
                  </button>
                  <input
                    type="range"
                    aria-label="Volume"
                    min={0}
                    max={100}
                    value={muted ? 0 : volume}
                    onChange={(e) => {
                      setMuted(false);
                      setVolume(Number(e.target.value));
                    }}
                    style={{ accentColor: "#9146ff" }}
                    className="hidden w-20 cursor-pointer sm:block"
                  />
                </div>

                <div className="flex items-center gap-1.5 font-mono text-[10.5px]">
                  {(["1080p60", "720p60", "480p"] as const).map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => setQuality(q)}
                      style={{
                        backgroundColor: quality === q ? "#9146ff" : "rgba(255, 255, 255, 0.14)",
                        color: "#ffffff",
                      }}
                      className="twc-focus-ring cursor-pointer rounded-[3px] px-1.5 py-0.5 font-bold"
                    >
                      {q}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => setTheatreMode((t) => !t)}
                    aria-pressed={theatreMode}
                    aria-label={theatreMode ? "Exit Theatre Mode" : "Theatre Mode"}
                    className="twc-focus-ring inline-flex cursor-pointer items-center gap-1 rounded-[4px] bg-white/15 px-2 py-1 text-[10.5px] font-semibold hover:bg-white/25"
                  >
                    <TwcIcon icon={theatreMode ? Minimize2 : Maximize2} size="xs" />
                    <span className="hidden sm:inline">
                      {theatreMode
                        ? isZh
                          ? "退出剧场"
                          : "Exit Theatre"
                        : isZh
                          ? "剧场模式"
                          : "Theatre"}
                    </span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Authentic Streamer Header */}
          <section
            style={{
              backgroundColor: "var(--twc-surface)",
              borderColor: "var(--twc-border)",
              borderRadius: "var(--twc-radius-md)",
            }}
            className="space-y-3 border p-4"
          >
            <div className="flex flex-col justify-between gap-3 xl:flex-row xl:items-start">
              <div className="flex min-w-0 items-start gap-3">
                <TwcAvatar
                  initials={activeChannel.initials}
                  accent={activeChannel.avatarBg}
                  live
                  size="lg"
                />
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <h1
                      style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
                      className="text-[17px] font-extrabold tracking-[-0.01em]"
                    >
                      {activeChannel.handle}
                    </h1>
                    {activeChannel.verified && (
                      <span style={{ color: "var(--twc-primary-ink)" }}>
                        <TwcIcon icon={CheckCircle2} size="sm" />
                      </span>
                    )}
                    <TwcRoleBadge role="broadcaster" compact />
                  </div>
                  <p
                    style={{ color: "var(--twc-ink)" }}
                    className="text-[14px] leading-snug font-semibold"
                  >
                    {activeChannel.title[locale]}
                  </p>
                  <div className="flex flex-wrap items-center gap-2 pt-0.5">
                    <span
                      style={{ color: "var(--twc-primary-ink)" }}
                      className="text-[12.5px] font-bold"
                    >
                      {activeChannel.game}
                    </span>
                    {activeChannel.tags.map((tag) => (
                      <TwcTag key={tag} tone="neutral">
                        {tag}
                      </TwcTag>
                    ))}
                  </div>
                </div>
              </div>

              {/* Follow / Subscribe / Gift Sub CTA Cluster */}
              <div className="flex shrink-0 flex-col items-start gap-2 xl:items-end">
                <div className="flex flex-wrap items-center gap-2">
                  <TwcButton
                    variant={isFollowed ? "default" : "live"}
                    size="md"
                    leftIcon={<TwcIcon icon={Heart} size="sm" />}
                    onClick={() =>
                      setFollowedIds((prev) =>
                        prev.includes(activeChannel.id)
                          ? prev.filter((id) => id !== activeChannel.id)
                          : [...prev, activeChannel.id]
                      )
                    }
                  >
                    {isFollowed ? (isZh ? "已关注" : "Following") : isZh ? "关注" : "Follow"}
                  </TwcButton>
                  <TwcButton
                    variant="primary"
                    size="md"
                    leftIcon={<TwcIcon icon={Star} size="sm" />}
                    onClick={() =>
                      setSubbedIds((prev) =>
                        prev.includes(activeChannel.id)
                          ? prev.filter((id) => id !== activeChannel.id)
                          : [...prev, activeChannel.id]
                      )
                    }
                  >
                    {isSubbed ? (isZh ? "已订阅 ✓" : "Subscribed") : isZh ? "订阅" : "Subscribe"}
                  </TwcButton>
                  <TwcButton
                    variant="default"
                    size="md"
                    leftIcon={<TwcIcon icon={Gift} size="sm" />}
                    onClick={giftSub}
                  >
                    {isZh ? "赠予订阅" : "Gift Sub"}
                    {giftCount > 0 ? ` (${giftCount})` : ""}
                  </TwcButton>
                </div>

                <div
                  style={{ fontFamily: "var(--twc-font-mono)" }}
                  className="twc-tabular flex items-center gap-3 text-[11.5px]"
                >
                  <span
                    style={{ color: "var(--twc-live-ink)" }}
                    className="inline-flex items-center gap-1 font-bold"
                  >
                    <TwcIcon icon={Users} size="xs" />
                    <span>{activeChannel.viewers}</span>
                  </span>
                  <span style={{ color: "var(--twc-ink-muted)" }}>{activeChannel.uptime}</span>
                  <span
                    style={{ color: "var(--twc-mod-ink)" }}
                    className="inline-flex items-center gap-1"
                  >
                    <TwcIcon icon={Radio} size="xs" />
                    <span>{quality}</span>
                  </span>
                </div>
              </div>
            </div>

            {isSubbed && (
              <TwcAlert
                tone="mod"
                title={isZh ? "已解锁订阅者专属特权" : "Subscriber Perks Unlocked"}
              >
                {isZh
                  ? `你已享有 ${activeChannel.handle} 无广告观看与专属 SUB 弹幕表情权限。`
                  : `Ad-free viewing and exclusive SUB emotes unlocked for ${activeChannel.handle}.`}
              </TwcAlert>
            )}
          </section>

          {/* Recommended Live Channels Grid Below Fold */}
          <section className="space-y-2.5">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--twc-font-display)", color: "var(--twc-ink)" }}
                className="text-[15px] font-extrabold"
              >
                {isZh ? "你可能喜欢的正在直播频道" : "Live Channels We Think You'll Like"}
              </h2>
              <span
                style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                className="twc-tabular text-[11px]"
              >
                {recommended.length} {isZh ? "个开播中" : "live now"}
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              {recommended.slice(0, 4).map((ch) => {
                const selected = ch.id === activeChannel.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveId(ch.id)}
                    aria-pressed={selected}
                    style={{
                      backgroundColor: "var(--twc-surface)",
                      borderColor: selected ? "var(--twc-border-focus)" : "var(--twc-border)",
                      borderRadius: "var(--twc-radius-md)",
                      boxShadow: selected
                        ? "var(--twc-shadow-offset-violet)"
                        : "var(--twc-shadow-card)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-w-0 cursor-pointer flex-col overflow-hidden border text-left"
                  >
                    <div className="relative aspect-video w-full overflow-hidden">
                      <TwcStreamArt artId={ch.artId} showCam={false} />
                      <span
                        style={{
                          backgroundColor: "var(--twc-live)",
                          color: "var(--twc-ink-on-live)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="absolute top-2 left-2 rounded-[3px] px-1.5 py-0.5 text-[9.5px] font-bold"
                      >
                        LIVE
                      </span>
                      <span
                        style={{
                          backgroundColor: "rgba(14, 14, 16, 0.8)",
                          color: "#efeff1",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular absolute bottom-2 left-2 rounded-[3px] px-1.5 py-0.5 text-[10px] font-semibold"
                      >
                        {ch.viewers} {isZh ? "观众" : "viewers"}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5 p-2.5">
                      <TwcAvatar initials={ch.initials} accent={ch.avatarBg} size="sm" />
                      <div className="min-w-0 flex-1">
                        <div
                          style={{ color: "var(--twc-ink)" }}
                          className="truncate text-[12.5px] font-bold"
                        >
                          {ch.title[locale]}
                        </div>
                        <div
                          style={{ color: "var(--twc-ink-secondary)" }}
                          className="truncate text-[11.5px]"
                        >
                          {ch.handle}
                        </div>
                        <div
                          style={{ color: "var(--twc-primary-ink)" }}
                          className="truncate text-[11px] font-medium"
                        >
                          {ch.game}
                        </div>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </section>
        </main>

        {/* Right: High-Velocity Live Chat Rail */}
        <aside
          aria-label={isZh ? "直播间实时弹幕" : "Live Stream Chat"}
          style={{
            backgroundColor: "var(--twc-surface)",
            borderColor: "var(--twc-border)",
          }}
          className="flex w-full shrink-0 flex-col border-t lg:w-[320px] lg:border-t-0 lg:border-l"
        >
          {/* Chat Header */}
          <div
            style={{ borderColor: "var(--twc-divider)" }}
            className="flex items-center justify-between border-b px-3.5 py-2.5"
          >
            <span
              style={{ color: "var(--twc-ink)", fontFamily: "var(--twc-font-mono)" }}
              className="text-[11px] font-bold tracking-[0.06em] uppercase"
            >
              {isZh ? "直播间弹幕 · STREAM CHAT" : "STREAM CHAT"}
            </span>
            <TwcLiveBadge viewers={activeChannel.viewers} label="ON" />
          </div>

          {/* Active Hype Train Progress Banner */}
          <div
            style={{
              backgroundColor: "var(--twc-primary-soft)",
              borderColor: "var(--twc-divider)",
            }}
            className="space-y-1.5 border-b px-3.5 py-2.5"
          >
            <div className="flex items-center justify-between text-[11.5px]">
              <span
                style={{ color: "var(--twc-primary-ink)" }}
                className="inline-flex items-center gap-1.5 font-extrabold"
              >
                <TwcIcon icon={Flame} size="xs" />
                <span>
                  {isZh
                    ? `狂热列车 Lv.${activeChannel.hypeLevel}`
                    : `Hype Train Lv.${activeChannel.hypeLevel}`}
                </span>
              </span>
              <span
                style={{ color: "var(--twc-ink)", fontFamily: "var(--twc-font-mono)" }}
                className="twc-tabular font-bold"
              >
                {hypePct}% · 02:41
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--twc-surface-inset)",
                borderRadius: "var(--twc-radius-pill)",
              }}
              className="h-1.5 w-full overflow-hidden"
            >
              <div
                style={{
                  width: `${hypePct}%`,
                  backgroundColor: "var(--twc-brand-violet)",
                  transition: "width var(--twc-dur-hype) var(--twc-ease-live)",
                }}
                className="h-full"
              />
            </div>
          </div>

          {/* Live Chat Feed */}
          <div className="max-h-[420px] flex-1 space-y-1.5 overflow-y-auto px-3 py-2.5 lg:max-h-[540px]">
            {chatLines.map((line) => (
              <div
                key={line.id}
                className="twc-chat-in break-words rounded-[4px] px-1.5 py-1 text-[12.5px] leading-[1.45]"
              >
                <span className="mr-1 inline-flex align-middle">
                  <TwcRoleBadge role={line.role} compact />
                </span>
                <span style={{ color: roleInk(line.role) }} className="mr-1 font-bold">
                  {line.user}:
                </span>
                <span style={{ color: "var(--twc-ink)" }}>{line.text[locale]}</span>
                {line.emote && <TwcEmote id={line.emote} />}
              </div>
            ))}
          </div>

          {/* Working Chat Composer + Channel Points Counter */}
          <form
            onSubmit={sendChat}
            style={{ borderColor: "var(--twc-divider)" }}
            className="space-y-2 border-t p-3"
          >
            {/* Quick Emote Picker Strip */}
            <div className="flex items-center justify-between gap-1">
              <div className="flex items-center gap-1">
                {(["hype", "gg", "fire", "crown", "clutch"] as const).map((em) => (
                  <button
                    key={em}
                    type="button"
                    onClick={() => setSelectedEmote(selectedEmote === em ? undefined : em)}
                    aria-pressed={selectedEmote === em}
                    style={{
                      backgroundColor:
                        selectedEmote === em
                          ? "var(--twc-primary-soft)"
                          : "var(--twc-surface-inset)",
                      borderColor:
                        selectedEmote === em ? "var(--twc-border-focus)" : "var(--twc-border)",
                      borderRadius: "var(--twc-radius-xs)",
                    }}
                    className="twc-focus-ring cursor-pointer border p-1"
                  >
                    <TwcEmote id={em} />
                  </button>
                ))}
              </div>
              <span
                style={{ color: "var(--twc-ink-muted)", fontFamily: "var(--twc-font-mono)" }}
                className="text-[10px]"
              >
                {selectedEmote ? `+:${selectedEmote}:` : isZh ? "表情" : "Emotes"}
              </span>
            </div>

            <div
              style={{
                backgroundColor: "var(--twc-surface-inset)",
                borderColor: "var(--twc-border)",
                borderRadius: "var(--twc-radius-sm)",
              }}
              className="twc-input-shell flex h-[34px] items-center gap-2 border px-2.5"
            >
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={isZh ? "发送一条弹幕..." : "Send a message..."}
                style={{ color: "var(--twc-ink)" }}
                className="min-w-0 flex-1 bg-transparent text-[12px] outline-none placeholder:opacity-65"
              />
            </div>

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span
                  style={{ color: "var(--twc-sub-ink)", fontFamily: "var(--twc-font-mono)" }}
                  className="twc-tabular inline-flex items-center gap-1 text-[11.5px] font-bold"
                >
                  <TwcIcon icon={Coins} size="xs" />
                  <span>{points.toLocaleString()}</span>
                </span>
                {bonusReady && (
                  <button
                    type="button"
                    onClick={claimBonus}
                    style={{
                      backgroundColor: "var(--twc-mod)",
                      color: "var(--twc-ink-on-mod)",
                      fontFamily: "var(--twc-font-mono)",
                    }}
                    className="twc-focus-ring inline-flex cursor-pointer items-center gap-1 rounded-[3px] px-1.5 py-0.5 text-[10px] font-bold"
                  >
                    <TwcIcon icon={Zap} size="xs" />
                    <span>+50</span>
                  </button>
                )}
              </div>

              <TwcButton
                type="submit"
                variant="primary"
                size="sm"
                leftIcon={<TwcIcon icon={Send} size="xs" />}
              >
                {isZh ? "发送" : "Chat"}
              </TwcButton>
            </div>
          </form>
        </aside>
      </div>
    </div>
  );
}
