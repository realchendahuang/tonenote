import * as React from "react";
import {
  ArrowRight,
  Calendar,
  MapPin,
  Sparkles,
  Ticket,
  Zap,
} from "lucide-react";
import {
  MemBadge,
  MemBrandMark,
  MemButton,
  MemCard,
  MemIcon,
  MemShapeStamp,
  MemSquiggleDivider,
  MemZebraRibbon,
  type MemPattern,
  type MemShapeKind,
  type MemTone,
} from "../primitives";

type Locale = "zh" | "en";

const COPY = {
  zh: {
    brand: "ZIGZAG '86 · 波普造物节",
    nav: ["展区导览", "互动贴纸", "创作者访谈"],
    navCta: "领取快闪门票",
    dateBadge: "10月18–20日 · 米兰 × 上海快闪",
    headline: "把无聊的直线折成波浪，让几何重新欢呼！",
    subhead:
      "致敬 1980 年代索特萨斯后现代设计精神的创意艺术节：48 个独立波普展位、实时水磨石/波点海报墙、黑胶合成器舞台与零拘束色彩派对。",
    primaryCta: "预约展期通行证",
    secondaryCta: "切换海报纹理",
    passClaimed: "已预留早鸟波普通行证 #86-POP",
    patternLabel: "实时海报底纹切换",
    patterns: {
      terrazzo: "水磨石彩屑",
      polka: "双色波点",
      zebra: "斑马斜纹",
      grid: "米兰方格",
    },
    posterBadge: "2026 POP-UP EXHIBITION",
    posterTitle: "形态追随玩趣",
    posterSub: "3 天 · 48 展位 · 6 场合成器现场",
    pavilions: [
      {
        title: "索特萨斯灯具与图腾厅",
        body: "用亮黄圆球、珊瑚三角与拱门层叠出不合常规却过目难忘的家具与平面装置。",
        stamp: "arch" as MemShapeKind,
        badge: "A 馆 · 几何",
        badgeTone: "yellow" as MemTone,
        cardTone: "soft-yellow" as const,
      },
      {
        title: "水磨石与斑马纹印坊",
        body: "现场亲手丝印波点、斑马角带与水磨石彩屑海报，带走你的限量编号波普画报。",
        stamp: "confetti" as MemShapeKind,
        badge: "B 馆 · 纹理",
        badgeTone: "teal" as MemTone,
        cardTone: "soft-teal" as const,
      },
      {
        title: "霓虹波普黑胶与问答台",
        body: "80 年代复古合成器轮播、设计师快问快答，以及可盖章收集的 6 枚展位贴纸。",
        stamp: "burst" as MemShapeKind,
        badge: "C 馆 · 现场",
        badgeTone: "coral" as MemTone,
        cardTone: "soft-coral" as const,
      },
    ],
  },
  en: {
    brand: "ZIGZAG '86 Pop Festival",
    nav: ["Exhibitions", "Sticker Board", "Creator Q&A"],
    navCta: "Claim Pass",
    dateBadge: "Oct 18–20 · Milan × Pop-Up Hall",
    headline: "Bend straight lines into squiggles. Let geometry throw a party.",
    subhead:
      "A joyful 1980s Ettore Sottsass-inspired design festival featuring 48 pop-up booths, live CSS terrazzo & polka poster backdrops, synth vinyl sets, and unapologetic color blocking.",
    primaryCta: "Reserve Festival Pass",
    secondaryCta: "Cycle Pattern",
    passClaimed: "Early-Bird Pop Pass Reserved · #86-POP",
    patternLabel: "Live Poster Pattern Switcher",
    patterns: {
      terrazzo: "Terrazzo",
      polka: "Polka Dots",
      zebra: "Zebra Stripes",
      grid: "Milan Grid",
    },
    posterBadge: "POP-UP EXHIBITION",
    posterTitle: "Form Follows Fun",
    posterSub: "3 Days · 48 Booths · 6 Synth Sets",
    pavilions: [
      {
        title: "Sottsass Totem Pavilion",
        body: "Stacked yellow spheres, coral triangles, and bold geometric arches celebrating playful postmodern form.",
        stamp: "arch" as MemShapeKind,
        badge: "Hall A · Shapes",
        badgeTone: "yellow" as MemTone,
        cardTone: "soft-yellow" as const,
      },
      {
        title: "Terrazzo & Zebra Print Lab",
        body: "Pull fresh screen-prints layered with polka dots, zebra corner strips, and vibrant confetti speckles.",
        stamp: "confetti" as MemShapeKind,
        badge: "Hall B · Patterns",
        badgeTone: "teal" as MemTone,
        cardTone: "soft-teal" as const,
      },
      {
        title: "Vinyl Synth & Sticker Lounge",
        body: "Spin 1980s analog synth records, join creator pop-art trivia, and stamp 6 collectible booth badges.",
        stamp: "burst" as MemShapeKind,
        badge: "Hall C · Live",
        badgeTone: "coral" as MemTone,
        cardTone: "soft-coral" as const,
      },
    ],
  },
};

const PATTERN_KEYS: Array<Exclude<MemPattern, "squiggle">> = [
  "terrazzo",
  "polka",
  "zebra",
  "grid",
];

const PATTERN_CLASS: Record<Exclude<MemPattern, "squiggle">, string> = {
  terrazzo: "mem-pattern-terrazzo",
  polka: "mem-pattern-polka",
  zebra: "mem-pattern-zebra",
  grid: "mem-pattern-grid",
};

