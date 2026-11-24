import { ArrowRight, Disc3, Film, Home, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  McaAtomicMotif,
  McaBadge,
  McaButton,
  McaCutoutCard,
  McaIcon,
  McaStarburstMark,
  type McaAccent,
  type McaMotifId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface EraShowcase {
  id: string;
  code: string;
  year: string;
  motif: McaMotifId;
  accent: Exclude<McaAccent, "none">;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
  tag: { zh: string; en: string };
}

const SHOWCASES: EraShowcase[] = [
  {
    id: "title-cards",
    code: "SP59-01",
    year: "1958",
    motif: "bass-cutout",
    accent: "tangerine",
    title: {
      zh: "手工剪纸电影片头与动态字标",
      en: "CUT-PAPER FILM TITLES & KINETIC TYPE",
    },
    subtitle: { zh: "焦橘与胡桃木的银幕序曲", en: "Burnt tangerine & walnut cinema prologues" },
    summary: {
      zh: "以略带手工剪裁错落的几何色块与手绘感无衬线字标，将沉重剧目浓缩成 90 秒过目难忘的视觉谜面。",
      en: "Distills whole cinema narratives into crisp hand-cut trapezoids, playful asymmetric letterforms, and warm burnt-tangerine tension.",
    },
    tag: { zh: "剪纸片头", en: "TITLE ART" },
  },
  {
    id: "desert-pavilion",
    code: "SP59-02",
    year: "1959",
    motif: "desert-pavilion",
    accent: "turquoise",
    title: {
      zh: "棕榈泉蝴蝶屋顶与沙漠玻璃宅",
      en: "PALM SPRINGS BUTTERFLY-ROOF PAVILIONS",
    },
    subtitle: {
      zh: "松石泳池、通风花砖与柚木格栅",
      en: "Turquoise pools, breeze blocks & teak louvers",
    },
    summary: {
      zh: "轻盈上扬的 V 形蝴蝶屋檐将加州晴空引入室内，镂空混凝土通风砖在暖灰泥墙面投下几何日光菱格。",
      en: "Soaring V-shaped butterfly roofs open sunlit stucco interiors to turquoise pool reflections and diamond breeze-block shadows.",
    },
    tag: { zh: "沙漠现代建筑", en: "DESERT MODERN" },
  },
  {
    id: "hifi-sleeves",
    code: "SP59-03",
    year: "1961",
    motif: "starburst-clock",
    accent: "avocado",
    title: {
      zh: "高保真黑胶封套与原子星芒沙龙",
      en: "HI-FI VINYL SLEEVES & ATOMIC LOUNGE",
    },
    subtitle: {
      zh: "牛油果绿、芥末黄与立体声唱针",
      en: "Avocado olive, mustard starbursts & 33⅓ RPM",
    },
    summary: {
      zh: "融合八角星芒挂钟、回旋镖边桌与双色套印唱片封套，定格 1950–60 年代面向太空纪元的明朗现代主义。",
      en: "Pairs eight-point starbursts, boomerang coffee tables, and tactile two-tone record sleeves celebrating postwar design optimism.",
    },
    tag: { zh: "黑胶封套", en: "HI-FI SLEEVE" },
  },
];

export default function MidcenturyAtomicLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState(SHOWCASES[0].id);
  const [breezePattern, setBreezePattern] = React.useState(true);

  const active = SHOWCASES.find((s) => s.id === selectedId) ?? SHOWCASES[0];

  const pillars = [
    {
      code: "01",
      accent: "tangerine" as const,
      icon: Film,
      title: isZh ? "剪纸有机几何" : "Cut-Paper Organic Geometry",
      body: isZh
        ? "不对称梯形、回旋镖与肾形圆角赋予界面轻快的手工温度，告别冰冷工业直线。"
        : "Asymmetric trapezoids, boomerangs, and kidney pills infuse interfaces with warm handcrafted wit.",
    },
    {
      code: "02",
      accent: "turquoise" as const,
      icon: Home,
      title: isZh ? "暖灰泥 × 柚木昼夜厅" : "Sunlit Stucco & Teak Lounge",
      body: isZh
        ? "浅色如棕榈泉午后白墙，深色似胡桃木黑胶听音室，五色原子色板在昼夜空间中皆明快从容。"
        : "Daylit Palm Springs stucco flips cleanly into a smoked teak hi-fi lounge with crisp readability across all five atomic hues.",
    },
    {
      code: "03",
      accent: "avocado" as const,
      icon: Disc3,
      title: isZh ? "承前启后的黄金时代" : "Bridging Deco & Memphis",
      body: isZh
        ? "褪去 1920s Art Deco 的繁复金饰，先于 1980s Memphis 的荧光反叛，恰逢纯粹明朗的 1959 黄金年代。"
        : "Sheds 1920s Art Deco chrome while staying warmer and more grounded than 1980s neon Memphis.",
    },
  ];

  return (
    <div
      className={`mca-root min-h-full w-full overflow-x-hidden ${breezePattern ? "mca-breeze-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-pop)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-2 px-4 py-3.5 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <McaStarburstMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="mca-display text-sm font-extrabold tracking-[0.02em] sm:text-base">
                SOLSTICE PALM STUDIO 59 · {isZh ? "棕榈泉原子设计所" : "ATOMIC MODERN ARCHIVE"}
              </div>
              <div className="mca-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--mca-ink-muted)]">
                PALM SPRINGS · 1950–1965 · STARBURST &amp; TEAK
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <McaButton variant="surface" size="sm" onClick={() => setBreezePattern((v) => !v)}>
              <McaIcon icon={Sun} size="xs" />
              <span>
                {breezePattern
                  ? isZh
                    ? "隐藏花砖底纹"
                    : "Hide Breeze Grid"
                  : isZh
                    ? "显示花砖底纹"
                    : "Show Breeze Grid"}
              </span>
            </McaButton>
            <McaButton
              variant="tangerine"
              size="sm"
              pill
              onClick={() => {
                const idx = SHOWCASES.findIndex((s) => s.id === selectedId);
                setSelectedId(SHOWCASES[(idx + 1) % SHOWCASES.length].id);
              }}
            >
              <span>{isZh ? "下一主题展板" : "Next Showcase"}</span>
              <McaIcon icon={ArrowRight} size="xs" />
            </McaButton>
          </div>
        </header>

        {/* Hero Lounge Stage */}
        <section
          style={{
            borderColor: "var(--mca-border)",
            backgroundColor: "var(--mca-bg-elevated)",
            borderRadius: "var(--mca-radius-cut)",
            boxShadow: "var(--mca-shadow-cut)",
          }}
          className="grid grid-cols-1 overflow-hidden border-2 lg:grid-cols-12"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:border-r-2 lg:border-[var(--mca-border)]">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <McaBadge tone={active.accent}>{active.code}</McaBadge>
                <McaBadge tone="mustard">{active.year}</McaBadge>
                <McaBadge tone="walnut">{active.tag[locale]}</McaBadge>
              </div>
              <h1 className="mca-display text-3xl leading-[1.04] font-extrabold sm:text-4xl lg:text-[44px]">
                {active.title[locale]}
              </h1>
              <div className="mca-mono mt-2 text-xs font-semibold tracking-[0.06em] text-[var(--mca-turquoise-text)]">
                {active.subtitle[locale]}
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--mca-ink-secondary)] sm:text-base">
                {active.summary[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {SHOWCASES.map((item) => (
                <McaButton
                  key={item.id}
                  size="sm"
                  pill
                  variant={item.id === active.id ? item.accent : "surface"}
                  onClick={() => setSelectedId(item.id)}
                >
                  {`${item.year} · ${item.tag[locale]}`}
                </McaButton>
              ))}
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--mca-bg-surface)" }}
            className="flex min-w-0 flex-col justify-between border-t-2 border-[var(--mca-border)] p-5 lg:col-span-5 lg:border-t-0"
          >
            <McaAtomicMotif motif={active.motif} className="h-48 w-full" />
            <div className="mt-4 grid grid-cols-5 gap-1.5" aria-hidden="true">
              <div
                style={{
                  backgroundColor: "var(--mca-tangerine)",
                  borderColor: "var(--mca-border)",
                }}
                className="h-3 rounded-full border"
              />
              <div
                style={{ backgroundColor: "var(--mca-avocado)", borderColor: "var(--mca-border)" }}
                className="h-3 rounded-full border"
              />
              <div
                style={{
                  backgroundColor: "var(--mca-turquoise)",
                  borderColor: "var(--mca-border)",
                }}
                className="h-3 rounded-full border"
              />
              <div
                style={{ backgroundColor: "var(--mca-mustard)", borderColor: "var(--mca-border)" }}
                className="h-3 rounded-full border"
              />
              <div
                style={{
                  backgroundColor: "var(--mca-walnut-fill)",
                  borderColor: "var(--mca-border)",
                }}
                className="h-3 rounded-full border"
              />
            </div>
            <div className="mca-mono mt-3 flex items-center justify-between text-[11px] font-semibold text-[var(--mca-ink-muted)]">
              <span>{isZh ? "棕榈泉五色原子色带" : "FIVE-HUE ATOMIC SPECTRUM"}</span>
              <span className="text-[var(--mca-tangerine-text)]">1959</span>
            </div>
          </div>
        </section>

        {/* Three Midcentury Pillars */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <McaCutoutCard key={p.code} accent={p.accent} code={`NOTE ${p.code}`} title={p.title}>
              <div
                style={{
                  backgroundColor: "var(--mca-bg-surface)",
                  borderColor: "var(--mca-border)",
                  borderRadius: "var(--mca-radius-pill)",
                }}
                className="mb-3 inline-flex border-2 p-2"
              >
                <McaIcon icon={p.icon} size="md" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--mca-ink-secondary)]">{p.body}</p>
            </McaCutoutCard>
          ))}
        </section>

        {/* Curated Motif Gallery */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="mca-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--mca-tangerine-text)]">
                {isZh ? "原子时代标志母题" : "SIGNATURE ATOMIC MOTIFS"}
              </div>
              <h2 className="mca-display mt-1 text-2xl font-extrabold">
                {isZh ? "星芒、回旋镖与通风花砖" : "STARBURSTS, BOOMERANGS & BREEZE BLOCKS"}
              </h2>
            </div>
            <McaBadge tone="avocado">
              <McaIcon icon={Sparkles} size="xs" />
              <span>{isZh ? "1959 原子星芒插画" : "ATOMIC STARBURSTS"}</span>
            </McaBadge>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                code: "M-01",
                accent: "tangerine" as const,
                motif: "boomerang-lounge" as McaMotifId,
                title: isZh ? "回旋镖胡桃木边桌" : "Boomerang Teak Table",
                spec: "1956 · OILED WALNUT + ENAMEL",
              },
              {
                code: "M-02",
                accent: "turquoise" as const,
                motif: "breeze-block" as McaMotifId,
                title: isZh ? "棕榈泉菱格通风砖墙" : "Palm Springs Breeze Screen",
                spec: "1959 · CAST STUCCO 300MM",
              },
              {
                code: "M-03",
                accent: "mustard" as const,
                motif: "atomic-orbit" as McaMotifId,
                title: isZh ? "太空纪元三轨原子徽记" : "Space-Age Tri-Orbit Emblem",
                spec: "1962 · BRASS WIRE + LACQUER",
              },
            ].map((card) => (
              <McaCutoutCard
                key={card.code}
                accent={card.accent}
                code={card.code}
                title={card.title}
              >
                <McaAtomicMotif motif={card.motif} className="mb-3 h-32 w-full" />
                <div className="mca-mono text-xs font-semibold text-[var(--mca-ink-muted)]">
                  {card.spec}
                </div>
              </McaCutoutCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
