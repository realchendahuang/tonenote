import { ArrowRight, Disc3, Flame, Gauge, Radio, Sparkles, Tv, Zap } from "lucide-react";
import * as React from "react";
import {
  VaporBadge,
  VaporButton,
  VaporChromeCard,
  VaporHorizonBackdrop,
  VaporIcon,
  VaporMark,
  VaporSegmented,
  VaporVhsOsd,
} from "../primitives";

type LandingLocale = "zh" | "en";
type StationKey = "midnight" | "mallsoft" | "arcade";
type MediaFormat = "all" | "cassette" | "vinyl" | "laserdisc";

interface StationPreset {
  key: StationKey;
  freq: string;
  accent: "magenta" | "cyan" | "gold";
  speed: "cruise" | "turbo" | "paused";
  name: { zh: string; en: string };
  bpm: string;
  tagline: { zh: string; en: string };
}

const STATIONS: StationPreset[] = [
  {
    key: "midnight",
    freq: "FM 88.4",
    accent: "magenta",
    speed: "cruise",
    name: { zh: "午夜高速电台", en: "MIDNIGHT DRIVE FM" },
    bpm: "118 BPM",
    tagline: {
      zh: "落日海滨公路、模拟合成器贝斯与 VHS 磁带颗粒感。",
      en: "Coastal midnight highways, analog poly-synths, and warm VHS tape grit.",
    },
  },
  {
    key: "mallsoft",
    freq: "FM 94.2",
    accent: "cyan",
    speed: "cruise",
    name: { zh: "霓虹中庭广场", en: "MALLSOFT ATRIUM" },
    bpm: "92 BPM",
    tagline: {
      zh: "柔和薰衣草奶油日光、大理石柱廊与慢速混响萨克斯。",
      en: "Pastel lavender atrium daylight, chrome escalators, and lush slow-tempo reverb.",
    },
  },
  {
    key: "arcade",
    freq: "FM 107.9",
    accent: "gold",
    speed: "turbo",
    name: { zh: "街机涡轮脉冲", en: "ARCADE OVERDRIVE" },
    bpm: "136 BPM",
    tagline: {
      zh: "高能电光青脉冲、16-bit 合成鼓机与全速激光地平线。",
      en: "High-voltage electric cyan pulses, 808 drum machines, and turbo laser grids.",
    },
  },
];

interface ReleaseItem {
  id: string;
  catalog: string;
  format: Exclude<MediaFormat, "all">;
  year: string;
  title: { zh: string; en: string };
  artist: { zh: string; en: string };
  duration: string;
}

const RELEASES: ReleaseItem[] = [
  {
    id: "rel-1",
    catalog: "VAP-001",
    format: "cassette",
    year: "1987",
    title: { zh: "午夜霓虹海岸线 (Chrome CrO2)", en: "Neon Coastline 1987 (Chrome CrO2)" },
    artist: { zh: "合成波电台乐团", en: "Pacific Synth Ensemble" },
    duration: "46:18",
  },
  {
    id: "rel-2",
    catalog: "VAP-014",
    format: "vinyl",
    year: "1986",
    title: { zh: "品红落日双碟典藏 180g", en: "Magenta Horizon Double LP 180g" },
    artist: { zh: "星光模拟实验室", en: "Starlight Analog Lab" },
    duration: "52:04",
  },
  {
    id: "rel-3",
    catalog: "VAP-029",
    format: "laserdisc",
    year: "1988",
    title: { zh: "东京中庭广场实景录影带", en: "Atrium Plaza Visual Anthology" },
    artist: { zh: "千禧光影档案", en: "Chrome Arcade Visuals" },
    duration: "64:00",
  },
  {
    id: "rel-4",
    catalog: "VAP-042",
    format: "cassette",
    year: "1989",
    title: { zh: "涡轮街机午夜精选 B 面", en: "Turbo Arcade Night Sessions Side B" },
    artist: { zh: "电光高速计划", en: "Outrun Telemetry Club" },
    duration: "38:45",
  },
];

