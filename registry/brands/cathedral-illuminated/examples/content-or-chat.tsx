import { BookMarked, Feather, PlusCircle } from "lucide-react";
import * as React from "react";
import {
  IlmBadge,
  IlmButton,
  IlmCathedralSeal,
  IlmDropCap,
  IlmFolioFrame,
  IlmIcon,
  IlmInput,
  IlmMarginaliaNote,
  IlmMiniaturePlate,
  IlmRubricDivider,
  type IlmPlateId,
} from "../primitives";

type ReaderLocale = "zh" | "en";

interface MarginaliaEntry {
  id: string;
  index: string;
  folio: string;
  author: { zh: string; en: string };
  note: { zh: string; en: string };
}

const INITIAL_GLOSSES: ReadonlyArray<MarginaliaEntry> = [
  {
    id: "g1",
    index: "01",
    folio: "FOL. 14r · L. 02",
    author: { zh: "修士安瑟伦 · 1349", en: "Fr. Anselm · 1349" },
    note: {
      zh: "“群青之贵，尤胜赤金”：阿富汗青金石须先磨为细粉，混以蜂蜡、松香与亚麻籽油揉团，于碱性灰水中分七次淘出头道极品群青。",
      en: "Badakhshan lapis lazuli is kneaded in beeswax, pine resin, and linseed oil, then washed seven times in lye to draw the purest first-extraction ultramarine.",
    },
  },
  {
    id: "g2",
    index: "02",
    folio: "FOL. 14r · L. 11",
    author: { zh: "修女希尔德 · 1362", en: "Sr. Hildegard · 1362" },
    note: {
      zh: "朱砂起首（Rubricatio）须由专职朱笔手在铁胆墨正文干透七日后补填，确保段落符号（¶）与页眉篇题端凝夺目。",
      en: "Rubrication is entered by a dedicated rubricator seven days after iron-gall ink cures, guaranteeing crisp vermilion pilcrows (¶) and chapter headers.",
    },
  },
  {
    id: "g3",
    index: "03",
    folio: "FOL. 14v · L. 05",
    author: { zh: "抄本匠纪尧姆 · 1384", en: "Mag. Guillaume · 1384" },
    note: {
      zh: "贴金前须以亚美尼亚红土底胶（Bole）薄涂羊皮纸，再以玛瑙齿（Agate burnisher）反复抛光，方能在烛火下呈温润鎏金光泽。",
      en: "Before gilding, Armenian bole gesso cushions the vellum so an agate tooth burnisher raises soft metallic radiance under candlelight.",
    },
  },
  {
    id: "g4",
    index: "04",
    folio: "FOL. 14v · L. 16",
    author: { zh: "典藏官伯纳德 · 1401", en: "Fr. Bernard · 1401" },
    note: {
      zh: "外栏宽度须至少占全叶三成，专供后世学者附注异文与引据；此即哥特抄经院“活页共读”之本义。",
      en: "Outer margins reserve at least thirty percent of folio width for succeeding scholars to inscribe variant readings and scriptural citations.",
    },
  },
];

const PLATE_OPTIONS: ReadonlyArray<{ id: IlmPlateId; zh: string; en: string }> = [
  { id: "rose-window", zh: "玫瑰花窗", en: "Rose Window" },
  { id: "acanthus-vine", zh: "茛苕藤蔓", en: "Acanthus Vine" },
  { id: "celestial-astrolabe", zh: "天体星盘", en: "Astrolabe" },
  { id: "heraldic-bestiary", zh: "徽章瑞兽", en: "Bestiary" },
];

