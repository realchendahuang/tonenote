import { CheckCircle2, RotateCcw, Sparkles, Volume2, X, XCircle } from "lucide-react";
import * as React from "react";
import {
  DuoButton,
  DuoCard,
  DuoEmblem,
  DuoIcon,
  DuoProgressBar,
  DuoSparkMark,
} from "../primitives";

type Locale = "zh" | "en";

interface QuizChallenge {
  id: string;
  tagZh: string;
  tagEn: string;
  promptZh: string;
  promptEn: string;
  sourceSentence: string;
  phonetic: string;
  answerTokensZh: string[];
  answerTokensEn: string[];
  distractorsZh: string[];
  distractorsEn: string[];
  tipZh: string;
  tipEn: string;
}

const CHALLENGES: QuizChallenge[] = [
  {
    id: "q1",
    tagZh: "点词成句 · 第 1 题",
    tagEn: "WORD TILE BUILDER · 1 OF 3",
    promptZh: "将这句西班牙语翻译成中文",
    promptEn: "Write this in English",
    sourceSentence: "Un café con leche, por favor.",
    phonetic: "oon kah-FEH kon LEH-cheh, por fah-VOR",
    answerTokensZh: ["请给我", "一杯", "牛奶咖啡"],
    answerTokensEn: ["A", "coffee", "with", "milk,", "please"],
    distractorsZh: ["热茶", "面包", "谢谢"],
    distractorsEn: ["tea", "sugar", "morning"],
    tipZh: "por favor 放在句尾表示礼貌请求「请……」。",
    tipEn: '"con leche" literally means "with milk" — crisp and everyday!',
  },
  {
    id: "q2",
    tagZh: "日常旅行 · 第 2 题",
    tagEn: "TRAVEL PHRASE · 2 OF 3",
    promptZh: "将这句日语翻译成中文",
    promptEn: "Translate this Japanese sentence",
    sourceSentence: "駅はどこですか？",
    phonetic: "Eki wa doko desu ka?",
    answerTokensZh: ["车站", "在", "哪里？"],
    answerTokensEn: ["Where", "is", "the", "station?"],
    distractorsZh: ["机场", "明天", "出发"],
    distractorsEn: ["airport", "ticket", "now"],
    tipZh: "駅 (eki) 指车站，どこ (doko) 表示「哪里」。",
    tipEn: '"Eki" means station and "doko" asks "where".',
  },
  {
    id: "q3",
    tagZh: "法语问候 · 第 3 题",
    tagEn: "GREETING · 3 OF 3",
    promptZh: "将这句法语翻译成中文",
    promptEn: "Write this French greeting in English",
    sourceSentence: "Bonne journée !",
    phonetic: "bon zhoor-NAY",
    answerTokensZh: ["祝你", "今天", "愉快！"],
    answerTokensEn: ["Have", "a", "nice", "day!"],
    distractorsZh: ["晚安", "再见", "周末"],
    distractorsEn: ["night", "evening", "week"],
    tipZh: "告别时常说 Bonne journée，比单纯的 Au revoir 更温暖自然。",
    tipEn: '"Bonne journée" is used when parting ways during the daytime.',
  },
];

const COPY = {
  zh: {
    tapHint: "点击下方词块组成译文（再次点击可撤回）",
    slowAudio: "慢速朗读",
    audioPlaying: "正在播放清晰发音…",
    skip: "跳过",
    check: "检查答案",
    correctTitle: "太棒了！回答完全正确！",
    wrongTitle: "差一点点，正确表达是：",
    continueBtn: "继续下一题",
    gotItBtn: "知道了",
    refillBtn: "补满 5 颗红心",
    doneTitle: "闯关成功！连胜势不可挡！",
    doneSub: "你完成了全部 3 道互动组词测验，保持每天 5 分钟手感。",
    xpEarned: "获得经验",
    heartsLeft: "剩余红心",
    replayBtn: "再来一轮练习",
  },
  en: {
    tapHint: "Tap word tiles below to assemble your answer (tap again to remove)",
    slowAudio: "Listen slowly",
    audioPlaying: "Playing crisp pronunciation...",
    skip: "SKIP",
    check: "CHECK",
    correctTitle: "Nicely done! Spot-on translation!",
    wrongTitle: "Correct solution:",
    continueBtn: "CONTINUE",
    gotItBtn: "GOT IT",
    refillBtn: "REFILL HEARTS",
    doneTitle: "Lesson Complete! Unstoppable!",
    doneSub: "You wrapped up all 3 word-tile challenges — daily rhythm locked in.",
    xpEarned: "TOTAL XP",
    heartsLeft: "HEARTS LEFT",
    replayBtn: "PRACTICE AGAIN",
  },
};