export default function VaporwaveLandingExample({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";

  const [stationKey, setStationKey] = React.useState<StationKey>("midnight");
  const [scanlines, setScanlines] = React.useState(true);
  const [formatFilter, setFormatFilter] = React.useState<MediaFormat>("all");
  const [reservedIds, setReservedIds] = React.useState<string[]>(["rel-1"]);

  const activeStation = STATIONS.find((s) => s.key === stationKey) ?? STATIONS[0];
  const visibleReleases =
    formatFilter === "all" ? RELEASES : RELEASES.filter((r) => r.format === formatFilter);

  const toggleReserve = (id: string) => {
    setReservedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="vap-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Retro Chrome Navbar */}
        <header
          style={{ borderColor: "var(--vap-border-strong)" }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b pb-4"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <VaporMark className="h-7 w-7 shrink-0" />
            <div className="min-w-0">
              <div className="vap-display text-sm font-extrabold tracking-[0.08em] text-[var(--vap-ink)]">
                SUNSET // 1987
              </div>
              <div className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                {activeStation.freq} · {activeStation.bpm}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <VaporVhsOsd
              mode={activeStation.speed === "turbo" ? "FF" : "PLAY"}
              timestamp="1987-11-22"
              channel={activeStation.freq}
            />
            <VaporButton size="sm" variant="chrome" onClick={() => setScanlines((v) => !v)}>
              <VaporIcon icon={Tv} size="xs" />
              <span>
                {scanlines
                  ? isZh
                    ? "扫描线: 开"
                    : "SCANLINES: ON"
                  : isZh
                    ? "扫描线: 关"
                    : "SCANLINES: OFF"}
              </span>
            </VaporButton>
          </div>
        </header>

        {/* Hero Section: Dedicated 3D Laser Horizon Stage + High-Contrast Editorial Deck */}
        <section className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
          <VaporChromeCard
            accent="magenta"
            className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-6"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <VaporBadge tone="magenta" solid>
                  <VaporIcon icon={Radio} size="xs" />
                  <span>{activeStation.freq}</span>
                </VaporBadge>
                <VaporBadge tone="cyan" solid>
                  {isZh ? "80s 合成波 · 蒸汽波" : "80s SYNTHWAVE · OUTRUN"}
                </VaporBadge>
                <VaporBadge tone="gold" solid>
                  HI-FI STEREO
                </VaporBadge>
              </div>

              <h1 className="vap-display text-[clamp(2rem,5vw,3.4rem)] font-black leading-[1.06] text-[var(--vap-ink)]">
                {isZh ? (
                  <>
                    驰骋午夜激光网格，
                    <br />
                    重燃 1987 落日霓虹。
                  </>
                ) : (
                  <>
                    CRUISE THE LASER GRID.
                    <br />
                    CHROME SUNSET 1987.
                  </>
                )}
              </h1>

              <p className="mt-4 max-w-[54ch] text-sm leading-relaxed text-[var(--vap-ink-secondary)] sm:text-[15px]">
                {isZh ? activeStation.tagline.zh : activeStation.tagline.en}
              </p>

              {/* Interactive Station Frequency Selector */}
              <div className="mt-5 space-y-2">
                <div className="vap-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--vap-ink-muted)]">
                  {isZh
                    ? "切换 FM 合成波频道（联动地平线速度与配色）"
                    : "TUNE FM PRESET (UPDATES HORIZON GRID)"}
                </div>
                <VaporSegmented
                  value={stationKey}
                  onChange={setStationKey}
                  options={STATIONS.map((s) => ({
                    value: s.key,
                    label: isZh ? `${s.freq} ${s.name.zh}` : `${s.freq} ${s.name.en}`,
                  }))}
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <VaporButton
                variant="magenta"
                onClick={() =>
                  setStationKey((k) =>
                    k === "midnight" ? "mallsoft" : k === "mallsoft" ? "arcade" : "midnight"
                  )
                }
              >
                <VaporIcon icon={Zap} size="xs" />
                <span>{isZh ? "切台至下一频道" : "NEXT FM STATION"}</span>
                <VaporIcon icon={ArrowRight} size="xs" />
              </VaporButton>
              <VaporButton variant="cyan" onClick={() => setFormatFilter("cassette")}>
                <VaporIcon icon={Disc3} size="xs" />
                <span>{isZh ? "浏览磁带发行" : "BROWSE CASSETTES"}</span>
              </VaporButton>
            </div>
          </VaporChromeCard>

          {/* Right Column: Live 3D Horizon Viewport + Telemetry Strip */}
          <VaporChromeCard
            accent="cyan"
            className="flex min-w-0 flex-col justify-between p-4 sm:p-5 lg:col-span-6"
          >
            <VaporHorizonBackdrop
              speed={activeStation.speed}
              scanlines={scanlines}
              accent={activeStation.accent}
              osdMode={activeStation.speed === "turbo" ? "FF" : "PLAY"}
              osdTimestamp="1987-11-22"
              channel={`${activeStation.freq} · ${activeStation.bpm}`}
              heightClass="h-60 sm:h-72"
            />

            <div className="mt-4 grid grid-cols-3 gap-2.5">
              <div
                style={{
                  borderColor: "var(--vap-border)",
                  backgroundColor: "var(--vap-elevated)",
                }}
                className="min-w-0 rounded-[6px] border p-3"
              >
                <div className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                  {isZh ? "地平线视角" : "HORIZON"}
                </div>
                <div className="vap-display mt-1 text-sm font-bold text-[var(--vap-cyan-text)]">
                  3D 60°
                </div>
              </div>
              <div
                style={{
                  borderColor: "var(--vap-border)",
                  backgroundColor: "var(--vap-elevated)",
                }}
                className="min-w-0 rounded-[6px] border p-3"
              >
                <div className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                  {isZh ? "当前节拍" : "TEMPO"}
                </div>
                <div className="vap-display mt-1 text-sm font-bold text-[var(--vap-magenta-text)]">
                  {activeStation.bpm}
                </div>
              </div>
              <div
                style={{
                  borderColor: "var(--vap-border)",
                  backgroundColor: "var(--vap-elevated)",
                }}
                className="min-w-0 rounded-[6px] border p-3"
              >
                <div className="vap-mono text-[10px] text-[var(--vap-ink-muted)]">
                  {isZh ? "音频制式" : "TAPE EQ"}
                </div>
                <div className="vap-display mt-1 text-sm font-bold text-[var(--vap-gold-text)]">
                  CrO2 70μs
                </div>
              </div>
            </div>
          </VaporChromeCard>
        </section>

        {/* Four Aesthetic Pillars */}
        <section className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              icon: Gauge,
              tone: "cyan" as const,
              code: "01",
              zhTitle: "3D 透视激光网格",
              enTitle: "3D Laser Grid",
              zhDesc: "沿着 60° 无限延伸的品红激光公路极速巡航，重现 1987 午夜街机片头氛围。",
              enDesc:
                "Infinite 60-degree magenta laser highway scrolling smoothly beneath twin wireframe peaks.",
            },
            {
              icon: Flame,
              tone: "gold" as const,
              code: "02",
              zhTitle: "横纹切割 Outrun 落日",
              enTitle: "Segmented Sunset",
              zhDesc: "落日金至品红渐变圆盘与逐级加宽的水平地平线切槽，定格经典 80s 海报灵魂。",
              enDesc:
                "Gold-to-magenta solar disc sliced by widening horizontal scan gaps over twin peaks.",
            },
            {
              icon: Tv,
              tone: "magenta" as const,
              code: "03",
              zhTitle: "VHS 时间戳与铬金框",
              enTitle: "VHS OSD & Chrome",
              zhDesc: "高对比 PLAY ▶ 1987-11-22 录像带时间戳与顶边镜面金属高光面板。",
              enDesc:
                "Crisp PLAY ▶ 1987-11-22 camcorder stamps paired with specular chrome deck bezels.",
            },
            {
              icon: Sparkles,
              tone: "violet" as const,
              code: "04",
              zhTitle: "Mallsoft 霓虹中庭",
              enTitle: "Mallsoft Atrium Plaza",
              zhDesc: "午后玻璃穹顶、柔和薰衣草大理石柱廊与漫反射混响萨克斯音色循环。",
              enDesc:
                "Sunlit 1980s atrium skylines, pastel lavender marble corridors, and slow-reverb synth loops.",
            },
          ].map((item) => (
            <VaporChromeCard key={item.code} accent="none" className="min-w-0 p-4">
              <div className="mb-3 flex items-center justify-between">
                <VaporBadge tone={item.tone}>{item.code}</VaporBadge>
                <VaporIcon icon={item.icon} size="md" className="text-[var(--vap-cyan-text)]" />
              </div>
              <h2 className="vap-display text-sm font-bold text-[var(--vap-ink)]">
                {isZh ? item.zhTitle : item.enTitle}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--vap-ink-secondary)]">
                {isZh ? item.zhDesc : item.enDesc}
              </p>
            </VaporChromeCard>
          ))}
        </section>

        {/* Filterable Physical Media Catalog (Cassette / Vinyl / Laserdisc) */}
        <section>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="vap-display text-base font-bold text-[var(--vap-ink)] sm:text-lg">
                {isZh ? "1987 模拟实体发行目录" : "1987 ANALOG EDITION CATALOG"}
              </h2>
              <p className="vap-mono text-xs text-[var(--vap-ink-muted)]">
                {isZh
                  ? `已收藏 ${reservedIds.length} 张实体唱片 · 支持按介质筛选`
                  : `${reservedIds.length} EDITIONS SAVED · FILTER BY FORMAT`}
              </p>
            </div>
            <VaporSegmented
              value={formatFilter}
              onChange={setFormatFilter}
              options={[
                { value: "all", label: isZh ? "全部" : "ALL" },
                { value: "cassette", label: isZh ? "磁带" : "CASSETTE" },
                { value: "vinyl", label: isZh ? "黑胶" : "VINYL" },
                { value: "laserdisc", label: isZh ? "激光碟" : "LASERDISC" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
            {visibleReleases.map((rel) => {
              const saved = reservedIds.includes(rel.id);
              return (
                <VaporChromeCard
                  key={rel.id}
                  accent={saved ? "cyan" : "none"}
                  className="flex min-w-0 flex-wrap items-center justify-between gap-3 p-4"
                >
                  <div className="min-w-0 flex-1">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <VaporBadge
                        tone={
                          rel.format === "cassette"
                            ? "magenta"
                            : rel.format === "vinyl"
                              ? "cyan"
                              : "gold"
                        }
                      >
                        {rel.format}
                      </VaporBadge>
                      <span className="vap-mono text-[11px] text-[var(--vap-ink-muted)]">
                        {rel.catalog} · {rel.year} · {rel.duration}
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[var(--vap-ink)]">
                      {isZh ? rel.title.zh : rel.title.en}
                    </h3>
                    <div className="mt-0.5 text-xs text-[var(--vap-ink-secondary)]">
                      {isZh ? rel.artist.zh : rel.artist.en}
                    </div>
                  </div>
                  <VaporButton
                    size="sm"
                    variant={saved ? "gold" : "chrome"}
                    onClick={() => toggleReserve(rel.id)}
                  >
                    <span>
                      {saved
                        ? isZh
                          ? "已收入磁带盒"
                          : "IN CRATE"
                        : isZh
                          ? "加入收藏"
                          : "ADD TO CRATE"}
                    </span>
                  </VaporButton>
                </VaporChromeCard>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
