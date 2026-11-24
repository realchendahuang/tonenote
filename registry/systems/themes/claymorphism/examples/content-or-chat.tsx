import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  ClayBadge,
  ClayButton,
  ClayCard,
  ClayIcon,
  ClaySpotToken,
  type ClaySpotKind,
} from "../primitives";

type Locale = "zh" | "en";

interface FlashCardItem {
  id: string;
  spot: ClaySpotKind;
  topicZh: string;
  topicEn: string;
  questionZh: string;
  questionEn: string;
  hintZh: string;
  hintEn: string;
  options: { id: string; labelZh: string; labelEn: string }[];
  correctId: string;
  explainZh: string;
  explainEn: string;
}

const DECK: FlashCardItem[] = [
  {
    id: "c1",
    spot: "spark",
    topicZh: "晨间补水 · 第 1 课",
    topicEn: "Morning Hydration · Card 1",
    questionZh: "刚醒来时喝一杯温水，最直接帮助身体完成哪项晨间启动？",
    questionEn: "What does a warm glass of water right after waking help kick-start first?",
    hintZh: "经过一夜睡眠呼吸，身体最先需要恢复轻盈的水分循环与清醒度。",
    hintEn: "After eight hours of rest, your brain and circulation crave gentle rehydration first.",
    options: [
      {
        id: "a",
        labelZh: "直接替代早餐所需的全部蛋白质与膳食纤维",
        labelEn: "Replaces all protein and fiber from breakfast",
      },
      {
        id: "b",
        labelZh: "补充夜间水分流失，温柔唤醒代谢与专注度",
        labelEn: "Replenishes overnight hydration and gently wakes focus",
      },
      {
        id: "c",
        labelZh: "让一整天都不再需要活动肩颈与散步",
        labelEn: "Removes any need to stretch or move during the day",
      },
    ],
    correctId: "b",
    explainZh: "答对了！晨起一杯温水不到一分钟即可完成，是串联后续阅读与伸展微习惯的最佳起点。",
    explainEn:
      "Spot on! One warm glass takes under a minute and creates an effortless cue for your next morning ritual.",
  },
  {
    id: "c2",
    spot: "sprout",
    topicZh: "习惯循环 · 第 2 课",
    topicEn: "Habit Loops · Card 2",
    questionZh: "为什么日常习惯教练强调“5 分钟即可完成”的小目标？",
    questionEn: "Why do playful habit apps break goals into 5-minute micro-quests?",
    hintZh: "开始行动时的心理摩擦越低，大脑越容易进入正向循环。",
    hintEn: "Lower starting friction helps your brain build momentum effortlessly.",
    options: [
      {
        id: "a",
        labelZh: "大幅降低启动阻力，让大脑更快收获轻盈成就感",
        labelEn: "Eliminates starting friction and delivers quick, joyful momentum",
      },
      {
        id: "b",
        labelZh: "因为日程本每一格只写得下 5 个字",
        labelEn: "Because pocket planners only fit five words",
      },
      {
        id: "c",
        labelZh: "为了增加复杂的数据统计维度",
        labelEn: "To make charts look more complicated",
      },
    ],
    correctId: "a",
    explainZh: "完全正确！轻量化微任务配上即时的正向完成反馈，能用愉悦感替代意志力消耗。",
    explainEn:
      "Exactly! Tiny wins paired with immediate celebratory feedback replace willpower strain with genuine delight.",
  },
  {
    id: "c3",
    spot: "heart",
    topicZh: "护眼节律 · 第 3 课",
    topicEn: "Screen Rest Rhythm · Card 3",
    questionZh: "连续专注工作或阅读 20 分钟后，“20-20-20”护眼微休息建议怎么做？",
    questionEn:
      "After 20 minutes of focused screen time, what does the 20-20-20 rest cue invite you to do?",
    hintZh: "让视线望向窗外远方，比闭眼硬扛更能迅速放松眼部睫状肌。",
    hintEn: "Letting your eyes relax onto a distant point releases focusing tension quickly.",
    options: [
      {
        id: "a",
        labelZh: "把屏幕亮度瞬间拉满并再坚持 20 分钟",
        labelEn: "Max out screen brightness for 20 more minutes",
      },
      {
        id: "b",
        labelZh: "跳过休息，直接多堆 20 条新待办",
        labelEn: "Skip resting and pile on 20 extra tasks",
      },
      {
        id: "c",
        labelZh: "远眺约 6 米（20 英尺）外的景物至少 20 秒",
        labelEn: "Look at something 20 feet (~6 m) away for at least 20 seconds",
      },
    ],
    correctId: "c",
    explainZh: "很棒！只需 20 秒望向窗外树梢或远景，就能有效舒缓眼疲劳，让下午专注更稳健。",
    explainEn:
      "Lovely! Resting your gaze on distant treetops or the horizon for 20 seconds eases eye strain and keeps afternoon focus steady.",
  },
];

