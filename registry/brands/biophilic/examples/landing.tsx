import * as React from "react";
import {
  ArrowRight,
  Compass,
  Droplets,
  Feather,
  Leaf,
  Sprout,
  Sun,
} from "lucide-react";
import {
  BioBadge,
  BioBrandLeaf,
  BioBreathingOrb,
  BioButton,
  BioCard,
  BioContourRings,
  BioIcon,
  BioLeafSprig,
  type BioShape,
  type BioSprigKind,
  type BioTone,
} from "../primitives";

type Locale = "zh" | "en";

const COPY = {
  zh: {
    brand: "林隙 · Silvan",
    nav: ["植物养护", "草本手记", "昼夜节律"],
    navCta: "开启今日吐纳",
    pill: "可持续植物疗愈 · 昼夜平衡",
    headline: "让数字空间像林间晨雾一样，可以缓慢呼吸。",
    subhead:
      "远离高饱和信息流与冰冷直角表格。用温润亚麻纸底、非对称鹅卵石曲面与 4-7-8 生理呼吸节律，陪伴你的每日植护、草本手记与静心片刻。",
    primaryCta: "进入今日植护仪式",
    secondaryCta: "阅读秋日草本手记",
    ritualToast: "已为你点亮今日林隙静心印记",
    stats: [
      { label: "室内微气候", value: "62% 湿度", icon: "dew" as const },
      { label: "自然光照窗", value: "6.4 小时", icon: "sun" as const },
      { label: "连续静息日", value: "18 天", icon: "leaf" as const },
    ],
    pillarsTitle: "有机自然主义三项原则",
    pillars: [
      {
        title: "非对称鹅卵石几何",
        body: "以 28px / 18px 对角柔和圆角与叶片切线替代刚硬矩形，让视线沿着自然弧度平缓游走。",
        tone: "sage" as BioTone,
        shape: "pebble" as BioShape,
        sprig: "eucalyptus" as BioSprigKind,
      },
      {
        title: "大地原生低噪色盘",
        body: "从亚麻原布、燕麦陶土、鼠尾草叶到赤陶暖土，在明暗昼夜之间始终保持舒适护眼的 WCAG AA+ 对比度。",
        tone: "terracotta" as BioTone,
        shape: "leaf" as BioShape,
        sprig: "seed" as BioSprigKind,
      },
      {
        title: "不催促的呼吸节律",
        body: "以 4-7-8 缓慢吐纳与细微叶脉摆动取代焦虑红点，把专注与修复的主动权交还给当下。",
        tone: "dew" as BioTone,
        shape: "stone" as BioShape,
        sprig: "droplet" as BioSprigKind,
      },
    ],
  },
  en: {
    brand: "Silvan Sanctuary",
    nav: ["Botanical Rituals", "Apothecary Journal", "Circadian Calm"],
    navCta: "Begin Breathing",
    pill: "Sustainable Botanical Craft · Circadian Calm",
    headline: "A quiet digital sanctuary designed to breathe like morning canopy.",
    subhead:
      "Step away from stark grids and urgent feeds. Warm unbleached linen, asymmetric pebble vessels, and a live 4-7-8 breathing cadence hold space for daily plant care and mindful reflection.",
    primaryCta: "Start Daily Ritual",
    secondaryCta: "Read Autumn Journal",
    ritualToast: "Today's quiet canopy mark has been recorded",
    stats: [
      { label: "Conservatory Humidity", value: "62% RH", icon: "dew" as const },
      { label: "Natural Daylight", value: "6.4 hrs", icon: "sun" as const },
      { label: "Mindful Cadence", value: "18 days", icon: "leaf" as const },
    ],
    pillarsTitle: "Three Pillars of Organic Biophilic Craft",
    pillars: [
      {
        title: "Asymmetric Pebble Vessels",
        body: "Diagonally paired 28px and 18px corners echo river stones and botanical leaves rather than mechanical rectangles.",
        tone: "sage" as BioTone,
        shape: "pebble" as BioShape,
        sprig: "eucalyptus" as BioSprigKind,
      },
      {
        title: "Earth-Pigment Polarity",
        body: "Warm Linen, Oat Clay, Sage Leaf, and Terracotta Earth transition gently into Forest Dusk with verified AA+ legibility.",
        tone: "terracotta" as BioTone,
        shape: "leaf" as BioShape,
        sprig: "seed" as BioSprigKind,
      },
      {
        title: "Physiological Breath Rhythm",
        body: "Guided 4-7-8 pacing and subtle botanical contour rings restore unhurried attention with zero notification anxiety.",
        tone: "dew" as BioTone,
        shape: "stone" as BioShape,
        sprig: "droplet" as BioSprigKind,
      },
    ],
  },
};

