import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Compass,
  Feather,
  FileText,
  LineChart,
} from "lucide-react";
import * as React from "react";
import {
  TufteBadge,
  TufteButton,
  TufteColophonMark,
  TufteIcon,
  TufteMarginNote,
  TufteNewThought,
  TufteSidenoteAnchor,
  TufteSlopegraph,
  TufteSparkline,
  TufteTabs,
  type TufteSlopeRow,
} from "../primitives";

type LandingLocale = "zh" | "en";
type EditionFilter = "all" | "cartography" | "statistics";

interface MonographPlate {
  id: string;
  code: string;
  category: "cartography" | "statistics";
  year: string;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  excerpt: { zh: string; en: string };
  series: number[];
  unit: string;
  pages: number;
}

const MONOGRAPH_PLATES: MonographPlate[] = [
  {
    id: "pl-01",
    code: "FMG-049 · PL. I",
    category: "cartography",
    year: "2026",
    title: {
      zh: "海岸潮汐与高密度等深线图谱",
      en: "Tidal Bathymetry & High-Density Contour Plates",
    },
    author: { zh: "林砚秋 · 笺注辑刊第四卷", en: "Clara Lindholm · Vol. IV" },
    excerpt: {
      zh: "以 0.25pt 精细等深线叠加月相时间轴，在单幅四开图版上同时承载六项水文变量。",
      en: "Superimposing 0.25pt bathymetric contours with lunar tide cycles across one quarto spread.",
    },
    series: [32, 38, 44, 41, 53, 62, 69, 78],
    unit: "m",
    pages: 184,
  },
  {
    id: "pl-02",
    code: "FMG-047 · PL. II",
    category: "statistics",
    year: "2025",
    title: {
      zh: "嵌字微线图与百年气象异常录",
      en: "Word-Sized Sparklines in Centennial Climate Ledgers",
    },
    author: { zh: "沈度 · 数量史编研室", en: "Henrik Vestergaard · Quantitative History" },
    excerpt: {
      zh: "将百余年逐月气温距平压缩为行高 14px 的句内微线图，彻底告别冗长跨页附录表。",
      en: "Condensing century-scale monthly anomalies into 14px cap-height graphics right inside prose.",
    },
    series: [12, 15, 14, 19, 22, 27, 31, 36],
    unit: "°",
    pages: 216,
  },
  {
    id: "pl-03",
    code: "FMG-044 · PL. III",
    category: "cartography",
    year: "2025",
    title: {
      zh: "铁路时刻表的斜率几何与多维排印",
      en: "Timetable Slopes & Multi-Variable Graphic Tables",
    },
    author: { zh: "顾清言 · 交通图史丛编", en: "Maren Solberg · Transit Monographs" },
    excerpt: {
      zh: "复原十九世纪巴黎—里昂运行图的对角斜率语法，验证无网格线下的瞬时读速优势。",
      en: "Reconstructing nineteenth-century rail diagram slopes to test zero-grid reading velocity.",
    },
    series: [51, 56, 54, 63, 67, 72, 79, 86],
    unit: "%",
    pages: 162,
  },
];

const PRESS_SLOPES: TufteSlopeRow[] = [
  {
    id: "reading-retention",
    label: "Note Recall",
    leftValue: 48,
    rightValue: 84,
    unit: "%",
    tone: "crimson",
  },
  {
    id: "ink-efficiency",
    label: "Data-Ink Ratio",
    leftValue: 37,
    rightValue: 89,
    unit: "%",
    tone: "slate",
  },
  {
    id: "eye-jumps",
    label: "Page Flips / Ch.",
    leftValue: 42,
    rightValue: 4,
    unit: "",
    tone: "ochre",
  },
  {
    id: "plate-density",
    label: "Figures / Spread",
    leftValue: 18,
    rightValue: 64,
    unit: "",
    tone: "sage",
  },
];

