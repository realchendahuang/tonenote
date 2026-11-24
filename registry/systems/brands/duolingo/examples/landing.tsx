import {
  ArrowRight,
  CheckCircle2,
  Flame,
  Globe,
  Headphones,
  Sparkles,
  Trophy,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  DuoButton,
  DuoCard,
  DuoEmblem,
  DuoIcon,
  DuoProgressBar,
  DuoSparkMark,
  DuoStatPill,
  type DuoEmblemKind,
  type DuoTone,
} from "../primitives";

type Locale = "zh" | "en";

const COURSES = [
  {
    id: "es",
    code: "ES",
    zh: "西班牙语",
    en: "Spanish",
    learners: "42.8M",
    sample: "¡Buenos días!",
  },
  {
    id: "ja",
    code: "JP",
    zh: "日语",
    en: "Japanese",
    learners: "21.4M",
    sample: "おはようございます！",
  },
  {
    id: "fr",
    code: "FR",
    zh: "法语",
    en: "French",
    learners: "25.6M",
    sample: "Bonjour, mon ami !",
  },
  { id: "de", code: "DE", zh: "德语", en: "German", learners: "16.9M", sample: "Guten Morgen!" },
  { id: "ko", code: "KR", zh: "韩语", en: "Korean", learners: "18.2M", sample: "안녕하세요!" },
];

const COPY = {
  zh: {
    brand: "linguaquest",
    siteLang: "界面语言：简体中文",
    navStart: "免费开始",
    eyebrow: "免费 · 有趣 · 高效的每日 5 分钟微课",
    headline: "像玩游戏一样，开开心心学会一门新语言！",
    subhead:
      "告别枯燥词典和死记硬背。3 分钟闯关微课、开口跟读挑战、连胜火焰与实时纠错反馈，让你每天都忍不住想多刷一关。",
    primaryCta: "开始学习",
    secondaryCta: "我已有账号",
    demoBadge: "30 秒今日热身挑战",
    demoTitle: "完成下方 3 个热身动作，立刻点亮今日连胜火焰！",
    demoXpLabel: "今日热身经验值",
    demoComplete: "连胜启动！今日热身达成 🎉",
    demoActions: [
      { id: "listen", label: "听辨短句", xp: 20, tone: "green" as DuoTone },
      { id: "speak", label: "开口跟读", xp: 25, tone: "blue" as DuoTone },
      { id: "streak", label: "点亮连胜", xp: 30, tone: "orange" as DuoTone },
    ],
    courseHeader: "选择你想开启的语言赛道",
    learnersSuffix: "名学习者正在闯关",
    pillars: [
      {
        title: "免费 · 有趣 · 极速上手",
        body: "每一关只需 3 分钟，点词成句与即时绿底庆祝横幅让大脑爱上每天打卡。",
        emblem: "flame" as DuoEmblemKind,
        tint: "var(--duo-orange-soft)",
      },
      {
        title: "科学记忆曲线编排",
        body: "将高频表达、听辨与拼写揉进蜿蜒关卡路径，在刚好快遗忘时轻推复习。",
        emblem: "gem" as DuoEmblemKind,
        tint: "var(--duo-blue-soft)",
      },
      {
        title: "连胜与联赛持续激励",
        body: "连胜火焰、红心生命值与蓝宝石联赛排行榜，把自律变成轻松的每日习惯。",
        emblem: "crown" as DuoEmblemKind,
        tint: "var(--duo-yellow-soft)",
      },
    ],
  },
  en: {
    brand: "linguaquest",
    siteLang: "SITE LANGUAGE: ENGLISH",
    navStart: "GET STARTED",
    eyebrow: "FREE · FUN · EFFECTIVE 5-MINUTE LESSONS",
    headline: "The free, fun, and effective way to learn a language!",
    subhead:
      "Trade dry textbooks for bite-sized lessons, interactive speaking drills, streak flames, and instant feedback that make daily practice effortless.",
    primaryCta: "GET STARTED",
    secondaryCta: "I ALREADY HAVE AN ACCOUNT",
    demoBadge: "30-SECOND WARM-UP QUEST",
    demoTitle: "Try three quick warm-up drills below to ignite your daily streak!",
    demoXpLabel: "Daily Warm-Up XP",
    demoComplete: "Streak ignited! Warm-up goal unlocked!",
    demoActions: [
      { id: "listen", label: "Listen", xp: 20, tone: "green" as DuoTone },
      { id: "speak", label: "Speak", xp: 25, tone: "blue" as DuoTone },
      { id: "streak", label: "Streak", xp: 30, tone: "orange" as DuoTone },
    ],
    courseHeader: "Pick a course to start your path",
    learnersSuffix: "active learners",
    pillars: [
      {
        title: "Free. Fun. Effective.",
        body: "Quick 3-minute quests with tactile word tiles and green celebratory banners build joyful habits.",
        emblem: "flame" as DuoEmblemKind,
        tint: "var(--duo-orange-soft)",
      },
      {
        title: "Backed by Learning Science",
        body: "Spaced repetition and bite-sized listening drills adapt gently along a winding skill path.",
        emblem: "gem" as DuoEmblemKind,
        tint: "var(--duo-blue-soft)",
      },
      {
        title: "Stay Motivated Daily",
        body: "Streak flames, heart lives, daily chests, and friendly leagues keep momentum alive.",
        emblem: "crown" as DuoEmblemKind,
        tint: "var(--duo-yellow-soft)",
      },
    ],
  },
};

