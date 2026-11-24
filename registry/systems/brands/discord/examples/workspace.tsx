import {
  Bell,
  Hash,
  HeadphoneOff,
  Headphones,
  Mic,
  MicOff,
  MonitorUp,
  PhoneOff,
  Pin,
  Plus,
  Reply,
  Search,
  Send,
  Settings,
  Signal,
  Smile,
  Users,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  DiscordAvatar,
  DiscordButton,
  DiscordIcon,
  DiscordReactionChip,
  DiscordRolePill,
  DiscordServerTile,
  type DiscordLocale,
  type DiscordPresence,
  type DiscordRoleKind,
} from "../primitives";

interface ServerDef {
  id: string;
  short: string;
  name: string;
  unread?: boolean;
  badge?: number;
}

interface ChannelDef {
  id: string;
  name: string;
  topicZh: string;
  topicEn: string;
  unread?: boolean;
}

interface ReactionItem {
  emoji: string;
  count: number;
  reacted: boolean;
}

interface ChatMsg {
  id: string;
  channelId: string;
  author: string;
  initials: string;
  accent: string;
  role: DiscordRoleKind;
  time: string;
  textZh: string;
  textEn: string;
  pinned?: boolean;
  reactions: ReactionItem[];
}

const SERVERS: ServerDef[] = [
  { id: "pf", short: "PF", name: "PixelForge HQ", badge: 3, unread: true },
  { id: "au", short: "AU", name: "AudioLab", unread: true },
  { id: "rs", short: "RS", name: "Rust Guild" },
  { id: "dc", short: "DC", name: "Design Crit", badge: 1, unread: true },
];

const CHANNELS: ChannelDef[] = [
  {
    id: "design-system",
    name: "audio-engine",
    topicZh: "空间混音引擎、低延迟语音频道与每周版本同步",
    topicEn: "Spatial mixer builds, low-latency voice tuning, and weekly releases",
  },
  {
    id: "announcements",
    name: "announcements",
    topicZh: "版本发布公告与社区每周同步纪要",
    topicEn: "Release notes and weekly community ship updates",
    unread: true,
  },
  {
    id: "ship-log",
    name: "ship-log",
    topicZh: "晒出刚合并的 PR、游戏模组与语音机器人插件",
    topicEn: "Share freshly merged PRs, shader mods, and community voice bots",
  },
];

const INITIAL_MESSAGES: ChatMsg[] = [
  {
    id: "msg-1",
    channelId: "design-system",
    author: "Yuki_Core",
    initials: "YN",
    accent: "#5865f2",
    role: "admin",
    time: "10:18",
    textZh:
      "刚推送了 v4.2 空间音频测试包：修复了 120 人语音大厅的丢包回退，Mac 与 Windows 端延迟已稳定在 22ms 内。",
    textEn:
      "Just pushed the v4.2 spatial audio build: fixed packet-loss fallback in 120-seat lounges and locked Mac/Windows latency under 22ms.",
    pinned: true,
    reactions: [
      { emoji: "🔥", count: 16, reacted: true },
      { emoji: "⚡", count: 8, reacted: false },
    ],
  },
  {
    id: "msg-2",
    channelId: "design-system",
    author: "Kael_Synth",
    initials: "KL",
    accent: "#248046",
    role: "maintainer",
    time: "10:24",
    textZh:
      "我在「设计评审语音房」里开了低延迟 22ms 音频，点击左侧语音坞可以直接测试静音、耳机与共享屏幕状态。",
    textEn:
      "I am live in the Design Critique voice room at 22ms WebRTC — try toggling Mute, Deafen, or Screen Share in the Voice Connected Dock!",
    reactions: [
      { emoji: "🎧", count: 11, reacted: true },
      { emoji: "🚀", count: 5, reacted: false },
    ],
  },
  {
    id: "msg-3",
    channelId: "design-system",
    author: "Aria_Mod",
    initials: "AR",
    accent: "#c2282d",
    role: "mod",
    time: "10:31",
    textZh:
      "新版分组权限已经同步到所有创作者频道，版主可以直接在线程里一键置顶精华反馈，不用再手动搬运记录了。",
    textEn:
      "Updated channel role permissions are live across all creator rooms — moderators can now pin thread highlights directly without manual summaries.",
    reactions: [{ emoji: "✅", count: 9, reacted: false }],
  },
  {
    id: "msg-4",
    channelId: "announcements",
    author: "Yuki_Core",
    initials: "YN",
    accent: "#5865f2",
    role: "admin",
    time: "09:00",
    textZh:
      "PixelForge HQ 本周五晚 20:00 开启社区开放麦，欢迎带上你的独立游戏原型或自制音频插件来舞台频道展示！",
    textEn:
      "PixelForge HQ Open-Mic kicks off Friday at 20:00 UTC. Bring your indie game prototypes or audio plugins to demo live on Stage!",
    pinned: true,
    reactions: [
      { emoji: "🎉", count: 34, reacted: true },
      { emoji: "💜", count: 19, reacted: true },
    ],
  },
  {
    id: "msg-5",
    channelId: "ship-log",
    author: "Milo_Dev",
    initials: "MS",
    accent: "#be185d",
    role: "boost",
    time: "11:05",
    textZh:
      "合并了 PR #812：现在在 4K 120Hz 外接显示器上共享游戏画面时，编码器会自动切到硬件 AV1，CPU 占用降了 40%。",
    textEn:
      "Merged PR #812: screen sharing on 4K 120Hz displays now switches automatically to hardware AV1, cutting CPU usage by 40%.",
    reactions: [{ emoji: "🚀", count: 14, reacted: true }],
  },
];

