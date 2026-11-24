import {
  Bell,
  ChevronRight,
  Clock3,
  Heart,
  Pause,
  Play,
  Radio,
  Search,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  formatTimecode,
  SPOTIFY_WASH_VAR,
  SpotifyAlbumArt,
  SpotifyButton,
  SpotifyEqualizerBars,
  SpotifyIcon,
  SpotifyPillFilter,
  SpotifyPlayOrb,
  SpotifyScrubber,
  SpotifySoundwaveMark,
  type SpotifyLocale,
  type SpotifyMood,
} from "../primitives";

interface FeaturedMix {
  id: string;
  mood: SpotifyMood;
  variant: number;
  category: "music" | "podcasts" | "lossless";
  titleZh: string;
  titleEn: string;
  subtitleZh: string;
  subtitleEn: string;
  curatorZh: string;
  curatorEn: string;
  tracksCount: number;
  durationSec: number;
  leadTrackZh: string;
  leadTrackEn: string;
  artistZh: string;
  artistEn: string;
}

const FEATURED_MIXES: FeaturedMix[] = [
  {
    id: "emerald-synth",
    mood: "emerald",
    variant: 0,
    category: "music",
    titleZh: "午夜合成器电台",
    titleEn: "Midnight Synthwave",
    subtitleZh: "模拟合成器低音线、凌晨雨夜律动与零噪声空间混响",
    subtitleEn: "Analog basslines, late-night rain rhythms, and wide stereo reverb",
    curatorZh: "编辑精选 · 每日更新",
    curatorEn: "Editorial Mix · Updated Daily",
    tracksCount: 42,
    durationSec: 234,
    leadTrackZh: "霓虹港湾 (Analog Mix)",
    leadTrackEn: "Neon Harbor (Analog Mix)",
    artistZh: "林屿声学",
    artistEn: "Linyu Acoustics",
  },
  {
    id: "crimson-velvet",
    mood: "crimson",
    variant: 1,
    category: "music",
    titleZh: "丝绒不插电现场",
    titleEn: "Velvet Unplugged",
    subtitleZh: "近场木吉他扫弦、温暖人声呼吸感与黑胶母带微颗粒",
    subtitleEn: "Close-mic acoustic guitar, warm vocal presence, and vinyl grain",
    curatorZh: "现场录音 · 黑胶企划",
    curatorEn: "Live Sessions · Vinyl Cut",
    tracksCount: 28,
    durationSec: 212,
    leadTrackZh: "红砖酒馆的尾班车",
    leadTrackEn: "Last Train at Redbrick Hall",
    artistZh: "苏禾二重奏",
    artistEn: "Suhe Duo",
  },
  {
    id: "indigo-focus",
    mood: "indigo",
    variant: 2,
    category: "lossless",
    titleZh: "深度专注声场 24-bit",
    titleEn: "Deep Focus Orbit 24-bit",
    subtitleZh: "无歌词极简钢琴与环境电子，为深夜编码与阅读校准心率",
    subtitleEn: "Wordless minimalist piano and ambient electronics for deep flow",
    curatorZh: "无损 FLAC · 专注歌单",
    curatorEn: "Lossless FLAC · Focus Suite",
    tracksCount: 54,
    durationSec: 268,
    leadTrackZh: "静止轨道 · 第 4 号练习曲",
    leadTrackEn: "Geostationary Etude No. 4",
    artistZh: "白夜室内乐团",
    artistEn: "White Night Chamber",
  },
  {
    id: "amber-vinyl",
    mood: "amber",
    variant: 3,
    category: "podcasts",
    titleZh: "黄金时刻爵士与谈话",
    titleEn: "Golden Hour Jazz & Talk",
    subtitleZh: "东京唱片店访谈、暖色调萨克斯独奏与声音设计幕后故事",
    subtitleEn: "Record-shop conversations, warm brass solos, and sound design stories",
    curatorZh: "播客专栏 · 声音纪录片",
    curatorEn: "Podcast Series · Audio Stories",
    tracksCount: 19,
    durationSec: 284,
    leadTrackZh: "EP.18：为什么黑胶的底噪让人放松",
    leadTrackEn: "EP.18: Why Vinyl Warmth Calms the Ear",
    artistZh: "声波档案室",
    artistEn: "Waveform Archive",
  },
];

