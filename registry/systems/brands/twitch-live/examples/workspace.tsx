import {
  Activity,
  BarChart3,
  Bookmark,
  Clapperboard,
  Clock,
  Eraser,
  Megaphone,
  Mic,
  Radio,
  RotateCcw,
  ShieldAlert,
  Smile,
  Sparkles,
  Users,
  Volume2,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  TwcAlert,
  TwcButton,
  TwcIcon,
  TwcInput,
  TwcLiveBadge,
  TwcPanel,
  TwcRoleBadge,
  TwcStreamArt,
  TwcTabs,
  TwcTag,
  TwcTopBar,
} from "../primitives";

type ActivityKind = "all" | "sub" | "bits" | "raid" | "follow";

interface FeedEvent {
  id: string;
  kind: Exclude<ActivityKind, "all">;
  user: string;
  detail: { zh: string; en: string };
  meta: string;
  time: string;
}

const INITIAL_FEED: FeedEvent[] = [
  {
    id: "e1",
    kind: "sub",
    user: "Nyx_88",
    detail: {
      zh: "续订 Tier 3 会员（连续第 18 个月）",
      en: "Resubscribed Tier 3 (18-month streak)",
    },
    meta: "Tier 3",
    time: "21:14",
  },
  {
    id: "e2",
    kind: "bits",
    user: "Arcane01",
    detail: {
      zh: "打赏 2,500 Bits：今晚直接破 38 分！",
      en: "Cheered 2,500 Bits: Sub-38 WR tonight!",
    },
    meta: "2.5K Bits",
    time: "21:13",
  },
  {
    id: "e3",
    kind: "raid",
    user: "MinaSpeedruns",
    detail: { zh: "率领 480 位观众发起频道突袭！", en: "Raided the channel with 480 viewers!" },
    meta: "480 viewers",
    time: "21:11",
  },
  {
    id: "e4",
    kind: "sub",
    user: "SoraDev",
    detail: {
      zh: "向直播间随机赠予 5 份 Tier 1 订阅",
      en: "Gifted 5 Tier 1 community subscriptions",
    },
    meta: "5× Gift",
    time: "21:08",
  },
  {
    id: "e5",
    kind: "follow",
    user: "ValkyrieFan_CN",
    detail: { zh: "新关注了直播间", en: "Followed the channel" },
    meta: "Follower",
    time: "21:05",
  },
];

