import * as React from "react";
import {
  Check,
  Flame,
  Heart,
  HelpCircle,
  MessageSquare,
  RotateCcw,
  Smile,
  Sparkles,
  Zap,
} from "lucide-react";
import {
  MemBadge,
  MemButton,
  MemCard,
  MemIcon,
  MemShapeStamp,
  MemSquiggleDivider,
  MemZebraRibbon,
  type MemTone,
} from "../primitives";

type Locale = "zh" | "en";

interface QuizQuestion {
  id: string;
  qZh: string;
  qEn: string;
  optionsZh: string[];
  optionsEn: string[];
  answerIdx: number;
  factZh: string;
  factEn: string;
}

const QUIZ_ITEMS: QuizQuestion[] = [
  {
    id: "q1",
    qZh: "1981 年在米兰发起孟菲斯设计小组（Memphis Milano）的灵魂人物是谁？",
    qEn: "Who founded the Memphis Milano design collective in 1981?",
    optionsZh: ["埃托·索特萨斯 (Ettore Sottsass)", "迪特·拉姆斯 (Dieter Rams)", "密斯·凡德罗 (Mies van der Rohe)"],
    optionsEn: ["Ettore Sottsass", "Dieter Rams", "Mies van der Rohe"],
    answerIdx: 0,
    factZh: "答对了！1980 年冬夜，索特萨斯与年轻设计师伴着鲍勃·迪伦的《Memphis Blues Again》创办了孟菲斯小组。",
    factEn: "Spot on! Ettore Sottsass launched Memphis in Milan while Bob Dylan's 'Memphis Blues Again' looped on vinyl.",
  },
  {
    id: "q2",
    qZh: "孟菲斯设计小组 1981 年首展最具代表性的图腾式撞色家具是哪一件？",
    qEn: "Which iconic 1981 Memphis Milano piece stacked slanted color-blocked shelves like a totem?",
    optionsZh: ["卡尔顿书架 (Carlton Room Divider)", "瓦西里钢管扶手椅", "维多利亚雕花书柜"],
    optionsEn: ["The Carlton Room Divider", "Wassily tubular steel chair", "Victorian carved oak cabinet"],
    answerIdx: 0,
    factZh: "答对了！索特萨斯设计的 Carlton 书架用缤纷层压板与倾斜隔层，成了 80 年代米兰后现代精神的象征。",
    factEn: "Nailed it! Ettore Sottsass's Carlton divider turned colorful plastic laminate into a playful sculptural landmark.",
  },
  {
    id: "q3",
    qZh: "以下哪组材质纹理最能代表 80 年代孟菲斯波普视觉语言？",
    qEn: "Which graphic texture combo defines classic 1980s Memphis Pop craft?",
    optionsZh: ["冷峻清水混凝土 + 纯黑钢架", "波浪线 + 波点 + 斑马纹 + 水磨石彩屑", "做旧羊皮纸 + 哥特花体"],
    optionsEn: ["Raw brutalist concrete + matte steel", "Squiggles + Polka Dots + Zebra Stripes + Terrazzo", "Aged parchment + Blackletter"],
    answerIdx: 1,
    factZh: "没错！纳塔莉·杜·帕斯奎尔绘制的层压板波点、斑马纹与水磨石彩屑正是孟菲斯的标志性基因。",
    factEn: "Correct! Nathalie Du Pasquier's laminate polka dots, zebra stripes, and terrazzo patterns define the movement.",
  },
];

