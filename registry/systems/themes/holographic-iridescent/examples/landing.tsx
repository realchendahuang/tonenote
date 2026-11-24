import {
  AudioWaveform,
  Check,
  Disc3,
  Headphones,
  Heart,
  Layers,
  Pause,
  Play,
  Radio,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgBadge,
  HlgButton,
  HlgDispersionBar,
  HlgFoilTiltCard,
  HlgIcon,
  HlgPrismCard,
  HlgPrismMark,
  HlgSpectrumMeter,
  HlgTabs,
  HlgVinylDisc,
  hlgAngleClass,
  type HlgAngleId,
  type HlgBadgeTone,
  type HlgLocale,
  type HlgSpectrumBand,
} from "../primitives";

type NavSectionId = "drops" | "pressings" | "spatial-lab" | "vault";
type FormatFilter = "all" | "foil-lp" | "picture-disc" | "spatial-box";

interface VinylDrop {
  id: string;
  catalog: string;
  format: Exclude<FormatFilter, "all">;
  artist: string;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  foilStock: { zh: string; en: string };
  foilTone: HlgBadgeTone;
  anglePreset: number;
  channel: HlgAngleId;
  peakNm: number;
  filmNm: number;
  rpm: string;
  masterSpec: string;
  editionLeft: number;
  editionTotal: number;
  priceZh: string;
  priceEn: string;
  tracks: Array<{ title: string; duration: string; bands: HlgSpectrumBand[] }>;
}

const VINYL_DROPS: VinylDrop[] = [
  {
    id: "drop-042",
    catalog: "PRSM-042",
    format: "foil-lp",
    artist: "SORA KANEKO",
    title: { zh: "折射夜行 · 第四乐章", en: "Refractive Nocturne IV" },
    subtitle: {
      zh: "半速 45 RPM 母盘直刻，配 180g 棱镜青全息热压对开封套与双耳全景母带。",
      en: "Half-speed 45 RPM lacquer cut housed in a 180g Prism Cyan gatefold sleeve with spatial master.",
    },
    foilStock: { zh: "棱镜青全息箔", en: "Prism Cyan Foil" },
    foilTone: "prism",
    anglePreset: 45,
    channel: "prism",
    peakNm: 485,
    filmNm: 360,
    rpm: "45 RPM",
    masterSpec: "180g · 24/192 Spatial",
    editionLeft: 42,
    editionTotal: 500,
    priceZh: "¥460",
    priceEn: "$64",
    tracks: [
      {
        title: "01. Obsidian Drift (Binaural Cut)",
        duration: "04:18",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 78 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 72 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 68 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 90 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 86 },
        ],
      },
      {
        title: "02. Glass Cathedral 485",
        duration: "05:06",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 64 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 82 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 85 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 79 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 92 },
        ],
      },
      {
        title: "03. Thin-Film Horizon (Side B)",
        duration: "06:12",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 88 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 76 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 62 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 84 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 94 },
        ],
      },
    ],
  },
  {
    id: "drop-045",
    catalog: "PRSM-045",
    format: "foil-lp",
    artist: "NORA VELLUM",
    title: { zh: "蛋白石回声室", en: "Opal Echo Chamber" },
    subtitle: {
      zh: "柏林模拟磁带同期录音，压制蛋白石玫半透彩胶并附独立手工编号箔卡。",
      en: "Recorded live to analog tape in Berlin, pressed on translucent Opal Rose vinyl with numbered foil card.",
    },
    foilStock: { zh: "蛋白石玫全息箔", en: "Opal Rose Foil" },
    foilTone: "opal",
    anglePreset: 135,
    channel: "opal",
    peakNm: 616,
    filmNm: 490,
    rpm: "33 RPM",
    masterSpec: "2LP · Analog Master",
    editionLeft: 19,
    editionTotal: 300,
    priceZh: "¥520",
    priceEn: "$72",
    tracks: [
      {
        title: "01. Rose Quartz Prelude",
        duration: "03:54",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 66 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 90 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 82 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 74 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 80 },
        ],
      },
      {
        title: "02. Velvet Diffraction",
        duration: "05:31",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 74 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 84 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 76 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 86 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 88 },
        ],
      },
    ],
  },
  {
    id: "drop-049",
    catalog: "PRSM-049",
    format: "picture-disc",
    artist: "KENJI & MIRAI",
    title: { zh: "铋晶电台 1998–2026", en: "Bismuth FM Sessions" },
    subtitle: {
      zh: "双面光栅衍射图案胶盘，随唱盘旋转折射青紫玫三色环光，限量 250 张。",
      en: "Dual-sided diffractive picture disc shimmering cyan, iris, and rose under turntable light.",
    },
    foilStock: { zh: "铋晶衍射图胶", en: "Bismuth Picture Foil" },
    foilTone: "iris",
    anglePreset: 90,
    channel: "prism",
    peakNm: 534,
    filmNm: 425,
    rpm: "45 RPM",
    masterSpec: "DMM · Direct Metal",
    editionLeft: 67,
    editionTotal: 250,
    priceZh: "¥490",
    priceEn: "$68",
    tracks: [
      {
        title: "01. Midnight Carrier Wave",
        duration: "04:42",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 92 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 78 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 70 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 88 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 82 },
        ],
      },
    ],
  },
  {
    id: "drop-053",
    catalog: "PRSM-053",
    format: "spatial-box",
    artist: "ATELIER LUMEN",
    title: { zh: "珠光静室空间礼盒", en: "Pearl Chamber Spatial Box" },
    subtitle: {
      zh: "三张 180g 典藏黑胶加 36 页烫箔画册与无损空间母带下载密钥，配磁吸硬壳盒。",
      en: "3x180g archival vinyl set with 36-page foil artbook and lossless spatial audio download key.",
    },
    foilStock: { zh: "珠光雪花烫箔盒", en: "Pearl Alabaster Box" },
    foilTone: "mint",
    anglePreset: 165,
    channel: "opal",
    peakNm: 508,
    filmNm: 390,
    rpm: "45 RPM",
    masterSpec: "3LP Box · Atmos + Vinyl",
    editionLeft: 11,
    editionTotal: 150,
    priceZh: "¥980",
    priceEn: "$136",
    tracks: [
      {
        title: "01. Alabaster Silence",
        duration: "07:05",
        bands: [
          { id: "sub", label: "SUB", hz: "45 Hz", value: 60 },
          { id: "warmth", label: "WARMTH", hz: "220 Hz", value: 76 },
          { id: "mid", label: "MID", hz: "1.2 kHz", value: 88 },
          { id: "air", label: "AIR", hz: "8.5 kHz", value: 94 },
          { id: "stage", label: "STAGE", hz: "16 kHz", value: 96 },
        ],
      },
    ],
  },
];