export default function TwitchLiveWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [events, setEvents] = React.useState<FeedEvent[]>(INITIAL_FEED);
  const [feedFilter, setFeedFilter] = React.useState<ActivityKind>("all");
  const [search, setSearch] = React.useState("");

  // Quick Action states
  const [shieldMode, setShieldMode] = React.useState(false);
  const [slowMode, setSlowMode] = React.useState(false);
  const [emoteOnly, setEmoteOnly] = React.useState(false);
  const [adCooldown, setAdCooldown] = React.useState(false);
  const [markerCount, setMarkerCount] = React.useState(3);
  const [clipCount, setClipCount] = React.useState(12);
  const [toast, setToast] = React.useState<string | null>(null);

  // Quick Poll / Prediction launcher
  const [pollQuestion, setPollQuestion] = React.useState(
    isZh ? "下一把挑战：无伤速通还是观众点图？" : "Next run: Hitless WR push or Viewer Choice?"
  );
  const [activePoll, setActivePoll] = React.useState<string | null>(null);

  const visibleEvents = events.filter((ev) => {
    if (feedFilter !== "all" && ev.kind !== feedFilter) return false;
    if (search.trim().length > 0) {
      const q = search.trim().toLowerCase();
      return (
        ev.user.toLowerCase().includes(q) ||
        ev.detail[locale].toLowerCase().includes(q) ||
        ev.meta.toLowerCase().includes(q)
      );
    }
    return true;
  });

  const pushSystemEvent = (zh: string, en: string, meta: string) => {
    setEvents((prev) => [
      {
        id: `ev-${Date.now()}`,
        kind: "sub",
        user: "StreamManager",
        detail: { zh, en },
        meta,
        time: "21:15",
      },
      ...prev,
    ]);
  };

  const runAdBreak = () => {
    setAdCooldown(true);
    setToast(
      isZh
        ? "已插播 30 秒中场广告，前贴片广告已关闭 15 分钟。"
        : "30s mid-roll ad running; pre-rolls disabled for 15m."
    );
    pushSystemEvent("执行 30s 中场广告播控", "Triggered 30s mid-roll ad break", "Ad 30s");
    window.setTimeout(() => setAdCooldown(false), 1100);
  };

  const launchPoll = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pollQuestion.trim()) return;
    setActivePoll(pollQuestion.trim());
    setToast(
      isZh
        ? `已向直播间推送实时投票：“${pollQuestion.trim()}”`
        : `Live Poll pushed to chat: "${pollQuestion.trim()}"`
    );
  };

  const resetFilters = () => {
    setFeedFilter("all");
    setSearch("");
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

        {/* Stream Manager Session & Encoder Telemetry Strip */}
        <section
          style={{
            backgroundColor: "var(--twc-surface)",
            borderColor: "var(--twc-border)",
            borderRadius: "var(--twc-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex flex-wrap items-center gap-4">
            <TwcLiveBadge viewers="18,420" />
            <div
              style={{ fontFamily: "var(--twc-font-mono)" }}
              className="twc-tabular flex flex-wrap items-center gap-x-4 gap-y-1 text-[11.5px]"
            >
              <span>
                <span style={{ color: "var(--twc-ink-muted)" }}>UPTIME </span>
                <strong style={{ color: "var(--twc-ink)" }}>03:42:18</strong>
              </span>
              <span>
                <span style={{ color: "var(--twc-ink-muted)" }}>BITRATE </span>
                <strong style={{ color: "var(--twc-mod-ink)" }}>6,024 kbps</strong>
              </span>
              <span>
                <span style={{ color: "var(--twc-ink-muted)" }}>DROPPED </span>
                <strong style={{ color: "var(--twc-hype-ink)" }}>0 (0.00%)</strong>
              </span>
              <span>
                <span style={{ color: "var(--twc-ink-muted)" }}>ENCODER </span>
                <strong style={{ color: "var(--twc-ink-secondary)" }}>NVENC H.264 · 60fps</strong>
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {shieldMode && <TwcTag tone="live">{isZh ? "护盾开启" : "SHIELD ON"}</TwcTag>}
            {slowMode && <TwcTag tone="sub">SLOW 10s</TwcTag>}
            {emoteOnly && <TwcTag tone="vip">{isZh ? "纯表情" : "EMOTE-ONLY"}</TwcTag>}
            <TwcTag tone="mod">{isZh ? "推流极佳" : "EXCELLENT"}</TwcTag>
          </div>
        </section>

        {/* Modular 3-Column Creator Stream Manager Desk */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Column 1: Stream Preview + Audio Mixer + Quick Poll Launcher */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <TwcPanel
              accentTop
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={Activity} size="sm" />
                  <span>{isZh ? "实时推流监视器" : "Stream Preview"}</span>
                </span>
              }
              headerRight={<TwcTag tone="hype">1080p60 · 1.4s</TwcTag>}
              bodyClassName="p-3.5 space-y-3"
            >
              <div
                style={{
                  borderColor: "var(--twc-border-strong)",
                  borderRadius: "var(--twc-radius-sm)",
                }}
                className="relative aspect-video overflow-hidden border"
              >
                <TwcStreamArt artId="speedrun" />
                <span
                  style={{
                    backgroundColor: "rgba(14, 14, 16, 0.82)",
                    color: "#74eba4",
                    fontFamily: "var(--twc-font-mono)",
                  }}
                  className="twc-tabular absolute right-2 bottom-2 rounded-[3px] px-1.5 py-0.5 text-[10px] font-bold"
                >
                  6024 kbps · CBR
                </span>
              </div>

              {/* Audio Mixer VU Bars */}
              <div
                style={{
                  backgroundColor: "var(--twc-surface-inset)",
                  borderColor: "var(--twc-border)",
                  borderRadius: "var(--twc-radius-sm)",
                }}
                className="space-y-2 border p-3 text-[11px]"
              >
                {[
                  {
                    icon: Mic,
                    label: isZh ? "主播麦克风" : "Mic / Aux",
                    pct: 74,
                    color: "var(--twc-mod)",
                  },
                  {
                    icon: Volume2,
                    label: isZh ? "游戏桌面音频" : "Desktop Game",
                    pct: 62,
                    color: "var(--twc-brand-violet)",
                  },
                  {
                    icon: Zap,
                    label: isZh ? "订阅播报音效" : "Alert Box",
                    pct: 48,
                    color: "var(--twc-predict-blue)",
                  },
                ].map((ch) => (
                  <div key={ch.label} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span
                        style={{ color: "var(--twc-ink-secondary)" }}
                        className="inline-flex items-center gap-1.5 font-semibold"
                      >
                        <TwcIcon icon={ch.icon} size="xs" />
                        <span>{ch.label}</span>
                      </span>
                      <span
                        style={{
                          color: "var(--twc-ink-muted)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular"
                      >
                        -{Math.round((100 - ch.pct) / 4)} dB
                      </span>
                    </div>
                    <div
                      style={{ backgroundColor: "var(--twc-surface-elevated)" }}
                      className="h-1.5 w-full overflow-hidden rounded-full"
                    >
                      <div
                        style={{ width: `${ch.pct}%`, backgroundColor: ch.color }}
                        className="h-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </TwcPanel>

            {/* Quick Poll / Prediction Launcher */}
            <TwcPanel
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={BarChart3} size="sm" />
                  <span>{isZh ? "快速发起投票 / 竞猜" : "Poll & Prediction Launcher"}</span>
                </span>
              }
            >
              <form onSubmit={launchPoll} className="space-y-3">
                <TwcInput
                  label={isZh ? "互动题目" : "Prompt Title"}
                  value={pollQuestion}
                  onChange={setPollQuestion}
                  placeholder={
                    isZh ? "输入观众投票或竞猜标题..." : "Enter poll or prediction question..."
                  }
                />
                <div className="flex flex-wrap gap-2">
                  <TwcButton type="submit" variant="primary" size="md" className="flex-1">
                    {isZh ? "启动 2 分钟投票" : "Start 2m Poll"}
                  </TwcButton>
                  <TwcButton
                    variant="default"
                    size="md"
                    onClick={() => {
                      setActivePoll(
                        isZh
                          ? "竞猜进行中：能否 38 分钟内无伤通关？"
                          : "Prediction Live: Hitless clear under 38m?"
                      );
                      setToast(
                        isZh
                          ? "蓝粉频道点数竞猜已开放下注（持续 120 秒）。"
                          : "Blue vs Pink Channel Points Prediction open for 120s."
                      );
                    }}
                  >
                    {isZh ? "发起竞猜" : "Predict"}
                  </TwcButton>
                </div>
                {activePoll && <TwcTag tone="primary">{activePoll}</TwcTag>}
              </form>
            </TwcPanel>
          </div>

          {/* Column 2: Modular Broadcast Quick Actions Tile Deck */}
          <div className="min-w-0 space-y-4 lg:col-span-4">
            <TwcPanel
              accentTop
              title={isZh ? "快捷动作磁贴 (Quick Actions)" : "Quick Actions"}
              subtitle={
                isZh
                  ? "高辨识度彩砖指令：点击即时同步至直播间。"
                  : "Color-coded broadcast triggers synced live to your room."
              }
            >
              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-2.5">
                  {/* Run 30s Ad */}
                  <button
                    type="button"
                    disabled={adCooldown}
                    onClick={runAdBreak}
                    style={{
                      backgroundColor: "var(--twc-tile-purple)",
                      color: "var(--twc-ink-on-tile)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between p-3 text-left active:scale-[0.98] disabled:opacity-60"
                  >
                    <TwcIcon icon={Megaphone} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {isZh ? "插播 30s 广告" : "Run 30s Ad"}
                      </div>
                      <div className="text-[10.5px] opacity-85">
                        {adCooldown
                          ? isZh
                            ? "播放中..."
                            : "Running..."
                          : isZh
                            ? "免前贴片 15m"
                            : "No pre-roll 15m"}
                      </div>
                    </div>
                  </button>

                  {/* Drop Marker */}
                  <button
                    type="button"
                    onClick={() => {
                      setMarkerCount((m) => m + 1);
                      setToast(
                        isZh
                          ? `已在 03:42:18 添加第 ${markerCount + 1} 个回放剪辑标记。`
                          : `Stream Marker #${markerCount + 1} added at 03:42:18.`
                      );
                    }}
                    style={{
                      backgroundColor: "var(--twc-tile-indigo)",
                      color: "var(--twc-ink-on-tile)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between p-3 text-left active:scale-[0.98]"
                  >
                    <TwcIcon icon={Bookmark} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {isZh ? "添加时间标记" : "Add Marker"}
                      </div>
                      <div className="font-mono text-[10.5px] opacity-85">
                        #{markerCount} {isZh ? "已打点" : "saved"}
                      </div>
                    </div>
                  </button>

                  {/* Shield Mode */}
                  <button
                    type="button"
                    aria-pressed={shieldMode}
                    onClick={() => {
                      const next = !shieldMode;
                      setShieldMode(next);
                      setToast(
                        next
                          ? isZh
                            ? "护盾模式已武装：自动锁定仅订阅者发言并拦截新号。"
                            : "Shield Mode ARMED: Sub-only & strict AutoMod engaged."
                          : isZh
                            ? "护盾模式已解除，直播间恢复常规发言。"
                            : "Shield Mode disarmed; normal chat restored."
                      );
                    }}
                    style={{
                      backgroundColor: shieldMode ? "var(--twc-live)" : "var(--twc-tile-teal)",
                      color: "var(--twc-ink-on-tile)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between p-3 text-left active:scale-[0.98]"
                  >
                    <TwcIcon icon={ShieldAlert} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {shieldMode
                          ? isZh
                            ? "解除护盾"
                            : "Shield ON"
                          : isZh
                            ? "护盾模式"
                            : "Shield Mode"}
                      </div>
                      <div className="text-[10.5px] opacity-85">
                        {shieldMode
                          ? isZh
                            ? "应急防御中"
                            : "Lockdown active"
                          : isZh
                            ? "一键防爆破"
                            : "Emergency lock"}
                      </div>
                    </div>
                  </button>

                  {/* Slow Mode */}
                  <button
                    type="button"
                    aria-pressed={slowMode}
                    onClick={() => {
                      const next = !slowMode;
                      setSlowMode(next);
                      setToast(
                        next
                          ? isZh
                            ? "弹幕慢速模式已开启（10 秒间隔）。"
                            : "Chat Slow Mode enabled (10s interval)."
                          : isZh
                            ? "已关闭弹幕慢速模式。"
                            : "Chat Slow Mode disabled."
                      );
                    }}
                    style={{
                      backgroundColor: slowMode
                        ? "var(--twc-tile-purple)"
                        : "var(--twc-surface-elevated)",
                      color: slowMode ? "var(--twc-ink-on-tile)" : "var(--twc-ink)",
                      borderColor: "var(--twc-border-strong)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between border p-3 text-left active:scale-[0.98]"
                  >
                    <TwcIcon icon={Clock} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {isZh ? "慢速模式" : "Slow Mode"}
                      </div>
                      <div className="font-mono text-[10.5px] opacity-80">
                        {slowMode ? "ON · 10s" : "OFF"}
                      </div>
                    </div>
                  </button>

                  {/* Emote-Only */}
                  <button
                    type="button"
                    aria-pressed={emoteOnly}
                    onClick={() => {
                      const next = !emoteOnly;
                      setEmoteOnly(next);
                      setToast(
                        next
                          ? isZh
                            ? "已切换为仅表情聊天模式。"
                            : "Emote-Only chat mode enabled."
                          : isZh
                            ? "已恢复全文本弹幕。"
                            : "Emote-Only chat mode disabled."
                      );
                    }}
                    style={{
                      backgroundColor: emoteOnly
                        ? "var(--twc-tile-indigo)"
                        : "var(--twc-surface-elevated)",
                      color: emoteOnly ? "var(--twc-ink-on-tile)" : "var(--twc-ink)",
                      borderColor: "var(--twc-border-strong)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between border p-3 text-left active:scale-[0.98]"
                  >
                    <TwcIcon icon={Smile} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {isZh ? "仅表情模式" : "Emote-Only"}
                      </div>
                      <div className="font-mono text-[10.5px] opacity-80">
                        {emoteOnly ? "ACTIVE" : "OFF"}
                      </div>
                    </div>
                  </button>

                  {/* Raid Channel */}
                  <button
                    type="button"
                    onClick={() => {
                      setToast(
                        isZh
                          ? "已准备频道突袭：目标 HexForgeLive（当前 4.6K 观众）。"
                          : "Raid staged for HexForgeLive (4.6K viewers live)."
                      );
                      pushSystemEvent(
                        "准备发起突袭 → HexForgeLive",
                        "Staged Raid → HexForgeLive",
                        "Raid"
                      );
                    }}
                    style={{
                      backgroundColor: "var(--twc-mod)",
                      color: "var(--twc-ink-on-mod)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="twc-live-motion twc-focus-ring flex min-h-[82px] cursor-pointer flex-col justify-between p-3 text-left active:scale-[0.98]"
                  >
                    <TwcIcon icon={Users} size="md" />
                    <div>
                      <div className="text-[12.5px] font-extrabold">
                        {isZh ? "突袭频道 (Raid)" : "Raid Channel"}
                      </div>
                      <div className="text-[10.5px] opacity-85">→ HexForgeLive</div>
                    </div>
                  </button>
                </div>

                {/* Extra secondary controls */}
                <div className="flex gap-2">
                  <TwcButton
                    variant="default"
                    size="sm"
                    className="flex-1"
                    leftIcon={<TwcIcon icon={Clapperboard} size="xs" />}
                    onClick={() => {
                      setClipCount((c) => c + 1);
                      setToast(
                        isZh
                          ? `已截取过去 30 秒高光（累计 ${clipCount + 1} 条）。`
                          : `Clipped last 30s highlight (${clipCount + 1} total).`
                      );
                    }}
                  >
                    {isZh ? `剪辑 30s (${clipCount})` : `Clip 30s (${clipCount})`}
                  </TwcButton>
                  <TwcButton
                    variant="default"
                    size="sm"
                    leftIcon={<TwcIcon icon={Eraser} size="xs" />}
                    onClick={() =>
                      setToast(isZh ? "已向房间下发清屏指令。" : "Cleared visible chat buffer.")
                    }
                  >
                    {isZh ? "清屏" : "Clear"}
                  </TwcButton>
                </div>

                {toast && (
                  <div className="twc-chat-in">
                    <TwcAlert
                      tone={shieldMode ? "live" : "primary"}
                      title={isZh ? "中控台状态更新" : "Action Dispatched"}
                    >
                      {toast}
                    </TwcAlert>
                  </div>
                )}
              </div>
            </TwcPanel>
          </div>

          {/* Column 3: Live Activity Feed */}
          <div className="min-w-0 lg:col-span-4">
            <TwcPanel
              accentTop
              title={
                <span className="inline-flex items-center gap-2">
                  <TwcIcon icon={Sparkles} size="sm" />
                  <span>{isZh ? "实时动态流" : "Activity Feed"}</span>
                </span>
              }
              bodyClassName="p-3.5 space-y-3"
            >
              <TwcTabs
                value={feedFilter}
                onChange={setFeedFilter}
                items={[
                  { id: "all", label: isZh ? "全部" : "All", count: events.length },
                  { id: "sub", label: isZh ? "订阅" : "Subs" },
                  { id: "bits", label: "Bits" },
                  { id: "raid", label: isZh ? "突袭" : "Raids" },
                  { id: "follow", label: isZh ? "关注" : "Follows" },
                ]}
              />

              <TwcInput
                value={search}
                onChange={setSearch}
                onClear={() => setSearch("")}
                placeholder={isZh ? "按观众 ID 或事件检索..." : "Filter by handle or event..."}
              />

              {visibleEvents.length === 0 ? (
                <TwcAlert
                  tone="sub"
                  title={isZh ? "无匹配动态记录" : "No Matching Events"}
                  action={
                    <TwcButton
                      variant="primary"
                      size="sm"
                      leftIcon={<TwcIcon icon={RotateCcw} size="xs" />}
                      onClick={resetFilters}
                    >
                      {isZh ? "显示全部" : "Show All"}
                    </TwcButton>
                  }
                >
                  {isZh
                    ? "当前筛选条件下暂无活动，切换标签查看实时记录。"
                    : "No activity matches the active tab or query."}
                </TwcAlert>
              ) : (
                <ul className="max-h-[400px] space-y-2 overflow-y-auto">
                  {visibleEvents.map((ev) => (
                    <li
                      key={ev.id}
                      style={{
                        backgroundColor: "var(--twc-surface-elevated)",
                        borderColor: "var(--twc-border)",
                        borderRadius: "var(--twc-radius-md)",
                      }}
                      className="space-y-1 border px-3 py-2.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex min-w-0 items-center gap-1.5">
                          <TwcRoleBadge
                            role={
                              ev.kind === "sub"
                                ? "sub"
                                : ev.kind === "raid"
                                  ? "vip"
                                  : ev.kind === "bits"
                                    ? "founder"
                                    : "hype"
                            }
                            compact
                          />
                          <span
                            style={{ color: "var(--twc-ink)" }}
                            className="truncate text-[12.5px] font-bold"
                          >
                            {ev.user}
                          </span>
                        </div>
                        <span
                          style={{
                            color: "var(--twc-ink-muted)",
                            fontFamily: "var(--twc-font-mono)",
                          }}
                          className="twc-tabular shrink-0 text-[10.5px]"
                        >
                          {ev.time}
                        </span>
                      </div>
                      <div className="flex items-center justify-between gap-2 text-[12px]">
                        <span
                          style={{ color: "var(--twc-ink-secondary)" }}
                          className="min-w-0 flex-1"
                        >
                          {ev.detail[locale]}
                        </span>
                        <TwcTag
                          tone={
                            ev.kind === "sub"
                              ? "sub"
                              : ev.kind === "raid"
                                ? "vip"
                                : ev.kind === "bits"
                                  ? "primary"
                                  : "neutral"
                          }
                        >
                          {ev.meta}
                        </TwcTag>
                      </div>
                    </li>
                  ))}
                </ul>
              )}

              <div
                style={{
                  borderColor: "var(--twc-divider)",
                  color: "var(--twc-ink-muted)",
                  fontFamily: "var(--twc-font-mono)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[10.5px]"
              >
                <span className="inline-flex items-center gap-1">
                  <TwcIcon icon={Radio} size="xs" />
                  <span>ap-east-02 (RTMPS)</span>
                </span>
                <span className="inline-flex items-center gap-1">
                  <TwcIcon icon={Zap} size="xs" />
                  <span>EventSub · 18ms</span>
                </span>
              </div>
            </TwcPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
