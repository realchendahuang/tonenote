import {
  ArrowRight,
  Calendar,
  Check,
  Compass,
  Flame,
  Landmark,
  MapPin,
  Palette,
  Ruler,
  Shapes,
} from "lucide-react";
import * as React from "react";
import {
  GeoArchCard,
  GeoBadge,
  GeoButton,
  GeoIcon,
  GeoKhatamBorder,
  GeoKhatamMark,
  GeoTessellationCanvas,
  type GeoArchStyle,
  type GeoFoldOrder,
  type GeoGlazePalette,
  type GeoLocale,
} from "../primitives";

interface CourtyardStudy {
  id: string;
  code: string;
  folds: GeoFoldOrder;
  glaze: GeoGlazePalette;
  arch: GeoArchStyle;
  title: { zh: string; en: string };
  provenance: { zh: string; en: string };
  note: { zh: string; en: string };
  specs: string;
}

const COURTYARD_STUDIES: CourtyardStudy[] = [
  {
    id: "khatam-08",
    code: "PLATE I · 8-FOLD",
    folds: 8,
    glaze: "lapis",
    arch: "ogee",
    title: { zh: "狮子庭院八芒青金星纹", en: "Court of Lions 8-Fold Khatam" },
    provenance: { zh: "格拉纳达 · 1362 釉砖复刻", en: "Granada · Alhambra Dado Study" },
    note: {
      zh: "双正方形 45° 交错构成八芒星核，皇家青金石蓝与松石绿相间镶嵌，1.5mm 石灰浆细缝锁边。",
      en: "Two rotated squares interlaced at 45° inside a royal cobalt and glazed turquoise ceramic dado with 1.5mm lime grout.",
    },
    specs: "45° RADIAL · 64 TESSERAE / M² · 1040°C",
  },
  {
    id: "girih-10",
    code: "PLATE II · 10-FOLD",
    folds: 10,
    glaze: "turquoise",
    arch: "horseshoe",
    title: { zh: "非斯水院十瓣吉里赫花砖", en: "Fez Fountain 10-Fold Girih" },
    provenance: { zh: "非斯老城 · 铜绿釉彩水渠", en: "Fez Medina · Glazed Courtyard Pool" },
    note: {
      zh: "以 36° 黄金十等分圆规起稿，低温铜矿松石釉在日光水面折射出层次分明的冰裂质感。",
      en: "Drafted on 36° decagonal compass divisions; copper-oxide turquoise glaze catches sunlit courtyard reflections.",
    },
    specs: "36° RADIAL · 96 TESSERAE / M² · 1015°C",
  },
  {
    id: "celestial-12",
    code: "PLATE III · 12-FOLD",
    folds: 12,
    glaze: "brass",
    arch: "pointed",
    title: { zh: "星象穹顶十二芒黄铜星图", en: "Celestial Vault 12-Fold Brass Star" },
    provenance: { zh: "科尔多瓦 · 泥金手抄扉页", en: "Cordoba · Illuminated Frontispiece" },
    note: {
      zh: "十二等分 30° 辐射星图，结合锻磨黄铜金线与深青金夜幕底色，常用于穹顶藻井与礼拜壁龛。",
      en: "Twelve-point 30° radiating rosette pairing burnished brass strapwork against deep celestial lapis.",
    },
    specs: "30° RADIAL · 128 TESSERAE / M² · 1060°C",
  },
];

