import {
  ArrowRight,
  Calendar,
  Compass,
  Grid2x2,
  Hammer,
  Layers,
  MapPin,
  Ruler,
  Shapes,
  Type,
} from "lucide-react";
import * as React from "react";
import {
  BhsBadge,
  BhsButton,
  BhsGeometricMotif,
  BhsIcon,
  BhsPosterBlock,
  BhsTriadMark,
  type BhsAccent,
  type BhsMotifId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface ExhibitionPlate {
  id: string;
  year: string;
  code: string;
  motif: BhsMotifId;
  accent: Exclude<BhsAccent, "none">;
  title: { zh: string; en: string };
  hall: { zh: string; en: string };
  summary: { zh: string; en: string };
  ratio: string;
}

const EXHIBITION_PLATES: ExhibitionPlate[] = [
  {
    id: "dessau-26",
    year: "1926",
    code: "EXH-01",
    motif: "kandinsky-triad",
    accent: "red",
    title: {
      zh: "形与色的基本定律 · 秋季造型年展",
      en: "FORM & COLOR · AUTUMN EXHIBITION",
    },
    hall: { zh: "德绍北翼大厅 · 3 号展廊", en: "North Wing Hall · Gallery 03" },
    summary: {
      zh: "汇集金属器皿、编织挂毯与几何活字海报，验证“形式追随功能”在批量工业制造中的精确比例。",
      en: "Bringing together tubular metalware, woven geometry, and primary-color typography to prove functional clarity at industrial scale.",
    },
    ratio: "GRID 5:7 · 2.5PX",
  },
  {
    id: "stair-27",
    year: "1927",
    code: "EXH-02",
    motif: "dessau-stair",
    accent: "blue",
    title: {
      zh: "玻璃幕墙与楼梯井 · 空间构成研究",
      en: "CURTAIN WALL & STAIR · SPATIAL STUDY",
    },
    hall: { zh: "工坊玻璃中庭 · 东侧夹层", en: "Glass Atelier Atrium · East Mezzanine" },
    summary: {
      zh: "通过阶梯状正交体块与垂直钴蓝结构轴，探索自然采光、钢管家具与建筑立面的模数统一。",
      en: "Stepped orthogonal volumes and vertical cobalt structural axes uniting daylight, tubular seating, and modular architecture.",
    },
    ratio: "GRID 4:8 · 90 DEG",
  },
  {
    id: "axis-29",
    year: "1929",
    code: "EXH-03",
    motif: "diagonal-axis",
    accent: "yellow",
    title: {
      zh: "构成主义海报与斜轴排印特展",
      en: "CONSTRUCTIVIST POSTER & DIAGONAL TYPE",
    },
    hall: { zh: "印刷出版车间 · 活字展柜", en: "Press & Print Workshop · Type Vault" },
    summary: {
      zh: "展示非对称斜轴构成、无衬线几何字模与三原色套印海报，打破传统古典中轴对称的版面陈规。",
      en: "Asymmetric diagonal tension, compass-drawn sans type blocks, and three-plate primary ink posters breaking classical symmetry.",
    },
    ratio: "AXIS 45 DEG · 3-INK",
  },
];

interface CraftDepartment {
  id: string;
  code: string;
  accent: Exclude<BhsAccent, "none">;
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  name: { zh: string; en: string };
  lead: { zh: string; en: string };
  desc: { zh: string; en: string };
  prototypes: number;
}

const DEPARTMENTS: CraftDepartment[] = [
  {
    id: "metal",
    code: "W-01",
    accent: "red",
    icon: Hammer,
    name: { zh: "金属造型车间", en: "Metalcraft Shop" },
    lead: { zh: "主理导师 · H. 迈耶", en: "Master · H. Meyer" },
    desc: {
      zh: "黄铜球形台灯、半圆茶壶与无焊缝镀铬钢管家具原型。",
      en: "Brass spherical lamps, geometric teapots, and cantilevered tubular steel seating.",
    },
    prototypes: 18,
  },
  {
    id: "weaving",
    code: "W-02",
    accent: "yellow",
    icon: Grid2x2,
    name: { zh: "织造几何车间", en: "Weaving Loom" },
    lead: { zh: "主理导师 · G. 阿尔伯斯", en: "Master · G. Albers" },
    desc: {
      zh: "吸音建筑织物、原色经纬挂毯与工业化提花结构样本。",
      en: "Acoustic architectural textiles, primary warp-weft tapestries, and industrial loom studies.",
    },
    prototypes: 24,
  },
  {
    id: "type",
    code: "W-03",
    accent: "blue",
    icon: Type,
    name: { zh: "排印与海报车间", en: "Typography Press" },
    lead: { zh: "主理导师 · J. 施密特", en: "Master · J. Schmidt" },
    desc: {
      zh: "非对称网格展板、纯黑结构分割线与几何无衬线活字版式。",
      en: "Asymmetric grid posters, heavy black dividing bars, and modernist sans-serif letterpress.",
    },
    prototypes: 31,
  },
  {
    id: "stage",
    code: "W-04",
    accent: "ink",
    icon: Shapes,
    name: { zh: "舞台与空间构成", en: "Stage & Space" },
    lead: { zh: "主理导师 · O. 施莱默", en: "Master · O. Schlemmer" },
    desc: {
      zh: "人体几何比例模型、三原色动态舞台装置与光影构成剧场。",
      en: "Proportional figure maquettes, kinetic primary stage rigs, and geometric light studies.",
    },
    prototypes: 14,
  },
];

export default function BauhausLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [plateIdx, setPlateIdx] = React.useState(0);
  const [rsvpReserved, setRsvpReserved] = React.useState(false);

  const activePlate = EXHIBITION_PLATES[plateIdx];

  return (
    <div className="bhs-root bhs-rule-grid min-h-full w-full overflow-x-hidden">
      {/* Top Structural Workshop Masthead */}
      <nav
        style={{
          borderBottomColor: "var(--bhs-rule)",
          borderBottomWidth: "var(--bhs-rule-width)",
          backgroundColor: "var(--bhs-bg-elevated)",
        }}
        className="w-full border-b"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <BhsTriadMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="bhs-display truncate text-sm font-extrabold tracking-[0.12em] uppercase">
                {isZh ? "WERKSTATT FORM 19 · 包豪斯造型工坊" : "WERKSTATT FORM 19"}
              </div>
              <div className="bhs-mono truncate text-[10px] tracking-[0.12em] text-[var(--bhs-ink-muted)] uppercase">
                {isZh ? "德绍工业造型与排印档案馆" : "DESSAU FORM & TYPOGRAPHY ARCHIVE"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <BhsBadge variant="red">1919–1933</BhsBadge>
            <BhsBadge variant="yellow" shape="circle">
              {isZh ? "展厅开放" : "HALL OPEN"}
            </BhsBadge>
            <BhsButton
              size="sm"
              variant={rsvpReserved ? "blue" : "ink"}
              onClick={() => setRsvpReserved((v) => !v)}
            >
              <BhsIcon icon={Calendar} size="xs" />
              <span>
                {rsvpReserved
                  ? isZh
                    ? "已登记观展席位"
                    : "Pass Reserved"
                  : isZh
                    ? "预约展厅参观"
                    : "Book Exhibition"}
              </span>
            </BhsButton>
          </div>
        </div>
      </nav>

      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Asymmetric Constructivist Poster Hero */}
        <section
          style={{
            borderColor: "var(--bhs-rule)",
            borderWidth: "var(--bhs-rule-width)",
            backgroundColor: "var(--bhs-bg-elevated)",
            boxShadow: "var(--bhs-shadow-block)",
          }}
          className="bhs-block-enter mb-8 grid grid-cols-1 border lg:grid-cols-12"
        >
          {/* Left 7-column Typographic Manifesto */}
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-8 lg:col-span-7 lg:border-r-[2.5px] lg:border-[var(--bhs-rule)]">
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <BhsBadge variant="ink">{activePlate.code}</BhsBadge>
                <BhsBadge variant="outline">{activePlate.ratio}</BhsBadge>
              </div>
              <h1 className="bhs-display text-4xl leading-[0.96] font-extrabold tracking-[-0.03em] uppercase sm:text-5xl">
                {isZh ? (
                  <>
                    艺术与技术
                    <br />
                    <span className="text-[var(--bhs-red-text)]">新的统一</span>
                  </>
                ) : (
                  <>
                    ART &amp; TECH
                    <br />
                    <span className="text-[var(--bhs-red-text)]">NEW UNITY</span>
                  </>
                )}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--bhs-ink-secondary)] sm:text-base">
                {isZh ? activePlate.summary.zh : activePlate.summary.en}
              </p>
            </div>

            <div className="mt-6 border-t-[2.5px] border-[var(--bhs-rule)] pt-5">
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--bhs-ink)]">
                  <BhsIcon icon={MapPin} size="xs" />
                  <span>{isZh ? activePlate.hall.zh : activePlate.hall.en}</span>
                </span>
                <span className="bhs-mono font-bold text-[var(--bhs-blue-text)]">
                  {activePlate.year} · DESSAU
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                {EXHIBITION_PLATES.map((plate, idx) => (
                  <BhsButton
                    key={plate.id}
                    size="sm"
                    variant={idx === plateIdx ? plate.accent : "outline"}
                    onClick={() => setPlateIdx(idx)}
                  >
                    <span>{plate.code}</span>
                    <span>·</span>
                    <span>{plate.year}</span>
                  </BhsButton>
                ))}
              </div>
            </div>
          </div>

          {/* Right 5-column Geometric Poster Composition Stack */}
          <div className="flex min-w-0 flex-col border-t-[2.5px] border-[var(--bhs-rule)] lg:col-span-5 lg:border-t-0">
            <div className="border-b-[2.5px] border-[var(--bhs-rule)] bg-[var(--bhs-bg-surface)] p-4">
              <div className="bhs-mono mb-2 flex items-center justify-between text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--bhs-ink-muted)]">
                <span>{isZh ? "当前展板构成" : "ACTIVE POSTER PLATE"}</span>
                <span>{activePlate.year}</span>
              </div>
              <div
                style={{
                  borderColor: "var(--bhs-rule)",
                  borderWidth: "var(--bhs-rule-width)",
                }}
                className="overflow-hidden border"
              >
                <BhsGeometricMotif motif={activePlate.motif} className="h-48 w-full" />
              </div>
              <div className="bhs-display mt-3 text-sm font-extrabold tracking-[0.04em] uppercase text-[var(--bhs-ink)]">
                {isZh ? activePlate.title.zh : activePlate.title.en}
              </div>
            </div>

            {/* Primary Color Triad Proportion Bar */}
            <div className="grid flex-1 grid-cols-3">
              <div
                style={{ backgroundColor: "var(--bhs-red-fill)", color: "var(--bhs-on-red)" }}
                className="flex flex-col justify-between border-r-[2.5px] border-[var(--bhs-rule)] p-3.5"
              >
                <span className="bhs-mono text-[10px] font-bold">01</span>
                <div>
                  <div className="bhs-display text-xl font-extrabold">87</div>
                  <div className="bhs-mono text-[9px] uppercase opacity-90">
                    {isZh ? "馆藏原型" : "PROTOTYPES"}
                  </div>
                </div>
              </div>
              <div
                style={{ backgroundColor: "var(--bhs-yellow-fill)", color: "var(--bhs-on-yellow)" }}
                className="flex flex-col justify-between border-r-[2.5px] border-[var(--bhs-rule)] p-3.5"
              >
                <span className="bhs-mono text-[10px] font-bold">02</span>
                <div>
                  <div className="bhs-display text-xl font-extrabold">04</div>
                  <div className="bhs-mono text-[9px] uppercase opacity-90">
                    {isZh ? "造型车间" : "WORKSHOPS"}
                  </div>
                </div>
              </div>
              <div
                style={{ backgroundColor: "var(--bhs-blue-fill)", color: "var(--bhs-on-blue)" }}
                className="flex flex-col justify-between p-3.5"
              >
                <span className="bhs-mono text-[10px] font-bold">03</span>
                <div>
                  <div className="bhs-display text-xl font-extrabold">3:5</div>
                  <div className="bhs-mono text-[9px] uppercase opacity-90">
                    {isZh ? "黄金模数" : "GRID RATIO"}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Four Craft Workshop Modules */}
        <section className="mb-8">
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="bhs-mono text-[11px] font-bold tracking-[0.14em] uppercase text-[var(--bhs-blue-text)]">
                {isZh
                  ? "WERKSTATT ABTEILUNGEN · 四大造型工坊"
                  : "WERKSTATT ABTEILUNGEN · FOUR WORKSHOPS"}
              </div>
              <h2 className="bhs-display mt-1 text-2xl font-extrabold uppercase">
                {isZh ? "从手工原型到批量工业生产" : "FROM STUDIO PROTOTYPE TO INDUSTRIAL STANDARD"}
              </h2>
            </div>
            <BhsBadge variant="ink">RATIO 1 : 1.618</BhsBadge>
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DEPARTMENTS.map((dept) => (
              <BhsPosterBlock
                key={dept.id}
                title={isZh ? dept.name.zh : dept.name.en}
                code={dept.code}
                accent={dept.accent}
                shadow
              >
                <div className="mb-3 flex items-center justify-between">
                  <div
                    style={{
                      borderColor: "var(--bhs-rule)",
                      backgroundColor: "var(--bhs-bg-surface)",
                    }}
                    className="flex h-10 w-10 items-center justify-center border-2"
                  >
                    <BhsIcon icon={dept.icon} size="md" />
                  </div>
                  <span className="bhs-mono text-xs font-bold text-[var(--bhs-ink-muted)]">
                    {dept.prototypes} {isZh ? "件" : "ITEMS"}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                  {isZh ? dept.desc.zh : dept.desc.en}
                </p>
                <div className="bhs-mono mt-4 border-t-2 border-[var(--bhs-rule-subtle)] pt-2.5 text-[10px] font-bold text-[var(--bhs-ink-muted)] uppercase">
                  {isZh ? dept.lead.zh : dept.lead.en}
                </div>
              </BhsPosterBlock>
            ))}
          </div>
        </section>

        {/* Bottom Asymmetric Constructivist Manifesto Strip */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BhsPosterBlock
            title={isZh ? "基础造型课程 · VORKURS" : "PRELIMINARY COURSE · VORKURS"}
            code="SEMESTER 01"
            accent="yellow"
            hatch
            shadow
            className="lg:col-span-8"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  icon: Compass,
                  num: "I",
                  title: isZh ? "原形分析" : "Elemental Form",
                  body: isZh
                    ? "以圆、正三角与正方形拆解一切器物与建筑结构。"
                    : "Deconstruct architecture and everyday tools into pure circles, triangles, and squares.",
                },
                {
                  icon: Layers,
                  num: "II",
                  title: isZh ? "材质对比" : "Material Contrast",
                  body: isZh
                    ? "探索冷轧钢、磨砂玻璃、原木与粗织棉麻的触觉平衡。"
                    : "Balance cold-rolled chrome steel, frosted glass, ash wood, and raw architectural cotton.",
                },
                {
                  icon: Ruler,
                  num: "III",
                  title: isZh ? "模数排印" : "Modular Grid",
                  body: isZh
                    ? "用粗黑分隔线与功能导向的视觉层级取代花哨装饰。"
                    : "Replace ornament with heavy dividing rules and unmistakable functional hierarchy.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  style={{
                    borderColor: "var(--bhs-rule)",
                    backgroundColor: "var(--bhs-bg-elevated)",
                  }}
                  className="min-w-0 border-2 p-3.5"
                >
                  <div className="mb-2 flex items-center justify-between">
                    <span className="bhs-mono text-xs font-bold text-[var(--bhs-red-text)]">
                      {step.num}
                    </span>
                    <BhsIcon icon={step.icon} size="sm" />
                  </div>
                  <div className="bhs-display text-sm font-extrabold uppercase">{step.title}</div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[var(--bhs-ink-secondary)]">
                    {step.body}
                  </p>
                </div>
              ))}
            </div>
          </BhsPosterBlock>

          <BhsPosterBlock
            title={isZh ? "秋季开放日" : "OPEN STUDIO DAY"}
            code="SAT · 10:00"
            accent="ink"
            shadow
            className="lg:col-span-4"
          >
            <p className="text-sm leading-relaxed text-[var(--bhs-ink-secondary)]">
              {isZh
                ? "每周六上午开放金属车间与排印工坊现场演示，访客可亲手印制一张三原色丝网纪念海报。"
                : "Every Saturday morning our metalcraft and letterpress bays open for live demonstrations and three-color poster proofs."}
            </p>
            <div className="bhs-mono mt-4 space-y-1.5 border-y-2 border-[var(--bhs-rule-subtle)] py-3 text-xs">
              <div className="flex justify-between">
                <span className="text-[var(--bhs-ink-muted)]">{isZh ? "地址" : "HALL"}</span>
                <span className="font-bold">GROPIUSALLEE 19</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[var(--bhs-ink-muted)]">{isZh ? "票务" : "ENTRY"}</span>
                <span className="font-bold text-[var(--bhs-blue-text)]">
                  {isZh ? "免费预约制" : "FREE RSVP"}
                </span>
              </div>
            </div>
            <div className="mt-4">
              <BhsButton
                variant={rsvpReserved ? "yellow" : "red"}
                className="w-full"
                onClick={() => setRsvpReserved((v) => !v)}
              >
                <span>
                  {rsvpReserved
                    ? isZh
                      ? "观展通行证已签发"
                      : "STUDIO PASS ISSUED"
                    : isZh
                      ? "领取工坊通行证"
                      : "CLAIM STUDIO PASS"}
                </span>
                <BhsIcon icon={ArrowRight} size="xs" />
              </BhsButton>
            </div>
          </BhsPosterBlock>
        </section>
      </main>
    </div>
  );
}
