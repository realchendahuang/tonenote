import {
  Calendar,
  Camera,
  Check,
  Newspaper,
  Scissors,
  Share2,
  Sparkles,
  Trophy,
} from "lucide-react";
import * as React from "react";
import { NswActionLegend, NswAlert, NswBadge, NswButton, NswCard, NswIcon } from "../primitives";

interface NewsPost {
  id: string;
  channel: { zh: string; en: string };
  tone: "aqua" | "crimson" | "success";
  date: string;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
  reward: { zh: string; en: string };
}

const NEWS_FEED: NewsPost[] = [
  {
    id: "lantern-festival",
    channel: { zh: "微风岛官方频道", en: "Breeze Island Channel" },
    tone: "aqua",
    date: "2026-11-20",
    title: {
      zh: "秋夜纸灯节开启：领取免费海港风铃配方",
      en: "Autumn Lantern Night: Claim Free Harbor Windchime Blueprint",
    },
    body: {
      zh: "从本新闻页面直接启动《微风岛物语 DX》，即可在广场邮筒领取限定季节灯笼挂饰与双人茶席地毯。",
      en: "Launch Breeze Island DX directly from this news bulletin to receive the seasonal lantern set and co-op tea rug in your town mailbox.",
    },
    reward: { zh: "附赠游戏内道具", en: "Includes In-Game Gift" },
  },
  {
    id: "prism-cup",
    channel: { zh: "棱镜极速赛事组", en: "Prism Circuit Cup" },
    tone: "crimson",
    date: "2026-11-18",
    title: {
      zh: "周末 48 小时双轨漂移锦标赛报名开启",
      en: "48-Hour Twin-Rail Drift Cup Registration Open",
    },
    body: {
      zh: "支持双人分屏参赛！完成 12 场线上赛道即可解锁霓虹水蓝与绯红复古车身涂装。",
      en: "2-player split-screen supported! Finish 12 online races to unlock retro Aqua & Crimson kart decals.",
    },
    reward: { zh: "限定涂装奖励", en: "Exclusive Decal Reward" },
  },
  {
    id: "os-192",
    channel: { zh: "系统更新公告", en: "Kibō OS Updates" },
    tone: "success",
    date: "2026-11-12",
    title: {
      zh: "系统 Ver. 19.2.0 提升相册 Wi-Fi 手机快传速度",
      en: "System Ver. 19.2.0 Accelerates Album Phone Transfer",
    },
    body: {
      zh: "现在可一次性勾选最多 20 张游戏截图或 30 秒回放短片，通过局域网二维码直传至手机相册。",
      en: "Select up to 20 captures or 30-second video clips at once and beam them directly to your phone over local Wi-Fi.",
    },
    reward: { zh: "已安装最新系统", en: "Installed on Console" },
  },
];

interface CaptureShot {
  id: string;
  game: { zh: string; en: string };
  caption: { zh: string; en: string };
  kind: "photo" | "clip";
  timestamp: string;
  resolution: string;
}

const CAPTURES: CaptureShot[] = [
  {
    id: "cap-01",
    game: { zh: "微风岛物语 DX", en: "Breeze Island DX" },
    caption: { zh: "落日灯塔下的 4 人烟花合影", en: "4-Player Sunset Lighthouse Fireworks" },
    kind: "photo",
    timestamp: "2026-11-21 20:14",
    resolution: "1280×720 PNG",
  },
  {
    id: "cap-02",
    game: { zh: "棱镜卡丁车 极速版", en: "Prism Kart Turbo" },
    caption: { zh: "最后一弯 0.02 秒逆转冲线回放", en: "0.02s Final-Corner Photo Finish Clip" },
    kind: "clip",
    timestamp: "2026-11-19 18:45",
    resolution: "30s · 60fps MP4",
  },
  {
    id: "cap-03",
    game: { zh: "星光厨房大作战", en: "Starlight Kitchen Co-op" },
    caption: { zh: "漂浮列车无失误三星通关瞬间", en: "Zero-Error 3-Star Sky Train Clear" },
    kind: "photo",
    timestamp: "2026-11-15 21:08",
    resolution: "1280×720 PNG",
  },
];

