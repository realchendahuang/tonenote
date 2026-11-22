import * as React from "react";
import { ArrowRight, Calendar, Compass, Feather, Flame, Leaf, MapPin } from "lucide-react";
import {
  ZenActionButton,
  ZenCinnabarSeal,
  ZenIcon,
  ZenInkDivider,
  ZenLatticeFrame,
  ZenSpecimenGlyph,
  ZenVerticalIndexRail,
  ZenVesselMark,
  type ZenRailItem,
  type ZenSpecimenKind,
} from "../primitives";

type Locale = "zh" | "en";
type SeasonKey = "celadon" | "ochre" | "ink";

const SEASONS: Record<
  SeasonKey,
  {
    accent: string;
    accentInk: string;
    tint: string;
    sealText: string;
    zh: {
      label: string;
      sub: string;
      tea: string;
      vessel: string;
      temp: string;
      note: string;
      glazeName: string;
    };
    en: {
      label: string;
      sub: string;
      tea: string;
      vessel: string;
      temp: string;
      note: string;
      glazeName: string;
    };
  }
> = {
  celadon: {
    accent: "var(--zen-celadon)",
    accentInk: "var(--zen-celadon-ink)",
    tint: "var(--zen-celadon-tint)",
    sealText: "春茗",
    zh: {
      label: "春茗 · 天青",
      sub: "清明雨后初釉",
      tea: "明前白毫银针 · 85°C",
      vessel: "北宋汝窑天青莲花温碗",
      temp: "1280°C 还原焰",
      note: "雨过天青云破处，釉面开片如冰，入口甘润带淡竹香。",
      glazeName: "天青釉 #63827A",
    },
    en: {
      label: "Spring Celadon",
      sub: "After-Rain Ru Glaze",
      tea: "Pre-Qingming Silver Needle · 85°C",
      vessel: "Northern Song Ru-Ware Lotus Bowl",
      temp: "1280°C Reduction Kiln",
      note: "Fine ice-crackle sky-blue glaze paired with delicate bamboo-sweet white tea.",
      glazeName: "Celadon #63827A",
    },
  },
  ochre: {
    accent: "var(--zen-ochre)",
    accentInk: "var(--zen-ochre-ink)",
    tint: "var(--zen-ochre-tint)",
    sealText: "秋山",
    zh: {
      label: "秋山 · 赭石",
      sub: "霜降岩韵老火",
      tea: "武夷老枞水仙 · 96°C",
      vessel: "龙泉窑梅子青弦纹香炉",
      temp: "1310°C 龙窑柴烧",
      note: "微火焙出苔藓与松木陈香，赭陶器壁蓄温沉稳，回甘绵长。",
      glazeName: "秋山赭 #9C6B43",
    },
    en: {
      label: "Autumn Ochre",
      sub: "Frost-Kiln Rock Roast",
      tea: "Wuyi Old-Bush Narcissus Oolong · 96°C",
      vessel: "Longquan Ribbed Stoneware Censer",
      temp: "1310°C Wood-Fired",
      note: "Slow charcoal roast yielding moss and cedar notes, held warm in iron-rich stoneware.",
      glazeName: "Autumn Ochre #9C6B43",
    },
  },
  ink: {
    accent: "var(--zen-ink)",
    accentInk: "var(--zen-ink)",
    tint: "var(--zen-bg-silk)",
    sealText: "寒墨",
    zh: {
      label: "寒墨 · 岁晚",
      sub: "雪夜孤灯点茶",
      tea: "六年福鼎寿眉老饼 · 100°C",
      vessel: "建窑兔毫黑釉束口茶盏",
      temp: "1320°C 高温窑变",
      note: "墨釉衬雪沫，于岁寒静夜中慢煮陈茶，一室松烟沉静。",
      glazeName: "松烟墨 #1E1E1C",
    },
    en: {
      label: "Winter Ink",
      sub: "Snow-Night Tea Whisking",
      tea: "Six-Year Aged Shoumei Cake · 100°C",
      vessel: "Jian-Ware Hare's Fur Black Tea Bowl",
      temp: "1320°C Iron-Glaze",
      note: "White foam floating against deep hare's-fur black glaze in quiet winter stillness.",
      glazeName: "Pine Ink #1E1E1C",
    },
  },
};