export default function MemphisPopLandingExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const [pattern, setPattern] = React.useState<Exclude<MemPattern, "squiggle">>("terrazzo");
  const [claimed, setClaimed] = React.useState(false);

  const cyclePattern = () => {
    const nextIdx = (PATTERN_KEYS.indexOf(pattern) + 1) % PATTERN_KEYS.length;
    setPattern(PATTERN_KEYS[nextIdx]);
  };

  return (
    <div className="mem-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Bold 2px-Ink Festival Nav */}
        <header className="mem-card flex flex-wrap items-center justify-between gap-3 rounded-2xl px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <MemBrandMark className="h-9 w-9 shrink-0" />
            <span
              style={{ fontFamily: "var(--mem-font-display)" }}
              className="truncate text-base font-extrabold tracking-[-0.02em] text-[var(--mem-ink)]"
            >
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-extrabold text-[var(--mem-ink-secondary)] md:flex">
            {t.nav.map((item) => (
              <span key={item} className="cursor-default transition-colors hover:text-[var(--mem-ink)]">
                {item}
              </span>
            ))}
          </nav>

          <MemButton size="sm" tone="royal" onClick={() => setClaimed(true)}>
            <MemIcon icon={Ticket} size="xs" />
            {t.navCta}
          </MemButton>
        </header>

        {/* Exhibition Hero Poster */}
        <MemCard tone="paper" ribbon className="p-5 sm:p-8">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            {/* Left High-Energy Copy */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2">
                <MemBadge tone="yellow">
                  <MemIcon icon={Calendar} size="xs" />
                  {t.dateBadge}
                </MemBadge>
              </div>

              <h1
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-3xl leading-[1.12] font-extrabold tracking-[-0.025em] text-[var(--mem-ink)] sm:text-4xl"
              >
                {t.headline}
              </h1>

              <MemSquiggleDivider color="var(--mem-teal)" />

              <p className="text-sm leading-relaxed text-[var(--mem-ink-secondary)] sm:text-[15px]">
                {t.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <MemButton size="lg" tone="yellow" onClick={() => setClaimed(true)}>
                  {t.primaryCta}
                  <MemIcon icon={ArrowRight} size="sm" />
                </MemButton>
                <MemButton size="lg" tone="coral" onClick={cyclePattern}>
                  <MemIcon icon={Sparkles} size="sm" />
                  {t.secondaryCta}
                </MemButton>
              </div>

              {claimed ? (
                <div className="mem-pop-in">
                  <MemBadge tone="teal">
                    <MemIcon icon={Zap} size="xs" />
                    {t.passClaimed}
                  </MemBadge>
                </div>
              ) : null}
            </div>

            {/* Right Interactive Live-Pattern Exhibition Poster */}
            <div className="min-w-0 space-y-3 lg:col-span-6">
              <div
                style={{
                  borderColor: "var(--mem-border)",
                  boxShadow: "var(--mem-shadow-lg)",
                }}
                className={`relative overflow-hidden rounded-2xl border-2 bg-[var(--mem-surface-alt)] p-5 sm:p-6 ${PATTERN_CLASS[pattern]}`}
              >
                <div className="flex items-start justify-between gap-3">
                  <MemShapeStamp kind="squiggle" className="mem-tilt-float h-12 w-12 shrink-0" />
                  <MemShapeStamp kind="zigzag" className="h-12 w-12 shrink-0" />
                </div>

                {/* Solid Framed Poster Core */}
                <div className="mem-card my-4 space-y-2.5 rounded-xl p-4 text-center">
                  <MemBadge tone="berry">{t.posterBadge}</MemBadge>
                  <div
                    style={{ fontFamily: "var(--mem-font-display)" }}
                    className="text-2xl font-extrabold tracking-[-0.02em] text-[var(--mem-ink)]"
                  >
                    {t.posterTitle}
                  </div>
                  <div className="inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--mem-ink-secondary)]">
                    <MemIcon icon={MapPin} size="xs" />
                    {t.posterSub}
                  </div>
                </div>

                <MemZebraRibbon className="h-3 w-full rounded-md" />
              </div>

              {/* Pattern Switcher Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] px-3 py-2.5">
                <span className="text-[11px] font-extrabold text-[var(--mem-ink-secondary)]">
                  {t.patternLabel}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PATTERN_KEYS.map((key) => (
                    <MemButton
                      key={key}
                      size="sm"
                      tone={pattern === key ? "teal" : "paper"}
                      onClick={() => setPattern(key)}
                    >
                      {t.patterns[key]}
                    </MemButton>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </MemCard>

        <MemSquiggleDivider color="var(--mem-coral)" />

        {/* Bottom 3 Exhibition Pavilion Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.pavilions.map((pav) => (
            <MemCard
              key={pav.title}
              tone={pav.cardTone}
              ribbon
              className="min-w-0 space-y-3 p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <MemShapeStamp kind={pav.stamp} className="h-12 w-12 shrink-0" />
                <MemBadge tone={pav.badgeTone}>{pav.badge}</MemBadge>
              </div>
              <h2
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-lg font-extrabold text-[var(--mem-ink)]"
              >
                {pav.title}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--mem-ink-secondary)]">
                {pav.body}
              </p>
            </MemCard>
          ))}
        </section>
      </div>
    </div>
  );
}
