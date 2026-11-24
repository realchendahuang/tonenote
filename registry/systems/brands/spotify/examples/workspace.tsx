import {
  Clock3,
  Heart,
  Library,
  ListMusic,
  Mic2,
  Plus,
  Repeat,
  Search,
  Shuffle,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from "lucide-react";
import * as React from "react";
import {
  formatTimecode,
  SPOTIFY_WASH_VAR,
  SpotifyAlbumArt,
  SpotifyButton,
  SpotifyEqualizerBars,
  SpotifyIcon,
  SpotifyPlayOrb,
  SpotifyScrubber,
  SpotifySoundwaveMark,
  type SpotifyLocale,
  type SpotifyMood,
} from "../primitives";

interface TrackItem {
  id: string;
  titleZh: string;
  titleEn: string;
  artistZh: string;
  artistEn: string;
  albumZh: string;
  albumEn: string;
  plays: string;
  durationSec: number;
  bpm: number;
  lossless?: boolean;
}

interface PlaylistCollection {
  id: string;
  mood: SpotifyMood;
  variant: number;
  nameZh: string;
  nameEn: string;
  descZh: string;
  descEn: string;
  ownerZh: string;
  ownerEn: string;
  likes: string;
  tracks: TrackItem[];
}

const PLAYLISTS: PlaylistCollection[] = [
  {
    id: "pl-synth",
    mood: "emerald",
    variant: 0,
    nameZh: "午夜合成器 · 24-bit",
    nameEn: "Midnight Synthwave · 24-bit",
    descZh: "柔和模拟脉冲、宽声场合成器与城市雨夜底噪，适合深夜独处与沉浸工作。",
    descEn: "Warm analog pulses, wide stereo pads, and late-night city ambience.",
    ownerZh: "声场编辑部",
    ownerEn: "SoundStage Editorial",
    likes: "184,920",
    tracks: [
      {
        id: "t1",
        titleZh: "霓虹港湾 (Analog Mix)",
        titleEn: "Neon Harbor (Analog Mix)",
        artistZh: "林屿声学",
        artistEn: "Linyu Acoustics",
        albumZh: "夜航坐标",
        albumEn: "Night Coordinates",
        plays: "4,812,300",
        durationSec: 234,
        bpm: 112,
        lossless: true,
      },
      {
        id: "t2",
        titleZh: "玻璃雨幕 02:14",
        titleEn: "Glass Rain 02:14",
        artistZh: "北极星合奏",
        artistEn: "Polaris Ensemble",
        albumZh: "微光磁带",
        albumEn: "Faint Tape",
        plays: "2,940,180",
        durationSec: 208,
        bpm: 106,
        lossless: true,
      },
      {
        id: "t3",
        titleZh: "慢速地铁环线",
        titleEn: "Slow Metro Loop",
        artistZh: "陈默 & Kairo",
        artistEn: "Chen Mo & Kairo",
        albumZh: "地下信号",
        albumEn: "Subterranean Signal",
        plays: "3,128,650",
        durationSec: 249,
        bpm: 118,
      },
      {
        id: "t4",
        titleZh: "翡翠频段 808",
        titleEn: "Emerald Frequency 808",
        artistZh: "脉冲工房",
        artistEn: "Pulse Foundry",
        albumZh: "模拟回响",
        albumEn: "Analog Echoes",
        plays: "1,762,400",
        durationSec: 196,
        bpm: 122,
        lossless: true,
      },
      {
        id: "t5",
        titleZh: "黎明前的最后一公里",
        titleEn: "Final Mile Before Dawn",
        artistZh: "林屿声学",
        artistEn: "Linyu Acoustics",
        albumZh: "夜航坐标",
        albumEn: "Night Coordinates",
        plays: "5,310,990",
        durationSec: 262,
        bpm: 104,
      },
    ],
  },
  {
    id: "pl-velvet",
    mood: "crimson",
    variant: 1,
    nameZh: "丝绒不插电酒馆",
    nameEn: "Velvet Acoustic Club",
    descZh: "单麦克风近场实录，保留吉他指板摩擦与温暖模拟磁带压缩感。",
    descEn: "Single-mic live room recordings preserving acoustic guitar texture and warmth.",
    ownerZh: "黑胶策展",
    ownerEn: "Vinyl Curators",
    likes: "96,410",
    tracks: [
      {
        id: "v1",
        titleZh: "红砖酒馆的尾班车",
        titleEn: "Last Train at Redbrick Hall",
        artistZh: "苏禾二重奏",
        artistEn: "Suhe Duo",
        albumZh: "十二月木吉他",
        albumEn: "December Wood",
        plays: "3,410,200",
        durationSec: 215,
        bpm: 88,
        lossless: true,
      },
      {
        id: "v2",
        titleZh: "旧唱针与慢华尔兹",
        titleEn: "Worn Needle Waltz",
        artistZh: "南岸四重奏",
        artistEn: "Southbank Quartet",
        albumZh: "暖光现场",
        albumEn: "Warm Room Live",
        plays: "1,890,510",
        durationSec: 244,
        bpm: 92,
      },
      {
        id: "v3",
        titleZh: "阁楼里的半杯威士忌",
        titleEn: "Attic Glass at Dusk",
        artistZh: "苏禾二重奏",
        artistEn: "Suhe Duo",
        albumZh: "十二月木吉他",
        albumEn: "December Wood",
        plays: "2,240,800",
        durationSec: 198,
        bpm: 84,
        lossless: true,
      },
    ],
  },
  {
    id: "pl-indigo",
    mood: "indigo",
    variant: 2,
    nameZh: "深空极简专注",
    nameEn: "Deep Focus Orbit",
    descZh: "无歌词低频室内乐与极简钢琴，零突兀动态变化，保护深度心流。",
    descEn: "Wordless chamber piano and calm harmonic beds engineered for deep flow.",
    ownerZh: "专注实验室",
    ownerEn: "Focus Lab",
    likes: "312,050",
    tracks: [
      {
        id: "i1",
        titleZh: "静止轨道 · 第 4 号练习曲",
        titleEn: "Geostationary Etude No. 4",
        artistZh: "白夜室内乐团",
        artistEn: "White Night Chamber",
        albumZh: "轨道素描",
        albumEn: "Orbital Sketches",
        plays: "6,120,400",
        durationSec: 268,
        bpm: 72,
        lossless: true,
      },
      {
        id: "i2",
        titleZh: "雪原微光 (Solo Felt Piano)",
        titleEn: "Snowfield Glow (Felt Piano)",
        artistZh: "安野健",
        artistEn: "Ken Anno",
        albumZh: "静音键",
        albumEn: "Muted Keys",
        plays: "4,088,120",
        durationSec: 221,
        bpm: 68,
        lossless: true,
      },
      {
        id: "i3",
        titleZh: "深海压强 3000m",
        titleEn: "Abyssal Calm 3000m",
        artistZh: "白夜室内乐团",
        artistEn: "White Night Chamber",
        albumZh: "轨道素描",
        albumEn: "Orbital Sketches",
        plays: "2,750,900",
        durationSec: 286,
        bpm: 64,
      },
    ],
  },
  {
    id: "pl-amber",
    mood: "amber",
    variant: 3,
    nameZh: "黄金时刻爵士",
    nameEn: "Golden Hour Jazz",
    descZh: "落日余晖中的暖色调萨克斯、刷鼓节拍与咖啡馆律动。",
    descEn: "Sunlit tenor sax, brushed snare grooves, and warm café jazz records.",
    ownerZh: "爵士精选",
    ownerEn: "Jazz Collective",
    likes: "148,770",
    tracks: [
      {
        id: "a1",
        titleZh: "涉谷黄昏五点半",
        titleEn: "5:30 PM Over Shibuya",
        artistZh: "高桥三重奏",
        artistEn: "Takahashi Trio",
        albumZh: "落日蓝调",
        albumEn: "Sunset Blue",
        plays: "3,920,110",
        durationSec: 254,
        bpm: 96,
        lossless: true,
      },
      {
        id: "a2",
        titleZh: "琥珀咖啡杯",
        titleEn: "Amber Espresso",
        artistZh: "铜管电台",
        artistEn: "Brass Radio",
        albumZh: "午后切片",
        albumEn: "Afternoon Cuts",
        plays: "2,115,340",
        durationSec: 203,
        bpm: 102,
      },
    ],
  },
];

export default function SpotifyWorkspace({ locale = "zh" }: { locale?: SpotifyLocale }) {
  const isZh = locale === "zh";

  const [activePlaylistId, setActivePlaylistId] = React.useState<string>(PLAYLISTS[0].id);
  const [activeTrackId, setActiveTrackId] = React.useState<string>(PLAYLISTS[0].tracks[0].id);
  const [isPlaying, setIsPlaying] = React.useState(true);
  const [shuffleOn, setShuffleOn] = React.useState(false);
  const [repeatOn, setRepeatOn] = React.useState(true);
  const [query, setQuery] = React.useState("");
  const [likedIds, setLikedIds] = React.useState<string[]>(["t1", "t4", "v1", "i1", "a1"]);
  const [progressSec, setProgressSec] = React.useState(92);
  const [volume, setVolume] = React.useState(76);
  const [muted, setMuted] = React.useState(false);

  const playlist = PLAYLISTS.find((p) => p.id === activePlaylistId) ?? PLAYLISTS[0];
  const allTracks = React.useMemo(() => PLAYLISTS.flatMap((p) => p.tracks), []);
  const activeTrack = allTracks.find((t) => t.id === activeTrackId) ?? playlist.tracks[0];
  const activeTrackPlaylist =
    PLAYLISTS.find((p) => p.tracks.some((t) => t.id === activeTrack.id)) ?? playlist;

  const visibleTracks = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return playlist.tracks;
    return playlist.tracks.filter(
      (t) =>
        t.titleZh.toLowerCase().includes(q) ||
        t.titleEn.toLowerCase().includes(q) ||
        t.artistZh.toLowerCase().includes(q) ||
        t.artistEn.toLowerCase().includes(q)
    );
  }, [playlist, query]);

  const handleSelectPlaylist = (pl: PlaylistCollection) => {
    setActivePlaylistId(pl.id);
    setQuery("");
  };

  const handlePlayTrack = (track: TrackItem) => {
    if (track.id === activeTrackId) {
      setIsPlaying((p) => !p);
    } else {
      setActiveTrackId(track.id);
      setProgressSec(18);
      setIsPlaying(true);
    }
  };

  const handlePrevNext = (dir: -1 | 1) => {
    const list = playlist.tracks;
    const idx = list.findIndex((t) => t.id === activeTrackId);
    const nextIdx = idx === -1 ? 0 : (idx + dir + list.length) % list.length;
    setActiveTrackId(list[nextIdx].id);
    setProgressSec(0);
    setIsPlaying(true);
  };

  const toggleLike = (id: string) => {
    setLikedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const isPlaylistCurrentlyPlaying =
    isPlaying && playlist.tracks.some((t) => t.id === activeTrackId);

  return (
    <div
      style={{ backgroundColor: "var(--spt-bg-shell)", color: "var(--spt-ink)" }}
      className="spt-root flex min-h-full flex-col gap-2 p-2 sm:p-3"
    >
      {/* Main 2-Column Web Player Shell */}
      <div className="grid flex-1 gap-2 lg:grid-cols-[260px_minmax(0,1fr)]">
        {/* Left Library Rail */}
        <aside
          style={{
            backgroundColor: "var(--spt-bg)",
            borderColor: "var(--spt-border)",
          }}
          className="flex min-w-0 flex-col gap-3 rounded-[10px] border p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2">
              <SpotifyIcon icon={Library} size="md" className="text-[var(--spt-ink-muted)]" />
              <span className="truncate text-sm font-bold">
                {isZh ? "你的音乐库" : "Your Library"}
              </span>
            </div>
            <button
              type="button"
              onClick={() => handlePlayTrack(playlist.tracks[0])}
              aria-label={isZh ? "快速播放歌单" : "Quick play"}
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                color: "var(--spt-ink)",
              }}
              className="spt-interactive inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full"
            >
              <SpotifyIcon icon={Plus} size="xs" />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-1">
            {PLAYLISTS.map((pl) => {
              const selected = pl.id === playlist.id;
              const plPlaying = isPlaying && pl.tracks.some((t) => t.id === activeTrackId);
              return (
                <button
                  key={pl.id}
                  type="button"
                  onClick={() => handleSelectPlaylist(pl)}
                  style={{
                    backgroundColor: selected ? "var(--spt-bg-highlight)" : "transparent",
                    borderColor: selected ? "var(--spt-border-strong)" : "transparent",
                  }}
                  className="spt-interactive flex min-w-0 items-center gap-2.5 rounded-[8px] border p-2 text-left hover:bg-[var(--spt-bg-hover)]"
                >
                  <SpotifyAlbumArt
                    mood={pl.mood}
                    variant={pl.variant}
                    className="h-10 w-10"
                    rounded="rounded-[6px]"
                  />
                  <div className="min-w-0 flex-1">
                    <div
                      style={{ color: plPlaying ? "var(--spt-green-text)" : "var(--spt-ink)" }}
                      className="truncate text-xs font-bold"
                    >
                      {isZh ? pl.nameZh : pl.nameEn}
                    </div>
                    <div
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="mt-0.5 truncate text-[11px]"
                    >
                      {isZh ? pl.ownerZh : pl.ownerEn} · {pl.tracks.length}
                    </div>
                  </div>
                  {plPlaying ? <SpotifyEqualizerBars playing /> : null}
                </button>
              );
            })}
          </div>

          <div
            style={{
              backgroundColor: "var(--spt-bg-surface)",
              borderColor: "var(--spt-border)",
            }}
            className="mt-auto hidden space-y-2 rounded-[8px] border p-3 lg:block"
          >
            <div className="flex items-center gap-2">
              <SpotifySoundwaveMark className="h-5 w-5" />
              <span className="text-xs font-bold">
                {isZh ? "无损 FLAC 已开启" : "Lossless FLAC Ready"}
              </span>
            </div>
            <p style={{ color: "var(--spt-ink-muted)" }} className="text-[11px] leading-relaxed">
              {isZh
                ? "切换左侧歌单可实时体验动态专辑色顶部渐变与无损曲目流。"
                : "Select any playlist to preview dynamic album-wash gradients and track playback."}
            </p>
          </div>
        </aside>

        {/* Main Stage with Dynamic Album-Color Header & Dense Tracklist */}
        <main
          style={{
            backgroundColor: "var(--spt-bg)",
            borderColor: "var(--spt-border)",
          }}
          className="flex min-w-0 flex-col overflow-hidden rounded-[10px] border"
        >
          {/* Dynamic Album-Color Playlist Header */}
          <div
            style={{ backgroundImage: SPOTIFY_WASH_VAR[playlist.mood] }}
            className="spt-hero-wash p-5 sm:p-6"
          >
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <SpotifyAlbumArt
                mood={playlist.mood}
                variant={playlist.variant}
                className="h-28 w-28 shadow-xl sm:h-36 sm:w-36"
                rounded="rounded-[8px]"
              />
              <div className="min-w-0 space-y-2">
                <span
                  style={{ color: "var(--spt-ink-secondary)" }}
                  className="text-[11px] font-bold uppercase tracking-wider"
                >
                  {isZh ? "公开歌单" : "Public Playlist"}
                </span>
                <h1 className="spt-display text-2xl font-extrabold sm:text-4xl">
                  {isZh ? playlist.nameZh : playlist.nameEn}
                </h1>
                <p
                  style={{ color: "var(--spt-ink-secondary)" }}
                  className="max-w-xl text-xs sm:text-sm"
                >
                  {isZh ? playlist.descZh : playlist.descEn}
                </p>
                <div
                  style={{ color: "var(--spt-ink-secondary)" }}
                  className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium"
                >
                  <span className="font-bold text-[var(--spt-ink)]">
                    {isZh ? playlist.ownerZh : playlist.ownerEn}
                  </span>
                  <span>·</span>
                  <span className="spt-tabular">
                    {playlist.likes} {isZh ? "次收藏" : "saves"}
                  </span>
                  <span>·</span>
                  <span className="spt-tabular">
                    {playlist.tracks.length} {isZh ? "首歌曲" : "songs"}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Action Row + Track Search */}
          <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6">
            <div className="flex items-center gap-3">
              <SpotifyPlayOrb
                size="lg"
                playing={isPlaylistCurrentlyPlaying}
                onClick={() => {
                  if (playlist.tracks.some((t) => t.id === activeTrackId)) {
                    setIsPlaying((p) => !p);
                  } else {
                    handlePlayTrack(playlist.tracks[0]);
                  }
                }}
                ariaLabel={isZh ? "播放或暂停歌单" : "Play or pause playlist"}
              />
              <button
                type="button"
                onClick={() => setShuffleOn((s) => !s)}
                aria-label={isZh ? "随机播放" : "Toggle shuffle"}
                style={{ color: shuffleOn ? "var(--spt-green-text)" : "var(--spt-ink-muted)" }}
                className="spt-interactive relative inline-flex h-9 w-9 items-center justify-center rounded-full hover:bg-[var(--spt-bg-hover)]"
              >
                <SpotifyIcon icon={Shuffle} size="md" />
                {shuffleOn ? (
                  <span
                    style={{ backgroundColor: "var(--spt-green-text)" }}
                    className="absolute bottom-1 h-1 w-1 rounded-full"
                  />
                ) : null}
              </button>
              <SpotifyButton
                variant="surface"
                size="xs"
                onClick={() => toggleLike(playlist.tracks[0].id)}
              >
                <SpotifyIcon icon={ListMusic} size="xs" />
                <span>{isZh ? "加入队列" : "Add to Queue"}</span>
              </SpotifyButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--spt-bg-elevated)",
                borderColor: "var(--spt-border)",
              }}
              className="flex h-8 w-full min-w-0 items-center gap-2 rounded-full border px-3 sm:w-56"
            >
              <SpotifyIcon icon={Search} size="xs" className="text-[var(--spt-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "在歌单中筛选…" : "Filter in playlist..."}
                style={{ color: "var(--spt-ink)" }}
                className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--spt-ink-muted)]"
              />
            </div>
          </div>

          {/* Dense Tracklist Table */}
          <div className="flex-1 px-2 pb-4 sm:px-4">
            <div
              style={{
                borderColor: "var(--spt-border)",
                color: "var(--spt-ink-muted)",
              }}
              className="grid grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 border-b px-3 py-2 text-[11px] font-semibold uppercase tracking-wider sm:grid-cols-[32px_minmax(0,1.6fr)_minmax(0,1fr)_88px_72px]"
            >
              <span className="text-center">#</span>
              <span>{isZh ? "标题" : "Title"}</span>
              <span className="hidden sm:block">{isZh ? "专辑" : "Album"}</span>
              <span className="hidden text-right sm:block">{isZh ? "播放量" : "Plays"}</span>
              <span className="flex justify-end">
                <SpotifyIcon icon={Clock3} size="xs" />
              </span>
            </div>

            <div className="mt-1 space-y-0.5">
              {visibleTracks.map((track, idx) => {
                const isActive = track.id === activeTrackId;
                const liked = likedIds.includes(track.id);
                return (
                  <div
                    key={track.id}
                    onClick={() => handlePlayTrack(track)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        handlePlayTrack(track);
                      }
                    }}
                    style={{
                      backgroundColor: isActive ? "var(--spt-bg-active)" : undefined,
                    }}
                    className="spt-track-row grid cursor-pointer grid-cols-[28px_minmax(0,1fr)_auto] items-center gap-3 rounded-[6px] px-3 py-2 sm:grid-cols-[32px_minmax(0,1.6fr)_minmax(0,1fr)_88px_72px]"
                  >
                    <div className="flex items-center justify-center">
                      {isActive && isPlaying ? (
                        <SpotifyEqualizerBars playing />
                      ) : (
                        <span
                          style={{
                            color: isActive ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                          }}
                          className="spt-tabular text-xs font-medium"
                        >
                          {idx + 1}
                        </span>
                      )}
                    </div>

                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{ color: isActive ? "var(--spt-green-text)" : "var(--spt-ink)" }}
                          className="truncate text-[13px] font-semibold"
                        >
                          {isZh ? track.titleZh : track.titleEn}
                        </span>
                        {track.lossless ? (
                          <span
                            style={{
                              backgroundColor: "var(--spt-pill-bg)",
                              color: "var(--spt-ink-secondary)",
                            }}
                            className="spt-tabular hidden shrink-0 rounded-[4px] px-1.5 py-0.5 text-[9.5px] font-semibold sm:inline-block"
                          >
                            FLAC
                          </span>
                        ) : null}
                      </div>
                      <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-xs">
                        {isZh ? track.artistZh : track.artistEn}
                      </div>
                    </div>

                    <div
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="hidden min-w-0 truncate text-xs sm:block"
                    >
                      {isZh ? track.albumZh : track.albumEn}
                    </div>

                    <div
                      style={{ color: "var(--spt-ink-muted)" }}
                      className="spt-tabular hidden text-right text-xs sm:block"
                    >
                      {track.plays}
                    </div>

                    <div className="flex items-center justify-end gap-2">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          toggleLike(track.id);
                        }}
                        aria-label={isZh ? "收藏单曲" : "Save track"}
                        className="spt-interactive inline-flex h-6 w-6 items-center justify-center rounded-full hover:bg-[var(--spt-bg-hover)]"
                      >
                        <Heart
                          size={14}
                          strokeWidth={1.8}
                          fill={liked ? "var(--spt-green-text)" : "none"}
                          style={{
                            color: liked ? "var(--spt-green-text)" : "var(--spt-ink-muted)",
                          }}
                        />
                      </button>
                      <span
                        style={{ color: "var(--spt-ink-muted)" }}
                        className="spt-tabular w-9 text-right text-xs"
                      >
                        {formatTimecode(track.durationSec)}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </main>
      </div>

      {/* Persistent Bottom Now Playing Transport Scrubber Bar */}
      <footer
        style={{
          backgroundColor: "var(--spt-transport-bg)",
          borderColor: "var(--spt-border)",
        }}
        className="rounded-[10px] border px-4 py-3"
      >
        <div className="grid items-center gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)_minmax(0,0.8fr)]">
          {/* Now Playing Track Info */}
          <div className="flex min-w-0 items-center gap-3">
            <SpotifyAlbumArt
              mood={activeTrackPlaylist.mood}
              variant={activeTrackPlaylist.variant}
              className="h-11 w-11"
            />
            <div className="min-w-0 flex-1">
              <div className="truncate text-xs font-bold sm:text-[13px]">
                {isZh ? activeTrack.titleZh : activeTrack.titleEn}
              </div>
              <div style={{ color: "var(--spt-ink-muted)" }} className="truncate text-[11px]">
                {isZh ? activeTrack.artistZh : activeTrack.artistEn}
              </div>
            </div>
            <button
              type="button"
              onClick={() => toggleLike(activeTrack.id)}
              aria-label={isZh ? "喜欢正在播放" : "Save playing track"}
              className="spt-interactive inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-[var(--spt-bg-hover)]"
            >
              <Heart
                size={15}
                strokeWidth={1.8}
                fill={likedIds.includes(activeTrack.id) ? "var(--spt-green-text)" : "none"}
                style={{
                  color: likedIds.includes(activeTrack.id)
                    ? "var(--spt-green-text)"
                    : "var(--spt-ink-muted)",
                }}
              />
            </button>
          </div>

          {/* Center Transport Controls & Interactive Timeline Scrubber */}
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setShuffleOn((s) => !s)}
                aria-label={isZh ? "随机" : "Shuffle"}
                style={{ color: shuffleOn ? "var(--spt-green-text)" : "var(--spt-ink-muted)" }}
                className="spt-interactive inline-flex h-7 w-7 items-center justify-center rounded-full hover:text-[var(--spt-ink)]"
              >
                <SpotifyIcon icon={Shuffle} size="xs" />
              </button>
              <button
                type="button"
                onClick={() => handlePrevNext(-1)}
                aria-label={isZh ? "上一曲" : "Previous track"}
                style={{ color: "var(--spt-ink-secondary)" }}
                className="spt-interactive inline-flex h-7 w-7 items-center justify-center rounded-full hover:text-[var(--spt-ink)]"
              >
                <SpotifyIcon icon={SkipBack} size="sm" />
              </button>
              <SpotifyPlayOrb
                size="sm"
                elevated={false}
                playing={isPlaying}
                onClick={() => setIsPlaying((p) => !p)}
                ariaLabel={isPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "播放" : "Play"}
              />
              <button
                type="button"
                onClick={() => handlePrevNext(1)}
                aria-label={isZh ? "下一曲" : "Next track"}
                style={{ color: "var(--spt-ink-secondary)" }}
                className="spt-interactive inline-flex h-7 w-7 items-center justify-center rounded-full hover:text-[var(--spt-ink)]"
              >
                <SpotifyIcon icon={SkipForward} size="sm" />
              </button>
              <button
                type="button"
                onClick={() => setRepeatOn((r) => !r)}
                aria-label={isZh ? "循环" : "Repeat"}
                style={{ color: repeatOn ? "var(--spt-green-text)" : "var(--spt-ink-muted)" }}
                className="spt-interactive inline-flex h-7 w-7 items-center justify-center rounded-full hover:text-[var(--spt-ink)]"
              >
                <SpotifyIcon icon={Repeat} size="xs" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              <span
                style={{ color: "var(--spt-ink-muted)" }}
                className="spt-tabular w-9 text-right text-[11px]"
              >
                {formatTimecode(progressSec)}
              </span>
              <SpotifyScrubber
                value={progressSec}
                max={activeTrack.durationSec}
                onChange={setProgressSec}
                accentGreen={isPlaying}
                ariaLabel={isZh ? "歌曲进度" : "Song progress"}
              />
              <span
                style={{ color: "var(--spt-ink-muted)" }}
                className="spt-tabular w-9 text-[11px]"
              >
                {formatTimecode(activeTrack.durationSec)}
              </span>
            </div>
          </div>

          {/* Right Lyrics & Volume Deck */}
          <div className="hidden min-w-0 items-center justify-end gap-2.5 md:flex">
            <span
              style={{ color: "var(--spt-ink-muted)" }}
              className="spt-tabular inline-flex items-center gap-1 text-[11px]"
            >
              <SpotifyIcon icon={Mic2} size="xs" />
              <span>{activeTrack.bpm} BPM</span>
            </span>
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              aria-label={muted ? (isZh ? "取消静音" : "Unmute") : isZh ? "静音" : "Mute"}
              style={{ color: "var(--spt-ink-muted)" }}
              className="spt-interactive inline-flex h-7 w-7 items-center justify-center rounded-full hover:text-[var(--spt-ink)]"
            >
              <SpotifyIcon icon={muted || volume === 0 ? VolumeX : Volume2} size="sm" />
            </button>
            <div className="w-24">
              <SpotifyScrubber
                value={muted ? 0 : volume}
                max={100}
                onChange={(v) => {
                  setMuted(false);
                  setVolume(v);
                }}
                ariaLabel={isZh ? "音量调节" : "Volume control"}
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