export default function DuolingoLandingExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [courseId, setCourseId] = React.useState("es");
  const [xp, setXp] = React.useState(35);
  const [popKey, setPopKey] = React.useState(0);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const activeCourse = COURSES.find((c) => c.id === courseId) ?? COURSES[0]!;
  const xpPct = Math.min(100, xp);

  const handleArcadePush = (label: string, gain: number) => {
    setXp((prev) => (prev >= 100 ? gain : Math.min(100, prev + gain)));
    setLastAction(label);
    setPopKey((k) => k + 1);
  };

  return (
    <div className="duo-canvas min-h-full w-full">
      {/* Crisp Top Global Navigation */}
      <header className="sticky top-0 z-20 border-b-2 border-[var(--duo-border)] bg-[var(--duo-bg)]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex min-w-0 items-center gap-2.5">
            <DuoSparkMark className="h-9 w-9 shrink-0" />
            <span
              style={{ fontFamily: "var(--duo-font-display)", color: "var(--duo-green-ink)" }}
              className="truncate text-xl font-bold tracking-[-0.02em]"
            >
              {t.brand}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden items-center gap-1.5 text-xs font-extrabold tracking-wider text-[var(--duo-ink-muted)] uppercase sm:inline-flex">
              <DuoIcon icon={Globe} size="xs" />
              {t.siteLang}
            </span>
            <DuoButton size="sm" tone="green" onClick={() => handleArcadePush(t.navStart, 20)}>
              {t.navStart}
            </DuoButton>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-8 px-4 py-7 sm:px-6 sm:py-10">
        {/* Hero Split Section */}
        <section className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Left Copy & Signature 4px 3D Push Buttons */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <span
              style={{
                backgroundColor: "var(--duo-green-soft)",
                color: "var(--duo-green-ink)",
              }}
              className="inline-flex items-center gap-1.5 rounded-xl px-3 py-1 text-xs font-extrabold tracking-wider uppercase"
            >
              <DuoIcon icon={Sparkles} size="xs" />
              {t.eyebrow}
            </span>

            <h1
              style={{ fontFamily: "var(--duo-font-display)" }}
              className="text-3xl leading-[1.14] font-bold tracking-[-0.02em] text-[var(--duo-ink)] sm:text-[42px]"
            >
              {t.headline}
            </h1>

            <p className="text-[15px] leading-relaxed font-semibold text-[var(--duo-ink-secondary)]">
              {t.subhead}
            </p>

            {/* Authentic Stacked/Wrapped 3D Lip CTA Pair */}
            <div className="flex flex-col gap-3 pt-1 sm:max-w-sm">
              <DuoButton
                size="lg"
                tone="green"
                className="w-full"
                onClick={() => handleArcadePush(t.primaryCta, 35)}
              >
                {t.primaryCta}
                <DuoIcon icon={ArrowRight} size="sm" />
              </DuoButton>

              <DuoButton
                size="lg"
                tone="outline"
                className="w-full"
                onClick={() => handleArcadePush(t.secondaryCta, 15)}
              >
                {t.secondaryCta}
              </DuoButton>
            </div>
          </div>

          {/* Right Live 4px 3D Push-Button Interactive Showcase */}
          <div className="min-w-0 lg:col-span-6">
            <DuoCard lifted className="space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{
                    backgroundColor: "var(--duo-blue-soft)",
                    color: "var(--duo-blue-ink)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-extrabold tracking-wider uppercase"
                >
                  <DuoIcon icon={Zap} size="xs" />
                  {t.demoBadge}
                </span>

                <div className="flex items-center gap-1">
                  <DuoStatPill kind="flame" value={14} />
                  <DuoStatPill kind="heart" value={5} />
                </div>
              </div>

              {/* Clean-Room Character Callout Bubble */}
              <div className="flex items-center gap-3.5 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-3.5">
                <div className="duo-bob shrink-0">
                  <DuoSparkMark className="h-12 w-12" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="text-[11px] font-extrabold tracking-wider text-[var(--duo-blue-ink)] uppercase">
                    {isZh ? activeCourse.zh : activeCourse.en} · {activeCourse.code}
                  </div>
                  <div
                    style={{ fontFamily: "var(--duo-font-display)" }}
                    className="truncate text-lg font-bold text-[var(--duo-ink)]"
                  >
                    {activeCourse.sample}
                  </div>
                  <div className="text-xs font-semibold text-[var(--duo-ink-muted)]">
                    {t.demoTitle}
                  </div>
                </div>
              </div>

              {/* Glossy Sheen XP Bar */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
                  <span className="text-[var(--duo-ink-secondary)]">{t.demoXpLabel}</span>
                  <span
                    key={popKey}
                    style={{
                      fontFamily: "var(--duo-font-mono)",
                      color: xpPct >= 100 ? "var(--duo-orange-ink)" : "var(--duo-green-ink)",
                    }}
                    className="duo-pop tabular-nums"
                  >
                    {xpPct} / 100 XP
                  </span>
                </div>
                <DuoProgressBar percent={xpPct} tone={xpPct >= 100 ? "yellow" : "green"} />
              </div>

              {/* Three Tactile 4px 3D Arcade Keys */}
              <div className="grid grid-cols-3 gap-2.5">
                {t.demoActions.map((act) => (
                  <DuoButton
                    key={act.id}
                    size="sm"
                    tone={act.tone}
                    className="w-full flex-col gap-0.5 py-2.5 text-[11px]"
                    onClick={() => handleArcadePush(act.label, act.xp)}
                  >
                    <span>{act.label}</span>
                    <span
                      style={{ fontFamily: "var(--duo-font-mono)" }}
                      className="text-[10px] opacity-90"
                    >
                      +{act.xp} XP
                    </span>
                  </DuoButton>
                ))}
              </div>

              {xpPct >= 100 ? (
                <div
                  key={`done-${popKey}`}
                  style={{
                    backgroundColor: "var(--duo-green-soft)",
                    borderColor: "var(--duo-green)",
                    color: "var(--duo-green-ink)",
                  }}
                  className="duo-pop flex items-center justify-center gap-2 rounded-2xl border-2 px-3 py-2.5 text-xs font-extrabold"
                >
                  <DuoIcon icon={CheckCircle2} size="sm" />
                  {t.demoComplete}
                </div>
              ) : lastAction ? (
                <div className="flex items-center justify-between rounded-xl bg-[var(--duo-bg-subtle)] px-3 py-2 text-xs font-bold text-[var(--duo-ink-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <DuoIcon icon={Headphones} size="xs" className="text-[var(--duo-blue)]" />
                    {isZh ? `刚完成「${lastAction}」` : `Completed "${lastAction}"`}
                  </span>
                  <span
                    style={{ fontFamily: "var(--duo-font-mono)", color: "var(--duo-green-ink)" }}
                    className="font-extrabold"
                  >
                    {100 - xpPct} XP {isZh ? "解锁宝箱" : "to chest"}
                  </span>
                </div>
              ) : null}
            </DuoCard>
          </div>
        </section>

        {/* Course Switcher Strip */}
        <section className="space-y-3 border-y-2 border-[var(--duo-border)] py-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xs font-extrabold tracking-wider text-[var(--duo-ink-muted)] uppercase">
              {t.courseHeader}
            </h2>
            <span className="text-xs font-extrabold text-[var(--duo-blue-ink)]">
              {activeCourse.learners} {t.learnersSuffix}
            </span>
          </div>

          <div className="flex flex-wrap gap-2.5">
            {COURSES.map((c) => {
              const selected = c.id === courseId;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCourseId(c.id)}
                  style={{
                    borderColor: selected ? "var(--duo-blue)" : "var(--duo-border)",
                    borderBottomColor: selected ? "var(--duo-blue-lip)" : "var(--duo-border)",
                    backgroundColor: selected ? "var(--duo-blue-soft)" : "var(--duo-surface)",
                    color: selected ? "var(--duo-blue-ink)" : "var(--duo-ink)",
                  }}
                  className="duo-tile inline-flex items-center gap-2 px-3.5 py-2 text-xs font-extrabold"
                >
                  <span
                    style={{
                      backgroundColor: selected ? "var(--duo-blue)" : "var(--duo-bg-subtle)",
                      color: selected ? "var(--duo-on-blue)" : "var(--duo-ink-secondary)",
                      fontFamily: "var(--duo-font-mono)",
                    }}
                    className="rounded-md px-1.5 py-0.5 text-[10px] font-extrabold"
                  >
                    {c.code}
                  </span>
                  <span>{isZh ? c.zh : c.en}</span>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3 Gamified Learning Pillar Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.pillars.map((p) => (
            <DuoCard key={p.title} lifted className="flex min-w-0 flex-col gap-3 p-5">
              <div
                style={{ backgroundColor: p.tint }}
                className="flex h-12 w-12 items-center justify-center rounded-2xl"
              >
                <DuoEmblem kind={p.emblem} className="h-8 w-8" />
              </div>
              <h3
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="text-lg font-bold text-[var(--duo-ink)]"
              >
                {p.title}
              </h3>
              <p className="text-xs leading-relaxed font-semibold text-[var(--duo-ink-secondary)]">
                {p.body}
              </p>
            </DuoCard>
          ))}
        </section>

        {/* Subtle Footer Metric Strip */}
        <footer className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] px-4 py-3 text-xs font-extrabold text-[var(--duo-ink-muted)]">
          <span className="inline-flex items-center gap-1.5">
            <DuoIcon icon={Flame} size="xs" className="text-[var(--duo-orange)]" />
            {isZh
              ? "每天 5 分钟 · 轻松养成语言学习连胜习惯"
              : "5 minutes a day · Build a joyful daily language streak"}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <DuoIcon icon={Trophy} size="xs" className="text-[var(--duo-yellow-ink)]" />
            {isZh ? "蓝宝石联赛 · 免费闯关" : "Sapphire League · Free"}
          </span>
        </footer>
      </main>
    </div>
  );
}