const GLAZE_SHOWCASE: {
  id: GeoGlazePalette;
  code: string;
  mineral: string;
  temp: string;
  name: { zh: string; en: string };
  desc: { zh: string; en: string };
  folds: GeoFoldOrder;
}[] = [
  {
    id: "lapis",
    code: "GLZ-01 · COBALT",
    mineral: "CoO · LAPIS",
    temp: "1040°C",
    name: { zh: "皇家青金石釉", en: "Royal Cobalt Lapis" },
    desc: {
      zh: "高纯钴蓝矿釉在手工灰陶胎上烧出深邃夜空光泽，为星纹中轴奠定庄重基调。",
      en: "Deep cobalt oxide glaze fired over hand-cut clay to anchor star cores with noble depth.",
    },
    folds: 8,
  },
  {
    id: "turquoise",
    code: "GLZ-02 · FEZ",
    mineral: "CuO · ALKALI",
    temp: "1015°C",
    name: { zh: "非斯松石水釉", en: "Fez Glazed Turquoise" },
    desc: {
      zh: "碱釉铜绿呈现清透池水青碧色，常与暖雪花石膏石壁相映，平衡烈日下的庭院暑气。",
      en: "Alkaline copper turquoise evokes shaded courtyard fountains against sun-warmed alabaster.",
    },
    folds: 10,
  },
  {
    id: "brass",
    code: "GLZ-03 · LUSTRE",
    mineral: "SnO₂ · BRASS",
    temp: "980°C",
    name: { zh: "锻磨黄铜虹彩釉", en: "Burnished Brass Lustre" },
    desc: {
      zh: "二次还原窑低温金属虹彩，沿八芒星编带边缘勾勒温润古金折光而不流于浮华。",
      en: "Second-fire reduction lustre tracing star strapwork with restrained metallic warmth.",
    },
    folds: 12,
  },
  {
    id: "alhambra",
    code: "GLZ-04 · TIN",
    mineral: "SnO₂ · IVORY",
    temp: "1030°C",
    name: { zh: "雪花石膏锡白釉", en: "Alabaster Tin White" },
    desc: {
      zh: "乳润米白锡釉充当几何留白与编带骨筋，让青金与松石彩砖呼吸舒展。",
      en: "Creamy tin-white ceramic ribs providing architectural breathing room between bold glazes.",
    },
    folds: 6,
  },
];

const ATELIER_VISITS = [
  {
    id: "visit-1",
    hall: "HALL 01 · CARVING",
    slot: "THU 10:30–12:30",
    title: {
      zh: "圆规几何起稿与八芒星手切陶片课",
      en: "Compass Drafting & Hand-Chiseled Zellige Session",
    },
    detail: {
      zh: "含手工铁斧（Menqach）、1040°C 素烧釉片与石膏拓模",
      en: "Includes hand adze (menqach), fired glaze blanks & plaster mold",
    },
  },
  {
    id: "visit-2",
    hall: "HALL 02 · COURTYARD",
    slot: "SAT 15:00–17:30",
    title: {
      zh: "建筑师私人庭院花砖定制面谈",
      en: "Architectural Courtyard & Arch Commission Briefing",
    },
    detail: {
      zh: "一对一审阅立面比例、马蹄拱弧度与户外抗冻釉料样板",
      en: "1:1 elevation proportion review, arch templating & frost-proof glaze boards",
    },
  },
];