export default function DuolingoQuizExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [qIdx, setQIdx] = React.useState(0);
  const [pickedIndices, setPickedIndices] = React.useState<number[]>([]);
  const [status, setStatus] = React.useState<"idle" | "correct" | "wrong">("idle");
  const [hearts, setHearts] = React.useState(5);
  const [earnedXp, setEarnedXp] = React.useState(0);
  const [audioPulse, setAudioPulse] = React.useState(false);
  const [finished, setFinished] = React.useState(false);

  // Reset picked chips when locale toggles so language bank stays consistent
  React.useEffect(() => {
    setPickedIndices([]);
    setStatus("idle");
  }, [locale]);

  const challenge = CHALLENGES[qIdx]!;
  const answerTokens = isZh ? challenge.answerTokensZh : challenge.answerTokensEn;
  const distractors = isZh ? challenge.distractorsZh : challenge.distractorsEn;

  // Deterministic interleaved word bank per challenge
  const bank = React.useMemo(() => {
    const merged: string[] = [];
    const maxLen = Math.max(answerTokens.length, distractors.length);
    for (let i = 0; i < maxLen; i++) {
      if (distractors[i]) merged.push(distractors[i]!);
      if (answerTokens[i]) merged.push(answerTokens[i]!);
    }
    return merged;
  }, [answerTokens, distractors]);

  const progressPct = finished
    ? 100
    : Math.round(((qIdx + (status === "correct" ? 1 : 0)) / CHALLENGES.length) * 100);

  const toggleBankIndex = (idx: number) => {
    if (status !== "idle") return;
    setPickedIndices((prev) =>
      prev.includes(idx) ? prev.filter((item) => item !== idx) : [...prev, idx]
    );
  };

  const handleCheck = () => {
    const assembled = pickedIndices.map((i) => bank[i]).join(" ");
    const target = answerTokens.join(" ");
    if (assembled === target) {
      setStatus("correct");
      setEarnedXp((x) => x + 15);
    } else {
      setStatus("wrong");
      setHearts((h) => Math.max(1, h - 1));
    }
  };

  const handleNext = () => {
    if (qIdx + 1 >= CHALLENGES.length) {
      setFinished(true);
    } else {
      setQIdx((i) => i + 1);
      setPickedIndices([]);
      setStatus("idle");
    }
  };

  const handleSkip = () => {
    setPickedIndices([]);
    setStatus("idle");
    if (qIdx + 1 >= CHALLENGES.length) {
      setFinished(true);
    } else {
      setQIdx((i) => i + 1);
    }
  };

  const handleReplay = () => {
    setQIdx(0);
    setPickedIndices([]);
    setStatus("idle");
    setHearts(5);
    setEarnedXp(0);
    setFinished(false);
  };

  const triggerAudio = () => {
    setAudioPulse(true);
    window.setTimeout(() => setAudioPulse(false), 900);
  };

  return (
    <div className="duo-canvas min-h-full w-full px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-3xl flex-col gap-5">
        {/* Top Lesson Progress Header with Glossy Sheen Bar & Live Hearts */}
        <header className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={handleReplay}
            aria-label="Reset quiz"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-xl text-[var(--duo-ink-muted)] transition-colors hover:bg-[var(--duo-bg-subtle)] hover:text-[var(--duo-ink)]"
          >
            <DuoIcon icon={X} size="md" />
          </button>

          <div className="min-w-0 flex-1">
            <DuoProgressBar percent={progressPct} tone="green" height={16} />
          </div>

          <button
            type="button"
            onClick={() => setHearts(5)}
            title={t.refillBtn}
            className="flex shrink-0 cursor-pointer items-center gap-1.5 rounded-xl px-2 py-1 transition-colors hover:bg-[var(--duo-red-soft)]"
          >
            <DuoEmblem kind="heart" className="h-6 w-6" />
            <span
              style={{ fontFamily: "var(--duo-font-mono)", color: "var(--duo-red-ink)" }}
              className="text-sm font-extrabold tabular-nums"
            >
              {hearts}
            </span>
          </button>
        </header>

        {finished ? (
          <DuoCard lifted className="duo-pop space-y-6 p-6 text-center sm:p-10">
            <div className="flex justify-center">
              <div
                style={{ backgroundColor: "var(--duo-yellow-soft)" }}
                className="flex h-24 w-24 items-center justify-center rounded-3xl border-2 border-[var(--duo-yellow)]"
              >
                <DuoEmblem kind="crown" className="h-16 w-16" />
              </div>
            </div>

            <div className="space-y-2">
              <h1
                style={{ fontFamily: "var(--duo-font-display)" }}
                className="text-2xl font-bold text-[var(--duo-ink)] sm:text-3xl"
              >
                {t.doneTitle}
              </h1>
              <p className="mx-auto max-w-md text-sm font-semibold text-[var(--duo-ink-secondary)]">
                {t.doneSub}
              </p>
            </div>

            <div className="mx-auto grid max-w-sm grid-cols-2 gap-3">
              <div
                style={{
                  borderColor: "var(--duo-yellow)",
                  backgroundColor: "var(--duo-yellow-soft)",
                }}
                className="min-w-0 rounded-2xl border-2 p-3"
              >
                <div className="text-[11px] font-extrabold tracking-wider text-[var(--duo-yellow-ink)] uppercase">
                  {t.xpEarned}
                </div>
                <div
                  style={{ fontFamily: "var(--duo-font-mono)", color: "var(--duo-yellow-ink)" }}
                  className="mt-1 text-2xl font-extrabold tabular-nums"
                >
                  +{Math.max(15, earnedXp)} XP
                </div>
              </div>
              <div
                style={{ borderColor: "var(--duo-red)", backgroundColor: "var(--duo-red-soft)" }}
                className="min-w-0 rounded-2xl border-2 p-3"
              >
                <div className="text-[11px] font-extrabold tracking-wider text-[var(--duo-red-ink)] uppercase">
                  {t.heartsLeft}
                </div>
                <div
                  style={{ fontFamily: "var(--duo-font-mono)", color: "var(--duo-red-ink)" }}
                  className="mt-1 text-2xl font-extrabold tabular-nums"
                >
                  {hearts} / 5
                </div>
              </div>
            </div>

            <div className="pt-1">
              <DuoButton size="lg" tone="green" onClick={handleReplay}>
                <DuoIcon icon={RotateCcw} size="sm" />
                {t.replayBtn}
              </DuoButton>
            </div>
          </DuoCard>
        ) : (
          <>
            {/* Interactive Quiz Stage Card */}
            <DuoCard lifted className="space-y-6 p-5 sm:p-7">
              <div className="space-y-1.5">
                <span
                  style={{
                    backgroundColor: "var(--duo-purple-soft)",
                    color: "var(--duo-purple-ink)",
                  }}
                  className="inline-flex items-center gap-1.5 rounded-xl px-2.5 py-1 text-[11px] font-extrabold tracking-wider uppercase"
                >
                  <DuoIcon icon={Sparkles} size="xs" />
                  {isZh ? challenge.tagZh : challenge.tagEn}
                </span>

                <h1
                  style={{ fontFamily: "var(--duo-font-display)" }}
                  className="text-xl font-bold text-[var(--duo-ink)] sm:text-2xl"
                >
                  {isZh ? challenge.promptZh : challenge.promptEn}
                </h1>
              </div>

              {/* Clean-Room Character + Speech Bubble Prompt */}
              <div className="flex flex-wrap items-center gap-4">
                <DuoSparkMark className="h-14 w-14 shrink-0" />

                <div className="min-w-0 flex-1 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)] p-4">
                  <div className="flex flex-wrap items-center gap-3">
                    <DuoButton
                      size="sm"
                      tone="blue"
                      onClick={triggerAudio}
                      aria-label={t.slowAudio}
                      className="min-h-[38px] px-3"
                    >
                      <DuoIcon icon={Volume2} size="sm" />
                    </DuoButton>

                    <div className="min-w-0 flex-1">
                      <div
                        style={{ fontFamily: "var(--duo-font-display)" }}
                        className="text-lg font-bold text-[var(--duo-ink)]"
                      >
                        {challenge.sourceSentence}
                      </div>
                      <div className="text-xs font-semibold text-[var(--duo-ink-muted)]">
                        {audioPulse ? t.audioPlaying : challenge.phonetic}
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ruled Answer Tray */}
              <div className="space-y-2">
                <div className="text-xs font-extrabold text-[var(--duo-ink-muted)]">
                  {t.tapHint}
                </div>
                <div
                  className={`min-h-[68px] rounded-2xl border-y-2 border-[var(--duo-border)] bg-[var(--duo-bg-subtle)]/60 px-3 py-3 ${
                    status === "wrong" ? "duo-shake" : ""
                  }`}
                >
                  <div className="flex flex-wrap items-center gap-2">
                    {pickedIndices.length === 0 ? (
                      <span className="py-1.5 text-sm font-bold text-[var(--duo-ink-disabled)]">
                        {isZh ? "点击下方词块开始拼句…" : "Tap word tiles to build your answer..."}
                      </span>
                    ) : (
                      pickedIndices.map((bankIdx) => (
                        <button
                          key={`ans-${bankIdx}`}
                          type="button"
                          disabled={status !== "idle"}
                          onClick={() => toggleBankIndex(bankIdx)}
                          className="duo-tile duo-pop px-3.5 py-2 text-sm font-extrabold"
                        >
                          {bank[bankIdx]}
                        </button>
                      ))
                    )}
                  </div>
                </div>
              </div>

              {/* Word Tile Bank */}
              <div className="flex flex-wrap justify-center gap-2.5 pt-1">
                {bank.map((word, idx) => {
                  const used = pickedIndices.includes(idx);
                  return (
                    <button
                      key={`${word}-${idx}`}
                      type="button"
                      disabled={used || status !== "idle"}
                      onClick={() => toggleBankIndex(idx)}
                      style={
                        used
                          ? {
                              backgroundColor: "var(--duo-surface-muted)",
                              borderColor: "var(--duo-border)",
                              borderBottomWidth: "2px",
                              color: "transparent",
                            }
                          : undefined
                      }
                      className="duo-tile px-4 py-2 text-sm font-extrabold"
                    >
                      {word}
                    </button>
                  );
                })}
              </div>
            </DuoCard>

            {/* Bottom Playable Check / Celebration / Gentle Correction Drawer */}
            {status === "idle" ? (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[var(--duo-border)] bg-[var(--duo-surface)] p-4">
                <DuoButton size="md" tone="outline" onClick={handleSkip}>
                  {t.skip}
                </DuoButton>
                <DuoButton
                  size="md"
                  tone="green"
                  disabled={pickedIndices.length === 0}
                  onClick={handleCheck}
                  className="min-w-[148px]"
                >
                  {t.check}
                </DuoButton>
              </div>
            ) : status === "correct" ? (
              <div
                style={{
                  backgroundColor: "var(--duo-green-soft)",
                  borderColor: "var(--duo-green)",
                }}
                className="duo-drawer-up flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 p-4 sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    style={{ backgroundColor: "var(--duo-surface)", color: "var(--duo-green-ink)" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  >
                    <DuoIcon icon={CheckCircle2} size="lg" />
                  </span>
                  <div className="min-w-0">
                    <div
                      style={{
                        fontFamily: "var(--duo-font-display)",
                        color: "var(--duo-green-ink)",
                      }}
                      className="text-lg font-bold"
                    >
                      {t.correctTitle}
                    </div>
                    <p className="mt-0.5 text-xs font-bold text-[var(--duo-ink)]">
                      {isZh ? challenge.tipZh : challenge.tipEn}
                    </p>
                  </div>
                </div>
                <DuoButton size="md" tone="green" onClick={handleNext} className="w-full sm:w-auto">
                  {t.continueBtn}
                </DuoButton>
              </div>
            ) : (
              <div
                style={{
                  backgroundColor: "var(--duo-red-soft)",
                  borderColor: "var(--duo-red)",
                }}
                className="duo-drawer-up flex flex-wrap items-center justify-between gap-4 rounded-2xl border-2 p-4 sm:p-5"
              >
                <div className="flex min-w-0 items-start gap-3">
                  <span
                    style={{ backgroundColor: "var(--duo-surface)", color: "var(--duo-red-ink)" }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full"
                  >
                    <DuoIcon icon={XCircle} size="lg" />
                  </span>
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--duo-font-display)", color: "var(--duo-red-ink)" }}
                      className="text-base font-bold"
                    >
                      {t.wrongTitle}
                    </div>
                    <div className="mt-0.5 text-sm font-extrabold text-[var(--duo-ink)]">
                      {answerTokens.join(isZh ? "" : " ")}
                    </div>
                  </div>
                </div>
                <DuoButton
                  size="md"
                  tone="red"
                  onClick={() => {
                    setPickedIndices([]);
                    setStatus("idle");
                  }}
                  className="w-full sm:w-auto"
                >
                  {t.gotItBtn}
                </DuoButton>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
