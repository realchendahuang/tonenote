import { BookOpen, Feather, MessageSquare, Send } from "lucide-react";
import * as React from "react";
import {
  RpnBadge,
  RpnButton,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  rpnMoodClass,
  type RpnBadgeTone,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

interface SalonNote {
  id: string;
  author: string;
  tag: string;
  tone: RpnBadgeTone;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: SalonNote[] = [
  {
    id: "n1",
    author: "Clara M.",
    tag: "DAWN",
    tone: "gold",
    body: {
      zh: "把日间文档切换到 Dawn 羊皮纸底色后，审读三千字长文几乎没有视觉压迫感。",
      en: "Switching daylight docs to Dawn parchment removed all screen glare during a 3,000-word proof.",
    },
  },
  {
    id: "n2",
    author: "Zhou Ran",
    tag: "PINE",
    tone: "pine",
    body: {
      zh: "很喜欢把 Love 玫瑰红只留给报错和诗句标注，正文安静得像纸本铅印。",
      en: "Reserving Love strictly for alerts and verse markers makes prose feel calm as letterpress.",
    },
  },
];

export default function RosePineContentOrChat({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("iris");
  const [measure, setMeasure] = React.useState<"compact" | "airy">("airy");
  const [notes, setNotes] = React.useState<SalonNote[]>(INITIAL_NOTES);
  const [draft, setDraft] = React.useState("");

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        author: isZh ? "读者来信" : "Reader",
        tag: mood.toUpperCase(),
        tone: "accent",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        <article className="rpn-card min-w-0 space-y-5 p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <RpnBadge tone="accent">
                <RpnIcon icon={BookOpen} size="xs" />
                {isZh ? "苏荷随笔 · 卷七" : "SOHO ESSAY · NO. 07"}
              </RpnBadge>
              <RpnBadge tone="rose">Main / Dawn</RpnBadge>
            </div>
            <div className="flex items-center gap-1.5">
              <RpnButton
                size="sm"
                variant={measure === "compact" ? "accent" : "outline"}
                onClick={() => setMeasure("compact")}
              >
                {isZh ? "紧凑行距" : "Compact"}
              </RpnButton>
              <RpnButton
                size="sm"
                variant={measure === "airy" ? "accent" : "outline"}
                onClick={() => setMeasure("airy")}
              >
                {isZh ? "舒展行距" : "Airy"}
              </RpnButton>
            </div>
          </div>

          <h1 className="rpn-display text-2xl font-semibold leading-snug text-[var(--rpn-ink)] sm:text-3xl">
            {isZh
              ? "天然松木与晨纸微光：为慢写作设计的低饱和开发界面"
              : "Natural Pine & Dawn Paper: Designing Quiet Literary Dev Surfaces"}
          </h1>

          <blockquote className="rounded-[8px] border-l-2 border-[var(--rpn-accent)] bg-[var(--rpn-accent-soft)] px-4 py-3 text-sm italic text-[var(--rpn-ink)]">
            {isZh
              ? "“当界面停止用高饱和霓虹争夺视线，文字与代码的节拍才真正浮现。”"
              : "“Once the chrome stops shouting in neon, the cadence of prose and code finally surfaces.”"}
          </blockquote>

          <div
            className={[
              "max-w-[64ch] space-y-4 text-sm text-[var(--rpn-ink-sub)]",
              measure === "airy" ? "leading-8" : "leading-6",
            ].join(" ")}
          >
            <p>
              {isZh
                ? "Rosé Pine 从来不是为了在截图里抢第一眼惊艳而生的配色。它在深夜用带有一缕暮紫调的 #191724 柔和托起文字，在清晨化作未漂白羊皮纸 #faf4ed，让程序员、译者与独立出版人能在同一套柔和色相里自然切换。"
                : "Rosé Pine was never engineered to win a flashy screenshot contest. At night its plum-velvet base holds text gently without halation; at dawn it shifts into unbleached parchment so writers and engineers share one calm tonal language."}
            </p>
            <p>
              {isZh
                ? "将玫瑰红（Love）、松青（Pine）、海沫（Foam）、暖金（Gold）与鸢尾紫（Iris）作为可自由切换的诗意主调后，每一次打开编辑器都像更换一本手工缝线笔记本的书签丝带。"
                : "Treating Love, Pine, Foam, Gold, and Iris as gentle, switchable accents turns every coding session into slipping a fresh silk ribbon inside a hand-bound notebook."}
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--rpn-rule)] pt-4">
            <span className="rpn-mono flex items-center gap-1.5 text-xs text-[var(--rpn-ink-muted)]">
              <RpnIcon icon={Feather} size="xs" className="text-[var(--rpn-accent-text)]" />
              {isZh ? "切换当前书房主调" : "Switch Salon Mood"}
            </span>
            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
          </div>
        </article>

        <aside className="rpn-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--rpn-rule)] pb-3">
              <div className="flex items-center gap-2">
                <RpnIcon icon={MessageSquare} size="sm" className="text-[var(--rpn-accent-text)]" />
                <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "沙龙眉批与共读记录" : "Reader Salon Marginalia"}
                </h2>
              </div>
              <RpnBadge tone="iris">{notes.length}</RpnBadge>
            </div>

            <div className="space-y-3">
              {notes.map((n) => (
                <div key={n.id} className="rpn-panel-deep rpn-velvet-rise space-y-1.5 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-[var(--rpn-ink)]">{n.author}</span>
                    <RpnBadge tone={n.tone}>{n.tag}</RpnBadge>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                    {isZh ? n.body.zh : n.body.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form
            onSubmit={handleAddNote}
            className="space-y-2.5 border-t border-[var(--rpn-rule)] pt-4"
          >
            <RpnInput
              label={isZh ? "写下一句眉批" : "Add Salon Marginalia"}
              placeholder={
                isZh ? "记录你对这段配色或排版的感受..." : "Leave a brief note for the press..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <RpnButton type="submit" variant="accent" className="w-full">
              <RpnIcon icon={Send} size="xs" />
              {isZh ? "贴入眉批栏" : "Post Marginalia"}
            </RpnButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