export default function NintendoSwitchNewsAndAlbum({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedNewsId, setSelectedNewsId] = React.useState(NEWS_FEED[0].id);
  const [selectedCapId, setSelectedCapId] = React.useState(CAPTURES[0].id);
  const [trimmedIds, setTrimmedIds] = React.useState<string[]>([]);
  const [sharedToast, setSharedToast] = React.useState(false);

  const activeNews = NEWS_FEED.find((n) => n.id === selectedNewsId) ?? NEWS_FEED[0];
  const activeCapture = CAPTURES.find((c) => c.id === selectedCapId) ?? CAPTURES[0];

  const handleTrim = () => {
    setTrimmedIds((prev) => (prev.includes(activeCapture.id) ? prev : [...prev, activeCapture.id]));
  };

  return (
    <div
      style={{
        backgroundColor: "var(--nsw-bg)",
        color: "var(--nsw-ink)",
        fontFamily: "var(--nsw-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top News & Album Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: "var(--nsw-aqua)",
                color: "var(--nsw-ink-on-aqua)",
                borderRadius: "var(--nsw-radius-tile)",
              }}
              className="flex h-10 w-10 items-center justify-center"
            >
              <NswIcon icon={Newspaper} size="md" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[20px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
                {isZh ? "游戏新闻频道与截图相册" : "Console News Channel & Capture Album"}
              </h1>
              <div style={{ color: "var(--nsw-ink-muted)" }} className="text-[12px] font-semibold">
                {isZh
                  ? "直领频道道具 · 30 秒回放剪辑与局域网手机快传"
                  : "Claim channel gifts · 30s clip trimming & local phone sharing"}
              </div>
            </div>
          </div>

          <NswBadge tone="crimson">
            <NswIcon icon={Trophy} size="xs" />
            {isZh ? "本周 2 场联机赛事" : "2 Weekend Cups Live"}
          </NswBadge>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Subscribed News Feed + Reader */}
          <div className="space-y-4 lg:col-span-7">
            <NswCard
              title={isZh ? "已订阅游戏频道" : "Subscribed News Channels"}
              subtitle={
                isZh ? "选择任意公告查看详情并领取福利" : "Select a bulletin to inspect full notes"
              }
              bodyClassName="p-3 space-y-2"
            >
              {NEWS_FEED.map((post) => {
                const active = post.id === activeNews.id;
                return (
                  <button
                    key={post.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedNewsId(post.id)}
                    style={{
                      backgroundColor: active ? "var(--nsw-aqua-soft)" : "var(--nsw-surface)",
                      borderColor: active ? "var(--nsw-border-focus)" : "var(--nsw-border)",
                      borderRadius: "var(--nsw-radius-md)",
                    }}
                    className="nsw-btn-motion nsw-focus-ring flex w-full cursor-pointer flex-col gap-1.5 border-2 p-3 text-left"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <NswBadge tone={post.tone}>
                        {isZh ? post.channel.zh : post.channel.en}
                      </NswBadge>
                      <span
                        style={{
                          color: "var(--nsw-ink-muted)",
                          fontFamily: "var(--nsw-font-mono)",
                        }}
                        className="text-[11px] font-semibold"
                      >
                        {post.date}
                      </span>
                    </div>
                    <div className="text-[14px] font-extrabold">
                      {isZh ? post.title.zh : post.title.en}
                    </div>
                  </button>
                );
              })}
            </NswCard>

            {/* Full News Bulletin Card */}
            <NswCard
              title={isZh ? activeNews.title.zh : activeNews.title.en}
              subtitle={`${isZh ? activeNews.channel.zh : activeNews.channel.en} · ${activeNews.date}`}
              action={
                <NswBadge tone={activeNews.tone}>
                  <NswIcon icon={Sparkles} size="xs" />
                  {isZh ? activeNews.reward.zh : activeNews.reward.en}
                </NswBadge>
              }
            >
              <p
                style={{ color: "var(--nsw-ink-secondary)" }}
                className="text-[13.5px] leading-[1.65] font-medium"
              >
                {isZh ? activeNews.body.zh : activeNews.body.en}
              </p>
            </NswCard>
          </div>

          {/* Right: Interactive Capture Album Inspector */}
          <div className="space-y-4 lg:col-span-5">
            <NswCard
              title={isZh ? "掌机相册检视器" : "Capture Album Inspector"}
              subtitle={activeCapture.timestamp}
              action={
                <NswBadge tone={activeCapture.kind === "clip" ? "crimson" : "aqua"} mono>
                  {activeCapture.resolution}
                </NswBadge>
              }
            >
              <div className="space-y-4">
                {/* Tactile Preview Frame */}
                <div
                  style={{
                    backgroundColor: "var(--nsw-aqua-soft)",
                    borderColor: "var(--nsw-border-focus)",
                    borderRadius: "var(--nsw-radius-tile)",
                  }}
                  className="nsw-aqua-cursor flex aspect-[16/10] flex-col justify-between border-2 p-4"
                >
                  <div className="flex items-center justify-between gap-2">
                    <NswBadge tone="neutral">
                      <NswIcon icon={Camera} size="xs" />
                      {isZh ? activeCapture.game.zh : activeCapture.game.en}
                    </NswBadge>
                    {trimmedIds.includes(activeCapture.id) && (
                      <NswBadge tone="success">
                        <NswIcon icon={Check} size="xs" />
                        {isZh ? "已剪辑" : "Trimmed"}
                      </NswBadge>
                    )}
                  </div>
                  <div className="text-[15px] leading-snug font-extrabold">
                    {isZh ? activeCapture.caption.zh : activeCapture.caption.en}
                  </div>
                </div>

                {/* Thumbnail Strip */}
                <div className="grid grid-cols-3 gap-2">
                  {CAPTURES.map((shot) => {
                    const active = shot.id === activeCapture.id;
                    return (
                      <button
                        key={shot.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setSelectedCapId(shot.id);
                          setSharedToast(false);
                        }}
                        style={{
                          backgroundColor: active
                            ? "var(--nsw-aqua-soft)"
                            : "var(--nsw-surface-elevated)",
                          borderColor: active ? "var(--nsw-border-focus)" : "var(--nsw-border)",
                          borderRadius: "var(--nsw-radius-md)",
                        }}
                        className="nsw-btn-motion nsw-focus-ring cursor-pointer border-2 p-2 text-left"
                      >
                        <div className="truncate text-[11px] font-extrabold">
                          {isZh ? shot.game.zh : shot.game.en}
                        </div>
                        <div
                          style={{
                            color: "var(--nsw-ink-muted)",
                            fontFamily: "var(--nsw-font-mono)",
                          }}
                          className="mt-0.5 text-[10px] font-bold uppercase"
                        >
                          {shot.kind}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-wrap gap-2">
                  <NswButton variant="aqua" size="sm" onClick={handleTrim}>
                    <NswIcon icon={Scissors} size="xs" />
                    {isZh ? "快速裁剪" : "Quick Trim"}
                  </NswButton>
                  <NswButton variant="crimson" size="sm" onClick={() => setSharedToast(true)}>
                    <NswIcon icon={Share2} size="xs" />
                    {isZh ? "发送至手机" : "Send to Phone"}
                  </NswButton>
                </div>

                {sharedToast && (
                  <div className="nsw-tile-in">
                    <NswAlert
                      tone="success"
                      title={isZh ? "局域网快传通道已就绪" : "Local Wi-Fi Transfer Ready"}
                    >
                      {isZh
                        ? `已为《${activeCapture.game.zh}》截图生成一次性 5 GHz 直连通道，扫码即可保存原图。`
                        : `Generated a local 5 GHz transfer link for ${activeCapture.game.en}. Scan to download full quality.`}
                    </NswAlert>
                  </div>
                )}
              </div>
            </NswCard>
          </div>

          {/* Bottom: Upcoming Event & Patch Schedule Table */}
          <NswCard
            className="lg:col-span-12"
            title={isZh ? "近期赛事与免费内容更新日程" : "Upcoming Co-op Events & Patch Schedule"}
            action={
              <NswBadge tone="aqua">
                <NswIcon icon={Calendar} size="xs" />
                2026 Q4
              </NswBadge>
            }
            bodyClassName="p-0"
          >
            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-left text-[12.5px]">
                <thead>
                  <tr
                    style={{
                      backgroundColor: "var(--nsw-surface-elevated)",
                      color: "var(--nsw-ink-muted)",
                      fontFamily: "var(--nsw-font-mono)",
                    }}
                    className="text-[10.5px] uppercase"
                  >
                    <th className="px-4 py-2.5 font-bold">{isZh ? "日期" : "DATE"}</th>
                    <th className="px-4 py-2.5 font-bold">{isZh ? "软件" : "SOFTWARE"}</th>
                    <th className="px-4 py-2.5 font-bold">
                      {isZh ? "活动/补丁内容" : "EVENT / PATCH"}
                    </th>
                    <th className="px-4 py-2.5 text-right font-bold">{isZh ? "类型" : "TYPE"}</th>
                  </tr>
                </thead>
                <tbody className="divide-y" style={{ borderColor: "var(--nsw-divider)" }}>
                  {[
                    {
                      date: "2026-11-28",
                      game: isZh ? "棱镜卡丁车 极速版" : "Prism Kart Turbo",
                      desc: isZh ? "冬日雪原 4 条新赛道免费更新" : "4 Free Frost Ridge Tracks",
                      tone: "crimson" as const,
                      tag: isZh ? "赛事" : "CUP",
                    },
                    {
                      date: "2026-12-05",
                      game: isZh ? "微风岛物语 DX" : "Breeze Island DX",
                      desc: isZh
                        ? " Ver. 2.2.0 冬季温泉家具包"
                        : "Ver. 2.2.0 Winter Hot-Spring Pack",
                      tone: "aqua" as const,
                      tag: isZh ? "免费更新" : "UPDATE",
                    },
                    {
                      date: "2026-12-12",
                      game: isZh ? "星光厨房大作战" : "Starlight Kitchen Co-op",
                      desc: isZh ? "4 人同屏限时蛋糕挑战赛" : "4-Player Holiday Pastry Challenge",
                      tone: "warning" as const,
                      tag: isZh ? "派对" : "CO-OP",
                    },
                  ].map((row) => (
                    <tr key={row.date} style={{ borderColor: "var(--nsw-divider)" }}>
                      <td
                        style={{
                          fontFamily: "var(--nsw-font-mono)",
                          color: "var(--nsw-ink-muted)",
                        }}
                        className="nsw-tabular px-4 py-2.5 font-bold whitespace-nowrap"
                      >
                        {row.date}
                      </td>
                      <td className="px-4 py-2.5 font-extrabold whitespace-nowrap">{row.game}</td>
                      <td
                        style={{ color: "var(--nsw-ink-secondary)" }}
                        className="px-4 py-2.5 font-semibold whitespace-nowrap"
                      >
                        {row.desc}
                      </td>
                      <td className="px-4 py-2.5 text-right whitespace-nowrap">
                        <NswBadge tone={row.tone}>{row.tag}</NswBadge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </NswCard>
        </div>

        <NswActionLegend
          leftNote="NEWS & ALBUM · 128 CAPTURES"
          items={[
            { keyCap: "Y", label: isZh ? "发送手机" : "Send" },
            { keyCap: "B", label: isZh ? "返回桌面" : "HOME" },
            { keyCap: "A", label: isZh ? "查看详情" : "Read" },
          ]}
        />
      </div>
    </div>
  );
}
