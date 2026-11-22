import * as React from "react";
import {
  Bookmark,
  BookOpen,
  Compass,
  Feather,
  Leaf,
  MapPin,
  Plus,
  Sparkles,
} from "lucide-react";
import {
  BioBadge,
  BioButton,
  BioCard,
  BioContourRings,
  BioIcon,
  BioLeafSprig,
  type BioSprigKind,
} from "../primitives";

type Locale = "zh" | "en";

interface ChapterData {
  id: string;
  num: string;
  titleZh: string;
  titleEn: string;
  originZh: string;
  originEn: string;
  coord: string;
  bodyZh: string[];
  bodyEn: string[];
  specimenKeyZh: string;
  specimenKeyEn: string;
  specimenNoteZh: string;
  specimenNoteEn: string;
  sprig: BioSprigKind;
}

const CHAPTERS: ChapterData[] = [
  {
    id: "soil",
    num: "01",
    titleZh: "秋日赤陶与未漂白亚麻",
    titleEn: "Autumn Terracotta & Unbleached Linen",
    originZh: "云南哀牢山 · 湿润红壤带",
    originEn: "Ailao Highlands · Red Loam Belt",
    coord: "24.51° N, 101.02° E",
    bodyZh: [
      "清晨露水还未散去时，陶窑外晒干的粗陶坯体呈现出柔和的暖赭色。这种来自矿物质氧化铁的赤陶色调，从未试图与周围的蕨类与苔藓争抢视线，而是像大地一样托住每一片绿叶的重量。",
      "当我们把这种自然材质关系带入屏幕界面，未漂白亚麻纸底消解了纯白背光的刺眼眩光，非对称鹅卵石曲面让长篇阅读不再像面对冷冰冰的工单，而像翻开一本带着草木余温的手工植物志。",
    ],
    bodyEn: [
      "Before morning mist clears from the courtyard, sun-cured earthenware holds a muted terracotta warmth. Born from mineral-rich clay rather than synthetic dyes, it cradles surrounding moss and fern greens without ever shouting for attention.",
      "Translating this tactile honesty to digital editorial layouts replaces stark glare with warm unbleached linen. Asymmetric pebble margins invite unhurried reading, turning every journal entry into a calm field notebook.",
    ],
    specimenKeyZh: "陶土矿物着色原理",
    specimenKeyEn: "Mineral Earth Pigment Note",
    specimenNoteZh:
      "赤陶色 #b85a3a 经过明度微调，与纯白字色形成 4.60:1 舒适对比；在林暮暗色模式下柔和提亮为 #df886a 配深林墨字，延续温润泥土气息。",
    specimenNoteEn:
      "Calibrated Terracotta Earth (#b85a3a) achieves 4.60:1 contrast with white ink in daylight and warms to sunbaked clay (#df886a) over Forest Dusk in evening reading mode.",
    sprig: "seed",
  },
  {
    id: "cedar",
    num: "02",
    titleZh: "雪松慢蒸馏与鼠尾草叶脉",
    titleEn: "Slow Cedar Distillation & Sage Venation",
    originZh: "京都北山 · 雾杉林场",
    originEn: "Kitayama Cedar Valley · Mist Canopy",
    coord: "35.14° N, 135.75° E",
    bodyZh: [
      "植物芳疗师从不催促铜制蒸馏器。低温水蒸气穿过新鲜采摘的鼠尾草与雪松木屑，需要四个小时才能凝结出第一滴清澈纯露。慢节奏本身，就是风味与宁静得以沉淀的原因。",
      "同理，温和的交互设计也应拒绝急促闪烁的弹窗与倒计时紧迫感。保留充足的留白与呼吸停顿，让读者按自己的心率品味字句。",
    ],
    bodyEn: [
      "A botanical distiller never rushes the copper alembic. Gentle steam drifts through crushed sage leaf and aged cedar shavings for four quiet hours before the first clear hydrosol droplet gathers.",
      "Calm software honors the same unhurried physics: generous breathing margins, deliberate 340ms settles, and zero frantic badges competing for fragmented attention.",
    ],
    specimenKeyZh: "铜器慢萃温度记录",
    specimenKeyEn: "Hydrosol Distillation Note",
    specimenNoteZh:
      "维持 88°C 低温微沸萃取，可最大程度留存鼠尾草中的温柔草本清香与木质尾调，避免高温焦苦。",
    specimenNoteEn:
      "Maintaining a gentle 88°C steam column preserves delicate sage top notes and sweet cedarwood base aromatics without scorching.",
    sprig: "eucalyptus",
  },
  {
    id: "vessels",
    num: "03",
    titleZh: "溪石器皿与季候留白",
    titleEn: "River-Stone Vessels & Seasonal White Space",
    originZh: "浙江松阳 · 溪畔草本工坊",
    originEn: "Songyang Riverbank · Botanical Studio",
    coord: "28.45° N, 119.48° E",
    bodyZh: [
      "溪水中经年冲刷的卵石从不拥有完全对称的四角。手工拉坯的草本茶碗亦然——微微错落的弧度贴合掌心，提醒使用者此刻正握着一件有生命温度的器物。",
      "我们在数字手记中复现这份微小的不对称（28px / 18px 鹅卵石圆角），并辅以极浅的树轮等高线纹路，让每一段文字都安稳栖息。",
    ],
    bodyEn: [
      "Pebbles smoothed by mountain currents never wear four identical corners. Hand-thrown tea vessels carry that same slight asymmetry, nesting naturally against the palm as a quiet reminder of human craft.",
      "By echoing those gentle asymmetric radii (28px / 18px) and faint tree-ring contours across our digital journal, every essay rests inside a tactile vessel rather than a generic rectangle.",
    ],
    specimenKeyZh: "非对称曲面配方",
    specimenKeyEn: "Asymmetric Vessel Spec",
    specimenNoteZh:
      "大容器采用 28px 18px 28px 18px 鹅卵石比例，草本注释抽屉采用 32px 12px 32px 12px 叶片切线，形成克制有序的有机韵律。",
    specimenNoteEn:
      "Primary reading sheets use 28px 18px 28px 18px pebble corners while botanical callouts adopt 32px 12px 32px 12px leaf contours for gentle visual rhythm.",
    sprig: "olive",
  },
];

