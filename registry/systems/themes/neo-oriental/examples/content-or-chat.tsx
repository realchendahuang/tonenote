import { BookOpen, Eye, Feather, Sparkles } from "lucide-react";
import * as React from "react";
import {
  ZenCinnabarSeal,
  ZenIcon,
  ZenInkDivider,
  ZenLatticeFrame,
  ZenVerticalIndexRail,
  type ZenRailItem,
} from "../primitives";

type Locale = "zh" | "en";
type PaceMode = "calm" | "study" | "meditate";

interface MonographChapter {
  id: string;
  numeralZh: string;
  numeralEn: string;
  seal: string;
  zh: {
    title: string;
    subtitle: string;
    date: string;
    lead: string;
    quote: string;
    quoteSource: string;
    body: string;
    marginalia: { id: string; tag: string; note: string }[];
  };
  en: {
    title: string;
    subtitle: string;
    date: string;
    lead: string;
    quote: string;
    quoteSource: string;
    body: string;
    marginalia: { id: string; tag: string; note: string }[];
  };
}

const CHAPTERS: MonographChapter[] = [
  {
    id: "glaze",
    numeralZh: "卷壹",
    numeralEn: "CH. I",
    seal: "天青",
    zh: {
      title: "雨过天青：器物为何懂得沉默",
      subtitle: "论宋瓷釉色的克制与当代界面的视觉休止",
      date: "清欢手记 · 第十二辑",
      lead: "真正经得起长久凝视的器物，从不以高饱和色彩抢夺主人的注意力。汝窑之所以历千年而犹静，在于它把天空最柔和的一瞬锁进了微哑的玛瑙釉中，让光在表面漫开而非刺目反射。",
      quote: "“美不在填满每一寸纸面，而在留出风能穿过窗棂的余地。”",
      quoteSource: "—— 《清欢造物笔记 · 卷一》",
      body: "当我们把同样的节制带入数字阅读界面：页面底色退回温润宣纸月白，正文以松烟墨执笔，行距放宽至 1.9 倍，原本急促的浏览节奏便会自然放慢。读者不再被弹窗与高对比胶囊推着走，而是得以在段落之间停顿、回味与批注。",
      marginalia: [
        {
          id: "m1",
          tag: "留白注",
          note: "宽裕的天头与页边并非空间浪费，而是长文静读时的情绪缓冲带。",
        },
        {
          id: "m2",
          tag: "釉色注",
          note: "天青 #63827A 在浅色纸面作引文竖线，在暗色玄墨中微提明度以保持静雅可读。",
        },
      ],
    },
    en: {
      title: "After-Rain Celadon: Why Vessels Choose Silence",
      subtitle: "On Song ceramic restraint and visual rest in editorial interfaces",
      date: "QINGHUAN MONOGRAPH · FOLIO XII",
      lead: "An enduring vessel never competes with its keeper through loud pigment. Northern Song Ru ware remains serene after nine centuries because its matte agate glaze diffuses daylight instead of throwing sharp reflections.",
      quote:
        "“Poise is never found by filling the sheet, but by leaving space for wind to pass the lattice.”",
      quoteSource: "— Qinghuan Craft Notebooks, Vol. I",
      body: "Bringing the same restraint to digital reading shifts the entire tempo of thought: Xuan paper softens glare, pine ink holds calm contrast, and generous 1.9 line height invites unhurried comprehension. Readers pause naturally between paragraphs instead of skimming past loud badges.",
      marginalia: [
        {
          id: "m1",
          tag: "LIUBAI",
          note: "Generous outer margins act as a quiet respiratory buffer during sustained reading.",
        },
        {
          id: "m2",
          tag: "GLAZE",
          note: "Celadon (#63827A) anchors left quote rules softly without pulling focus from pine-ink prose.",
        },
      ],
    },
  },
  {
    id: "lattice",
    numeralZh: "卷贰",
    numeralEn: "CH. II",
    seal: "窗棂",
    zh: {
      title: "窗棂与光：一像素细线的建筑秩序",
      subtitle: "以微细木构框定空间，取代厚重投影与浮夸卡片",
      date: "清欢手记 · 第十三辑",
      lead: "江南古建的冰裂纹与直棂窗，用最纤细的木条分割庭院四季。一扇窗既隔开了风霜，又把竹影与天光裁成有节奏的画幅。界面亦然：1px 的细线远比沉重的模糊阴影更有建筑骨相。",
      quote: "“外框立骨，内缩五像素再勾一道细线，纸面便生出了装裱的仪式感。”",
      quoteSource: "—— 《窗棂格律札记》",
      body: "在东方宋式系统中，容器不靠夸张的 24px 大圆角显得亲切，而以几乎笔直的 2px 纸缘配 1px 双线画框呈现端正气度。所有交互只以 560ms 的缓慢墨韵过渡，绝不使用突兀回弹。",
      marginalia: [
        {
          id: "m3",
          tag: "格律注",
          note: "双线窗棂（.zen-lattice-frame）通过 5px 内缩细线还原古籍书框与立轴装裱。",
        },
        {
          id: "m4",
          tag: "动效注",
          note: "560ms cubic-bezier(0.22, 1, 0.36, 1) 模拟淡墨入纸的自然收束。",
        },
      ],
    },
    en: {
      title: "Lattice & Daylight: Architecture in One-Pixel Hairlines",
      subtitle: "Framing serene hierarchy with fine joinery instead of heavy drop shadows",
      date: "QINGHUAN MONOGRAPH · FOLIO XIII",
      lead: "Timber window mullions in Song courtyards divide seasons with slender cedar bars, turning shifting bamboo shadows into composed frames. On screen, crisp 1px architectural lines impart far more dignity than murky elevation shadows.",
      quote:
        "“One outer line defines structure; an inner rule inset by five pixels lends the poise of mounted silk.”",
      quoteSource: "— Notes on Window-Lattice Proportion",
      body: "Rather than oversized bubble radii, Neo-Oriental surfaces keep nearly crisp 2px paper corners paired with restrained 1px frames. Every transition settles on a 560ms ink-breath curve with zero jarring bounce.",
      marginalia: [
        {
          id: "m3",
          tag: "LATTICE",
          note: "Double hairline frames (.zen-lattice-frame) echo woodblock page borders and handscroll mounts.",
        },
        {
          id: "m4",
          tag: "TEMPO",
          note: "560ms deceleration mirrors ink diffusing gently into handmade Xuan fiber.",
        },
      ],
    },
  },
  {
    id: "seal",
    numeralZh: "卷叁",
    numeralEn: "CH. III",
    seal: "朱砂",
    zh: {
      title: "一点朱砂：克制用色背后的金石重量",
      subtitle: "为什么整页素雅之后，只需一枚方印定神",
      date: "清欢手记 · 第十四辑",
      lead: "水墨长卷通篇仅有黑白灰三度墨色，直至结尾落款处轻轻按下一枚朱砂方印，整幅画面的气息便瞬间收束。红并非用来铺满背景，而是用来承担承诺、署名与审定。",
      quote: "“通篇素纸松烟，独留一寸朱砂，则此寸便重若千钧。”",
      quoteSource: "—— 《印石清谈》",
      body: "在界面设计里，克制才是最高级的强调。当页面 95% 以上保持宣纸、素绢与松烟墨的宁静时，一枚朱砂方印或一处朱红印记就能自然指引视线，无需任何闪烁角标或渐变横幅。",
      marginalia: [
        {
          id: "m5",
          tag: "篆刻注",
          note: "阴文白字稳重聚神，常用于落款；阳文朱字轻灵通透，适合眉批与引首印。",
        },
      ],
    },
    en: {
      title: "A Single Cinnabar Mark: Weight Through Restraint",
      subtitle: "Why one small chop seal commands an entire monochrome folio",
      date: "QINGHUAN MONOGRAPH · FOLIO XIV",
      lead: "An ink handscroll breathes exclusively in charcoal and paper tone until a single square cinnabar seal settles beside the colophon. Red is never background wallpaper; it signifies authorship, authenticity, and deliberate focus.",
      quote:
        "“Across an expanse of pine ink and paper, a single square inch of cinnabar holds the gravity of stone.”",
      quoteSource: "— Dialogues on Seal Carving",
      body: "Restraint creates hierarchy effortlessly. When 95% of the viewport rests in paper, silk, and ink, one cinnabar stamp guides the reader's gaze immediately without loud banners or glowing pills.",
      marginalia: [
        {
          id: "m5",
          tag: "EPIGRAPHY",
          note: "Yin intaglio seals anchor colophons; airy Yang relief seals punctuate chapter margins.",
        },
      ],
    },
  },
];

