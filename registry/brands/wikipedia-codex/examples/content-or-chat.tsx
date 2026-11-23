import * as React from "react";
import {
  BookOpen,
  ChevronDown,
  ChevronRight,
  Code2,
  ExternalLink,
  List,
  MessageSquare,
  Save,
  Star,
  X,
} from "lucide-react";
import {
  OpenPediaMark,
  WkiButton,
  WkiCitationChip,
  WkiIcon,
  WkiNoticeBanner,
  WkiTextField,
} from "../primitives";

type ArticleTab = "read" | "source" | "talk";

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

== 机械结构 ==
每一潮汐分潮（如 M2、S2、K1、O1）由独立偏心曲柄驱动垂直滑轮，柔性导线依次绕过全部滑轮后牵引描笔在滚筒纸带上绘图。<ref name="parker2011"/>`;

/**
 * Clean-room geometric SVG technical schematic for the Infobox.
 */
function TideMachineSchematicSvg() {
  return (
    <svg
      viewBox="0 0 220 132"
      fill="none"
      className="h-auto w-full"
      aria-label="Clean-room technical diagram of pulley harmonic tide summation"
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
      {/* Upper and lower pulley rails */}
      <line x1="20" y1="36" x2="152" y2="36" stroke="var(--wki-border-heading)" strokeWidth="1" strokeDasharray="3 2" />
      <line x1="20" y1="86" x2="152" y2="86" stroke="var(--wki-border-heading)" strokeWidth="1" strokeDasharray="3 2" />
      {/* Continuous summation wire */}
      <path
        d="M24 62 L44 34 L68 88 L96 32 L124 84 L152 48 L178 48"
        stroke="var(--wki-progressive)"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Harmonic pulleys */}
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
      {/* Recording drum */}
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
  const [watched, setWatched] = React.useState(true);
  const [activeSection, setActiveSection] = React.useState("lead");
  const [previewCite, setPreviewCite] = React.useState<number | null>(1);
  const [highlightedRef, setHighlightedRef] = React.useState<number | null>(null);

  // Edit Source state
  const [sourceText, setSourceText] = React.useState(INITIAL_WIKITEXT);
  const [editSummary, setEditSummary] = React.useState("");
  const [savingSource, setSavingSource] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState(false);

  // Talk page state
  const [talkDraft, setTalkDraft] = React.useState("");
  const [talkPosts, setTalkPosts] = React.useState([
    {
      id: "t1",
      author: "MarineHistorian",
      time: "2026-11-21 09:14 UTC",
      topic: { zh: "建议补充 1885 年美国海岸测量局标定数据", en: "Add 1885 Coast Survey calibration metrics" },
      body: {
        zh: "信息框中的精度目前仅标注了早期伦敦十组分样机数据，建议一并引用 Roberts & Ferrel (1885) 的 19 组分改进结果。",
        en: "The Infobox precision currently reflects the initial 10-constituent prototype; recommend citing Roberts & Ferrel (1885) as well.",
      },
      status: "resolved" as const,
    },
    {
      id: "t2",
      author: "ArchivalSVG",
      time: "2026-11-22 18:40 UTC",
      topic: { zh: "信息框矢量示意图夜间模式适配核验", en: "Infobox SVG schematic Night Mode verification" },
      body: {
        zh: "已将示意图改为语义变量描边，在亮色与官方夜间模式下均保持 6:1 以上对比度。",
        en: "Updated schematic strokes to semantic tokens so contrast remains above 6:1 in both Light and official Night Mode.",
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
    { id: "legacy", label: isZh ? "3 数字海洋学演进" : "3 Digital succession" },
    { id: "references", label: isZh ? "4 参考文献" : "4 References" },
  ];

  const handleSelectSection = (id: string) => {
    setActiveSection(id);
    sectionElements.current[id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleCitationClick = (id: number) => {
    setPreviewCite((prev) => (prev === id ? null : id));
    setHighlightedRef(null);
    window.setTimeout(() => setHighlightedRef(id), 20);
  };

  const handleJumpToReference = (id: number) => {
    setHighlightedRef(null);
    window.setTimeout(() => {
      setHighlightedRef(id);
      refElements.current[id]?.scrollIntoView({ behavior: "smooth", block: "center" });
    }, 20);
  };

  const handlePublishSource = () => {
    setSavingSource(true);
    setSavedNotice(false);
    window.setTimeout(() => {
      setSavingSource(false);
      setSavedNotice(true);
    }, 700);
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

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Masthead + Article Tabs */}
        <header className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--wki-ink-subtle)]">
            <div className="inline-flex items-center gap-2">
              <OpenPediaMark className="h-6 w-6" />
              <span className="font-semibold text-[var(--wki-ink)]">
                {isZh ? "开放百科 · 典范词条" : "OpenPedia Commons · Featured Article"}
              </span>
            </div>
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
              <span>
                {watched
                  ? isZh
                    ? "已加入监视列表"
                    : "Watching"
                  : isZh
                    ? "监视此条目"
                    : "Watch"}
              </span>
            </WkiButton>
          </div>

          <h1 className="wki-heading-ruled text-2xl font-normal tracking-[-0.01em] sm:text-[32px]">
            {isZh ? "机械潮汐预测机" : "Harmonic Tide-Predicting Machine"}
          </h1>

          {/* Vector 2022 Article Action Tabs */}
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border-divider)]">
            <nav className="flex items-center gap-1" aria-label="Article views">
              {(
                [
                  { id: "read", label: isZh ? "阅读" : "Read", icon: BookOpen },
                  { id: "source", label: isZh ? "编辑源代码" : "Edit source", icon: Code2 },
                  { id: "talk", label: isZh ? `讨论 (${talkPosts.length})` : `Talk (${talkPosts.length})`, icon: MessageSquare },
                ] as const
              ).map((tab) => {
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={[
                      "wki-control-transition -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[13px] font-medium",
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

            <span className="hidden pb-1.5 text-xs text-[var(--wki-ink-muted)] sm:inline">
              {isZh ? "开放百科，人人可查证的自由百科全书" : "From OpenPedia Commons, the free encyclopedia"}
            </span>
          </div>
        </header>

        {/* READ TAB */}
        {activeTab === "read" ? (
          <div className="grid items-start gap-6 lg:grid-cols-12">
            {/* LEFT: Collapsible / Sticky Table of Contents */}
            <aside className="min-w-0 lg:sticky lg:top-4 lg:col-span-3">
              <div
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="border border-[var(--wki-border)] bg-[var(--wki-bg-toc)] p-3"
              >
                <button
                  type="button"
                  onClick={() => setTocOpen((o) => !o)}
                  aria-expanded={tocOpen}
                  className="flex w-full cursor-pointer items-center justify-between gap-2 text-xs font-semibold text-[var(--wki-ink-emphasized)] focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <WkiIcon icon={List} size="xs" />
                    <span>{isZh ? "目录" : "Contents"}</span>
                  </span>
                  <WkiIcon icon={tocOpen ? ChevronDown : ChevronRight} size="xs" />
                </button>

                {tocOpen ? (
                  <nav className="mt-2.5 space-y-1 border-t border-[var(--wki-border)] pt-2">
                    {tocItems.map((item) => {
                      const active = activeSection === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleSelectSection(item.id)}
                          className={[
                            "wki-control-transition block w-full cursor-pointer border-l-2 px-2 py-1 text-left text-xs",
                            "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                            active
                              ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)] font-semibold text-[var(--wki-progressive)]"
                              : "border-transparent text-[var(--wki-ink-subtle)] hover:text-[var(--wki-progressive)]",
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

            {/* CENTER + RIGHT: Article Prose + Right-Hand Infobox */}
            <div className="min-w-0 lg:col-span-9">
              <div className="grid items-start gap-6 xl:grid-cols-12">
                {/* Article Body */}
                <article className="min-w-0 space-y-5 text-[14.5px] leading-[1.72] text-[var(--wki-ink)] xl:col-span-8">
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
                        （Harmonic Tide-Predicting Machine）是一种十九世纪后期发明的专用
                        <a href="#analog" onClick={(e) => e.preventDefault()} className="wki-link">
                          机械模拟计算机
                        </a>
                        ，通过一组精确配比的黄铜齿轮、偏心曲柄与柔性钢丝滑轮组，将月球与太阳引潮力的多个余弦谐波分量实时叠加为连续港口潮汐曲线
                        <WkiCitationChip
                          index={1}
                          active={previewCite === 1}
                          onClick={() => handleCitationClick(1)}
                        />
                        。与需要数周人工查表计算的传统潮汐历不同，该装置可在数小时内绘制出整年高低潮时刻表。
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
                        constructed in the late 19th century to synthesize lunar and solar tidal
                        constituents into a continuous harbor height curve via geared brass pulleys
                        and a summation wire
                        <WkiCitationChip
                          index={1}
                          active={previewCite === 1}
                          onClick={() => handleCitationClick(1)}
                        />
                        . By automating Fourier synthesis mechanically, hydrographic offices cut
                        annual tide-table computation from weeks of manual logarithm work to roughly
                        four hours.
                      </>
                    )}
                  </p>

                  {/* Interactive Citation Preview Popover */}
                  {activePreviewRef ? (
                    <div
                      style={{
                        borderRadius: "var(--wki-radius-md)",
                        boxShadow: "var(--wki-shadow-popover)",
                      }}
                      className="wki-popover-in border border-[var(--wki-border-divider)] bg-[var(--wki-bg-elevated)] p-3.5 text-xs leading-relaxed"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0 space-y-1">
                          <div className="font-semibold text-[var(--wki-ink-emphasized)]">
                            [{activePreviewRef.id}] {activePreviewRef.authors} ({activePreviewRef.year})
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
                          aria-label={isZh ? "关闭引用浮层" : "Close preview"}
                        >
                          <WkiIcon icon={X} size="xs" />
                        </WkiButton>
                      </div>
                      <div className="mt-2.5 flex items-center gap-3 border-t border-[var(--wki-border)] pt-2">
                        <button
                          type="button"
                          onClick={() => handleJumpToReference(activePreviewRef.id)}
                          className="wki-link inline-flex cursor-pointer items-center gap-1 font-semibold"
                        >
                          <span>{isZh ? "跳转并高亮底部文献条目" : "Jump & highlight in References"}</span>
                          <WkiIcon icon={ExternalLink} size="xs" />
                        </button>
                      </div>
                    </div>
                  ) : null}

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
                          1872 年，物理学家威廉·汤姆森（开尔文勋爵）与潮汐计算专家爱德华·罗伯茨共同设计了首台十组分样机。随后美国海岸与大地测量局于 1885 年扩充至 19 组分，并在二战前发展出涵盖 37 组分的“黄铜大脑”主机，为全球数百座深水港提供厘米级潮位预报
                          <WkiCitationChip
                            index={2}
                            active={previewCite === 2}
                            onClick={() => handleCitationClick(2)}
                          />
                          。
                        </>
                      ) : (
                        <>
                          Following William Thomson&apos;s harmonic analysis framework of 1867,
                          Thomson and Edward Roberts completed the first ten-constituent instrument
                          in 1873. By 1885 the U.S. Coast and Geodetic Survey expanded the engine to
                          19 constituents, eventually reaching 37 calibrated brass gears capable of
                          centimeter-level harbor forecasts
                          <WkiCitationChip
                            index={2}
                            active={previewCite === 2}
                            onClick={() => handleCitationClick(2)}
                          />
                          .
                        </>
                      )}
                    </p>
                  </section>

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
                          核心传动由一组按天文角速度精确铣削的齿轮构成：主半日分潮（M2）、太阳半日分潮（S2）以及日分潮（K1、O1）各自带动对应滑轮作简谐往复运动。一根恒张力柔性导线依次绕过全部上下滑轮，将每只滑轮的位移几何相加，最终驱动滚筒记录笔绘出连续波形
                          <WkiCitationChip
                            index={3}
                            active={previewCite === 3}
                            onClick={() => handleCitationClick(3)}
                          />
                          。相关机构设计亦启发了二十世纪初的
                          <a href="#diff-analyzer" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                            微分分析机
                          </a>
                          与
                          <a href="#tidal-datums" onClick={(e) => e.preventDefault()} className="wki-link-red">
                            潮汐基准面校准规范
                          </a>
                          。
                        </>
                      ) : (
                        <>
                          Precision-milled gear ratios drive each astronomical constituent—principal
                          lunar semidiurnal (M2), solar semidiurnal (S2), and diurnal terms (K1,
                          O1)—as vertical harmonic motion. A single taut wire threads over alternating
                          upper and lower pulleys so displacements sum mechanically at the ink stylus
                          on a rotating paper drum
                          <WkiCitationChip
                            index={3}
                            active={previewCite === 3}
                            onClick={() => handleCitationClick(3)}
                          />
                          , foreshadowing both the{" "}
                          <a href="#diff-analyzer" onClick={(e) => e.preventDefault()} className="wki-link-visited">
                            differential analyzer
                          </a>{" "}
                          and modern{" "}
                          <a href="#tidal-datums" onClick={(e) => e.preventDefault()} className="wki-link-red">
                            tidal datum calibration protocols
                          </a>
                          .
                        </>
                      )}
                    </p>
                  </section>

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
                            index={3}
                            active={previewCite === 3}
                            onClick={() => handleCitationClick(3)}
                          />
                          。现存多台 19 世纪末原型机收藏于伦敦科学馆与华盛顿国家海洋档案馆，作为开放科学计算史的实物见证。
                        </>
                      ) : (
                        <>
                          Electronic digital computers retired the brass engines in the mid-1960s,
                          yet the exact harmonic-constituent decomposition pioneered by mechanical
                          predictors still underpins modern satellite-altimetry ocean tide models
                          <WkiCitationChip
                            index={3}
                            active={previewCite === 3}
                            onClick={() => handleCitationClick(3)}
                          />
                          . Surviving 19th-century instruments remain preserved in national maritime
                          collections as milestones of open scientific computation.
                        </>
                      )}
                    </p>
                  </section>

                  {/* References Section */}
                  <section
                    ref={(el) => {
                      sectionElements.current.references = el;
                    }}
                    className="space-y-3 pt-2"
                  >
                    <h2 className="wki-heading-ruled text-xl font-normal">
                      {isZh ? "参考文献" : "References"}
                    </h2>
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
                  </section>
                </article>

                {/* RIGHT-HAND STRUCTURED INFOBOX */}
                <aside className="min-w-0 xl:col-span-4">
                  <div
                    style={{ borderRadius: "var(--wki-radius-base)" }}
                    className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-infobox)] p-3 text-xs"
                  >
                    <div
                      style={{ borderRadius: "var(--wki-radius-base)" }}
                      className="mb-2.5 bg-[var(--wki-bg-neutral)] px-2.5 py-1.5 text-center text-[13px] font-bold text-[var(--wki-ink-emphasized)]"
                    >
                      {isZh ? "机械潮汐预测机" : "Harmonic Tide Predictor"}
                    </div>

                    <figure className="mb-3 space-y-1.5">
                      <TideMachineSchematicSvg />
                      <figcaption className="text-center text-[11px] text-[var(--wki-ink-subtle)]">
                        {isZh
                          ? "四组分滑轮谐波叠加原理示意"
                          : "Four-constituent pulley harmonic summation schematic"}
                      </figcaption>
                    </figure>

                    <div className="overflow-x-auto">
                      <table className="w-full border-collapse text-left">
                        <tbody className="divide-y divide-[var(--wki-border)]">
                          {[
                            {
                              k: isZh ? "仪器类别" : "Classification",
                              v: isZh ? "机械模拟计算机" : "Mechanical analog computer",
                            },
                            {
                              k: isZh ? "首台建成" : "First operational",
                              v: "1873 (London)",
                            },
                            {
                              k: isZh ? "主要设计者" : "Principal designers",
                              v: "William Thomson · Edward Roberts",
                            },
                            {
                              k: isZh ? "谐波组分" : "Constituents",
                              v: isZh ? "10 至 37 组齿轮滑轮" : "10–37 harmonic pulleys",
                            },
                            {
                              k: isZh ? "潮位精度" : "Typical accuracy",
                              v: "±2.5 cm",
                            },
                            {
                              k: isZh ? "停用年份" : "Retired from service",
                              v: "1965 (digital computers)",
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
                    </div>
                  </div>
                </aside>
              </div>
            </div>
          </div>
        ) : null}

        {/* EDIT SOURCE TAB */}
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
                rows={11}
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
                    — <span className="font-semibold text-[var(--wki-progressive)]">{post.author}</span>{" "}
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
                  isZh ? "输入修订建议或可靠来源链接..." : "Share a revision note or reliable source..."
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
      </div>
    </div>
  );
}
