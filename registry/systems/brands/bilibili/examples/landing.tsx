import {
  ChevronLeft,
  ChevronRight,
  Clock,
  Flame,
  RefreshCw,
  Search,
  Upload,
} from "lucide-react";
import * as React from "react";
import {
  BILI_CHANNELS,
  BILI_VIDEOS,
  BiliBadge,
  BiliButton,
  BiliChannelChip,
  BiliIcon,
  BiliScreenMark,
  BiliThumbArt,
} from "../primitives";

export default function BilibiliHomeLanding({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeChannel, setActiveChannel] = React.useState<string>("all");
  const [query, setQuery] = React.useState("");
  const [heroSlide, setHeroSlide] = React.useState(0);
  const [offset, setOffset] = React.useState(0);
  const [watchLater, setWatchLater] = React.useState<Record<string, boolean>>({});

  const featuredVideos = BILI_VIDEOS.slice(0, 3);
  const activeHero = featuredVideos[heroSlide];

  const filteredVideos = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = BILI_VIDEOS.filter((v) => {
      const chMatch = activeChannel === "all" || v.channel === activeChannel;
      if (!chMatch) return false;
      if (!q) return true;
      const hay = `${v.title.zh} ${v.title.en} ${v.up} ${v.tag.zh} ${v.tag.en}`.toLowerCase();
      return hay.includes(q);
    });
    if (offset === 0 || list.length <= 1) return list;
    const shift = offset % list.length;
    return [...list.slice(shift), ...list.slice(0, shift)];
  }, [activeChannel, query, offset]);

  return (
    <div
      className="min-h-full pb-24"
      style={{
        backgroundColor: "var(--bili-bg-canvas)",
        color: "var(--bili-ink)",
        fontFamily: "var(--bili-font-sans)",
      }}
    >
      <header
        className="sticky top-0 z-20 border-b px-4 py-3 sm:px-6"
        style={{
          backgroundColor: "var(--bili-bg-card)",
          borderColor: "var(--bili-border)",
        }}
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-5">
            <div className="flex items-center gap-2">
              <BiliScreenMark className="h-7 w-7" />
              <span
                className="text-[18px] font-bold tracking-[-0.02em]"
                style={{ fontFamily: "var(--bili-font-display)" }}
              >
                bilibili
              </span>
            </div>

            <nav className="hidden items-center gap-4 text-[13.5px] font-medium md:flex">
              {(isZh
                ? ["首页", "番剧", "直播", "游戏中心", "创作中心"]
                : ["Home", "Anime", "Live", "Games", "Studio"]
              ).map((label, idx) => (
                <span
                  key={label}
                  style={{
                    color: idx === 0 ? "var(--bili-primary-text)" : "var(--bili-ink-secondary)",
                  }}
                >
                  {label}
                </span>
              ))}
            </nav>
          </div>

          <div className="flex flex-1 items-center justify-end gap-2.5 sm:max-w-md">
            <div
              className="bili-ring flex h-9 flex-1 items-center gap-2 px-3"
              style={{
                borderRadius: "var(--bili-radius-md)",
                backgroundColor: "var(--bili-bg-pill)",
                border: "1px solid var(--bili-border)",
              }}
            >
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "搜索 RISC-V、国创、新番拉片" : "Search RISC-V, anime, indie dev"}
                className="min-w-0 flex-1 bg-transparent text-[13px] focus:outline-none"
                style={{ color: "var(--bili-ink)" }}
              />
              <span style={{ color: "var(--bili-ink-muted)" }}>
                <BiliIcon icon={Search} size="sm" />
              </span>
            </div>

            <BiliButton variant="primary" size="sm">
              <BiliIcon icon={Upload} size="xs" />
              <span>{isZh ? "投稿" : "Upload"}</span>
            </BiliButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 pt-5 sm:px-6">
        <section
          className="flex flex-wrap items-center justify-between gap-3 border p-3.5"
          style={{
            borderRadius: "var(--bili-radius-lg)",
            backgroundColor: "var(--bili-bg-card)",
            borderColor: "var(--bili-border)",
          }}
        >
          <div className="flex flex-wrap items-center gap-2">
            {BILI_CHANNELS.map((ch) => (
              <BiliChannelChip
                key={ch.id}
                active={activeChannel === ch.id}
                onClick={() => setActiveChannel(ch.id)}
              >
                {isZh ? ch.zh : ch.en}
              </BiliChannelChip>
            ))}
          </div>

          <BiliButton variant="outline" size="sm" onClick={() => setOffset((n) => n + 2)}>
            <BiliIcon icon={RefreshCw} size="xs" />
            <span>{isZh ? "换一换" : "Refresh"}</span>
          </BiliButton>
        </section>

        <section className="grid gap-4 lg:grid-cols-[1.15fr_1fr]">
          <div
            className="flex flex-col justify-between overflow-hidden border"
            style={{
              borderRadius: "var(--bili-radius-lg)",
              backgroundColor: "var(--bili-bg-card)",
              borderColor: "var(--bili-border)",
              boxShadow: "var(--bili-shadow-card)",
            }}
          >
            <div className="relative">
              <BiliThumbArt
                theme={activeHero.theme}
                plays={activeHero.plays}
                danmakus={activeHero.danmakus}
                duration={activeHero.duration}
                tag={isZh ? activeHero.tag.zh : activeHero.tag.en}
              />
              <div className="absolute top-2.5 right-2.5 flex items-center gap-1.5">
                <button
                  type="button"
                  aria-label={isZh ? "上一推荐" : "Previous featured"}
                  onClick={() => setHeroSlide((s) => (s - 1 + featuredVideos.length) % featuredVideos.length)}
                  className="bili-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px]"
                  style={{ backgroundColor: "rgba(18,19,22,0.58)", color: "#ffffff" }}
                >
                  <BiliIcon icon={ChevronLeft} size="xs" />
                </button>
                <button
                  type="button"
                  aria-label={isZh ? "下一推荐" : "Next featured"}
                  onClick={() => setHeroSlide((s) => (s + 1) % featuredVideos.length)}
                  className="bili-control inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px]"
                  style={{ backgroundColor: "rgba(18,19,22,0.58)", color: "#ffffff" }}
                >
                  <BiliIcon icon={ChevronRight} size="xs" />
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between gap-3 p-4">
              <div className="min-w-0 space-y-1">
                <div className="flex items-center gap-2">
                  <BiliBadge tone="pink">
                    <BiliIcon icon={Flame} size="xs" />
                    <span>{isZh ? "热门精选" : "Spotlight"}</span>
                  </BiliBadge>
                  <span className="text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
                    {activeHero.up}
                  </span>
                </div>
                <h2
                  className="line-clamp-1 text-[16px] font-semibold"
                  style={{ fontFamily: "var(--bili-font-display)" }}
                >
                  {isZh ? activeHero.title.zh : activeHero.title.en}
                </h2>
              </div>

              <div className="flex shrink-0 items-center gap-1.5">
                {featuredVideos.map((v, idx) => (
                  <button
                    key={v.id}
                    type="button"
                    aria-label={`Banner ${idx + 1}`}
                    onClick={() => setHeroSlide(idx)}
                    className="h-2 cursor-pointer rounded-full transition-all"
                    style={{
                      width: idx === heroSlide ? "18px" : "8px",
                      backgroundColor: idx === heroSlide ? "var(--bili-pink)" : "var(--bili-border-strong)",
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            {BILI_VIDEOS.slice(3, 7).map((video) => (
              <article
                key={video.id}
                className="bili-card-hover flex flex-col justify-between overflow-hidden border"
                style={{
                  borderRadius: "var(--bili-radius-md)",
                  backgroundColor: "var(--bili-bg-card)",
                  borderColor: "var(--bili-border)",
                }}
              >
                <BiliThumbArt
                  theme={video.theme}
                  plays={video.plays}
                  danmakus={video.danmakus}
                  duration={video.duration}
                />
                <div className="space-y-1.5 p-2.5">
                  <h3 className="line-clamp-2 text-[13px] font-medium leading-[1.4]">
                    {isZh ? video.title.zh : video.title.en}
                  </h3>
                  <div className="flex items-center gap-1.5 text-[11.5px]" style={{ color: "var(--bili-ink-muted)" }}>
                    <span
                      className="px-1 text-[9.5px] font-semibold"
                      style={{
                        borderRadius: "var(--bili-radius-xs)",
                        border: "1px solid var(--bili-border-strong)",
                      }}
                    >
                      UP
                    </span>
                    <span className="truncate">{video.up}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="space-y-3.5">
          <div className="flex items-center justify-between gap-2">
            <h2
              className="text-[16px] font-semibold"
              style={{ fontFamily: "var(--bili-font-display)" }}
            >
              {isZh ? "为你推荐 · 16:10 视频流" : "Recommended Videos"}
            </h2>
            <span className="bili-tabular text-[12px]" style={{ color: "var(--bili-ink-muted)" }}>
              {isZh ? `共 ${filteredVideos.length} 条精选投稿` : `${filteredVideos.length} videos`}
            </span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {filteredVideos.map((video) => {
              const saved = Boolean(watchLater[video.id]);
              return (
                <article
                  key={video.id}
                  className="bili-card-hover flex flex-col justify-between overflow-hidden border"
                  style={{
                    borderRadius: "var(--bili-radius-md)",
                    backgroundColor: "var(--bili-bg-card)",
                    borderColor: "var(--bili-border)",
                  }}
                >
                  <div className="relative">
                    <BiliThumbArt
                      theme={video.theme}
                      plays={video.plays}
                      danmakus={video.danmakus}
                      duration={video.duration}
                      tag={isZh ? video.tag.zh : video.tag.en}
                    />
                    <button
                      type="button"
                      aria-pressed={saved}
                      aria-label={isZh ? "稍后再看" : "Watch later"}
                      onClick={() =>
                        setWatchLater((prev) => ({ ...prev, [video.id]: !prev[video.id] }))
                      }
                      className="bili-control absolute top-2 right-2 inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[6px]"
                      style={{
                        backgroundColor: saved ? "var(--bili-cyan)" : "rgba(18, 19, 22, 0.58)",
                        color: "#ffffff",
                      }}
                    >
                      <BiliIcon icon={Clock} size="xs" />
                    </button>
                  </div>

                  <div className="flex flex-1 flex-col justify-between space-y-2.5 p-3">
                    <h3 className="line-clamp-2 text-[14px] font-medium leading-[1.45]">
                      {isZh ? video.title.zh : video.title.en}
                    </h3>
                    <div
                      className="flex items-center justify-between gap-2 text-[12px]"
                      style={{ color: "var(--bili-ink-muted)" }}
                    >
                      <div className="flex min-w-0 items-center gap-1.5">
                        <span
                          className="shrink-0 px-1 text-[9.5px] font-semibold"
                          style={{
                            borderRadius: "var(--bili-radius-xs)",
                            border: "1px solid var(--bili-border-strong)",
                          }}
                        >
                          UP
                        </span>
                        <span className="truncate">{video.up}</span>
                      </div>
                      <span className="bili-tabular shrink-0 font-mono text-[11px]">{video.date.slice(5)}</span>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
