import { BookOpen, Filter, Library, RotateCcw, Search, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  TufteBadge,
  TufteButton,
  TufteColophonMark,
  TufteIcon,
  TufteInput,
  TufteMarginNote,
  TufteSparkline,
  TufteTabs,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type DisciplineFilter = "all" | "cartography" | "typography" | "biostatistics" | "timeseries";

interface ArchiveEntry {
  id: string;
  plateNo: string;
  discipline: Exclude<DisciplineFilter, "all">;
  edition: string;
  year: number;
  title: { zh: string; en: string };
  author: { zh: string; en: string };
  sidenoteCount: number;
  dataInkRatio: number;
  trend: number[];
  provenance: { zh: string; en: string };
  colophonNote: { zh: string; en: string };
}

const ARCHIVE_ENTRIES: ArchiveEntry[] = [
  {
    id: "fmg-049",
    plateNo: "FMG-049",
    discipline: "typography",
    edition: "ED. IV",
    year: 2026,
    title: { zh: "非对称旁注与文艺复兴书版几何", en: "Asymmetric Marginalia & Quarto Geometry" },
    author: { zh: "林砚秋", en: "C. Lindholm" },
    sidenoteCount: 64,
    dataInkRatio: 91,
    trend: [62, 68, 72, 75, 81, 86, 91],
    provenance: {
      zh: "依据威尼斯十六世纪四开本版心比 1:1.618 重绘，旁注与正文共享同一基线网格。",
      en: "Reconstructed from Venetian 16th-century quarto proportions with baseline-locked sidenotes.",
    },
    colophonNote: {
      zh: "正文采用 18px Newsreader，旁注 13.5px 紧贴右栏，零脚注折返。",
      en: "Typeset in 18px Newsreader paired with 13.5px right-margin citations.",
    },
  },
  {
    id: "fmg-046",
    plateNo: "FMG-046",
    discipline: "cartography",
    edition: "ED. II",
    year: 2026,
    title: {
      zh: "多尺度洋流箭头与港口潮位图集",
      en: "Multi-Scale Tidal Vectors & Harbor Contours",
    },
    author: { zh: "顾清言", en: "M. Solberg" },
    sidenoteCount: 48,
    dataInkRatio: 88,
    trend: [54, 59, 64, 71, 78, 84, 88],
    provenance: {
      zh: "收录 24 幅铜版蚀刻精度海图，取消全部冗余方格网线，以微型刻度标注潮差。",
      en: "Collects 24 copperplate-grade harbor charts replacing grid cages with subtle range ticks.",
    },
    colophonNote: {
      zh: "四色低饱和墨水（浓黑、铁胆蓝、朱砂、赭石）严格分层编码。",
      en: "Encoded in four restrained inks: lampblack, iron-gall slate, crimson, and ochre.",
    },
  },
  {
    id: "fmg-042",
    plateNo: "FMG-042",
    discipline: "biostatistics",
    edition: "ED. III",
    year: 2025,
    title: { zh: "临床生命体征行内微线图手册", en: "Clinical Sparklines for Longitudinal Vitals" },
    author: { zh: "周明远", en: "Dr. E. Halvorsen" },
    sidenoteCount: 53,
    dataInkRatio: 93,
    trend: [70, 74, 79, 82, 87, 90, 93],
    provenance: {
      zh: "将住院病历 72 小时血压与心率曲线压缩入单行文字高度，并附灰带正常区间。",
      en: "Condenses 72-hour ward vitals into cap-height inline sparklines with normal-range bands.",
    },
    colophonNote: {
      zh: "经 120 位临床医师双盲测试，异常趋势识别耗时缩短 41%。",
      en: "Blind-tested across 120 clinicians, cutting anomaly recognition latency by 41%.",
    },
  },
  {
    id: "fmg-039",
    plateNo: "FMG-039",
    discipline: "timeseries",
    edition: "ED. II",
    year: 2025,
    title: {
      zh: "铁路运行斜率图与准点率百年考",
      en: "Railway Schedule Slopes & Punctuality Ledgers",
    },
    author: { zh: "沈度", en: "H. Vestergaard" },
    sidenoteCount: 41,
    dataInkRatio: 86,
    trend: [49, 55, 61, 67, 74, 81, 86],
    provenance: {
      zh: "整理 1885–2025 年欧亚干线时刻表，利用斜率线直观看清速度跃升与停站密度。",
      en: "Compares Eurasian rail corridors (1885–2025) through unboxed direct-labeled slope lines.",
    },
    colophonNote: {
      zh: "所有时刻数字采用等宽表列体（tabular-nums），对齐误差低于 0.1px。",
      en: "All departure timestamps aligned via tabular-nums IBM Plex Mono.",
    },
  },
  {
    id: "fmg-035",
    plateNo: "FMG-035",
    discipline: "typography",
    edition: "ED. I",
    year: 2024,
    title: { zh: "小型大写字母引语与段落呼吸感", en: "Small-Caps Lead-Ins & Paragraph Rhythm" },
    author: { zh: "许嘉禾", en: "A. Lindqvist" },
    sidenoteCount: 37,
    dataInkRatio: 84,
    trend: [58, 63, 66, 70, 75, 80, 84],
    provenance: {
      zh: "论证如何以小型大写短语取代冗余二级标题盒，让散文论证保持连贯叙事张力。",
      en: "Demonstrates replacing heavy boxed subheaders with subtle small-caps thought openers.",
    },
    colophonNote: {
      zh: "附 16 页纸面实物字距对比样本及暗夜炭纸阅读对比度测试表。",
      en: "Includes 16 kerning plates and night-charcoal contrast verification tables.",
    },
  },
];

export default function TufteEditorialWorkspace({ locale = "zh" }: { locale?: WorkspaceLocale }) {
  const isZh = locale === "zh";
  const [discipline, setDiscipline] = React.useState<DisciplineFilter>("all");
  const [query, setQuery] = React.useState("");
  const [highRatioOnly, setHighRatioOnly] = React.useState(false);
  const [selectedId, setSelectedId] = React.useState<string>("fmg-049");

  const filtered = ARCHIVE_ENTRIES.filter((entry) => {
    if (discipline !== "all" && entry.discipline !== discipline) return false;
    if (highRatioOnly && entry.dataInkRatio < 89) return false;
    if (query.trim()) {
      const q = query.trim().toLowerCase();
      const hay =
        `${entry.plateNo} ${entry.title.zh} ${entry.title.en} ${entry.author.zh} ${entry.author.en} ${entry.discipline}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const activeEntry =
    filtered.find((e) => e.id === selectedId) ?? filtered[0] ?? ARCHIVE_ENTRIES[0];

  const resetFilters = () => {
    setDiscipline("all");
    setQuery("");
    setHighRatioOnly(false);
  };

  return (
    <div className="tft-root tft-paper-grain min-h-full w-full overflow-x-hidden px-5 py-10 sm:px-10 sm:py-12">
      <div className="mx-auto max-w-5xl space-y-8">
        {/* Header */}
        <header className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <TufteColophonMark className="h-7 w-7 text-[var(--tft-ink)]" />
              <div className="min-w-0">
                <div className="tft-mono text-[10.5px] tracking-[0.14em] uppercase text-[var(--tft-crimson-text)]">
                  {isZh ? "笺注辑刊 · 专著与图版编目台" : "FOLIO MONOGRAPH · ARCHIVE CATALOG"}
                </div>
                <h1 className="tft-display text-2xl font-medium sm:text-3xl">
                  {isZh ? "馆藏图版与旁注索引" : "Monograph & Plate Ledger"}
                </h1>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <TufteBadge tone="crimson">
                <TufteIcon icon={Library} size="xs" />
                <span>
                  {filtered.length} / {ARCHIVE_ENTRIES.length} {isZh ? "卷" : "PLATES"}
                </span>
              </TufteBadge>
            </div>
          </div>
          <div className="tft-rule-double" />
        </header>

        {/* Filter Bar */}
        <section className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-6">
              <TufteInput
                label={isZh ? "检索卷号、专著题名或作者" : "SEARCH PLATE NO., TITLE OR AUTHOR"}
                placeholder={
                  isZh ? "例如 FMG-049、微线图、林砚秋……" : "e.g. FMG-049, Sparklines, Lindholm..."
                }
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-2 md:col-span-6 md:justify-end">
              <TufteButton
                size="sm"
                variant={highRatioOnly ? "crimson" : "outline"}
                onClick={() => setHighRatioOnly((v) => !v)}
              >
                <TufteIcon icon={SlidersHorizontal} size="xs" />
                <span>{isZh ? "仅看墨水比 ≥ 89%" : "Data-Ink >= 89%"}</span>
              </TufteButton>
              {(query || discipline !== "all" || highRatioOnly) && (
                <TufteButton size="sm" variant="ghost" onClick={resetFilters}>
                  <TufteIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "重置筛选" : "Reset"}</span>
                </TufteButton>
              )}
            </div>
          </div>

          <TufteTabs
            value={discipline}
            onChange={setDiscipline}
            ariaLabel={isZh ? "按学科筛选" : "Filter by discipline"}
            items={[
              { id: "all", label: isZh ? "全部学科" : "All Disciplines" },
              { id: "typography", label: isZh ? "书版排印" : "Typography" },
              { id: "cartography", label: isZh ? "海图制图" : "Cartography" },
              { id: "biostatistics", label: isZh ? "生物统计" : "Biostatistics" },
              { id: "timeseries", label: isZh ? "时间序列" : "Time Series" },
            ]}
          />
        </section>

        {/* Asymmetric Ledger + Right-Margin Provenance Inspector */}
        <section className="tft-sidenote-grid items-start">
          {/* Main Catalogue Table / Empty State */}
          <div className="min-w-0">
            {filtered.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--tft-rule-strong)",
                  backgroundColor: "var(--tft-bg-surface)",
                  borderRadius: "var(--tft-radius-plate)",
                }}
                className="border border-dashed px-6 py-12 text-center"
              >
                <div className="mx-auto mb-3 inline-flex h-10 w-10 items-center justify-center border border-[var(--tft-rule-strong)] bg-[var(--tft-bg-elevated)] text-[var(--tft-crimson-text)]">
                  <TufteIcon icon={Search} size="md" />
                </div>
                <h2 className="tft-display text-xl font-medium text-[var(--tft-ink)]">
                  {isZh ? "书目库中未检得匹配图版" : "No Matching Monograph Plates"}
                </h2>
                <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--tft-ink-secondary)]">
                  {isZh
                    ? `当前筛选条件（${query ? `关键词“${query}”` : "学科与墨水比限制"}）未命中任何已编目卷册。可清空检索词或恢复全部学科编目。`
                    : `No archival plates match your active constraints (${query ? `"${query}"` : "discipline & data-ink filter"}). Restore the complete ledger to continue inspecting.`}
                </p>
                <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
                  <TufteButton variant="crimson" size="sm" onClick={resetFilters}>
                    <TufteIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复全部馆藏书目" : "Restore Full Catalogue"}</span>
                  </TufteButton>
                  <TufteButton
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      setQuery("FMG-049");
                      setDiscipline("all");
                      setHighRatioOnly(false);
                    }}
                  >
                    <TufteIcon icon={Filter} size="xs" />
                    <span>{isZh ? "跳转至 FMG-049" : "Jump to FMG-049"}</span>
                  </TufteButton>
                </div>
              </div>
            ) : (
              <div
                style={{ borderColor: "var(--tft-rule)" }}
                className="divide-y border-t border-b"
              >
                {filtered.map((entry) => {
                  const selected = entry.id === activeEntry.id;
                  return (
                    <button
                      key={entry.id}
                      type="button"
                      onClick={() => setSelectedId(entry.id)}
                      style={{
                        borderColor: "var(--tft-rule-faint)",
                        backgroundColor: selected ? "var(--tft-bg-surface)" : "transparent",
                        borderLeftColor: selected ? "var(--tft-crimson)" : "transparent",
                      }}
                      className="tft-transition block w-full cursor-pointer border-l-2 px-4 py-4 text-left hover:bg-[var(--tft-bg-surface)] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--tft-crimson)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="tft-mono text-[11px] font-semibold text-[var(--tft-crimson-text)]">
                            {entry.plateNo}
                          </span>
                          <span className="tft-mono text-[10px] text-[var(--tft-ink-muted)]">
                            {entry.edition} · {entry.year}
                          </span>
                        </div>
                        <TufteSparkline
                          data={entry.trend}
                          unit="%"
                          width={74}
                          height={18}
                          label={`${entry.plateNo} data-ink ratio`}
                        />
                      </div>

                      <div className="mt-1.5 flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="tft-display text-lg font-medium text-[var(--tft-ink)]">
                          {isZh ? entry.title.zh : entry.title.en}
                        </h3>
                        <span className="text-xs italic text-[var(--tft-ink-muted)]">
                          {isZh ? entry.author.zh : entry.author.en}
                        </span>
                      </div>

                      <div className="tft-mono mt-2 flex flex-wrap items-center gap-3 text-[10.5px] text-[var(--tft-ink-muted)]">
                        <span>
                          {isZh ? "旁注" : "NOTES"}: {entry.sidenoteCount}
                        </span>
                        <span>·</span>
                        <span>
                          {isZh ? "墨水比" : "DATA-INK"}: {entry.dataInkRatio}%
                        </span>
                        <span>·</span>
                        <span className="uppercase">{entry.discipline}</span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right-Margin Provenance & Colophon Inspector */}
          <div className="min-w-0 space-y-5">
            <TufteMarginNote
              number={activeEntry.plateNo.slice(-2)}
              label={isZh ? "版次考据边注" : "EDITION PROVENANCE"}
              active
            >
              <div className="font-medium text-[var(--tft-ink)]">
                {isZh ? activeEntry.title.zh : activeEntry.title.en}
              </div>
              <p className="mt-1.5">
                {isZh ? activeEntry.provenance.zh : activeEntry.provenance.en}
              </p>
            </TufteMarginNote>

            <div
              style={{
                borderColor: "var(--tft-rule)",
                backgroundColor: "var(--tft-bg-surface)",
                borderRadius: "var(--tft-radius-plate)",
              }}
              className="space-y-3 border p-4"
            >
              <div className="tft-mono text-[10px] tracking-[0.12em] uppercase text-[var(--tft-ink-muted)]">
                {isZh ? "排印附记" : "TYPESETTING NOTE"}
              </div>
              <p className="text-xs leading-relaxed text-[var(--tft-ink-secondary)]">
                {isZh ? activeEntry.colophonNote.zh : activeEntry.colophonNote.en}
              </p>
              <div
                style={{ borderColor: "var(--tft-rule)" }}
                className="flex items-center justify-between border-t pt-3"
              >
                <span className="tft-mono text-[10px] text-[var(--tft-ink-muted)]">
                  {isZh ? "历次改版墨水比" : "REVISION TREND"}
                </span>
                <TufteSparkline data={activeEntry.trend} unit="%" width={86} height={20} />
              </div>
              <TufteButton variant="outline" size="sm" className="w-full">
                <TufteIcon icon={BookOpen} size="xs" />
                <span>{isZh ? "打开本卷旁注全文" : "Open Annotated Spread"}</span>
              </TufteButton>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