const COPY = {
  zh: {
    badge: "季候草本散文 · 产地手记",
    readTime: "阅读约 6 分钟",
    bookmark: "收藏手记",
    bookmarked: "已收入标本册",
    toggleNote: "展开草本标本注释",
    hideNote: "收起标本注释",
    apothecaryTitle: "当季草本配方层次",
    notes: [
      { label: "前调 · 压碎鼠尾草", level: 78, tone: "var(--bio-sage)" },
      { label: "中调 · 雨后赤陶土", level: 64, tone: "var(--bio-terracotta)" },
      { label: "尾调 · 岩兰草与雪松", level: 88, tone: "var(--bio-dew)" },
    ],
    logTitle: "我的林间阅读随笔",
    logPlaceholder: "写下一句此刻的草木感悟...",
    addNote: "记入随笔",
    initialNotes: [
      "秋雨后的亚麻与赤陶配色让晚间阅读眼睛非常放松。",
      "准备周末用银叶尤加利与迷迭香煮一壶暖茶。",
    ],
  },
  en: {
    badge: "Seasonal Apothecary Essay · Origin Journal",
    readTime: "6 min calm read",
    bookmark: "Save Entry",
    bookmarked: "Saved to Herbarium",
    toggleNote: "Inspect Herbarium Note",
    hideNote: "Close Herbarium Note",
    apothecaryTitle: "Seasonal Botanical Profile",
    notes: [
      { label: "Top · Crushed Sage Leaf", level: 78, tone: "var(--bio-sage)" },
      { label: "Heart · Rainwater Terracotta", level: 64, tone: "var(--bio-terracotta)" },
      { label: "Base · Vetiver & Cedarwood", level: 88, tone: "var(--bio-dew)" },
    ],
    logTitle: "Personal Field Reflections",
    logPlaceholder: "Jot down a quiet botanical reflection...",
    addNote: "Add Entry",
    initialNotes: [
      "Warm linen and sage ink feel effortless to read during late dusk.",
      "Planning to press dried olive leaves into the autumn notebook this weekend.",
    ],
  },
};