export default function BiophilicLandingExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const [ritualMarked, setRitualMarked] = React.useState(false);

  return (
    <div className="bio-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Serene Linen Navigation */}
        <header className="bio-card-surface bio-pebble flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2.5">
            <BioBrandLeaf className="h-8 w-8 shrink-0" />
            <span
              style={{ fontFamily: "var(--bio-font-display)" }}
              className="truncate text-base font-semibold tracking-[-0.015em] text-[var(--bio-ink)]"
            >
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-6 text-xs font-semibold text-[var(--bio-ink-secondary)] md:flex">
            {t.nav.map((item) => (
              <span key={item} className="cursor-default transition-colors hover:text-[var(--bio-ink)]">
                {item}
              </span>
            ))}
          </nav>

          <BioButton size="sm" tone="terracotta" onClick={() => setRitualMarked(true)}>
            <BioIcon icon={Sprout} size="xs" />
            {t.navCta}
          </BioButton>
        </header>

        {/* Main Split Sanctuary Hero */}
        <BioCard tone="linen" shape="pebble" className="relative overflow-hidden p-5 sm:p-8">
          <div className="pointer-events-none absolute -top-12 -left-16 h-64 w-64 opacity-50">
            <BioContourRings />
          </div>

          <div className="relative z-10 grid gap-7 lg:grid-cols-12 lg:items-center">
            {/* Left Copy & Actions */}
            <div className="min-w-0 space-y-5 lg:col-span-6">
              <BioBadge tone="sage">
                <BioIcon icon={Leaf} size="xs" />
                {t.pill}
              </BioBadge>

              <h1
                style={{ fontFamily: "var(--bio-font-display)" }}
                className="text-3xl leading-[1.18] font-semibold tracking-[-0.02em] text-[var(--bio-ink)] sm:text-4xl"
              >
                {t.headline}
              </h1>

              <p className="text-sm leading-[1.75] text-[var(--bio-ink-secondary)] sm:text-[15px]">
                {t.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <BioButton size="lg" tone="sage" onClick={() => setRitualMarked(true)}>
                  {t.primaryCta}
                  <BioIcon icon={ArrowRight} size="sm" />
                </BioButton>
                <BioButton size="lg" tone="linen" onClick={() => setRitualMarked(false)}>
                  <BioIcon icon={Feather} size="sm" />
                  {t.secondaryCta}
                </BioButton>
              </div>

              {ritualMarked ? (
                <div className="inline-flex items-center gap-1.5 rounded-full border border-[var(--bio-border)] bg-[var(--bio-sage-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--bio-sage-ink)]">
                  <BioIcon icon={Sprout} size="xs" />
                  {t.ritualToast}
                </div>
              ) : null}

              {/* Grounded Nature Telemetry Strip */}
              <div className="grid grid-cols-3 gap-2.5 pt-2">
                {t.stats.map((st) => {
                  const IconComp =
                    st.icon === "dew" ? Droplets : st.icon === "sun" ? Sun : Compass;
                  return (
                    <div
                      key={st.label}
                      className="bio-oat-surface bio-stone min-w-0 space-y-1 p-3"
                    >
                      <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--bio-ink-muted)]">
                        <BioIcon icon={IconComp} size="xs" />
                        <span className="truncate">{st.label}</span>
                      </div>
                      <div
                        style={{ fontFamily: "var(--bio-font-display)" }}
                        className="truncate text-sm font-semibold text-[var(--bio-ink)] sm:text-base"
                      >
                        {st.value}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Interactive 4-7-8 Guided Breathing Pace Orb */}
            <div className="min-w-0 lg:col-span-6">
              <BioBreathingOrb locale={locale} />
            </div>
          </div>
        </BioCard>

        {/* Bottom 3 Organic Biophilic Pillars */}
        <section className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <h2
              style={{ fontFamily: "var(--bio-font-display)" }}
              className="text-lg font-semibold text-[var(--bio-ink)]"
            >
              {t.pillarsTitle}
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.pillars.map((item) => (
              <BioCard
                key={item.title}
                tone={item.tone}
                shape={item.shape}
                className="min-w-0 space-y-3 p-5"
              >
                <BioLeafSprig kind={item.sprig} className="h-12 w-12 shrink-0" />
                <h3
                  style={{ fontFamily: "var(--bio-font-display)" }}
                  className="text-base font-semibold text-[var(--bio-ink)]"
                >
                  {item.title}
                </h3>
                <p className="text-xs leading-[1.7] text-[var(--bio-ink-secondary)]">
                  {item.body}
                </p>
              </BioCard>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
