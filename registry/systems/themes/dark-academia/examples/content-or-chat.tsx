import {
  BookOpen,
  Columns2,
  Feather,
  LampDesk,
  Plus,
  Quote,
  ScrollText,
  Sparkles,
} from "lucide-react";
import * as React from "react";
import {
  AcademiaBadge,
  AcademiaButton,
  AcademiaFootnoteRef,
  AcademiaIcon,
  AcademiaOrnamentalRule,
} from "../primitives";

type ReadingLocale = "zh" | "en";

interface FootnoteEntry {
  id: number;
  code: string;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
  source: string;
}

const FOOTNOTES: FootnoteEntry[] = [
  {
    id: 1,
    code: "MS. 408.B · fol. 14r",
    title: { zh: "子午线校准与黄铜刻线", en: "Meridian Calibration & Brass Rulings" },
    body: {
      zh: "十六世纪帕多瓦工坊常在冬季恒温室内镌刻星盘子午圈，以防金属热胀冷缩造成一度以上的赤纬误差。",
      en: "Sixteenth-century Paduan workshops engraved meridian rings in winter rooms to avoid thermal expansion errors exceeding one degree.",
    },
    source: "Cassiodorus, De Astrolabio (1642), Lib. II, cap. 4.",
  },
  {
    id: 2,
    code: "MS. 219.F · fol. 68v",
    title: { zh: "铁胆墨水与橡树虫瘿配比", en: "Iron-Gall Ink & Oak Gall Chemistry" },
    body: {
      zh: "标准大学抄本墨水由阿勒颇橡树虫瘿、绿矾与阿拉伯树胶慢浸十四日而成；初落纸呈灰蓝，氧化数日后转入深邃乌黑。",
      en: "Collegiate scriptoria steeped crushed oak galls, ferrous sulfate, and gum arabic for fourteen days; pale slate on the nib, it oxidizes to permanent sepia-black.",
    },
    source: "Heidelberg, Scriptoria Monastica (1789), p. 68.",
  },
  {
    id: 3,
    code: "MS. 219.F · fol. 102r",
    title: { zh: "页边三比二黄金留白律", en: "Three-to-Two Margin Proportion Law" },
    body: {
      zh: "古典善本外侧空白常宽于内侧装订缝近一倍，不仅便于手指持卷免污正文，更为后世学者预留书写拉丁边注与校勘记的舞台。",
      en: "Outer margins were deliberately cast nearly twice the inner gutter—protecting inked text from thumbs while reserving room for generations of scholia.",
    },
    source: "Codex Aurelianus, Canon Typographicus § IX.",
  },
  {
    id: 4,
    code: "MS. 109.E · p. 41",
    title: { zh: "北向尖拱天窗与无眩漫射光", en: "North Lancet Glazing & Diffused Daylight" },
    body: {
      zh: "传统石造书库多将高窗朝向正北，避免直射阳光令朱墨褪色或使羊皮卷脆裂；入夜则以猎人松绿灯罩压低眩光。",
      en: "Stone reading rooms oriented tall lancet glazing due north to spare rubricated leaves from direct sun, relying after dusk on hunter-pine glass shades.",
    },
    source: "Aldridge, Conservation Ledger (1848), p. 41.",
  },
];

interface ReaderNote {
  id: string;
  folioRef: string;
  author: string | { zh: string; en: string };
  text: string | { zh: string; en: string };
}

