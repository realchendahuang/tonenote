import {
  MessageSquareText,
  Pause,
  Play,
  Send,
  Share2,
  UserPlus,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  BILI_VIDEOS,
  BiliBadge,
  BiliButton,
  BiliCard,
  BiliIcon,
  BiliSanlianBar,
  BiliScreenMark,
  BiliThumbArt,
  type BiliDanmakuItem,
} from "../primitives";

const DANMAKU_COLORS = [
  { id: "white", hex: "#ffffff", label: "White" },
  { id: "pink", hex: "#fb7299", label: "Bili Pink" },
  { id: "cyan", hex: "#38c6f8", label: "Bili Cyan" },
  { id: "gold", hex: "#fde047", label: "Gold" },
] as const;

export default function BilibiliDanmakuPlayer({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [videoIdx, setVideoIdx] = React.useState(0);
  const video = BILI_VIDEOS[videoIdx];

  const [playing, setPlaying] = React.useState(true);
  const [muted, setMuted] = React.useState(false);
  const [showDanmaku, setShowDanmaku] = React.useState(true);
  const [quality, setQuality] = React.useState<"1080P60" | "4K">("1080P60");
  const [progress, setProgress] = React.useState(42);
  const [dmColor, setDmColor] = React.useState<string>("#ffffff");
  const [dmDraft, setDmDraft] = React.useState("");
  const [customDanmakus, setCustomDanmakus] = React.useState<Record<string, BiliDanmakuItem[]>>({});

  // Sanlian & Follow states
  const [followed, setFollowed] = React.useState(false);
  const [liked, setLiked] = React.useState(true);
  const [coined, setCoined] = React.useState(false);
  const [starred, setStarred] = React.useState(false);
  const [copiedShare, setCopiedShare] = React.useState(false);

  const danmakuList = React.useMemo(() => {
    const base = video.danmakuSeed.length > 0 ? video.danmakuSeed : BILI_VIDEOS[0].danmakuSeed;
    return [...(customDanmakus[video.id] ?? []), ...base];
  }, [customDanmakus, video]);

  const sendDanmaku = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = dmDraft.trim();
    if (!trimmed) return;
    const item: BiliDanmakuItem = {
      id: `user-${Date.now()}`,
      time: `0${Math.floor(progress / 12)}:${String((progress * 3) % 60).padStart(2, "0")}`,
      text: { zh: trimmed, en: trimmed },
      color: dmColor,
      lane: danmakuList.length % 4,
      durationSec: 9.2,
      delaySec: 0,
      sentAt: isZh ? "刚刚" : "Now",
    };
    setCustomDanmakus((prev) => ({
      ...prev,
      [video.id]: [item, ...(prev[video.id] ?? [])],
    }));
    setDmDraft("");
    if (!showDanmaku) setShowDanmaku(true);
  };

  const triggerTriple = () => {
    const next = !(liked && coined && starred);
    setLiked(next);
    setCoined(next);
    setStarred(next);
  };

  return (
    <div
      className="min-h-full px-4 pt-6 pb-24 sm:px-6"
      style={{
        backgroundColor: "var(--bili-bg-canvas)",
        color: "var(--bili-ink)",
        fontFamily: "var(--bili-font-sans)",
      }}
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Video Headline & UP Attribution Header */}
        <header className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0 flex-1 space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <BiliScreenMark className="h-6 w-6" />
              <BiliBadge tone="pink">{isZh ? video.tag.zh : video.tag.en}</BiliBadge>
              <BiliBadge tone="cyan">
                <span className="font-mono text-[11px]">{video.bvid}</span>
              </BiliBadge>
            </div>
            <h1
              className="text-[20px] font-bold leading-[1.35] sm:text-[22px]"
              style={{ fontFamily: "var(--bili-font-display)" }}
            >
              {isZh ? video.title.zh : video.title.en}
            </h1>
            <div
              className="bili-tabular flex flex-wrap items-center gap-4 text-[12.5px]"
              style={{ color: "var(--bili-ink-muted)" }}
            >
              <span>{isZh ? `播放 ${video.plays}` : `${video.plays} views`}</span>
              <span>
                {isZh ? `弹幕 ${danmakuList.length} 条实时装填` : `${danmakuList.length} live danmaku`}
              </span>
              <span className="font-mono text-[12px]">{video.date}</span>
            </div>
          </div>

          {/* UP Creator Card */}
          <div
            className="flex items-center gap-3 border px-3.5 py-2.5"
            style={{
              borderRadius: "var(--bili-radius-md)",
              backgroundColor: "var(--bili-bg-card)",
              borderColor: "var(--bili-border)",
            }}
          >
            <span
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-bold text-white"
              style={{ backgroundColor: "var(--bili-pink)" }}
            >
              {video.up.slice(0, 1)}
            </span>
            <div className="min-w-0">
              <div className="text-[13.5px] font-semibold">{video.up}</div>
              <div className="bili-tabular text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                {isZh ? `粉丝 ${video.upFollowers}` : `${video.upFollowers} fans`}
              </div>
            </div>
            <BiliButton
              variant={followed ? "outline" : "primary"}
              size="sm"
              onClick={() => setFollowed((v) => !v)}
            >
              <BiliIcon icon={UserPlus} size="xs" />
              <span>{followed ? (isZh ? "已关注" : "Following") : isZh ? "关注" : "Follow"}</span>
            </BiliButton>
          </div>
        </header>

        {/* Main Theater Stage + Right Danmaku List & Playlist */}
        <div className="grid gap-5 lg:grid-cols-[1fr_320px]">
          {/* Left Player Column */}
          <div className="min-w-0 space-y-4">
            <div
              className="overflow-hidden border"
              style={{
                borderRadius: "var(--bili-radius-lg)",
                borderColor: "var(--bili-border)",
                backgroundColor: "var(--bili-bg-card)",
                boxShadow: "var(--bili-shadow-card)",
              }}
            >
              {/* Persistent Dark Cinema Stage with Live Scrolling Danmaku Overlay */}
              <div
                className="relative aspect-[16/10] w-full overflow-hidden select-none"
                style={{ backgroundColor: "var(--bili-bg-player)" }}
              >
                <BiliThumbArt theme={video.theme} className="h-full w-full opacity-90" />

                {/* Live Scrolling Danmaku Tracks */}
                {showDanmaku ? (
                  <div
                    className="pointer-events-none absolute inset-x-0 top-3 bottom-16 overflow-hidden"
                    aria-label={isZh ? "实时弹幕层" : "Live danmaku layer"}
                  >
                    {danmakuList.slice(0, 10).map((dm) => {
                      const topPct = 6 + (dm.lane % 4) * 22;
                      return (
                        <div
                          key={dm.id}
                          className={`bili-danmaku-lane absolute left-0 w-full whitespace-nowrap text-[14px] font-semibold sm:text-[15px] ${
                            playing ? "" : "bili-danmaku-paused"
                          }`}
                          style={{
                            top: `${topPct}%`,
                            color: dm.color,
                            animationDuration: `${dm.durationSec}s`,
                            animationDelay: `${dm.delaySec}s`,
                            textShadow: "0 1px 3px rgba(0, 0, 0, 0.85)",
                          }}
                        >
                          <span>{isZh ? dm.text.zh : dm.text.en}</span>
                        </div>
                      );
                    })}
                  </div>
                ) : null}

                {/* Player Control Bar */}
                <div
                  className="absolute inset-x-0 bottom-0 space-y-2 px-4 pt-8 pb-3 text-white"
                  style={{
                    background:
                      "linear-gradient(180deg, transparent 0%, rgba(11, 12, 14, 0.88) 100%)",
                  }}
                >
                  {/* Interactive Progress Scrubber */}
                  <div className="flex items-center gap-2">
                    <input
                      type="range"
                      min={0}
                      max={100}
                      value={progress}
                      aria-label={isZh ? "播放进度" : "Playback progress"}
                      onChange={(e) => setProgress(Number(e.target.value))}
                      className="h-1.5 flex-1 cursor-pointer accent-[#fb7299]"
                    />
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 text-[12px]">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        aria-label={playing ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
                        onClick={() => setPlaying((p) => !p)}
                        className="bili-control inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-white/15 hover:bg-white/25"
                      >
                        <BiliIcon icon={playing ? Pause : Play} size="sm" />
                      </button>

                      <button
                        type="button"
                        aria-label={muted ? (isZh ? "取消静音" : "Unmute") : isZh ? "静音" : "Mute"}
                        onClick={() => setMuted((m) => !m)}
                        className="bili-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-white/15"
                      >
                        <BiliIcon icon={muted ? VolumeX : Volume2} size="sm" />
                      </button>

                      <span className="bili-tabular font-mono text-[11.5px] text-white/85">
                        0{Math.floor(progress / 12)}:{String((progress * 3) % 60).padStart(2, "0")} /{" "}
                        {video.duration}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setQuality((q) => (q === "1080P60" ? "4K" : "1080P60"))}
                        className="bili-control cursor-pointer px-2 py-0.5 font-mono text-[11px] font-semibold"
                        style={{
                          borderRadius: "var(--bili-radius-xs)",
                          backgroundColor: "rgba(0, 174, 236, 0.28)",
                          color: "#7dd3fc",
                        }}
                      >
                        {quality}
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Iconic Live Danmaku Sending Bar Directly Under Video */}
              <div
                className="flex flex-wrap items-center justify-between gap-3 border-t px-4 py-3"
                style={{
                  borderColor: "var(--bili-border)",
                  backgroundColor: "var(--bili-bg-card)",
                }}
              >
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    role="switch"
                    aria-checked={showDanmaku}
                    onClick={() => setShowDanmaku((v) => !v)}
                    className="bili-control inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-[12px] font-semibold"
                    style={{
                      borderRadius: "var(--bili-radius-pill)",
                      backgroundColor: showDanmaku ? "var(--bili-cyan-soft)" : "var(--bili-bg-pill)",
                      color: showDanmaku ? "var(--bili-cyan-ink)" : "var(--bili-ink-muted)",
                      border: `1px solid ${showDanmaku ? "var(--bili-cyan-border)" : "var(--bili-border)"}`,
                    }}
                  >
                    <BiliIcon icon={MessageSquareText} size="xs" />
                    <span>{showDanmaku ? (isZh ? "弹幕开" : "Danmaku ON") : isZh ? "弹幕关" : "Danmaku OFF"}</span>
                  </button>

                  {/* Color Swatch Selector */}
                  <div className="flex items-center gap-1.5" role="group" aria-label="Danmaku color">
                    {DANMAKU_COLORS.map((c) => {
                      const active = dmColor === c.hex;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          aria-label={c.label}
                          aria-pressed={active}
                          onClick={() => setDmColor(c.hex)}
                          className="h-4 w-4 cursor-pointer rounded-full border transition-transform"
                          style={{
                            backgroundColor: c.hex,
                            borderColor: active ? "var(--bili-cyan)" : "var(--bili-border-strong)",
                            transform: active ? "scale(1.2)" : "scale(1)",
                          }}
                        />
                      );
                    })}
                  </div>
                </div>

                <form onSubmit={sendDanmaku} className="flex min-w-[220px] flex-1 items-center gap-2">
                  <div
                    className="bili-ring flex flex-1 items-center px-3"
                    style={{
                      borderRadius: "var(--bili-radius-sm)",
                      backgroundColor: "var(--bili-bg-pill)",
                      border: "1px solid var(--bili-border)",
                    }}
                  >
                    <input
                      type="text"
                      value={dmDraft}
                      onChange={(e) => setDmDraft(e.target.value)}
                      placeholder={isZh ? "发个友善的弹幕见证当下" : "Send a friendly live danmaku…"}
                      className="h-8 min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
                      style={{ color: "var(--bili-ink)" }}
                    />
                  </div>
                  <BiliButton type="submit" variant="cyan" size="sm" disabled={!dmDraft.trim()}>
                    <BiliIcon icon={Send} size="xs" />
                    <span>{isZh ? "发送" : "Send"}</span>
                  </BiliButton>
                </form>
              </div>
            </div>

            {/* Sanlian Action Bar + Video Description */}
            <BiliCard className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex-1">
                  <BiliSanlianBar
                    locale={locale}
                    liked={liked}
                    coined={coined}
                    starred={starred}
                    likeCount={video.likes + (liked ? 1 : 0)}
                    coinCount={video.coins + (coined ? 2 : 0)}
                    starCount={video.stars + (starred ? 1 : 0)}
                    onLike={() => setLiked((v) => !v)}
                    onCoin={() => setCoined((v) => !v)}
                    onStar={() => setStarred((v) => !v)}
                    onTriple={triggerTriple}
                  />
                </div>
                <BiliButton
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    setCopiedShare(true);
                    window.setTimeout(() => setCopiedShare(false), 1800);
                  }}
                >
                  <BiliIcon icon={Share2} size="xs" />
                  <span>{copiedShare ? (isZh ? "已复制 BV 号" : "BV Copied") : isZh ? "分享" : "Share"}</span>
                </BiliButton>
              </div>

              <p
                className="border-t pt-3.5 text-[13.5px] leading-[1.7]"
                style={{ borderColor: "var(--bili-border)", color: "var(--bili-ink-body)" }}
              >
                {isZh ? video.summary.zh : video.summary.en}
              </p>
            </BiliCard>
          </div>

          {/* Right Rail: Live Danmaku List + Up Next Playlist */}
          <aside className="space-y-4">
            <BiliCard className="space-y-3 p-4">
              <div className="flex items-center justify-between">
                <h2 className="text-[14px] font-semibold">
                  {isZh ? "实时弹幕列表" : "Live Danmaku Feed"}
                </h2>
                <BiliBadge tone="cyan">{danmakuList.length}</BiliBadge>
              </div>

              <div className="max-h-[240px] space-y-2 overflow-y-auto pr-1 text-[12px]">
                {danmakuList.map((dm) => (
                  <div
                    key={dm.id}
                    className="bili-fade-in flex items-center justify-between gap-2 px-2 py-1.5"
                    style={{
                      borderRadius: "var(--bili-radius-sm)",
                      backgroundColor: "var(--bili-bg-pill)",
                    }}
                  >
                    <span className="bili-tabular shrink-0 font-mono text-[11px]" style={{ color: "var(--bili-ink-muted)" }}>
                      {dm.time}
                    </span>
                    <span className="min-w-0 flex-1 truncate font-medium" style={{ color: "var(--bili-ink-body)" }}>
                      {isZh ? dm.text.zh : dm.text.en}
                    </span>
                    <span
                      className="h-2 w-2 shrink-0 rounded-full border"
                      style={{ backgroundColor: dm.color, borderColor: "var(--bili-border-strong)" }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
              </div>
            </BiliCard>

            <BiliCard className="space-y-3 p-4">
              <h2 className="text-[14px] font-semibold">
                {isZh ? "接下来播放" : "Up Next"}
              </h2>
              <div className="space-y-2.5">
                {BILI_VIDEOS.slice(0, 4).map((item, idx) => {
                  const active = idx === videoIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        setVideoIdx(idx);
                        setProgress(24);
                      }}
                      className="bili-control flex w-full cursor-pointer items-center gap-2.5 p-1.5 text-left"
                      style={{
                        borderRadius: "var(--bili-radius-md)",
                        backgroundColor: active ? "var(--bili-cyan-soft)" : "transparent",
                        border: `1px solid ${active ? "var(--bili-cyan-border)" : "transparent"}`,
                      }}
                    >
                      <div
                        className="w-24 shrink-0 overflow-hidden"
                        style={{ borderRadius: "var(--bili-radius-sm)" }}
                      >
                        <BiliThumbArt theme={item.theme} duration={item.duration} />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <div
                          className="line-clamp-2 text-[12.5px] font-medium leading-[1.35]"
                          style={{ color: active ? "var(--bili-cyan-ink)" : "var(--bili-ink)" }}
                        >
                          {isZh ? item.title.zh : item.title.en}
                        </div>
                        <div className="text-[11px]" style={{ color: "var(--bili-ink-muted)" }}>
                          {item.up} · {item.plays}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </BiliCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
