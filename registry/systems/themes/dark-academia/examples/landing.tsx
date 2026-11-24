import {
  ArrowRight,
  BookOpen,
  Calendar,
  Clock,
  Landmark,
  Library,
  MapPin,
  ScrollText,
  Stamp,
} from "lucide-react";
import * as React from "react";
import {
  AcademiaBadge,
  AcademiaButton,
  AcademiaCrestMark,
  AcademiaFolioPlate,
  AcademiaIcon,
  AcademiaIndexCard,
  AcademiaOrnamentalRule,
  AcademiaRomanTabs,
  type AcademiaPlateKind,
} from "../primitives";

type LandingLocale = "zh" | "en";
type VolumeKey = "I" | "II" | "III";

interface ExhibitionVolume {
  key: VolumeKey;
  folioCode: string;
  term: { zh: string; en: string };
  kicker: { zh: string; en: string };
  title: { zh: string; en: string };
  epigraph: { zh: string; en: string };
  summary: { zh: string; en: string };
  plate: AcademiaPlateKind;
  plateCaption: { zh: string; en: string };
  curator: { zh: string; en: string };
  holdingsCount: string;
}

const VOLUMES: Record<VolumeKey, ExhibitionVolume> = {
  I: {
    key: "I",
    folioCode: "VOL. I · MS. 408.B",
    term: { zh: "冬季学期特展 · 2026", en: "MICHAELMAS EXHIBITION · 2026" },
    kicker: { zh: "稀见手稿馆 · 天体与历算", en: "RARE MANUSCRIPTS · CELESTIAL ATLASES" },
    title: {
      zh: "黄铜星盘与中世纪书房的苍穹秩序",
      en: "Brass Astrolabes & the Vaulted Heavens of the Scriptorium",
    },
    epigraph: {
      zh: "“凡以墨笔测绘星辰者，皆在羊皮纸上为时间筑起回廊。”",
      en: "“Whoever charts the constellations in iron gall builds a cloister against forgetting.”",
    },
    summary: {
      zh: "遴选本馆西翼金库所藏三十二件十六世纪天文学手稿、黄道铜版星图及大学天文讲座手记，完整呈现文艺复兴学者以圆规与墨水重建宇宙尺度的漫长谱系。",
      en: "Thirty-two sixteenth-century astronomical codices, copperplate ecliptic tables, and collegiate lecture notebooks gathered from the West Vault, tracing how scholars measured the heavens with compass and iron-gall ink.",
    },
    plate: "astrolabe",
    plateCaption: {
      zh: "图版 I — 1642 年黄铜平纬星盘与黄道刻线摹本（MS. 408.B）",
      en: "Plate I — 1642 planispheric brass astrolabe and ecliptic ruling study (MS. 408.B)",
    },
    curator: { zh: "馆长 沈伯衡 · 西翼善本室", en: "Dr. Alistair Finch · West Rare Vault" },
    holdingsCount: "32 CODICES · 148 FOLIOS",
  },
  II: {
    key: "II",
    folioCode: "VOL. II · MS. 219.F",
    term: { zh: "古典语文学专藏 · 2026", en: "PHILOLOGY ARCHIVE · 2026" },
    kicker: { zh: "修道院抄本室 · 墨迹与校勘", en: "MONASTIC SCRIPTORIA · MARGINALIA" },
    title: {
      zh: "铁胆墨水、红泥批注与双栏羊皮卷",
      en: "Iron-Gall Ink, Rubrication & the Architecture of Marginalia",
    },
    epigraph: {
      zh: "“正文属于作者，而页边空白永远属于后世对话的学者。”",
      en: "“The center belongs to the author; the wide parchment margin belongs to every scholar who follows.”",
    },
    summary: {
      zh: "重访北廊阅览室珍藏之校勘孤本，解析抄经僧侣如何运用牛血红朱批、侧边拉丁释义与线装书脊工艺，将单册典籍延展为跨越三百年的集体学术讨论。",
      en: "Drawn from the North Gallery shelves, examining how oxblood rubrics, cross-referenced Latin glosses, and sewn linen signatures transformed solitary codices into centuries-long seminars.",
    },
    plate: "codex",
    plateCaption: {
      zh: "图版 II — 双栏手抄羊皮书页与红泥书签带比例图（MS. 219.F）",
      en: "Plate II — Double-column parchment spread with oxblood silk bookmark study (MS. 219.F)",
    },
    curator: { zh: "副馆长 陆知微 · 北廊校勘室", en: "Prof. Eleanor Vance · North Collation Room" },
    holdingsCount: "48 CODICES · 212 FOLIOS",
  },
  III: {
    key: "III",
    folioCode: "VOL. III · MS. 774.A",
    term: { zh: "博物学与建筑志 · 2026", en: "NATURAL HISTORY · 2026" },
    kicker: { zh: "松木阅览厅 · 回廊与标本", en: "PINE READING HALL · CLOISTER & FLORA" },
    title: {
      zh: "冬令回廊、压制植物志与石造书库",
      en: "Winter Cloisters, Pressed Herbaria & the Stone Library",
    },
    epigraph: {
      zh: "“石拱庇护手稿免受雨雪侵蚀，标本纸留住高地最后的秋叶。”",
      en: "“Stone vaults guard parchment from winter rain; cotton sheets hold the highland autumn intact.”",
    },
    summary: {
      zh: "汇集十九世纪植物学田野压制标本册与学院图书馆石造拱廊测绘图纸，展现博物观察与建筑几何如何在同一盏绿色台灯下彼此映照。",
      en: "Unites nineteenth-century pressed botanical folios with masonry elevation drawings of the cloister library, revealing how natural taxonomy and stone proportion met beneath the same green reading lamp.",
    },
    plate: "cloister",
    plateCaption: {
      zh: "图版 III — 奥雷利安学院南翼石拱回廊立面与中轴测绘（MS. 774.A）",
      en: "Plate III — South Cloister masonry arch elevation and central axis survey (MS. 774.A)",
    },
    curator: { zh: "研究员 周谨言 · 松木阅览室", en: "Dr. Clara Whitmore · Pine Reading Hall" },
    holdingsCount: "26 HERBARIA · 96 PLATES",
  },
};