export default function IslamicGeometricLanding({ locale = "zh" }: { locale?: GeoLocale }) {
  const isZh = locale === "zh";
  const [activeStudyId, setActiveStudyId] = React.useState<string>("khatam-08");
  const [showCompass, setShowCompass] = React.useState(true);
  const [bookedIds, setBookedIds] = React.useState<string[]>(["visit-1"]);

  const activeStudy = COURTYARD_STUDIES.find((s) => s.id === activeStudyId) ?? COURTYARD_STUDIES[0];

  const toggleBooking = (id: string) => {
    setBookedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="geo-root min-h-full w-full overflow-x-hidden">
      <GeoKhatamBorder variant="frieze" />

      <div className="mx-auto max-w-[1220px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Qasr Tessera Studio Monumental Header
         * ================================================================ */}
        <header className="mb-12">
          <div
            style={{
              borderColor: "var(--geo-gold)",
              backgroundColor: "var(--geo-bg-surface)",
              borderRadius: "var(--geo-radius-tile)",
            }}
            className="mb-8 flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <GeoKhatamMark className="h-8 w-8 shrink-0" />
              <div className="min-w-0">
                <div className="geo-display truncate text-sm font-bold tracking-[0.08em] uppercase text-[var(--geo-ink)]">
                  {isZh ? "星纹釉彩工坊 · QASR TESSERA" : "QASR TESSERA STUDIO"}
                </div>
                <div className="geo-mono truncate text-[10px] text-[var(--geo-ink-muted)]">
                  {isZh
                    ? "建筑几何泽利吉陶瓷工坊 · 格拉纳达 / 非斯谱系"
                    : "ARCHITECTURAL ZELLIGE & GEOMETRIC TILEWORK ATELIER"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GeoBadge tone="turquoise">
                <GeoIcon icon={Flame} size="xs" />
                <span>KILN 1040°C · READY</span>
              </GeoBadge>
              <GeoBadge tone="gold">
                <GeoIcon icon={Compass} size="xs" />
                <span>6 · 8 · 10 · 12 FOLD</span>
              </GeoBadge>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            {/* Hero Copy (7 cols) */}
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <GeoBadge tone="cobalt">
                  <GeoIcon icon={Landmark} size="xs" />
                  <span>{isZh ? "阿尔罕布拉泽利吉建筑谱系" : "ALHAMBRA ZELLIGE LINEAGE"}</span>
                </GeoBadge>
                <span className="geo-mono text-[11px] font-semibold text-[var(--geo-gold-text)]">
                  {activeStudy.code}
                </span>
              </div>

              <h1 className="geo-display text-[clamp(2rem,4.8vw,3.75rem)] leading-[1.06] font-bold text-[var(--geo-ink)]">
                {isZh
                  ? "以圆规织就永恒星纹，以三釉映照庭院光影"
                  : "Woven by Compass, Fired in Cobalt, Turquoise & Brass"}
              </h1>

              <p className="mt-4 max-w-2xl text-sm leading-[1.8] text-[var(--geo-ink-secondary)] sm:text-base">
                {isZh
                  ? "星纹釉彩工坊承袭摩尔建筑泽利吉手工切砖与泥金几何抄本工艺，将八芒星（Khatam）、十瓣吉里赫（Girih）与马蹄尖拱化为可自由分度、精准烧制的当代建筑釉面与庭院装饰体系。"
                  : "Qasr Tessera Studio translates centuries of Alhambra zellige masonry and illuminated star geometry into custom architectural arches, hand-glazed ceramic walls, and precision compass templates."}
              </p>

              {/* Interactive Study Switcher Strip */}
              <div className="mt-6 flex flex-wrap items-center gap-2.5">
                {COURTYARD_STUDIES.map((study) => {
                  const active = study.id === activeStudy.id;
                  return (
                    <GeoButton
                      key={study.id}
                      size="sm"
                      variant={active ? "cobalt" : "outline"}
                      onClick={() => setActiveStudyId(study.id)}
                    >
                      <GeoIcon icon={Shapes} size="xs" />
                      <span>{isZh ? `${study.folds} 瓣星纹` : `${study.folds}-Fold`}</span>
                    </GeoButton>
                  );
                })}
                <GeoButton
                  size="sm"
                  variant={showCompass ? "gold" : "outline"}
                  onClick={() => setShowCompass((v) => !v)}
                >
                  <GeoIcon icon={Compass} size="xs" />
                  <span>
                    {showCompass
                      ? isZh
                        ? "隐藏圆规辅助线"
                        : "Hide Compass Lines"
                      : isZh
                        ? "显示圆规辅助线"
                        : "Show Compass Lines"}
                  </span>
                </GeoButton>
              </div>
            </div>

            {/* Hero Pointed-Arch Medallion Showcase (5 cols) */}
            <div className="min-w-0 lg:col-span-5">
              <GeoArchCard
                arch={activeStudy.arch}
                title={isZh ? activeStudy.title.zh : activeStudy.title.en}
                subtitle={isZh ? activeStudy.provenance.zh : activeStudy.provenance.en}
                badge={
                  <GeoBadge tone="gold">
                    <span>{activeStudy.folds}-FOLD</span>
                  </GeoBadge>
                }
              >
                <GeoTessellationCanvas
                  folds={activeStudy.folds}
                  glaze={activeStudy.glaze}
                  showCompass={showCompass}
                />
                <p className="mt-3.5 text-xs leading-relaxed text-[var(--geo-ink-secondary)]">
                  {isZh ? activeStudy.note.zh : activeStudy.note.en}
                </p>
                <div
                  style={{ borderColor: "var(--geo-rule)" }}
                  className="geo-mono mt-3 flex items-center justify-between gap-2 border-t pt-2.5 text-[10px] font-semibold text-[var(--geo-cobalt-text)]"
                >
                  <span className="truncate">{activeStudy.specs}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const idx = COURTYARD_STUDIES.findIndex((s) => s.id === activeStudy.id);
                      setActiveStudyId(COURTYARD_STUDIES[(idx + 1) % COURTYARD_STUDIES.length].id);
                    }}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 text-[var(--geo-gold-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
                  >
                    <span>{isZh ? "下一拓本" : "NEXT"}</span>
                    <GeoIcon icon={ArrowRight} size="xs" />
                  </button>
                </div>
              </GeoArchCard>
            </div>
          </div>
        </header>

        <GeoKhatamBorder variant="divider" className="mb-12" />

        {/* ================================================================
         * 2. Four Signature Zellige Ceramic Glaze Studies
         * ================================================================ */}
        <section className="mb-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                {isZh ? "MINERAL GLAZES · 四大矿石陶瓷釉色" : "MINERAL GLAZES · CERAMIC PALETTE"}
              </span>
              <h2 className="geo-display mt-1 text-2xl font-bold text-[var(--geo-ink)] sm:text-3xl">
                {isZh
                  ? "手工灰陶坯体与传统矿物釉配方"
                  : "Hand-Cut Clay Bodies & Mineral Glaze Formulas"}
              </h2>
            </div>
            <GeoBadge tone="muted">
              <GeoIcon icon={Palette} size="xs" />
              <span>{isZh ? "手工施釉 · 还原窑烧成" : "HAND-DIPPED · REDUCTION FIRED"}</span>
            </GeoBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {GLAZE_SHOWCASE.map((item) => (
              <article
                key={item.id}
                style={{
                  borderColor: "var(--geo-rule-strong)",
                  backgroundColor: "var(--geo-bg-surface)",
                  borderRadius: "var(--geo-radius-tile)",
                }}
                className="flex min-w-0 flex-col border p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="geo-mono text-[10px] font-bold text-[var(--geo-cobalt-text)]">
                    {item.code}
                  </span>
                  <span className="geo-mono text-[10px] text-[var(--geo-gold-text)]">
                    {item.temp}
                  </span>
                </div>

                <GeoTessellationCanvas folds={item.folds} glaze={item.id} className="mb-3" />

                <h3 className="geo-display text-sm font-bold text-[var(--geo-ink)]">
                  {isZh ? item.name.zh : item.name.en}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--geo-ink-secondary)]">
                  {isZh ? item.desc.zh : item.desc.en}
                </p>
                <div
                  style={{ borderColor: "var(--geo-rule)" }}
                  className="geo-mono mt-3 flex items-center justify-between border-t pt-2.5 text-[10px] text-[var(--geo-ink-muted)]"
                >
                  <span>{item.mineral}</span>
                  <span>{item.folds}-FOLD</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 3. Architectural Commission & Atelier Session Strip
         * ================================================================ */}
        <section
          style={{
            borderColor: "var(--geo-gold)",
            backgroundColor: "var(--geo-bg-surface)",
            borderRadius: "var(--geo-radius-tile)",
          }}
          className="geo-tessera-bg border p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="geo-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--geo-gold-text)]">
                {isZh
                  ? "ATELIER COMMISSION · 工坊研习与庭院定制"
                  : "ATELIER SESSIONS · COURTYARD COMMISSIONS"}
              </span>
              <h2 className="geo-display mt-1 text-2xl font-bold text-[var(--geo-ink)]">
                {isZh
                  ? "预约几何切砖工坊或建筑立面顾问"
                  : "Reserve a Tile-Cutting Bench or Elevation Review"}
              </h2>
            </div>
            <span className="geo-mono inline-flex items-center gap-1.5 text-xs text-[var(--geo-ink-muted)]">
              <GeoIcon icon={MapPin} size="xs" />
              <span>{isZh ? "阿尔拜辛陶瓷院 · 4 号窑" : "ALBAICÍN CERAMIC COURT · KILN 04"}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ATELIER_VISITS.map((visit) => {
              const booked = bookedIds.includes(visit.id);
              return (
                <div
                  key={visit.id}
                  style={{
                    borderColor: booked ? "var(--geo-cobalt)" : "var(--geo-rule-strong)",
                    backgroundColor: "var(--geo-bg-elevated)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-4 rounded-[4px] border p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="mb-1.5 flex flex-wrap items-center gap-2">
                      <GeoBadge tone="cobalt">
                        <GeoIcon icon={Ruler} size="xs" />
                        <span>{visit.hall}</span>
                      </GeoBadge>
                      <span className="geo-mono inline-flex items-center gap-1 text-[11px] text-[var(--geo-gold-text)]">
                        <GeoIcon icon={Calendar} size="xs" />
                        <span>{visit.slot}</span>
                      </span>
                    </div>
                    <h3 className="text-sm font-semibold text-[var(--geo-ink)]">
                      {isZh ? visit.title.zh : visit.title.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--geo-ink-muted)]">
                      {isZh ? visit.detail.zh : visit.detail.en}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <GeoButton
                      size="sm"
                      variant={booked ? "turquoise" : "cobalt"}
                      onClick={() => toggleBooking(visit.id)}
                    >
                      <GeoIcon icon={booked ? Check : Landmark} size="xs" />
                      <span>
                        {booked
                          ? isZh
                            ? "已登记席位"
                            : "Reserved"
                          : isZh
                            ? "预约到访"
                            : "Reserve"}
                      </span>
                    </GeoButton>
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