const ANGLE_PRESETS = [15, 45, 90, 135, 165] as const;

export default function HolographicIridescentLanding({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [foilDeg, setFoilDeg] = React.useState(45);
  const [activeNav, setActiveNav] = React.useState<NavSectionId>("drops");
  const [formatFilter, setFormatFilter] = React.useState<FormatFilter>("all");
  const [featuredId, setFeaturedId] = React.useState("drop-042");
  const [trackIdx, setTrackIdx] = React.useState(0);
  const [playing, setPlaying] = React.useState(true);
  const [elapsedSec, setElapsedSec] = React.useState(48);
  const [collectedIds, setCollectedIds] = React.useState<string[]>(["drop-042"]);
  const [wishlistIds, setWishlistIds] = React.useState<string[]>(["drop-045"]);
  const [studioNotice, setStudioNotice] = React.useState<string | null>(null);

  const featured = VINYL_DROPS.find((d) => d.id === featuredId) ?? VINYL_DROPS[0];
  const activeTrack = featured.tracks[trackIdx] ?? featured.tracks[0];
  const visibleDrops =
    formatFilter === "all" ? VINYL_DROPS : VINYL_DROPS.filter((d) => d.format === formatFilter);

  React.useEffect(() => {
    if (!playing) return undefined;
    const timer = window.setInterval(() => {
      setElapsedSec((prev) => (prev >= 258 ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [playing]);

  const formattedClock = `${String(Math.floor(elapsedSec / 60)).padStart(2, "0")}:${String(
    elapsedSec % 60
  ).padStart(2, "0")}`;

  const computedPeakNm = Math.min(
    690,
    Math.max(390, Math.round(featured.peakNm + (foilDeg - 45) * 0.65))
  );

  const handleLoadDrop = (drop: VinylDrop) => {
    setFeaturedId(drop.id);
    setTrackIdx(0);
    setElapsedSec(12);
    setPlaying(true);
    setFoilDeg(drop.anglePreset);
    setAngle(drop.channel);
    setStudioNotice(
      isZh
        ? `已将 ${drop.catalog}《${drop.title.zh}》载入主试听唱盘。`
        : `Loaded ${drop.catalog} "${drop.title.en}" onto the studio audition turntable.`
    );
  };

  const toggleCollect = (drop: VinylDrop) => {
    const exists = collectedIds.includes(drop.id);
    setCollectedIds((prev) => (exists ? prev.filter((id) => id !== drop.id) : [...prev, drop.id]));
    setStudioNotice(
      exists
        ? isZh
          ? `已从典藏预订袋移除 ${drop.catalog}。`
          : `Removed ${drop.catalog} from collector reservation bag.`
        : isZh
          ? `已为您锁定 ${drop.catalog} 限量编号压片（${drop.priceZh}）。`
          : `Reserved numbered pressing ${drop.catalog} (${drop.priceEn}).`
    );
  };

  const toggleWishlist = (drop: VinylDrop) => {
    const exists = wishlistIds.includes(drop.id);
    setWishlistIds((prev) => (exists ? prev.filter((id) => id !== drop.id) : [...prev, drop.id]));
  };

  const handleNavClick = (section: NavSectionId) => {
    setActiveNav(section);
    if (section === "drops") {
      setFormatFilter("all");
      setStudioNotice(
        isZh
          ? "浏览 2026 秋季全息压片限量发行目录。"
          : "Browsing Autumn 2026 limited holographic foil vinyl drops."
      );
    } else if (section === "pressings") {
      setFormatFilter("foil-lp");
      setStudioNotice(
        isZh
          ? "已筛选 180g 全息热压对开黑胶母盘版本。"
          : "Filtered to 180g embossed foil gatefold LP pressings."
      );
    } else if (section === "spatial-lab") {
      setPlaying(true);
      setFoilDeg(135);
      setAngle("opal");
      setStudioNotice(
        isZh
          ? "已开启双耳空间母带试听，切换 135° 蛋白石光路。"
          : "Spatial binaural audition active — shifted to 135° Opal reflection."
      );
    } else {
      setFormatFilter("spatial-box");
      setStudioNotice(
        isZh
          ? `藏家金库当前已锁定 ${collectedIds.length} 套版号，心愿单 ${wishlistIds.length} 套。`
          : `Collector Vault holds ${collectedIds.length} reserved edition(s) and ${wishlistIds.length} wishlisted.`
      );
    }
  };

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        {/* Studio Navigation Bar */}
        <nav
          aria-label={isZh ? "典藏馆主导航" : "Collector studio navigation"}
          className="hlg-prism-card flex flex-col gap-3 px-4 py-3 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3">
            <HlgPrismMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="hlg-display truncate text-[16px] font-bold text-[var(--hlg-ink)]">
                {isZh ? "PRISMA PRESS // 棱镜黑胶典藏馆" : "PRISMA PRESS // VINYL STUDIO"}
              </div>
              <div className="hlg-mono truncate text-[10.5px] text-[var(--hlg-ink-muted)]">
                {isZh
                  ? "全息箔压制限量黑胶 · 双耳空间音频母带厂牌"
                  : "PRISMATIC FOIL VINYL & SPATIAL AUDIO COLLECTOR STUDIO"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {(
              [
                { id: "drops", zh: "限量发行", en: "Drops" },
                { id: "pressings", zh: "典藏压片", en: "Pressings" },
                { id: "spatial-lab", zh: "声场母带", en: "Spatial Lab" },
                { id: "vault", zh: "藏家金库", en: "Vault" },
              ] as const
            ).map((item) => {
              const selected = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavClick(item.id)}
                  className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-2.5 py-1.5 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                    selected
                      ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-soft)] text-[var(--hlg-angle-text)]"
                      : "border-transparent text-[var(--hlg-ink-sub)] hover:bg-[var(--hlg-bg-surface)] hover:text-[var(--hlg-ink)]"
                  }`}
                >
                  {isZh ? item.zh : item.en}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HlgBadge tone="angle">
              <HlgIcon icon={ShoppingBag} size="xs" />
              <span>{isZh ? `已订 ${collectedIds.length}` : `BAG ${collectedIds.length}`}</span>
            </HlgBadge>
            <HlgAngleSwitcher
              angle={angle}
              onChange={(next) => {
                setAngle(next);
                setFoilDeg(next === "prism" ? 45 : 135);
              }}
              locale={locale}
            />
          </div>
        </nav>

        {studioNotice ? (
          <div
            role="status"
            className="hlg-deck flex flex-wrap items-center justify-between gap-2 px-4 py-2 text-[12px] text-[var(--hlg-angle-text)]"
          >
            <span className="font-medium">{studioNotice}</span>
            <button
              type="button"
              onClick={() => setStudioNotice(null)}
              className="hlg-mono text-[10.5px] font-semibold text-[var(--hlg-ink-muted)] hover:text-[var(--hlg-ink)]"
            >
              {isZh ? "关闭提示" : "DISMISS"}
            </button>
          </div>
        ) : null}

        {/* Interactive Hero: Collector Pitch + Turntable Audition + Angle-Responsive Holographic Sleeve */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <HlgPrismCard active shimmer className="flex h-full flex-col justify-between gap-5">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                    {featured.catalog}
                    {" // "}
                    {featured.artist}
                  </span>
                  <HlgBadge tone={featured.foilTone}>
                    <HlgIcon icon={Sparkles} size="xs" />
                    <span>{featured.foilStock[isZh ? "zh" : "en"]}</span>
                  </HlgBadge>
                </div>

                <h1 className="hlg-display mt-3.5 text-[27px] leading-[1.12] font-bold text-[var(--hlg-ink)] sm:text-[36px]">
                  {featured.title[isZh ? "zh" : "en"]}
                </h1>
                <p className="mt-2.5 max-w-[56ch] text-[14px] leading-[1.66] text-[var(--hlg-ink-sub)]">
                  {featured.subtitle[isZh ? "zh" : "en"]}
                </p>

                {/* Incidence Angle Foil Preset Rail */}
                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.1em] text-[var(--hlg-ink-muted)] uppercase">
                    {isZh ? "封套折射角" : "FOIL TILT"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {ANGLE_PRESETS.map((deg) => (
                      <button
                        key={deg}
                        type="button"
                        onClick={() => {
                          setFoilDeg(deg);
                          setAngle(deg >= 105 ? "opal" : "prism");
                        }}
                        className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-2.5 py-1 text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                          Math.abs(foilDeg - deg) <= 12
                            ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-fill)] text-[var(--hlg-on-angle)]"
                            : "border-[var(--hlg-border)] bg-[var(--hlg-bg-surface)] text-[var(--hlg-ink-sub)] hover:text-[var(--hlg-ink)]"
                        }`}
                      >
                        {deg}°
                      </button>
                    ))}
                  </div>
                </div>

                {/* Track Preview Selector & Audition Controls */}
                <div className="hlg-chamber mt-4 space-y-2.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex min-w-0 items-center gap-2">
                      <HlgButton
                        variant="primary"
                        onClick={() => setPlaying((prev) => !prev)}
                        className="px-3 py-1.5 text-[11.5px]"
                      >
                        <HlgIcon icon={playing ? Pause : Play} size="xs" />
                        <span>
                          {playing ? (isZh ? "暂停试听" : "PAUSE") : isZh ? "播放母带" : "AUDITION"}
                        </span>
                      </HlgButton>
                      <div className="min-w-0">
                        <div className="truncate text-[13px] font-semibold text-[var(--hlg-ink)]">
                          {activeTrack.title}
                        </div>
                        <div className="hlg-mono text-[10.5px] text-[var(--hlg-ink-muted)]">
                          {featured.rpm} · {featured.masterSpec}
                        </div>
                      </div>
                    </div>
                    <span className="hlg-mono text-[11.5px] font-bold text-[var(--hlg-angle-text)]">
                      {formattedClock} / {activeTrack.duration}
                    </span>
                  </div>

                  {featured.tracks.length > 1 ? (
                    <div className="flex flex-wrap gap-1.5 border-t border-[var(--hlg-border-faint)] pt-2.5">
                      {featured.tracks.map((tr, idx) => (
                        <button
                          key={tr.title}
                          type="button"
                          onClick={() => {
                            setTrackIdx(idx);
                            setElapsedSec(0);
                            setPlaying(true);
                          }}
                          className={`hlg-mono hlg-transition rounded-[var(--hlg-radius-ctrl)] border px-2.5 py-1 text-[10.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hlg-angle)] ${
                            idx === trackIdx
                              ? "border-[var(--hlg-angle)] bg-[var(--hlg-angle-soft)] text-[var(--hlg-angle-text)]"
                              : "border-[var(--hlg-border-faint)] bg-[var(--hlg-bg-card)] text-[var(--hlg-ink-sub)] hover:text-[var(--hlg-ink)]"
                          }`}
                        >
                          {tr.title}
                        </button>
                      ))}
                    </div>
                  ) : null}
                </div>
              </div>

              <div className="space-y-4">
                <HlgDispersionBar
                  peakNm={computedPeakNm}
                  filmThicknessNm={featured.filmNm}
                  incidenceDeg={foilDeg}
                  locale={locale}
                />

                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap items-center gap-2">
                    <HlgButton variant="primary" onClick={() => toggleCollect(featured)}>
                      <HlgIcon
                        icon={collectedIds.includes(featured.id) ? Check : ShoppingBag}
                        size="xs"
                      />
                      <span>
                        {collectedIds.includes(featured.id)
                          ? isZh
                            ? "已锁定版号"
                            : "Edition Reserved"
                          : isZh
                            ? `预订限量版 · ${featured.priceZh}`
                            : `Reserve Edition · ${featured.priceEn}`}
                      </span>
                    </HlgButton>
                    <HlgButton variant="outline" onClick={() => toggleWishlist(featured)}>
                      <HlgIcon icon={Heart} size="xs" />
                      <span>
                        {wishlistIds.includes(featured.id)
                          ? isZh
                            ? "已加入心愿单"
                            : "Saved"
                          : isZh
                            ? "加入心愿单"
                            : "Wishlist"}
                      </span>
                    </HlgButton>
                  </div>
                  <span className="hlg-mono text-[11.5px] font-semibold text-[var(--hlg-mint-text)]">
                    {isZh
                      ? `余量 ${featured.editionLeft} / ${featured.editionTotal} 张`
                      : `${featured.editionLeft} / ${featured.editionTotal} REMAINING`}
                  </span>
                </div>
              </div>
            </HlgPrismCard>
          </div>

          {/* Right: Angle-Responsive Holographic Foil Vinyl Sleeve + Peeking Disc + Mini Spectrum */}
          <div className="min-w-0 lg:col-span-5">
            <HlgFoilTiltCard
              angleDeg={foilDeg}
              onAngleChange={(deg) => setFoilDeg(deg)}
              shimmer
              className="flex h-full flex-col justify-between gap-4"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="hlg-mono text-[10.5px] font-semibold tracking-[0.12em] text-[var(--hlg-angle-text)] uppercase">
                  {isZh ? "移动光标感受箔面光泽" : "HOVER TO TILT FOIL SLEEVE"}
                </span>
                <HlgBadge tone="mint">
                  ED. {String(featured.editionLeft).padStart(3, "0")}/{featured.editionTotal}
                </HlgBadge>
              </div>

              {/* Sleeve + Peeking Spinning Vinyl Record Stage */}
              <div className="hlg-chamber relative flex items-center justify-between gap-3 overflow-hidden px-4 py-5">
                <div className="hlg-prism-card-active relative z-10 min-w-0 flex-1 p-3.5">
                  <div className="hlg-mono text-[9.5px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                    {featured.catalog}
                  </div>
                  <div className="hlg-display mt-1 text-[18px] leading-[1.15] font-bold text-[var(--hlg-ink)]">
                    {featured.title[isZh ? "zh" : "en"]}
                  </div>
                  <div className="hlg-mono mt-1 text-[10.5px] text-[var(--hlg-ink-sub)]">
                    {featured.artist}
                  </div>
                  <div
                    style={{ backgroundImage: "var(--hlg-active-border-grad)" }}
                    className="mt-3 h-1.5 w-full rounded-full"
                    aria-hidden="true"
                  />
                  <div className="hlg-mono mt-2 flex items-center justify-between text-[9.5px] text-[var(--hlg-ink-muted)]">
                    <span>θ={foilDeg}°</span>
                    <span className="text-[var(--hlg-iris-text)]">{computedPeakNm} NM</span>
                  </div>
                </div>

                <HlgVinylDisc
                  spinning={playing}
                  foilAngleDeg={foilDeg}
                  catalogCode={featured.catalog}
                  rpm={featured.rpm}
                  className="-ml-4 h-36 w-36 shrink-0"
                />
              </div>

              <HlgSpectrumMeter
                bands={activeTrack.bands}
                spatialWidth={angle === "opal" ? 90 : 82}
                playing={playing}
                locale={locale}
              />
            </HlgFoilTiltCard>
          </div>
        </section>

        {/* Curated Limited Holographic Vinyl Drops Grid */}
        <section className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="hlg-mono text-[10.5px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                {isZh ? "限量全息黑胶发行目录" : "CURATED HOLOGRAPHIC VINYL DROPS"}
              </div>
              <h2 className="hlg-display mt-0.5 text-[20px] font-bold text-[var(--hlg-ink)]">
                {isZh ? "2026 秋季箔压典藏版" : "Autumn 2026 Foil Pressings"}
              </h2>
            </div>
            <HlgTabs
              value={formatFilter}
              onChange={setFormatFilter}
              items={[
                { id: "all", label: isZh ? "全部版本" : "ALL" },
                { id: "foil-lp", label: isZh ? "180g 箔封" : "FOIL LP" },
                { id: "picture-disc", label: isZh ? "衍射图胶" : "PICTURE" },
                { id: "spatial-box", label: isZh ? "空间礼盒" : "BOX SET" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {visibleDrops.map((drop) => {
              const isCollected = collectedIds.includes(drop.id);
              const isWished = wishlistIds.includes(drop.id);
              const isLoaded = featured.id === drop.id;
              return (
                <HlgPrismCard key={drop.id} active={isLoaded} shimmer={isLoaded}>
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="hlg-mono text-[11px] font-bold text-[var(--hlg-angle-text)]">
                          {drop.catalog}
                        </span>
                        <HlgBadge tone={drop.foilTone}>
                          {drop.foilStock[isZh ? "zh" : "en"]}
                        </HlgBadge>
                      </div>
                      <h3 className="hlg-display mt-2 text-[17px] font-bold text-[var(--hlg-ink)]">
                        {drop.title[isZh ? "zh" : "en"]}
                      </h3>
                      <div className="hlg-mono mt-0.5 text-[11px] text-[var(--hlg-ink-muted)]">
                        {drop.artist} · {drop.masterSpec}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="hlg-mono text-[16px] font-bold text-[var(--hlg-ink)]">
                        {isZh ? drop.priceZh : drop.priceEn}
                      </div>
                      <div className="hlg-mono text-[10.5px] text-[var(--hlg-mint-text)]">
                        {drop.editionLeft}/{drop.editionTotal}
                      </div>
                    </div>
                  </div>

                  <p className="mt-2.5 text-[13px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                    {drop.subtitle[isZh ? "zh" : "en"]}
                  </p>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hlg-border-faint)] pt-3">
                    <div className="flex flex-wrap items-center gap-2">
                      <HlgButton
                        variant={isCollected ? "outline" : "primary"}
                        onClick={() => toggleCollect(drop)}
                        className="px-3 py-1.5 text-[11.5px]"
                      >
                        <HlgIcon icon={isCollected ? Check : ShoppingBag} size="xs" />
                        <span>
                          {isCollected
                            ? isZh
                              ? "已预订"
                              : "Reserved"
                            : isZh
                              ? "立即预订"
                              : "Collect"}
                        </span>
                      </HlgButton>
                      <HlgButton
                        variant="outline"
                        onClick={() => handleLoadDrop(drop)}
                        className="px-3 py-1.5 text-[11.5px]"
                      >
                        <HlgIcon icon={Disc3} size="xs" />
                        <span>
                          {isLoaded
                            ? isZh
                              ? "试听中"
                              : "On Deck"
                            : isZh
                              ? "载入试听"
                              : "Audition"}
                        </span>
                      </HlgButton>
                    </div>
                    <HlgButton
                      variant="ghost"
                      onClick={() => toggleWishlist(drop)}
                      aria-label={isZh ? `收藏 ${drop.title.zh}` : `Wishlist ${drop.title.en}`}
                      className="px-2.5 py-1.5 text-[11.5px]"
                    >
                      <HlgIcon
                        icon={Heart}
                        size="xs"
                        className={isWished ? "text-[var(--hlg-opal-text)]" : ""}
                      />
                      <span>{isWished ? (isZh ? "已收藏" : "Saved") : isZh ? "心愿" : "Save"}</span>
                    </HlgButton>
                  </div>
                </HlgPrismCard>
              );
            })}
          </div>
        </section>

        {/* Spatial Audio Master Highlights */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: Radio,
              tag: "HALF-SPEED 45 RPM",
              title: isZh ? "半速母盘直刻工艺" : "Half-Speed Lacquer Cutting",
              body: isZh
                ? "所有典藏母盘均以半速刻录保留高频空气感与瞬态细节，180g 沉重黑胶底噪低至 -72 dB。"
                : "Every master lacquer is cut at half speed to preserve high-frequency air and transient grip on 180g virgin vinyl.",
            },
            {
              icon: Layers,
              tag: "DIELECTRIC FOIL",
              title: isZh ? "热压微衍射全息封套" : "Embossed Holographic Sleeves",
              body: isZh
                ? "每一套封套均由东京与柏林印坊热压微米级光栅箔边，侧光翻转呈现青、紫、玫自然过渡。"
                : "Dielectric foil rims embossed in Tokyo and Berlin shift seamlessly across cyan, iris, and rose under grazing light.",
            },
            {
              icon: Headphones,
              tag: "24/192 SPATIAL",
              title: isZh ? "双耳全景无损母带" : "Binaural Spatial Master Access",
              body: isZh
                ? "随每张实体编号黑胶附赠独立金库凭证，可随时串流或下载 24-bit/192 kHz 空间音频母带。"
                : "Each numbered pressing includes a Collector Vault passkey unlocking 24-bit/192 kHz spatial master playback.",
            },
          ].map((pillar) => (
            <HlgPrismCard key={pillar.tag}>
              <div className="flex items-center justify-between gap-2">
                <HlgIcon icon={pillar.icon} size="md" className="text-[var(--hlg-angle-text)]" />
                <span className="hlg-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)]">
                  {pillar.tag}
                </span>
              </div>
              <h2 className="hlg-display mt-3 text-[16px] font-bold text-[var(--hlg-ink)]">
                {pillar.title}
              </h2>
              <p className="mt-1.5 text-[13px] leading-[1.62] text-[var(--hlg-ink-sub)]">
                {pillar.body}
              </p>
            </HlgPrismCard>
          ))}
        </section>

        {/* Collector Studio Footer */}
        <footer className="hlg-deck flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-[11.5px]">
          <div className="hlg-mono flex items-center gap-2 text-[var(--hlg-ink-sub)]">
            <HlgIcon icon={AudioWaveform} size="xs" className="text-[var(--hlg-angle-text)]" />
            <span>
              {isZh
                ? "PRISMA PRESS 棱镜黑胶典藏馆 · 东京 / 上海 / 柏林压片直发"
                : "PRISMA PRESS STUDIO · TOKYO / SHANGHAI / BERLIN DIRECT DISPATCH"}
            </span>
          </div>
          <span className="hlg-mono text-[var(--hlg-ink-muted)]">
            180G FOIL VINYL · 24/192 SPATIAL
          </span>
        </footer>
      </div>
    </div>
  );
}
