import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  History,
  List,
  MessageSquare,
  Save,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import * as React from "react";
import {
  OpenPediaMark,
  WkiButton,
  WkiByteDelta,
  WkiCitationChip,
  WkiIcon,
  WkiNoticeBanner,
  WkiTextField,
} from "../primitives";

type ArticleTab = "read" | "source" | "history" | "talk";
type ReaderTextSize = "small" | "standard" | "large";
type ReaderWidth = "standard" | "wide";
type ReaderColorPref = "auto" | "light" | "dark";

interface ReferenceItem {
  id: number;
  authors: string;
  year: string;
  title: { zh: string; en: string };
  journal: string;
  isbn: string;
}

const REFERENCES: ReferenceItem[] = [
  {
    id: 1,
    authors: "Thomson, W. (Lord Kelvin)",
    year: "1881",
    title: {
      zh: "潮汐谐波分析仪与港口潮位机械合成装置",
      en: "The Tide Gauge, Tidal Harmonic Analyser, and Tide Predicter",
    },
    journal: "Minutes of the Proceedings of the Institution of Civil Engineers, 65, pp. 2–25",
    isbn: "ISSN 1753-7843",
  },
  {
    id: 2,
    authors: "Roberts, E. & Ferrel, W.",
    year: "1885",
    title: {
      zh: "十组分至三十七组分黄铜滑轮潮汐预测机误差标定报告",
      en: "Calibration of Multi-Constituent Pulley Tide-Predicting Engines",
    },
    journal: "U.S. Coast and Geodetic Survey Annual Monograph, Appendix 10",
    isbn: "OCLC 49102844",
  },
  {
    id: 3,
    authors: "Harris, R. A.",
    year: "1911",
    title: {
      zh: "美国海岸与大地测量局二号潮汐预测机（37 组分）结构图谱",
      en: "Manual of Tides, Part V: Currents, Shallow-Water Tides, and No. 2 Tide Predictor",
    },
    journal: "U.S. Coast and Geodetic Survey Report, pp. 231–344",
    isbn: "LCCN 08-035174",
  },
  {
    id: 4,
    authors: "Parker, B. B.",
    year: "2011",
    title: {
      zh: "机械模拟计算到现代数字海洋潮汐同化模型的演进",
      en: "The Power of the Sea: From Brass Tide Machines to Digital Ocean Assimilation",
    },
    journal: "Palgrave Historical Computation Series, pp. 118–144",
    isbn: "ISBN 978-0-230-11224-7",
  },
];

const ARTICLE_HISTORY = [
  {
    revId: 894210,
    time: "2026-11-23 14:11",
    user: "HarborChronicle",
    bytes: -64,
    summary: {
      zh: "修正 1873 年伦敦首台样机谐波滑轮数量并移除失效外链",
      en: "Correct 1873 London prototype pulley count and remove dead link",
    },
  },
  {
    revId: 894175,
    time: "2026-11-21 09:22",
    user: "MarineHistorian",
    bytes: 518,
    summary: {
      zh: "/* 港口标定比较 */ 新增 1873–1910 年三代潮汐预测机参数对照表",
      en: "/* Harbor calibration */ Add comparative table of 1873–1910 brass tide predictors",
    },
  },
  {
    revId: 893902,
    time: "2026-11-18 16:40",
    user: "OceanAtlas",
    bytes: 294,
    summary: {
      zh: "补充 Harris (1911) 37 组分“黄铜大脑”参考文献条目 [3]",
      en: "Cite Harris (1911) monograph on 37-constituent No. 2 predictor [3]",
    },
  },
];

const INITIAL_WIKITEXT = `{{Infobox instrument
| name          = Harmonic Tide-Predicting Machine
| inventor      = William Thomson & Edward Roberts
| first_built   = 1873
| constituents  = 10–37 harmonic pulleys
| precision     = ±2.5 cm harbor height
}}

'''机械潮汐预测机'''（'''Harmonic Tide-Predicting Machine'''）是一种专用机械模拟计算机，利用精密齿轮与柔性黄铜钢丝滑轮组，将月球、太阳引潮力的多周期余弦分量实时叠加为连续潮位曲线。<ref name="kelvin1881"/>

== 历史沿革 ==
1873 年首批十组分样机在伦敦完成装配，可将全年港口高低潮推算耗时从数周手工对数表缩减至约四小时。<ref name="roberts1885"/>

== 机械谐波结构 ==
每一潮汐分潮（如 M2、S2、K1、O1）由独立偏心曲柄驱动垂直滑轮，柔性导线依次绕过全部滑轮后牵引描笔在滚筒纸带上绘图。<ref name="harris1911"/>`;

/**
 * Technical SVG schematic of pulley harmonic tide summation for the Infobox.
 */
function TideMachineSchematicSvg() {
  return (
    <svg
      viewBox="0 0 220 132"
      fill="none"
      className="h-auto w-full"
      aria-label="Technical diagram of pulley harmonic tide summation"
    >
      <rect
        x="1"
        y="1"
        width="218"
        height="130"
        rx="2"
        fill="var(--wki-bg)"
        stroke="var(--wki-border)"
        strokeWidth="1"
      />
      <line
        x1="20"
        y1="36"
        x2="152"
        y2="36"
        stroke="var(--wki-border-heading)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <line
        x1="20"
        y1="86"
        x2="152"
        y2="86"
        stroke="var(--wki-border-heading)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <path
        d="M24 62 L44 34 L68 88 L96 32 L124 84 L152 48 L178 48"
        stroke="var(--wki-progressive)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {[
        { cx: 44, cy: 34, label: "M2" },
        { cx: 68, cy: 88, label: "S2" },
        { cx: 96, cy: 32, label: "K1" },
        { cx: 124, cy: 84, label: "O1" },
      ].map((p) => (
        <g key={p.label}>
          <circle
            cx={p.cx}
            cy={p.cy}
            r="9"
            fill="var(--wki-bg-subtle)"
            stroke="var(--wki-ink-emphasized)"
            strokeWidth="1.3"
          />
          <circle cx={p.cx} cy={p.cy} r="2.2" fill="var(--wki-progressive)" />
          <text
            x={p.cx}
            y={p.cy > 60 ? p.cy + 20 : p.cy - 14}
            textAnchor="middle"
            fill="var(--wki-ink-subtle)"
            fontSize="8.5"
            fontFamily="monospace"
          >
            {p.label}
          </text>
        </g>
      ))}
      <rect
        x="176"
        y="28"
        width="26"
        height="72"
        rx="2"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.2"
      />
      <path
        d="M180 42 C192 50, 182 60, 196 68 C184 76, 194 86, 182 92"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="1.2"
      />
      <text x="12" y="121" fill="var(--wki-ink-muted)" fontSize="8" fontFamily="monospace">
        HARMONIC PULLEY SUMMATION · DRUM RECORDER
      </text>
    </svg>
  );
}

