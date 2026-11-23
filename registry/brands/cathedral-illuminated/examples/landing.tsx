import { BookMarked, BookOpen, Crown, Feather, Sparkles } from "lucide-react";
import * as React from "react";
import {
  IlmBadge,
  IlmButton,
  IlmCathedralSeal,
  IlmDropCap,
  IlmFolioFrame,
  IlmIcon,
  IlmMiniaturePlate,
  IlmRubricDivider,
  type IlmPigmentTone,
  type IlmPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedFolio {
  id: string;
  shelfmark: string;
  rubric: string;
  plate: IlmPlateId;
  dropCap: { zh: string; en: string };
  capTone: IlmPigmentTone;
  title: { zh: string; en: string };
  latin: string;
  scribe: string;
  date: string;
  pigments: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const FEATURED_FOLIOS: ReadonlyArray<FeaturedFolio> = [
  {
    id: "rose",
    shelfmark: "AASC · MS. 1348 · FOL. 14r",
    rubric: "¶ DE LUMINE CATHEDRALIS",
    plate: "rose-window",
    dropCap: { zh: "光", en: "L" },
    capTone: "lapis",
    title: { zh: "大教堂玫瑰花窗泥金卷", en: "Codex of the Cathedral Rose" },
    latin: "Incipit tractatus de luce et lapide lazuli",
    scribe: "Magister Anselmus",
    date: "A.D. 1348",
    pigments: {
      zh: "阿富汗青金石 · 23.5K 贴金 · 辰砂",
      en: "Badakhshan Lapis · 23.5K Gold · Cinnabar",
    },
    summary: {
      zh: "以七次温蜜淘洗的青金石群青铺就尖拱玫瑰窗底色，辅以打磨金箔花边与朱砂章节起首，展现十四世纪抄经室最高等级的彩绘建筑秩序。",
      en: "Seven-washed Afghan lapis ultramarine anchors the lancet rose tracery beneath burnished gold-leaf fillets and vermilion chapter rubrics.",
    },
  },
  {
    id: "lectern",
    shelfmark: "AASC · MS. 1356 · FOL. 42v",
    rubric: "¶ ORDO SCRIPTORII",
    plate: "scriptorium-lectern",
    dropCap: { zh: "卷", en: "S" },
    capTone: "vermilion",
    title: { zh: "抄经室双栏注疏范本", en: "Glossed Scriptorium Lectern Folio" },
    latin: "De regula calami et glossa ordinaria",
    scribe: "Soror Hildegardis",
    date: "A.D. 1356",
    pigments: {
      zh: "铁胆墨 · 朱砂首字红 · 羊皮纸本色",
      en: "Iron-Gall Ink · Vermilion Rubric · Calfskin Vellum",
    },
    summary: {
      zh: "确立正文与外栏学者边注（Glossa Ordinaria）的黄金宽窄比例，使正文抄录、朱笔勘误与跨世纪注释同页共生。",
      en: "Establishes the canonical ratio between central rubricated prose and outer marginalia rails so commentary coexists cleanly on one vellum leaf.",
    },
  },
  {
    id: "astrolabe",
    shelfmark: "AASC · MS. 1372 · FOL. 88r",
    rubric: "¶ SPHERA CAELESTIS",
    plate: "celestial-astrolabe",
    dropCap: { zh: "星", en: "C" },
    capTone: "ochre",
    title: { zh: "天体星盘与黄道历书", en: "Celestial Astrolabe & Kalendarium" },
    latin: "Tabulae motuum stellarum et graduum",
    scribe: "Fr. Bernardus",
    date: "A.D. 1372",
    pigments: {
      zh: "夜空群青 · 鎏金黄道环 · 铜绿刻度",
      en: "Nocturnal Ultramarine · Gilded Ecliptic · Verdigris",
    },
    summary: {
      zh: "在深邃群青星幕上以贴金黄道偏心圆与朱砂游标记录四季节气与星辰高度，兼具天文测量精度与教堂泥金庄严。",
      en: "Plots seasonal altitudes and ecliptic rings in burnished ochre-gold and vermilion over a starred ultramarine vault.",
    },
  },
];

export default function CathedralIlluminatedLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(FEATURED_FOLIOS[0].id);
  const [showRuling, setShowRuling] = React.useState(true);
  const [showGoldFillet, setShowGoldFillet] = React.useState(true);

  const active = FEATURED_FOLIOS.find((item) => item.id === activeId) ?? FEATURED_FOLIOS[0];

  const tenets = [
    {
      code: "¶ 01 · VELLUM STRATA",
      icon: BookOpen,
      title: isZh ? "羊皮纸温润层阶与烛光暗夜" : "Aged Vellum & Candlelight Obsidian",
      body: isZh
        ? "浅色模式立于温润陈年羊皮纸与边栏底色，暗夜模式切换至烛光抄经室黑曜橡木讲台，全量正文字色与柔和徽章均超越 4.5:1 AA 门槛。"
        : "Warm parchment vellum steps naturally into candlelight scriptorium obsidian, preserving verified WCAG 2.1 AA legibility across every ink and pigment register.",
    },
    {
      code: "¶ 02 · LAPIS & RUBRIC",
      icon: Feather,
      title: isZh ? "青金石主权与朱砂结构批注" : "Lapis Sovereignty & Vermilion Rubrication",
      body: isZh
        ? "阿富汗青金石群青执掌核心交互与键盘焦点，朱砂红专责章节起首、段落符（¶）与勘误提醒，鎏金赭石线条勾勒外框而不夺正文锋芒。"
        : "Lapis ultramarine governs primary action and focus rings, vermilion marks rubrics and alerts, and burnished ochre-gold fillets frame chambers with quiet dignity.",
    },
    {
      code: "¶ 03 · MARGINALIA",
      icon: Crown,
      title: isZh ? "历史首字下沉与双栏边注" : "Historiated Drop-Caps & Gloss Rails",
      body: isZh
        ? "以纯 SVG 哥特微缩插图与鎏金首字下沉统领篇章节奏，正文右侧常设学者边注批语栏，避免隐藏气泡割裂深度阅读。"
        : "Pure-SVG Gothic miniatures and gilded drop-caps anchor chapter rhythm alongside persistent scholarly marginalia rails designed for deep comparative reading.",
    },
  ];

  const codexVolumes = [
    {
      code: "MS. 1348 · QUIRE I–VIII",
      leaves: isZh ? "128 页羊皮纸" : "128 Vellum Leaves",
      title: isZh
        ? "奥尔登大教堂日课诗篇与玫瑰窗泥金志"
        : "Alden Abbey Psalter & Rose Window Illumination",
      status: isZh ? "特藏展出" : "ON DISPLAY",
      tone: "lapis" as const,
    },
    {
      code: "MS. 1356 · QUIRE I–VI",
      leaves: isZh ? "96 页羊皮纸" : "96 Vellum Leaves",
      title: isZh
        ? "双栏学者边注法典与朱砂校勘汇编"
        : "Glossed Commentary Codex & Rubric Collation",
      status: isZh ? "朱批审校" : "RUBRICATED",
      tone: "vermilion" as const,
    },
    {
      code: "MS. 1372 · QUIRE I–V",
      leaves: isZh ? "84 页羊皮纸" : "84 Vellum Leaves",
      title: isZh
        ? "星盘历法、草药志与修道院矿物颜料谱"
        : "Astrolabe Kalendarium & Mineral Pigment Compendium",
      status: isZh ? "完整保存" : "CONSERVED",
      tone: "verdigris" as const,
    },
  ];

  return (
    <div
      className={`ilm-root min-h-full w-full overflow-x-hidden ${showRuling ? "ilm-vellum-ruling" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Cathedral Scriptorium Masthead */}
        <header className="ilm-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <IlmCathedralSeal className="h-11 w-11 shrink-0" />
            <div className="min-w-0">
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--ilm-vermilion-text)] uppercase">
                ALDEN ABBEY SCRIPTORIUM &amp; CODEX ARCHIVE · A.D. 1348
              </div>
              <div className="ilm-display text-lg font-bold text-[var(--ilm-ink)] sm:text-xl">
                {isZh ? "奥尔登修道院泥金抄本档案馆" : "Alden Abbey Illuminated Treasury"}
              </div>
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
                  ? "朱砂行格：开"
                  : "朱砂行格：关"
                : showRuling
                  ? "Ruling: On"
                  : "Ruling: Off"}
            </IlmButton>
            <IlmButton
              size="sm"
              variant={showGoldFillet ? "ochre" : "vellum"}
              onClick={() => setShowGoldFillet((v) => !v)}
            >
              <IlmIcon icon={Sparkles} size="xs" />
              {isZh
                ? showGoldFillet
                  ? "鎏金花边：开"
                  : "鎏金花边：关"
                : showGoldFillet
                  ? "Gold Fillet: On"
                  : "Gold Fillet: Off"}
            </IlmButton>
          </div>
        </header>

        {/* Illuminated Folio Hero (7 / 5 Asymmetric Codex Split) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <IlmFolioFrame
            className="lg:col-span-7"
            shelfmark={active.shelfmark}
            rubric={active.rubric}
            title={isZh ? active.title.zh : active.title.en}
            subtitle={active.latin}
          >
            <div className="flex items-start gap-4">
              <IlmDropCap
                letter={isZh ? active.dropCap.zh : active.dropCap.en}
                tone={active.capTone}
                size="lg"
              />
              <div className="min-w-0 flex-1 space-y-2.5">
                <p className="ilm-serif text-[17px] leading-[1.68] text-[var(--ilm-ink-secondary)]">
                  {isZh ? active.summary.zh : active.summary.en}
                </p>
                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <IlmBadge tone="lapis">{active.date}</IlmBadge>
                  <IlmBadge tone="ochre">{active.scribe}</IlmBadge>
                  <IlmBadge tone="verdigris">{isZh ? "羊皮纸双极性" : "DUAL VELLUM"}</IlmBadge>
                </div>
              </div>
            </div>

            <IlmRubricDivider
              className="my-5"
              label={isZh ? "切换馆藏泥金插图" : "SELECT ILLUMINATED FOLIO"}
            />

            <div className="flex flex-wrap gap-2">
              {FEATURED_FOLIOS.map((item) => {
                const selected = item.id === active.id;
                return (
                  <IlmButton
                    key={item.id}
                    size="sm"
                    variant={selected ? "lapis" : "vellum"}
                    onClick={() => setActiveId(item.id)}
                  >
                    {isZh ? item.title.zh : item.title.en}
                  </IlmButton>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: "var(--ilm-bg-gloss)",
                borderColor: "var(--ilm-border)",
              }}
              className="mt-5 rounded-[2px] border p-3.5"
            >
              <div className="ilm-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--ilm-vermilion-text)] uppercase">
                ¶ {isZh ? "矿物颜料配方与装帧记要" : "MINERAL PIGMENT & GILDING PROVENANCE"}
              </div>
              <div className="mt-1 text-sm font-medium text-[var(--ilm-ink)]">
                {isZh ? active.pigments.zh : active.pigments.en}
              </div>
            </div>
          </IlmFolioFrame>

          {/* Right Miniature Plate Chamber */}
          <IlmFolioFrame
            className="lg:col-span-5"
            tone="surface"
            shelfmark="ILLUMINATED MINIATURE PLATE"
            rubric={active.date}
          >
            <div key={active.id} className="ilm-leaf-unfold space-y-4">
              <div
                style={{
                  borderColor: "var(--ilm-border-strong)",
                  backgroundColor: "var(--ilm-bg-elevated)",
                }}
                className="overflow-hidden rounded-[2px] border p-2"
              >
                <IlmMiniaturePlate
                  plate={active.plate}
                  showGoldFillet={showGoldFillet}
                  showRuling={showRuling}
                  className="h-56 w-full"
                />
              </div>

              <div className="ilm-gloss-rail rounded-[2px] p-3.5">
                <div className="ilm-mono text-[10px] font-bold tracking-[0.12em] text-[var(--ilm-ochre-text)] uppercase">
                  ¶ {isZh ? "抄经室装帧注记" : "SCRIPTORIUM COLOPHON"}
                </div>
                <p className="ilm-serif mt-1 text-sm leading-relaxed text-[var(--ilm-ink-secondary)]">
                  {isZh
                    ? "每一幅纯 SVG 哥特微缩插图皆经由 --ilm-* 令牌驱动，在陈年羊皮纸浅色与烛光抄经室黑曜暗夜之间无损切换。"
                    : "Every clean-room pure-SVG Gothic miniature routes strictly through --ilm-* tokens, inverting seamlessly between sunlit vellum and candlelight obsidian."}
                </p>
              </div>
            </div>
          </IlmFolioFrame>
        </div>

        {/* Three Scriptorium Craft Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((t) => (
            <IlmFolioFrame key={t.code} tone="elevated" shelfmark={t.code} goldRule={false}>
              <div className="flex items-center gap-2.5 text-[var(--ilm-lapis-text)]">
                <IlmIcon icon={t.icon} size="md" />
                <h3 className="ilm-display text-base font-bold text-[var(--ilm-ink)]">{t.title}</h3>
              </div>
              <p className="mt-2.5 text-[13.5px] leading-relaxed text-[var(--ilm-ink-secondary)]">
                {t.body}
              </p>
            </IlmFolioFrame>
          ))}
        </div>

        {/* Treasury Volumes Band */}
        <IlmFolioFrame
          tone="surface"
          shelfmark="TREASURY HOLDINGS · PERMANENT EXHIBITION"
          rubric="¶ III CODICES"
          title={isZh ? "奥尔登修道院三大镇馆泥金卷" : "Three Canonical Illuminated Holdings"}
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {codexVolumes.map((vol) => (
              <div
                key={vol.code}
                style={{
                  backgroundColor: "var(--ilm-bg-elevated)",
                  borderColor: "var(--ilm-border-strong)",
                }}
                className="flex min-w-0 flex-col justify-between rounded-[2px] border p-4"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="ilm-mono text-[10px] font-semibold text-[var(--ilm-ink-muted)]">
                      {vol.code}
                    </span>
                    <IlmBadge tone={vol.tone}>{vol.status}</IlmBadge>
                  </div>
                  <div className="ilm-display mt-2.5 text-[15px] leading-snug font-bold text-[var(--ilm-ink)]">
                    {vol.title}
                  </div>
                </div>
                <div className="ilm-mono mt-3 border-t border-[var(--ilm-border)] pt-2 text-[10.5px] font-medium text-[var(--ilm-ochre-text)]">
                  {vol.leaves}
                </div>
              </div>
            ))}
          </div>
        </IlmFolioFrame>
      </div>
    </div>
  );
}
