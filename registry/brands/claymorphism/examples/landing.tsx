import * as React from "react";
import {
  ArrowRight,
  Check,
  Flame,
  Play,
  Sparkles,
  Star,
} from "lucide-react";
import {
  ClayBadge,
  ClayBrandOrb,
  ClayButton,
  ClayCard,
  ClayIcon,
  ClayProgressRing,
  ClaySpotToken,
  type ClaySpotKind,
  type ClayTone,
} from "../primitives";

type Locale = "zh" | "en";

const COPY = {
  zh: {
    brand: "Mochi Quest",
    nav: ["习惯工坊", "微课闪卡", "奖章墙"],
    navCta: "免费体验",
    pill: "每日 5 分钟 · 零压力养成",
    headline: "把枯燥的日常打卡，捏成软乎乎的快乐习惯。",
    subhead:
      "告别冰冷表格与焦虑红点。温润的 3D 哑光黏土卡片、三层立体光影与软弹果冻触感，让每一次微小的完成都像按下一块解压软糖。",
    primaryCta: "开启今日轻任务",
    secondaryCta: "先捏一下徽章",
    streakBadge: "14 天温柔连胜",
    levelBadge: "Lv.8 陶瓷匠人",
    focusLabel: "专注",
    xpToast: "点击徽章可收集灵光 XP",
    miniTitle: "今日迷你热身（点一点试试）",
    miniTasks: [
      { id: "water", label: "喝一杯温水", xp: "+15 XP", tone: "mint" as ClayTone },
      { id: "stretch", label: "伸展肩颈 60 秒", xp: "+20 XP", tone: "peach" as ClayTone },
      { id: "read", label: "读完 3 页灵感笔记", xp: "+25 XP", tone: "lavender" as ClayTone },
    ],
    miniDone: "太棒了！今日热身全部完成",
    features: [
      {
        title: "三层立体黏土触感",
        body: "左上柔光、右下同色内深影与彩色漂浮影叠合，让每一块功能卡片都像温润手工软陶。",
        tone: "lavender" as ClayTone,
        spot: "spark" as ClaySpotKind,
      },
      {
        title: "5 分钟微任务闭环",
        body: "将大目标拆成随手可点的软弹胶囊，不追求完美主义，只放大每一次轻盈开始。",
        tone: "mint" as ClayTone,
        spot: "sprout" as ClaySpotKind,
      },
      {
        title: "不焦虑的温柔连胜",
        body: "用奶油暖调与可收集的 3D 陶瓷奖章陪伴成长，偶尔休息也能优雅保住连胜温度。",
        tone: "peach" as ClayTone,
        spot: "trophy" as ClaySpotKind,
      },
    ],
  },
  en: {
    brand: "Mochi Quest",
    nav: ["Habit Studio", "Flashcards", "Trophies"],
    navCta: "Try Free",
    pill: "5-Min Daily Quests · Zero Guilt",
    headline: "Turn daily habits into joyful, squishy little wins.",
    subhead:
      "Trade stark spreadsheets for warm 3D matte-clay tiles, triple-layer studio highlights, and elastic bounce that make every tiny check-in feel genuinely rewarding.",
    primaryCta: "Start 5-Min Quest",
    secondaryCta: "Squish a Badge",
    streakBadge: "14-Day Streak",
    levelBadge: "Lv.8 Clay Crafter",
    focusLabel: "Focus",
    xpToast: "Tap floating clay badges for bonus XP",
    miniTitle: "Today's Mini Warm-Up (Tap to Complete)",
    miniTasks: [
      { id: "water", label: "Drink a glass of water", xp: "+15 XP", tone: "mint" as ClayTone },
      { id: "stretch", label: "60-second shoulder stretch", xp: "+20 XP", tone: "peach" as ClayTone },
      { id: "read", label: "Read 3 pages of notes", xp: "+25 XP", tone: "lavender" as ClayTone },
    ],
    miniDone: "Lovely! All warm-up quests complete",
    features: [
      {
        title: "Triple-Layer Soft 3D Depth",
        body: "Top-left specular highlights, tinted inner rims, and buoyant colored shadows give every block warm ceramic tactility.",
        tone: "lavender" as ClayTone,
        spot: "spark" as ClaySpotKind,
      },
      {
        title: "Bite-Sized Micro Quests",
        body: "Break overwhelming goals into squishy 5-minute tiles designed to celebrate showing up gently.",
        tone: "mint" as ClayTone,
        spot: "sprout" as ClaySpotKind,
      },
      {
        title: "Gentle, Guilt-Free Streaks",
        body: "Collect sculpted 3D clay trophies and warm streak flames that encourage rhythm without burnout.",
        tone: "peach" as ClayTone,
        spot: "trophy" as ClaySpotKind,
      },
    ],
  },
};

