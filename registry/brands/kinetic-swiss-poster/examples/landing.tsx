import { AudioWaveform, Compass, Grid2x2, Music2 } from "lucide-react";
import * as React from "react";
import {
  KntBadge,
  KntButton,
  KntCroppedNumeral,
  KntHallMark,
  KntIcon,
  KntKineticBars,
  KntPosterCard,
  KntPosterStage,
  type KntPosterId,
  type KntRatioMode,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedConcert {
  id: string;
  opus: string;
  numeral: string;
  composition: KntPosterId;
  ratio: KntRatioMode;
  defaultAngle: number;
  title: { zh: string; en: string };
  composers: string;
  date: string;
  tempo: string;
  summary: { zh: string; en: string };
}

const CONCERTS: ReadonlyArray<FeaturedConcert> = [
  {
    id: "musica-viva",
    opus: "KHL-64-01 · MUSICA VIVA",
    numeral: "64",
    composition: "acoustic-arcs",
    ratio: "sqrt2",
    defaultAngle: 30,
    title: { zh: "声学同心弧 · 贝多芬与韦伯恩", en: "ACOUSTIC ARCS · BEETHOVEN / WEBERN" },
    composers: "BEETHOVEN · WEBERN · SCHOENBERG",
    date: "14 NOV 1964 · 20:00",
    tempo: "128 BPM · 440 HZ",
    summary: {
      zh: "以同心圆弧逐级递增的几何声浪呼应十二音序列结构，电光音乐厅钴蓝与信号朱红在粉笔白海报纸上形成强烈空间震动。",
      en: "Concentric stepped arcs translate twelve-tone acoustic density into high-voltage electric cobalt and signal vermilion spatial geometry.",
    },
  },
  {
    id: "crescendo",
    opus: "KHL-64-02 · DIAGONAL CRESCENDO",
    numeral: "02",
    composition: "diagonal-crescendo",
    ratio: "fibonacci",
    defaultAngle: 30,
    title: {
      zh: "斜向 √2 渐强柱 · 巴托克打击乐之夜",
      en: "DIAGONAL CRESCENDO · BARTOK PERCUSSION",
    },
    composers: "BARTOK · VARESE · XENAKIS",
    date: "27 NOV 1964 · 20:30",
    tempo: "144 BPM · -30° AXIS",
    summary: {
      zh: "依 1 : 1.414 : 2 : 2.828 数学级数斜切排布的粗重排版柱，把打击乐渐强节拍直接化作充满速度感的 1960 年代苏黎世街头海报。",
      en: "Mathematically stepped bars pitched on a charged 30-degree axis project percussion crescendo directly across a razor-cut poster plane.",
    },
  },
  {
    id: "polyphony",
    opus: "KHL-64-04 · BASEL COUNTERPOINT",
    numeral: "88",
    composition: "polyphonic-spiral",
    ratio: "harmonic",
    defaultAngle: 15,
    title: { zh: "复调螺线 · 巴塞尔室内乐对位专场", en: "POLYPHONIC SPIRAL · BASEL CHAMBER" },
    composers: "STRAVINSKY · BERG · BOULEZ",
    date: "11 DEC 1964 · 19:45",
    tempo: "112 BPM · 1:2:4",
    summary: {
      zh: "致敬巴塞尔海报学派的极端黑白图底张力，交错圆弧与越界裁切巨幅数字在舞台黑曜与粉笔白之间完成零妥协反相。",
      en: "Interlocking harmonic arcs and edge-cropped numerals channel Basel School figure-ground tension across stark chalk and stage obsidian.",
    },
  },
];

export default function KineticSwissPosterLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(CONCERTS[0].id);
  const [angle, setAngle] = React.useState(CONCERTS[0].defaultAngle);
  const [showGrid, setShowGrid] = React.useState(true);

  const active = CONCERTS.find((c) => c.id === activeId) ?? CONCERTS[0];

  const handleSelectConcert = (concert: FeaturedConcert) => {
    setActiveId(concert.id);
    setAngle(concert.defaultAngle);
  };

  const pillars = [
    {
      index: "01",
      icon: AudioWaveform,
      title: isZh ? "巨幅裁切无衬线数字" : "EDGE-CROPPED GROTESK NUMERALS",
      body: isZh
        ? "超大号 900 字重无衬线数字紧贴 overflow-hidden 边框利落裁切，把原本克制的瑞士网格推向充满戏剧爆发力的音乐会海报视觉中心。"
        : "Monumental weight-900 numerals slice boldly against overflow-hidden frame boundaries, pushing Swiss discipline into explosive poster drama.",
    },
    {
      index: "02",
      icon: Compass,
      title: isZh ? "数学级数斜向与垂直节奏柱" : "STEPPED √2 DIAGONAL & VERTICAL BARS",
      body: isZh
        ? "所有色带与条柱皆按 √2、斐波那契或谐波比例递增，配合 15°/30°/45° 声学斜轴把乐谱节奏直译为可交互的平面动力学。"
        : "Every chromatic bar follows strict √2, Fibonacci, or harmonic step ratios pitched onto charged diagonal axes for unmistakable kinetic cadence.",
    },
    {
      index: "03",
      icon: Music2,
      title: isZh ? "18.28:1 粉笔白 / 黑曜极性" : "18.28:1 CHALK & STAGE OBSIDIAN",
      body: isZh
        ? "冷冽粉笔白与舞台黑曜构筑双极性最高对比，电光音乐厅钴蓝与信号朱红全链路超越 WCAG 2.1 AA。"
        : "Stark chalk white and stage obsidian anchor an 18.28:1 baseline ignited by electric concert cobalt and signal vermilion verified >= 4.5:1 AA.",
    },
  ];

  return (
    <div
      className={`knt-root min-h-full w-full overflow-x-hidden ${showGrid ? "knt-poster-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Stark Inverted Stage Masthead Ribbon */}
        <header className="knt-stage-band flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <KntHallMark className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="knt-mono text-[10px] font-bold tracking-[0.16em] uppercase opacity-80">
                KLANGHALLE LIMMAT · NEUE MUSIK ARCHIV · SAISON 1964
              </div>
              <div className="knt-display text-lg font-black uppercase sm:text-xl">
                {isZh
                  ? "利马特声响厅 · 瑞士动态音乐会海报季"
                  : "KLANGHALLE LIMMAT · KINETIC SEASON 64"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <KntButton
              size="sm"
              variant={showGrid ? "cobalt" : "chalk"}
              onClick={() => setShowGrid((v) => !v)}
            >
              <KntIcon icon={Grid2x2} size="xs" />
              {isZh
                ? showGrid
                  ? "斜轴网格：开"
                  : "斜轴网格：关"
                : showGrid
                  ? "Grid: On"
                  : "Grid: Off"}
            </KntButton>
            <KntBadge tone="vermilion" solid>
              AXIS -{angle}°
            </KntBadge>
          </div>
        </header>

        {/* Hero 7 / 5 Kinetic Poster Composition */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <KntPosterCard
            className="lg:col-span-7"
            index={active.opus}
            tag={active.tempo}
            bleedNumeral={active.numeral}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <div className="knt-mono text-[11px] font-bold tracking-[0.14em] text-[var(--knt-vermilion-text)] uppercase">
                    {active.composers}
                  </div>
                  <h1 className="knt-display mt-2 text-3xl leading-[1.02] font-black text-[var(--knt-ink)] uppercase sm:text-4xl">
                    {isZh ? active.title.zh : active.title.en}
                  </h1>
                </div>
                <div
                  style={{
                    borderColor: "var(--knt-border-strong)",
                    backgroundColor: "var(--knt-bg-surface)",
                  }}
                  className="relative h-24 w-28 shrink-0 overflow-hidden border-2 p-2"
                >
                  <span className="knt-mono text-[9px] font-bold text-[var(--knt-ink-muted)]">
                    NO.
                  </span>
                  <div className="absolute -right-1.5 -bottom-2.5">
                    <KntCroppedNumeral value={active.numeral} tone="cobalt" size="md" />
                  </div>
                </div>
              </div>

              {/* Stepped Mathematical Typographic Rhythm Bar */}
              <KntKineticBars ratio={active.ratio} orientation="horizontal" accent="cobalt" />

              <p className="text-[14.5px] leading-relaxed font-medium text-[var(--knt-ink-secondary)]">
                {isZh ? active.summary.zh : active.summary.en}
              </p>

              {/* Concert Switcher */}
              <div className="space-y-2 border-t-2 border-[var(--knt-border-strong)] pt-4">
                <div className="knt-mono text-[10px] font-bold tracking-[0.12em] text-[var(--knt-ink-muted)] uppercase">
                  {isZh ? "切换 1964 乐季海报主题：" : "SWITCH 1964 CONCERT POSTER:"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {CONCERTS.map((c) => (
                    <KntButton
                      key={c.id}
                      size="sm"
                      variant={c.id === active.id ? "cobalt" : "chalk"}
                      onClick={() => handleSelectConcert(c)}
                    >
                      {c.numeral} ·{" "}
                      {isZh ? c.title.zh.split("·")[0].trim() : c.title.en.split("·")[0].trim()}
                    </KntButton>
                  ))}
                </div>
              </div>

              {/* Live Axis Angle Modulation */}
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--knt-border)] pt-3">
                <span className="knt-mono text-[10px] font-bold text-[var(--knt-cobalt-text)] uppercase">
                  {active.date}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="knt-mono text-[10px] font-bold text-[var(--knt-ink-muted)]">
                    {isZh ? "倾角：" : "AXIS:"}
                  </span>
                  {[0, 15, 30, 45].map((deg) => (
                    <KntButton
                      key={deg}
                      size="sm"
                      variant={angle === deg ? "vermilion" : "chalk"}
                      onClick={() => setAngle(deg)}
                    >
                      -{deg}°
                    </KntButton>
                  ))}
                </div>
              </div>
            </div>
          </KntPosterCard>

          {/* Right Live SVG Concert Poster Frame */}
          <KntPosterCard
            className="lg:col-span-5"
            tone="surface"
            index="STAGE"
            tag={`AXIS -${angle}° · ${active.ratio.toUpperCase()}`}
          >
            <div key={`${active.id}-${angle}`} className="knt-bar-step space-y-3">
              <KntPosterStage
                composition={active.composition}
                angle={angle}
                numeral={active.numeral}
                showGrid={showGrid}
                className="h-64 w-full"
              />
              <div className="knt-stage-band flex items-center justify-between px-3 py-2">
                <span className="knt-mono text-[10px] font-bold tracking-[0.12em] uppercase">
                  KLANGHALLE · ZÜRICH / BASEL
                </span>
                <span className="knt-mono text-[10px] font-bold">
                  {active.opus.split("·")[0].trim()}
                </span>
              </div>
            </div>
          </KntPosterCard>
        </div>

        {/* Three Expressive Kinetic Poster Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <KntPosterCard key={p.index} index={p.index} bleedNumeral={p.index}>
              <div className="flex items-center gap-2 text-[var(--knt-cobalt-text)]">
                <KntIcon icon={p.icon} size="md" />
                <h2 className="knt-display text-base font-black text-[var(--knt-ink)] uppercase">
                  {p.title}
                </h2>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--knt-ink-secondary)]">
                {p.body}
              </p>
            </KntPosterCard>
          ))}
        </div>
      </div>
    </div>
  );
}