const COPY = {
  zh: {
    badge: "创作者对谈 × 波普艺术问答",
    headline: "“严肃的好设计，恰恰需要一条调皮的波浪线。”",
    author: "专访：Nadia Bellini · 米兰几何印刷工作室主理人",
    qa: [
      {
        q: "为什么 40 多年过去，孟菲斯波普依然能让人瞬间嘴角上扬？",
        a: "因为它打破了“好设计必须冷峻克制”的刻板规则。当你用爽脆黑墨轮廓把金丝雀黄、薄荷青与珊瑚红稳稳框住，作品立刻拥有像 80 年代黑胶唱片封面一样的生命力。",
        tone: "yellow" as MemTone,
      },
      {
        q: "如何避免波普纹理让海报或画册变得眼花缭乱？",
        a: "秘诀是“框外狂欢，框内利落”。让水磨石、波点和斑马斜纹活跃在角带、横幅与背景边栏，而文字内容安放在清透利落的实色卡片里。",
        tone: "teal" as MemTone,
      },
    ],
    quote: "“功能主义教会我们如何造一把结实的椅子，而孟菲斯提醒我们：坐上去也该让人开心！”",
    reactLabel: "给这篇对谈贴一张波普反应贴纸",
    quizBadge: "波普设计快问快答",
    quizTitle: "测测你的 80 年代孟菲斯雷达",
    scoreLabel: "当前得分",
    resetQuiz: "再玩一次",
    wrongHint: "再试试看！提示：想想 1981 年米兰首展上的层压板家具与波普图案。",
  },
  en: {
    badge: "Creator Interview × Pop-Art Quiz Feed",
    headline: "“Serious design is better when it makes room for a mischievous squiggle.”",
    author: "Interview with Nadia Bellini · Milan Geometric Print Studio",
    qa: [
      {
        q: "Why does Memphis Pop still spark instant joy more than four decades later?",
        a: "Because it rejects the myth that useful objects must look sterile and monochrome. Frame Canary Yellow, Teal Mint, and Coral Pop inside crisp ink outlines and the whole poster sings like an 80s vinyl sleeve.",
        tone: "yellow" as MemTone,
      },
      {
        q: "How do you keep terrazzo, polka dots, and zebra stripes balanced on an exhibition poster?",
        a: "Party in the margins, stay crisp inside the frame. Let lively patterns energize ribbons, headers, and poster edges while stories rest cleanly inside solid paper cards.",
        tone: "teal" as MemTone,
      },
    ],
    quote: "“Functionalism taught us how to build a sturdy chair; Memphis reminded us that sitting down should feel delightful.”",
    reactLabel: "Drop a Pop Sticker Reaction",
    quizBadge: "Interactive Pop-Art Quiz",
    quizTitle: "Test Your 1980s Memphis Radar",
    scoreLabel: "Score",
    resetQuiz: "Play Again",
    wrongHint: "Not quite! Hint: think 1981 Milan exhibition furniture and bold geometric laminates.",
  },
};