export default function ClaymorphismLandingExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const [checked, setChecked] = React.useState<Record<string, boolean>>({
    water: true,
    stretch: false,
    read: false,
  });
  const [bonusXp, setBonusXp] = React.useState(120);
  const [popKey, setPopKey] = React.useState(0);

  const toggleMini = (id: string) => {
    setChecked((prev) => {
      const next = !prev[id];
      setBonusXp((x) => (next ? x + 20 : Math.max(100, x - 20)));
      return { ...prev, [id]: next };
    });
  };

  const completedCount = Object.values(checked).filter(Boolean).length;
  const focusPct = Math.min(100, 64 + completedCount * 12);

  const squishBonus = () => {
    setBonusXp((x) => x + 10);
    setPopKey((k) => k + 1);
  };

  return (
    <div className="cly-canvas min-h-full w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Pillowy Top Navigation Capsule */}
        <header className="cly-pill flex flex-wrap items-center justify-between gap-3 rounded-[26px] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-2.5">
            <ClayBrandOrb className="h-8 w-8 shrink-0" />
            <span
              style={{ fontFamily: "var(--cly-font-display)" }}
              className="text-base font-extrabold tracking-[-0.02em] text-[var(--cly-ink)]"
            >
              {t.brand}
            </span>
          </div>

          <nav className="hidden items-center gap-5 text-xs font-extrabold text-[var(--cly-ink-secondary)] md:flex">
            {t.nav.map((item) => (
              <span key={item} className="cursor-default transition-colors hover:text-[var(--cly-ink)]">
                {item}
              </span>
            ))}
          </nav>

          <ClayButton size="sm" tone="peach" onClick={squishBonus}>
            <ClayIcon icon={Sparkles} size="xs" />
            {t.navCta}
          </ClayButton>
        </header>

        {/* Main Hero Split Card */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-8">
          <div className="grid gap-7 lg:grid-cols-12 lg:items-center">
            {/* Left Copy & Squishy CTAs */}
            <div className="space-y-5 lg:col-span-6">
              <ClayBadge tone="lavender">
                <ClayIcon icon={Star} size="xs" />
                {t.pill}
              </ClayBadge>

              <h1
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="text-3xl leading-[1.15] font-extrabold tracking-[-0.025em] text-[var(--cly-ink)] sm:text-4xl"
              >
                {t.headline}
              </h1>

              <p className="text-sm leading-relaxed text-[var(--cly-ink-secondary)] sm:text-[15px]">
                {t.subhead}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <ClayButton
                  size="lg"
                  tone="lavender"
                  onClick={() =>
                    setChecked({ water: true, stretch: true, read: true })
                  }
                >
                  {t.primaryCta}
                  <ClayIcon icon={ArrowRight} size="sm" />
                </ClayButton>

                <ClayButton size="lg" tone="cream" onClick={squishBonus}>
                  <ClayIcon icon={Play} size="sm" />
                  {t.secondaryCta}
                </ClayButton>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <ClayBadge tone="butter">
                  <span key={popKey} className="cly-pop font-mono tabular-nums">
                    {bonusXp} XP
                  </span>
                </ClayBadge>
                <span className="text-xs font-semibold text-[var(--cly-ink-muted)]">
                  {t.xpToast}
                </span>
              </div>
            </div>

            {/* Right Interactive 3D Floating Clay Stage */}
            <div className="cly-tray space-y-4 rounded-[28px] p-4 sm:p-5 lg:col-span-6">
              {/* Floating Clay Metric Badges */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={squishBonus}
                  style={{
                    backgroundColor: "var(--cly-peach-soft)",
                    boxShadow: "var(--cly-shadow-pill)",
                  }}
                  className="cly-squish cly-float flex cursor-pointer items-center gap-2.5 rounded-[22px] px-3.5 py-2.5 text-left"
                >
                  <ClaySpotToken kind="flame" className="h-9 w-9 shrink-0" />
                  <div>
                    <div className="text-xs font-extrabold text-[var(--cly-peach-ink)]">
                      {t.streakBadge}
                    </div>
                    <div className="font-mono text-[10px] font-bold text-[var(--cly-ink-muted)]">
                      +10 XP
                    </div>
                  </div>
                </button>

                <div className="cly-float-delayed">
                  <ClayProgressRing
                    percent={focusPct}
                    size={80}
                    label={t.focusLabel}
                    tone="mint"
                  />
                </div>

                <button
                  type="button"
                  onClick={squishBonus}
                  style={{
                    backgroundColor: "var(--cly-butter-soft)",
                    boxShadow: "var(--cly-shadow-pill)",
                  }}
                  className="cly-squish flex cursor-pointer items-center gap-2 rounded-[22px] px-3.5 py-2 text-left"
                >
                  <ClaySpotToken kind="trophy" className="h-8 w-8 shrink-0" />
                  <span className="text-xs font-extrabold text-[var(--cly-butter-ink)]">
                    {t.levelBadge}
                  </span>
                </button>
              </div>

              {/* Interactive Mini Daily Check-In Widget */}
              <ClayCard tone="cream" radius="lg" className="space-y-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ fontFamily: "var(--cly-font-display)" }}
                    className="text-xs font-extrabold text-[var(--cly-ink)]"
                  >
                    {t.miniTitle}
                  </span>
                  <span className="font-mono text-[11px] font-bold text-[var(--cly-lavender-ink)] tabular-nums">
                    {completedCount}/3
                  </span>
                </div>

                <div className="space-y-2">
                  {t.miniTasks.map((task) => {
                    const done = Boolean(checked[task.id]);
                    return (
                      <button
                        key={task.id}
                        type="button"
                        onClick={() => toggleMini(task.id)}
                        style={{
                          backgroundColor: done
                            ? "var(--cly-mint-soft)"
                            : "var(--cly-surface-soft)",
                          boxShadow: done
                            ? "var(--cly-shadow-pill)"
                            : "var(--cly-shadow-tray)",
                        }}
                        className="cly-squish flex w-full cursor-pointer items-center justify-between gap-3 rounded-[18px] px-3.5 py-2.5 text-left"
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span
                            style={{
                              backgroundColor: done
                                ? "var(--cly-mint-deep)"
                                : "var(--cly-surface)",
                              color: done ? "#ffffff" : "var(--cly-ink-muted)",
                              boxShadow: "var(--cly-shadow-pill)",
                            }}
                            className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full"
                          >
                            {done ? <Check size={13} strokeWidth={3} /> : <Flame size={12} strokeWidth={2.3} />}
                          </span>
                          <span
                            className={`truncate text-xs font-extrabold ${
                              done
                                ? "text-[var(--cly-mint-ink)] line-through opacity-85"
                                : "text-[var(--cly-ink)]"
                            }`}
                          >
                            {task.label}
                          </span>
                        </div>
                        <span className="shrink-0 font-mono text-[10px] font-extrabold text-[var(--cly-ink-muted)]">
                          {task.xp}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {completedCount === 3 ? (
                  <div className="cly-pop flex items-center justify-center gap-1.5 rounded-[16px] bg-[var(--cly-butter-soft)] py-2 text-xs font-extrabold text-[var(--cly-butter-ink)]">
                    <ClayIcon icon={Sparkles} size="xs" />
                    {t.miniDone}
                  </div>
                ) : null}
              </ClayCard>
            </div>
          </div>
        </ClayCard>

        {/* Bottom 3 Pastel-Clay Feature Cards */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.features.map((feat) => (
            <ClayCard
              key={feat.title}
              tone={feat.tone}
              radius="lg"
              className="flex flex-col justify-between gap-3 p-5"
            >
              <div className="space-y-3">
                <ClaySpotToken kind={feat.spot} className="h-12 w-12" />
                <h2
                  style={{ fontFamily: "var(--cly-font-display)" }}
                  className="text-lg font-extrabold text-[var(--cly-ink)]"
                >
                  {feat.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--cly-ink-secondary)]">
                  {feat.body}
                </p>
              </div>
            </ClayCard>
          ))}
        </section>
      </div>
    </div>
  );
}
