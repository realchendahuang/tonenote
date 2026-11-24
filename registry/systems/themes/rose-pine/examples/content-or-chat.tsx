import { Bookmark, BookOpen, Feather, MessageSquare, Quote, Send, Type } from "lucide-react";
import * as React from "react";
import {
  RPN_EDITION_SPECS,
  RpnBadge,
  RpnButton,
  RpnEditionRibbon,
  RpnFolioFrame,
  RpnIcon,
  RpnInput,
  RpnMoodPicker,
  rpnMoodClass,
  type RpnBadgeTone,
  type RpnEditionId,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

type CitationId = 1 | 2 | 3;

interface FootnoteEntry {
  id: CitationId;
  mood: RpnMoodId;
  editionRef: RpnEditionId;
  hex: string;
  label: { zh: string; en: string };
  verse: { zh: string; en: string };
  note: { zh: string; en: string };
}

const FOOTNOTES: FootnoteEntry[] = [
  {
    id: 1,
    mood: "love",
    editionRef: "main",
    hex: "#191724",
    label: { zh: "注 [1] · 暮紫与光晕克制", en: "Note [1] · Plum Velvet & Halation" },
    verse: {
      zh: "“纯黑吸干纸气，微紫的暗底才留得住一盏台灯的温度。”",
      en: "“Pure black drains warmth from paper; a hint of plum holds the lamp’s glow.”",
    },
    note: {
      zh: "Rosé Pine Main 以 #191724 替代刺眼纯黑，配合 #e0def4 柔紫墨色，长时间深夜校稿依然眼部松弛。",
      en: "Rosé Pine Main replaces stark black with #191724 plum velvet and soft #e0def4 ink for calm late-night proofing.",
    },
  },
  {
    id: 2,
    mood: "pine",
    editionRef: "moon",
    hex: "#232136",
    label: { zh: "注 [2] · 靛夜 Moon 与松青", en: "Note [2] · Nocturnal Moon & Pine" },
    verse: {
      zh: "“午夜过后，窗外蓝雾升起，松针在月影里微抬半度明度。”",
      en: "“Past midnight, indigo mist lifts the pine boughs by half a breath of light.”",
    },
    note: {
      zh: "Moon（#232136）相比 Main 略提亮底色并偏冷靛，同时将松青调亮为 #3e8fb0、浅玫调暖为 #ea9a97。",
      en: "Moon (#232136) eases contrast slightly toward indigo dusk, brightening Pine to #3e8fb0 and Rose to #ea9a97.",
    },
  },
  {
    id: 3,
    mood: "gold",
    editionRef: "dawn",
    hex: "#faf4ed",
    label: { zh: "注 [3] · 晨纸 Dawn 与丝绒书带", en: "Note [3] · Dawn Parchment & Ribbons" },
    verse: {
      zh: "“好书的浅色页从不是冷白，而是未漂白亚麻纸上的晨光。”",
      en: "“A fine daylight page is never stark white, but unbleached linen catching dawn.”",
    },
    note: {
      zh: "Dawn 以 #faf4ed 暖羊皮纸为底、#575279 鸢尾墨书写正文，切换五色丝带犹如更换精装书签。",
      en: "Dawn sets unbleached #faf4ed paper beneath #575279 iris-slate ink, turning each accent into a bound silk ribbon.",
    },
  },
];

interface SalonNote {
  id: string;
  author: string;
  timestamp: string;
  tag: string;
  tone: RpnBadgeTone;
  body: { zh: string; en: string };
}

const INITIAL_NOTES: SalonNote[] = [
  {
    id: "n1",
    author: "Clara M.",
    timestamp: "21:14",
    tag: "DAWN",
    tone: "gold",
    body: {
      zh: "上午审读三千字译稿时切到 Dawn 羊皮纸底色，连看两小时竟然像翻阅独立诗集一样轻松。",
      en: "Switching to Dawn parchment for a morning 3,000-word translation felt as gentle as reading an indie chapbook.",
    },
  },
  {
    id: "n2",
    author: "Zhou Ran",
    timestamp: "22:08",
    tag: "PINE",
    tone: "pine",
    body: {
      zh: "把 Love 玫瑰红留给红批与引注番号，正文保持松青与柔墨，行间呼吸感一下子就出来了。",
      en: "Reserving Love strictly for rubric markers and citations lets the body copy settle into a quiet letterpress cadence.",
    },
  },
  {
    id: "n3",
    author: "Elena K.",
    timestamp: "23:42",
    tag: "MOON",
    tone: "iris",
    body: {
      zh: "雨夜开着 Moon #232136 校对 Neovim 主题，比纯深黑温和太多，斜体注释的层次尤其迷人。",
      en: "Proofing Neovim highlights in Moon #232136 during a rainy evening feels wonderfully plush — especially italic comments.",
    },
  },
];

export default function RosePineContentOrChat({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("iris");
  const [proofEdition, setProofEdition] = React.useState<RpnEditionId>("main");
  const [measure, setMeasure] = React.useState<"compact" | "airy">("airy");
  const [serifScale, setSerifScale] = React.useState<"standard" | "large">("standard");
  const [activeCitation, setActiveCitation] = React.useState<CitationId>(1);
  const [notes, setNotes] = React.useState<SalonNote[]>(INITIAL_NOTES);
  const [readerName, setReaderName] = React.useState("");
  const [draft, setDraft] = React.useState("");

  const edSpec = RPN_EDITION_SPECS[proofEdition];

  const handleCitationSelect = (id: CitationId) => {
    setActiveCitation(id);
    const fn = FOOTNOTES.find((f) => f.id === id);
    if (fn) {
      setProofEdition(fn.editionRef);
    }
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setNotes((prev) => [
      ...prev,
      {
        id: `n-${Date.now()}`,
        author: readerName.trim() || (isZh ? "沙龙读友" : "Salon Reader"),
        timestamp: `${hh}:${mm}`,
        tag: mood.toUpperCase(),
        tone: "accent",
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
  };

  const renderCitationButton = (id: CitationId) => {
    const isActive = activeCitation === id;
    return (
      <button
        type="button"
        onClick={() => handleCitationSelect(id)}
        aria-pressed={isActive}
        style={{ borderRadius: "var(--rpn-radius-pill)" }}
        className={[
          "rpn-mono rpn-transition mx-1 inline-flex cursor-pointer items-center border px-1.5 py-0.5 align-baseline text-[11px] font-semibold leading-none",
          isActive
            ? "border-[var(--rpn-accent-fill)] bg-[var(--rpn-accent-fill)] text-[var(--rpn-on-accent)]"
            : "border-[var(--rpn-accent)]/45 bg-[var(--rpn-accent-soft)] text-[var(--rpn-accent-text)] hover:border-[var(--rpn-accent)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
        ].join(" ")}
      >
        [{id}]
      </button>
    );
  };

  const proseSizeClass = serifScale === "large" ? "text-[16px]" : "text-[14.5px]";
  const proseMeasureClass =
    measure === "airy" ? "max-w-[64ch] leading-[1.9]" : "max-w-[54ch] leading-[1.6]";

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-6 sm:px-6 sm:py-8">
        {/* Top Reading Room Control Ribbon */}
        <header className="rpn-card flex flex-col gap-3.5 p-4 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <RpnBadge tone="accent">
              <RpnIcon icon={BookOpen} size="xs" />
              {isZh ? "苏荷随笔 · 第七卷" : "SOHO ESSAY · QUARTO 07"}
            </RpnBadge>
            <RpnBadge tone="rose">{isZh ? "精装慢读" : "SLOW READING"}</RpnBadge>
            <span className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
              {isZh ? "约 5 分钟读完" : "5 MIN READ"}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Measure Toggle */}
            <div
              role="group"
              aria-label={isZh ? "行宽与行距" : "Measure & leading"}
              style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
              className="inline-flex items-center gap-1 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-0.5"
            >
              <button
                type="button"
                aria-pressed={measure === "compact"}
                onClick={() => setMeasure("compact")}
                style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                className={[
                  "rpn-transition cursor-pointer px-2.5 py-1 text-xs font-medium",
                  measure === "compact"
                    ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)]"
                    : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
                ].join(" ")}
              >
                {isZh ? "紧凑" : "Compact"}
              </button>
              <button
                type="button"
                aria-pressed={measure === "airy"}
                onClick={() => setMeasure("airy")}
                style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                className={[
                  "rpn-transition cursor-pointer px-2.5 py-1 text-xs font-medium",
                  measure === "airy"
                    ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)]"
                    : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
                ].join(" ")}
              >
                {isZh ? "舒展" : "Airy"}
              </button>
            </div>

            {/* Serif Scale Toggle */}
            <div
              role="group"
              aria-label={isZh ? "正文字阶" : "Reading scale"}
              style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
              className="inline-flex items-center gap-1 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-0.5"
            >
              <RpnIcon icon={Type} size="xs" className="ml-1.5 text-[var(--rpn-ink-muted)]" />
              <button
                type="button"
                aria-pressed={serifScale === "standard"}
                onClick={() => setSerifScale("standard")}
                style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                className={[
                  "rpn-transition cursor-pointer px-2 py-1 text-xs font-medium",
                  serifScale === "standard"
                    ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)]"
                    : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
                ].join(" ")}
              >
                14.5px
              </button>
              <button
                type="button"
                aria-pressed={serifScale === "large"}
                onClick={() => setSerifScale("large")}
                style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                className={[
                  "rpn-transition cursor-pointer px-2 py-1 text-xs font-medium",
                  serifScale === "large"
                    ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)]"
                    : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
                ].join(" ")}
              >
                16px
              </button>
            </div>

            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
          </div>
        </header>

        {/* Main 12-Col Salon Layout: 7-Col Drop-Cap Essay + 5-Col Linked Marginalia & Salon */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <article className="rpn-card rpn-folio-frame min-w-0 space-y-6 p-6 sm:p-8 lg:col-span-7">
            {/* Essay Title & Ornamental Rule */}
            <div className="space-y-3 border-b border-[var(--rpn-rule)] pb-5">
              <div className="rpn-mono text-[11px] tracking-[0.16em] text-[var(--rpn-accent-text)] uppercase">
                {isZh ? "林素 撰 · 松风诗社秋季书房随笔" : "BY LIN SU · SOHO PINE AUTUMN NOTEBOOK"}
              </div>
              <h1 className="rpn-display text-2xl leading-[1.2] font-medium text-[var(--rpn-ink)] italic sm:text-4xl">
                {isZh
                  ? "天然松木与晨纸微光：为深夜慢写作裁制的静谧纸色"
                  : "Natural Pine & Dawn Paper: Cutting Quiet Surfaces for Slow Writing"}
              </h1>
              <p className="text-xs text-[var(--rpn-ink-muted)] italic">
                {isZh
                  ? "点击文中任意编号引注 [1] [2] [3]，即可联动高亮右侧眉批与三版纸样。"
                  : "Click any inline verse citation [1] [2] [3] to illuminate its marginalia footnote and proof plate."}
              </p>
            </div>

            {/* 3-Paragraph Literary Essay with Drop-Cap Opening & Interactive Citations */}
            <div
              className={`space-y-5 text-[var(--rpn-ink-sub)] ${proseSizeClass} ${proseMeasureClass}`}
            >
              <p className="rpn-drop-cap">
                {isZh ? (
                  <>
                    暮色落进苏荷阁楼时，真正让写作者静下心来的从来不是高饱和霓虹，而是一块带着微绒暖意的暮紫画布。Rosé
                    Pine
                    从未打算在第一眼截图里喧宾夺主，它用柔润的暗紫底色承托行文，将文字与代码的呼吸从屏幕眩光中彻底解放出来
                    {renderCitationButton(1)}
                    。当你连续校对两小时双语诗稿，视线依然像停留在旧书店的亚麻纸页上般安定。
                  </>
                ) : (
                  <>
                    When dusk settles over a Soho garret, what steadies a writer is never electric
                    neon, but a hushed plum-velvet sheet with the warmth of old linen. Rosé Pine was
                    never drafted to win a loud screenshot contest; it cradles prose and code inside
                    low-glare plum twilight so cadence emerges without halation
                    {renderCitationButton(1)}. Even after two hours of bilingual proofing, every
                    line rests lightly on the eye.
                  </>
                )}
              </p>

              <p>
                {isZh ? (
                  <>
                    若窗外升起午夜蓝雾，翻至 Moon
                    靛夜版便仿佛将黄铜台灯轻轻调亮半格。它保留了松青与鸢尾的柔和骨相，却让暗部边界更清晰，斜体注释如同铅笔在书页天头落下的轻描淡写
                    {renderCitationButton(2)}
                    。无论是调试 Neovim
                    语法树还是润色一首十四行诗，界面始终退后半步，把舞台留给思想本身。
                  </>
                ) : (
                  <>
                    Past midnight, slipping into the Moon edition feels like turning a brass desk
                    lamp up by half a notch. Its indigo depth lifts quiet boundaries around split
                    buffers while italic comments read like soft graphite annotations along an uncut
                    margin
                    {renderCitationButton(2)}. Whether trimming Neovim highlights or revising a
                    stanza, the chrome steps back so thought occupies the foreground.
                  </>
                )}
              </p>

              {/* Embedded Live Tri-Edition Epigraph Plate mid-essay */}
              <div className="my-2 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rpn-mono text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                    {isZh ? "插页诗笺 · 实时试纸" : "TIP-IN VERSE PLATE · LIVE PAPER"}
                  </span>
                  <RpnEditionRibbon
                    value={proofEdition}
                    onChange={setProofEdition}
                    locale={locale}
                    showHex={false}
                  />
                </div>

                <RpnFolioFrame
                  edition={proofEdition}
                  folioStamp={`PLATE · ${edSpec.monogram} (${edSpec.base.toUpperCase()})`}
                  ribbonMood={mood}
                >
                  <blockquote className="flex items-start gap-3">
                    <RpnIcon
                      icon={Quote}
                      size="md"
                      className="mt-0.5 text-[var(--rpn-ed-rose-text)]"
                    />
                    <div className="min-w-0 space-y-1.5">
                      <p
                        style={{ color: "var(--rpn-ed-ink)" }}
                        className="rpn-display text-base leading-relaxed font-medium italic"
                      >
                        {isZh
                          ? "“当界面停止用霓虹争夺视线，松针的气息与句读的停顿才真正浮现。”"
                          : "“Once the chrome stops shouting in neon, the scent of pine and the cadence of prose finally surface.”"}
                      </p>
                      <footer
                        style={{ color: "var(--rpn-ed-ink-muted)" }}
                        className="rpn-mono text-[11px]"
                      >
                        — Soho Pine Notebook · {edSpec.monogram} · {edSpec.text} on {edSpec.base}
                      </footer>
                    </div>
                  </blockquote>
                </RpnFolioFrame>
              </div>

              <p>
                {isZh ? (
                  <>
                    而当清晨第一缕阳光斜照书桌，只需轻翻至 Dawn
                    晨纸版，整张工作台即刻化作未漂白的温暖羊皮纸。玫瑰红、松青、海沫、暖金与鸢尾五色丝带随心切换，就像给精装笔记本换上一枚新的丝绒书签
                    {renderCitationButton(3)}
                    ——白天读随笔、夜晚写样式，在截然不同的光线里始终拥有同一份从容气息。
                  </>
                ) : (
                  <>
                    When morning light reaches the table, flipping to Dawn transforms the desk into
                    unbleached cream parchment inked in muted iris-slate. Sliding between Love,
                    Pine, Foam, Gold, and Iris feels just like tucking a fresh silk bookmark into a
                    hand-sewn notebook
                    {renderCitationButton(3)}— daylight essays and midnight stylesheets bound inside
                    one unhurried voice.
                  </>
                )}
              </p>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rpn-rule)] pt-4">
              <span className="rpn-mono flex items-center gap-1.5 text-xs text-[var(--rpn-ink-muted)]">
                <RpnIcon icon={Feather} size="xs" className="text-[var(--rpn-accent-text)]" />
                {isZh
                  ? `当前聚焦引注 [${activeCitation}] · 丝带：${mood.toUpperCase()}`
                  : `Focused citation [${activeCitation}] · Silk: ${mood.toUpperCase()}`}
              </span>
              <span className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">
                SOHO PINE PRESS · AUTUMN
              </span>
            </footer>
          </article>

          {/* Right Rail: Linked Marginalia Footnotes + Live Appendable Reader Salon */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            {/* 1. Linked Marginalia Footnotes */}
            <section className="rpn-card space-y-3.5 p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rpn-rule)] pb-3">
                <div className="flex items-center gap-2">
                  <RpnIcon icon={Bookmark} size="sm" className="text-[var(--rpn-accent-text)]" />
                  <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)] italic">
                    {isZh ? "联动诗句眉批" : "Linked Marginalia Footnotes"}
                  </h2>
                </div>
                <RpnBadge tone="gold">[{activeCitation}] / 3</RpnBadge>
              </div>

              <div className="space-y-2.5">
                {FOOTNOTES.map((fn) => {
                  const isActive = activeCitation === fn.id;
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => handleCitationSelect(fn.id)}
                      aria-pressed={isActive}
                      style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                      className={[
                        "rpn-transition block w-full cursor-pointer border p-3.5 text-left",
                        isActive
                          ? "border-[var(--rpn-accent)] bg-[var(--rpn-accent-soft)] ring-1 ring-[var(--rpn-accent)]/35"
                          : "border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] hover:border-[var(--rpn-rule-strong)]",
                        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
                      ].join(" ")}
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="rpn-mono text-xs font-semibold text-[var(--rpn-accent-text)]">
                          {isZh ? fn.label.zh : fn.label.en}
                        </span>
                        <RpnBadge tone={fn.mood}>{fn.hex}</RpnBadge>
                      </div>
                      <p className="rpn-display mt-2 text-xs text-[var(--rpn-ink)] italic">
                        {isZh ? fn.verse.zh : fn.verse.en}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                        {isZh ? fn.note.zh : fn.note.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 2. Live Appendable Reader Salon */}
            <section className="rpn-card flex min-w-0 flex-col space-y-4 p-5">
              <div className="flex items-center justify-between gap-2 border-b border-[var(--rpn-rule)] pb-3">
                <div className="flex items-center gap-2">
                  <RpnIcon
                    icon={MessageSquare}
                    size="sm"
                    className="text-[var(--rpn-accent-text)]"
                  />
                  <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)] italic">
                    {isZh ? "读者沙龙来笺" : "Reader Salon Notes"}
                  </h2>
                </div>
                <RpnBadge tone="iris">{notes.length}</RpnBadge>
              </div>

              <div className="max-h-72 space-y-2.5 overflow-y-auto pr-0.5">
                {notes.map((n) => (
                  <div key={n.id} className="rpn-panel-deep rpn-velvet-rise space-y-1.5 p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex min-w-0 items-center gap-2">
                        <span className="truncate text-xs font-semibold text-[var(--rpn-ink)]">
                          {n.author}
                        </span>
                        <span className="rpn-mono text-[10px] text-[var(--rpn-ink-muted)]">
                          {n.timestamp}
                        </span>
                      </div>
                      <RpnBadge tone={n.tone}>{n.tag}</RpnBadge>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                      {isZh ? n.body.zh : n.body.en}
                    </p>
                  </div>
                ))}
              </div>

              <form
                onSubmit={handleAddNote}
                className="space-y-2.5 border-t border-[var(--rpn-rule)] pt-4"
              >
                <RpnInput
                  label={isZh ? "署名（选填）" : "Reader Signature (Optional)"}
                  placeholder={isZh ? "如：沈秋 / Autumn Reader" : "e.g. Autumn Reader"}
                  value={readerName}
                  onChange={(e) => setReaderName(e.target.value)}
                />
                <RpnInput
                  label={isZh ? "写下一句沙龙眉批" : "Compose Salon Marginalia"}
                  placeholder={
                    isZh
                      ? "记录你对这段配色、行距或诗笺的感受..."
                      : "Share a reflection for the press salon..."
                  }
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                />
                <RpnButton type="submit" variant="accent" className="w-full">
                  <RpnIcon icon={Send} size="xs" />
                  {isZh ? "贴入沙龙眉批" : "Post to Reader Salon"}
                </RpnButton>
              </form>
            </section>
          </aside>
        </div>
      </div>
    </div>
  );
}
