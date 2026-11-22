import * as React from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Flame,
  Lightbulb,
  RotateCcw,
  Sparkles,
} from "lucide-react";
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
    topicZh: "立体光影 · 第 1 课",
    topicEn: "Volumetric Depth · Card 1",
    questionZh: "要让黏土拟态卡片看起来像饱满的 3D 哑光软陶，最关键的是哪组阴影组合？",
    questionEn: "Which shadow stack creates authentic inflated 3D matte-clay depth?",
    hintZh: "想想陶瓷表面受上方暖光照射时，左上边缘和右下背光面分别会呈现什么变化。",
    hintEn: "Think of studio light hitting a matte pillow from the upper-left corner.",
    options: [
      { id: "a", labelZh: "单层纯黑外投影 + 2px 直角边框", labelEn: "Single black drop shadow + sharp 2px border" },
      { id: "b", labelZh: "左上亮内高光 + 右下同色内深影 + 柔和彩色外投影", labelEn: "Top-left specular inset + tinted bottom-right inset + soft colored float" },
      { id: "c", labelZh: "强高光镜面渐变 + 40px 高斯模糊玻璃", labelEn: "Mirror chrome gradient + 40px glass blur" },
    ],
    correctId: "b",
    explainZh: "答对了！三层立体阴影缺一不可：左上白色内高光提亮受光面，右下同色内深影塑出厚度，底部彩色柔和投影营造悬浮感。",
    explainEn: "Spot on! All three layers work together: top-left specular highlight, bottom-right tinted inner rim, and a colored ambient float underneath.",
  },
  {
    id: "c2",
    spot: "sprout",
    topicZh: "习惯循环 · 第 2 课",
    topicEn: "Habit Loops · Card 2",
    questionZh: "为什么微习惯卡片强调“5 分钟即可完成”的小目标？",
    questionEn: "Why do playful habit apps break goals into 5-minute micro-quests?",
    hintZh: "开始行动时的心理摩擦越低，大脑越容易进入正向循环。",
    hintEn: "Lower starting friction helps your brain build momentum effortlessly.",
    options: [
      { id: "a", labelZh: "大幅降低启动阻力，让大脑更快收获轻盈成就感", labelEn: "Eliminates starting friction and delivers quick, joyful momentum" },
      { id: "b", labelZh: "因为手机屏幕只够显示 5 个字", labelEn: "Because mobile screens only fit short tasks" },
      { id: "c", labelZh: "为了增加复杂的数据统计维度", labelEn: "To make charts look more complicated" },
    ],
    correctId: "a",
    explainZh: "完全正确！轻量化微任务配上果冻触感即时反馈，能用愉悦感替代意志力消耗。",
    explainEn: "Exactly! Tiny wins paired with squishy immediate feedback replace willpower strain with genuine delight.",
  },
  {
    id: "c3",
    spot: "heart",
    topicZh: "配色可读性 · 第 3 课",
    topicEn: "Pastel Contrast · Card 3",
    questionZh: "在黄油暖黄 (#FFD166) 或晴空薄荷黏土按钮上，应该搭配哪种文字颜色？",
    questionEn: "Which text ink belongs on a Butter Yellow (#FFD166) clay button?",
    hintZh: "浅亮粉彩表面需要足够深的暖色墨水来确保无障碍对比度。",
    hintEn: "Bright pastel surfaces need deep warm ink to clear WCAG contrast cleanly.",
    options: [
      { id: "a", labelZh: "纯白色 #FFFFFF 细体字", labelEn: "Thin pure white #FFFFFF text" },
      { id: "b", labelZh: "浅灰色低透明度文字", labelEn: "Low-opacity light gray text" },
      { id: "c", labelZh: "深梅子暖墨 (#2E2100 / #26213D) 粗体字", labelEn: "Deep warm plum/espresso ink (#2E2100 / #26213D)" },
    ],
    correctId: "c",
    explainZh: "很专业！黄油黄与薄荷绿表面明度高，搭配深暖墨色不仅可读性超 9:1，还能保留手作陶瓷的温润高级感。",
    explainEn: "Great eye! Deep warm ink on Butter Yellow and Mint delivers >9:1 contrast while keeping the matte ceramic palette refined.",
  },
];

const COPY = {
  zh: {
    coachTitle: "微课闪卡教练 · CLAY COACH",
    cardCount: "卡片",
    hintBtn: "小提示",
    saved: "已收藏",
    save: "记入笔记",
    correctTitle: "太棒了！+30 XP",
    retryTitle: "差一点点，再捏一个选项试试～",
    nextCard: "下一张闪卡",
    finishBtn: "查看本轮总结",
    summaryTitle: "本轮微课完成！",
    summaryBody: "你已掌握三层黏土阴影、微习惯闭环与粉彩高对比配色秘诀。",
    replay: "再学一遍",
  },
  en: {
    coachTitle: "MICRO-LESSON FLASHCARD COACH",
    cardCount: "Card",
    hintBtn: "Coach Hint",
    saved: "Saved",
    save: "Save Note",
    correctTitle: "Wonderful! +30 XP",
    retryTitle: "Almost there — squish another pill to retry!",
    nextCard: "Next Card",
    finishBtn: "Finish Deck",
    summaryTitle: "Micro-Lesson Complete!",
    summaryBody: "You mastered triple-layer clay shadows, micro-habit momentum, and high-contrast pastel pairings.",
    replay: "Replay Deck",
  },
};

export default function ClaymorphismLessonExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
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
  const progressPct = finished ? 100 : Math.round(((index + (isCorrect ? 1 : 0)) / DECK.length) * 100);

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
                background:
                  "linear-gradient(90deg, var(--cly-lavender) 0%, var(--cly-mint) 100%)",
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
                  <ClayBadge tone="butter">
                    {isZh ? card.topicZh : card.topicEn}
                  </ClayBadge>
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
              <ClayCard tone="butter" radius="md" className="cly-pop flex items-start gap-2.5 p-3.5 text-xs">
                <ClayIcon icon={Lightbulb} size="sm" className="mt-0.5 text-[var(--cly-butter-ink)]" />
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
                        color: rightPick || wrongPick ? "#ffffff" : "var(--cly-ink)",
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
              <ClayCard tone="peach" radius="md" className="cly-pop p-3.5 text-xs font-extrabold text-[var(--cly-peach-ink)]">
                {t.retryTitle}
              </ClayCard>
            ) : null}
          </ClayCard>
        )}
      </div>
    </div>
  );
}