const MEMBERS: {
  id: string;
  name: string;
  initials: string;
  accent: string;
  role: DiscordRoleKind;
  presence: DiscordPresence;
  speaking?: boolean;
  activityZh: string;
  activityEn: string;
}[] = [
  {
    id: "u1",
    name: "Yuki_Core",
    initials: "YN",
    accent: "#5865f2",
    role: "admin",
    presence: "online",
    speaking: true,
    activityZh: "语音房 · 设计评审",
    activityEn: "In Voice · Critique",
  },
  {
    id: "u2",
    name: "Kael_Synth",
    initials: "KL",
    accent: "#248046",
    role: "maintainer",
    presence: "online",
    speaking: true,
    activityZh: "正在分享屏幕",
    activityEn: "Sharing Screen",
  },
  {
    id: "u3",
    name: "Aria_Mod",
    initials: "AR",
    accent: "#c2282d",
    role: "mod",
    presence: "idle",
    activityZh: "审核新成员申请",
    activityEn: "Reviewing invites",
  },
  {
    id: "u4",
    name: "Milo_Dev",
    initials: "MS",
    accent: "#be185d",
    role: "boost",
    presence: "dnd",
    activityZh: "编码中 · Rust CLI",
    activityEn: "Coding · Rust CLI",
  },
];