export default function BiophilicContentExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [chapterIdx, setChapterIdx] = React.useState(0);
  const [noteOpen, setNoteOpen] = React.useState(true);
  const [saved, setSaved] = React.useState(false);
  const [draft, setDraft] = React.useState("");
  const [fieldNotes, setFieldNotes] = React.useState<string[]>(t.initialNotes);

  // Sync default reflection seeds when locale switches
  React.useEffect(() => {
    setFieldNotes(COPY[locale].initialNotes);
  }, [locale]);

  const chapter = CHAPTERS[chapterIdx];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draft.trim();
    if (!cleaned) return;
    setFieldNotes((prev) => [cleaned, ...prev]);
    setDraft("");
  };

  return (
    <div className="bio-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Chapter Selector Bar */}
        <div className="bio-card-surface bio-pebble flex flex-wrap items-center justify-between gap-3 px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            {CHAPTERS.map((ch, i) => (
              <BioButton
                key={ch.id}
                size="sm"
                tone={chapterIdx === i ? "sage" : "oat"}
                onClick={() => setChapterIdx(i)}
              >
                <span className="font-mono text-[11px]">{ch.num}</span>
                <span>{isZh ? ch.titleZh.slice(0, 6) : ch.titleEn.split(" ")[0]}</span>
              </BioButton>
            ))}
          </div>

          <BioButton
            size="sm"
            tone={saved ? "terracotta" : "linen"}
            onClick={() => setSaved((s) => !s)}
          >
            <BioIcon icon={Bookmark} size="xs" />
            {saved ? t.bookmarked : t.bookmark}
          </BioButton>
        </div>

        {/* Main Editorial Spread */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Essay Column */}
          <article className="min-w-0 lg:col-span-8">
            <BioCard tone="linen" shape="pebble" className="relative overflow-hidden p-5 sm:p-8">
              <div className="pointer-events-none absolute top-0 right-0 h-44 w-56 opacity-60">
                <BioContourRings />
              </div>

              <div className="relative z-10 space-y-5">
                <div className="flex flex-wrap items-center gap-2">
                  <BioBadge tone="sage">
                    <BioIcon icon={BookOpen} size="xs" />
                    {t.badge}
                  </BioBadge>
                  <BioBadge tone="oat">
                    <BioIcon icon={Compass} size="xs" />
                    {t.readTime}
                  </BioBadge>
                </div>

                <div className="space-y-2">
                  <h1
                    style={{ fontFamily: "var(--bio-font-display)" }}
                    className="text-2xl leading-[1.25] font-semibold text-[var(--bio-ink)] sm:text-3xl"
                  >
                    {isZh ? chapter.titleZh : chapter.titleEn}
                  </h1>
                  <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-[var(--bio-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <BioIcon icon={MapPin} size="xs" />
                      {isZh ? chapter.originZh : chapter.originEn}
                    </span>
                    <span className="font-mono">{chapter.coord}</span>
                  </div>
                </div>

                <div className="space-y-4 border-t border-[var(--bio-border)] pt-5 text-sm leading-[1.85] text-[var(--bio-ink-secondary)] sm:text-[15px]">
                  {(isZh ? chapter.bodyZh : chapter.bodyEn).map((para, idx) => (
                    <p key={idx}>{para}</p>
                  ))}
                </div>

                {/* Expandable Herbarium Specimen Note */}
                <div className="pt-2">
                  <BioButton
                    size="sm"
                    tone="oat"
                    onClick={() => setNoteOpen((o) => !o)}
                  >
                    <BioIcon icon={Sparkles} size="xs" />
                    {noteOpen ? t.hideNote : t.toggleNote}
                  </BioButton>

                  {noteOpen ? (
                    <BioCard
                      tone="sage"
                      shape="leaf"
                      className="mt-3 flex items-start gap-3 p-4"
                    >
                      <BioLeafSprig kind={chapter.sprig} className="h-11 w-11 shrink-0" />
                      <div className="min-w-0 space-y-1">
                        <div className="text-xs font-semibold text-[var(--bio-sage-ink)]">
                          {isZh ? chapter.specimenKeyZh : chapter.specimenKeyEn}
                        </div>
                        <p className="text-xs leading-[1.7] text-[var(--bio-ink-secondary)]">
                          {isZh ? chapter.specimenNoteZh : chapter.specimenNoteEn}
                        </p>
                      </div>
                    </BioCard>
                  ) : null}
                </div>
              </div>
            </BioCard>
          </article>

          {/* Right Sidebar: Botanical Scent Notes & Personal Field Log */}
          <aside className="min-w-0 space-y-5 lg:col-span-4">
            <BioCard tone="oat" shape="stone" className="space-y-4 p-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bio-ink)]">
                <BioIcon icon={Leaf} size="sm" />
                {t.apothecaryTitle}
              </div>

              <div className="space-y-3">
                {t.notes.map((n) => (
                  <div key={n.label} className="space-y-1.5">
                    <div className="flex items-center justify-between gap-2 text-xs font-medium text-[var(--bio-ink-secondary)]">
                      <span className="truncate">{n.label}</span>
                      <span className="shrink-0 font-mono text-[11px] text-[var(--bio-ink-muted)] tabular-nums">
                        {n.level}%
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bio-surface)]">
                      <div
                        style={{ width: `${n.level}%`, backgroundColor: n.tone }}
                        className="h-full rounded-full"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </BioCard>

            {/* Personal Field Reflections */}
            <BioCard tone="linen" shape="leaf" className="space-y-4 p-5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bio-ink)]">
                <BioIcon icon={Feather} size="sm" />
                {t.logTitle}
              </div>

              <form onSubmit={handleAddNote} className="space-y-2.5">
                <input
                  type="text"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  placeholder={t.logPlaceholder}
                  className="w-full rounded-2xl border border-[var(--bio-border-strong)] bg-[var(--bio-surface-alt)] px-3.5 py-2.5 text-xs text-[var(--bio-ink)] placeholder:text-[var(--bio-ink-muted)] focus:border-[var(--bio-sage)] focus:outline-none"
                />
                <BioButton type="submit" size="sm" tone="sage" className="w-full">
                  <BioIcon icon={Plus} size="xs" />
                  {t.addNote}
                </BioButton>
              </form>

              <div className="space-y-2">
                {fieldNotes.map((entry, idx) => (
                  <div
                    key={idx}
                    className="bio-oat-surface bio-stone p-3 text-xs leading-relaxed text-[var(--bio-ink-secondary)]"
                  >
                    {entry}
                  </div>
                ))}
              </div>
            </BioCard>
          </aside>
        </div>
      </div>
    </div>
  );
}