const SHELF_ALBUMS: {
  id: string;
  mood: SpotifyMood;
  variant: number;
  category: "music" | "podcasts" | "lossless";
  titleZh: string;
  titleEn: string;
  metaZh: string;
  metaEn: string;
}[] = [
  {
    id: "sh-1",
    mood: "emerald",
    variant: 2,
    category: "music",
    titleZh: "城市夜跑 128 BPM",
    titleEn: "City Night Run 128 BPM",
    metaZh: "动感电子 · 36 首",
    metaEn: "Kinetic Electronic · 36 tracks",
  },
  {
    id: "sh-2",
    mood: "crimson",
    variant: 0,
    category: "music",
    titleZh: "独立流行新声雷达",
    titleEn: "Indie Pop Release Radar",
    metaZh: "每周五更新 · 30 首",
    metaEn: "Fresh every Friday · 30 tracks",
  },
  {
    id: "sh-3",
    mood: "indigo",
    variant: 1,
    category: "lossless",
    titleZh: "北欧极简弦乐集",
    titleEn: "Nordic Minimal Strings",
    metaZh: "24-bit 无损 · 22 首",
    metaEn: "24-bit Lossless · 22 tracks",
  },
  {
    id: "sh-4",
    mood: "amber",
    variant: 3,
    category: "podcasts",
    titleZh: "制作人拆解：母带工程",
    titleEn: "Producer Breakdown: Mastering",
    metaZh: "播客 · 14 集",
    metaEn: "Podcast · 14 episodes",
  },
];

