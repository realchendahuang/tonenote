import { ArrowRight, ArrowUpRight, Grid, MapPin } from "lucide-react";
import * as React from "react";
import {
  SwissButton,
  SwissGeometricAnchor,
  SwissGridOverlay,
  SwissIcon,
  SwissIndexBadge,
  SwissMark,
  SwissSegmentedTabs,
  type SwissAnchorKind,
} from "../primitives";

type LandingLocale = "zh" | "en";
type ProgramCategory = "all" | "typography" | "architecture" | "systems";

interface ManifestItem {
  index: string;
  ratio: string;
  anchor: SwissAnchorKind;
  title: { zh: string; en: string };
  body: { zh: string; en: string };
}

const MANIFEST_ITEMS: ManifestItem[] = [
  {
    index: "01",
    ratio: "1 : 1.414",
    anchor: "quarter-arc",
    title: { zh: "数学比例即秩序", en: "Proportion Is Order" },
    body: {
      zh: "采用 DIN 国际纸张 √2 比例与 12 栏非对称网格，令每块留白皆可推导。",
      en: "Built on DIN √2 sheet geometry and 12-column asymmetrical divisions where whitespace is calculated.",
    },
  },
  {
    index: "02",
    ratio: "5 : 7",
    anchor: "diagonal-truss",
    title: { zh: "字阶与标尺秩序", en: "Typographic Hierarchy" },
    body: {
      zh: "摒弃多余装饰，以紧字距现代无衬线字阶和清晰标尺分割线让展讯与场馆时间一目了然。",
      en: "Discard ornament; let tight neo-grotesque type scale and architectural dividing rules make programs scannable.",
    },
  },
  {
    index: "03",
    ratio: "3 : 9",
    anchor: "split-circle",
    title: { zh: "纯几何空间构图", en: "Constructive Geometry" },
    body: {
      zh: "严谨的直角展板边界与包豪斯纯几何圆弧构成稳定的视觉锚点，凸显纯粹的展陈比例。",
      en: "Crisp orthogonal exhibition frames and constructive geometric plates anchor every poster without visual noise.",
    },
  },
  {
    index: "04",
    ratio: "90 : 8 : 2",
    anchor: "grid-matrix",
    title: { zh: "克制的三原色信号", en: "Disciplined Signal Color" },
    body: {
      zh: "档案纸与纯黑墨占据九成视野，仅以信号红、钴蓝与赭黄精准标识焦点与结构节点。",
      en: "Paper and ink own 90% of the field; Signal Red, Cobalt, and Ochre punctuate decisive structural nodes.",
    },
  },
];

interface ProgramRow {
  id: string;
  date: string;
  category: Exclude<ProgramCategory, "all">;
  hall: string;
  title: { zh: string; en: string };
  speaker: { zh: string; en: string };
}

const PROGRAM_ROWS: ProgramRow[] = [
  {
    id: "P-01",
    date: "14.05 · 10:00",
    category: "typography",
    hall: "HALLE A",
    title: {
      zh: "无衬线网格排印与高密度信息索引",
      en: "Neo-Grotesque Grid Typography & Dense Indexing",
    },
    speaker: { zh: "苏黎世排印研究所", en: "Zürich Typographic Institute" },
  },
  {
    id: "P-02",
    date: "15.05 · 14:30",
    category: "architecture",
    hall: "HALLE B",
    title: {
      zh: "德绍包豪斯构图法则在响应式视口中的转译",
      en: "Translating Dessau Constructivist Ratios to Viewports",
    },
    speaker: { zh: "建筑模数实验室", en: "Modular Tectonics Studio" },
  },
  {
    id: "P-03",
    date: "16.05 · 11:00",
    category: "systems",
    hall: "HALLE A",
    title: {
      zh: "公共导视手册：零阴影下的高反差信号系统",
      en: "Transit Sign Manuals: Zero-Shadow High-Contrast Systems",
    },
    speaker: { zh: "巴塞尔视觉规划组", en: "Basel Signage Collective" },
  },
  {
    id: "P-04",
    date: "18.05 · 16:00",
    category: "typography",
    hall: "STUDIO 04",
    title: {
      zh: "中日韩汉字与拉丁等宽数字的栅格对齐实践",
      en: "Aligning CJK Ideographs with Tabular Latin Indices",
    },
    speaker: { zh: "东亚现代排印档案", en: "East Asian Modernist Archive" },
  },
];