export default function NeoOrientalContentExample({ locale = "zh" }: { locale?: Locale }) {
  const isZh = locale === "zh";
  const [chapterId, setChapterId] = React.useState<string>(CHAPTERS[0].id);
  const [pace, setPace] = React.useState<PaceMode>("study");
  const [activeNoteId, setActiveNoteId] = React.useState<string | null>("m1");

  const chapter = CHAPTERS.find((c) => c.id === chapterId) ?? CHAPTERS[0];
  const content = chapter[locale];

  const railItems: ZenRailItem[] = CHAPTERS.map((c) => ({
    id: c.id,
    numeral: isZh ? c.numeralZh : c.numeralEn,
    label: isZh ? c.seal : c.id.toUpperCase(),
  }));

  const paceOptions: { id: PaceMode; label: string }[] = [
    { id: "calm", label: isZh ? "静读 · 宽行" : "Calm" },
    { id: "study", label: isZh ? "研读 · 眉批" : "Study" },
    { id: "meditate", label: isZh ? "冥想 · 纯文" : "Meditate" },
  ];

  return (
    <div className="zen-paper min-h-full w-full px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Reading Pace Toolbar */}
        <header className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--zen-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-2.5 text-xs text-[var(--zen-ink-wash)]">
            <ZenIcon icon={BookOpen} size="sm" className="text-[var(--zen-ink)]" />
            <span className="truncate font-mono tracking-[0.14em] uppercase">{content.date}</span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <span className="mr-1 hidden items-center gap-1 text-[11px] text-[var(--zen-ink-wash)] sm:inline-flex">
              <ZenIcon icon={Eye} size="xs" />
              {isZh ? "阅读节奏" : "Reading Pace"}
            </span>
            {paceOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPace(opt.id)}
                className={[
                  "zen-btn border px-2.5 py-1 text-xs",
                  pace === opt.id
                    ? "border-[var(--zen-ink)] bg-[var(--zen-ink)] text-[var(--zen-on-ink)]"
                    : "border-[var(--zen-rule)] bg-[var(--zen-bg-card)] text-[var(--zen-ink-wash)] hover:text-[var(--zen-ink)]",
                ].join(" ")}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </header>

        {/* Contemplative Monograph Canvas */}
        <ZenLatticeFrame
          variant={pace === "meditate" ? "single" : "double"}
          className="p-5 sm:p-8 lg:p-10"
        >
          <div className="flex flex-col gap-7 md:flex-row md:items-stretch">
            {/* Chapter Rail (hidden in Meditate pure-text mode) */}
            {pace !== "meditate" ? (
              <ZenVerticalIndexRail
                items={railItems}
                activeId={chapter.id}
                onSelect={(id) => {
                  setChapterId(id);
                  const target = CHAPTERS.find((c) => c.id === id);
                  setActiveNoteId(target?.[locale].marginalia[0]?.id ?? null);
                }}
              />
            ) : null}

            {/* Reading Measure + Optional Marginalia Column */}
            <div
              key={`${chapter.id}-${pace}`}
              className="zen-ink-breath grid min-w-0 flex-1 gap-8 lg:grid-cols-12"
            >
              <article
                className={[
                  "min-w-0 space-y-6",
                  pace === "study" ? "lg:col-span-8" : "mx-auto max-w-2xl lg:col-span-12",
                ].join(" ")}
              >
                {/* Chapter Title & Margin Seal */}
                <div className="flex items-start justify-between gap-4 border-b border-[var(--zen-rule)] pb-5">
                  <div className="min-w-0 space-y-2">
                    <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-celadon-ink)] uppercase">
                      {isZh ? chapter.numeralZh : chapter.numeralEn} ·{" "}
                      {pace === "calm"
                        ? isZh
                          ? "宽行静读模式"
                          : "WIDE MEASURE CALM"
                        : pace === "meditate"
                          ? isZh
                            ? "去噪纯文冥想"
                            : "PURE TEXT STILLNESS"
                          : isZh
                            ? "含眉批研读模式"
                            : "MARGINALIA STUDY MODE"}
                    </div>
                    <h1
                      style={{ fontFamily: "var(--zen-font-display)" }}
                      className="text-2xl leading-[1.3] font-normal tracking-[0.03em] text-[var(--zen-ink)] sm:text-3xl"
                    >
                      {content.title}
                    </h1>
                    <p className="text-xs text-[var(--zen-ink-wash)]">{content.subtitle}</p>
                  </div>

                  <ZenCinnabarSeal
                    text={chapter.seal}
                    relief="yang"
                    size="md"
                    imprintKey={CHAPTERS.findIndex((c) => c.id === chapter.id)}
                  />
                </div>

                {/* Lead Paragraph */}
                <p
                  className={[
                    "text-[var(--zen-ink)]",
                    pace === "calm"
                      ? "text-[15px] leading-[2.05]"
                      : pace === "meditate"
                        ? "text-[15.5px] leading-[2.1]"
                        : "text-sm leading-[1.9]",
                  ].join(" ")}
                >
                  {content.lead}
                </p>

                {/* Ink-Wash Quote Block */}
                <blockquote className="zen-quote-wash space-y-2 px-5 py-4">
                  <p
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="text-lg leading-[1.65] text-[var(--zen-ink)] sm:text-xl"
                  >
                    {content.quote}
                  </p>
                  <footer className="text-xs text-[var(--zen-ink-wash)]">
                    {content.quoteSource}
                  </footer>
                </blockquote>

                {/* Second Body Paragraph */}
                <p
                  className={[
                    "text-[var(--zen-ink-secondary)]",
                    pace === "calm"
                      ? "text-[15px] leading-[2.05]"
                      : pace === "meditate"
                        ? "text-[15.5px] leading-[2.1]"
                        : "text-sm leading-[1.9]",
                  ].join(" ")}
                >
                  {content.body}
                </p>

                {/* Inline Colophon Footer */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--zen-rule-soft)] pt-4 text-xs text-[var(--zen-ink-wash)]">
                  <span className="inline-flex items-center gap-1.5">
                    <ZenIcon icon={Feather} size="xs" />
                    {isZh ? "清欢山房编校 · 宣纸排印" : "Edited by Qinghuan Studio"}
                  </span>
                  <span className="font-mono text-[10px] tabular-nums">
                    {isZh ? "字距 0.02EM · 零老宋体" : "MEASURE 62CH · CRISP SANS"}
                  </span>
                </div>
              </article>

              {/* Margin Seals & Clickable Marginalia (Visible in Study Mode) */}
              {pace === "study" ? (
                <aside className="min-w-0 space-y-4 border-t border-[var(--zen-rule)] pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-6">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)] uppercase">
                      {isZh ? "眉批与印记" : "MARGINALIA & SEALS"}
                    </span>
                    <ZenIcon icon={Sparkles} size="xs" className="text-[var(--zen-gold-ink)]" />
                  </div>

                  <div className="space-y-3">
                    {content.marginalia.map((item) => {
                      const highlighted = activeNoteId === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => setActiveNoteId(item.id)}
                          className={[
                            "zen-btn block w-full border p-3.5 text-left text-xs",
                            highlighted
                              ? "border-[var(--zen-celadon)] bg-[var(--zen-celadon-tint)]"
                              : "border-[var(--zen-rule)] bg-[var(--zen-bg)]/60 hover:border-[var(--zen-rule-strong)]",
                          ].join(" ")}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--zen-celadon-ink)] uppercase">
                              {item.tag}
                            </span>
                            {highlighted ? (
                              <span className="h-1.5 w-1.5 rounded-full bg-[var(--zen-seal)]" />
                            ) : null}
                          </div>
                          <p className="mt-2 leading-[1.8] text-[var(--zen-ink-secondary)]">
                            {item.note}
                          </p>
                        </button>
                      );
                    })}
                  </div>

                  <div className="flex items-center justify-between border border-[var(--zen-rule)] bg-[var(--zen-bg-silk)]/70 p-3.5">
                    <div className="min-w-0">
                      <div className="text-[11px] font-medium text-[var(--zen-ink)]">
                        {isZh ? "章节审定印" : "Folio Colophon Seal"}
                      </div>
                      <div className="mt-0.5 text-[10px] text-[var(--zen-ink-wash)]">
                        {isZh ? "阴文朱砂 · 随卷更换" : "Yin Cinnabar · Per Chapter"}
                      </div>
                    </div>
                    <ZenCinnabarSeal text={chapter.seal} relief="yin" size="sm" />
                  </div>
                </aside>
              ) : null}
            </div>
          </div>
        </ZenLatticeFrame>

        <ZenInkDivider label={isZh ? "静观自得" : "STILLNESS IN READING"} />
      </div>
    </div>
  );
}