export default function SpotifyLanding({ locale = "zh" }: { locale?: SpotifyLocale }) {
  const isZh = locale === "zh";

  const [category, setCategory] = React.useState<"all" | "music" | "podcasts" | "lossless">("all");
  const [activeMixId, setActiveMixId] = React.useState<string>(FEATURED_MIXES[0].id);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [likedIds, setLikedIds] = React.useState<string[]>(["emerald-synth", "indigo-focus"]);
  const [progress, setProgress] = React.useState(86);

  const activeMix = FEATURED_MIXES.find((m) => m.id === activeMixId) ?? FEATURED_MIXES[0];
  const isLiked = likedIds.includes(activeMix.id);

  const filteredShelf =
    category === "all" ? SHELF_ALBUMS : SHELF_ALBUMS.filter((item) => item.category === category);

  const selectMix = (mixId: string, startPlay = true) => {
    if (mixId === activeMixId) {
      setIsPlaying((p) => !p);
    } else {
      setActiveMixId(mixId);
      setProgress(24);
      if (startPlay) setIsPlaying(true);
    }
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg)", color: "var(--spt-ink)" }}
      className="spt-root flex min-h-full flex-col justify-between"
    >
      {/* Dynamic Album-Color Hero Wash Top Stage */}
      <div
        style={{ backgroundImage: SPOTIFY_WASH_VAR[activeMix.mood] }}
        className="spt-hero-wash px-4 pt-4 pb-8 sm:px-8 sm:pt-6"
      >
        <div className="mx-auto max-w-5xl space-y-6">
          {/* Top Navigation Chrome */}
          <header className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <SpotifySoundwaveMark className="h-7 w-7" />
              <span className="spt-display text-base font-extrabold tracking-tight">
                {isZh ? "声场舞台" : "SoundStage"}
              </span>
            </div>

            <div className="flex min-w-0 flex-1 justify-center sm:max-w-xs">
              <div
                style={{
                  backgroundColor: "var(--spt-bg-surface)",
                  borderColor: "var(--spt-border)",
                }}
                className="flex h-9 w-full min-w-0 items-center gap-2 rounded-full border px-3.5 text-xs"
              >
                <SpotifyIcon icon={Search} size="xs" className="text-[var(--spt-ink-muted)]" />
                <span style={{ color: "var(--spt-ink-muted)" }} className="truncate">
                  {isZh ? "搜索歌曲、专辑、播客…" : "What do you want to play?"}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <SpotifyButton variant="chalk" size="xs">
                {isZh ? "探索无损会员" : "Explore Premium"}
              </SpotifyButton>
              <button
                type="button"
                aria-label={isZh ? "新歌通知" : "What's new"}
                style={{
                  backgroundColor: "var(--spt-bg-surface)",
                  color: "var(--spt-ink)",
                  borderColor: "var(--spt-border)",
                }}
                className="spt-interactive inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border"
              >
                <SpotifyIcon icon={Bell} size="xs" />
              </button>
            </div>
          </header>

          {/* Pill Category Filter Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <SpotifyPillFilter
              value={category}
              onChange={setCategory}
              options={[
                { value: "all", label: isZh ? "全部" : "All" },
                { value: "music", label: isZh ? "音乐" : "Music" },
                { value: "podcasts", label: isZh ? "播客" : "Podcasts" },
                { value: "lossless", label: isZh ? "24-bit 无损" : "Lossless" },
              ]}
            />
            <span
              style={{ color: "var(--spt-ink-secondary)" }}
              className="inline-flex items-center gap-1.5 text-xs font-medium"
            >
              <SpotifyIcon icon={Sparkles} size="xs" />
              <span>
                {isZh ? "每日编辑精选 · 24-bit 无损母带" : "Updated daily · 24-bit Lossless Audio"}
              </span>
            </span>
          </div>

          {/* Hero Featured Spotlight Card */}
          <div className="grid items-center gap-6 lg:grid-cols-[200px_1fr]">
            <div className="min-w-0">
              <SpotifyAlbumArt
                mood={activeMix.mood}
                variant={activeMix.variant}
                className="mx-auto h-44 w-44 shadow-2xl sm:h-48 sm:w-48 lg:mx-0"
                rounded="rounded-[10px]"
              />
            </div>

            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{
                    backgroundColor: "var(--spt-pill-bg)",
                    color: "var(--spt-ink)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                >
                  <SpotifyEqualizerBars playing={isPlaying} />
                  <span>{isZh ? activeMix.curatorZh : activeMix.curatorEn}</span>
                </span>
                <span style={{ color: "var(--spt-ink-secondary)" }} className="spt-tabular text-xs">
                  {activeMix.tracksCount} {isZh ? "首曲目" : "tracks"}
                </span>
              </div>

              <h1 className="spt-display text-3xl font-extrabold leading-tight sm:text-5xl">
                {isZh ? activeMix.titleZh : activeMix.titleEn}
              </h1>

              <p
                style={{ color: "var(--spt-ink-secondary)" }}
                className="max-w-2xl text-sm leading-relaxed"
              >
                {isZh ? activeMix.subtitleZh : activeMix.subtitleEn}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <SpotifyPlayOrb
                  size="lg"
                  playing={isPlaying}
                  onClick={() => setIsPlaying((p) => !p)}
                  ariaLabel={
                    isPlaying
                      ? isZh
                        ? "暂停当前歌单"
                        : "Pause playlist"
                      : isZh
                        ? "播放当前歌单"
                        : "Play playlist"
                  }
                />
                <SpotifyButton variant="surface" size="sm" onClick={() => toggleLike(activeMix.id)}>
                  <Heart
                    size={15}
                    strokeWidth={1.8}
                    fill={isLiked ? "var(--spt-green-text)" : "none"}
                    style={{ color: isLiked ? "var(--spt-green-text)" : "currentColor" }}
                    className="shrink-0"
                  />
                  <span>
                    {isLiked ? (isZh ? "已加入音乐库" : "In Library") : isZh ? "收藏歌单" : "Save"}
                  </span>
                </SpotifyButton>
                <SpotifyButton variant="ghost" size="sm">
                  <SpotifyIcon icon={Radio} size="xs" />
                  <span>{isZh ? "开启相似电台" : "Start Radio"}</span>
                </SpotifyButton>
              </div>
            </div>
          </div>

          {/* Quick-Pick Compact 4-Tile Color-Wash Switcher Grid */}
          <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURED_MIXES.map((mix) => {
              const selected = mix.id === activeMix.id;
              return (
                <div
                  key={mix.id}
                  onClick={() => selectMix(mix.id, true)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectMix(mix.id, true);
                    }
                  }}
                  data-playing={selected && isPlaying}
                  style={{
                    backgroundColor: selected ? "var(--spt-bg-highlight)" : "var(--spt-bg-surface)",
                    borderColor: selected ? "var(--spt-green-border)" : "var(--spt-border)",
                  }}
                  className="spt-media-card group flex min-w-0 cursor-pointer items-center justify-between gap-2.5 overflow-hidden rounded-[8px] border pr-3"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <SpotifyAlbumArt
                      mood={mix.mood}
                      variant={mix.variant}
                      className="h-14 w-14"
                      rounded="rounded-none"
                    />
                    <div className="min-w-0 py-1">
                      <div className="truncate text-xs font-bold sm:text-[13px]">
                        {isZh ? mix.titleZh : mix.titleEn}
                      </div>
                      <div
                        style={{
                          color: selected ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                        }}
                        className="mt-0.5 truncate text-[11px] font-medium"
                      >
                        {isZh ? mix.artistZh : mix.artistEn}
                      </div>
                    </div>
                  </div>
                  <div className="spt-card-orb shrink-0">
                    <SpotifyPlayOrb
                      size="sm"
                      playing={selected && isPlaying}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectMix(mix.id, true);
                      }}
                      ariaLabel={isZh ? `播放 ${mix.titleZh}` : `Play ${mix.titleEn}`}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Curated Editorial Shelf Section */}
      <main className="mx-auto w-full max-w-5xl flex-1 space-y-6 px-4 py-6 sm:px-8">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h2 className="spt-display truncate text-xl font-extrabold sm:text-2xl">
              {isZh ? "为你定制的声场精选" : "Made For Your Listening"}
            </h2>
          </div>
          <span
            style={{ color: "var(--spt-ink-muted)" }}
            className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold"
          >
            <span>{isZh ? "查看全部" : "Show all"}</span>
            <SpotifyIcon icon={ChevronRight} size="xs" />
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {filteredShelf.map((item) => {
            const linkedMix = FEATURED_MIXES.find((m) => m.mood === item.mood) ?? FEATURED_MIXES[0];
            const isCardPlaying = activeMix.mood === item.mood && isPlaying;
            return (
              <div
                key={item.id}
                onClick={() => selectMix(linkedMix.id, true)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    selectMix(linkedMix.id, true);
                  }
                }}
                data-playing={isCardPlaying}
                style={{
                  borderColor: "var(--spt-border)",
                  boxShadow: "var(--spt-card-shadow)",
                }}
                className="spt-media-card group min-w-0 cursor-pointer space-y-3 rounded-[10px] border p-3.5"
              >
                <div className="relative overflow-hidden rounded-[8px]">
                  <SpotifyAlbumArt
                    mood={item.mood}
                    variant={item.variant}
                    className="aspect-square h-auto w-full"
                    rounded="rounded-[8px]"
                  />
                  <div className="spt-card-orb absolute right-2.5 bottom-2.5">
                    <SpotifyPlayOrb
                      size="md"
                      playing={isCardPlaying}
                      onClick={(e) => {
                        e.stopPropagation();
                        selectMix(linkedMix.id, true);
                      }}
                      ariaLabel={isZh ? `播放 ${item.titleZh}` : `Play ${item.titleEn}`}
                    />
                  </div>
                </div>

                <div className="min-w-0 space-y-1">
                  <div className="truncate text-sm font-bold">
                    {isZh ? item.titleZh : item.titleEn}
                  </div>
                  <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-xs">
                    {isZh ? item.metaZh : item.metaEn}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Up Next Playable Tracklist Strip */}
        <section
          style={{
            backgroundColor: "var(--spt-bg-surface)",
            borderColor: "var(--spt-border)",
          }}
          className="overflow-hidden rounded-[12px] border"
        >
          <div
            style={{ borderColor: "var(--spt-border)" }}
            className="flex items-center justify-between gap-2 border-b px-4 py-3"
          >
            <div className="flex items-center gap-2">
              <span className="spt-display text-sm font-extrabold">
                {isZh ? "接下来播放" : "Up Next in Your Queue"}
              </span>
              <span
                style={{
                  backgroundColor: "var(--spt-green-soft)",
                  color: "var(--spt-green-text)",
                }}
                className="rounded-full px-2 py-0.5 text-[10px] font-bold"
              >
                FLAC · 1411 kbps
              </span>
            </div>
            <span
              style={{ color: "var(--spt-ink-muted)" }}
              className="inline-flex items-center gap-1 text-[11px]"
            >
              <SpotifyIcon icon={Clock3} size="xs" />
              <span>{isZh ? "点击切歌" : "Click to play"}</span>
            </span>
          </div>

          <div className="divide-y divide-[var(--spt-border)]">
            {FEATURED_MIXES.map((mix, idx) => {
              const isCurrent = mix.id === activeMix.id;
              const mixLiked = likedIds.includes(mix.id);
              return (
                <div
                  key={`queue-${mix.id}`}
                  role="button"
                  tabIndex={0}
                  onClick={() => selectMix(mix.id, true)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      selectMix(mix.id, true);
                    }
                  }}
                  style={{
                    backgroundColor: isCurrent ? "var(--spt-bg-highlight)" : "transparent",
                  }}
                  className="flex cursor-pointer items-center justify-between gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--spt-bg-hover)]"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span
                      style={{
                        color: isCurrent ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                      }}
                      className="spt-tabular flex w-5 shrink-0 items-center justify-center text-xs font-bold"
                    >
                      {isCurrent && isPlaying ? <SpotifyEqualizerBars playing /> : idx + 1}
                    </span>
                    <SpotifyAlbumArt
                      mood={mix.mood}
                      variant={mix.variant}
                      className="h-9 w-9 shrink-0"
                      rounded="rounded-[5px]"
                    />
                    <div className="min-w-0">
                      <div
                        style={{
                          color: isCurrent ? "var(--spt-green-text)" : "var(--spt-ink)",
                        }}
                        className="truncate text-xs font-bold sm:text-[13px]"
                      >
                        {isZh ? mix.leadTrackZh : mix.leadTrackEn}
                      </div>
                      <div
                        style={{ color: "var(--spt-ink-muted)" }}
                        className="truncate text-[11px]"
                      >
                        {isZh ? mix.artistZh : mix.artistEn} · {isZh ? mix.titleZh : mix.titleEn}
                      </div>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <button
                      type="button"
                      aria-label={isZh ? "收藏曲目" : "Save track"}
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleLike(mix.id);
                      }}
                      className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--spt-bg-surface)]"
                    >
                      <Heart
                        size={14}
                        strokeWidth={1.8}
                        fill={mixLiked ? "var(--spt-green-text)" : "none"}
                        style={{
                          color: mixLiked ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                        }}
                      />
                    </button>
                    <span
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="spt-tabular w-10 text-right text-xs"
                    >
                      {formatTimecode(mix.durationSec)}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </main>

      {/* Persistent Bottom Now Playing Mini Transport Dock */}
      <footer
        style={{
          backgroundColor: "var(--spt-transport-bg)",
          borderColor: "var(--spt-border)",
        }}
        className="border-t px-4 py-3 sm:px-8"
      >
        <div className="mx-auto grid max-w-5xl items-center gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1.2fr)_auto]">
          <div className="flex min-w-0 items-center gap-3">
            <SpotifyAlbumArt
              mood={activeMix.mood}
              variant={activeMix.variant}
              className="h-11 w-11"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span className="truncate text-xs font-bold sm:text-sm">
                  {isZh ? activeMix.leadTrackZh : activeMix.leadTrackEn}
                </span>
                <SpotifyEqualizerBars playing={isPlaying} />
              </div>
              <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-[11px]">
                {isZh ? activeMix.artistZh : activeMix.artistEn}
              </div>
            </div>
          </div>

          <div className="flex min-w-0 items-center gap-2.5">
            <span style={{ color: "var(--spt-ink-muted)" }} className="spt-tabular text-[11px]">
              {formatTimecode(progress)}
            </span>
            <SpotifyScrubber
              value={progress}
              max={activeMix.durationSec}
              onChange={setProgress}
              accentGreen={isPlaying}
              ariaLabel={isZh ? "底栏播放进度" : "Now playing scrubber"}
            />
            <span style={{ color: "var(--spt-ink-muted)" }} className="spt-tabular text-[11px]">
              {formatTimecode(activeMix.durationSec)}
            </span>
          </div>

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => toggleLike(activeMix.id)}
              aria-label={isZh ? "收藏当前曲目" : "Save active track"}
              className="spt-interactive inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-[var(--spt-bg-hover)]"
            >
              <Heart
                size={16}
                strokeWidth={1.8}
                fill={isLiked ? "var(--spt-green-text)" : "none"}
                style={{ color: isLiked ? "var(--spt-green-text)" : "var(--spt-ink-muted)" }}
              />
            </button>
            <SpotifyButton variant="green" size="xs" onClick={() => setIsPlaying((p) => !p)}>
              <SpotifyIcon icon={isPlaying ? Pause : Play} size="xs" />
              <span>{isPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}</span>
            </SpotifyButton>
          </div>
        </div>
      </footer>
    </div>
  );
}
