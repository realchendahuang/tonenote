import { Brush, Layers, ScrollText, Stamp } from "lucide-react";
import * as React from "react";
import {
  UkyBadge,
  UkyButton,
  UkyCartoucheSeal,
  UkyHanmotoMark,
  UkyIcon,
  UkyKentoBar,
  UkySheetFrame,
  UkyWoodblockPrint,
  type UkyPrintId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedWoodblock {
  id: string;
  code: string;
  blocks: string;
  print: UkyPrintId;
  seal: string;
  band: "band" | "prussian" | "vermilion";
  title: { zh: string; en: string };
  series: { zh: string; en: string };
  dimensions: string;
  summary: { zh: string; en: string };
}

const FEATURED_PRINTS: FeaturedWoodblock[] = [
  {
    id: "sumida",
    code: "ANH-1856-01",
    blocks: "12-BLOCK · OBAN",
    print: "sumida-bridge-rain",
    seal: "隅田夕立",
    band: "band",
    title: { zh: "隅田川骤雨木桥大判锦绘", en: "Evening Shower Over Sumida Bridge" },
    series: {
      zh: "浅草名所百景 · 柏林蓝晕染头版",
      en: "100 Views of Asakusa · Prussian Bokashi 1st State",
    },
    dimensions: "39.0 × 26.2 CM · KOZO MULBERRY WASHI",
    summary: {
      zh: "承袭歌川广重江户名所锦绘构图：古楮和纸天际施以浓郁柏林普鲁士蓝手工晕染，柿朱红木桥横跨川面，斜织骤雨与右上角竖排朱红题签框共同构成极具戏剧张力的木刻海报。",
      en: "Inspired by Hiroshige's Edo oban broadsheets: Prussian Berlin blue bokashi washes sweep across aged mulberry washi above a persimmon vermilion bridge, crisp rain strokes, and a vertical red cartouche seal.",
    },
  },
  {
    id: "pagoda",
    code: "ANH-1856-06",
    blocks: "14-BLOCK · OBAN",
    print: "red-maple-pagoda",
    seal: "红叶古塔",
    band: "prussian",
    title: { zh: "秋枫五重塔与落日锦绘", en: "Crimson Maple & Five-Tiered Pagoda" },
    series: {
      zh: "江户秋景四题 · 柿朱红多版套印",
      en: "Autumn Views of Edo · Persimmon Multi-Block",
    },
    dimensions: "38.8 × 26.0 CM · HAND-RUBBED BAREN",
    summary: {
      zh: "前景柿朱红枫枝大胆裁切画面左上角，与远景普鲁士蓝山峦和五重朱塔形成深远空间叠景，展示江户木刻海报独有的扁平色块与晕染景深。",
      en: "Foreground persimmon maple branches dramatically crop the upper corner against distant Prussian blue hills and a five-tiered vermilion pagoda.",
    },
  },
  {
    id: "carp",
    code: "ANH-1856-11",
    blocks: "10-BLOCK · TATE-E",
    print: "carp-waterfall-banner",
    seal: "跃鲤登龙",
    band: "vermilion",
    title: { zh: "飞瀑逆流柿红鲤锦绘挂幅", en: "Ascending Persimmon Carp in Prussian Cascade" },
    series: {
      zh: "国芳武绘意象 · 竖幅大判海报",
      en: "Kuniyoshi Dramatic Poster Series · Vertical Oban",
    },
    dimensions: "39.2 × 26.4 CM · 10-BLOCK NISHIKI-E",
    summary: {
      zh: "致敬歌川国芳戏剧化锦绘力量：垂直奔泻的柏林蓝瀑布条纹托起逆流腾跃的柿朱红锦鲤，以 2px 松烟主墨线框与竖排题签印章锁定画面气势。",
      en: "Echoes Kuniyoshi's dynamic vertical posters: bold Prussian blue waterfall stripes propel an ascending persimmon carp locked inside carved sumi keyblock lines.",
    },
  },
];

export default function UkiyoWoodblockPosterLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(FEATURED_PRINTS[0].id);
  const [bokashiWall, setBokashiWall] = React.useState(true);
  const [showKeyblock, setShowKeyblock] = React.useState(true);

  const active = FEATURED_PRINTS.find((p) => p.id === activeId) ?? FEATURED_PRINTS[0];

  const principles = [
    {
      code: "01 · MULBERRY WASHI",
      icon: ScrollText,
      title: isZh
        ? "古楮和纸浅色优先（区别于暗色开发主题）"
        : "Light-First Mulberry Washi Poster Polarity",
      body: isZh
        ? "以温润古楮和纸而非暗色代码编辑器作为默认画布，夜间模式自然过渡为江户夜漆（Indigo Night Lacquer）。"
        : "Leads with warm aged mulberry washi for exhibition clarity — purposefully distinct from dark IDE themes — shifting to indigo night lacquer in Dark Mode.",
    },
    {
      code: "02 · BOKASHI & BERO-AI",
      icon: Brush,
      title: isZh ? "柏林普鲁士蓝与拭擦晕染天际色带" : "Prussian Berlin Blue & Bokashi Horizons",
      body: isZh
        ? "纯 CSS 顶部与底缘晕染色带重现广重江户天色，配柿朱红与松叶绿青版色，全量文本配对 >= 4.77:1 WCAG AA。"
        : "Pure-CSS top and bottom bokashi washes evoke Hiroshige skies alongside Persimmon Vermilion and Pine pigments, all verified >= 4.77:1 WCAG AA.",
    },
    {
      code: "03 · RED CARTOUCHE",
      icon: Stamp,
      title: isZh ? "竖排朱红题签框与见当套准标尺" : "Vertical Red Cartouche Seals & Kento Bars",
      body: isZh
        ? "以 writing-mode: vertical-rl 双线朱红题签与四色雕版套准条锚定每幅作品，展现纯粹江户版元堂出版美学。"
        : "Pairs upright vertical-rl double-bordered red title cartouches with four-pigment kento bars rooted in authentic Edo hanmoto printmaking.",
    },
  ];

  const exhibitions = [
    {
      code: "SERIES I · EDO 1856",
      blocks: "12-BLOCK",
      zh: "名所江户百景特展：柏林蓝晕染天际与隅田川四季",
      en: "100 Views of Edo: Prussian Bokashi Skies & Sumida Seasons",
      status: isZh ? "初刷展出" : "1ST STATE",
      tone: "prussian" as const,
    },
    {
      code: "SERIES II · AUTUMN",
      blocks: "14-BLOCK",
      zh: "国芳与戏剧锦绘：逆流跃鲤、五重红塔与竖幅构图",
      en: "Kuniyoshi Dramatic Broadsheets: Carp Cascades & Vertical Seals",
      status: isZh ? "馆藏精选" : "FEATURED",
      tone: "vermilion" as const,
    },
    {
      code: "SERIES III · NOCTURNE",
      blocks: "NIGHT LACQUER",
      zh: "浅草夜灯特辑：暗漆画布下的月夜松港与芝居灯笼",
      en: "Asakusa Lantern Nocturne: Moonlit Harbors in Dark Lacquer Mode",
      status: isZh ? "开放导览" : "OPEN VIEW",
      tone: "pine" as const,
    },
  ];

  return (
    <div
      className={`uky-root min-h-full w-full overflow-x-hidden ${bokashiWall ? "uky-bokashi-sky" : "uky-washi-grain"}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Hanmoto Publisher Masthead */}
        <header className="uky-sheet-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <UkyHanmotoMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="uky-mono text-[10px] font-bold tracking-[0.14em] text-[var(--uky-prussian-text)] uppercase">
                ASAKUSA NISHIKI-E HANMOTO · EDO · EST. 1856
              </div>
              <div className="uky-display text-lg font-extrabold text-[var(--uky-ink)] sm:text-xl">
                {isZh ? "浅草锦绘版元堂木刻展厅" : "Asakusa Nishiki-e Hanmoto"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <UkyButton variant="washi" size="sm" onClick={() => setBokashiWall((v) => !v)}>
              <UkyIcon icon={Brush} size="xs" />
              <span>
                {bokashiWall
                  ? isZh
                    ? "晕染天际：开"
                    : "Bokashi Sky: ON"
                  : isZh
                    ? "晕染天际：关"
                    : "Bokashi Sky: OFF"}
              </span>
            </UkyButton>
            <UkyButton variant="vermilion" size="sm" onClick={() => setShowKeyblock((v) => !v)}>
              <UkyIcon icon={Layers} size="xs" />
              <span>
                {showKeyblock
                  ? isZh
                    ? "松烟主版：开"
                    : "KEYBLOCK: ON"
                  : isZh
                    ? "松烟主版：关"
                    : "KEYBLOCK: OFF"}
              </span>
            </UkyButton>
            <UkyBadge tone="prussian">ANH-1856</UkyBadge>
          </div>
        </header>

        {/* Hero Nishiki-e Oban Exhibition */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <UkySheetFrame
            code={active.code}
            blocks={active.blocks}
            title={
              isZh ? "江户多色锦绘木刻海报与晕染天际" : "Edo Polychrome Nishiki-e Woodblock Posters"
            }
            band={active.band}
            className="lg:col-span-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="min-w-0 flex-1">
                <p className="text-sm leading-relaxed font-medium text-[var(--uky-ink-secondary)]">
                  {isZh
                    ? "立足广重与国芳多色木刻海报传统：古楮和纸浅底托起柏林普鲁士蓝晕染天际、柿朱红建筑焦点与双线竖排朱红题签印，鲜明区隔于面向代码编辑器的暗色主题。"
                    : "Celebrates Hiroshige and Kuniyoshi polychrome oban posters: aged mulberry washi paper, Prussian Berlin blue bokashi horizons, persimmon vermilion seals, and upright vertical title cartouches."}
                </p>

                {/* 3-Print Switcher */}
                <div className="mt-5 flex flex-wrap gap-2">
                  {FEATURED_PRINTS.map((item) => {
                    const selected = item.id === active.id;
                    return (
                      <UkyButton
                        key={item.id}
                        variant={selected ? "prussian" : "washi"}
                        size="sm"
                        onClick={() => setActiveId(item.id)}
                      >
                        <span className="uky-mono">{item.code}</span>
                        <span>{item.seal}</span>
                      </UkyButton>
                    );
                  })}
                </div>
              </div>

              <div className="hidden sm:block">
                <UkyCartoucheSeal title={active.seal} subtitle="大判" />
              </div>
            </div>

            {/* Active Print Essay */}
            <div
              style={{
                backgroundColor: "var(--uky-bg-surface)",
                borderColor: "var(--uky-border-strong)",
              }}
              className="mt-5 rounded-[var(--uky-radius-control)] border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="uky-display text-base font-extrabold text-[var(--uky-ink)] sm:text-lg">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <UkyBadge tone="vermilion">{active.blocks}</UkyBadge>
              </div>
              <div className="mt-1 text-xs font-semibold text-[var(--uky-prussian-text)]">
                {isZh ? active.series.zh : active.series.en}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--uky-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <UkyKentoBar blockSpec={active.dimensions} editionCode={active.code} />
              </div>
            </div>
          </UkySheetFrame>

          {/* Right Live SVG Woodblock Poster + Provenance Card */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{ boxShadow: "var(--uky-shadow-vermilion)" }}
              className="uky-print-settle"
              key={`${active.id}-${String(showKeyblock)}`}
            >
              <UkyWoodblockPrint
                print={active.print}
                showKeyblock={showKeyblock}
                cartoucheTitle={active.seal}
                className="h-64 w-full sm:h-72"
              />
            </div>

            <div
              style={{
                backgroundColor: "var(--uky-bg-elevated)",
                borderColor: "var(--uky-border-strong)",
                boxShadow: "var(--uky-shadow-seal)",
              }}
              className="flex items-center justify-between gap-4 border-2 p-4"
            >
              <div className="min-w-0">
                <div className="uky-mono text-[10px] font-bold tracking-[0.1em] text-[var(--uky-vermilion-text)] uppercase">
                  {active.code} · {active.blocks}
                </div>
                <div className="uky-display mt-1 text-base font-extrabold text-[var(--uky-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <div className="uky-mono mt-1 text-[10.5px] font-semibold text-[var(--uky-ink-muted)]">
                  {active.dimensions}
                </div>
              </div>
              <UkyCartoucheSeal title={active.seal} />
            </div>
          </div>
        </div>

        {/* Three Nishiki-e Principles */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {principles.map((p) => (
            <UkySheetFrame key={p.code} code={p.code} band="surface">
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    backgroundColor: "var(--uky-prussian)",
                    color: "var(--uky-on-prussian)",
                    borderColor: "var(--uky-border-strong)",
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2"
                >
                  <UkyIcon icon={p.icon} size="sm" />
                </div>
                <h3 className="uky-display text-sm leading-snug font-extrabold text-[var(--uky-ink)]">
                  {p.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--uky-ink-secondary)]">
                {p.body}
              </p>
            </UkySheetFrame>
          ))}
        </div>

        {/* Exhibition Series Calendar */}
        <UkySheetFrame
          code="HANMOTO EXHIBITION CATALOG"
          blocks="ASAKUSA · SUMIDA · 1856"
          title={isZh ? "浅草版元堂锦绘特展序列" : "Asakusa Hanmoto Exhibition Series"}
          band="washi"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {exhibitions.map((ex) => (
              <div
                key={ex.code}
                style={{
                  backgroundColor: "var(--uky-bg-surface)",
                  borderColor: "var(--uky-border-strong)",
                }}
                className="flex min-w-0 flex-col justify-between rounded-[var(--uky-radius-control)] border-2 p-4"
              >
                <div>
                  <div className="uky-mono flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--uky-prussian-text)] uppercase">
                    <span>{ex.code}</span>
                    <span>{ex.blocks}</span>
                  </div>
                  <div className="uky-display mt-2 text-sm leading-snug font-extrabold text-[var(--uky-ink)]">
                    {isZh ? ex.zh : ex.en}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--uky-border)] pt-3">
                  <UkyBadge tone={ex.tone}>{ex.status}</UkyBadge>
                  <span className="uky-mono text-[10px] font-bold text-[var(--uky-ink-muted)]">
                    OBAN PRINT
                  </span>
                </div>
              </div>
            ))}
          </div>
        </UkySheetFrame>
      </div>
    </div>
  );
}
