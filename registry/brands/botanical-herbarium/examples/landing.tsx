import { BookOpen, Feather, Leaf, Microscope, Sparkles } from "lucide-react";
import * as React from "react";
import {
  HrbAccessionStamp,
  HrbBadge,
  HrbButton,
  HrbCrestMark,
  HrbFolioFrame,
  HrbIcon,
  HrbScaleBar,
  HrbSpecimenPlate,
  HrbTaxonomyCard,
  type HrbPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedSpecimen {
  id: string;
  accession: string;
  family: string;
  plate: HrbPlateId;
  tone: "elevated" | "moss" | "surface";
  common: { zh: string; en: string };
  binomial: string;
  collector: string;
  locality: { zh: string; en: string };
  date: string;
  summary: { zh: string; en: string };
}

const SPECIMENS: FeaturedSpecimen[] = [
  {
    id: "polypodium",
    accession: "ARH-1784-042",
    family: "POLYPODIACEAE",
    plate: "fern-frond",
    tone: "moss",
    common: { zh: "欧亚多足蕨压制图版", en: "Common Polypody Fern Folio" },
    binomial: "Polypodium vulgare L.",
    collector: "Dr. E. Lindqvist",
    locality: { zh: "北威尔士石灰岩阴坡 · 380m", en: "North Wales Limestone Ledge · 380m" },
    date: "14 JUN 1792",
    summary: {
      zh: "完整保留羽状裂叶与背面橙褐孢子囊群，以双条亚麻胶带固定于无酸棉质羊皮纸，铜版细线精确描绘二级侧脉走向。",
      en: "Complete pinnatifid frond retaining abaxial sori clusters, anchored with twin gummed linen strips on cotton-rag vellum with copperplate venation hatching.",
    },
  },
  {
    id: "rosa",
    accession: "ARH-1784-108",
    family: "ROSACEAE",
    plate: "rosehip-sprig",
    tone: "elevated",
    common: { zh: "犬蔷薇干果枝条标本", en: "Dog Rosehip Fruiting Sprig" },
    binomial: "Rosa canina L.",
    collector: "C. Beaulieu",
    locality: { zh: "萨塞克斯白垩丘陵林缘 · 160m", en: "Sussex Chalk Downland Hedgerow · 160m" },
    date: "03 OCT 1789",
    summary: {
      zh: "秋季采收并经木夹缓慢阴干四十二日，干玫瑰果呈现经典氧化赭红，与铁胆墨手写双名签形成典雅的十八世纪图谱层次。",
      en: "Harvested in late autumn and press-dried for forty-two days; oxidized rosehip ochre balances iron-gall binomial calligraphy on archival folio rag.",
    },
  },
  {
    id: "ginkgo",
    accession: "ARH-1784-174",
    family: "GINKGOACEAE",
    plate: "ginkgo-biloba",
    tone: "surface",
    common: { zh: "扇叶银杏短枝模式图版", en: "Maidenhair Ginkgo Spur Plate" },
    binomial: "Ginkgo biloba L.",
    collector: "H. Takahashi",
    locality: { zh: "京都古寺石阶东侧 · 110m", en: "Kyoto Temple Terrace East · 110m" },
    date: "19 NOV 1795",
    summary: {
      zh: "二歧分叉平行叶脉清晰可辨，以蜡封琥珀淡彩点染秋叶边缘，呈现跨越百年的活化石植物形态学实录。",
      en: "Dichotomous radiating leaf venation rendered in copperplate burin detail with delicate autumn ochre tinting and centimeter scale calibration.",
    },
  },
];

export default function BotanicalHerbariumLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(SPECIMENS[0].id);
  const [showLinen, setShowLinen] = React.useState(true);
  const [showGrid, setShowGrid] = React.useState(true);

  const active = SPECIMENS.find((item) => item.id === activeId) ?? SPECIMENS[0];

  const tenets = [
    {
      code: "01 · COTTON VELLUM",
      icon: BookOpen,
      title: isZh ? "无酸棉质羊皮纸阶梯" : "Acid-Free Cotton Vellum Strata",
      body: isZh
        ? "以陈年羊皮纸（#F6F1E3）与衬纸（#ECE4D1）构建温和纸面纵深，暗房模式切换至雪松标本柜深苔底（#141914），零刺眼纯白与工业冷灰。"
        : "Aged cotton vellum and folio rag backing create soft physical elevation, shifting smoothly to cedar-moss dark conservatory drawers after dusk.",
    },
    {
      code: "02 · COPPERPLATE INK",
      icon: Feather,
      title: isZh ? "铁胆墨铜版与斜体双名法" : "Iron-Gall Engraving & Italic Binomials",
      body: isZh
        ? "中文俗名保持端正宋体/衬线，拉丁学名以 EB Garamond 斜体独立排印，辅以等宽馆藏登录号与 1.4px 细雕版图标。"
        : "Upright common titles pair with italic EB Garamond Latin binomials, tabular accession numbers, and delicate 1.4px copperplate iconography.",
    },
    {
      code: "03 · PRESSED PIGMENTS",
      icon: Leaf,
      title: isZh ? "压制植物天然色阶" : "Pressed Botanical Mineral Pigments",
      body: isZh
        ? "克制取色自压制苔藓绿、干玫瑰果赭红与植物菘蓝水洗，所有按钮、文字与标签在浅/深模式下均达到 >= 4.5:1 WCAG AA 标准。"
        : "Restrained pressed moss, dried rosehip ochre, and botanical woad deliver museum authority with mathematically verified WCAG 2.1 AA legibility.",
    },
  ];

  const folios = [
    {
      code: "VOL. IV · 1792",
      sheets: isZh ? "48 幅铜版" : "48 Plates",
      zh: "大西洋岛屿蕨类与苔藓压制图志（含孢子解剖详图）",
      en: "Flora of Atlantic Ferns & Bryophytes (With Spore Dissections)",
      status: isZh ? "已数字化" : "DIGITIZED",
      tone: "moss" as const,
    },
    {
      code: "VOL. V · 1794",
      sheets: isZh ? "36 幅铜版" : "36 Plates",
      zh: "欧洲蔷薇科野生果枝与药用草本装裱汇编",
      en: "European Rosaceae Fruiting Sprigs & Apothecary Flora",
      status: isZh ? "修复审校" : "CONSERVATION",
      tone: "rosehip" as const,
    },
    {
      code: "VOL. VI · 1797",
      sheets: isZh ? "62 幅铜版" : "62 Plates",
      zh: "东亚古树种子与扇形叶脉跨洋交换标本集",
      en: "East Asian Arboreal Seed & Fan-Venation Exchange Folio",
      status: isZh ? "馆内阅览" : "READING ROOM",
      tone: "woad" as const,
    },
  ];

  return (
    <div
      className={`hrb-root min-h-full w-full overflow-x-hidden ${showGrid ? "hrb-vellum-grain" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Archival Masthead */}
        <header className="hrb-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <HrbCrestMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="hrb-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--hrb-moss-text)] uppercase">
                ALDERNEY ROYAL HERBARIUM ARCHIVE · EST. 1784
              </div>
              <div className="hrb-serif text-lg font-bold text-[var(--hrb-ink)] sm:text-xl">
                {isZh ? "奥尔德尼植物标本典藏院" : "Alderney Royal Herbarium"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <HrbButton variant="vellum" size="sm" onClick={() => setShowLinen((v) => !v)}>
              <HrbIcon icon={Sparkles} size="xs" />
              <span>
                {showLinen
                  ? isZh
                    ? "亚麻胶条：开"
                    : "Linen Tape: ON"
                  : isZh
                    ? "亚麻胶条：关"
                    : "Linen Tape: OFF"}
              </span>
            </HrbButton>
            <HrbButton variant="vellum" size="sm" onClick={() => setShowGrid((v) => !v)}>
              <HrbIcon icon={Microscope} size="xs" />
              <span>
                {showGrid
                  ? isZh
                    ? "棉纸底格：开"
                    : "Vellum Grid: ON"
                  : isZh
                    ? "棉纸底格：关"
                    : "Vellum Grid: OFF"}
              </span>
            </HrbButton>
            <HrbBadge tone="moss">ARH-1784</HrbBadge>
          </div>
        </header>

        {/* Hero Folio Plate Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <HrbFolioFrame
            accession={active.accession}
            family={active.family}
            title={
              isZh
                ? "一叶枯荣入棉纸，百年铜版见真形"
                : "Pressed Flora Preserved in Cotton Vellum & Copperplate"
            }
            binomial={active.binomial}
            tone={active.tone}
            scaleTicks
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--hrb-ink-secondary)]">
              {isZh
                ? "致敬 18 世纪邱园标本馆装裱传统与林奈双名法植物图谱：在陈年无酸棉纸上，以铁胆铜版墨细绘叶脉肌理，用压制苔藓绿与干玫瑰果赭红承载百年博物静谧。"
                : "Honoring 18th-century Kew herbarium mounting craft and Linnaean botanical monographs: fine copperplate venation etched onto aged cotton vellum, anchored by pressed moss and dried rosehip pigments."}
            </p>

            {/* Interactive 3-Plate Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {SPECIMENS.map((spec) => {
                const selected = spec.id === active.id;
                return (
                  <HrbButton
                    key={spec.id}
                    variant={selected ? "moss" : "vellum"}
                    size="sm"
                    onClick={() => setActiveId(spec.id)}
                  >
                    <span className="hrb-serif italic">{spec.binomial.split(" ")[0]}</span>
                    <span className="hrb-mono opacity-85">{spec.accession.slice(-3)}</span>
                  </HrbButton>
                );
              })}
            </div>

            {/* Active Specimen Commentary */}
            <div
              style={{
                backgroundColor: "var(--hrb-bg-surface)",
                borderColor: "var(--hrb-border)",
              }}
              className="mt-5 rounded-[2px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="hrb-serif text-lg font-bold text-[var(--hrb-ink)]">
                    {isZh ? active.common.zh : active.common.en}
                  </div>
                  <div className="hrb-serif text-sm text-[var(--hrb-rosehip-text)] italic">
                    {active.binomial} · {active.collector}
                  </div>
                </div>
                <HrbAccessionStamp code="MOUNTED" serial={active.date} tone="ochre" />
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--hrb-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <HrbScaleBar label={`FOLIO ${active.accession}`} unit="cm" />
              </div>
            </div>
          </HrbFolioFrame>

          {/* Right Mounted Plate + Lower-Right Taxonomy Label */}
          <HrbFolioFrame
            accession="MOUNTED FOLIO PLATE"
            family="PURE-SVG COPPERPLATE"
            tone="surface"
            className="hrb-folio-settle lg:col-span-5"
          >
            <div className="space-y-4">
              <HrbSpecimenPlate
                plate={active.plate}
                showLinenStrips={showLinen}
                showHatching
                className="h-56 w-full"
              />
              <HrbTaxonomyCard
                accession={active.accession}
                family={active.family}
                commonName={isZh ? active.common.zh : active.common.en}
                binomial={active.binomial}
                collector={active.collector}
                locality={isZh ? active.locality.zh : active.locality.en}
                date={active.date}
              />
            </div>
          </HrbFolioFrame>
        </div>

        {/* Three Curatorial Principles */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <HrbFolioFrame
              key={tenet.code}
              accession={tenet.code}
              title={tenet.title}
              tone="elevated"
            >
              <div className="mb-3 flex items-center gap-2 text-[var(--hrb-moss-text)]">
                <HrbIcon icon={tenet.icon} size="md" />
                <span className="hrb-mono text-[10px] font-semibold tracking-[0.12em]">
                  HERBARIUM CANON
                </span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--hrb-ink-secondary)] sm:text-sm">
                {tenet.body}
              </p>
            </HrbFolioFrame>
          ))}
        </div>

        {/* Archival Monograph Volumes */}
        <HrbFolioFrame
          accession="MONOGRAPH CATALOG · 1784–1798"
          family="CONSERVATION READING ROOM"
          title={isZh ? "十八世纪馆藏植物图志卷目" : "Historic Herbarium Monograph Volumes"}
          tone="surface"
          scaleTicks
        >
          <div className="divide-y divide-[var(--hrb-border)]">
            {folios.map((vol) => (
              <div
                key={vol.code}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 flex-1">
                  <div className="hrb-mono flex flex-wrap items-center gap-2 text-[10.5px] font-semibold text-[var(--hrb-ink-muted)]">
                    <span className="text-[var(--hrb-ink)]">{vol.code}</span>
                    <span>·</span>
                    <span>{vol.sheets}</span>
                  </div>
                  <div className="hrb-serif mt-0.5 text-base font-semibold text-[var(--hrb-ink)]">
                    {isZh ? vol.zh : vol.en}
                  </div>
                </div>
                <HrbBadge tone={vol.tone}>{vol.status}</HrbBadge>
              </div>
            ))}
          </div>
        </HrbFolioFrame>
      </div>
    </div>
  );
}