export default function TufteEditorialLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeNote, setActiveNote] = React.useState<number>(1);
  const [activeSlope, setActiveSlope] = React.useState<string | null>("reading-retention");
  const [editionFilter, setEditionFilter] = React.useState<EditionFilter>("all");
  const [selectedPlateId, setSelectedPlateId] = React.useState<string>("pl-01");

  const visiblePlates = MONOGRAPH_PLATES.filter((p) =>
    editionFilter === "all" ? true : p.category === editionFilter
  );
  const selectedPlate =
    MONOGRAPH_PLATES.find((p) => p.id === selectedPlateId) ?? MONOGRAPH_PLATES[0];

  return (
    <div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-14">
      <div className="mx-auto max-w-5xl space-y-14">
        {/* Press Masthead */}
        <header className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TufteColophonMark className="h-7 w-7 text-[var(--tft-ink)]" />
              <div className="min-w-0">
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "笺注辑刊 · FOLIO MONOGRAPH PRESS"
                    : "FOLIO MONOGRAPH · INDEPENDENT PRESS"}
                </div>
                <div className="text-xs italic text-[var(--tft-ink-muted)]">
                  {isZh
                    ? "第四卷 · 2026 秋季刊 · 120gsm 象牙棉纸精排"
                    : "Volume IV · Autumn 2026 · Set in Newsreader & Cormorant Garamond"}
                </div>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TufteBadge tone="crimson">ISSN 2994-049X</TufteBadge>
              <TufteBadge tone="muted">{isZh ? "第四版精校" : "FOURTH EDITION"}</TufteBadge>
            </div>
          </div>

          <div className="tft-rule-double" />
        </header>

        {/* Hero Frontispiece — Asymmetric 62/38 Sidenote Spread */}
        <section className="tft-ink-settle space-y-8">
          <div className="tft-sidenote-grid items-start">
            <div className="min-w-0 space-y-6">
              <div>
                <p className="tft-mono text-[11px] tracking-[0.12em] uppercase text-[var(--tft-ink-muted)]">
                  {isZh ? "卷首导言 · 信息展示与书页秩序" : "FRONTISPIECE · ON QUANTITATIVE PRINT"}
                </p>
                <h1 className="tft-display mt-2 text-4xl leading-[1.08] font-medium tracking-[-0.015em] text-[var(--tft-ink)] sm:text-5xl">
                  {isZh ? (
                    <>
                      让证据与旁注
                      <br />
                      <span className="italic text-[var(--tft-crimson-text)]">共居同一书页。</span>
                    </>
                  ) : (
                    <>
                      Evidence & Marginalia
                      <br />
                      <span className="italic text-[var(--tft-crimson-text)]">
                        on a Single Page.
                      </span>
                    </>
                  )}
                </h1>
              </div>

              <blockquote
                style={{ borderColor: "var(--tft-rule-strong)" }}
                className="border-l-2 pl-4 text-base leading-[1.7] italic text-[var(--tft-ink-secondary)]"
              >
                {isZh
                  ? "“优秀的信息设计从不削减内容复杂度，而是通过精确的版面几何、高数据墨水比与紧邻正文的旁注，把读者的注意力全部归还给思想本身。”"
                  : "“Graphical excellence consists of complex ideas communicated with clarity, precision, and efficiency — letting prose, marginalia, and word-sized data share one quiet sheet.”"}
                <footer className="tft-mono mt-2 text-[10.5px] not-italic tracking-[0.08em] uppercase text-[var(--tft-ink-muted)]">
                  —{" "}
                  {isZh
                    ? "笺注辑刊编委会 · 版式宪章第 I 条"
                    : "Folio Monograph Editorial Charter, §I"}
                </footer>
              </blockquote>

              <p className="text-[17px] leading-[1.82] text-[var(--tft-ink)]">
                <TufteNewThought>
                  {isZh ? "在当代数字出版物中，" : "In modern digital publishing,"}
                </TufteNewThought>{" "}
                {isZh
                  ? "脚注常被流放至万字长文的末尾，迫使读者反复折返。笺注辑刊恢复了文艺复兴以来最克制的双栏比例"
                  : "commentary is too often exiled to distant footers, fracturing attention. Folio Monograph restores the asymmetric book spread"}
                <TufteSidenoteAnchor
                  number={1}
                  active={activeNote === 1}
                  onSelect={() => setActiveNote(1)}
                />
                {isZh
                  ? "：右侧 38% 留白专供编号旁注、出处引文与行内趋势微线图 "
                  : ": reserving 38% of the page width for numbered sidenotes, citations, and inline sparklines "}
                <TufteSparkline
                  data={[41, 46, 52, 57, 64, 71, 79, 88]}
                  unit="%"
                  label={isZh ? "数据墨水比演进" : "Data-ink progression"}
                />
                {isZh
                  ? "。与此同时，图版跨页切换开销下降至 "
                  : ". Across 48 tested chapters, reference jumps dropped to "}
                <TufteSparkline
                  data={[42, 36, 29, 21, 14, 9, 6, 4]}
                  tone="slate"
                  label={isZh ? "每章翻页查注次数" : "Reference jumps per chapter"}
                />
                <TufteSidenoteAnchor
                  number={2}
                  active={activeNote === 2}
                  onSelect={() => setActiveNote(2)}
                />
                {isZh
                  ? "，让统计论证如散文般连贯展开。"
                  : ", allowing statistical arguments to read with the cadence of prose."}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <TufteButton variant="crimson" onClick={() => setActiveNote(1)}>
                  <TufteIcon icon={BookOpen} size="sm" />
                  <span>{isZh ? "品读本卷精选专著" : "Read Current Issue"}</span>
                  <TufteIcon icon={ArrowRight} size="xs" />
                </TufteButton>
                <TufteButton variant="outline" onClick={() => setActiveNote(2)}>
                  <TufteIcon icon={LineChart} size="sm" />
                  <span>{isZh ? "检视斜率图数据" : "Inspect Slopegraph"}</span>
                </TufteButton>
              </div>
            </div>

            {/* Right Margin Sidenotes */}
            <div className="min-w-0 space-y-6 lg:pt-14">
              <TufteMarginNote
                number={1}
                label={isZh ? "版心与边栏比例" : "FOLIO MEASURE"}
                active={activeNote === 1}
              >
                {isZh
                  ? "主文行长严格维持在 58–66 个英文字符（中文约 30–34 字），右侧旁注栏独立承接考据与图注，彻底消除弹窗遮挡。"
                  : "Main prose holds 58–66 characters per line while the right margin carries citations and small figures directly adjacent to their anchor."}
              </TufteMarginNote>

              <TufteMarginNote
                number={2}
                label={isZh ? "微线图读数注记" : "SPARKLINE READING"}
                active={activeNote === 2}
              >
                {isZh
                  ? "灰调背景带标示历史四分位区间，末端朱砂圆点对应当前版次实测值，实现“文字即图表”的零割裂体验。"
                  : "The subtle tint band marks the interquartile normal range; the terracotta crimson dot pinpoints the latest audited edition."}
              </TufteMarginNote>

              <div
                style={{
                  borderColor: "var(--tft-rule)",
                  backgroundColor: "var(--tft-bg-surface)",
                  borderRadius: "var(--tft-radius-plate)",
                }}
                className="border p-4"
              >
                <div className="tft-mono text-[10px] tracking-[0.12em] uppercase text-[var(--tft-ink-muted)]">
                  {isZh ? "本卷出版纪要" : "COLOPHON LEDGER"}
                </div>
                <dl className="mt-3 space-y-2 text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--tft-ink-muted)]">
                      {isZh ? "纸面色温" : "Paper Stock"}
                    </dt>
                    <dd className="tft-mono text-[var(--tft-ink)]">#FFFFF8 / 120gsm</dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--tft-ink-muted)]">
                      {isZh ? "旁注条目" : "Sidenotes"}
                    </dt>
                    <dd className="tft-mono text-[var(--tft-crimson-text)]">
                      142 {isZh ? "条" : "indexed"}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <dt className="text-[var(--tft-ink-muted)]">
                      {isZh ? "矢量微图" : "Inline Plots"}
                    </dt>
                    <dd className="tft-mono text-[var(--tft-ink)]">38 SVG</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        {/* Quantitative Evidence Section: Two-Epoch Slopegraph */}
        <section style={{ borderColor: "var(--tft-rule)" }} className="space-y-6 border-t pt-10">
          <div className="tft-sidenote-grid items-center">
            <div className="min-w-0 space-y-4">
              <div>
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh
                    ? "图版 I · 两代出版形式斜率对照"
                    : "PLATE I · TWO-EPOCH EDITORIAL SLOPEGRAPH"}
                </div>
                <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
                  {isZh
                    ? "1978 传统脚注版 vs 2026 旁注精排版"
                    : "1978 Endnote Quarto vs 2026 Sidenote Folio"}
                </h2>
              </div>

              <div
                style={{
                  borderColor: "var(--tft-rule)",
                  backgroundColor: "var(--tft-bg-surface)",
                  borderRadius: "var(--tft-radius-plate)",
                }}
                className="border p-5"
              >
                <TufteSlopegraph
                  leftHeader="1978 ENDNOTE"
                  rightHeader="2026 SIDENOTE"
                  rows={PRESS_SLOPES}
                  activeId={activeSlope}
                  onSelectRow={(id) => setActiveSlope((prev) => (prev === id ? null : id))}
                  caption={
                    isZh
                      ? "点击斜率线切换单项高亮；无外框、无格线、直接标值。"
                      : "Select any slope line to isolate its trajectory — direct numeric labels without chart cages."
                  }
                />
              </div>
            </div>

            <div className="min-w-0 space-y-4">
              <TufteMarginNote
                number={3}
                label={isZh ? "斜率解读" : "SLOPE ANNOTATION"}
                active={Boolean(activeSlope)}
              >
                {isZh
                  ? "传统学术出版将注释压在章末，读者平均每章需翻页查注 42 次；改用宽右栏旁注后，每章查注折返降至 4 次，同时注释记忆留存率由 48% 跃升至 84%。"
                  : "Moving annotations from chapter endnotes into the right margin cut disruptive page flips from 42 to 4 per chapter while lifting commentary recall from 48% to 84%."}
              </TufteMarginNote>
              <div className="flex flex-wrap gap-2">
                {PRESS_SLOPES.map((row) => (
                  <TufteButton
                    key={row.id}
                    size="sm"
                    variant={activeSlope === row.id ? "crimson" : "outline"}
                    onClick={() => setActiveSlope(row.id)}
                  >
                    <span>{row.label}</span>
                  </TufteButton>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Monograph Plates Catalog Showcase */}
        <section style={{ borderColor: "var(--tft-rule)" }} className="space-y-6 border-t pt-10">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                {isZh ? "精选专著与铜版图录" : "CURATED MONOGRAPHS & PLATES"}
              </div>
              <h2 className="tft-display mt-1 text-2xl font-medium sm:text-3xl">
                {isZh ? "本季在印书目" : "Current Press Catalogue"}
              </h2>
            </div>

            <TufteTabs
              value={editionFilter}
              onChange={setEditionFilter}
              items={[
                { id: "all", label: isZh ? "全部卷目" : "All Plates" },
                { id: "cartography", label: isZh ? "制图与等深线" : "Cartography" },
                { id: "statistics", label: isZh ? "数量史与统计" : "Quantitative" },
              ]}
            />
          </div>

          <div className="tft-sidenote-grid items-start">
            <div
              className="min-w-0 divide-y border-t border-b"
              style={{ borderColor: "var(--tft-rule)" }}
            >
              {visiblePlates.map((plate) => {
                const isSelected = plate.id === selectedPlate.id;
                return (
                  <button
                    key={plate.id}
                    type="button"
                    onClick={() => setSelectedPlateId(plate.id)}
                    style={{
                      borderColor: "var(--tft-rule-faint)",
                      backgroundColor: isSelected ? "var(--tft-bg-surface)" : "transparent",
                    }}
                    className="tft-transition block w-full cursor-pointer px-4 py-5 text-left hover:bg-[var(--tft-bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--tft-crimson)]"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="tft-mono text-[10.5px] tracking-[0.1em] text-[var(--tft-crimson-text)]">
                        {plate.code}
                      </span>
                      <TufteSparkline
                        data={plate.series}
                        unit={plate.unit}
                        width={72}
                        height={18}
                      />
                    </div>
                    <h3 className="tft-display mt-1.5 text-xl font-medium text-[var(--tft-ink)]">
                      {isZh ? plate.title.zh : plate.title.en}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--tft-ink-secondary)]">
                      {isZh ? plate.excerpt.zh : plate.excerpt.en}
                    </p>
                    <div className="tft-mono mt-2.5 flex flex-wrap items-center gap-3 text-[10.5px] text-[var(--tft-ink-muted)]">
                      <span>{isZh ? plate.author.zh : plate.author.en}</span>
                      <span>·</span>
                      <span>
                        {plate.pages} {isZh ? "页" : "pp."}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Margin provenance card for selected monograph */}
            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="min-w-0 space-y-4 border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="tft-mono text-[10px] tracking-[0.12em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh ? "选中图版边注" : "SELECTED PLATE NOTE"}
                </span>
                <TufteIcon icon={BookMarked} size="sm" className="text-[var(--tft-crimson-text)]" />
              </div>

              <div>
                <div className="tft-mono text-[11px] text-[var(--tft-ink-muted)]">
                  {selectedPlate.code} · {selectedPlate.year}
                </div>
                <h3 className="tft-display mt-1 text-xl font-medium text-[var(--tft-ink)]">
                  {isZh ? selectedPlate.title.zh : selectedPlate.title.en}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--tft-ink-secondary)]">
                  {isZh ? selectedPlate.excerpt.zh : selectedPlate.excerpt.en}
                </p>
              </div>

              <div
                style={{ borderColor: "var(--tft-rule)" }}
                className="flex items-center justify-between border-t pt-3"
              >
                <span className="tft-mono text-[10.5px] text-[var(--tft-ink-muted)]">
                  {isZh ? "序列趋势" : "SERIES"}
                </span>
                <TufteSparkline
                  data={selectedPlate.series}
                  unit={selectedPlate.unit}
                  width={92}
                  height={22}
                />
              </div>

              <div className="flex flex-wrap gap-2 pt-1">
                <TufteBadge tone="slate">
                  <TufteIcon icon={Compass} size="xs" />
                  <span>{selectedPlate.category}</span>
                </TufteBadge>
                <TufteBadge tone="muted">
                  <TufteIcon icon={FileText} size="xs" />
                  <span>{selectedPlate.pages} PP</span>
                </TufteBadge>
              </div>

              <TufteButton variant="ink" size="sm" className="w-full">
                <TufteIcon icon={Feather} size="xs" />
                <span>{isZh ? "调阅完整边注样本" : "Request Folio Specimen"}</span>
              </TufteButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