export default function DarkAcademiaContent({ locale = "zh" }: { locale?: ReadingLocale }) {
  const isZh = locale === "zh";
  const [activeNoteId, setActiveNoteId] = React.useState<number>(1);
  const [showMarginRail, setShowMarginRail] = React.useState(true);
  const [draftNote, setDraftNote] = React.useState("");
  const [readerNotes, setReaderNotes] = React.useState<ReaderNote[]>([
    {
      id: "rn-1",
      folioRef: "FOL. 14r",
      author: { zh: "林深 · 馆藏研究员", en: "H. Mercer · Visiting Fellow" },
      text: {
        zh: "核对 MS. 603.D 齿轮算表后确认，此处赤纬差值与 1642 年帕多瓦冬至观测记录完全吻合。",
        en: "Cross-checked with MS. 603.D gear tables: the winter solstice declination matches the 1642 Padua observation.",
      },
    },
  ]);

  const activeFootnote = FOOTNOTES.find((f) => f.id === activeNoteId) ?? FOOTNOTES[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftNote.trim();
    if (!cleaned) return;
    setReaderNotes((prev) => [
      {
        id: `rn-${Date.now()}`,
        folioRef: activeFootnote.code.split("·")[1]?.trim() ?? "FOL. 19v",
        author: isZh ? "当前阅览席 · CARREL XIV" : "Current Desk · CARREL XIV",
        text: cleaned,
      },
      ...prev,
    ]);
    setDraftNote("");
  };

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Reading Room Header Bar */}
        <header className="mb-10">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <AcademiaBadge tone="oxblood">
                <AcademiaIcon icon={ScrollText} size="xs" />
                <span>MS. 408.B · FOL. 14r–19v</span>
              </AcademiaBadge>
              <AcademiaBadge tone="pine">
                <AcademiaIcon icon={LampDesk} size="xs" />
                <span>
                  {isZh ? "手稿阅览室 · 席位 XIV" : "MANUSCRIPT READING ROOM · CARREL XIV"}
                </span>
              </AcademiaBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AcademiaButton
                size="sm"
                variant={showMarginRail ? "brass" : "vellum"}
                onClick={() => setShowMarginRail((v) => !v)}
              >
                <AcademiaIcon icon={Columns2} size="xs" />
                <span>
                  {showMarginRail
                    ? isZh
                      ? "双栏边注模式"
                      : "Margin Rail On"
                    : isZh
                      ? "纯单栏静读"
                      : "Focused Folio"}
                </span>
              </AcademiaButton>
            </div>
          </div>

          <AcademiaOrnamentalRule numeral="LIBER IV · DE MARGINALIA" />
        </header>

        {/* Reading Canvas + Linked Margin Footnotes Rail */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Primary Treatise Folio */}
          <article
            style={{
              borderColor: "var(--aca-rule-strong)",
              backgroundColor: "var(--aca-bg-elevated)",
              borderRadius: "var(--aca-radius-card)",
            }}
            className={[
              "min-w-0 border p-6 sm:p-10",
              showMarginRail ? "lg:col-span-8" : "lg:col-span-10 lg:col-start-2",
            ].join(" ")}
          >
            <div className="mb-6 flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--aca-ink-muted)]">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh
                  ? "第四章 · 论抄本空间、墨迹与学者边注"
                  : "CAPUT IV · ON SCRIPTORIA, INK & MARGINALIA"}
              </span>
              <span className="aca-mono">EST. READ 8 MIN · 4 CITATIONS</span>
            </div>

            <h1 className="aca-serif text-[clamp(1.85rem,4vw,3rem)] leading-[1.12] font-semibold text-[var(--aca-ink)]">
              {isZh
                ? "在羊皮纸的宽阔边栏里，三百年的读者如何彼此应答"
                : "How Three Centuries of Scholars Conversed Across Wide Parchment Margins"}
            </h1>

            <p className="aca-serif-italic mt-3 text-base text-[var(--aca-brass-text)]">
              {isZh
                ? "整理并校注：奥雷利安学院善本部 · 点击正文中红字上标 [1]–[4] 联动查阅边注考据"
                : "Collated by the Aurelian Rare Books Department · Click any rubric citation [1]–[4] to focus its margin note"}
            </p>

            <div style={{ borderColor: "var(--aca-rule)" }} className="my-7 border-t" />

            {/* Opening Drop Cap Paragraph */}
            <div className="space-y-6 text-[15px] leading-[1.95] text-[var(--aca-ink-secondary)]">
              <p>
                <span
                  style={{
                    borderColor: "var(--aca-brass)",
                    backgroundColor: "var(--aca-bg-pine)",
                    color: "var(--aca-on-pine)",
                  }}
                  className="aca-serif float-left mt-1 mr-3.5 flex h-14 w-14 items-center justify-center rounded-[2px] border text-4xl font-semibold"
                >
                  {isZh ? "星" : "W"}
                </span>
                {isZh ? (
                  <>
                    辰的刻度最初并非印在冰冷的钢板上，而是由帕多瓦工坊的技师在冬夜恒温的木桌旁，以微温黄铜刻刀一笔一划镌出
                    <AcademiaFootnoteRef
                      index={1}
                      active={activeNoteId === 1}
                      onClick={() => {
                        setActiveNoteId(1);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="查阅脚注 1"
                    />
                    。当这些黄铜星盘连同历算抄本一同送入学院西翼书库，学者们才真正开始了一场横跨世纪的接力校订。
                  </>
                ) : (
                  <>
                    hen sixteenth-century astronomers charted the ecliptic, their circles were first
                    cut by hand onto brass rings inside unheated winter workshops
                    <AcademiaFootnoteRef
                      index={1}
                      active={activeNoteId === 1}
                      onClick={() => {
                        setActiveNoteId(1);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="Inspect footnote 1"
                    />
                    . Once those instruments and their companion manuscripts entered the collegiate
                    vault, generations of fellows began an unbroken chain of verification across the
                    margins.
                  </>
                )}
              </p>

              <p>
                {isZh ? (
                  <>
                    翻开馆藏第 219
                    号抄本，最先映入眼帘的并非工整的居中正文，而是层层叠叠环绕其侧的铁胆墨迹
                    <AcademiaFootnoteRef
                      index={2}
                      active={activeNoteId === 2}
                      onClick={() => {
                        setActiveNoteId(2);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="查阅脚注 2"
                    />
                    。十七世纪的一位年轻助教在页缘写下对古希腊历法的质疑；七十年后，另一位馆长以略带牛血红的朱笔在下方补证了观测坐标。正因古典装帧刻意留出了宽阔的三比二外侧空白
                    <AcademiaFootnoteRef
                      index={3}
                      active={activeNoteId === 3}
                      onClick={() => {
                        setActiveNoteId(3);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="查阅脚注 3"
                    />
                    ，书籍才得以从封闭的陈述转变为一座可被不断续写的纸上回廊。
                  </>
                ) : (
                  <>
                    Open Codex 219.F and the eye is drawn not merely to the central block of text,
                    but to the layered strata of iron-gall ink orbiting it
                    <AcademiaFootnoteRef
                      index={2}
                      active={activeNoteId === 2}
                      onClick={() => {
                        setActiveNoteId(2);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="Inspect footnote 2"
                    />
                    . A junior lecturer questions a Hellenistic eclipse date in 1674; seventy years
                    later, a keeper appends corrected coordinates in rubricated oxblood below it.
                    Because bookmakers deliberately left generous three-to-two outer margins
                    <AcademiaFootnoteRef
                      index={3}
                      active={activeNoteId === 3}
                      onClick={() => {
                        setActiveNoteId(3);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="Inspect footnote 3"
                    />
                    , the codex became a living seminar table rather than a sealed monument.
                  </>
                )}
              </p>

              <blockquote
                style={{
                  borderColor: "var(--aca-brass)",
                  backgroundColor: "var(--aca-bg-surface)",
                }}
                className="my-6 rounded-[2px] border border-l-4 px-5 py-4"
              >
                <p className="aca-serif-italic text-lg leading-[1.6] text-[var(--aca-ink)]">
                  {isZh
                    ? "“一座图书馆最珍贵的并非从未被人触碰的新书，而是承载过审慎怀疑与精确引注的旧书页。”"
                    : "“The noblest volume in any library is never the pristine untouched leaf, but the page tempered by patient doubt and exact citation.”"}
                </p>
                <footer className="aca-smallcaps mt-2 text-[10px] text-[var(--aca-brass-text)]">
                  — CODEX AURELIANUS · PROLOGUS III
                </footer>
              </blockquote>

              <p>
                {isZh ? (
                  <>
                    今日阅览室依旧延续石造书库的北向采光与松绿护眼灯罩传统
                    <AcademiaFootnoteRef
                      index={4}
                      active={activeNoteId === 4}
                      onClick={() => {
                        setActiveNoteId(4);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="查阅脚注 4"
                    />
                    。在数字界面中重塑暗黑学院气质，其核心从不是浮夸的复古滤镜，而是令每一个引文编号、每一条边栏注释与每一次翻页停顿都保有纸本时代的从容与敬畏。
                  </>
                ) : (
                  <>
                    Modern reading rooms still honor the stone library's north-facing clerestories
                    and hunter-pine glass lampshades
                    <AcademiaFootnoteRef
                      index={4}
                      active={activeNoteId === 4}
                      onClick={() => {
                        setActiveNoteId(4);
                        setShowMarginRail(true);
                      }}
                      ariaLabel="Inspect footnote 4"
                    />
                    . Translating Dark Academia into digital interfaces is never about theatrical
                    distress filters; it is about giving every footnote marker, rubric margin, and
                    quiet pause the unhurried clarity of sewn rag paper.
                  </>
                )}
              </p>
            </div>

            {/* Inline Footnote Quick Switcher when Margin Rail is collapsed */}
            {!showMarginRail ? (
              <div
                style={{
                  borderColor: "var(--aca-brass)",
                  backgroundColor: "var(--aca-bg-surface)",
                }}
                className="mt-8 rounded-[2px] border p-4"
              >
                <div className="mb-2 flex items-center justify-between gap-2">
                  <span className="aca-smallcaps text-[var(--aca-oxblood-text)]">
                    {isZh
                      ? `当前选中脚注 [${activeFootnote.id}]`
                      : `FOCUSED FOOTNOTE [${activeFootnote.id}]`}
                  </span>
                  <span className="aca-mono text-[11px] text-[var(--aca-brass-text)]">
                    {activeFootnote.code}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--aca-ink-secondary)]">
                  {isZh ? activeFootnote.body.zh : activeFootnote.body.en}
                </p>
              </div>
            ) : null}
          </article>

          {/* Linked Margin Footnotes & Commonplace Marginalia Rail */}
          {showMarginRail ? (
            <aside className="min-w-0 space-y-5 lg:col-span-4">
              {/* Clickable Margin Footnotes Index */}
              <div
                style={{
                  borderColor: "var(--aca-rule-strong)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-5"
              >
                <div className="mb-4 flex items-center justify-between gap-2">
                  <span className="aca-smallcaps inline-flex items-center gap-1.5 text-[var(--aca-brass-text)]">
                    <AcademiaIcon icon={Quote} size="xs" />
                    <span>{isZh ? "边栏脚注 · GLOSSARIUM" : "MARGIN FOOTNOTES"}</span>
                  </span>
                  <span className="aca-mono text-[11px] text-[var(--aca-ink-muted)]">
                    [{activeNoteId}/4]
                  </span>
                </div>

                <div className="space-y-3">
                  {FOOTNOTES.map((fn) => {
                    const active = fn.id === activeNoteId;
                    return (
                      <button
                        key={fn.id}
                        type="button"
                        onClick={() => setActiveNoteId(fn.id)}
                        style={{
                          borderColor: active ? "var(--aca-brass)" : "var(--aca-rule)",
                          backgroundColor: active ? "var(--aca-bg-elevated)" : "transparent",
                        }}
                        className="aca-transition block w-full cursor-pointer rounded-[2px] border p-3.5 text-left hover:border-[var(--aca-brass)]"
                      >
                        <div className="mb-1 flex items-center justify-between gap-2">
                          <span className="aca-mono text-xs font-semibold text-[var(--aca-oxblood-text)]">
                            [{fn.id}] {isZh ? fn.title.zh : fn.title.en}
                          </span>
                        </div>
                        <div className="aca-mono mb-1.5 text-[10px] text-[var(--aca-brass-text)]">
                          {fn.code}
                        </div>
                        <p className="text-xs leading-[1.7] text-[var(--aca-ink-secondary)]">
                          {isZh ? fn.body.zh : fn.body.en}
                        </p>
                        <div className="aca-serif-italic mt-2 text-[11px] text-[var(--aca-ink-muted)]">
                          {fn.source}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Scholar's Live Marginalia Composer */}
              <div
                style={{
                  borderColor: "var(--aca-rule-strong)",
                  backgroundColor: "var(--aca-bg-elevated)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-5"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="aca-smallcaps inline-flex items-center gap-1.5 text-[var(--aca-ink)]">
                    <AcademiaIcon
                      icon={Feather}
                      size="xs"
                      className="text-[var(--aca-brass-text)]"
                    />
                    <span>{isZh ? "学者手记边批" : "SCHOLAR MARGINALIA"}</span>
                  </span>
                  <span className="aca-mono text-[10px] text-[var(--aca-brass-text)]">
                    {readerNotes.length} {isZh ? "条" : "NOTES"}
                  </span>
                </div>

                <form onSubmit={handleAddNote} className="space-y-2.5">
                  <textarea
                    rows={3}
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder={
                      isZh
                        ? "记录当前页眉批或文献互证..."
                        : "Inscribe a marginal gloss or cross-reference..."
                    }
                    aria-label={isZh ? "新增学者边批" : "Add marginalia note"}
                    style={{
                      borderColor: "var(--aca-rule-strong)",
                      backgroundColor: "var(--aca-bg)",
                      color: "var(--aca-ink)",
                    }}
                    className="w-full rounded-[2px] border p-2.5 text-xs leading-relaxed placeholder:text-[var(--aca-ink-muted)] focus:border-[var(--aca-brass)] focus:outline-none"
                  />
                  <AcademiaButton type="submit" variant="pine" size="sm" className="w-full">
                    <AcademiaIcon icon={Plus} size="xs" />
                    <span>{isZh ? "落墨收入手记栏" : "Append Marginal Note"}</span>
                  </AcademiaButton>
                </form>

                <div className="mt-4 space-y-2.5">
                  {readerNotes.map((rn) => (
                    <div
                      key={rn.id}
                      style={{
                        borderColor: "var(--aca-rule)",
                        backgroundColor: "var(--aca-bg-surface)",
                      }}
                      className="rounded-[2px] border p-3"
                    >
                      <div className="mb-1 flex items-center justify-between gap-2 text-[10px]">
                        <span className="aca-serif-italic text-[var(--aca-brass-text)]">
                          {typeof rn.author === "string"
                            ? rn.author
                            : isZh
                              ? rn.author.zh
                              : rn.author.en}
                        </span>
                        <span className="aca-mono text-[var(--aca-ink-muted)]">{rn.folioRef}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--aca-ink-secondary)]">
                        {typeof rn.text === "string" ? rn.text : isZh ? rn.text.zh : rn.text.en}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 flex items-center justify-between text-[11px] text-[var(--aca-ink-muted)]">
                  <span className="inline-flex items-center gap-1.5">
                    <AcademiaIcon icon={BookOpen} size="xs" />
                    <span>{isZh ? "自动归档至个人笺注册" : "Synced to Commonplace Ledger"}</span>
                  </span>
                  <AcademiaIcon
                    icon={Sparkles}
                    size="xs"
                    className="text-[var(--aca-brass-text)]"
                  />
                </div>
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