const CATALOG_HIGHLIGHTS = [
  {
    id: "h1",
    shelfCode: "MS. 408.B",
    romanClass: "CLASSIS IV · ASTRONOMIA",
    title: { zh: "星盘历算与黄道十二宫注疏", en: "Treatise on the Brass Astrolabe" },
    author: { zh: "奥雷利乌斯·卡西奥多鲁斯 · 1642", en: "Aurelius Cassiodorus · 1642" },
    note: {
      zh: "收录二十四幅铜版黄道星图、子午线校准表与两任馆长朱墨眉批。",
      en: "Twenty-four copperplate ecliptic charts, meridian tables, and rubricated keeper annotations.",
    },
    meta: "WEST VAULT · TIER II · 148 FOLIOS",
  },
  {
    id: "h2",
    shelfCode: "MS. 219.F",
    romanClass: "CLASSIS II · PHILOLOGIA",
    title: { zh: "修道院抄本学与古典拉丁韵律", en: "Monastic Scriptoria & Prosody" },
    author: { zh: "海伦娜·冯·海德堡 · 1789", en: "Helena von Heidelberg · 1789" },
    note: {
      zh: "详述铁胆墨水煎制秘方、羊皮纸刮磨工序与双栏页边脚注规制。",
      en: "Documents iron-gall ink formulation, vellum scraping, and classical margin gloss layout.",
    },
    meta: "NORTH GALLERY · OPEN · 212 FOLIOS",
  },
  {
    id: "h3",
    shelfCode: "MS. 774.A",
    romanClass: "CLASSIS VII · BOTANICA",
    title: { zh: "高地药用植物压制标本集", en: "Pressed Flora of Northern Cloisters" },
    author: { zh: "托马斯·布莱克伍德 · 1831", en: "Thomas Blackwood · 1831" },
    note: {
      zh: "无酸亚麻手工纸装帧，保留七十余种寒地苔藓与草药根茎解剖图版。",
      en: "Sewn rag paper preserving seventy highland moss and apothecary root specimen plates.",
    },
    meta: "PINE ROOM · ARCHIVE · 96 PLATES",
  },
];