export default function MemphisPopContentExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [reactions, setReactions] = React.useState({ zap: 24, fire: 18, smile: 31, heart: 42 });
  const [answers, setAnswers] = React.useState<Record<string, number>>({});

  const bump = (key: keyof typeof reactions) => {
    setReactions((prev) => ({ ...prev, [key]: prev[key] + 1 }));
  };

  const correctCount = QUIZ_ITEMS.filter((item) => answers[item.id] === item.answerIdx).length;

  return (
    <div className="mem-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Colorful Creator Interview Spread */}
          <article className="min-w-0 space-y-5 lg:col-span-7">
            <MemCard tone="paper" ribbon className="space-y-5 p-5 sm:p-7">
              <div className="flex flex-wrap items-center gap-2">
                <MemBadge tone="coral">
                  <MemIcon icon={MessageSquare} size="xs" />
                  {t.badge}
                </MemBadge>
                <MemBadge tone="royal">ISSUE #08</MemBadge>
              </div>

              <h1
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-2xl leading-[1.18] font-extrabold text-[var(--mem-ink)] sm:text-3xl"
              >
                {t.headline}
              </h1>

              <div className="flex items-center gap-3">
                <MemShapeStamp kind="bowtie" className="h-11 w-11 shrink-0" />
                <span className="text-xs font-bold text-[var(--mem-ink-secondary)]">
                  {t.author}
                </span>
              </div>

              <MemSquiggleDivider color="var(--mem-teal)" />

              {/* Alternating Q&A Blocks */}
              <div className="space-y-4">
                {t.qa.map((entry, idx) => (
                  <div
                    key={idx}
                    className="space-y-2 rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-surface-alt)] p-4"
                  >
                    <div className="flex items-start gap-2">
                      <MemBadge tone={entry.tone} className="shrink-0">
                        Q{idx + 1}
                      </MemBadge>
                      <h2
                        style={{ fontFamily: "var(--mem-font-display)" }}
                        className="text-sm font-extrabold text-[var(--mem-ink)] sm:text-base"
                      >
                        {entry.q}
                      </h2>
                    </div>
                    <p className="text-xs leading-[1.75] text-[var(--mem-ink-secondary)] sm:text-sm">
                      {entry.a}
                    </p>
                  </div>
                ))}
              </div>

              {/* Zebra-Bordered Pull Quote */}
              <div className="overflow-hidden rounded-xl border-2 border-[var(--mem-border)] bg-[var(--mem-yellow-soft)]">
                <MemZebraRibbon className="h-2.5 w-full border-t-0" />
                <blockquote
                  style={{ fontFamily: "var(--mem-font-display)" }}
                  className="p-4 text-sm font-extrabold leading-relaxed text-[var(--mem-ink)] sm:text-base"
                >
                  {t.quote}
                </blockquote>
              </div>

              {/* Interactive Sticker Reaction Bar */}
              <div className="space-y-2 pt-1">
                <div className="text-xs font-extrabold text-[var(--mem-ink-muted)]">
                  {t.reactLabel}
                </div>
                <div className="flex flex-wrap gap-2">
                  <MemButton size="sm" tone="yellow" onClick={() => bump("zap")}>
                    <MemIcon icon={Zap} size="xs" />
                    <span className="font-mono tabular-nums">{reactions.zap}</span>
                  </MemButton>
                  <MemButton size="sm" tone="tangerine" onClick={() => bump("fire")}>
                    <MemIcon icon={Flame} size="xs" />
                    <span className="font-mono tabular-nums">{reactions.fire}</span>
                  </MemButton>
                  <MemButton size="sm" tone="teal" onClick={() => bump("smile")}>
                    <MemIcon icon={Smile} size="xs" />
                    <span className="font-mono tabular-nums">{reactions.smile}</span>
                  </MemButton>
                  <MemButton size="sm" tone="coral" onClick={() => bump("heart")}>
                    <MemIcon icon={Heart} size="xs" />
                    <span className="font-mono tabular-nums">{reactions.heart}</span>
                  </MemButton>
                </div>
              </div>
            </MemCard>
          </article>

          {/* Right: Interactive Pop-Art Quiz Feed */}
          <aside className="min-w-0 lg:col-span-5">
            <MemCard tone="soft-teal" className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <MemBadge tone="royal">
                  <MemIcon icon={HelpCircle} size="xs" />
                  {t.quizBadge}
                </MemBadge>
                <MemBadge tone="yellow">
                  <MemIcon icon={Sparkles} size="xs" />
                  {t.scoreLabel}: {correctCount}/{QUIZ_ITEMS.length}
                </MemBadge>
              </div>

              <h2
                style={{ fontFamily: "var(--mem-font-display)" }}
                className="text-xl font-extrabold text-[var(--mem-ink)]"
              >
                {t.quizTitle}
              </h2>

              <div className="space-y-4">
                {QUIZ_ITEMS.map((item, qIdx) => {
                  const chosen = answers[item.id];
                  const isAnswered = chosen !== undefined;
                  const isCorrect = chosen === item.answerIdx;
                  const opts = isZh ? item.optionsZh : item.optionsEn;

                  return (
                    <div
                      key={item.id}
                      className="mem-card space-y-2.5 rounded-xl p-4"
                    >
                      <div className="text-xs font-extrabold leading-snug text-[var(--mem-ink)]">
                        <span className="mr-1.5 font-mono text-[var(--mem-royal-ink)]">
                          0{qIdx + 1}.
                        </span>
                        {isZh ? item.qZh : item.qEn}
                      </div>

                      <div className="space-y-2">
                        {opts.map((opt, oIdx) => {
                          const selected = chosen === oIdx;
                          let btnTone: MemTone = "paper";
                          if (selected && oIdx === item.answerIdx) btnTone = "teal";
                          else if (selected && oIdx !== item.answerIdx) btnTone = "coral";

                          return (
                            <MemButton
                              key={opt}
                              size="sm"
                              tone={btnTone}
                              className="w-full justify-between text-left"
                              onClick={() =>
                                setAnswers((prev) => ({ ...prev, [item.id]: oIdx }))
                              }
                            >
                              <span className="truncate">{opt}</span>
                              {selected && oIdx === item.answerIdx ? (
                                <Check size={14} strokeWidth={3} className="shrink-0" />
                              ) : null}
                            </MemButton>
                          );
                        })}
                      </div>

                      {isAnswered ? (
                        <div
                          style={{
                            backgroundColor: isCorrect
                              ? "var(--mem-yellow-soft)"
                              : "var(--mem-coral-soft)",
                            borderColor: "var(--mem-border)",
                          }}
                          className="mem-pop-in rounded-lg border-2 p-2.5 text-[11px] font-bold leading-relaxed text-[var(--mem-ink)]"
                        >
                          {isCorrect
                            ? isZh
                              ? item.factZh
                              : item.factEn
                            : t.wrongHint}
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <MemButton
                size="sm"
                tone="berry"
                className="w-full"
                onClick={() => setAnswers({})}
              >
                <MemIcon icon={RotateCcw} size="xs" />
                {t.resetQuiz}
              </MemButton>
            </MemCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
