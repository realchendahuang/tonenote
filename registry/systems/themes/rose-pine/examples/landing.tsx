import { Bookmark, BookOpen, Compass, Feather, Flower2, Sparkles } from "lucide-react";
import * as React from "react";
import {
  RPN_EDITION_SPECS,
  RPN_PIGMENT_SPECS,
  RpnAtelierMark,
  RpnBadge,
  RpnCssWindow,
  RpnEditionRibbon,
  RpnFolioFrame,
  RpnIcon,
  RpnMoodPicker,
  RpnSilkBookmark,
  rpnMoodClass,
  type RpnCssLine,
  type RpnEditionId,
  type RpnLocale,
  type RpnMoodId,
} from "../primitives";

interface StanzaEntry {
  id: RpnMoodId;
  roman: string;
  ribbonLabel: { zh: string; en: string };
  title: { zh: string; en: string };
  lines: { zh: string[]; en: string[] };
  cssComment: string;
  edColorVar: string;
  edTextVar: string;
}

const STANZAS: StanzaEntry[] = [
  {
    id: "love",
    roman: "I",
    ribbonLabel: { zh: "玫瑰", en: "Love" },
    title: { zh: "暮紫窗台与玫瑰红批", en: "Nocturne in Plum & Crimson Ink" },
    lines: {
      zh: ["暮紫铺开一页未干的诗笺，", "玫瑰红只在句读尽头轻点微澜。"],
      en: [
        "Twilight plum unfolds an uncut folio sheet,",
        "where muted rose marks only the pulse of a pause.",
      ],
    },
    cssComment: "/* I. Love — rubric ink & active silk ribbon */",
    edColorVar: "var(--rpn-ed-love)",
    edTextVar: "var(--rpn-ed-love-text)",
  },
  {
    id: "pine",
    roman: "II",
    ribbonLabel: { zh: "松青", en: "Pine" },
    title: { zh: "雨后松针的静谧骨架", en: "Evergreen Pine After Soho Rain" },
    lines: {
      zh: ["松青替长夜收束每一道语法筋骨，", "让代码像林间小径般沉静可循。"],
      en: [
        "Deep pine anchors every keyword and timbered margin,",
        "guiding late-night code like rain-washed cedar paths.",
      ],
    },
    cssComment: "/* II. Pine — structural keywords & calm links */",
    edColorVar: "var(--rpn-ed-pine)",
    edTextVar: "var(--rpn-ed-pine-text)",
  },
  {
    id: "foam",
    roman: "III",
    ribbonLabel: { zh: "浪沫", en: "Foam" },
    title: { zh: "薄雾海沫与清泉行间", en: "Mist Foam Between Quiet Columns" },
    lines: {
      zh: ["海沫掠过变量名与晨雾微光，", "在纸页呼吸处留下一寸清透。"],
      en: [
        "Sea-mist foam brushes custom properties in hush,",
        "leaving clear breath between italic verse and tokens.",
      ],
    },
    cssComment: "/* III. Foam — CSS properties & tranquil highlights */",
    edColorVar: "var(--rpn-ed-foam)",
    edTextVar: "var(--rpn-ed-foam-text)",
  },
  {
    id: "gold",
    roman: "IV",
    ribbonLabel: { zh: "暖金", en: "Gold" },
    title: { zh: "烛火暖金与晨光羊皮纸", en: "Candlelit Gold on Dawn Parchment" },
    lines: {
      zh: ["暖金照亮每一串引文与手稿日期，", "仿佛书坊黄铜台灯下的旧纸余温。"],
      en: [
        "Ochre gold warms quoted strings and colophon dates,",
        "soft as a brass reading lamp over linen pages.",
      ],
    },
    cssComment: "/* IV. Gold — quoted prose strings & folio stamps */",
    edColorVar: "var(--rpn-ed-gold)",
    edTextVar: "var(--rpn-ed-gold-text)",
  },
  {
    id: "iris",
    roman: "V",
    ribbonLabel: { zh: "鸢尾", en: "Iris" },
    title: { zh: "鸢尾紫影与装帧线脚", en: "Iris Shadows Along Sewn Bindings" },
    lines: {
      zh: ["鸢尾沿着装帧丝线缓缓舒展，", "把主调与章节眉题编进同一声韵。"],
      en: [
        "Soft iris traces the linen thread of each signature,",
        "binding selectors and chapter titles into one voice.",
      ],
    },
    cssComment: "/* V. Iris — editorial kickers & stylesheet selectors */",
    edColorVar: "var(--rpn-ed-iris)",
    edTextVar: "var(--rpn-ed-iris-text)",
  },
];