export default function CodexArticleExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [activeTab, setActiveTab] = React.useState<ArticleTab>("read");
  const [tocOpen, setTocOpen] = React.useState(true);
  const [refsOpen, setRefsOpen] = React.useState(true);
  const [watched, setWatched] = React.useState(true);
  const [activeSection, setActiveSection] = React.useState("lead");
  const [previewCite, setPreviewCite] = React.useState<number | null>(1);
  const [highlightedRef, setHighlightedRef] = React.useState<number | null>(null);

  // Right-Hand Appearance Tools Panel State
  const [textSize, setTextSize] = React.useState<ReaderTextSize>("standard");
  const [pageWidth, setPageWidth] = React.useState<ReaderWidth>("standard");
  const [colorPref, setColorPref] = React.useState<ReaderColorPref>("auto");

  // Edit Source state
  const [sourceText, setSourceText] = React.useState(INITIAL_WIKITEXT);
  const [editSummary, setEditSummary] = React.useState("");
  const [savingSource, setSavingSource] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  // Talk page state (100% genuine scholarly article talk threads)
  const [talkDraft, setTalkDraft] = React.useState("");
  const [talkPosts, setTalkPosts] = React.useState([
    {
      id: "t1",
      author: "MarineHistorian",
      time: "2026-11-21 09:14 UTC",
      topic: {
        zh: "建议补充 1885 年美国海岸测量局标定数据",
        en: "Add 1885 Coast Survey calibration metrics",
      },
      body: {
        zh: "信息框中的精度目前仅标注了早期伦敦十组分样机数据，建议一并引用 Roberts & Ferrel (1885) 的 19 组分改进结果并在正文补齐对照表。",
        en: "The Infobox precision currently reflects the initial 10-constituent London prototype; recommend citing Roberts & Ferrel (1885) and adding the comparison table.",
      },
      status: "resolved" as const,
    },
    {
      id: "t2",
      author: "Hydrographer_UK",
      time: "2026-11-22 18:40 UTC",
      topic: {
        zh: "补齐利物浦港与孟买港 1880 年代实测潮汐表误差来源",
        en: "Source 1880s Liverpool & Bombay harbor tidal error residuals",
      },
      body: {
        zh: "印度测绘局（Survey of India）在 1880 年曾订购 24 组分机型用于孟买与加尔各答潮汐表计算，如能核实原始年鉴页码可进一步完善历史沿革章节。",
        en: "The Survey of India commissioned a 24-constituent engine in 1880 for Bombay and Calcutta tide tables; confirming the original almanac page numbers would strengthen the history section.",
      },
      status: "open" as const,
    },
  ]);

  const refElements = React.useRef<Record<number, HTMLLIElement | null>>({});
  const sectionElements = React.useRef<Record<string, HTMLElement | null>>({});

  const tocItems = [
    { id: "lead", label: isZh ? "（序言）" : "(Top)" },
    { id: "history", label: isZh ? "1 历史沿革" : "1 Historical development" },
    { id: "mechanism", label: isZh ? "2 机械谐波结构" : "2 Mechanical architecture" },
    { id: "calibration", label: isZh ? "3 港口标定与机型对比" : "3 Harbor calibration" },
    { id: "legacy", label: isZh ? "4 数字海洋学演进" : "4 Digital succession" },
    { id: "references", label: isZh ? "5 参考文献" : "5 References" },
  ];

  const handleSelectSection = (id: string) => {
    setActiveSection(id);
    if (id === "references") setRefsOpen(true);
    sectionElements.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCitationClick = (id: number) => {
    setPreviewCite((prev) => (prev === id ? null : id));
    setHighlightedRef(null);
    window.setTimeout(() => setHighlightedRef(id), 20);
  };

  const handleJumpToReference = (id: number) => {
    setRefsOpen(true);
    setHighlightedRef(null);
    window.setTimeout(() => {
      setHighlightedRef(id);
      refElements.current[id]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 30);
  };

  const handlePublishSource = () => {
    setSavingSource(true);
    setSavedNotice(false);
    window.setTimeout(() => {
      setSavingSource(false);
      setSavedNotice(true);
    }, 650);
  };

  const handlePostTalk = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = talkDraft.trim();
    if (!cleaned) return;
    setTalkPosts((prev) => [
      ...prev,
      {
        id: `t-${prev.length + 1}`,
        author: "WikiEditor_CN",
        time: "2026-11-23 14:35 UTC",
        topic: { zh: "新的词条修订提议", en: "New revision proposal" },
        body: { zh: cleaned, en: cleaned },
        status: "open",
      },
    ]);
    setTalkDraft("");
  };

  const activePreviewRef = REFERENCES.find((r) => r.id === previewCite) ?? null;

  const proseSizeClass =
    textSize === "small"
      ? "text-[13px] leading-[1.62]"
      : textSize === "large"
        ? "text-[16px] leading-[1.78]"
        : "text-[14.5px] leading-[1.7]";

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Global Navigation Header */}
      <header className="border-b border-[var(--wki-border)] bg-[var(--wki-bg)] px-4 py-2.5 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-2.5">
            <OpenPediaMark className="h-7 w-7" />
            <div className="min-w-0">
              <div
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-base leading-none font-semibold text-[var(--wki-ink-emphasized)]"
              >
                {isZh ? "开放百科" : "OPENPEDIA"}
              </div>
              <div className="text-[11px] text-[var(--wki-ink-subtle)]">
                {isZh ? "自由的百科全书" : "The Free Encyclopedia"}
              </div>
            </div>
          </div>

          <div className="relative hidden min-w-0 flex-1 max-w-sm md:block">
            <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--wki-ink-subtle)]">
              <WkiIcon icon={Search} size="xs" />
            </span>
            <input
              type="search"
              readOnly
              value=""
              placeholder={isZh ? "搜索开放百科条目…" : "Search OpenPedia…"}
              aria-label={isZh ? "搜索开放百科条目" : "Search OpenPedia"}
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="wki-input-ring w-full border border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] py-1 pr-2.5 pl-7 text-xs text-[var(--wki-ink)] placeholder:text-[var(--wki-ink-muted)] outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <WkiButton
              variant="quiet"
              size="sm"
              onClick={() => setWatched((w) => !w)}
              aria-pressed={watched}
            >
              <WkiIcon
                icon={Star}
                size="xs"
                className={watched ? "fill-current text-[var(--wki-progressive)]" : ""}
              />
              <span>{watched ? (isZh ? "已监视" : "Watching") : isZh ? "监视" : "Watch"}</span>
            </WkiButton>
          </div>
        </div>
      </header>

      <div
        className={`mx-auto px-4 py-5 sm:px-6 lg:px-8 ${
          pageWidth === "wide" ? "max-w-[1440px]" : "max-w-7xl"
        }`}
      >
        {/* 3-COLUMN ENCYCLOPEDIA LAYOUT: Left Sticky TOC | Center Article | Right Appearance Tools */}
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* COLUMN 1 (LEFT): Sticky Collapsible Table of Contents */}
          <aside className="min-w-0 lg:sticky lg:top-4 lg:col-span-2">
            <div
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="border border-[var(--wki-border)] bg-[var(--wki-bg-toc)] p-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--wki-ink-emphasized)]">
                  <WkiIcon icon={List} size="xs" />
                  <span>{isZh ? "目录" : "Contents"}</span>
                </span>
                <button
                  type="button"
                  onClick={() => setTocOpen((o) => !o)}
                  aria-expanded={tocOpen}
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className="wki-control-transition cursor-pointer bg-[var(--wki-bg-neutral)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--wki-ink-subtle)] hover:bg-[var(--wki-bg-hover)] focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]"
                >
                  {tocOpen ? (isZh ? "隐藏" : "hide") : isZh ? "显示" : "show"}
                </button>
              </div>

              {tocOpen ? (
                <nav
                  aria-label={isZh ? "词条目录" : "Table of contents"}
                  className="mt-2.5 space-y-1 border-t border-[var(--wki-border)] pt-2"
                >
                  {tocItems.map((item) => {
                    const active = activeSection === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setActiveTab("read");
                          handleSelectSection(item.id);
                        }}
                        className={[
                          "wki-control-transition block w-full cursor-pointer border-l-2 px-2 py-1 text-left text-xs",
                          "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                          active
                            ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)] font-semibold text-[var(--wki-progressive)]"
                            : "border-transparent text-[var(--wki-progressive)] hover:underline",
                        ].join(" ")}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </nav>
              ) : null}
            </div>
          </aside>

          {/* COLUMN 2 (CENTER): Constrained-Width Encyclopedia Article + Right-Floated Infobox */}
          <main
            className={`min-w-0 space-y-4 ${
              pageWidth === "wide" ? "lg:col-span-8" : "lg:col-span-7"
            }`}
          >
            {/* Article Title & Namespace / Action Tabs */}
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <h1 className="wki-heading-ruled w-full text-2xl font-normal tracking-[-0.01em] sm:text-[32px]">
                  {isZh ? "机械潮汐预测机" : "Harmonic tide-predicting machine"}
                </h1>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border-divider)]">
                {/* Left Namespace Tabs: Article / Talk */}
                <nav
                  className="flex items-center gap-1"
                  aria-label={isZh ? "命名空间" : "Namespaces"}
                >
                  <button
                    type="button"
                    onClick={() => setActiveTab("read")}
                    className={[
                      "wki-control-transition -mb-px inline-flex cursor-pointer items-center gap-1 border-b-2 px-2.5 py-1.5 text-[13px]",
                      "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                      activeTab !== "talk"
                        ? "border-[var(--wki-ink-emphasized)] font-semibold text-[var(--wki-ink-emphasized)]"
                        : "border-transparent text-[var(--wki-progressive)] hover:border-[var(--wki-border-heading)]",
                    ].join(" ")}
                  >
                    <span>{isZh ? "条目" : "Article"}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab("talk")}
                    className={[
                      "wki-control-transition -mb-px inline-flex cursor-pointer items-center gap-1 border-b-2 px-2.5 py-1.5 text-[13px]",
                      "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                      activeTab === "talk"
                        ? "border-[var(--wki-ink-emphasized)] font-semibold text-[var(--wki-ink-emphasized)]"
                        : "border-transparent text-[var(--wki-progressive)] hover:border-[var(--wki-border-heading)]",
                    ].join(" ")}
                  >
                    <WkiIcon icon={MessageSquare} size="xs" />
                    <span>
                      {isZh ? `讨论 (${talkPosts.length})` : `Talk (${talkPosts.length})`}
                    </span>
                  </button>
                </nav>

                {/* Right View Tabs: Read / Edit / View history */}
                <nav className="flex items-center gap-1" aria-label={isZh ? "视图" : "Views"}>
                  {(
                    [
                      { id: "read", label: isZh ? "阅读" : "Read", icon: BookOpen },
                      { id: "source", label: isZh ? "编辑" : "Edit", icon: Code2 },
                      { id: "history", label: isZh ? "查看历史" : "View history", icon: History },
                    ] as const
                  ).map((tab) => {
                    const active = activeTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setActiveTab(tab.id)}
                        className={[
                          "wki-control-transition -mb-px inline-flex cursor-pointer items-center gap-1 border-b-2 px-2.5 py-1.5 text-[13px]",
                          "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                          active
                            ? "border-[var(--wki-progressive)] font-semibold text-[var(--wki-progressive)]"
                            : "border-transparent text-[var(--wki-ink-subtle)] hover:border-[var(--wki-border-heading)] hover:text-[var(--wki-ink)]",
                        ].join(" ")}
                      >
                        <WkiIcon icon={tab.icon} size="xs" />
                        <span>{tab.label}</span>
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="text-xs text-[var(--wki-ink-muted)]">
                {isZh ? "开放百科，自由的百科全书" : "From OpenPedia, the free encyclopedia"}
              </div>
            </div>

            {/* READ VIEW */}
            {activeTab === "read" ? (
              <article className={`min-w-0 space-y-5 text-[var(--wki-ink)] ${proseSizeClass}`}>
                {/* Authentic Right-Floated Infobox inside article flow */}
                <aside
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className="mb-4 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-infobox)] p-3 text-xs md:float-right md:mb-3 md:ml-5 md:w-[272px]"
                >
                  <div
                    style={{ borderRadius: "var(--wki-radius-base)" }}
                    className="mb-2.5 bg-[var(--wki-bg-neutral)] px-2.5 py-1.5 text-center text-[13px] font-bold text-[var(--wki-ink-emphasized)]"
                  >
                    {isZh ? "机械潮汐预测机" : "Harmonic Tide Predictor"}
                  </div>

                  <figure className="mb-3 space-y-1.5">
                    <TideMachineSchematicSvg />
                    <figcaption className="text-center text-[11px] leading-snug text-[var(--wki-ink-subtle)]">
                      {isZh
                        ? "四组分滑轮谐波叠加与滚筒记录原理图"
                        : "Four-constituent pulley harmonic summation schematic"}
                    </figcaption>
                  </figure>

                  <table className="w-full border-collapse text-left">
                    <tbody className="divide-y divide-[var(--wki-border)]">
                      {[
                        {
                          k: isZh ? "仪器类别" : "Classification",
                          v: isZh ? "机械模拟计算机" : "Mechanical analog computer",
                        },
                        {
                          k: isZh ? "首台建成" : "First built",
                          v: "1873 (London)",
                        },
                        {
                          k: isZh ? "主要设计者" : "Designers",
                          v: "William Thomson · Edward Roberts",
                        },
                        {
                          k: isZh ? "谐波组分" : "Constituents",
                          v: isZh ? "10 至 37 组齿轮滑轮" : "10–37 harmonic pulleys",
                        },
                        {
                          k: isZh ? "潮位精度" : "Accuracy",
                          v: "±2.5 cm",
                        },
                        {
                          k: isZh ? "退役年份" : "Retired",
                          v: "1965",
                        },
                      ].map((row) => (
                        <tr key={row.k}>
                          <th
                            scope="row"
                            className="w-[42%] py-1.5 pr-2 align-top font-semibold text-[var(--wki-ink-subtle)]"
                          >
                            {row.k}
                          </th>
                          <td className="py-1.5 align-top text-[var(--wki-ink)]">{row.v}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </aside>

                {/* Lead Paragraph */}
                <p
                  ref={(el) => {
                    sectionElements.current.lead = el;
                  }}
                >
                  {isZh ? (
                    <>
                      <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                        机械潮汐预测机
                      </strong>
                      （Harmonic tide-predicting machine）是一种十九世纪后期发明的专用
                      <a href="#analog" onClick={(e) => e.preventDefault()} className="wki-link">
                        机械模拟计算机
                      </a>
                      ，通过一组精确配比的黄铜齿轮、偏心曲柄与柔性钢丝滑轮组，将月球与太阳引潮力的多个余弦谐波分量实时叠加为连续港口潮汐曲线
                      <WkiCitationChip
                        index={1}
                        active={previewCite === 1}
                        onClick={() => handleCitationClick(1)}
                      />
                      。与需要数周人工查表计算的传统潮汐历不同，该装置可在四小时内绘制出整年高低潮时刻表。
                    </>
                  ) : (
                    <>
                      A{" "}
                      <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                        harmonic tide-predicting machine
                      </strong>{" "}
                      is a special-purpose{" "}
                      <a href="#analog" onClick={(e) => e.preventDefault()} className="wki-link">
                        mechanical analog computer
                      </a>{" "}
                      built in the late 19th century to synthesize lunar and solar tidal
                      constituents into a continuous harbor height curve via geared brass pulleys
                      and a summation wire
                      <WkiCitationChip
                        index={1}
                        active={previewCite === 1}
                        onClick={() => handleCitationClick(1)}
                      />
                      . By performing Fourier summation mechanically, hydrographic offices cut
                      annual tide-table computation from weeks of logarithm sheets to roughly four
                      hours.
                    </>
                  )}
                </p>

                {/* Interactive Citation Tooltip Popover */}
                {activePreviewRef ? (
                  <div
                    style={{
                      borderRadius: "var(--wki-radius-md)",
                      boxShadow: "var(--wki-shadow-popover)",
                    }}
                    className="wki-popover-in border border-[var(--wki-border-divider)] bg-[var(--wki-bg-elevated)] p-3 text-xs leading-relaxed"
                  >
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0 space-y-1">
                        <div className="font-semibold text-[var(--wki-ink-emphasized)]">
                          [{activePreviewRef.id}] {activePreviewRef.authors} (
                          {activePreviewRef.year})
                        </div>
                        <div className="text-[var(--wki-ink)]">
                          {isZh ? activePreviewRef.title.zh : activePreviewRef.title.en}
                        </div>
                        <div className="text-[var(--wki-ink-subtle)]">
                          {activePreviewRef.journal} ·{" "}
                          <span style={{ fontFamily: "var(--wki-font-mono)" }}>
                            {activePreviewRef.isbn}
                          </span>
                        </div>
                      </div>
                      <WkiButton
                        variant="quiet"
                        size="sm"
                        onClick={() => setPreviewCite(null)}
                        aria-label={isZh ? "关闭引用浮层" : "Close citation"}
                      >
                        <WkiIcon icon={X} size="xs" />
                      </WkiButton>
                    </div>
                    <div className="mt-2 flex items-center gap-3 border-t border-[var(--wki-border)] pt-2">
                      <button
                        type="button"
                        onClick={() => handleJumpToReference(activePreviewRef.id)}
                        className="wki-link inline-flex cursor-pointer items-center gap-1 font-semibold"
                      >
                        <span>{isZh ? "跳转至参考文献列表" : "Jump to References"}</span>
                        <WkiIcon icon={ExternalLink} size="xs" />
                      </button>
                    </div>
                  </div>
                ) : null}

                {/* Section 1 */}
                <section
                  ref={(el) => {
                    sectionElements.current.history = el;
                  }}
                  className="space-y-2.5"
                >
                  <h2 className="wki-heading-ruled text-xl font-normal">
                    {isZh ? "历史沿革" : "Historical development"}
                  </h2>
                  <p>
                    {isZh ? (
                      <>
                        1872
                        年，物理学家威廉·汤姆森（开尔文勋爵）与英国航海年鉴办公室的潮汐计算专家爱德华·罗伯茨共同研制出首台十组分样机。1885
                        年美国海岸与大地测量局将其扩展至 19 组分，并在 1910 年建成拥有 37
                        组精密齿轮的二号主机，因其全铜齿轮架构被称为“黄铜大脑”（Old Brass Brains）
                        <WkiCitationChip
                          index={2}
                          active={previewCite === 2}
                          onClick={() => handleCitationClick(2)}
                        />
                        <WkiCitationChip
                          index={3}
                          active={previewCite === 3}
                          onClick={() => handleCitationClick(3)}
                        />
                        。
                      </>
                    ) : (
                      <>
                        Following his 1867 harmonic analysis framework, William Thomson and Edward
                        Roberts completed the first ten-constituent engine in 1873. By 1885 the U.S.
                        Coast and Geodetic Survey expanded the design to 19 constituents, followed
                        in 1910 by the 37-constituent No. 2 predictor—nicknamed &ldquo;Old Brass
                        Brains&rdquo;—which computed centimeter-level harbor tables for ports
                        worldwide
                        <WkiCitationChip
                          index={2}
                          active={previewCite === 2}
                          onClick={() => handleCitationClick(2)}
                        />
                        <WkiCitationChip
                          index={3}
                          active={previewCite === 3}
                          onClick={() => handleCitationClick(3)}
                        />
                        .
                      </>
                    )}
                  </p>
                </section>

                {/* Section 2 */}
                <section
                  ref={(el) => {
                    sectionElements.current.mechanism = el;
                  }}
                  className="space-y-2.5"
                >
                  <h2 className="wki-heading-ruled text-xl font-normal">
                    {isZh ? "机械谐波结构" : "Mechanical architecture"}
                  </h2>
                  <p>
                    {isZh ? (
                      <>
                        机器核心由一组按天文角速度铣削的齿轮组成：主太阴半日分潮（M2）、主太阳半日分潮（S2）以及主要日分潮（K1、O1）各自经苏格兰轭机构带动滑轮作简谐上下运动。一根恒张力钢丝依次绕过全部滑轮，将各滑轮位移几何叠加并牵引记录笔在匀速走纸滚筒上绘制连续潮位曲线
                        <WkiCitationChip
                          index={3}
                          active={previewCite === 3}
                          onClick={() => handleCitationClick(3)}
                        />
                        。其模拟累加思想深刻影响了二十世纪初的
                        <a
                          href="#diff-analyzer"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-visited"
                        >
                          微分分析机
                        </a>
                        与
                        <a
                          href="#tidal-datums"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-red"
                        >
                          潮汐基准面校准规范
                        </a>
                        。
                      </>
                    ) : (
                      <>
                        Precision-milled gear trains drive each astronomical constituent—principal
                        lunar semidiurnal (M2), solar semidiurnal (S2), and diurnal terms (K1,
                        O1)—via Scotch yokes imparting vertical simple harmonic motion. A single
                        taut steel wire threads across alternating upper and lower pulleys so
                        displacements sum geometrically at the ink stylus on a rotating paper drum
                        <WkiCitationChip
                          index={3}
                          active={previewCite === 3}
                          onClick={() => handleCitationClick(3)}
                        />
                        , foreshadowing both the{" "}
                        <a
                          href="#diff-analyzer"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-visited"
                        >
                          differential analyzer
                        </a>{" "}
                        and modern{" "}
                        <a
                          href="#tidal-datums"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-red"
                        >
                          tidal datum calibration protocols
                        </a>
                        .
                      </>
                    )}
                  </p>
                </section>

                {/* Section 3: Authentic Wikitable Comparison */}
                <section
                  ref={(el) => {
                    sectionElements.current.calibration = el;
                  }}
                  className="clear-both space-y-2.5 pt-1"
                >
                  <h2 className="wki-heading-ruled text-xl font-normal">
                    {isZh ? "港口标定与代表机型对比" : "Harbor calibration & notable machines"}
                  </h2>
                  <div className="overflow-x-auto">
                    <table className="wki-tabular w-full border-collapse border border-[var(--wki-border-divider)] text-left text-xs">
                      <thead>
                        <tr className="bg-[var(--wki-bg-neutral)] text-[var(--wki-ink-emphasized)]">
                          <th className="border border-[var(--wki-border-divider)] px-2.5 py-2 font-semibold">
                            {isZh ? "机型名称" : "Machine"}
                          </th>
                          <th className="border border-[var(--wki-border-divider)] px-2.5 py-2 font-semibold">
                            {isZh ? "建成" : "Year"}
                          </th>
                          <th className="border border-[var(--wki-border-divider)] px-2.5 py-2 font-semibold">
                            {isZh ? "分潮数" : "Constituents"}
                          </th>
                          <th className="border border-[var(--wki-border-divider)] px-2.5 py-2 font-semibold">
                            {isZh ? "主要服务港口" : "Primary ports"}
                          </th>
                        </tr>
                      </thead>
                      <tbody>
                        {[
                          {
                            name: isZh ? "开尔文 1 号样机" : "Kelvin No. 1",
                            year: "1873",
                            n: "10",
                            ports: isZh ? "伦敦、利物浦" : "London, Liverpool",
                          },
                          {
                            name: isZh ? "美国海岸局 1 号机" : "Ferrel No. 1",
                            year: "1882",
                            n: "19",
                            ports: isZh
                              ? "纽约、波士顿、旧金山"
                              : "New York, Boston, San Francisco",
                          },
                          {
                            name: isZh ? "美国海岸局 2 号机" : "USCGS No. 2",
                            year: "1910",
                            n: "37",
                            ports: isZh ? "全球 110+ 深水港" : "110+ global deepwater ports",
                          },
                        ].map((row) => (
                          <tr key={row.name} className="bg-[var(--wki-bg)]">
                            <td className="border border-[var(--wki-border)] px-2.5 py-1.5 font-medium">
                              {row.name}
                            </td>
                            <td className="border border-[var(--wki-border)] px-2.5 py-1.5">
                              {row.year}
                            </td>
                            <td className="border border-[var(--wki-border)] px-2.5 py-1.5 font-semibold text-[var(--wki-progressive)]">
                              {row.n}
                            </td>
                            <td className="border border-[var(--wki-border)] px-2.5 py-1.5 text-[var(--wki-ink-subtle)]">
                              {row.ports}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </section>

                {/* Section 4 */}
                <section
                  ref={(el) => {
                    sectionElements.current.legacy = el;
                  }}
                  className="space-y-2.5"
                >
                  <h2 className="wki-heading-ruled text-xl font-normal">
                    {isZh ? "数字海洋学演进" : "Digital succession"}
                  </h2>
                  <p>
                    {isZh ? (
                      <>
                        二十世纪六十年代中期，电子数字计算机逐步取代黄铜滑轮主机，但早期机器所确立的调和常数分解体系仍沿用于现代卫星测高潮汐同化模型中
                        <WkiCitationChip
                          index={4}
                          active={previewCite === 4}
                          onClick={() => handleCitationClick(4)}
                        />
                        。现存多台十九世纪末原型机收藏于伦敦科学馆与华盛顿国家海洋档案馆。
                      </>
                    ) : (
                      <>
                        Electronic digital computers retired the brass engines in the mid-1960s, yet
                        the harmonic-constituent decomposition pioneered by mechanical predictors
                        still underpins modern satellite-altimetry ocean tide models
                        <WkiCitationChip
                          index={4}
                          active={previewCite === 4}
                          onClick={() => handleCitationClick(4)}
                        />
                        . Surviving 19th-century instruments remain preserved in London and
                        Washington maritime collections.
                      </>
                    )}
                  </p>
                </section>

                {/* Section 5: Collapsible References */}
                <section
                  ref={(el) => {
                    sectionElements.current.references = el;
                  }}
                  className="space-y-3 pt-1"
                >
                  <div className="wki-heading-ruled flex items-center justify-between gap-2">
                    <h2 className="text-xl font-normal">{isZh ? "参考文献" : "References"}</h2>
                    <button
                      type="button"
                      onClick={() => setRefsOpen((v) => !v)}
                      aria-expanded={refsOpen}
                      className="wki-link inline-flex cursor-pointer items-center gap-1 font-sans text-xs font-medium"
                    >
                      <WkiIcon icon={refsOpen ? ChevronDown : ChevronRight} size="xs" />
                      <span>
                        {refsOpen ? (isZh ? "折叠" : "collapse") : isZh ? "展开" : "expand"}
                      </span>
                    </button>
                  </div>

                  {refsOpen ? (
                    <ol className="space-y-2 text-xs leading-relaxed text-[var(--wki-ink-subtle)]">
                      {REFERENCES.map((ref) => (
                        <li
                          key={ref.id}
                          ref={(el) => {
                            refElements.current[ref.id] = el;
                          }}
                          className={`flex items-start gap-2 px-2.5 py-1.5 ${
                            highlightedRef === ref.id ? "wki-citation-target" : ""
                          }`}
                        >
                          <span className="wki-tabular shrink-0 font-semibold text-[var(--wki-progressive)]">
                            ^{ref.id}.
                          </span>
                          <div className="min-w-0 text-[var(--wki-ink)]">
                            <span className="font-medium">{ref.authors}</span> ({ref.year}).{" "}
                            <em>{isZh ? ref.title.zh : ref.title.en}</em>.{" "}
                            <span className="text-[var(--wki-ink-subtle)]">{ref.journal}</span>.{" "}
                            <span
                              style={{ fontFamily: "var(--wki-font-mono)" }}
                              className="text-[11px] text-[var(--wki-ink-muted)]"
                            >
                              {ref.isbn}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ol>
                  ) : null}
                </section>
              </article>
            ) : null}

            {/* EDIT SOURCE VIEW */}
            {activeTab === "source" ? (
              <section className="space-y-4">
                {savedNotice ? (
                  <WkiNoticeBanner
                    tone="success"
                    title={isZh ? "修订已提交至巡查队列" : "Revision queued for patrol"}
                    onDismiss={() => setSavedNotice(false)}
                  >
                    {isZh
                      ? "你的 Wikitext 源码更改已保存至本地沙盒修订 #894211。"
                      : "Your Wikitext source changes were recorded as sandbox revision #894211."}
                  </WkiNoticeBanner>
                ) : (
                  <WkiNoticeBanner tone="notice">
                    {isZh
                      ? "你正在编辑词条源代码（Wikitext 模式）。提交前请填写简要的编辑摘要并保留可靠引用标签。"
                      : "You are editing Wikitext source directly. Include a concise edit summary and keep verifiable <ref> citations intact."}
                  </WkiNoticeBanner>
                )}

                <div className="space-y-1.5">
                  <label
                    htmlFor="wki-source-editor"
                    className="block text-xs font-semibold text-[var(--wki-ink-emphasized)]"
                  >
                    {isZh ? "Wikitext 源代码" : "Wikitext source"}
                  </label>
                  <textarea
                    id="wki-source-editor"
                    rows={12}
                    value={sourceText}
                    onChange={(e) => setSourceText(e.target.value)}
                    style={{
                      fontFamily: "var(--wki-font-mono)",
                      borderRadius: "var(--wki-radius-base)",
                    }}
                    className="wki-control-transition wki-input-ring w-full border border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] p-3 text-xs leading-6 text-[var(--wki-ink)] outline-none"
                  />
                </div>

                <div className="grid gap-3 md:grid-cols-12 md:items-end">
                  <div className="min-w-0 md:col-span-8">
                    <WkiTextField
                      id="wki-source-summary"
                      label={isZh ? "编辑摘要" : "Edit summary"}
                      placeholder={
                        isZh ? "说明本次源代码修改的要点..." : "Briefly describe your changes..."
                      }
                      value={editSummary}
                      onChange={(e) => setEditSummary(e.target.value)}
                    />
                  </div>
                  <div className="flex flex-wrap gap-2 md:col-span-4 md:justify-end">
                    <WkiButton variant="normal" onClick={() => setActiveTab("read")}>
                      {isZh ? "取消" : "Cancel"}
                    </WkiButton>
                    <WkiButton
                      variant="progressive"
                      loading={savingSource}
                      onClick={handlePublishSource}
                    >
                      <WkiIcon icon={Save} size="xs" />
                      <span>{isZh ? "发布更改" : "Publish changes"}</span>
                    </WkiButton>
                  </div>
                </div>
              </section>
            ) : null}

            {/* VIEW HISTORY TAB */}
            {activeTab === "history" ? (
              <section className="space-y-3">
                <WkiNoticeBanner tone="notice">
                  {isZh
                    ? "按时间倒序展示本词条的历史版本与字节变动记录。"
                    : "Showing chronological revision history and byte deltas for this article."}
                </WkiNoticeBanner>
                <ul className="divide-y divide-[var(--wki-border)] border border-[var(--wki-border-divider)] bg-[var(--wki-bg)]">
                  {ARTICLE_HISTORY.map((item) => (
                    <li
                      key={item.revId}
                      className="flex flex-col gap-1 px-3.5 py-3 text-xs sm:flex-row sm:items-baseline sm:justify-between"
                    >
                      <div className="min-w-0 space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            style={{ fontFamily: "var(--wki-font-mono)" }}
                            className="wki-tabular font-semibold text-[var(--wki-ink-emphasized)]"
                          >
                            {item.time}
                          </span>
                          <a
                            href={`#u-${item.user}`}
                            onClick={(e) => e.preventDefault()}
                            className="wki-link font-semibold"
                          >
                            {item.user}
                          </a>
                          <WkiByteDelta bytes={item.bytes} />
                        </div>
                        <p className="text-[var(--wki-ink-subtle)] italic">
                          {isZh ? item.summary.zh : item.summary.en}
                        </p>
                      </div>
                      <span
                        style={{ fontFamily: "var(--wki-font-mono)" }}
                        className="wki-tabular shrink-0 text-[11px] text-[var(--wki-ink-muted)]"
                      >
                        oldid={item.revId}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}

            {/* TALK TAB */}
            {activeTab === "talk" ? (
              <section className="space-y-4">
                <div className="space-y-3">
                  {talkPosts.map((post) => (
                    <article
                      key={post.id}
                      style={{ borderRadius: "var(--wki-radius-base)" }}
                      className="space-y-2 border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2">
                        <h2
                          style={{ fontFamily: "var(--wki-font-serif)" }}
                          className="text-lg font-normal text-[var(--wki-ink-emphasized)]"
                        >
                          {isZh ? post.topic.zh : post.topic.en}
                        </h2>
                        <span
                          style={{ borderRadius: "var(--wki-radius-base)" }}
                          className={[
                            "border px-2 py-0.5 text-[11px] font-semibold",
                            post.status === "resolved"
                              ? "border-[var(--wki-success-border)] bg-[var(--wki-success-bg)] text-[var(--wki-success-ink)]"
                              : "border-[var(--wki-progressive-border)] bg-[var(--wki-progressive-subtle)] text-[var(--wki-progressive)]",
                          ].join(" ")}
                        >
                          {post.status === "resolved"
                            ? isZh
                              ? "已达成共识"
                              : "Resolved"
                            : isZh
                              ? "讨论中"
                              : "Open"}
                        </span>
                      </div>
                      <p className="text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                        {isZh ? post.body.zh : post.body.en}
                      </p>
                      <div
                        style={{ fontFamily: "var(--wki-font-mono)" }}
                        className="text-[11px] text-[var(--wki-ink-subtle)]"
                      >
                        —{" "}
                        <span className="font-semibold text-[var(--wki-progressive)]">
                          {post.author}
                        </span>{" "}
                        ({post.time})
                      </div>
                    </article>
                  ))}
                </div>

                <form
                  onSubmit={handlePostTalk}
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className="space-y-3 border border-[var(--wki-border-divider)] bg-[var(--wki-bg)] p-4"
                >
                  <WkiTextField
                    id="wki-talk-reply"
                    label={isZh ? "发起新的讨论留言" : "Post a new talk-page comment"}
                    placeholder={
                      isZh
                        ? "输入修订建议或可靠来源链接..."
                        : "Share a revision note or reliable source..."
                    }
                    value={talkDraft}
                    onChange={(e) => setTalkDraft(e.target.value)}
                  />
                  <div className="flex justify-end">
                    <WkiButton variant="progressive" type="submit" disabled={!talkDraft.trim()}>
                      {isZh ? "署名发表留言" : "Post signed reply"}
                    </WkiButton>
                  </div>
                </form>
              </section>
            ) : null}
          </main>

          {/* COLUMN 3 (RIGHT): Sticky Appearance Tools Panel */}
          <aside
            className={`min-w-0 space-y-4 lg:sticky lg:top-4 ${
              pageWidth === "wide" ? "lg:col-span-2" : "lg:col-span-3"
            }`}
          >
            <div
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="space-y-4 border border-[var(--wki-border)] bg-[var(--wki-bg-subtle)] p-3.5 text-xs"
            >
              <div className="flex items-center justify-between border-b border-[var(--wki-border)] pb-2">
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--wki-ink-emphasized)]">
                  <WkiIcon icon={SlidersHorizontal} size="xs" />
                  <span>{isZh ? "外观" : "Appearance"}</span>
                </span>
                <span className="text-[10px] text-[var(--wki-ink-muted)]">
                  {isZh ? "实时生效" : "Live"}
                </span>
              </div>

              {/* Text Size Radio Group */}
              <fieldset className="space-y-1.5">
                <legend className="font-semibold text-[var(--wki-ink-subtle)]">
                  {isZh ? "文字" : "Text"}
                </legend>
                {(
                  [
                    { id: "small", zh: "小", en: "Small" },
                    { id: "standard", zh: "标准", en: "Standard" },
                    { id: "large", zh: "大", en: "Large" },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className="flex cursor-pointer items-center gap-2 py-0.5 text-[var(--wki-ink)]"
                  >
                    <input
                      type="radio"
                      name="wki-reader-size"
                      checked={textSize === opt.id}
                      onChange={() => setTextSize(opt.id)}
                      className="accent-[var(--wki-progressive)]"
                    />
                    <span className={textSize === opt.id ? "font-semibold" : ""}>
                      {isZh ? opt.zh : opt.en}
                    </span>
                  </label>
                ))}
              </fieldset>

              {/* Width Radio Group */}
              <fieldset className="space-y-1.5 border-t border-[var(--wki-border)] pt-3">
                <legend className="font-semibold text-[var(--wki-ink-subtle)]">
                  {isZh ? "宽度" : "Width"}
                </legend>
                {(
                  [
                    { id: "standard", zh: "标准", en: "Standard" },
                    { id: "wide", zh: "宽屏", en: "Wide" },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className="flex cursor-pointer items-center gap-2 py-0.5 text-[var(--wki-ink)]"
                  >
                    <input
                      type="radio"
                      name="wki-reader-width"
                      checked={pageWidth === opt.id}
                      onChange={() => setPageWidth(opt.id)}
                      className="accent-[var(--wki-progressive)]"
                    />
                    <span className={pageWidth === opt.id ? "font-semibold" : ""}>
                      {isZh ? opt.zh : opt.en}
                    </span>
                  </label>
                ))}
              </fieldset>

              {/* Color Preview Selector */}
              <fieldset className="space-y-1.5 border-t border-[var(--wki-border)] pt-3">
                <legend className="font-semibold text-[var(--wki-ink-subtle)]">
                  {isZh ? "颜色（测试版）" : "Color (beta)"}
                </legend>
                {(
                  [
                    { id: "auto", zh: "自动", en: "Automatic" },
                    { id: "light", zh: "浅色", en: "Light" },
                    { id: "dark", zh: "深色", en: "Dark" },
                  ] as const
                ).map((opt) => (
                  <label
                    key={opt.id}
                    className="flex cursor-pointer items-center gap-2 py-0.5 text-[var(--wki-ink)]"
                  >
                    <input
                      type="radio"
                      name="wki-reader-color"
                      checked={colorPref === opt.id}
                      onChange={() => setColorPref(opt.id)}
                      className="accent-[var(--wki-progressive)]"
                    />
                    <span className={colorPref === opt.id ? "font-semibold" : ""}>
                      {isZh ? opt.zh : opt.en}
                    </span>
                  </label>
                ))}
              </fieldset>
            </div>

            {/* Compact Article Utility Links */}
            <div
              style={{ borderRadius: "var(--wki-radius-base)" }}
              className="space-y-2 border border-[var(--wki-border)] bg-[var(--wki-bg)] p-3.5 text-xs"
            >
              <div className="border-b border-[var(--wki-border)] pb-1.5 font-bold text-[var(--wki-ink-emphasized)]">
                {isZh ? "工具" : "Tools"}
              </div>
              <ul className="space-y-1.5">
                {(isZh
                  ? ["链入页面", "引用此页面", "下载为 PDF", "打印版本"]
                  : ["What links here", "Cite this page", "Download as PDF", "Printable version"]
                ).map((tool) => (
                  <li key={tool}>
                    <a
                      href={`#tool-${tool}`}
                      onClick={(e) => e.preventDefault()}
                      className="wki-link"
                    >
                      {tool}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