export default function CathedralIlluminatedReader({ locale = "zh" }: { locale?: ReaderLocale }) {
  const isZh = locale === "zh";
  const [glosses, setGlosses] = React.useState<ReadonlyArray<MarginaliaEntry>>(INITIAL_GLOSSES);
  const [activeGlossId, setActiveGlossId] = React.useState("g1");
  const [activePlate, setActivePlate] = React.useState<IlmPlateId>("rose-window");
  const [showRuling, setShowRuling] = React.useState(true);
  const [draftAuthor, setDraftAuthor] = React.useState("");
  const [draftNote, setDraftNote] = React.useState("");
  const [draftError, setDraftError] = React.useState<string | undefined>(undefined);

  const handleAddGloss = (e: React.FormEvent) => {
    e.preventDefault();
    if (draftNote.trim().length < 6) {
      setDraftError(
        isZh
          ? "请输入至少 6 个字符的学者边注批语。"
          : "Please enter at least 6 characters for your marginalia gloss."
      );
      return;
    }
    const nextNum = String(glosses.length + 1).padStart(2, "0");
    const nextId = `g${glosses.length + 1}`;
    const authorName = draftAuthor.trim() || (isZh ? "当代访学学者" : "Visiting Codicologist");
    const created: MarginaliaEntry = {
      id: nextId,
      index: nextNum,
      folio: `FOL. 14v · ¶ ${nextNum}`,
      author: { zh: authorName, en: authorName },
      note: { zh: draftNote.trim(), en: draftNote.trim() },
    };
    setGlosses((prev) => [...prev, created]);
    setActiveGlossId(nextId);
    setDraftAuthor("");
    setDraftNote("");
    setDraftError(undefined);
  };

  return (
    <div
      className={`ilm-root min-h-full w-full overflow-x-hidden ${showRuling ? "ilm-vellum-ruling" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Reading Room Masthead */}
        <header className="ilm-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <IlmCathedralSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
                ¶ AASC · MS. 1348 · FOL. 14r–14v · GLOSSA ORDINARIA
              </div>
              <h1 className="ilm-display text-lg font-bold text-[var(--ilm-ink)] sm:text-xl">
                {isZh ? "朱批泥金抄本与学者边注对读台" : "Rubricated Folio & Marginalia Reader"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <IlmButton
              size="sm"
              variant={showRuling ? "vermilion" : "vellum"}
              onClick={() => setShowRuling((v) => !v)}
            >
              <IlmIcon icon={BookMarked} size="xs" />
              {isZh
                ? showRuling
                  ? "隐藏红铅格线"
                  : "显示红铅格线"
                : showRuling
                  ? "Hide Ruling"
                  : "Show Ruling"}
            </IlmButton>
            <IlmBadge tone="ochre">
              {glosses.length} {isZh ? "条学者边注" : "GLOSSES"}
            </IlmBadge>
          </div>
        </header>

        {/* Two-Column Glossed Codex Layout (8 / 4) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Primary Rubricated Folio Column */}
          <IlmFolioFrame
            className="lg:col-span-8"
            shelfmark="CAPITULUM IV · DE PIGMENTIS ET AURO"
            rubric="¶ INCIPIT FOL. 14r"
            title={
              isZh ? "论群青、朱砂与贴金箔之法" : "Of Lapis Ultramarine, Vermilion & Burnished Gold"
            }
            subtitle="Tractatus Scriptorii Aldeniensis — Edited with Interlinear & Marginal Glosses"
          >
            {/* Switchable Header Border Illumination */}
            <div className="mb-5 space-y-2.5">
              <div
                style={{
                  borderColor: "var(--ilm-border-strong)",
                  backgroundColor: "var(--ilm-bg-surface)",
                }}
                className="overflow-hidden rounded-[2px] border p-1.5"
              >
                <IlmMiniaturePlate
                  plate={activePlate}
                  showRuling={showRuling}
                  className="h-44 w-full"
                />
              </div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="ilm-mono text-[10px] font-semibold text-[var(--ilm-ink-muted)] uppercase">
                  {isZh ? "切换卷首哥特彩绘插图：" : "SWITCH HEADPIECE MINIATURE:"}
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {PLATE_OPTIONS.map((p) => (
                    <IlmButton
                      key={p.id}
                      size="sm"
                      variant={activePlate === p.id ? "lapis" : "vellum"}
                      onClick={() => setActivePlate(p.id)}
                    >
                      {isZh ? p.zh : p.en}
                    </IlmButton>
                  ))}
                </div>
              </div>
            </div>

            {/* Paragraph 1 with Historiated Drop-Cap */}
            <article className="space-y-5">
              <div className="flex items-start gap-4">
                <IlmDropCap letter={isZh ? "群" : "I"} tone="lapis" size="lg" />
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="ilm-mono text-[10.5px] font-bold tracking-[0.12em] text-[var(--ilm-vermilion-text)] uppercase">
                    ¶{" "}
                    {isZh
                      ? "第一章 · 群青淘洗与首字之度"
                      : "I. ON WASHED LAPIS & HISTORIATED INITIALS"}
                  </div>
                  <p className="ilm-serif text-[17px] leading-[1.74] text-[var(--ilm-ink)]">
                    {isZh ? (
                      <>
                        凡大教堂抄经室立卷之初，必先精选阿富汗青金石矿脉，经七道蜜蜡淘洗，方得澄澈深邃之正色
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g1")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-vermilion)] bg-[var(--ilm-vermilion-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 01
                        </button>
                        。此色唯施于篇首泥金大字与玫瑰花窗拱心，绝不滥用于常文琐事，令览者开卷即明主次之序。
                      </>
                    ) : (
                      <>
                        In the sovereign workshops of the cathedral scriptorium, lapis lazuli is
                        ground fine and drawn across seven warm washings before touching calfskin
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g1")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-vermilion)] bg-[var(--ilm-vermilion-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 01
                        </button>
                        . Reserved for historiated initials and lancet rose vaults, its stillness
                        anchors the eye across the entire vellum opening.
                      </>
                    )}
                  </p>
                </div>
              </div>

              <IlmRubricDivider
                label={isZh ? "朱砂起首与玛瑙抛金" : "RUBRICATION & AGATE BURNISHING"}
              />

              {/* Paragraph 2 with Vermilion Drop-Cap */}
              <div className="flex items-start gap-4">
                <IlmDropCap letter={isZh ? "朱" : "R"} tone="vermilion" size="md" />
                <div className="min-w-0 flex-1 space-y-2">
                  <p className="ilm-serif text-[17px] leading-[1.74] text-[var(--ilm-ink-secondary)]">
                    {isZh ? (
                      <>
                        俟铁胆墨正文既干，朱笔手乃执细鹅毛管蘸辰砂，逐叶点画篇题、段落钩（¶）与引文出处
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g2")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-vermilion)] bg-[var(--ilm-vermilion-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 02
                        </button>
                        ；而后金箔匠敷亚美尼亚红土底胶，以玛瑙齿缓压贴金线框
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g3")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-gold-fillet)] bg-[var(--ilm-ochre-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-ochre-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 03
                        </button>
                        ，并于宽阔外栏留白以迎后学批注
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g4")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-lapis)] bg-[var(--ilm-lapis-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-lapis-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 04
                        </button>
                        。
                      </>
                    ) : (
                      <>
                        Once iron-gall ink settles into the pricked parchment lines, the rubricator
                        enters incipits and pilcrow signposts in pure vermilion
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g2")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-vermilion)] bg-[var(--ilm-vermilion-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-vermilion-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 02
                        </button>
                        . Burnished gold fillets cushion every miniature border under an agate tooth
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g3")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-gold-fillet)] bg-[var(--ilm-ochre-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-ochre-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 03
                        </button>
                        , leaving generous outer rails where scholars record enduring marginal
                        glosses
                        <button
                          type="button"
                          onClick={() => setActiveGlossId("g4")}
                          className="ilm-mono mx-1 inline-flex cursor-pointer items-center rounded-[2px] border border-[var(--ilm-lapis)] bg-[var(--ilm-lapis-soft)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--ilm-lapis-text)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--ilm-lapis)]"
                        >
                          ¶ 04
                        </button>
                        .
                      </>
                    )}
                  </p>
                </div>
              </div>
            </article>
          </IlmFolioFrame>

          {/* Right Scholarly Marginalia Column */}
          <IlmFolioFrame
            className="lg:col-span-4"
            tone="surface"
            shelfmark="MARGINALIA RAIL · INTERACTIVE"
            rubric="¶ GLOSSES"
            title={isZh ? "学者边注批语录" : "Scholarly Marginalia"}
          >
            <div className="space-y-2.5">
              {glosses.map((g) => (
                <IlmMarginaliaNote
                  key={g.id}
                  index={g.index}
                  folio={g.folio}
                  author={isZh ? g.author.zh : g.author.en}
                  note={isZh ? g.note.zh : g.note.en}
                  active={activeGlossId === g.id}
                  onSelect={() => setActiveGlossId(g.id)}
                />
              ))}
            </div>

            <IlmRubricDivider className="my-4" label={isZh ? "附注新批语" : "INSCRIBE GLOSS"} />

            <form onSubmit={handleAddGloss} className="space-y-3">
              <IlmInput
                label={isZh ? "批注者署名（可选）" : "Commentator Name (Optional)"}
                value={draftAuthor}
                onChange={(e) => setDraftAuthor(e.target.value)}
                placeholder={isZh ? "例如：修士托马斯" : "e.g. Dr. M. Vance"}
              />
              <IlmInput
                label={isZh ? "新边注内容" : "Marginalia Annotation"}
                value={draftNote}
                onChange={(e) => {
                  setDraftNote(e.target.value);
                  if (draftError) setDraftError(undefined);
                }}
                error={draftError}
                placeholder={
                  isZh ? "输入抄本勘误、引据或颜料观察…" : "Enter textual variant or pigment note…"
                }
              />
              <IlmButton type="submit" size="sm" variant="lapis" className="w-full">
                <IlmIcon icon={PlusCircle} size="xs" />
                {isZh ? "题写至外栏边注" : "Inscribe into Margin"}
              </IlmButton>
            </form>

            <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--ilm-ink-muted)]">
              <IlmIcon icon={Feather} size="xs" />
              <span>
                {isZh
                  ? "点击正文中的 ¶ 01–¶ 04 可联动聚焦对应边注。"
                  : "Click ¶ 01–¶ 04 anchors in the folio to spotlight their gloss."}
              </span>
            </div>
          </IlmFolioFrame>
        </div>
      </div>
    </div>
  );
}