const COPY = {
  zh: {
    coachTitle: "微课闪卡教练 · MOCHI COACH",
    cardCount: "卡片",
    hintBtn: "小提示",
    saved: "已收藏",
    save: "记入笔记",
    correctTitle: "太棒了！+30 XP",
    retryTitle: "差一点点，再点一个选项试试～",
    nextCard: "下一张闪卡",
    finishBtn: "查看本轮总结",
    summaryTitle: "本轮微课完成！",
    summaryBody: "你已掌握晨间补水、5 分钟微任务启动与 20-20-20 护眼节律三项轻习惯。",
    replay: "再学一遍",
  },
  en: {
    coachTitle: "MICRO-LESSON FLASHCARD COACH",
    cardCount: "Card",
    hintBtn: "Coach Hint",
    saved: "Saved",
    save: "Save Note",
    correctTitle: "Wonderful! +30 XP",
    retryTitle: "Almost there — tap another pill to retry!",
    nextCard: "Next Card",
    finishBtn: "Finish Deck",
    summaryTitle: "Micro-Lesson Complete!",
    summaryBody:
      "You mastered morning hydration, 5-minute micro-habit momentum, and the 20-20-20 eye-rest rhythm.",
    replay: "Replay Deck",
  },
};

export default function ClaymorphismLessonExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [index, setIndex] = React.useState(0);
  const [selected, setSelected] = React.useState<string | null>(null);
  const [showHint, setShowHint] = React.useState(false);
  const [savedIds, setSavedIds] = React.useState<string[]>(["c1"]);
  const [xp, setXp] = React.useState(90);
  const [finished, setFinished] = React.useState(false);

  const card = DECK[index]!;
  const isCorrect = selected === card.correctId;
  const isWrong = selected !== null && selected !== card.correctId;
  const progressPct = finished
    ? 100
    : Math.round(((index + (isCorrect ? 1 : 0)) / DECK.length) * 100);

  const chooseOption = (optId: string) => {
    const wasCorrect = selected === card.correctId;
    setSelected(optId);
    if (optId === card.correctId && !wasCorrect) {
      setXp((x) => x + 30);
    }
  };

  const goNext = () => {
    if (index + 1 >= DECK.length) {
      setFinished(true);
    } else {
      setIndex((i) => i + 1);
      setSelected(null);
      setShowHint(false);
    }
  };

  const replay = () => {
    setIndex(0);
    setSelected(null);
    setShowHint(false);
    setFinished(false);
  };

  const toggleSave = () => {
    setSavedIds((prev) =>
      prev.includes(card.id) ? prev.filter((x) => x !== card.id) : [...prev, card.id]
    );
  };

  return (
    <div className="cly-canvas min-h-full w-full px-4 py-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-3xl space-y-5">
        {/* Top Progress Capsule */}
        <ClayCard tone="cream" radius="lg" className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <ClayBadge tone="lavender">
              <ClayIcon icon={Sparkles} size="xs" />
              {t.coachTitle}
            </ClayBadge>

            <div className="flex items-center gap-2">
              <ClayBadge tone="peach">
                <ClayIcon icon={Flame} size="xs" />
                <span className="font-mono tabular-nums">{xp} XP</span>
              </ClayBadge>
              <ClayBadge tone="cream">
                <span className="font-mono tabular-nums">
                  {t.cardCount} {Math.min(index + 1, DECK.length)}/{DECK.length}
                </span>
              </ClayBadge>
            </div>
          </div>

          {/* Recessed Clay Progress Bar */}
          <div className="cly-tray mt-3 h-3.5 w-full overflow-hidden rounded-full p-0.5">
            <div
              style={{
                width: `${Math.max(12, progressPct)}%`,
                background: "linear-gradient(90deg, var(--cly-lavender) 0%, var(--cly-mint) 100%)",
                transition: "width 420ms var(--cly-ease-squish)",
              }}
              className="h-full rounded-full"
            />
          </div>
        </ClayCard>

        {finished ? (
          <ClayCard tone="cream" radius="xl" className="cly-pop space-y-5 p-7 text-center sm:p-10">
            <div className="flex justify-center">
              <ClaySpotToken kind="trophy" className="h-20 w-20" />
            </div>
            <div className="space-y-2">
              <h1
                style={{ fontFamily: "var(--cly-font-display)" }}
                className="text-2xl font-extrabold text-[var(--cly-ink)] sm:text-3xl"
              >
                {t.summaryTitle}
              </h1>
              <p className="mx-auto max-w-md text-sm leading-relaxed text-[var(--cly-ink-secondary)]">
                {t.summaryBody}
              </p>
            </div>
            <div className="flex flex-wrap justify-center gap-3 pt-2">
              <ClayBadge tone="butter">
                <span className="font-mono tabular-nums">{xp} XP</span>
              </ClayBadge>
              <ClayBadge tone="mint">
                {savedIds.length} {t.saved}
              </ClayBadge>
            </div>
            <div className="pt-2">
              <ClayButton size="lg" tone="lavender" onClick={replay}>
                <ClayIcon icon={RotateCcw} size="sm" />
                {t.replay}
              </ClayButton>
            </div>
          </ClayCard>
        ) : (
          <ClayCard tone="cream" radius="xl" className="space-y-5 p-5 sm:p-7">
            {/* Card Topic Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <ClaySpotToken kind={card.spot} className="h-12 w-12 shrink-0" />
                <div>
                  <ClayBadge tone="butter">{isZh ? card.topicZh : card.topicEn}</ClayBadge>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <ClayButton
                  size="sm"
                  tone={showHint ? "butter" : "cream"}
                  onClick={() => setShowHint((v) => !v)}
                >
                  <ClayIcon icon={Lightbulb} size="xs" />
                  {t.hintBtn}
                </ClayButton>
                <ClayButton
                  size="sm"
                  tone={savedIds.includes(card.id) ? "rose" : "cream"}
                  onClick={toggleSave}
                >
                  <ClayIcon icon={Bookmark} size="xs" />
                  {savedIds.includes(card.id) ? t.saved : t.save}
                </ClayButton>
              </div>
            </div>

            {/* Question Prompt */}
            <h1
              style={{ fontFamily: "var(--cly-font-display)" }}
              className="text-xl leading-snug font-extrabold text-[var(--cly-ink)] sm:text-2xl"
            >
              {isZh ? card.questionZh : card.questionEn}
            </h1>

            {showHint ? (
              <ClayCard
                tone="butter"
                radius="md"
                className="cly-pop flex items-start gap-2.5 p-3.5 text-xs"
              >
                <ClayIcon
                  icon={Lightbulb}
                  size="sm"
                  className="mt-0.5 text-[var(--cly-butter-ink)]"
                />
                <span className="leading-relaxed font-semibold text-[var(--cly-ink)]">
                  {isZh ? card.hintZh : card.hintEn}
                </span>
              </ClayCard>
            ) : null}

            {/* Squishy Answer Pills */}
            <div className="space-y-3">
              {card.options.map((opt, idx) => {
                const picked = selected === opt.id;
                const rightPick = picked && opt.id === card.correctId;
                const wrongPick = picked && opt.id !== card.correctId;
                const letter = ["A", "B", "C"][idx];

                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => chooseOption(opt.id)}
                    style={{
                      backgroundColor: rightPick
                        ? "var(--cly-mint-soft)"
                        : wrongPick
                          ? "var(--cly-peach-soft)"
                          : "var(--cly-surface-soft)",
                      boxShadow: picked ? "var(--cly-shadow-pill)" : "var(--cly-shadow-tray)",
                      borderColor: rightPick
                        ? "var(--cly-mint)"
                        : wrongPick
                          ? "var(--cly-peach)"
                          : "transparent",
                    }}
                    className={`cly-squish flex w-full cursor-pointer items-center gap-3 rounded-[22px] border-2 px-4 py-3.5 text-left ${
                      wrongPick ? "cly-wiggle" : ""
                    }`}
                  >
                    <span
                      style={{
                        backgroundColor: rightPick
                          ? "var(--cly-mint-deep)"
                          : wrongPick
                            ? "var(--cly-peach-deep)"
                            : "var(--cly-surface)",
                        color: rightPick || wrongPick ? "var(--cly-on-accent)" : "var(--cly-ink)",
                        boxShadow: "var(--cly-shadow-pill)",
                      }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full font-mono text-xs font-extrabold"
                    >
                      {letter}
                    </span>
                    <span className="text-sm font-bold text-[var(--cly-ink)]">
                      {isZh ? opt.labelZh : opt.labelEn}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Instant Celebratory or Gentle Retry Feedback */}
            {isCorrect ? (
              <ClayCard tone="mint" radius="lg" className="cly-pop space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-sm font-extrabold text-[var(--cly-mint-ink)]">
                    <ClayIcon icon={CheckCircle2} size="sm" />
                    {t.correctTitle}
                  </div>
                  <ClayButton size="sm" tone="lavender" onClick={goNext}>
                    {index + 1 >= DECK.length ? t.finishBtn : t.nextCard}
                    <ClayIcon icon={ArrowRight} size="xs" />
                  </ClayButton>
                </div>
                <p className="text-xs leading-relaxed text-[var(--cly-ink)]">
                  {isZh ? card.explainZh : card.explainEn}
                </p>
              </ClayCard>
            ) : null}

            {isWrong ? (
              <ClayCard
                tone="peach"
                radius="md"
                className="cly-pop p-3.5 text-xs font-extrabold text-[var(--cly-peach-ink)]"
              >
                {t.retryTitle}
              </ClayCard>
            ) : null}
          </ClayCard>
        )}
      </div>
    </div>
  );
}