export default function SwissLandingExample({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [showGrid, setShowGrid] = React.useState(false);
  const [selectedManifest, setSelectedManifest] = React.useState<string>("01");
  const [programCat, setProgramCat] = React.useState<ProgramCategory>("all");
  const [rsvpState, setRsvpState] = React.useState<"idle" | "confirmed">("idle");

  const activeManifest =
    MANIFEST_ITEMS.find((item) => item.index === selectedManifest) ?? MANIFEST_ITEMS[0];

  const filteredProgram =
    programCat === "all" ? PROGRAM_ROWS : PROGRAM_ROWS.filter((row) => row.category === programCat);

  return (
    <div className="sws-root relative min-h-full w-full overflow-x-hidden">
      <SwissGridOverlay visible={showGrid} columns={12} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 sm:px-6">
        {/* Exposed 2px Architectural Masthead */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="flex flex-wrap items-center justify-between gap-3 border-b-2 py-4"
        >
          <div className="flex items-center gap-3">
            <SwissMark className="h-6 w-6" />
            <div>
              <div className="sws-mono text-xs font-bold uppercase tracking-[0.12em]">
                {isZh ? "苏黎世现代设计双年展" : "ZÜRICH DESIGN BIENNALE"}
              </div>
              <div className="sws-mono text-[10px] uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]">
                ARCHIV 26 · 47°22&apos;N 8°32&apos;E
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SwissButton
              size="sm"
              variant={showGrid ? "signal" : "outline"}
              onClick={() => setShowGrid((v) => !v)}
            >
              <SwissIcon icon={Grid} size="xs" />
              <span>{showGrid ? "GRID 12: ON" : "GRID 12: OFF"}</span>
            </SwissButton>
            <SwissButton
              size="sm"
              variant={rsvpState === "confirmed" ? "ink" : "signal"}
              onClick={() => setRsvpState((s) => (s === "idle" ? "confirmed" : "idle"))}
            >
              <span>
                {rsvpState === "confirmed"
                  ? isZh
                    ? "已登记展证 #0412"
                    : "PASS REGISTERED #0412"
                  : isZh
                    ? "登记观展"
                    : "REGISTER PASS"}
              </span>
            </SwissButton>
          </div>
        </header>

        {/* Asymmetrical 12-Column Monumental Poster Hero */}
        <section
          style={{ borderColor: "var(--sws-rule)" }}
          className="grid grid-cols-1 border-b-2 lg:grid-cols-12"
        >
          {/* Left 8-Col Monumental Typographic Slab */}
          <div
            style={{ borderColor: "var(--sws-rule)" }}
            className="min-w-0 border-b py-8 lg:col-span-8 lg:border-r lg:border-b-0 lg:py-12 lg:pr-8"
          >
            <div className="mb-5 flex flex-wrap items-center gap-2">
              <SwissIndexBadge index="NO. 26" tone="red" />
              <span className="sws-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]">
                {isZh
                  ? "14.05 — 28.09.2026 · 国际主义排印与建筑模数展"
                  : "14.05 — 28.09.2026 · INTERNATIONAL TYPOGRAPHY & MODULAR ARCHITECTURE"}
              </span>
            </div>

            <h1 className="sws-display break-words text-[clamp(2.5rem,8.5vw,5.75rem)] font-black uppercase text-[var(--sws-ink)]">
              {isZh ? (
                <>
                  栅格即
                  <span style={{ color: "var(--sws-red)" }}>客观</span>
                  <br />
                  排印即建筑
                </>
              ) : (
                <>
                  GRID IS
                  <br />
                  <span style={{ color: "var(--sws-red)" }}>OBJECTIVE</span>
                  <br />
                  FORM.
                </>
              )}
            </h1>

            <div
              style={{ borderColor: "var(--sws-rule-subtle)" }}
              className="mt-8 grid grid-cols-1 gap-6 border-t pt-6 sm:grid-cols-12"
            >
              <p className="min-w-0 text-[15px] leading-[1.68] text-[var(--sws-ink-secondary)] sm:col-span-8">
                {isZh
                  ? "回归 1958 年苏黎世与德绍的纯粹秩序：拒绝圆角软化、渐变滤镜与拟物投影，以严谨的 12 栏非对称结构与绝对齐左排版，重塑当代数字界面的可读性基线。"
                  : "Returning to the structural discipline of 1958 Zürich and Dessau: zero rounded softness, zero shadow theater, and asymmetrical 12-column clarity rebuilt for live interfaces."}
              </p>
              <div className="flex min-w-0 flex-col justify-between gap-3 sm:col-span-4">
                <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                  <div>{isZh ? "当前聚焦法则" : "ACTIVE PRINCIPLE"}</div>
                  <div className="mt-0.5 font-bold text-[var(--sws-ink)]">
                    {activeManifest.index} / {activeManifest.ratio}
                  </div>
                </div>
                <SwissButton
                  variant="ink"
                  onClick={() => setShowGrid((v) => !v)}
                  className="w-full"
                >
                  <span>{isZh ? "检视 12 栏结构" : "INSPECT 12-COL"}</span>
                  <SwissIcon icon={ArrowRight} size="xs" />
                </SwissButton>
              </div>
            </div>
          </div>

          {/* Right 4-Col Geometric Anchor & Tabular Metadata Rail */}
          <div className="flex min-w-0 flex-col justify-between lg:col-span-4">
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-surface)",
              }}
              className="flex flex-col items-start justify-between gap-6 border-b p-6 lg:p-8"
            >
              <div className="flex w-full items-start justify-between gap-2">
                <span className="sws-mono text-[11px] font-bold uppercase text-[var(--sws-ink-muted)]">
                  PLATE // {activeManifest.index}
                </span>
                <span className="sws-display text-5xl font-black leading-none text-[var(--sws-red)]">
                  26
                </span>
              </div>

              <div className="flex w-full items-center justify-center py-2">
                <SwissGeometricAnchor
                  kind={activeManifest.anchor}
                  className="h-36 w-36 sm:h-44 sm:w-44"
                />
              </div>

              <div className="w-full">
                <div className="sws-mono text-[11px] font-bold uppercase text-[var(--sws-red)]">
                  RATIO {activeManifest.ratio}
                </div>
                <div className="mt-1 text-base font-extrabold tracking-[-0.02em]">
                  {activeManifest.title[locale]}
                </div>
              </div>
            </div>

            {/* Metadata Rail */}
            <div className="divide-y" style={{ borderColor: "var(--sws-rule-subtle)" }}>
              {[
                {
                  k: isZh ? "展馆坐标" : "VENUE",
                  v: isZh ? "苏黎世艺术厅 · LIMMATQUAI" : "KUNSTHALLE · LIMMATQUAI",
                },
                {
                  k: isZh ? "标准印制" : "SPEC FORMAT",
                  v: "DIN A1 · 594 × 841 MM",
                },
                {
                  k: isZh ? "油墨色版" : "INK PLATES",
                  v: "K100 + PMS 485C + COBALT",
                },
              ].map((meta) => (
                <div
                  key={meta.k}
                  style={{ borderColor: "var(--sws-rule-subtle)" }}
                  className="flex items-center justify-between gap-2 px-6 py-3"
                >
                  <span className="sws-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]">
                    {meta.k}
                  </span>
                  <span className="sws-mono text-right text-[11px] font-semibold text-[var(--sws-ink)]">
                    {meta.v}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Numbered 01–04 Manifest Grid */}
        <section style={{ borderColor: "var(--sws-rule)" }} className="border-b-2 py-8">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="MANIFEST" tone="ink" />
              <h2 className="text-sm font-extrabold uppercase tracking-[0.06em]">
                {isZh
                  ? "四项客观架构公理（点击切换海报几何版）"
                  : "Four Objective Axioms (Click to Switch Poster Plate)"}
              </h2>
            </div>
            <span className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">01 — 04</span>
          </div>

          <div
            style={{ borderColor: "var(--sws-rule)" }}
            className="grid grid-cols-1 border sm:grid-cols-2 lg:grid-cols-4"
          >
            {MANIFEST_ITEMS.map((item, idx) => {
              const active = item.index === selectedManifest;
              return (
                <button
                  key={item.index}
                  type="button"
                  onClick={() => setSelectedManifest(item.index)}
                  style={{
                    backgroundColor: active ? "var(--sws-ink)" : "var(--sws-bg-elevated)",
                    color: active ? "var(--sws-bg)" : "var(--sws-ink)",
                    borderColor: "var(--sws-rule)",
                  }}
                  className={[
                    "sws-snap flex min-w-0 cursor-pointer flex-col justify-between p-5 text-left",
                    idx > 0 ? "border-t sm:border-t-0" : "",
                    idx % 2 === 1 ? "sm:border-l" : "",
                    idx >= 2 ? "sm:border-t lg:border-t-0" : "",
                    idx > 0 ? "lg:border-l" : "",
                  ].join(" ")}
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <span
                        style={{
                          color: active ? "var(--sws-red)" : "var(--sws-red)",
                        }}
                        className="sws-display text-3xl font-black leading-none"
                      >
                        {item.index}
                      </span>
                      <span
                        style={{
                          color: active ? "var(--sws-bg)" : "var(--sws-ink-muted)",
                        }}
                        className="sws-mono text-[11px] font-semibold opacity-80"
                      >
                        {item.ratio}
                      </span>
                    </div>
                    <h3 className="text-base font-extrabold tracking-[-0.02em]">
                      {item.title[locale]}
                    </h3>
                    <p
                      style={{
                        color: active ? "var(--sws-bg)" : "var(--sws-ink-secondary)",
                      }}
                      className="mt-2 text-xs leading-relaxed opacity-90"
                    >
                      {item.body[locale]}
                    </p>
                  </div>
                  <div className="sws-mono mt-5 flex items-center gap-1 text-[10px] font-bold uppercase tracking-[0.08em]">
                    <span>
                      {active
                        ? isZh
                          ? "当前展示版"
                          : "ACTIVE PLATE"
                        : isZh
                          ? "加载版面"
                          : "LOAD PLATE"}
                    </span>
                    <SwissIcon icon={ArrowUpRight} size="xs" />
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Exhibition Schedule Matrix */}
        <section className="py-8 pb-12">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="PROGRAM" tone="red" />
              <h2 className="text-sm font-extrabold uppercase tracking-[0.06em]">
                {isZh ? "双年展论坛与排印工作坊日程" : "Biennale Colloquium & Typography Schedule"}
              </h2>
            </div>
            <SwissSegmentedTabs
              value={programCat}
              onChange={(v) => setProgramCat(v as ProgramCategory)}
              options={[
                { value: "all", label: isZh ? "全部" : "ALL" },
                { value: "typography", label: isZh ? "排印" : "TYPE" },
                { value: "architecture", label: isZh ? "建筑" : "ARCH" },
                { value: "systems", label: isZh ? "系统" : "SYS" },
              ]}
            />
          </div>

          <div
            style={{ borderColor: "var(--sws-rule)" }}
            className="divide-y border-t-2 border-b-2"
          >
            {filteredProgram.map((row) => (
              <div
                key={row.id}
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="sws-snap grid grid-cols-1 gap-2 py-4 hover:bg-[var(--sws-bg-surface)] md:grid-cols-12 md:items-center md:px-2"
              >
                <div className="sws-mono flex items-center gap-2 text-xs font-bold md:col-span-3">
                  <span style={{ color: "var(--sws-red)" }}>{row.id}</span>
                  <span className="text-[var(--sws-ink-muted)]">{row.date}</span>
                </div>
                <div className="min-w-0 text-sm font-bold text-[var(--sws-ink)] md:col-span-5">
                  {row.title[locale]}
                </div>
                <div className="min-w-0 text-xs text-[var(--sws-ink-secondary)] md:col-span-2">
                  {row.speaker[locale]}
                </div>
                <div className="sws-mono flex items-center gap-1 text-[11px] font-semibold uppercase text-[var(--sws-ink-muted)] md:col-span-2 md:justify-end">
                  <SwissIcon icon={MapPin} size="xs" />
                  <span>{row.hall}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