export default function RosePineLanding({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [edition, setEdition] = React.useState<RpnEditionId>("main");
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [roseInspect, setRoseInspect] = React.useState(false);

  const edSpec = RPN_EDITION_SPECS[edition];
  const activeStanza = STANZAS.find((s) => s.id === mood) ?? STANZAS[0];

  const handleSelectPigment = (id: "love" | "pine" | "foam" | "gold" | "iris" | "rose") => {
    if (id === "rose") {
      setRoseInspect((prev) => !prev);
      return;
    }
    setRoseInspect(false);
    setMood(id);
  };

  const GALLEY_CSS: RpnCssLine[] = [
    { tokens: [{ text: activeStanza.cssComment, tone: "muted" }] },
    {
      tokens: [
        { text: `@edition "${edSpec.monogram.toLowerCase()}"`, tone: "iris" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  --base", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.base, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --surface", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.surface, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --overlay", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.overlay, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --text", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.text, tone: "rose" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: `  --${mood}`, tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec[mood], tone: "accent" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --rose-epigraph", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.rose, tone: "rose" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --pine-margin", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.pine, tone: "pine" },
        { text: ";", tone: "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  const EDITION_LADDER = [
    { key: "Base", hex: edSpec.base },
    { key: "Surface", hex: edSpec.surface },
    { key: "Overlay", hex: edSpec.overlay },
    { key: "Muted", hex: edSpec.muted },
    { key: "Subtle", hex: edSpec.subtle },
    { key: "Text", hex: edSpec.text },
  ];

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        {/* 1. Centered Soho Literary Broadsheet Masthead */}
        <header className="rpn-card rpn-folio-frame overflow-hidden px-5 py-6 sm:px-8 sm:py-8">
          {/* Top Dateline Strip */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--rpn-rule)] pb-3">
            <span className="rpn-mono text-[10.5px] tracking-[0.16em] text-[var(--rpn-ink-muted)] uppercase">
              {isZh ? "松风诗社大报 · 第 052 刊" : "SOHO PINE PRESS · FOLIO NO. 052"}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <RpnBadge tone="accent">{isZh ? "精装三版" : "TRI-EDITION"}</RpnBadge>
              <span className="rpn-mono text-[10.5px] tracking-[0.14em] text-[var(--rpn-ink-muted)] uppercase">
                {isZh ? "暮紫 · 靛夜 · 晨纸" : "MAIN · MOON · DAWN"}
              </span>
            </div>
          </div>

          {/* Centered Emblem, Hairlines & Fraunces Italic Masthead */}
          <div className="mx-auto max-w-3xl space-y-4 py-6 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="h-px w-12 bg-[var(--rpn-rule-strong)] sm:w-20" aria-hidden="true" />
              <RpnAtelierMark className="h-10 w-10 shrink-0" />
              <span className="h-px w-12 bg-[var(--rpn-rule-strong)] sm:w-20" aria-hidden="true" />
            </div>

            <div className="rpn-mono text-[11px] tracking-[0.22em] text-[var(--rpn-accent-text)] uppercase">
              {isZh
                ? "SOHO INDEPENDENT LITERARY PRESS · 独立文人排印书坊"
                : "SOHO INDEPENDENT LITERARY PRESS & POETRY BROADSHEET"}
            </div>

            <h1 className="rpn-display text-3xl leading-[1.14] font-medium text-[var(--rpn-ink)] italic sm:text-5xl">
              {isZh
                ? "天然松针、丝绒暮紫与苏荷晨纸"
                : "All natural pine, faux fur, and a bit of Soho vibes."}
            </h1>

            <p className="mx-auto max-w-[60ch] text-sm leading-relaxed text-[var(--rpn-ink-sub)]">
              {isZh
                ? "一册写给深夜译者、诗人与代码排印师的静谧大报：在 Main 暮紫、Moon 靛夜与 Dawn 晨纸三套官方底色间自由翻页，轻拉五色丝绒书带，让长诗与样式表共用同一缕柔和气息。"
                : "A quiet broadsheet bound for late-night translators, poets, and stylesheet artisans. Flip live galley proofs across Main twilight, Moon indigo, and Dawn parchment while sliding five silk-ribbon inks across every stanza."}
            </p>
          </div>

          {/* Ornamental Hairline + Live Edition Ribbon & Silk Mood Switcher */}
          <div className="flex flex-col items-center justify-between gap-3.5 border-t border-[var(--rpn-rule)] pt-4 lg:flex-row">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rpn-mono text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                {isZh ? "三版画布" : "Edition"}
              </span>
              <RpnEditionRibbon value={edition} onChange={setEdition} locale={locale} />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="rpn-mono text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                {isZh ? "丝绒书带" : "Silk Ribbon"}
              </span>
              <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
            </div>
          </div>
        </header>

        {/* 2. Full-Width Live Dual-Column Poetry & Stylesheet Galley Proof */}
        <RpnFolioFrame
          edition={edition}
          folioStamp={
            isZh
              ? `实时校样画布 · ${edSpec.label.zh} (${edSpec.base.toUpperCase()})`
              : `LIVE GALLEY PROOF · ROSÉ PINE ${edSpec.monogram} (${edSpec.base.toUpperCase()})`
          }
          colophon={isZh ? edSpec.atmosphere.zh : edSpec.atmosphere.en}
          ribbonMood={mood}
        >
          <div className="space-y-5">
            {/* Interactive Silk-Ribbon Bookmark Strip pinned above the two folios */}
            <div
              style={{ borderColor: "var(--rpn-ed-rule)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-b pb-3.5"
            >
              <div className="flex items-center gap-2">
                <RpnIcon icon={Bookmark} size="xs" className="text-[var(--rpn-ed-rose-text)]" />
                <span
                  style={{ color: "var(--rpn-ed-ink-sub)" }}
                  className="rpn-mono text-[11px] tracking-[0.12em] uppercase"
                >
                  {isZh
                    ? "点击丝带跳转诗节并联动样式"
                    : "Select a silk bookmark to focus stanza & tokens"}
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {STANZAS.map((st) => (
                  <RpnSilkBookmark
                    key={st.id}
                    mood={st.id}
                    roman={st.roman}
                    label={isZh ? st.ribbonLabel.zh : st.ribbonLabel.en}
                    active={mood === st.id}
                    inEditionCanvas
                    onClick={() => setMood(st.id)}
                  />
                ))}
              </div>
            </div>

            {/* Dual-Column Galley Proof: Left Poetry Folio + Right Live Stylesheet Folio */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Left Folio: Fraunces Literary Verse Stanzas */}
              <section className="min-w-0 space-y-3 lg:col-span-7">
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ color: "var(--rpn-ed-ink-muted)" }}
                    className="rpn-mono text-[10.5px] tracking-[0.14em] uppercase"
                  >
                    {isZh ? "左笺 · 书坊诗选" : "FOLIO RECTO · VERSE GALLEY"}
                  </span>
                  <span
                    style={{ color: activeStanza.edTextVar }}
                    className="rpn-mono text-[11px] font-medium"
                  >
                    {activeStanza.roman}.{" "}
                    {isZh ? activeStanza.ribbonLabel.zh : activeStanza.ribbonLabel.en}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {STANZAS.map((st) => {
                    const isFocused = st.id === mood;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => setMood(st.id)}
                        style={{
                          backgroundColor: isFocused ? "var(--rpn-ed-surface)" : "var(--rpn-ed-bg)",
                          borderColor: isFocused ? st.edColorVar : "var(--rpn-ed-rule)",
                          borderRadius: "var(--rpn-radius-ctrl)",
                        }}
                        className={[
                          "rpn-transition group relative block w-full cursor-pointer border p-4 text-left",
                          isFocused ? "shadow-sm" : "opacity-80 hover:opacity-100",
                          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
                        ].join(" ")}
                      >
                        <span
                          aria-hidden="true"
                          style={{ backgroundColor: st.edColorVar }}
                          className={[
                            "rpn-transition absolute top-3 bottom-3 left-0 w-1 rounded-r-full",
                            isFocused ? "opacity-100" : "opacity-35 group-hover:opacity-75",
                          ].join(" ")}
                        />
                        <div className="flex flex-wrap items-baseline justify-between gap-2 pl-2">
                          <div className="flex items-baseline gap-2">
                            <span
                              style={{ color: st.edTextVar }}
                              className="rpn-mono text-xs font-semibold"
                            >
                              {st.roman}.
                            </span>
                            <h2
                              style={{ color: "var(--rpn-ed-ink)" }}
                              className="rpn-display text-base font-medium italic"
                            >
                              {isZh ? st.title.zh : st.title.en}
                            </h2>
                          </div>
                          <span
                            style={{ color: "var(--rpn-ed-ink-muted)" }}
                            className="rpn-mono text-[10.5px]"
                          >
                            {edSpec[st.id]}
                          </span>
                        </div>
                        <div
                          style={{ color: "var(--rpn-ed-ink-sub)" }}
                          className="rpn-display mt-2 space-y-0.5 pl-2 text-sm leading-relaxed italic"
                        >
                          {(isZh ? st.lines.zh : st.lines.en).map((line, i) => (
                            <p key={i}>{line}</p>
                          ))}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* Right Folio: Live Matching CSS Variables & Surface Ladder */}
              <aside className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-5">
                <div className="min-w-0 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: "var(--rpn-ed-ink-muted)" }}
                      className="rpn-mono text-[10.5px] tracking-[0.14em] uppercase"
                    >
                      {isZh ? "右笺 · 实时样式校样" : "FOLIO VERSO · LIVE TOKENS"}
                    </span>
                    <span
                      style={{ color: "var(--rpn-ed-foam-text)" }}
                      className="rpn-mono text-[10.5px]"
                    >
                      {edSpec.monogram} × {mood.toUpperCase()}
                    </span>
                  </div>

                  <RpnCssWindow
                    filename={`rose-pine-${edition}.css`}
                    tag={`${edSpec.monogram} PROOF`}
                    lines={GALLEY_CSS}
                    edition={edition}
                    moodForEdition={mood}
                  />

                  {/* Live Edition Surface & Ink Ladder */}
                  <div
                    style={{
                      backgroundColor: "var(--rpn-ed-surface)",
                      borderColor: "var(--rpn-ed-rule)",
                      borderRadius: "var(--rpn-radius-card)",
                    }}
                    className="space-y-3 border p-4"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        style={{ color: "var(--rpn-ed-ink)" }}
                        className="rpn-display text-sm font-medium italic"
                      >
                        {isZh
                          ? `${edSpec.label.zh} 纸阶与墨色`
                          : `${edSpec.monogram} Surface & Ink Ladder`}
                      </span>
                      <span
                        style={{ color: "var(--rpn-ed-ink-muted)" }}
                        className="rpn-mono text-[10px]"
                      >
                        6 TIERS
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {EDITION_LADDER.map((tier) => (
                        <div
                          key={tier.key}
                          style={{
                            backgroundColor: "var(--rpn-ed-overlay)",
                            borderColor: "var(--rpn-ed-rule)",
                            borderRadius: "var(--rpn-radius-ctrl)",
                          }}
                          className="min-w-0 border p-2"
                        >
                          <div
                            style={{
                              backgroundColor: tier.hex,
                              borderColor: "var(--rpn-ed-rule)",
                            }}
                            className="h-5 w-full rounded-[4px] border"
                          />
                          <div
                            style={{ color: "var(--rpn-ed-ink)" }}
                            className="mt-1.5 truncate text-[11px] font-medium"
                          >
                            {tier.key}
                          </div>
                          <div
                            style={{ color: "var(--rpn-ed-ink-muted)" }}
                            className="rpn-mono truncate text-[10px]"
                          >
                            {tier.hex}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Rose Epigraph Note inside Live Canvas */}
                <div
                  style={{
                    backgroundColor: "var(--rpn-ed-overlay)",
                    borderColor: roseInspect ? "var(--rpn-ed-rose)" : "var(--rpn-ed-rule)",
                    borderRadius: "var(--rpn-radius-ctrl)",
                  }}
                  className="flex items-start gap-2.5 border p-3.5"
                >
                  <RpnIcon
                    icon={Flower2}
                    size="sm"
                    className="mt-0.5 text-[var(--rpn-ed-rose-text)]"
                  />
                  <div className="min-w-0 space-y-0.5">
                    <div
                      style={{ color: "var(--rpn-ed-rose-text)" }}
                      className="rpn-mono text-[10.5px] font-semibold tracking-[0.1em] uppercase"
                    >
                      {isZh
                        ? `浅玫润饰 · Rose (${edSpec.rose})`
                        : `Dusty Rose Flourish · ${edSpec.rose}`}
                    </div>
                    <p
                      style={{ color: "var(--rpn-ed-ink-sub)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh
                        ? "Main 使用 #ebbcba、Moon 转为柔和珊瑚玫 #ea9a97、Dawn 沉入暖陶玫 #d7827e，专用于卷首题词与函数名点缀。"
                        : "Shifts gently from Main #ebbcba to coral-tinged Moon #ea9a97 and terracotta Dawn #d7827e for epigraphs and functions."}
                    </p>
                  </div>
                </div>
              </aside>
            </div>
          </div>
        </RpnFolioFrame>

        {/* 3. Poetic 6-Pigment Specimen Shelf (Main / Moon / Dawn Hex Triptychs) */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[var(--rpn-rule)] pb-3">
            <div className="space-y-1">
              <div className="rpn-mono flex items-center gap-2 text-[11px] tracking-[0.14em] text-[var(--rpn-accent-text)] uppercase">
                <RpnIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "六色颜料标本架" : "SIX-PIGMENT SPECIMEN SHELF"}</span>
              </div>
              <h2 className="rpn-display text-2xl font-medium text-[var(--rpn-ink)] italic">
                {isZh
                  ? "每一味低饱和颜料，在三版纸色中各有呼吸"
                  : "Six muted botanical pigments across Main, Moon, and Dawn"}
              </h2>
            </div>
            <span className="rpn-mono text-xs text-[var(--rpn-ink-muted)]">
              {isZh ? "点击任意色票卡即切换丝带主调" : "Click any swatch card to shift silk mood"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {RPN_PIGMENT_SPECS.map((pig) => {
              const isSelected = pig.id === "rose" ? roseInspect : mood === pig.id;
              return (
                <button
                  key={pig.id}
                  type="button"
                  onClick={() => handleSelectPigment(pig.id)}
                  aria-pressed={isSelected}
                  className={[
                    "rpn-card rpn-transition group min-w-0 cursor-pointer space-y-3 p-4 text-left",
                    isSelected
                      ? "border-[var(--rpn-accent)] ring-1 ring-[var(--rpn-accent)]/40"
                      : "hover:border-[var(--rpn-rule-strong)]",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="rpn-display truncate text-base font-medium text-[var(--rpn-ink)] italic">
                        {isZh ? pig.zh : pig.en}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[var(--rpn-ink-muted)]">
                        {isZh ? pig.poeticNote.zh : pig.poeticNote.en}
                      </p>
                    </div>
                    <RpnBadge tone={pig.id}>
                      {isSelected
                        ? isZh
                          ? "当前"
                          : "ACTIVE"
                        : pig.id === "rose"
                          ? "EPIGRAPH"
                          : pig.id.toUpperCase()}
                    </RpnBadge>
                  </div>

                  {/* Main / Moon / Dawn Hex Triptych */}
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { ed: "Main", cssVar: pig.mainVar, hex: pig.mainHex },
                      { ed: "Moon", cssVar: pig.moonVar, hex: pig.moonHex },
                      { ed: "Dawn", cssVar: pig.dawnVar, hex: pig.dawnHex },
                    ].map((cell) => (
                      <div
                        key={cell.ed}
                        style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                        className="min-w-0 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-2"
                      >
                        <div
                          style={{ backgroundColor: `var(${cell.cssVar})` }}
                          className="h-6 w-full rounded-[5px] border border-[var(--rpn-rule-strong)]/40"
                        />
                        <div className="rpn-mono mt-1.5 text-[10px] font-semibold text-[var(--rpn-ink-sub)]">
                          {cell.ed}
                        </div>
                        <div className="rpn-mono truncate text-[10px] text-[var(--rpn-ink-muted)]">
                          {cell.hex}
                        </div>
                      </div>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 4. Independent Press Colophon Strip */}
        <footer className="rpn-card rpn-folio-frame p-5">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="min-w-0 space-y-1">
              <div className="rpn-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[var(--rpn-accent-text)] uppercase">
                <RpnIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "刊印书跋" : "COLOPHON"}</span>
              </div>
              <div className="rpn-display text-sm font-medium text-[var(--rpn-ink)] italic">
                {isZh ? "松风诗社 · 苏荷独立书坊" : "Soho Pine Press"}
              </div>
              <p className="text-xs text-[var(--rpn-ink-muted)]">
                {isZh ? "手工缝线三版季刊 · MIT 开放印本" : "Three-edition quarto · MIT Open Press"}
              </p>
            </div>

            <div className="min-w-0 space-y-1">
              <div className="rpn-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                <RpnIcon icon={Feather} size="xs" />
                <span>{isZh ? "字体排印" : "TYPOGRAPHY"}</span>
              </div>
              <div className="rpn-display text-sm font-medium text-[var(--rpn-ink)] italic">
                Fraunces · DM Sans
              </div>
              <p className="rpn-mono text-xs text-[var(--rpn-ink-muted)]">
                JetBrains Mono · 1.55px
              </p>
            </div>

            <div className="min-w-0 space-y-1">
              <div className="rpn-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                <RpnIcon icon={Compass} size="xs" />
                <span>{isZh ? "三版基底" : "THREE EDITIONS"}</span>
              </div>
              <div className="rpn-mono text-xs font-medium text-[var(--rpn-ink)]">
                #191724 · #232136 · #faf4ed
              </div>
              <p className="text-xs text-[var(--rpn-ink-muted)]">
                {isZh ? "Main 暮紫 · Moon 靛夜 · Dawn 晨纸" : "Main · Moon · Dawn"}
              </p>
            </div>

            <div className="min-w-0 space-y-1">
              <div className="rpn-mono flex items-center gap-1.5 text-[10.5px] tracking-[0.12em] text-[var(--rpn-ink-muted)] uppercase">
                <RpnIcon icon={Bookmark} size="xs" />
                <span>{isZh ? "当前装帧状态" : "ACTIVE PROOF"}</span>
              </div>
              <div className="rpn-display text-sm font-medium text-[var(--rpn-accent-text)] italic">
                {edSpec.monogram} · {mood.toUpperCase()}
              </div>
              <p className="text-xs text-[var(--rpn-ink-muted)]">
                {isZh ? "12px 柔绒裁切 · 双细线书框" : "12px plush trim · double-hairline frame"}
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
