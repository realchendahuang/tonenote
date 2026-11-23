import * as React from "react";
import {
  Award,
  BookOpen,
  Check,
  Droplets,
  Flame,
  Heart,
  Moon,
  Palette,
  RotateCcw,
  Sparkles,
  Sun,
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
type MoodId = "calm" | "focused" | "playful";

interface HabitTile {
  id: string;
  titleZh: string;
  titleEn: string;
  detailZh: string;
  detailEn: string;
  streak: number;
  xp: number;
  tone: ClayTone;
  done: boolean;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const INITIAL_HABITS: HabitTile[] = [
  {
    id: "stretch",
    titleZh: "晨间伸展",
    titleEn: "Morning Stretch",
    detailZh: "5 分钟舒展肩颈",
    detailEn: "5 min mobility flow",
    streak: 14,
    xp: 30,
    tone: "mint",
    done: true,
    icon: Sun,
  },
  {
    id: "read",
    titleZh: "阅读 15 页",
    titleEn: "Read 15 Pages",
    detailZh: "安静翻阅纸质书",
    detailEn: "Quiet chapter time",
    streak: 9,
    xp: 40,
    tone: "lavender",
    done: true,
    icon: BookOpen,
  },
  {
    id: "hydrate",
    titleZh: "饮水 2000ml",
    titleEn: "Hydration 2L",
    detailZh: "上午 3 杯 + 下午 3 杯",
    detailEn: "6 warm glasses today",
    streak: 21,
    xp: 25,
    tone: "peach",
    done: true,
    icon: Droplets,
  },
  {
    id: "sketch",
    titleZh: "速写小灵感",
    titleEn: "Sketch a Note",
    detailZh: "画一张配色或涂鸦",
    detailEn: "Draw one visual note",
    streak: 6,
    xp: 35,
    tone: "butter",
    done: false,
    icon: Palette,
  },
  {
    id: "breath",
    titleZh: "盒式深呼吸",
    titleEn: "Box Breathing",
    detailZh: "3 分钟放空重启",
    detailEn: "3 min calm reset",
    streak: 11,
    xp: 25,
    tone: "rose",
    done: false,
    icon: Heart,
  },
  {
    id: "screen",
    titleZh: "睡前远离屏幕",
    titleEn: "No Late Screens",
    detailZh: "23:00 开启飞行模式",
    detailEn: "Wind down by 11 PM",
    streak: 5,
    xp: 45,
    tone: "lavender",
    done: false,
    icon: Moon,
  },
];

const COPY = {
  zh: {
    studio: "Mochi 习惯与任务工坊",
    greeting: "下午好，继续收集今天的软陶小勋章",
    ringLabel: "今日完成",
    moods: [
      { id: "calm" as MoodId, label: "平静云朵" },
      { id: "focused" as MoodId, label: "专注充能" },
      { id: "playful" as MoodId, label: "元气满满" },
    ],
    tilesHeader: "可点击黏土打卡砖块",
    tilesHint: "点击任意软陶卡片完成或取消打卡",
    doneTag: "已完成",
    todoTag: "待打卡",
    dayStreak: "天连胜",
    rhythmTitle: "本周节律槽 · WEEKLY RHYTHM",
    days: ["一", "二", "三", "四", "五", "六", "日"],
    trophyTitle: "3D 黏土奖章陈列架",
    trophies: [
      { id: "t1", threshold: 33, name: "清晨嫩芽", spot: "sprout" as ClaySpotKind },
      { id: "t2", threshold: 66, name: "灵光之星", spot: "spark" as ClaySpotKind },
      { id: "t3", threshold: 100, name: "满分陶瓷杯", spot: "trophy" as ClaySpotKind },
    ],
    unlocked: "已点亮",
    locked: "完成更多解锁",
    reset: "重置演示",
  },
  en: {
    studio: "Mochi Habit & Quest Studio",
    greeting: "Good afternoon — tap clay tiles to collect today's badges",
    ringLabel: "Today",
    moods: [
      { id: "calm" as MoodId, label: "Calm Cloud" },
      { id: "focused" as MoodId, label: "Focused" },
      { id: "playful" as MoodId, label: "Playful" },
    ],
    tilesHeader: "Clickable Clay Streak Tiles",
    tilesHint: "Tap any inflated clay tile to toggle daily check-in",
    doneTag: "Done",
    todoTag: "Tap to log",
    dayStreak: "d streak",
    rhythmTitle: "WEEKLY RHYTHM TRAY",
    days: ["M", "T", "W", "T", "F", "S", "S"],
    trophyTitle: "3D Clay Reward Shelf",
    trophies: [
      { id: "t1", threshold: 33, name: "Morning Sprout", spot: "sprout" as ClaySpotKind },
      { id: "t2", threshold: 66, name: "Spark Star", spot: "spark" as ClaySpotKind },
      { id: "t3", threshold: 100, name: "Full-Day Trophy", spot: "trophy" as ClaySpotKind },
    ],
    unlocked: "Unlocked",
    locked: "Keep going",
    reset: "Reset Demo",
  },
};

export default function ClaymorphismWorkspaceExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [habits, setHabits] = React.useState<HabitTile[]>(INITIAL_HABITS);
  const [mood, setMood] = React.useState<MoodId>("focused");
  const [activeDays, setActiveDays] = React.useState<boolean[]>([
    true,
    true,
    true,
    true,
    true,
    false,
    false,
  ]);

  const toggleHabit = (id: string) => {
    setHabits((prev) =>
      prev.map((h) =>
        h.id === id
          ? {
              ...h,
              done: !h.done,
              streak: !h.done ? h.streak + 1 : Math.max(0, h.streak - 1),
            }
          : h
      )
    );
  };

  const toggleDay = (idx: number) => {
    setActiveDays((prev) => prev.map((v, i) => (i === idx ? !v : v)));
  };

  const doneCount = habits.filter((h) => h.done).length;
  const pct = Math.round((doneCount / habits.length) * 100);
  const totalXp = habits.reduce((sum, h) => sum + (h.done ? h.xp : 0), 140);

  return (
    <div className="cly-canvas min-h-full w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Greeting & Live Progress Ring Card */}
        <ClayCard tone="cream" radius="xl" className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="min-w-0 space-y-2.5">
              <div className="flex flex-wrap items-center gap-2">
                <ClayBrandOrb className="h-8 w-8 shrink-0" />
                <ClayBadge tone="butter">
                  <ClayIcon icon={Sparkles} size="xs" />
                  <span className="font-mono tabular-nums">{totalXp} XP</span>
                </ClayBadge>
                <ClayBadge tone="peach">
                  <ClayIcon icon={Flame} size="xs" />
                  <span className="font-mono tabular-nums">
                    {activeDays.filter(Boolean).length}/7
                  </span>
                </ClayBadge>
              </div>

              <h1
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.02em] text-[var(--cly-ink)] sm:text-2xl"
              >
                {t.studio}
              </h1>
              <p className="text-xs text-[var(--cly-ink-secondary)] sm:text-sm">
                {t.greeting}
              </p>

              {/* Mood Pills */}
              <div className="flex flex-wrap items-center gap-2 pt-0.5">
                {t.moods.map((m) => (
                  <ClayButton
                    key={m.id}
                    size="sm"
                    tone={mood === m.id ? "lavender" : "cream"}
                    onClick={() => setMood(m.id)}
                  >
                    {m.label}
                  </ClayButton>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-4">
              <ClayProgressRing
                percent={pct}
                size={96}
                label={t.ringLabel}
                tone={pct === 100 ? "mint" : "lavender"}
              />
            </div>
          </div>
        </ClayCard>

        {/* Clickable Clay Streak Tiles Grid */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 px-1">
            <div>
              <h2
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="text-base font-extrabold text-[var(--cly-ink)]"
              >
                {t.tilesHeader}
              </h2>
              <p className="text-xs text-[var(--cly-ink-muted)]">{t.tilesHint}</p>
            </div>
            <ClayButton
              size="sm"
              tone="cream"
              onClick={() => setHabits(INITIAL_HABITS)}
            >
              <ClayIcon icon={RotateCcw} size="xs" />
              {t.reset}
            </ClayButton>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {habits.map((h) => {
              const toneBg: Record<ClayTone, string> = {
                cream: "var(--cly-surface)",
                lavender: "var(--cly-lavender-soft)",
                peach: "var(--cly-peach-soft)",
                mint: "var(--cly-mint-soft)",
                butter: "var(--cly-butter-soft)",
                rose: "var(--cly-rose-soft)",
              };
              const toneInk: Record<ClayTone, string> = {
                cream: "var(--cly-ink)",
                lavender: "var(--cly-lavender-ink)",
                peach: "var(--cly-peach-ink)",
                mint: "var(--cly-mint-ink)",
                butter: "var(--cly-butter-ink)",
                rose: "var(--cly-rose-ink)",
              };
              return (
                <button
                  key={h.id}
                  type="button"
                  aria-pressed={h.done}
                  onClick={() => toggleHabit(h.id)}
                  style={{
                    backgroundColor: h.done ? toneBg[h.tone] : "var(--cly-surface)",
                    boxShadow: "var(--cly-shadow-card)",
                    borderColor: "var(--cly-rim-light)",
                  }}
                  className="cly-squish flex cursor-pointer flex-col justify-between gap-4 rounded-[26px] border p-4 text-left"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span
                      style={{
                        backgroundColor: h.done
                          ? "var(--cly-surface)"
                          : toneBg[h.tone],
                        color: toneInk[h.tone],
                        boxShadow: "var(--cly-shadow-pill)",
                      }}
                      className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[18px]"
                    >
                      <ClayIcon icon={h.icon} size="md" />
                    </span>

                    <span
                      style={{
                        backgroundColor: h.done
                          ? "var(--cly-mint-deep)"
                          : "var(--cly-surface-soft)",
                        color: h.done ? "var(--cly-on-accent)" : "var(--cly-ink-muted)",
                        boxShadow: h.done
                          ? "var(--cly-shadow-mint)"
                          : "var(--cly-shadow-tray)",
                      }}
                      className="inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-extrabold"
                    >
                      {h.done ? <Check size={12} strokeWidth={3} /> : null}
                      {h.done ? t.doneTag : t.todoTag}
                    </span>
                  </div>

                  <div>
                    <div
                      style={{ fontFamily: "var(--cly-font-display)" }}
                      className="text-base font-extrabold text-[var(--cly-ink)]"
                    >
                      {isZh ? h.titleZh : h.titleEn}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--cly-ink-secondary)]">
                      {isZh ? h.detailZh : h.detailEn}
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-1 text-xs font-extrabold">
                    <span
                      style={{ color: toneInk[h.tone] }}
                      className="inline-flex items-center gap-1 font-mono tabular-nums"
                    >
                      <ClayIcon icon={Flame} size="xs" />
                      {h.streak}
                      {t.dayStreak}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--cly-ink-muted)]">
                      +{h.xp} XP
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Bottom Split: Weekly Rhythm Tray + 3D Clay Reward Shelf */}
        <div className="grid gap-5 lg:grid-cols-12">
          <ClayCard tone="cream" radius="lg" className="space-y-3 p-5 lg:col-span-5">
            <div className="text-xs font-extrabold tracking-[0.04em] text-[var(--cly-ink-secondary)] uppercase">
              {t.rhythmTitle}
            </div>
            <div className="cly-tray grid grid-cols-7 gap-1.5 rounded-[22px] p-2.5">
              {t.days.map((day, idx) => {
                const on = activeDays[idx];
                return (
                  <button
                    key={`${day}-${idx}`}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggleDay(idx)}
                    style={{
                      background: on
                        ? "linear-gradient(145deg, var(--cly-lavender) 0%, var(--cly-lavender-deep) 100%)"
                        : "var(--cly-surface)",
                      color: on ? "var(--cly-on-accent)" : "var(--cly-ink-muted)",
                      boxShadow: on
                        ? "var(--cly-shadow-lavender)"
                        : "var(--cly-shadow-pill)",
                    }}
                    className="cly-squish flex h-11 cursor-pointer flex-col items-center justify-center rounded-[14px] text-xs font-extrabold"
                  >
                    <span>{day}</span>
                  </button>
                );
              })}
            </div>
          </ClayCard>

          <ClayCard tone="cream" radius="lg" className="space-y-3 p-5 lg:col-span-7">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ClayIcon icon={Award} size="sm" className="text-[var(--cly-butter-ink)]" />
                <span
                  style={{ fontFamily: "var(--cly-font-display)" }}
                  className="text-sm font-extrabold text-[var(--cly-ink)]"
                >
                  {t.trophyTitle}
                </span>
              </div>
              <ClayBadge tone="mint">{pct}%</ClayBadge>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {t.trophies.map((tr) => {
                const unlocked = pct >= tr.threshold;
                return (
                  <div
                    key={tr.id}
                    style={{
                      backgroundColor: unlocked
                        ? "var(--cly-butter-soft)"
                        : "var(--cly-surface-soft)",
                      boxShadow: unlocked
                        ? "var(--cly-shadow-pill)"
                        : "var(--cly-shadow-tray)",
                      opacity: unlocked ? 1 : 0.65,
                    }}
                    className={`flex flex-col items-center gap-1.5 rounded-[20px] p-3 text-center ${
                      unlocked ? "cly-pop" : ""
                    }`}
                  >
                    <ClaySpotToken kind={tr.spot} className="h-11 w-11" />
                    <div className="text-xs font-extrabold text-[var(--cly-ink)]">
                      {tr.name}
                    </div>
                    <div className="text-[10px] font-bold text-[var(--cly-ink-muted)]">
                      {unlocked ? t.unlocked : `${tr.threshold}% · ${t.locked}`}
                    </div>
                  </div>
                );
              })}
            </div>
          </ClayCard>
        </div>
      </div>
    </div>
  );
}
