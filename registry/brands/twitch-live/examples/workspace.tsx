import {
  Activity,
  Bookmark,
  Clapperboard,
  Megaphone,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sparkles,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  TwcAlert,
  TwcButton,
  TwcIcon,
  TwcInput,
  TwcLiveBadge,
  TwcMetricTile,
  TwcPanel,
  TwcRoleBadge,
  TwcTabs,
  TwcTag,
  TwcTopBar,
} from "../primitives";

type ActivityKind = "all" | "sub" | "raid" | "follow";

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
    kind: "raid",
    user: "MinaSpeedruns",
    detail: { zh: "率领 480 位观众发起频道突袭！", en: "Raided the channel with 480 viewers!" },
    meta: "480 viewers",
    time: "21:11",
  },
  {
    id: "e3",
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
    id: "e4",
    kind: "follow",
    user: "ValkyrieFan_CN",
    detail: { zh: "新关注了直播间", en: "Followed the channel" },
    meta: "Follower",
    time: "21:05",
  },
];

export default function TwitchLiveWorkspace({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [feedFilter, setFeedFilter] = React.useState<ActivityKind>("all");
  const [search, setSearch] = React.useState("");
  const [shieldMode, setShieldMode] = React.useState(false);
  const [adCooldown, setAdCooldown] = React.useState(false);
  const [markerCount, setMarkerCount] = React.useState(3);
  const [clipCount, setClipCount] = React.useState(12);
  const [toast, setToast] = React.useState<string | null>(null);

  const visibleEvents = INITIAL_FEED.filter((ev) => {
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

  const runAdBreak = () => {
    setAdCooldown(true);
    setToast(
      isZh
        ? "已插播 60 秒中场广告，前贴片广告已自动关闭 20 分钟。"
        : "60s mid-roll ad running; pre-rolls disabled for 20m."
    );
    window.setTimeout(() => setAdCooldown(false), 1200);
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
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <TwcTopBar locale={locale} />

        {/* Stream Health Telemetry Strip */}
        <TwcPanel
          accentTop
          title={
            <span className="inline-flex items-center gap-2">
              <TwcIcon icon={Activity} size="sm" />
              <span>
                {isZh
                  ? "创作者开播中控台 · 推流健康与快捷指令"
                  : "Creator Stream Manager · Ingest Health & Quick Actions"}
              </span>
            </span>
          }
          headerRight={
            <div className="flex flex-wrap items-center gap-2">
              <TwcLiveBadge viewers="18,420" />
              <TwcTag tone={shieldMode ? "live" : "mod"}>
                {shieldMode
                  ? isZh
                    ? "护盾模式已激活"
                    : "Shield Mode ON"
                  : isZh
                    ? "推流极佳"
                    : "Ingest Excellent"}
              </TwcTag>
            </div>
          }
        >
          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            <TwcMetricTile
              label={isZh ? "视频码率" : "VIDEO BITRATE"}
              value="6,024 kbps"
              sub="NVENC H.264 · CBR"
              tone="mod"
            />
            <TwcMetricTile
              label={isZh ? "帧率与丢帧" : "FPS / DROPPED"}
              value="60.0 fps"
              sub={isZh ? "0 丢帧 (0.00%)" : "0 dropped (0.00%)"}
              tone="hype"
            />
            <TwcMetricTile
              label={isZh ? "实时观众 / 峰值" : "VIEWERS / PEAK"}
              value="18,420"
              sub={isZh ? "今日峰值 21,904" : "Session peak 21,904"}
              tone="primary"
            />
            <TwcMetricTile
              label={isZh ? "开播时长" : "SESSION UPTIME"}
              value="03:42:18"
              sub={
                isZh
                  ? `已打点 ${markerCount} · 剪辑 ${clipCount}`
                  : `${markerCount} markers · ${clipCount} clips`
              }
              tone="neutral"
            />
          </div>
        </TwcPanel>

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Creator Quick Action Deck */}
          <TwcPanel
            className="lg:col-span-5"
            title={isZh ? "快捷动作磁贴 (Quick Actions)" : "Quick Action Tiles"}
            subtitle={
              isZh
                ? "一键触发直播间常用运营与应急控制。"
                : "One-click broadcast workflow and safety triggers."
            }
          >
            <div className="space-y-3">
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <TwcButton
                  variant={shieldMode ? "live" : "default"}
                  size="lg"
                  leftIcon={<TwcIcon icon={ShieldAlert} size="sm" />}
                  onClick={() => {
                    const next = !shieldMode;
                    setShieldMode(next);
                    setToast(
                      next
                        ? isZh
                          ? "护盾模式已开启：仅限订阅者与验证账号可发弹幕。"
                          : "Shield Mode armed: Sub-Only + Verified chat enforced."
                        : isZh
                          ? "护盾模式已解除，恢复正常弹幕权限。"
                          : "Shield Mode disarmed; normal chat restored."
                    );
                  }}
                >
                  {shieldMode
                    ? isZh
                      ? "关闭护盾模式"
                      : "Disable Shield"
                    : isZh
                      ? "紧急护盾模式"
                      : "Shield Mode"}
                </TwcButton>

                <TwcButton
                  variant="primary"
                  size="lg"
                  leftIcon={<TwcIcon icon={Clapperboard} size="sm" />}
                  onClick={() => {
                    setClipCount((c) => c + 1);
                    setToast(
                      isZh
                        ? "已截取过去 30 秒高光片段并生成分享链接。"
                        : "Clipped last 30s highlight and copied link."
                    );
                  }}
                >
                  {isZh ? "剪辑前 30 秒" : "Clip Last 30s"}
                </TwcButton>

                <TwcButton
                  variant="warn"
                  size="lg"
                  loading={adCooldown}
                  leftIcon={<TwcIcon icon={Megaphone} size="sm" />}
                  onClick={runAdBreak}
                >
                  {isZh ? "插播 60s 广告" : "Run 60s Ad"}
                </TwcButton>

                <TwcButton
                  variant="default"
                  size="lg"
                  leftIcon={<TwcIcon icon={Bookmark} size="sm" />}
                  onClick={() => {
                    setMarkerCount((m) => m + 1);
                    setToast(
                      isZh
                        ? `已在 03:42:18 插入第 ${markerCount + 1} 个剪辑时间标记。`
                        : `Dropped stream marker #${markerCount + 1} at 03:42:18.`
                    );
                  }}
                >
                  {isZh ? "添加时间标记" : "Drop Marker"}
                </TwcButton>

                <TwcButton
                  variant="mod"
                  size="lg"
                  className="sm:col-span-2"
                  leftIcon={<TwcIcon icon={Users} size="sm" />}
                  onClick={() =>
                    setToast(
                      isZh
                        ? "已准备突袭队列：目标频道 HexForgeLive（当前 4.6K 观众）。"
                        : "Raid queue staged for HexForgeLive (4.6K live viewers)."
                    )
                  }
                >
                  {isZh ? "发起下播频道突袭 (Raid)" : "Start Channel Raid"}
                </TwcButton>
              </div>

              {toast && (
                <div className="twc-chat-in">
                  <TwcAlert
                    tone={shieldMode ? "live" : "primary"}
                    title={isZh ? "中控台指令已下发" : "Stream Action Dispatched"}
                  >
                    {toast}
                  </TwcAlert>
                </div>
              )}
            </div>
          </TwcPanel>

          {/* Right: Live Activity Feed */}
          <TwcPanel
            className="lg:col-span-7"
            title={
              <span className="inline-flex items-center gap-2">
                <TwcIcon icon={Sparkles} size="sm" />
                <span>{isZh ? "实时动态信息流 (Activity Feed)" : "Live Activity Feed"}</span>
              </span>
            }
            headerRight={
              <TwcTabs
                value={feedFilter}
                onChange={setFeedFilter}
                items={[
                  { id: "all", label: isZh ? "全部" : "All", count: INITIAL_FEED.length },
                  { id: "sub", label: isZh ? "订阅" : "Subs", count: 2 },
                  { id: "raid", label: isZh ? "突袭" : "Raids", count: 1 },
                  { id: "follow", label: isZh ? "关注" : "Follows", count: 1 },
                ]}
              />
            }
            bodyClassName="p-4 space-y-3"
          >
            <TwcInput
              value={search}
              onChange={setSearch}
              onClear={() => setSearch("")}
              placeholder={
                isZh ? "按观众 ID 或订阅/突袭事件检索..." : "Filter by username or event detail..."
              }
            />

            {visibleEvents.length === 0 ? (
              <TwcAlert
                tone="sub"
                title={isZh ? "暂无匹配的动态事件" : "No Matching Activity Events"}
                action={
                  <TwcButton
                    variant="primary"
                    size="sm"
                    leftIcon={<TwcIcon icon={RotateCcw} size="xs" />}
                    onClick={resetFilters}
                  >
                    {isZh ? "重置筛选" : "Reset"}
                  </TwcButton>
                }
              >
                {isZh
                  ? "当前事件类型或关键词未命中记录，点击右侧按钮恢复实时动态流。"
                  : "No feed entries match the active query or tab. Reset filters to resume the live feed."}
              </TwcAlert>
            ) : (
              <ul className="space-y-2">
                {visibleEvents.map((ev) => (
                  <li
                    key={ev.id}
                    style={{
                      backgroundColor: "var(--twc-surface-elevated)",
                      borderColor: "var(--twc-border)",
                      borderRadius: "var(--twc-radius-md)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2.5"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-2.5">
                      <TwcRoleBadge
                        role={ev.kind === "sub" ? "sub" : ev.kind === "raid" ? "vip" : "hype"}
                        compact
                      />
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-baseline gap-1.5 text-[13px]">
                          <span style={{ color: "var(--twc-ink)" }} className="font-bold">
                            {ev.user}
                          </span>
                          <span style={{ color: "var(--twc-ink-secondary)" }}>
                            {ev.detail[locale]}
                          </span>
                        </div>
                      </div>
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      <TwcTag
                        tone={ev.kind === "sub" ? "sub" : ev.kind === "raid" ? "vip" : "neutral"}
                      >
                        {ev.meta}
                      </TwcTag>
                      <span
                        style={{
                          color: "var(--twc-ink-muted)",
                          fontFamily: "var(--twc-font-mono)",
                        }}
                        className="twc-tabular text-[11px]"
                      >
                        {ev.time}
                      </span>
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
              className="flex flex-wrap items-center justify-between gap-2 border-t pt-2.5 text-[11px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <TwcIcon icon={Radio} size="xs" />
                <span>Ingest: ap-east-02 (RTMPS)</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <TwcIcon icon={Zap} size="xs" />
                <span>WebSocket Connected · 18ms</span>
              </span>
            </div>
          </TwcPanel>
        </div>
      </div>
    </div>
  );
}
