import { ArrowRight, BookOpen, Film, Layers, Megaphone, Printer, Triangle } from "lucide-react";
import * as React from "react";
import {
  CnvAgitPlate,
  CnvBadge,
  CnvBroadsheetPanel,
  CnvButton,
  CnvIcon,
  CnvWedgeMark,
  type CnvPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface BroadsheetEdition {
  id: string;
  code: string;
  year: string;
  angle: number;
  plate: CnvPlateId;
  runs: string;
  title: { zh: string; en: string };
  kicker: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const EDITIONS: BroadsheetEdition[] = [
  {
    id: "books-1924",
    code: "ED-01",
    year: "1924",
    angle: -30,
    plate: "red-wedge",
    runs: "4,500 COPIES · 2-INK",
    title: {
      zh: "书籍与活字构成双年展",
      en: "BOOKS & CONSTRUCTIVE TYPOGRAPHY",
    },
    kicker: { zh: "第一印次 · 红楔几何版", en: "EDITION I · RED WEDGE PRESS" },
    summary: {
      zh: "以斜轴矢量劈开静态中轴排印，用高密度粗黑压缩字与朱红块面让整座城市的书报亭一眼可辨。",
      en: "Slices classical centered book typography with a dynamic diagonal wedge, heavy condensed woodtype, and urgent vermilion-carbon contrast.",
    },
  },
  {
    id: "kino-1926",
    code: "ED-02",
    year: "1926",
    angle: -18,
    plate: "photomontage-frame",
    runs: "8,000 COPIES · DUOTONE",
    title: {
      zh: "电影海报与摄影蒙太奇特辑",
      en: "KINO POSTER & PHOTOMONTAGE SERIES",
    },
    kicker: { zh: "第二印次 · 摄影拼贴版", en: "EDITION II · MONTAGE LITHO" },
    summary: {
      zh: "将胶片仰拍视角、网点半色调与硬切斜角标题框并置，赋予静止招贴银幕般的推进速度感。",
      en: "Combines steep cinema frames, halftone litho dots, and tilted headline boxes to inject kinetic motion into printed broadsheets.",
    },
  },
  {
    id: "kiosk-1928",
    code: "ED-03",
    year: "1928",
    angle: -40,
    plate: "kiosk-tower",
    runs: "2,200 COPIES · 3-INK",
    title: {
      zh: "可拆卸街头阅览展亭图谱",
      en: "MODULAR STREET READING KIOSKS",
    },
    kicker: { zh: "第三印次 · 建筑展亭版", en: "EDITION III · KIOSK STRUCTURE" },
    summary: {
      zh: "用斜撑木桁架、悬挑标牌板与折叠展台将平面构成法则延伸到三维公共阅读空间。",
      en: "Translates graphic diagonals into folding timber trusses, cantilevered signage boards, and public street reading pavilions.",
    },
  },
];

export default function ConstructivistLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(EDITIONS[0].id);
  const [halftoneOn, setHalftoneOn] = React.useState(true);

  const active = EDITIONS.find((e) => e.id === activeId) ?? EDITIONS[0];

  const pillars = [
    {
      code: "01",
      icon: Triangle,
      title: isZh ? "斜轴矢量张力" : "DIAGONAL VECTOR TENSION",
      body: isZh
        ? "以 18°–45° 锐角红楔与倾斜标语带制造方向加速度，将视线直接推向核心号召与展期信息。"
        : "18°–45° vermilion wedges and slightly tilted callout ribbons accelerate the viewer's gaze straight into the headline.",
    },
    {
      code: "02",
      icon: Printer,
      title: isZh ? "双色新闻纸叠印" : "DUOTONE NEWSPRINT PRESS",
      body: isZh
        ? "粗面牛皮新闻纸上仅用碳黑与朱红两套主印版（辅以信号赭黄标戳），零多余色相干扰。"
        : "Uncoated kraft stock struck with two dominant plates — soot carbon and vermilion red — accented solely by ochre stamps.",
    },
    {
      code: "03",
      icon: Megaphone,
      title: isZh ? "呐喊式压缩活字" : "CONDENSED WOODBLOCK TYPE",
      body: isZh
        ? "Anton + Barlow Condensed 极紧凑全大写标题搭配 Space Mono 版次印记，在小屏与巨幅展板均具备统治级辨识度。"
        : "Tight uppercase Anton & Barlow Condensed display blocks paired with tabular Space Mono edition marks command any viewport.",
    },
  ];

  const workshops = [
    {
      code: "W-01",
      icon: BookOpen,
      plate: "diagonal-press" as CnvPlateId,
      title: isZh ? "书籍装帧与活字车间" : "BOOK & TYPE WORKSHOP",
      meta: "1924 · 2-INK LETTERPRESS",
    },
    {
      code: "W-02",
      icon: Film,
      plate: "megaphone-beam" as CnvPlateId,
      title: isZh ? "电影招贴与扩声海报" : "KINO & ACOUSTIC BROADSHEETS",
      meta: "1926 · HALFTONE LITHO",
    },
    {
      code: "W-03",
      icon: Layers,
      plate: "gear-axis" as CnvPlateId,
      title: isZh ? "工业图文与展陈机构" : "INDUSTRIAL GRAPHIC KIOSKS",
      meta: "1929 · WOODBLOCK + INK",
    },
  ];

  return (
    <div
      className={`cnv-root min-h-full w-full overflow-x-hidden ${halftoneOn ? "cnv-halftone" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid px-4 py-3.5 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <CnvWedgeMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cnv-condensed text-lg leading-tight font-extrabold tracking-[0.06em] uppercase">
                RED WEDGE PRESS 24 · {isZh ? "红楔构成印社" : "CONSTRUCTIVIST COLLECTIVE"}
              </div>
              <div className="cnv-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--cnv-ink-muted)]">
                1919–1934 · DUOTONE BROADSHEET ARCHIVE
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CnvButton variant="surface" size="sm" onClick={() => setHalftoneOn((v) => !v)}>
              {halftoneOn
                ? isZh
                  ? "关闭网点纸纹"
                  : "Hide Halftone"
                : isZh
                  ? "开启网点纸纹"
                  : "Show Halftone"}
            </CnvButton>
            <CnvButton
              variant="wedge"
              size="sm"
              onClick={() => {
                const idx = EDITIONS.findIndex((e) => e.id === activeId);
                setActiveId(EDITIONS[(idx + 1) % EDITIONS.length].id);
              }}
            >
              <span>{isZh ? "下一版海报" : "Next Edition"}</span>
              <CnvIcon icon={ArrowRight} size="xs" />
            </CnvButton>
          </div>
        </header>

        <div className="px-1">
          <div
            style={{
              backgroundColor: "var(--cnv-ink)",
              color: "var(--cnv-on-ink)",
              borderColor: "var(--cnv-red)",
            }}
            className="cnv-mono flex -rotate-1 flex-wrap items-center justify-between gap-2 border-l-[6px] px-4 py-2 text-[11px] font-bold tracking-[0.14em] uppercase"
          >
            <span>{active.kicker[locale]}</span>
            <span style={{ color: "var(--cnv-ochre)" }}>{active.runs}</span>
          </div>
        </div>

        <section
          style={{
            borderColor: "var(--cnv-rule)",
            borderWidth: "var(--cnv-rule-width)",
            backgroundColor: "var(--cnv-bg-elevated)",
            boxShadow: "var(--cnv-shadow-press)",
          }}
          className="grid grid-cols-1 border-solid lg:grid-cols-12"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:border-r-[3px] lg:border-[var(--cnv-rule)]">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <CnvBadge tone="red" wedge>
                  {active.code}
                </CnvBadge>
                <CnvBadge tone="ochre">{`AXIS ${active.angle}°`}</CnvBadge>
                <CnvBadge tone="ink">{active.year}</CnvBadge>
              </div>
              <h1 className="cnv-display text-3xl leading-[0.98] uppercase sm:text-5xl">
                {active.title[locale]}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--cnv-ink-secondary)] sm:text-base">
                {active.summary[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2.5">
              {EDITIONS.map((ed) => (
                <CnvButton
                  key={ed.id}
                  size="sm"
                  variant={ed.id === active.id ? "red" : "surface"}
                  onClick={() => setActiveId(ed.id)}
                >
                  {`${ed.year} · ${ed.code}`}
                </CnvButton>
              ))}
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--cnv-bg-surface)" }}
            className="flex min-w-0 flex-col justify-between border-t-[3px] border-[var(--cnv-rule)] p-5 lg:col-span-5 lg:border-t-0"
          >
            <div className="cnv-diagonal-band mb-3 h-3 w-full border-2 border-[var(--cnv-rule)]" />
            <CnvAgitPlate plate={active.plate} angle={active.angle} className="h-48 w-full" />
            <div
              style={{
                backgroundColor: "var(--cnv-ink)",
                color: "var(--cnv-on-ink)",
              }}
              className="cnv-mono mt-4 flex items-center justify-between px-3 py-2 text-[11px] font-bold uppercase"
            >
              <span>{isZh ? "凸版双色套印 · 已校版" : "DUOTONE PROOF · LOCKED"}</span>
              <span style={{ color: "var(--cnv-ochre)" }}>VERMILION · 2-INK</span>
            </div>
          </div>
        </section>

        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <CnvBroadsheetPanel key={p.code} code={`LAW ${p.code}`} title={p.title} striped>
              <div
                style={{
                  backgroundColor: "var(--cnv-red-fill)",
                  color: "var(--cnv-on-red)",
                }}
                className="mb-3 inline-flex p-2"
              >
                <CnvIcon icon={p.icon} size="md" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--cnv-ink-secondary)]">{p.body}</p>
            </CnvBroadsheetPanel>
          ))}
        </section>

        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="cnv-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--cnv-red-text)]">
                {isZh ? "印社制版分部" : "PRINT COLLECTIVE DIVISIONS"}
              </div>
              <h2 className="cnv-display mt-1 text-2xl uppercase sm:text-3xl">
                {isZh ? "三大平面构成工坊" : "THREE CONSTRUCTIVE PRINT SHOPS"}
              </h2>
            </div>
            <CnvBadge tone="ochre">{isZh ? "双色套印合规" : "2-INK CERTIFIED"}</CnvBadge>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {workshops.map((w) => (
              <CnvBroadsheetPanel key={w.code} code={w.code} title={w.title} shadow="press">
                <CnvAgitPlate plate={w.plate} className="mb-3 h-32 w-full" />
                <div className="cnv-mono flex items-center justify-between text-[11px] font-bold text-[var(--cnv-ink-muted)]">
                  <span>{w.meta}</span>
                  <CnvIcon icon={w.icon} size="xs" />
                </div>
              </CnvBroadsheetPanel>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