const COPY = {
  zh: {
    studio: "清欢器物馆",
    studioSub: "宋式建筑 · 瓷器与茶席常设展",
    nav: ["展陈", "典藏", "手记", "茶席预约"],
    eyebrow: "2026 春夏特展 · 卷一至卷三",
    headline: "器以载道，留白见心。",
    subhead:
      "在喧嚣数字界面之外，重拾宋代建筑窗棂的克制比例、手抄宣纸的呼吸感与一器一茶的静观秩序。",
    primaryCta: "预约茶席静观",
    bookedCta: "席位已留 · 待候清茶",
    secondaryCta: "浏览器物图录",
    seasonLabel: "季节釉色切换 · SEASONAL GLAZE",
    railItems: [
      { id: "prologue", numeral: "壹", label: "序章留白" },
      { id: "vessels", numeral: "贰", label: "器物清赏" },
      { id: "pavilion", numeral: "叁", label: "茶寮空间" },
    ] as ZenRailItem[],
    railNotes: {
      prologue: "以宣纸月白与松烟墨确立全馆静谧基调，减除多余装饰，留给呼吸与光线。",
      vessels: "严选三件宋韵器物原型：天青净瓶、建盏茶碗与盘香石炉，细察比例与釉变。",
      pavilion: "临水竹院设十二席，采用自然北向天光与 1px 木格窗棂，每日仅迎两场雅集。",
    },
    catalogueHeading: "本期器物清赏 · CURATED VESSELS",
    catalogue: [
      {
        code: "NO. 01",
        name: "天青莲花温碗",
        era: "北宋风格 · 汝窑釉系",
        dims: "Ø 16.4 cm · H 10.2 cm",
        desc: "十瓣莲花轻拢，釉色淡如雨后晴空，开片细密温润，适合春茗温酒与静置案头。",
        specimen: "celadon-vase" as ZenSpecimenKind,
        stamp: "天青",
      },
      {
        code: "NO. 02",
        name: "素绢墨竹手卷",
        era: "宋人小品 · 设色绢本",
        dims: "W 28.0 cm · L 142 cm",
        desc: "仅取两叶墨竹与宽裕素绢留白，卷尾钤盖一枚朱砂阴文方印，尽显虚实相生。",
        specimen: "bamboo-leaf" as ZenSpecimenKind,
        stamp: "清影",
      },
      {
        code: "NO. 03",
        name: "枯山盘香石炉",
        era: "侘寂器物 · 粗陶柴烧",
        dims: "Ø 11.8 cm · H 6.4 cm",
        desc: "未施亮釉的粗陶胎体保留窑火自然落灰，燃一篆沉香，烟缕与光线同慢。",
        specimen: "incense-coil" as ZenSpecimenKind,
        stamp: "幽香",
      },
    ],
    visitLocation: "杭州 · 满觉陇北院十二号",
    visitHours: "周二至周日 · 10:00 — 18:30",
  },
  en: {
    studio: "QINGHUAN PAVILION",
    studioSub: "Song Architecture · Ceramics & Tea Exhibition",
    nav: ["Exhibition", "Archive", "Monograph", "Reserve"],
    eyebrow: "SPRING–SUMMER FOLIO · CHAPTERS I–III",
    headline: "Quiet vessels, luminous empty space.",
    subhead:
      "Beyond visual clamor, we return to Song window-lattice geometry, unbleached Xuan paper warmth, and the unhurried cadence of tea and ceramic craft.",
    primaryCta: "Reserve Tea Seating",
    bookedCta: "Seating Reserved · Tea Awaits",
    secondaryCta: "Explore Catalogue",
    seasonLabel: "SEASONAL PALETTE SWITCHER",
    railItems: [
      { id: "prologue", numeral: "I", label: "PROLOGUE" },
      { id: "vessels", numeral: "II", label: "VESSELS" },
      { id: "pavilion", numeral: "III", label: "PAVILION" },
    ] as ZenRailItem[],
    railNotes: {
      prologue:
        "Xuan paper and pine ink establish a serene visual field where light and negative space carry the composition.",
      vessels:
        "Three Song-inspired prototypes — celadon vase, stoneware tea bowl, and coiled-incense censer — studied in 1.25px clarity.",
      pavilion:
        "Twelve north-lit tea seats framed by timber lattice screens, welcoming two quiet salons each day.",
    },
    catalogueHeading: "CURATED EXHIBITION VESSELS",
    catalogue: [
      {
        code: "NO. 01",
        name: "Celadon Lotus Warming Bowl",
        era: "Northern Song Study · Ru Glaze",
        dims: "Ø 16.4 cm · H 10.2 cm",
        desc: "Ten petal lobes glazed in after-rain celadon with fine ice crackle, balanced for spring tea rituals.",
        specimen: "celadon-vase" as ZenSpecimenKind,
        stamp: "天青",
      },
      {
        code: "NO. 02",
        name: "Ink Bamboo Silk Handscroll",
        era: "Song Album Study · Raw Silk",
        dims: "W 28.0 cm · L 142 cm",
        desc: "Two sparse bamboo strokes floating across wide silk margins, anchored by a single square cinnabar seal.",
        specimen: "bamboo-leaf" as ZenSpecimenKind,
        stamp: "清影",
      },
      {
        code: "NO. 03",
        name: "Wabi Stoneware Incense Censer",
        era: "Wabi-Sabi · Un-glazed Wood Fire",
        dims: "Ø 11.8 cm · H 6.4 cm",
        desc: "Raw iron-bearing clay preserving natural kiln ash marks; a slow spiral of agarwood marks the reading hour.",
        specimen: "incense-coil" as ZenSpecimenKind,
        stamp: "幽香",
      },
    ],
    visitLocation: "Hangzhou · No. 12 Manjuelong North Courtyard",
    visitHours: "Tue – Sun · 10:00 — 18:30",
  },
};