const LECTURES = [
  {
    id: "lec-1",
    roman: "I",
    date: "18 NOV · 19:00",
    hall: { zh: "胡桃木阶梯讲堂 · 东翼", en: "Walnut Amphitheater · East Wing" },
    title: {
      zh: "铁胆墨水化学与十六世纪边注修复术",
      en: "Iron-Gall Chemistry & Sixteenth-Century Marginalia Conservation",
    },
    speaker: { zh: "主讲：沈伯衡 教授", en: "Speaker: Prof. Alistair Finch" },
  },
  {
    id: "lec-2",
    roman: "II",
    date: "26 NOV · 20:00",
    hall: { zh: "松木圆顶阅览室 · 烛光夜场", en: "Pine Rotunda Hall · Candlelight Session" },
    title: {
      zh: "从栎木穿孔索引卡到数字语文学目录",
      en: "From Rod-Punched Oak Catalogs to Digital Philological Indices",
    },
    speaker: { zh: "主讲：陆知微 博士", en: "Speaker: Dr. Eleanor Vance" },
  },
  {
    id: "lec-3",
    roman: "III",
    date: "04 DEC · 18:30",
    hall: { zh: "南翼石拱回廊书斋", en: "South Cloister Study Chamber" },
    title: {
      zh: "文艺复兴黄铜星盘与大学天文学讲义",
      en: "Renaissance Brass Astrolabes & Collegiate Astronomical Syllabi",
    },
    speaker: { zh: "主讲：周谨言 研究员", en: "Speaker: Clara Whitmore, Fellow" },
  },
];

