import {
  Camera,
  CloudSun,
  Droplets,
  Leaf,
  Music,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Sparkles,
  Volume2,
} from "lucide-react";
import * as React from "react";
import {
  FrtAeroWindow,
  FrtGelButton,
  FrtGlassCard,
  FrtGlossyOrb,
  FrtShell,
  type FrtLocale,
} from "../primitives";

interface AeroTrack {
  id: number;
  title: { zh: string; en: string };
  artist: string;
  album: { zh: string; en: string };
  duration: string;
  gradient: string;
  accentDot: string;
}

const TRACKS: AeroTrack[] = [
  {
    id: 1,
    title: { zh: "玻璃地平线", en: "Glass Horizon" },
    artist: "Aqua Chimes 2008",
    album: { zh: "晴空声景 Vol.1", en: "Sky Acoustics Vol.1" },
    duration: "04:12",
    gradient: "linear-gradient(145deg, #38bdf8 0%, #0284c7 48%, #34d399 100%)",
    accentDot: "#67e8f9",
  },
  {
    id: 2,
    title: { zh: "翡翠晨雨", en: "Emerald Morning Rain" },
    artist: "Botanical Wave",
    album: { zh: "露珠植物园", en: "Dewdrop Conservatory" },
    duration: "03:48",
    gradient: "linear-gradient(145deg, #34d399 0%, #059669 52%, #0284c7 100%)",
    accentDot: "#a7f3d0",
  },
  {
    id: 3,
    title: { zh: "海豚遥测电波", en: "Dolphin Telemetry" },
    artist: "Coral Synth Lab",
    album: { zh: "水晶珊瑚礁", en: "Crystal Reef Sessions" },
    duration: "05:06",
    gradient: "linear-gradient(145deg, #22d3ee 0%, #0369a1 52%, #2563eb 100%)",
    accentDot: "#bae6fd",
  },
  {
    id: 4,
    title: { zh: "九霄风铃", en: "Cloud Nine Chimes" },
    artist: "Humanist Ambient",
    album: { zh: "透明未来纪念版", en: "Clear Future Edition" },
    duration: "03:54",
    gradient: "linear-gradient(145deg, #60a5fa 0%, #0284c7 45%, #2dd4bf 100%)",
    accentDot: "#e0f2fe",
  },
];

type GalleryTag = "all" | "sky" | "water" | "botanical";

interface AquaPhoto {
  id: string;
  tag: Exclude<GalleryTag, "all">;
  title: { zh: string; en: string };
  location: { zh: string; en: string };
  gradient: string;
  orbColor: string;
  lensNote: { zh: string; en: string };
}

const PHOTOS: AquaPhoto[] = [
  {
    id: "p1",
    tag: "sky",
    title: { zh: "晴空玻璃穹顶", en: "Cerulean Glass Canopy" },
    location: { zh: "生态云港 · 10:15", en: "Eco Cloudport · 10:15" },
    gradient: "linear-gradient(160deg, #0284c7 0%, #38bdf8 55%, #bae6fd 100%)",
    orbColor: "rgba(255,255,255,0.65)",
    lensNote: {
      zh: "穹顶晴空折光 · 日间广角实拍",
      en: "Canopy sky refraction · daylight wide lens",
    },
  },
  {
    id: "p2",
    tag: "water",
    title: { zh: "水晶活水气泡", en: "Crystal Reef Bubbles" },
    location: { zh: "浅海观测站 · 14:20", en: "Reef Observatory · 14:20" },
    gradient: "linear-gradient(160deg, #0369a1 0%, #06b6d4 52%, #67e8f9 100%)",
    orbColor: "rgba(165,243,252,0.75)",
    lensNote: {
      zh: "水下光斑折射 · 清透浅景深",
      en: "Underwater caustic shimmer · crisp macro depth",
    },
  },
  {
    id: "p3",
    tag: "botanical",
    title: { zh: "嫩叶晶莹晨露", en: "Meadow Leaf Dewdrops" },
    location: { zh: "玻璃温室 · 07:40", en: "Glass Conservatory · 07:40" },
    gradient: "linear-gradient(160deg, #047857 0%, #10b981 55%, #6ee7b7 100%)",
    orbColor: "rgba(209,250,229,0.78)",
    lensNote: {
      zh: "微距水珠晨光 · 生态植物园记录",
      en: "Macro morning dew · conservatory botanical record",
    },
  },
  {
    id: "p4",
    tag: "water",
    title: { zh: "蓝绿极光海湾", en: "Bioluminescent Lagoon" },
    location: { zh: "深海馆 · 21:05", en: "Deep Lagoon · 21:05" },
    gradient: "linear-gradient(160deg, #061a29 0%, #0284c7 52%, #10b981 100%)",
    orbColor: "rgba(56,232,255,0.65)",
    lensNote: {
      zh: "深海夜礁微光 · 长曝光生态影像",
      en: "Deep night reef bioluminescence · long exposure",
    },
  },
];