export default function DiscordWorkspace({ locale = "zh" }: { locale?: DiscordLocale }) {
  const isZh = locale === "zh";

  const [activeServerId, setActiveServerId] = React.useState("pf");
  const [activeChannelId, setActiveChannelId] = React.useState("design-system");
  const [messages, setMessages] = React.useState<ChatMsg[]>(INITIAL_MESSAGES);
  const [draft, setDraft] = React.useState("");
  const [replyingTo, setReplyingTo] = React.useState<string | null>(null);
  const [showMembers, setShowMembers] = React.useState(true);
  const [quickNotice, setQuickNotice] = React.useState<string | null>(null);

  const notifyAction = (msg: string) => {
    setQuickNotice(msg);
    window.setTimeout(() => {
      setQuickNotice((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  // Interactive Voice Connected Dock state
  const [voiceConnected, setVoiceConnected] = React.useState(true);
  const [micMuted, setMicMuted] = React.useState(false);
  const [deafened, setDeafened] = React.useState(false);
  const [screenSharing, setScreenSharing] = React.useState(false);

  const activeServer = SERVERS.find((s) => s.id === activeServerId) ?? SERVERS[0];
  const activeChannel = CHANNELS.find((c) => c.id === activeChannelId) ?? CHANNELS[0];
  const channelMessages = messages.filter((m) => m.channelId === activeChannelId);

  const toggleReaction = (msgId: string, emoji: string) => {
    setMessages((prev) =>
      prev.map((m) => {
        if (m.id !== msgId) return m;
        const exists = m.reactions.some((r) => r.emoji === emoji);
        if (!exists) {
          return { ...m, reactions: [...m.reactions, { emoji, count: 1, reacted: true }] };
        }
        return {
          ...m,
          reactions: m.reactions
            .map((r) =>
              r.emoji === emoji
                ? { ...r, reacted: !r.reacted, count: r.reacted ? r.count - 1 : r.count + 1 }
                : r
            )
            .filter((r) => r.count > 0),
        };
      })
    );
  };

  const togglePin = (msgId: string) => {
    setMessages((prev) => prev.map((m) => (m.id === msgId ? { ...m, pinned: !m.pinned } : m)));
  };

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const prefix = replyingTo ? `@${replyingTo} ` : "";
    const newMsg: ChatMsg = {
      id: `msg-${Date.now()}`,
      channelId: activeChannelId,
      author: "You",
      initials: "ME",
      accent: "#5865f2",
      role: "maintainer",
      time: isZh ? "刚刚" : "Just now",
      textZh: `${prefix}${text}`,
      textEn: `${prefix}${text}`,
      reactions: [{ emoji: "✨", count: 1, reacted: true }],
    };
    setMessages((prev) => [...prev, newMsg]);
    setDraft("");
    setReplyingTo(null);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsc-bg-rail)",
        color: "var(--dsc-ink)",
      }}
      className="dsc-root-type flex min-h-full flex-col overflow-x-clip"
    >
      {/* Mobile-First Compact Server & Channel Switcher (< lg, strictly 0px overflow on 390px) */}
      <div
        style={{
          backgroundColor: "var(--dsc-bg-sidebar)",
          borderColor: "var(--dsc-border)",
        }}
        className="space-y-2.5 border-b p-3 lg:hidden"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            {SERVERS.map((srv) => {
              const active = srv.id === activeServerId;
              return (
                <button
                  key={srv.id}
                  type="button"
                  onClick={() => setActiveServerId(srv.id)}
                  style={{
                    backgroundColor: active ? "var(--dsc-blurple)" : "var(--dsc-bg-chat)",
                    color: active ? "var(--dsc-on-color)" : "var(--dsc-ink-secondary)",
                  }}
                  className="dsc-micro rounded-[8px] px-2.5 py-1 text-xs font-bold"
                >
                  {srv.short}
                </button>
              );
            })}
          </div>
          <span className="text-xs font-bold text-[var(--dsc-ink)]">{activeServer.name}</span>
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {CHANNELS.map((ch) => {
            const active = ch.id === activeChannelId;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => setActiveChannelId(ch.id)}
                style={{
                  backgroundColor: active ? "var(--dsc-bg-selected)" : "var(--dsc-bg-chat)",
                  color: active ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                }}
                className="dsc-micro inline-flex items-center gap-1 rounded-[6px] px-2.5 py-1 text-xs font-semibold"
              >
                <DiscordIcon icon={Hash} size="xs" />
                <span>{ch.name}</span>
              </button>
            );
          })}
        </div>

        {/* Compact Mobile Voice Connected Bar */}
        <div
          style={{ backgroundColor: "var(--dsc-bg-popout)", borderColor: "var(--dsc-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2"
        >
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold">
            <DiscordIcon
              icon={Signal}
              size="xs"
              className={
                voiceConnected ? "text-[var(--dsc-green-text)]" : "text-[var(--dsc-ink-muted)]"
              }
            />
            <span
              className={
                voiceConnected ? "text-[var(--dsc-green-text)]" : "text-[var(--dsc-ink-muted)]"
              }
            >
              {voiceConnected
                ? isZh
                  ? "语音已连接 · 22ms"
                  : "Voice Connected · 22ms"
                : isZh
                  ? "未加入语音"
                  : "Voice Disconnected"}
            </span>
          </span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setMicMuted((m) => !m)}
              aria-label={isZh ? "切换麦克风静音" : "Toggle microphone"}
              style={{
                backgroundColor: micMuted ? "var(--dsc-red)" : "var(--dsc-bg-composer)",
                color: micMuted ? "var(--dsc-on-color)" : "var(--dsc-ink)",
              }}
              className="dsc-micro inline-flex h-7 w-7 items-center justify-center rounded-[6px]"
            >
              <DiscordIcon icon={micMuted ? MicOff : Mic} size="xs" />
            </button>
            <button
              type="button"
              onClick={() => setVoiceConnected((v) => !v)}
              aria-label={isZh ? "连接或断开语音" : "Connect or disconnect voice"}
              style={{
                backgroundColor: voiceConnected ? "var(--dsc-red)" : "var(--dsc-green-btn)",
                color: "var(--dsc-on-color)",
              }}
              className="dsc-micro inline-flex h-7 items-center gap-1 rounded-[6px] px-2 text-xs font-semibold"
            >
              <DiscordIcon icon={voiceConnected ? PhoneOff : Volume2} size="xs" />
              <span>{voiceConnected ? (isZh ? "挂断" : "Leave") : isZh ? "加入" : "Join"}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Authentic 4-Tier Multi-Column Desktop Shell */}
      <div className="flex min-h-[640px] flex-1">
        {/* TIER 0 (#1e1f22): Server Rail */}
        <aside
          style={{ backgroundColor: "var(--dsc-bg-rail)" }}
          className="hidden w-[68px] shrink-0 flex-col items-center gap-3 py-3 lg:flex"
        >
          {SERVERS.map((srv) => (
            <DiscordServerTile
              key={srv.id}
              label={srv.name}
              short={srv.short}
              active={srv.id === activeServerId}
              unread={srv.unread}
              badgeCount={srv.badge}
              onClick={() => setActiveServerId(srv.id)}
            />
          ))}
          <div
            style={{ backgroundColor: "var(--dsc-divider)" }}
            className="my-1 h-0.5 w-8 rounded-full"
          />
          <button
            type="button"
            aria-label={isZh ? "新建服务器" : "Create server"}
            onClick={() =>
              notifyAction(
                isZh
                  ? "已生成社区邀请模板 · 可随时创建新服务器"
                  : "Server template ready — invite friends to join"
              )
            }
            style={{
              backgroundColor: "var(--dsc-bg-chat)",
              color: "var(--dsc-green-text)",
            }}
            className="dsc-server-tile inline-flex h-11 w-11 cursor-pointer items-center justify-center"
          >
            <DiscordIcon icon={Plus} size="md" />
          </button>
        </aside>

        {/* TIER 1 (#2b2d31): Channel List + Live Voice Dock */}
        <aside
          style={{
            backgroundColor: "var(--dsc-bg-sidebar)",
            borderColor: "var(--dsc-border)",
          }}
          className="hidden w-[240px] shrink-0 flex-col justify-between border-r lg:flex"
        >
          <div className="space-y-4">
            {/* Server Name Header */}
            <div
              style={{ borderColor: "var(--dsc-border)" }}
              className="flex h-12 items-center justify-between border-b px-4"
            >
              <span className="truncate text-sm font-bold text-[var(--dsc-ink)]">
                {activeServer.name}
              </span>
              <span
                style={{ fontFamily: "var(--dsc-font-mono)" }}
                className="text-[10.5px] text-[var(--dsc-ink-muted)]"
              >
                Lv.3
              </span>
            </div>

            {/* Text Channels */}
            <div className="space-y-1 px-2">
              <div className="px-2 pb-1 text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
                {isZh ? "文字频道" : "Text Channels"}
              </div>
              {CHANNELS.map((ch) => {
                const active = ch.id === activeChannelId;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => setActiveChannelId(ch.id)}
                    style={{
                      backgroundColor: active ? "var(--dsc-bg-selected)" : "transparent",
                      color: active ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                    }}
                    className="dsc-micro flex w-full items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 text-left text-[13.5px] font-medium hover:bg-[var(--dsc-bg-hover)] hover:text-[var(--dsc-ink)]"
                  >
                    <span className="inline-flex min-w-0 items-center gap-1.5">
                      <DiscordIcon icon={Hash} size="sm" />
                      <span className="truncate">{ch.name}</span>
                    </span>
                    {ch.unread && !active ? (
                      <span className="h-2 w-2 shrink-0 rounded-full bg-[var(--dsc-ink)]" />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Voice Channels with #23a55a Live Speaking Avatars */}
            <div className="space-y-1.5 px-2">
              <div className="px-2 pb-0.5 text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
                {isZh ? "语音频道" : "Voice Channels"}
              </div>
              <button
                type="button"
                onClick={() => setVoiceConnected(true)}
                style={{
                  backgroundColor: voiceConnected ? "var(--dsc-bg-hover)" : "transparent",
                  color: voiceConnected ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                }}
                className="dsc-micro flex w-full items-center justify-between gap-2 rounded-[6px] px-2 py-1.5 text-left text-[13.5px] font-medium hover:bg-[var(--dsc-bg-hover)]"
              >
                <span className="inline-flex min-w-0 items-center gap-1.5">
                  <DiscordIcon
                    icon={Volume2}
                    size="sm"
                    className={voiceConnected ? "text-[var(--dsc-green-text)]" : ""}
                  />
                  <span className="truncate">{isZh ? "设计评审语音房" : "Design Critique"}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--dsc-font-mono)" }}
                  className="text-[11px] text-[var(--dsc-ink-muted)]"
                >
                  {voiceConnected ? "3" : "2"}
                </span>
              </button>

              <div className="space-y-1.5 pl-6 pr-2 pt-0.5">
                {MEMBERS.slice(0, 2).map((u) => (
                  <div
                    key={u.id}
                    className="flex items-center gap-2 text-xs text-[var(--dsc-ink-secondary)]"
                  >
                    <DiscordAvatar
                      initials={u.initials}
                      accent={u.accent}
                      speaking={u.speaking}
                      showPresence={false}
                      size="sm"
                    />
                    <span className="truncate font-medium">{u.name}</span>
                  </div>
                ))}
                {voiceConnected ? (
                  <div className="flex items-center gap-2 text-xs font-semibold text-[var(--dsc-ink)]">
                    <DiscordAvatar
                      initials="ME"
                      accent="#5865f2"
                      speaking={!micMuted}
                      showPresence={false}
                      size="sm"
                    />
                    <span className="truncate">{isZh ? "你 (连麦中)" : "You (Live)"}</span>
                  </div>
                ) : null}
              </div>
            </div>
          </div>

          {/* Persistent Voice Connected Dock + User Bar */}
          <div
            style={{ backgroundColor: "var(--dsc-bg-popout)", borderColor: "var(--dsc-border)" }}
            className="border-t"
          >
            {voiceConnected ? (
              <div
                style={{ borderColor: "var(--dsc-border)" }}
                className="space-y-2 border-b px-3 py-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <div className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--dsc-green-text)]">
                      <DiscordIcon icon={Signal} size="xs" />
                      <span>{isZh ? "语音已连接" : "Voice Connected"}</span>
                    </div>
                    <div className="truncate text-[11px] text-[var(--dsc-ink-muted)]">
                      {isZh ? "设计评审语音房 / 22ms" : "Design Critique / 22ms"}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setVoiceConnected(false)}
                    aria-label={isZh ? "断开语音频道" : "Disconnect voice"}
                    className="dsc-micro inline-flex h-7 w-7 items-center justify-center rounded-[6px] text-[var(--dsc-red-text)] hover:bg-[var(--dsc-bg-hover)]"
                  >
                    <DiscordIcon icon={PhoneOff} size="sm" />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-1.5">
                  <button
                    type="button"
                    onClick={() => setScreenSharing((s) => !s)}
                    style={{
                      backgroundColor: screenSharing
                        ? "var(--dsc-green-btn)"
                        : "var(--dsc-bg-composer)",
                      color: screenSharing ? "var(--dsc-on-color)" : "var(--dsc-ink)",
                    }}
                    className="dsc-micro inline-flex min-w-0 items-center justify-center gap-1.5 rounded-[6px] py-1.5 text-[11.5px] font-semibold"
                  >
                    <DiscordIcon icon={MonitorUp} size="xs" />
                    <span className="truncate">
                      {screenSharing ? (isZh ? "共享中" : "Live") : isZh ? "共享" : "Screen"}
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setMicMuted((m) => !m)}
                    style={{
                      backgroundColor: micMuted ? "var(--dsc-red)" : "var(--dsc-bg-composer)",
                      color: micMuted ? "var(--dsc-on-color)" : "var(--dsc-ink)",
                    }}
                    className="dsc-micro inline-flex min-w-0 items-center justify-center gap-1.5 rounded-[6px] py-1.5 text-[11.5px] font-semibold"
                  >
                    <DiscordIcon icon={micMuted ? MicOff : Mic} size="xs" />
                    <span className="truncate">
                      {micMuted ? (isZh ? "已静音" : "Muted") : isZh ? "麦克风" : "Mic On"}
                    </span>
                  </button>
                </div>
              </div>
            ) : null}

            {/* Self User Control Dock */}
            <div className="flex items-center justify-between gap-2 px-3 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <DiscordAvatar
                  initials="ME"
                  accent="#5865f2"
                  presence="online"
                  speaking={voiceConnected && !micMuted}
                  size="sm"
                />
                <div className="min-w-0">
                  <div className="truncate text-xs font-bold text-[var(--dsc-ink)]">Alex_Craft</div>
                  <div className="truncate text-[10.5px] text-[var(--dsc-ink-muted)]">
                    {deafened ? (isZh ? "已关闭听筒" : "Deafened") : isZh ? "在线" : "Online"}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-0.5">
                <button
                  type="button"
                  onClick={() => setMicMuted((m) => !m)}
                  aria-label={isZh ? "切换静音" : "Toggle mute"}
                  className="dsc-micro inline-flex h-7 w-7 items-center justify-center rounded-[5px] hover:bg-[var(--dsc-bg-hover)]"
                  style={{ color: micMuted ? "var(--dsc-red-text)" : "var(--dsc-ink-secondary)" }}
                >
                  <DiscordIcon icon={micMuted ? MicOff : Mic} size="sm" />
                </button>
                <button
                  type="button"
                  onClick={() => setDeafened((d) => !d)}
                  aria-label={isZh ? "切换听筒静音" : "Toggle deafen"}
                  className="dsc-micro inline-flex h-7 w-7 items-center justify-center rounded-[5px] hover:bg-[var(--dsc-bg-hover)]"
                  style={{ color: deafened ? "var(--dsc-red-text)" : "var(--dsc-ink-secondary)" }}
                >
                  <DiscordIcon icon={deafened ? HeadphoneOff : Headphones} size="sm" />
                </button>
                <button
                  type="button"
                  aria-label={isZh ? "用户设置" : "User settings"}
                  onClick={() =>
                    notifyAction(
                      isZh
                        ? "音频设备：Studio USB-C · 降噪已开启 (Krisp)"
                        : "Audio input: Studio USB-C · Noise suppression active"
                    )
                  }
                  className="dsc-micro inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[5px] text-[var(--dsc-ink-secondary)] hover:bg-[var(--dsc-bg-hover)]"
                >
                  <DiscordIcon icon={Settings} size="sm" />
                </button>
              </div>
            </div>
          </div>
        </aside>

        {/* TIER 2 (#313338): Main Chat Stream + TIER 3 (#383a40) Message Composer */}
        <main
          style={{ backgroundColor: "var(--dsc-bg-chat)" }}
          className="flex min-w-0 flex-1 flex-col justify-between"
        >
          {/* Channel Header */}
          <header
            style={{ borderColor: "var(--dsc-border)" }}
            className="flex min-h-[48px] flex-wrap items-center justify-between gap-2 border-b px-4 py-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <DiscordIcon icon={Hash} size="md" className="text-[var(--dsc-ink-muted)]" />
              <span className="font-bold text-[var(--dsc-ink)]">{activeChannel.name}</span>
              <span
                style={{ backgroundColor: "var(--dsc-divider)" }}
                className="hidden h-4 w-px sm:inline-block"
              />
              <span className="hidden truncate text-xs text-[var(--dsc-ink-muted)] sm:inline">
                {isZh ? activeChannel.topicZh : activeChannel.topicEn}
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setShowMembers((s) => !s)}
                aria-label={isZh ? "显示或隐藏成员列表" : "Toggle member list"}
                style={{
                  backgroundColor: showMembers ? "var(--dsc-bg-selected)" : "transparent",
                  color: showMembers ? "var(--dsc-ink)" : "var(--dsc-ink-muted)",
                }}
                className="dsc-micro hidden h-7 items-center gap-1.5 rounded-[6px] px-2 text-xs font-semibold xl:inline-flex"
              >
                <DiscordIcon icon={Users} size="xs" />
                <span>{MEMBERS.length}</span>
              </button>
              <span
                style={{ backgroundColor: "var(--dsc-bg-rail)" }}
                className="hidden items-center gap-1.5 rounded-[5px] px-2.5 py-1 text-xs text-[var(--dsc-ink-muted)] sm:inline-flex"
              >
                <DiscordIcon icon={Search} size="xs" />
                <span>{isZh ? "搜索消息" : "Search"}</span>
              </span>
              <Bell size={16} className="text-[var(--dsc-ink-muted)]" />
            </div>
          </header>

          {/* Dense Message Stream with Clickable Reactions & Hover Action Bar */}
          <div className="flex-1 space-y-1 p-3 sm:p-4">
            {channelMessages.map((msg) => (
              <article
                key={msg.id}
                className="dsc-msg-row group relative flex items-start gap-3 rounded-[8px] px-2.5 py-2.5"
              >
                <DiscordAvatar
                  initials={msg.initials}
                  accent={msg.accent}
                  showPresence={false}
                  size="md"
                />

                <div className="min-w-0 flex-1 space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-[14px] font-bold text-[var(--dsc-ink)]">
                      {msg.author}
                    </span>
                    <DiscordRolePill role={msg.role} locale={locale} />
                    <span
                      style={{ fontFamily: "var(--dsc-font-mono)" }}
                      className="text-[11px] text-[var(--dsc-ink-muted)]"
                    >
                      {msg.time}
                    </span>
                    {msg.pinned ? (
                      <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[var(--dsc-amber)]">
                        <DiscordIcon icon={Pin} size="xs" />
                        <span>{isZh ? "已置顶" : "Pinned"}</span>
                      </span>
                    ) : null}
                  </div>

                  <p className="break-words text-[13.5px] leading-relaxed text-[var(--dsc-ink-secondary)]">
                    {isZh ? msg.textZh : msg.textEn}
                  </p>

                  {/* Clickable Emoji Reaction Row */}
                  <div className="flex flex-wrap items-center gap-1.5 pt-1">
                    {msg.reactions.map((r) => (
                      <DiscordReactionChip
                        key={`${msg.id}-${r.emoji}`}
                        emoji={r.emoji}
                        count={r.count}
                        reacted={r.reacted}
                        onToggle={() => toggleReaction(msg.id, r.emoji)}
                      />
                    ))}
                    <button
                      type="button"
                      onClick={() => toggleReaction(msg.id, "👏")}
                      aria-label={isZh ? "添加表情回应" : "Add reaction"}
                      style={{
                        backgroundColor: "var(--dsc-bg-sidebar)",
                        borderColor: "var(--dsc-border)",
                      }}
                      className="dsc-micro inline-flex h-7 items-center gap-1 rounded-[7px] border px-2 text-xs text-[var(--dsc-ink-muted)] hover:text-[var(--dsc-ink)]"
                    >
                      <DiscordIcon icon={Smile} size="xs" />
                      <span>+</span>
                    </button>
                  </div>
                </div>

                {/* Hover / Tap Quick Action Bar */}
                <div
                  style={{ borderColor: "var(--dsc-border)" }}
                  className="dsc-hover-actions absolute top-1 right-2 flex items-center gap-0.5 rounded-[7px] border p-0.5 opacity-100 sm:opacity-0 sm:group-hover:opacity-100 sm:focus-within:opacity-100"
                >
                  <button
                    type="button"
                    onClick={() => toggleReaction(msg.id, "🔥")}
                    aria-label={isZh ? "快速点赞回应" : "Quick fire reaction"}
                    className="dsc-micro inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-xs hover:bg-[var(--dsc-bg-hover)]"
                  >
                    🔥
                  </button>
                  <button
                    type="button"
                    onClick={() => setReplyingTo(msg.author)}
                    aria-label={isZh ? "回复此消息" : "Reply to message"}
                    className="dsc-micro inline-flex h-6 w-6 items-center justify-center rounded-[5px] text-[var(--dsc-ink-muted)] hover:bg-[var(--dsc-bg-hover)] hover:text-[var(--dsc-ink)]"
                  >
                    <DiscordIcon icon={Reply} size="xs" />
                  </button>
                  <button
                    type="button"
                    onClick={() => togglePin(msg.id)}
                    aria-label={isZh ? "置顶或取消置顶" : "Pin or unpin message"}
                    style={{
                      color: msg.pinned ? "var(--dsc-amber)" : "var(--dsc-ink-muted)",
                    }}
                    className="dsc-micro inline-flex h-6 w-6 items-center justify-center rounded-[5px] hover:bg-[var(--dsc-bg-hover)]"
                  >
                    <DiscordIcon icon={Pin} size="xs" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* TIER 3 (#383a40): Authentic Discord Message Composer */}
          <div className="p-3 sm:px-4 sm:pb-4">
            {replyingTo ? (
              <div
                style={{
                  backgroundColor: "var(--dsc-bg-sidebar)",
                  borderColor: "var(--dsc-border)",
                }}
                className="mb-1.5 flex items-center justify-between gap-2 rounded-[7px] border px-3 py-1 text-xs text-[var(--dsc-ink-muted)]"
              >
                <span>{isZh ? `正在回复 @${replyingTo}` : `Replying to @${replyingTo}`}</span>
                <button
                  type="button"
                  onClick={() => setReplyingTo(null)}
                  className="font-semibold text-[var(--dsc-blurple-text)]"
                >
                  {isZh ? "取消" : "Cancel"}
                </button>
              </div>
            ) : null}

            {quickNotice ? (
              <div
                role="status"
                style={{
                  backgroundColor: "var(--dsc-bg-sidebar)",
                  borderColor: "var(--dsc-border)",
                  color: "var(--dsc-ink-secondary)",
                }}
                className="mb-2 flex items-center justify-between rounded-[8px] border px-3 py-1.5 text-xs"
              >
                <span>{quickNotice}</span>
                <button
                  type="button"
                  onClick={() => setQuickNotice(null)}
                  className="cursor-pointer font-semibold text-[var(--dsc-blurple-text)]"
                >
                  {isZh ? "知道了" : "Dismiss"}
                </button>
              </div>
            ) : null}
            <form
              onSubmit={handleSend}
              style={{
                backgroundColor: "var(--dsc-bg-composer)",
                borderColor: "var(--dsc-border)",
              }}
              className="flex items-center gap-2 rounded-[10px] border px-3 py-2"
            >
              <button
                type="button"
                aria-label={isZh ? "插入附件" : "Attach file"}
                onClick={() => {
                  setDraft((prev) =>
                    prev.includes("wireframe-v4.png")
                      ? prev
                      : `${prev ? `${prev} ` : ""}[wireframe-v4.png]`
                  );
                  notifyAction(
                    isZh ? "已附加示例图片 wireframe-v4.png" : "Attached wireframe-v4.png to draft"
                  );
                }}
                style={{ backgroundColor: "var(--dsc-bg-selected)" }}
                className="inline-flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full text-[var(--dsc-ink)]"
              >
                <DiscordIcon icon={Plus} size="xs" />
              </button>
              <input
                type="text"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                placeholder={
                  isZh ? `发消息给 #${activeChannel.name}…` : `Message #${activeChannel.name}...`
                }
                aria-label={isZh ? "输入频道消息" : "Write a channel message"}
                className="min-w-0 flex-1 bg-transparent text-sm text-[var(--dsc-ink)] placeholder:text-[var(--dsc-ink-subtle)] focus:outline-none"
              />
              <DiscordButton type="submit" variant="blurple" size="xs">
                <DiscordIcon icon={Send} size="xs" />
                <span>{isZh ? "发送" : "Send"}</span>
              </DiscordButton>
            </form>
          </div>
        </main>

        {/* TIER 1 Right (#2b2d31): Member Roster */}
        {showMembers ? (
          <aside
            style={{
              backgroundColor: "var(--dsc-bg-sidebar)",
              borderColor: "var(--dsc-border)",
            }}
            className="hidden w-[212px] shrink-0 space-y-4 border-l p-3 xl:block"
          >
            <div className="px-1 text-[11px] font-bold uppercase tracking-wider text-[var(--dsc-ink-muted)]">
              {isZh ? `在线成员 — ${MEMBERS.length}` : `Online — ${MEMBERS.length}`}
            </div>
            <div className="space-y-2.5">
              {MEMBERS.map((member) => (
                <div
                  key={member.id}
                  className="dsc-micro flex items-center gap-2.5 rounded-[7px] px-1.5 py-1 hover:bg-[var(--dsc-bg-hover)]"
                >
                  <DiscordAvatar
                    initials={member.initials}
                    accent={member.accent}
                    presence={member.presence}
                    speaking={member.speaking}
                    size="sm"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-bold text-[var(--dsc-ink)]">
                      {member.name}
                    </div>
                    <div className="truncate text-[10.5px] text-[var(--dsc-ink-muted)]">
                      {isZh ? member.activityZh : member.activityEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </aside>
        ) : null}
      </div>
    </div>
  );
}