export default function DarkAcademiaLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [volumeKey, setVolumeKey] = React.useState<VolumeKey>("I");
  const [selectedCard, setSelectedCard] = React.useState<string>("h1");
  const [reservedIds, setReservedIds] = React.useState<string[]>(["lec-2"]);

  const volume = VOLUMES[volumeKey];

  const toggleReserve = (id: string) => {
    setReservedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="aca-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Collegiate Archive Masthead (Hunter Pine Band + Roman Index)
         * ================================================================ */}
        <header className="mb-12">
          <div
            style={{ borderRadius: "var(--aca-radius-card)" }}
            className="aca-pine-panel mb-6 flex flex-wrap items-center justify-between gap-3 border px-4 py-3 sm:px-6"
          >
            <div className="flex min-w-0 items-center gap-3">
              <AcademiaCrestMark className="h-7 w-7 shrink-0" />
              <div className="min-w-0">
                <div className="aca-serif text-sm font-semibold tracking-[0.14em] uppercase">
                  {isZh ? "奥雷利安学院典藏馆" : "AURELIAN COLLEGIATE ARCHIVE"}
                </div>
                <div className="aca-mono text-[10px] opacity-80">
                  EST. MDCCCLIV · RARE MANUSCRIPTS &amp; CARD CATALOG
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <AcademiaBadge tone="brass">
                <AcademiaIcon icon={Clock} size="xs" />
                <span>{isZh ? "阅览室开放至 23:00" : "READING ROOM TIL 23:00"}</span>
              </AcademiaBadge>
            </div>
          </div>

          <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
            <AcademiaRomanTabs
              value={volumeKey}
              onChange={setVolumeKey}
              options={[
                { value: "I", roman: "I", label: isZh ? "天体历算" : "Celestial Atlas" },
                { value: "II", roman: "II", label: isZh ? "修道院抄本" : "Scriptoria" },
                { value: "III", roman: "III", label: isZh ? "冬令博物" : "Naturalia" },
              ]}
            />
            <span className="aca-mono text-[11px] text-[var(--aca-brass-text)]">
              {volume.folioCode}
            </span>
          </div>

          <AcademiaOrnamentalRule numeral={`VOL. ${volume.key}`} className="mt-4" />
        </header>

        {/* ================================================================
         * 2. Hero Spread (Classical Serif + Copperplate Engraved Plate)
         * ================================================================ */}
        <section key={volume.key} className="aca-folio-settle mb-16">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <AcademiaBadge tone="oxblood">
                  <AcademiaIcon icon={Stamp} size="xs" />
                  <span>{isZh ? volume.term.zh : volume.term.en}</span>
                </AcademiaBadge>
                <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                  {isZh ? volume.kicker.zh : volume.kicker.en}
                </span>
              </div>

              <h1 className="aca-serif text-[clamp(2rem,4.8vw,3.65rem)] leading-[1.08] font-semibold tracking-[-0.015em] text-[var(--aca-ink)]">
                {isZh ? volume.title.zh : volume.title.en}
              </h1>

              <blockquote
                style={{ borderColor: "var(--aca-brass)" }}
                className="aca-serif-italic mt-5 border-l-2 pl-4 text-lg leading-[1.6] text-[var(--aca-brass-text)]"
              >
                {isZh ? volume.epigraph.zh : volume.epigraph.en}
              </blockquote>

              <p className="mt-5 max-w-[60ch] text-sm leading-[1.9] text-[var(--aca-ink-secondary)] sm:text-[15px]">
                {isZh ? volume.summary.zh : volume.summary.en}
              </p>

              {/* Archival Ledger Metrics Strip */}
              <div
                style={{
                  borderColor: "var(--aca-rule)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="mt-6 grid grid-cols-1 gap-4 border p-4 sm:grid-cols-2"
              >
                <div className="min-w-0">
                  <div className="aca-smallcaps text-[10px] text-[var(--aca-ink-muted)]">
                    {isZh ? "策展与保管" : "CURATOR & VAULT"}
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--aca-ink)]">
                    {isZh ? volume.curator.zh : volume.curator.en}
                  </div>
                </div>
                <div className="min-w-0">
                  <div className="aca-smallcaps text-[10px] text-[var(--aca-ink-muted)]">
                    {isZh ? "展陈卷宗" : "EXHIBITED HOLDINGS"}
                  </div>
                  <div className="aca-mono mt-1 text-xs text-[var(--aca-brass-text)]">
                    {volume.holdingsCount}
                  </div>
                </div>
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <AcademiaButton
                  variant="brass"
                  onClick={() =>
                    setVolumeKey(volumeKey === "I" ? "II" : volumeKey === "II" ? "III" : "I")
                  }
                >
                  <AcademiaIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "翻阅下一卷展陈" : "Turn to Next Volume"}</span>
                  <AcademiaIcon icon={ArrowRight} size="xs" />
                </AcademiaButton>
                <AcademiaButton
                  variant="pine"
                  onClick={() =>
                    setSelectedCard(volumeKey === "I" ? "h1" : volumeKey === "II" ? "h2" : "h3")
                  }
                >
                  <AcademiaIcon icon={ScrollText} size="xs" />
                  <span>{isZh ? "定位目录索引卡" : "Locate Catalog Card"}</span>
                </AcademiaButton>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div
                style={{
                  borderColor: "var(--aca-rule-strong)",
                  backgroundColor: "var(--aca-bg-surface)",
                  borderRadius: "var(--aca-radius-card)",
                }}
                className="border p-4"
              >
                <AcademiaFolioPlate
                  kind={volume.plate}
                  plateLabel={volume.folioCode}
                  aspect="portrait"
                />
                <div style={{ borderColor: "var(--aca-rule)" }} className="mt-3.5 border-t pt-3">
                  <div className="aca-smallcaps text-[10px] text-[var(--aca-brass-text)]">
                    {isZh ? "善本铜版图注" : "ENGRAVED FOLIO PLATE"}
                  </div>
                  <p className="aca-serif-italic mt-1 text-sm text-[var(--aca-ink-muted)]">
                    {isZh ? volume.plateCaption.zh : volume.plateCaption.en}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================
         * 3. Library Index Card Catalog Preview (Ruled Cards + Rod Punch)
         * ================================================================ */}
        <section className="mb-16">
          <AcademiaOrnamentalRule numeral="CATALOGUS" className="mb-8" />

          <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh
                  ? "SECTIO II · 馆藏穿孔索引卡精选"
                  : "SECTIO II · INDEX CARD DRAWER HIGHLIGHTS"}
              </span>
              <h2 className="aca-serif mt-1 text-2xl font-semibold sm:text-3xl">
                {isZh
                  ? "栎木目录柜 · 稀见手稿检索卡"
                  : "Oak Drawer Catalog — Featured Rare Holdings"}
              </h2>
            </div>
            <AcademiaBadge tone="vellum">
              <AcademiaIcon icon={Library} size="xs" />
              <span>{isZh ? "点击卡片检视书架码" : "SELECT CARD TO FOCUS"}</span>
            </AcademiaBadge>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CATALOG_HIGHLIGHTS.map((card) => (
              <div key={card.id} className="min-w-0">
                <AcademiaIndexCard
                  shelfCode={card.shelfCode}
                  romanClass={card.romanClass}
                  title={isZh ? card.title.zh : card.title.en}
                  author={isZh ? card.author.zh : card.author.en}
                  note={isZh ? card.note.zh : card.note.en}
                  meta={card.meta}
                  selected={selectedCard === card.id}
                  onClick={() => setSelectedCard(card.id)}
                />
              </div>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 4. Winter Colloquium & Candlelight Lecture Ledger
         * ================================================================ */}
        <section
          style={{
            borderColor: "var(--aca-rule-strong)",
            backgroundColor: "var(--aca-bg-surface)",
            borderRadius: "var(--aca-radius-card)",
          }}
          className="border p-5 sm:p-8"
        >
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="aca-smallcaps text-[var(--aca-brass-text)]">
                {isZh ? "SECTIO III · 冬季烛光讲坛" : "SECTIO III · MICHAELMAS COLLOQUIUM"}
              </span>
              <h2 className="aca-serif mt-1 text-2xl font-semibold text-[var(--aca-ink)]">
                {isZh ? "学者讲座与善本研读席位登记" : "Evening Lectures & Seminar Seat Ledger"}
              </h2>
            </div>
            <span className="aca-mono text-[11px] text-[var(--aca-ink-muted)]">
              {isZh
                ? `已登记 ${reservedIds.length} 场席位`
                : `${reservedIds.length} SEATS RESERVED`}
            </span>
          </div>

          <div style={{ borderColor: "var(--aca-rule)" }} className="divide-y border-t border-b">
            {LECTURES.map((lec) => {
              const reserved = reservedIds.includes(lec.id);
              return (
                <div
                  key={lec.id}
                  style={{ borderColor: "var(--aca-rule-faint)" }}
                  className="grid grid-cols-1 gap-4 py-4 md:grid-cols-12 md:items-center"
                >
                  <div className="min-w-0 md:col-span-3">
                    <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--aca-brass-text)]">
                      <AcademiaIcon icon={Calendar} size="xs" />
                      <span className="aca-mono">{lec.date}</span>
                    </div>
                    <div className="mt-1 inline-flex items-center gap-1.5 text-xs text-[var(--aca-ink-muted)]">
                      <AcademiaIcon icon={MapPin} size="xs" />
                      <span>{isZh ? lec.hall.zh : lec.hall.en}</span>
                    </div>
                  </div>

                  <div className="min-w-0 md:col-span-6">
                    <div className="flex items-baseline gap-2">
                      <span className="aca-serif text-sm font-semibold text-[var(--aca-oxblood-text)]">
                        {lec.roman}.
                      </span>
                      <h3 className="aca-serif text-lg font-semibold text-[var(--aca-ink)]">
                        {isZh ? lec.title.zh : lec.title.en}
                      </h3>
                    </div>
                    <p className="aca-serif-italic mt-0.5 text-xs text-[var(--aca-ink-muted)]">
                      {isZh ? lec.speaker.zh : lec.speaker.en}
                    </p>
                  </div>

                  <div className="min-w-0 md:col-span-3 md:text-right">
                    <AcademiaButton
                      size="sm"
                      variant={reserved ? "oxblood" : "vellum"}
                      onClick={() => toggleReserve(lec.id)}
                    >
                      <AcademiaIcon icon={reserved ? Stamp : Landmark} size="xs" />
                      <span>
                        {reserved
                          ? isZh
                            ? "已留座"
                            : "Reserved"
                          : isZh
                            ? "登记席位"
                            : "Reserve Seat"}
                      </span>
                    </AcademiaButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