export default function FrutigerAeroMediaExample({ locale = "zh" }: { locale?: FrtLocale }) {
  const isZh = locale === "zh";

  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [progress, setProgress] = React.useState(44);
  const [galleryTag, setGalleryTag] = React.useState<GalleryTag>("all");
  const [selectedPhotoId, setSelectedPhotoId] = React.useState<string>("p1");

  const activeTrack = TRACKS[trackIdx] ?? TRACKS[0];
  const visiblePhotos = galleryTag === "all" ? PHOTOS : PHOTOS.filter((p) => p.tag === galleryTag);
  const selectedPhoto = PHOTOS.find((p) => p.id === selectedPhotoId) ?? PHOTOS[0];

  return (
    <FrtShell gloss="full" bubbles className="min-h-[680px]">
      <div className="mx-auto max-w-[1260px] space-y-5 px-3 py-4 sm:px-6 sm:py-5">
        {/* Immersive CrystalWave Media Header */}
        <header className="frt-aero-card flex flex-wrap items-center justify-between gap-3 px-4 py-2.5">
          <div className="flex min-w-0 items-center gap-2.5">
            <FrtGlossyOrb icon={Music} tone="aqua" size="sm" />
            <div className="min-w-0">
              <div className="frt-font-display truncate text-sm font-extrabold text-[var(--frt-ink)]">
                CrystalWave Media
              </div>
              <div className="truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                {isZh
                  ? "无损生态声景电台与晴空摄影画廊"
                  : "Lossless Eco Acoustics & Aqua Panorama Gallery"}
              </div>
            </div>
          </div>

          <span className="frt-gel-aqua inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-bold">
            <Volume2 size={13} className="relative z-10" />
            <span className="relative z-10">
              {playing ? (isZh ? "正在播放" : "NOW PLAYING") : isZh ? "已暂停" : "PAUSED"} · 24-BIT
            </span>
          </span>
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: Glossy Media Orb Player with Authentic 2000s Cover Mirror Reflection */}
          <FrtAeroWindow
            title={isZh ? "CrystalWave 声景播放器" : "CrystalWave Orb Player"}
            subtitle={
              isZh
                ? "高清封面倒影 · 水光播控球 · 实时声波"
                : "Cover Reflection · Orb Transport · Live Spectrum"
            }
            icon={Music}
            orbTone="aqua"
            className="min-w-0 lg:col-span-5"
          >
            <div className="space-y-4">
              {/* Album Cover + Floor Reflection */}
              <div className="flex flex-col items-center">
                <div
                  style={{ background: activeTrack.gradient }}
                  className="relative flex h-44 w-44 flex-col justify-between overflow-hidden rounded-2xl border border-white/80 p-4 text-white shadow-[0_14px_30px_-8px_rgba(2,132,199,0.55)]"
                >
                  <span
                    aria-hidden="true"
                    style={{
                      opacity: "var(--frt-gloss-opacity)",
                      borderRadius: "0 0 60% 60% / 0 0 32% 32%",
                    }}
                    className="pointer-events-none absolute inset-x-0 top-0 h-[48%] bg-gradient-to-b from-white/55 to-white/5"
                  />
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: activeTrack.accentDot }}
                    className="pointer-events-none absolute -right-4 -bottom-4 h-24 w-24 rounded-full opacity-45 blur-md"
                  />
                  <div className="relative z-10 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.06em]">
                    <span>HYDRO-FI</span>
                    <Sparkles size={13} />
                  </div>
                  <div className="relative z-10">
                    <div
                      style={{ textShadow: "var(--frt-gel-text-shadow)" }}
                      className="frt-font-display text-base font-extrabold leading-tight"
                    >
                      {isZh ? activeTrack.title.zh : activeTrack.title.en}
                    </div>
                    <div className="mt-0.5 text-[11px] font-medium opacity-90">
                      {activeTrack.artist}
                    </div>
                  </div>
                </div>

                {/* Floor Reflection */}
                <div
                  aria-hidden="true"
                  style={{
                    background: activeTrack.gradient,
                    transform: "scaleY(-1)",
                    maskImage: "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 85%)",
                    WebkitMaskImage:
                      "linear-gradient(to top, rgba(0,0,0,0.42) 0%, rgba(0,0,0,0) 85%)",
                  }}
                  className="mt-1 h-11 w-44 rounded-2xl opacity-75 blur-[0.5px]"
                />
              </div>

              {/* Track Info & Droplet Equalizer */}
              <div className="text-center">
                <div className="frt-font-display text-base font-extrabold text-[var(--frt-ink)]">
                  {isZh ? activeTrack.title.zh : activeTrack.title.en}
                </div>
                <div className="text-xs font-medium text-[var(--frt-ink-muted)]">
                  {activeTrack.artist} · {isZh ? activeTrack.album.zh : activeTrack.album.en}
                </div>
                <div className="mt-2.5 flex h-5 items-end justify-center gap-1.5">
                  {[0, 180, 320, 120, 260, 80, 210].map((d, i) => (
                    <span
                      key={i}
                      style={{
                        animationDelay: `${d}ms`,
                        animationPlayState: playing ? "running" : "paused",
                        background: "var(--frt-eq-gradient)",
                      }}
                      className="frt-droplet-bar h-full w-1.5 rounded-full"
                    />
                  ))}
                </div>
              </div>

              {/* Specular Scrub Bar */}
              <div className="space-y-1">
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={progress}
                  aria-label={isZh ? "播放进度" : "Playback progress"}
                  onChange={(e) => setProgress(Number(e.target.value))}
                  style={{ accentColor: "var(--frt-accent-deep)" }}
                  className="w-full cursor-pointer"
                />
                <div className="flex justify-between text-[11px] font-semibold text-[var(--frt-ink-muted)]">
                  <span>01:{String(Math.round(progress * 0.59)).padStart(2, "0")}</span>
                  <span>{activeTrack.duration}</span>
                </div>
              </div>

              {/* Glossy Circular Transport Orb Bar */}
              <div className="flex items-center justify-center gap-3">
                <FrtGelButton
                  size="sm"
                  variant="pearl"
                  aria-label="Previous track"
                  onClick={() => setTrackIdx((i) => (i - 1 + TRACKS.length) % TRACKS.length)}
                >
                  <SkipBack size={15} />
                </FrtGelButton>

                <button
                  type="button"
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((p) => !p)}
                  className="frt-gel-aqua flex h-14 w-14 cursor-pointer items-center justify-center rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
                >
                  {playing ? (
                    <Pause size={22} className="relative z-10" />
                  ) : (
                    <Play size={22} className="relative z-10 translate-x-[1px]" />
                  )}
                </button>

                <FrtGelButton
                  size="sm"
                  variant="pearl"
                  aria-label="Next track"
                  onClick={() => setTrackIdx((i) => (i + 1) % TRACKS.length)}
                >
                  <SkipForward size={15} />
                </FrtGelButton>
              </div>

              {/* Compact Track List */}
              <div className="space-y-1.5">
                {TRACKS.map((t, idx) => {
                  const active = idx === trackIdx;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTrackIdx(idx);
                        setPlaying(true);
                      }}
                      className={`${
                        active ? "frt-gel-aqua" : "frt-aero-card"
                      } flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]`}
                    >
                      <span className="relative z-10 flex min-w-0 items-center gap-2">
                        <Volume2 size={13} className="shrink-0" />
                        <span className="truncate">{isZh ? t.title.zh : t.title.en}</span>
                      </span>
                      <span className="relative z-10 shrink-0 opacity-85">{t.duration}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          </FrtAeroWindow>

          {/* RIGHT: Filterable Aqua Photo Gallery & Glass Lightbox Inspector */}
          <FrtAeroWindow
            title={isZh ? "晴空与活水生态画廊" : "Aqua Photo & Panorama Gallery"}
            subtitle={
              isZh
                ? "晴空、活水与玻璃温室实景精选 · 按地貌主题筛选浏览"
                : "Curated Sky, Reef & Conservatory Panoramas · Filter by Habitat"
            }
            icon={Camera}
            orbTone="meadow"
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-4">
              {/* Filter Gel Pills */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", icon: Sparkles, zh: "全部视野", en: "All" },
                    { id: "sky", icon: CloudSun, zh: "晴空 Sky", en: "Sky" },
                    { id: "water", icon: Droplets, zh: "活水 Water", en: "Water" },
                    { id: "botanical", icon: Leaf, zh: "生态 Botanical", en: "Botanical" },
                  ] as const
                ).map((tab) => (
                  <FrtGelButton
                    key={tab.id}
                    size="sm"
                    variant={galleryTag === tab.id ? "meadow" : "pearl"}
                    onClick={() => setGalleryTag(tab.id)}
                  >
                    <tab.icon size={13} />
                    <span>{isZh ? tab.zh : tab.en}</span>
                  </FrtGelButton>
                ))}
              </div>

              {/* Photo Cards Grid */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                {visiblePhotos.map((photo) => {
                  const active = photo.id === selectedPhoto.id;
                  return (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setSelectedPhotoId(photo.id)}
                      style={{
                        borderColor: active ? "var(--frt-accent)" : "var(--frt-glass-border)",
                      }}
                      className="group relative min-w-0 cursor-pointer overflow-hidden rounded-2xl border-2 text-left shadow-md transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--frt-accent)]"
                    >
                      <div
                        style={{ background: photo.gradient }}
                        className="relative h-36 w-full overflow-hidden p-3"
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: photo.orbColor }}
                          className="pointer-events-none absolute top-3 right-4 h-12 w-12 rounded-full border border-white/75 opacity-80 blur-[1px]"
                        />
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: photo.orbColor }}
                          className="pointer-events-none absolute top-10 right-14 h-6 w-6 rounded-full border border-white/75 opacity-75"
                        />
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: "var(--frt-glare-band)" }}
                          className="pointer-events-none absolute inset-y-0 left-6 w-12 -skew-x-12"
                        />
                      </div>

                      {/* Aero Glass Caption Bar */}
                      <div
                        style={{ backgroundColor: "var(--frt-glass-strong)" }}
                        className="px-3.5 py-2.5 backdrop-blur-md"
                      >
                        <div className="frt-font-display truncate text-xs font-bold text-[var(--frt-ink)]">
                          {isZh ? photo.title.zh : photo.title.en}
                        </div>
                        <div className="mt-0.5 truncate text-[11px] font-medium text-[var(--frt-ink-muted)]">
                          {isZh ? photo.location.zh : photo.location.en}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Selected Lightbox Inspector */}
              <FrtGlassCard className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    style={{ background: selectedPhoto.gradient }}
                    className="h-12 w-12 shrink-0 rounded-xl border border-white/80 shadow-sm"
                  />
                  <div className="min-w-0">
                    <div className="frt-font-display truncate text-sm font-bold text-[var(--frt-ink)]">
                      {isZh ? selectedPhoto.title.zh : selectedPhoto.title.en}
                    </div>
                    <div className="truncate text-xs text-[var(--frt-ink-secondary)]">
                      {isZh ? selectedPhoto.lensNote.zh : selectedPhoto.lensNote.en}
                    </div>
                  </div>
                </div>
                <FrtGelButton
                  size="sm"
                  variant="aqua"
                  onClick={() => {
                    const idx = PHOTOS.findIndex((p) => p.id === selectedPhoto.id);
                    const next = PHOTOS[(idx + 1) % PHOTOS.length];
                    setSelectedPhotoId(next.id);
                  }}
                >
                  <Sparkles size={13} />
                  <span>{isZh ? "下一幅实景" : "Next Frame"}</span>
                </FrtGelButton>
              </FrtGlassCard>
            </div>
          </FrtAeroWindow>
        </div>
      </div>
    </FrtShell>
  );
}