export default function NeoOrientalLandingExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [season, setSeason] = React.useState<SeasonKey>("celadon");
  const [activeRail, setActiveRail] = React.useState<string>("prologue");
  const [focusedPiece, setFocusedPiece] = React.useState<number>(0);
  const [booked, setBooked] = React.useState(false);

  const activeSeason = SEASONS[season];
  const seasonText = activeSeason[locale];
  const railNote = t.railNotes[activeRail as keyof typeof t.railNotes] ?? t.railNotes.prologue;

  return (
    <div className="zen-paper min-h-full w-full px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Quiet Architectural Navigation Bar */}
        <header className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--zen-rule)] pb-4">
          <div className="flex min-w-0 items-center gap-3">
            <ZenVesselMark className="h-7 w-7 shrink-0 text-[var(--zen-ink)]" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--zen-font-display)" }}
                className="truncate text-base font-medium tracking-[0.12em] text-[var(--zen-ink)]"
              >
                {t.studio}
              </div>
              <div className="truncate text-[11px] text-[var(--zen-ink-wash)]">{t.studioSub}</div>
            </div>
          </div>

          <nav className="flex flex-wrap items-center gap-4 text-xs text-[var(--zen-ink-secondary)]">
            {t.nav.map((item, idx) => (
              <span
                key={item}
                className={
                  idx === 0
                    ? "border-b border-[var(--zen-ink)] pb-0.5 font-medium text-[var(--zen-ink)]"
                    : "hover:text-[var(--zen-ink)]"
                }
              >
                {item}
              </span>
            ))}
          </nav>
        </header>

        {/* Exhibition Hero Framed in Song Window-Lattice with Vertical Index Rail */}
        <ZenLatticeFrame variant="double" className="p-5 sm:p-8 lg:p-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-stretch">
            {/* Desktop Vertical Index Rail (collapses horizontally on mobile) */}
            <ZenVerticalIndexRail
              items={t.railItems}
              activeId={activeRail}
              onSelect={setActiveRail}
            />

            {/* Main Asymmetric Editorial Composition */}
            <div className="grid min-w-0 flex-1 gap-8 lg:grid-cols-12 lg:items-center">
              {/* Left Manifesto & Seasonal Switcher */}
              <div className="min-w-0 space-y-6 lg:col-span-7">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
                    {t.eyebrow}
                  </span>
                  <span
                    style={{
                      color: activeSeason.accentInk,
                      backgroundColor: activeSeason.tint,
                    }}
                    className="border border-[var(--zen-rule)] px-2.5 py-0.5 text-[11px]"
                  >
                    {seasonText.glazeName}
                  </span>
                </div>

                <div className="flex items-start gap-4">
                  <h1
                    style={{ fontFamily: "var(--zen-font-display)" }}
                    className="min-w-0 flex-1 text-3xl leading-[1.24] font-normal tracking-[0.04em] text-[var(--zen-ink)] sm:text-5xl"
                  >
                    {t.headline}
                  </h1>
                  <ZenCinnabarSeal
                    text={activeSeason.sealText}
                    relief="yin"
                    size="md"
                    imprintKey={season === "celadon" ? 1 : season === "ochre" ? 2 : 3}
                  />
                </div>

                <p className="max-w-xl text-sm leading-[1.9] text-[var(--zen-ink-secondary)]">
                  {t.subhead}
                </p>

                {/* Active Chapter Reflection Strip */}
                <div
                  key={activeRail}
                  className="zen-ink-breath zen-quote-wash px-4 py-3 text-xs leading-[1.85] text-[var(--zen-ink-secondary)]"
                >
                  {railNote}
                </div>

                {/* Seasonal Glaze Palette Switcher */}
                <div className="space-y-2.5 pt-1">
                  <div className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)] uppercase">
                    {t.seasonLabel}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["celadon", "ochre", "ink"] as SeasonKey[]).map((key) => {
                      const entry = SEASONS[key];
                      const active = season === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => setSeason(key)}
                          className={[
                            "zen-btn flex min-w-0 items-center gap-2 border px-2.5 py-2 text-left text-xs",
                            active
                              ? "border-[var(--zen-ink)] bg-[var(--zen-bg)] text-[var(--zen-ink)]"
                              : "border-[var(--zen-rule)] bg-transparent text-[var(--zen-ink-wash)] hover:border-[var(--zen-rule-strong)] hover:text-[var(--zen-ink)]",
                          ].join(" ")}
                        >
                          <span
                            className="h-2.5 w-2.5 shrink-0 rounded-full border border-[var(--zen-rule-strong)]"
                            style={{ backgroundColor: entry.accent }}
                          />
                          <span className="truncate font-medium">{entry[locale].label}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Primary & Secondary Ceremonial Actions */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <ZenActionButton
                    variant={booked ? "seal" : "ink"}
                    size="lg"
                    onClick={() => setBooked((b) => !b)}
                  >
                    <ZenIcon icon={Leaf} size="sm" />
                    {booked ? t.bookedCta : t.primaryCta}
                  </ZenActionButton>
                  <ZenActionButton
                    variant="paper"
                    size="lg"
                    onClick={() => setFocusedPiece((p) => (p + 1) % t.catalogue.length)}
                  >
                    {t.secondaryCta}
                    <ZenIcon icon={ArrowRight} size="sm" />
                  </ZenActionButton>
                </div>
              </div>

              {/* Right Focal Vessel Composition & Seasonal Tea Sheet */}
              <div className="min-w-0 lg:col-span-5">
                <div
                  style={{
                    transition: "background-color var(--zen-dur-season) var(--zen-ease-breath)",
                    backgroundColor: activeSeason.tint,
                  }}
                  className="border border-[var(--zen-rule)] p-5"
                >
                  {/* Minimalist Architectural Vessel Artwork */}
                  <div className="relative flex aspect-[4/4.3] flex-col items-center justify-center border border-[var(--zen-rule)] bg-[var(--zen-bg)]/85 p-5">
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 left-3 font-mono text-[10px] tracking-[0.16em] text-[var(--zen-ink-wash)]"
                    >
                      {seasonText.temp}
                    </span>
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute top-3 right-3 text-[10px] text-[var(--zen-ink-wash)]"
                    >
                      {seasonText.sub}
                    </span>

                    <svg
                      viewBox="0 0 200 200"
                      fill="none"
                      className="h-44 w-44 sm:h-48 sm:w-48"
                      aria-hidden="true"
                    >
                      {/* Moon / Window Halo */}
                      <circle
                        cx="100"
                        cy="92"
                        r="64"
                        stroke="var(--zen-rule-strong)"
                        strokeWidth="0.9"
                        strokeDasharray="2 4"
                      />
                      <circle cx="100" cy="92" r="50" fill={activeSeason.tint} />
                      {/* Vessel Silhouette */}
                      <path
                        d="M84 48H116L111 72C128 84 134 108 126 132C120 148 111 156 100 156C89 156 80 148 74 132C66 108 72 84 89 72L84 48Z"
                        fill="var(--zen-bg-card)"
                        stroke="var(--zen-ink)"
                        strokeWidth="1.35"
                        strokeLinejoin="round"
                      />
                      {/* Subtle Glaze Waist Line */}
                      <path
                        d="M78 102C86 106 114 106 122 102"
                        stroke={activeSeason.accent}
                        strokeWidth="1.3"
                      />
                      <path
                        d="M89 72H111"
                        stroke={activeSeason.accent}
                        strokeWidth="1.15"
                      />
                      {/* Plinth Table Line */}
                      <line
                        x1="44"
                        y1="164"
                        x2="156"
                        y2="164"
                        stroke="var(--zen-ink)"
                        strokeWidth="1.1"
                        opacity="0.7"
                      />
                      <line
                        x1="64"
                        y1="170"
                        x2="136"
                        y2="170"
                        stroke="var(--zen-rule-strong)"
                        strokeWidth="0.8"
                      />
                      {/* Delicate Bamboo Sprig */}
                      <path
                        d="M104 48C108 36 118 26 130 22"
                        stroke="var(--zen-ink)"
                        strokeWidth="1.1"
                        strokeLinecap="round"
                      />
                      <path
                        d="M116 32C124 28 132 29 138 33C130 37 122 37 116 32Z"
                        fill={activeSeason.accent}
                        opacity="0.72"
                      />
                    </svg>

                    <div className="mt-2 w-full border-t border-[var(--zen-rule)] pt-3 text-center">
                      <div
                        style={{ fontFamily: "var(--zen-font-display)" }}
                        className="text-base text-[var(--zen-ink)]"
                      >
                        {seasonText.vessel}
                      </div>
                      <div className="mt-1 font-mono text-[11px] text-[var(--zen-ink-wash)] tabular-nums">
                        {seasonText.tea}
                      </div>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs leading-[1.85] text-[var(--zen-ink-secondary)]">
                    {seasonText.note}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ZenLatticeFrame>

        {/* Curated 3-Piece Exhibition Catalogue */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--zen-ink-wash)] uppercase">
              {t.catalogueHeading}
            </span>
            <span className="text-xs text-[var(--zen-ink-wash)]">
              {locale === "zh" ? "点选器物以细察形制" : "Select an artifact to inspect"}
            </span>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            {t.catalogue.map((piece, idx) => {
              const selected = focusedPiece === idx;
              return (
                <button
                  key={piece.code}
                  type="button"
                  onClick={() => setFocusedPiece(idx)}
                  className={[
                    "zen-btn flex min-w-0 flex-col justify-between gap-4 border p-5 text-left",
                    selected
                      ? "border-[var(--zen-ink)] bg-[var(--zen-bg-card)]"
                      : "border-[var(--zen-rule)] bg-[var(--zen-bg-card)]/75 hover:border-[var(--zen-rule-strong)]",
                  ].join(" ")}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between border-b border-[var(--zen-rule)] pb-3">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[var(--zen-ink-wash)]">
                        {piece.code}
                      </span>
                      <ZenSpecimenGlyph kind={piece.specimen} className="h-9 w-9" />
                    </div>

                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <h2
                          style={{ fontFamily: "var(--zen-font-display)" }}
                          className="text-lg text-[var(--zen-ink)]"
                        >
                          {piece.name}
                        </h2>
                        <div className="mt-0.5 text-[11px] text-[var(--zen-celadon-ink)]">
                          {piece.era}
                        </div>
                      </div>
                      {selected ? (
                        <ZenCinnabarSeal text={piece.stamp} relief="yang" size="sm" />
                      ) : null}
                    </div>

                    <p className="text-xs leading-[1.85] text-[var(--zen-ink-secondary)]">
                      {piece.desc}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--zen-rule-soft)] pt-3 font-mono text-[10px] text-[var(--zen-ink-wash)] tabular-nums">
                    <span>{piece.dims}</span>
                    <ZenIcon icon={selected ? Flame : Feather} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        <ZenInkDivider label={locale === "zh" ? "清欢茶寮" : "QINGHUAN PAVILION"} />

        {/* Quiet Pavilion Visit Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 text-xs text-[var(--zen-ink-wash)]">
          <div className="flex items-center gap-2">
            <ZenIcon icon={MapPin} size="xs" />
            <span>{t.visitLocation}</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 font-mono tabular-nums">
              <ZenIcon icon={Calendar} size="xs" />
              {t.visitHours}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ZenIcon icon={Compass} size="xs" />
              30.21°N
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
