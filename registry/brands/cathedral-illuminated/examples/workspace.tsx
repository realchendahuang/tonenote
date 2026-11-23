import { BookOpen, RotateCcw, ScrollText, Search } from "lucide-react";
import * as React from "react";
import {
  IlmBadge,
  IlmButton,
  IlmCathedralSeal,
  IlmFolioFrame,
  IlmIcon,
  IlmInput,
  IlmMiniaturePlate,
  type IlmPigmentTone,
  type IlmPlateId,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type CodexClass = "all" | "psalter" | "astronomy" | "chronicle" | "bestiary";

interface CodexRecord {
  id: string;
  shelfmark: string;
  codexClass: Exclude<CodexClass, "all">;
  plate: IlmPlateId;
  title: { zh: string; en: string };
  scribe: string;
  century: string;
  goldKarat: string;
  leaves: number;
  state: { zh: string; en: string; tone: IlmPigmentTone };
  notes: { zh: string; en: string };
}

const CODEX_RECORDS: ReadonlyArray<CodexRecord> = [
  {
    id: "ms-1348",
    shelfmark: "MS. 1348-01",
    codexClass: "psalter",
    plate: "rose-window",
    title: { zh: "奥尔登大教堂玫瑰窗诗篇", en: "Alden Cathedral Rose Psalter" },
    scribe: "Mag. Anselmus",
    century: "1348",
    goldKarat: "23.5K",
    leaves: 128,
    state: { zh: "完好典藏", en: "CONSERVED", tone: "verdigris" },
    notes: {
      zh: "青金石群青完好无剥落，全卷含十四幅整页鎏金玫瑰窗与四叶边饰。",
      en: "Intact Badakhshan ultramarine throughout fourteen full-page rose tracery illuminations.",
    },
  },
  {
    id: "ms-1356",
    shelfmark: "MS. 1356-04",
    codexClass: "chronicle",
    plate: "scriptorium-lectern",
    title: { zh: "修道院编年史与双栏注疏", en: "Abbey Chronicle & Marginalia" },
    scribe: "Sr. Hildegardis",
    century: "1356",
    goldKarat: "22.0K",
    leaves: 96,
    state: { zh: "朱批对勘", en: "RUBRICATED", tone: "vermilion" },
    notes: {
      zh: "外栏保留三代抄经学者的朱砂勘误与段落符号（¶），书帖装订紧实。",
      en: "Outer margins preserve three generations of vermilion pilcrows and textual glosses.",
    },
  },
  {
    id: "ms-1372",
    shelfmark: "MS. 1372-09",
    codexClass: "astronomy",
    plate: "celestial-astrolabe",
    title: { zh: "星盘黄道历书与潮汐表", en: "Astrolabe Kalendarium & Tides" },
    scribe: "Fr. Bernardus",
    century: "1372",
    goldKarat: "23.0K",
    leaves: 84,
    state: { zh: "数字化中", en: "DIGITIZING", tone: "lapis" },
    notes: {
      zh: "含六幅偏心黄道金箔星盘图，游标指针以辰砂与青金石双色标定。",
      en: "Features six eccentric gilded astrolabe volvelles annotated in cinnabar and lapis.",
    },
  },
  {
    id: "ms-1389",
    shelfmark: "MS. 1389-12",
    codexClass: "psalter",
    plate: "acanthus-vine",
    title: { zh: "茛苕藤蔓日课经注本", en: "Acanthus Vine Book of Hours" },
    scribe: "Atelier Valois",
    century: "1389",
    goldKarat: "24.0K",
    leaves: 152,
    state: { zh: "贴金修复", en: "GILDING CARE", tone: "ochre" },
    notes: {
      zh: "卷首七叶藤蔓铜绿边饰微现氧化，正于恒湿羊皮纸修复室加固金箔。",
      en: "Opening seven verdigris acanthus borders undergoing humidity-stabilized gold-leaf consolidation.",
    },
  },
  {
    id: "ms-1404",
    shelfmark: "MS. 1404-03",
    codexClass: "chronicle",
    plate: "cathedral-nave",
    title: { zh: "哥特尖拱营造图谱录", en: "Gothic Nave Elevation Roll" },
    scribe: "Mag. Guillaume",
    century: "1404",
    goldKarat: "22.5K",
    leaves: 64,
    state: { zh: "完好典藏", en: "CONSERVED", tone: "verdigris" },
    notes: {
      zh: "以红铅规矩线记录三联尖拱立面比例与肋架拱顶交点几何。",
      en: "Records tripartite lancet arcade proportions and rib-vault geometry over plummet ruling.",
    },
  },
  {
    id: "ms-1418",
    shelfmark: "MS. 1418-07",
    codexClass: "bestiary",
    plate: "heraldic-bestiary",
    title: { zh: "徽章瑞兽与格纹底纹抄本", en: "Heraldic Bestiary & Diaper Codex" },
    scribe: "Fr. Thomas",
    century: "1418",
    goldKarat: "23.5K",
    leaves: 110,
    state: { zh: "特藏展出", en: "EXHIBITED", tone: "lapis" },
    notes: {
      zh: "群青格纹底上嵌朱砂盾徽与贴金狮鹫，色彩饱和度历六百年如新。",
      en: "Vermilion shields and gilded griffins over ultramarine diaper grounds with remarkable pigment stability.",
    },
  },
];

export default function CathedralIlluminatedWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [codexClass, setCodexClass] = React.useState<CodexClass>("all");
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState(CODEX_RECORDS[0].id);

  const filtered = CODEX_RECORDS.filter((rec) => {
    const matchesClass = codexClass === "all" || rec.codexClass === codexClass;
    const q = query.trim().toLowerCase();
    if (!q) return matchesClass;
    return (
      matchesClass &&
      (rec.shelfmark.toLowerCase().includes(q) ||
        rec.title.zh.toLowerCase().includes(q) ||
        rec.title.en.toLowerCase().includes(q) ||
        rec.scribe.toLowerCase().includes(q))
    );
  });

  const activeRecord = filtered.find((r) => r.id === selectedId) ?? filtered[0] ?? CODEX_RECORDS[0];

  const classFilters: ReadonlyArray<{ id: CodexClass; zh: string; en: string }> = [
    { id: "all", zh: "全部卷宗", en: "All Holdings" },
    { id: "psalter", zh: "日课诗篇", en: "Psalters" },
    { id: "astronomy", zh: "天体星盘", en: "Astronomy" },
    { id: "chronicle", zh: "编年营造", en: "Chronicles" },
    { id: "bestiary", zh: "瑞兽徽章", en: "Bestiaries" },
  ];

  const resetFilters = () => {
    setCodexClass("all");
    setQuery("");
  };

  return (
    <div className="ilm-root ilm-vellum-ruling min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Scriptorium Catalogue Top Bar */}
        <header className="ilm-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <IlmCathedralSeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
                AASC · QUIRE COLLATION LEDGER
              </div>
              <h1 className="ilm-display text-lg font-bold text-[var(--ilm-ink)] sm:text-xl">
                {isZh ? "抄经室馆藏编目与颜料台账" : "Scriptorium Catalogue & Quire Ledger"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <IlmBadge tone="lapis">
              {filtered.length} / {CODEX_RECORDS.length} {isZh ? "卷" : "CODICES"}
            </IlmBadge>
            <IlmBadge tone="ochre">22K–24K GOLD LEAF</IlmBadge>
          </div>
        </header>

        {/* Filter & Search Shelf */}
        <IlmFolioFrame tone="surface" goldRule={false}>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="min-w-0 flex-1 space-y-2">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ilm-ink-muted)] uppercase">
                ¶ {isZh ? "按抄本门类筛选" : "FILTER BY CODEX CLASS"}
              </div>
              <div className="flex flex-wrap gap-2">
                {classFilters.map((f) => (
                  <IlmButton
                    key={f.id}
                    size="sm"
                    variant={codexClass === f.id ? "lapis" : "vellum"}
                    onClick={() => setCodexClass(f.id)}
                  >
                    {isZh ? f.zh : f.en}
                  </IlmButton>
                ))}
              </div>
            </div>

            <div className="w-full min-w-0 md:w-72">
              <IlmInput
                label={isZh ? "检索卷号、抄本或抄经人" : "Search shelfmark, title, or scribe"}
                prefix="MS."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "例如 1348 或 Anselmus" : "e.g. 1348 or Anselmus"}
              />
            </div>
          </div>
        </IlmFolioFrame>

        {/* Main 8 / 4 Collation Table + Folio Inspector */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <IlmFolioFrame
            className="lg:col-span-8"
            shelfmark="COLLATION INDEX · TABULAR MONO"
            rubric={`¶ ${filtered.length} ENTRIES`}
            title={isZh ? "羊皮纸书帖与贴金成色台账" : "Parchment Quire & Gold-Leaf Ledger"}
          >
            {filtered.length === 0 ? (
              <div className="ilm-recess flex flex-col items-center justify-center rounded-[2px] border border-[var(--ilm-border-strong)] px-5 py-10 text-center">
                <IlmIcon icon={Search} size="lg" className="text-[var(--ilm-vermilion-text)]" />
                <div className="ilm-display mt-3 text-base font-bold text-[var(--ilm-ink)]">
                  {isZh ? "未检得相符泥金卷宗" : "No Matching Illuminated Codices"}
                </div>
                <p className="mt-1 max-w-sm text-xs leading-relaxed text-[var(--ilm-ink-muted)]">
                  {isZh
                    ? "当前检索词或门类筛选下无馆藏记录，请复位筛选以检视奥尔登修道院全量台账。"
                    : "No archival folios match your active search or class filter. Restore the full scriptorium ledger below."}
                </p>
                <IlmButton size="sm" variant="lapis" className="mt-4" onClick={resetFilters}>
                  <IlmIcon icon={RotateCcw} size="xs" />
                  {isZh ? "复位全部筛选" : "Reset All Filters"}
                </IlmButton>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full min-w-[620px] border-collapse text-left">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--ilm-bg-surface)",
                        borderColor: "var(--ilm-border-strong)",
                      }}
                      className="ilm-mono border-y text-[10px] font-semibold tracking-[0.1em] text-[var(--ilm-ink-muted)] uppercase"
                    >
                      <th className="px-3 py-2.5">{isZh ? "馆藏卷号" : "Shelfmark"}</th>
                      <th className="px-3 py-2.5">{isZh ? "抄本篇名" : "Codex Title"}</th>
                      <th className="px-3 py-2.5">{isZh ? "抄经人" : "Scribe"}</th>
                      <th className="px-3 py-2.5 text-right">{isZh ? "叶数" : "Leaves"}</th>
                      <th className="px-3 py-2.5">{isZh ? "金箔" : "Gold"}</th>
                      <th className="px-3 py-2.5">{isZh ? "状态" : "State"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filtered.map((rec) => {
                      const isSelected = rec.id === activeRecord.id;
                      return (
                        <tr
                          key={rec.id}
                          onClick={() => setSelectedId(rec.id)}
                          style={{
                            backgroundColor: isSelected ? "var(--ilm-bg-gloss)" : "transparent",
                            borderColor: "var(--ilm-border)",
                          }}
                          className="ilm-transition cursor-pointer border-b hover:bg-[var(--ilm-bg-surface)]"
                        >
                          <td className="ilm-mono px-3 py-3 text-xs font-semibold text-[var(--ilm-lapis-text)]">
                            {rec.shelfmark}
                          </td>
                          <td className="px-3 py-3">
                            <div className="ilm-serif text-[15px] font-semibold text-[var(--ilm-ink)]">
                              {isZh ? rec.title.zh : rec.title.en}
                            </div>
                            <div className="ilm-mono text-[10px] text-[var(--ilm-ink-muted)]">
                              A.D. {rec.century}
                            </div>
                          </td>
                          <td className="px-3 py-3 text-xs text-[var(--ilm-ink-secondary)]">
                            {rec.scribe}
                          </td>
                          <td className="ilm-mono px-3 py-3 text-right text-xs font-semibold text-[var(--ilm-ink)]">
                            {rec.leaves}
                          </td>
                          <td className="ilm-mono px-3 py-3 text-xs font-semibold text-[var(--ilm-ochre-text)]">
                            {rec.goldKarat}
                          </td>
                          <td className="px-3 py-3">
                            <IlmBadge tone={rec.state.tone}>
                              {isZh ? rec.state.zh : rec.state.en}
                            </IlmBadge>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </IlmFolioFrame>

          {/* Right Folio Conservation Inspector */}
          <IlmFolioFrame
            className="lg:col-span-4"
            tone="gloss"
            shelfmark={activeRecord.shelfmark}
            rubric={`A.D. ${activeRecord.century}`}
            title={isZh ? activeRecord.title.zh : activeRecord.title.en}
          >
            <div key={activeRecord.id} className="ilm-leaf-unfold space-y-4">
              <div
                style={{
                  borderColor: "var(--ilm-border-strong)",
                  backgroundColor: "var(--ilm-bg-elevated)",
                }}
                className="overflow-hidden rounded-[2px] border p-1.5"
              >
                <IlmMiniaturePlate plate={activeRecord.plate} className="h-44 w-full" />
              </div>

              <p className="ilm-serif text-[15px] leading-relaxed text-[var(--ilm-ink-secondary)]">
                {isZh ? activeRecord.notes.zh : activeRecord.notes.en}
              </p>

              <dl
                style={{ borderColor: "var(--ilm-border)" }}
                className="grid grid-cols-2 gap-2.5 border-t pt-3 text-xs"
              >
                <div>
                  <dt className="ilm-mono text-[10px] text-[var(--ilm-ink-muted)] uppercase">
                    {isZh ? "抄经大师" : "SCRIBE"}
                  </dt>
                  <dd className="mt-0.5 font-semibold text-[var(--ilm-ink)]">
                    {activeRecord.scribe}
                  </dd>
                </div>
                <div>
                  <dt className="ilm-mono text-[10px] text-[var(--ilm-ink-muted)] uppercase">
                    {isZh ? "贴金成色" : "GOLD LEAF"}
                  </dt>
                  <dd className="ilm-mono mt-0.5 font-semibold text-[var(--ilm-ochre-text)]">
                    {activeRecord.goldKarat}
                  </dd>
                </div>
                <div>
                  <dt className="ilm-mono text-[10px] text-[var(--ilm-ink-muted)] uppercase">
                    {isZh ? "羊皮纸叶数" : "FOLIOS"}
                  </dt>
                  <dd className="ilm-mono mt-0.5 font-semibold text-[var(--ilm-ink)]">
                    {activeRecord.leaves} ff.
                  </dd>
                </div>
                <div>
                  <dt className="ilm-mono text-[10px] text-[var(--ilm-ink-muted)] uppercase">
                    {isZh ? "修复品相" : "STATUS"}
                  </dt>
                  <dd className="mt-0.5">
                    <IlmBadge tone={activeRecord.state.tone}>
                      {isZh ? activeRecord.state.zh : activeRecord.state.en}
                    </IlmBadge>
                  </dd>
                </div>
              </dl>

              <div className="flex flex-wrap gap-2 pt-1">
                <IlmButton size="sm" variant="lapis" className="flex-1">
                  <IlmIcon icon={BookOpen} size="xs" />
                  {isZh ? "调阅高清影叶" : "Open Facsimile"}
                </IlmButton>
                <IlmButton size="sm" variant="vellum">
                  <IlmIcon icon={ScrollText} size="xs" />
                  {isZh ? "书帖卡" : "Collation"}
                </IlmButton>
              </div>
            </div>
          </IlmFolioFrame>
        </div>
      </div>
    </div>
  );
}
