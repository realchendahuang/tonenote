import {
  ArrowRight,
  BookOpen,
  Calendar,
  Compass,
  Globe,
  History,
  Image,
  Menu,
  MessageSquare,
  Newspaper,
  Search,
  Sparkles,
  UserPlus,
} from "lucide-react";
import * as React from "react";
import { OpenPediaMark, WkiButton, WkiCitationChip, WkiIcon, WkiNoticeBanner } from "../primitives";

interface PortalTopic {
  id: string;
  zh: string;
  en: string;
  count: string;
}

const PORTAL_TOPICS: PortalTopic[] = [
  { id: "science", zh: "自然科学", en: "Science", count: "1,482,110" },
  { id: "history", zh: "历史编年", en: "History", count: "1,126,405" },
  { id: "geography", zh: "地理制图", en: "Geography", count: "942,880" },
  { id: "math", zh: "数学逻辑", en: "Mathematics", count: "418,290" },
  { id: "tech", zh: "工程技术", en: "Technology", count: "875,640" },
  { id: "arts", zh: "艺术文献", en: "Arts & Letters", count: "694,520" },
];

const EDITIONS = [
  { code: "zh", native: "中文", articles: "1,468,000+" },
  { code: "en", native: "English", articles: "6,842,000+" },
  { code: "de", native: "Deutsch", articles: "2,980,000+" },
  { code: "fr", native: "Français", articles: "2,654,000+" },
  { code: "ja", native: "日本語", articles: "1,442,000+" },
  { code: "es", native: "Español", articles: "2,012,000+" },
  { code: "ar", native: "العربية", articles: "1,250,000+" },
  { code: "ko", native: "한국어", articles: "698,000+" },
];

const QUICK_INDEX = [
  {
    id: "meridian",
    title: { zh: "等角海图投影", en: "Conformal map projection" },
    excerpt: {
      zh: "保持局部角度与微小图形形状不变的地图投影家族，广泛用于远洋航海与航空测绘。",
      en: "Map projections that preserve local angles and infinitesimal shapes across navigation charts.",
    },
    section: { zh: "典范条目", en: "Featured article" },
  },
  {
    id: "printing-press",
    title: { zh: "活字印刷术", en: "Movable-type printing press" },
    excerpt: {
      zh: "从北宋毕昇胶泥活字到十五世纪欧洲金属活字螺旋压印机的书籍传播革命史。",
      en: "History of movable type from Bi Sheng's ceramic characters to 15th-century metal screw presses.",
    },
    section: { zh: "技术史", en: "History of technology" },
  },
  {
    id: "observatory",
    title: { zh: "子午环天体测量仪", en: "Meridian transit circle" },
    excerpt: {
      zh: "十八至二十世纪用于精确测定恒星中天时刻与赤纬角度的固定式子午望远镜。",
      en: "Fixed astronomical instrument used from the 18th to 20th centuries to measure star transits.",
    },
    section: { zh: "科学仪器", en: "Instrumentation" },
  },
  {
    id: "tidal-clock",
    title: { zh: "机械潮汐预测机", en: "Harmonic tide-predicting machine" },
    excerpt: {
      zh: "利用黄铜滑轮组与谐波齿轮合成多周期潮汐曲线的模拟计算装置。",
      en: "Analog mechanical computer combining tidal harmonics through geared brass pulleys.",
    },
    section: { zh: "你知道吗", en: "Did you know" },
  },
];

type DiagramHighlight = "meridian" | "declination" | "reticle";

/**
 * Technical SVG diagram of a conformal graticule for Today's Featured Article.
 */
function MeridianDiagramSvg() {
  return (
    <svg
      viewBox="0 0 180 124"
      fill="none"
      className="h-auto w-full"
      aria-label="Schematic diagram of conformal meridian projection arcs"
    >
      <rect
        x="1"
        y="1"
        width="178"
        height="122"
        rx="2"
        fill="var(--wki-bg)"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
      />
      <line x1="22" y1="62" x2="158" y2="62" stroke="var(--wki-border-heading)" strokeWidth="1" />
      <line x1="90" y1="14" x2="90" y2="110" stroke="var(--wki-border-heading)" strokeWidth="1" />
      <ellipse
        cx="90"
        cy="62"
        rx="56"
        ry="42"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="1.25"
      />
      <ellipse
        cx="90"
        cy="62"
        rx="32"
        ry="42"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />
      <path d="M42 40 C66 48, 114 48, 138 40" stroke="var(--wki-progressive)" strokeWidth="1.35" />
      <path d="M42 84 C66 76, 114 76, 138 84" stroke="var(--wki-progressive)" strokeWidth="1.35" />
      <circle
        cx="64"
        cy="45"
        r="5"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.2"
      />
      <circle
        cx="116"
        cy="45"
        r="5"
        fill="var(--wki-progressive-subtle)"
        stroke="var(--wki-progressive)"
        strokeWidth="1.2"
      />
      <circle cx="90" cy="62" r="4" fill="var(--wki-progressive)" />
      <text x="12" y="115" fill="var(--wki-ink-muted)" fontSize="8" fontFamily="monospace">
        FIG. 1 · CONFORMAL GRATICULE (0° / 30°N)
      </text>
    </svg>
  );
}

/**
 * Interactive astronomical Meridian Transit Circle & Celestial Sphere diagram
 * for Today's Featured Picture.
 */
function AstronomicalTransitSvg({ focus }: { focus: DiagramHighlight }) {
  return (
    <svg
      viewBox="0 0 360 190"
      fill="none"
      className="h-auto w-full"
      aria-label="Astronomical diagram of a meridian transit circle and celestial sphere"
    >
      <rect
        x="1"
        y="1"
        width="358"
        height="188"
        rx="2"
        fill="var(--wki-bg)"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
      />

      {/* Horizon & Zenith axes */}
      <line
        x1="28"
        y1="142"
        x2="332"
        y2="142"
        stroke="var(--wki-border-heading)"
        strokeWidth="1"
        strokeDasharray="4 3"
      />
      <line x1="180" y1="18" x2="180" y2="162" stroke="var(--wki-border-divider)" strokeWidth="1" />

      {/* Celestial meridian dome arc */}
      <path
        d="M52 142 A128 118 0 0 1 308 142"
        stroke={focus === "meridian" ? "var(--wki-progressive)" : "var(--wki-ink-subtle)"}
        strokeWidth={focus === "meridian" ? "2.4" : "1.25"}
      />

      {/* Inner celestial equator & star transit arc */}
      <path
        d="M84 142 A96 86 0 0 1 276 142"
        stroke="var(--wki-border-divider)"
        strokeWidth="1"
        strokeDasharray="3 2"
      />

      {/* Declination graduated brass circle */}
      <circle
        cx="180"
        cy="112"
        r="38"
        fill={focus === "declination" ? "var(--wki-progressive-subtle)" : "var(--wki-bg-subtle)"}
        stroke={focus === "declination" ? "var(--wki-progressive)" : "var(--wki-ink-emphasized)"}
        strokeWidth={focus === "declination" ? "2.2" : "1.4"}
      />
      {/* Graduated degree ticks around declination circle */}
      {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => {
        const rad = (deg * Math.PI) / 180;
        const x1 = 180 + Math.cos(rad) * 32;
        const y1 = 112 + Math.sin(rad) * 32;
        const x2 = 180 + Math.cos(rad) * 38;
        const y2 = 112 + Math.sin(rad) * 38;
        return (
          <line
            key={deg}
            x1={x1}
            y1={y1}
            x2={x2}
            y2={y2}
            stroke={focus === "declination" ? "var(--wki-progressive)" : "var(--wki-ink-subtle)"}
            strokeWidth="1.1"
          />
        );
      })}

      {/* Telescope optical tube tilted toward zenith star */}
      <line
        x1="140"
        y1="140"
        x2="228"
        y2="52"
        stroke="var(--wki-ink-emphasized)"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1="140"
        y1="140"
        x2="228"
        y2="52"
        stroke="var(--wki-bg)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />

      {/* Stone pier mountings */}
      <path
        d="M158 142 L166 112 H194 L202 142 Z"
        fill="var(--wki-bg-neutral)"
        stroke="var(--wki-border-heading)"
        strokeWidth="1.2"
      />

      {/* Star & vernier reticle crosshair */}
      <circle
        cx="248"
        cy="34"
        r={focus === "reticle" ? "11" : "7"}
        fill={focus === "reticle" ? "var(--wki-progressive-subtle)" : "transparent"}
        stroke={focus === "reticle" ? "var(--wki-progressive)" : "var(--wki-visited)"}
        strokeWidth={focus === "reticle" ? "1.8" : "1.1"}
      />
      <line
        x1="238"
        y1="34"
        x2="258"
        y2="34"
        stroke={focus === "reticle" ? "var(--wki-progressive)" : "var(--wki-ink-subtle)"}
        strokeWidth="1"
      />
      <line
        x1="248"
        y1="24"
        x2="248"
        y2="44"
        stroke={focus === "reticle" ? "var(--wki-progressive)" : "var(--wki-ink-subtle)"}
        strokeWidth="1"
      />
      <circle cx="248" cy="34" r="2.4" fill="var(--wki-progressive)" />

      {/* Labels */}
      <text x="16" y="24" fill="var(--wki-ink-subtle)" fontSize="8.5" fontFamily="monospace">
        ZENITH 90°
      </text>
      <text x="266" y="37" fill="var(--wki-progressive)" fontSize="8.5" fontFamily="monospace">
        α TRANSIT
      </text>
      <text x="16" y="176" fill="var(--wki-ink-muted)" fontSize="8" fontFamily="monospace">
        AIRY MERIDIAN TRANSIT CIRCLE · 0° 00′ 00″ LONGITUDE CALIBRATION
      </text>
    </svg>
  );
}

export default function CodexLandingExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [query, setQuery] = React.useState("");
  const [selectedEdition, setSelectedEdition] = React.useState(isZh ? "zh" : "en");
  const [selectedTopic, setSelectedTopic] = React.useState<string>("science");
  const [showCiteNote, setShowCiteNote] = React.useState(false);
  const [pictureFocus, setPictureFocus] = React.useState<DiagramHighlight>("meridian");
  const [activeMainTab, setActiveMainTab] = React.useState<"main" | "talk">("main");

  const normalized = query.trim().toLowerCase();
  const matches = normalized
    ? QUICK_INDEX.filter(
        (item) =>
          item.title.zh.toLowerCase().includes(normalized) ||
          item.title.en.toLowerCase().includes(normalized) ||
          item.excerpt.zh.toLowerCase().includes(normalized) ||
          item.excerpt.en.toLowerCase().includes(normalized)
      )
    : [];

  const pictureNotes: Record<
    DiagramHighlight,
    { label: { zh: string; en: string }; caption: { zh: string; en: string } }
  > = {
    meridian: {
      label: { zh: "子午圈弧线", en: "Meridian Arc" },
      caption: {
        zh: "望远镜严格限定于南北子午平面内俯仰摆动，仅记录恒星正中天经过子午线的精确恒星时，从而消除水平轴方位误差。",
        en: "Restricted strictly to the north-south meridian plane, the telescope records exact sidereal transit times to eliminate azimuthal drift.",
      },
    },
    declination: {
      label: { zh: "赤纬分度环", en: "Declination Circle" },
      caption: {
        zh: "直径 1.8 米的黄铜刻度环配六台显微读数镜，可在恒星过境瞬间将赤纬角读数精确到 0.1 角秒以内。",
        en: "A 1.8-meter graduated brass circle read through six micrometer microscopes determines stellar declination within 0.1 arcseconds.",
      },
    },
    reticle: {
      label: { zh: "中天十字丝", en: "Transit Reticle" },
      caption: {
        zh: "目镜焦平面内排布七条等距蜘蛛丝，观测者配合电报计时器逐丝按动电键取均值，确立了 1884 年国际本初子午线基准。",
        en: "Seven spider-silk reticle wires paired with a chronograph key averaged stellar transit instants, anchoring the 1884 Prime Meridian.",
      },
    },
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wki-bg-canvas)",
        color: "var(--wki-ink)",
        fontFamily: "var(--wki-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Top Vector Header & Codex TypeaheadSearch */}
      <header className="border-b border-[var(--wki-border)] bg-[var(--wki-bg)] px-4 py-3 sm:px-6 lg:px-8">
        <div className="mx-auto flex max-w-6xl flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <WkiButton
                variant="quiet"
                size="sm"
                aria-label={isZh ? "主菜单" : "Main menu"}
                className="px-2"
              >
                <WkiIcon icon={Menu} size="md" />
              </WkiButton>
              <OpenPediaMark className="h-9 w-9" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-xl leading-tight font-semibold tracking-[0.02em] text-[var(--wki-ink-emphasized)]"
                >
                  {isZh ? "开放百科" : "OPENPEDIA"}
                </div>
                <div className="text-[11px] text-[var(--wki-ink-subtle)]">
                  {isZh ? "自由的百科全书" : "The Free Encyclopedia"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs lg:hidden">
              <a href="#login" onClick={(e) => e.preventDefault()} className="wki-link font-medium">
                {isZh ? "登录" : "Log in"}
              </a>
            </div>
          </div>

          {/* Codex TypeaheadSearch bar */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="flex min-w-0 flex-1 items-center gap-1.5 lg:max-w-lg"
          >
            <div className="relative min-w-0 flex-1">
              <span className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--wki-ink-subtle)]">
                <WkiIcon icon={Search} size="sm" />
              </span>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索开放百科" : "Search OpenPedia"}
                placeholder={
                  isZh
                    ? "搜索开放百科，例：等角海图、活字印刷、潮汐预测机"
                    : "Search OpenPedia, e.g. Conformal, Printing, Meridian..."
                }
                style={{ borderRadius: "var(--wki-radius-base)" }}
                className="wki-control-transition wki-input-ring w-full border border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] py-1.5 pr-3 pl-8 text-[13px] text-[var(--wki-ink)] placeholder:text-[var(--wki-ink-muted)] outline-none"
              />
            </div>
            <WkiButton variant="normal" type="submit">
              {isZh ? "搜索" : "Search"}
            </WkiButton>
          </form>

          {/* Desktop Personal Tools <nav> */}
          <nav
            aria-label={isZh ? "个人工具" : "Personal tools"}
            className="hidden items-center gap-3 text-xs lg:flex"
          >
            <a href="#donate" onClick={(e) => e.preventDefault()} className="wki-link">
              {isZh ? "资助公益" : "Donate"}
            </a>
            <a
              href="#create-account"
              onClick={(e) => e.preventDefault()}
              className="wki-link inline-flex items-center gap-1"
            >
              <WkiIcon icon={UserPlus} size="xs" />
              <span>{isZh ? "创建账号" : "Create account"}</span>
            </a>
            <a href="#login" onClick={(e) => e.preventDefault()} className="wki-link font-semibold">
              {isZh ? "登录" : "Log in"}
            </a>
          </nav>
        </div>

        {/* Instant TypeaheadSearch dropdown */}
        {normalized ? (
          <div className="mx-auto mt-2.5 max-w-6xl">
            <div
              style={{
                borderRadius: "var(--wki-radius-base)",
                boxShadow: "var(--wki-shadow-popover)",
              }}
              className="wki-popover-in border border-[var(--wki-border-divider)] bg-[var(--wki-bg-elevated)] p-3"
            >
              {matches.length > 0 ? (
                <ul className="divide-y divide-[var(--wki-border)]">
                  {matches.map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-wrap items-baseline justify-between gap-2 py-2 first:pt-0 last:pb-0"
                    >
                      <div className="min-w-0">
                        <a
                          href={`#${item.id}`}
                          onClick={(e) => e.preventDefault()}
                          className="wki-link text-[13px] font-semibold"
                        >
                          {isZh ? item.title.zh : item.title.en}
                        </a>
                        <p className="text-xs text-[var(--wki-ink-subtle)]">
                          {isZh ? item.excerpt.zh : item.excerpt.en}
                        </p>
                      </div>
                      <span className="text-[11px] text-[var(--wki-ink-muted)]">
                        {isZh ? item.section.zh : item.section.en}
                      </span>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[var(--wki-ink-subtle)]">
                  <span>
                    {isZh
                      ? `未找到包含“${query}”的条目，你可以创建新词条草稿或清除检索词。`
                      : `No article matched "${query}". You may create a new draft or clear the search.`}
                  </span>
                  <WkiButton variant="normal" size="sm" onClick={() => setQuery("")}>
                    {isZh ? "清除搜索" : "Clear search"}
                  </WkiButton>
                </div>
              )}
            </div>
          </div>
        ) : null}
      </header>

      <main className="mx-auto max-w-6xl space-y-4 px-4 py-4 sm:px-6 lg:px-8">
        {/* Vector Namespace & View Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border-divider)] text-[13px]">
          <nav aria-label={isZh ? "命名空间" : "Namespaces"} className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setActiveMainTab("main")}
              className={`wki-control-transition -mb-px cursor-pointer border-b-2 px-3 py-1.5 font-medium ${
                activeMainTab === "main"
                  ? "border-[var(--wki-progressive)] font-semibold text-[var(--wki-ink-emphasized)]"
                  : "border-transparent text-[var(--wki-progressive)] hover:border-[var(--wki-border-heading)]"
              }`}
            >
              {isZh ? "首页" : "Main Page"}
            </button>
            <button
              type="button"
              onClick={() => setActiveMainTab("talk")}
              className={`wki-control-transition -mb-px inline-flex cursor-pointer items-center gap-1 border-b-2 px-3 py-1.5 font-medium ${
                activeMainTab === "talk"
                  ? "border-[var(--wki-progressive)] font-semibold text-[var(--wki-ink-emphasized)]"
                  : "border-transparent text-[var(--wki-progressive)] hover:border-[var(--wki-border-heading)]"
              }`}
            >
              <WkiIcon icon={MessageSquare} size="xs" />
              <span>{isZh ? "讨论" : "Talk"}</span>
            </button>
          </nav>

          <nav
            aria-label={isZh ? "页面操作" : "Page views"}
            className="flex items-center gap-3 pb-1 text-xs"
          >
            <span className="border-b-2 border-[var(--wki-ink-emphasized)] pb-1 font-semibold text-[var(--wki-ink-emphasized)]">
              {isZh ? "阅读" : "Read"}
            </span>
            <a href="#source" onClick={(e) => e.preventDefault()} className="wki-link pb-1">
              {isZh ? "查看源代码" : "View source"}
            </a>
            <a
              href="#history"
              onClick={(e) => e.preventDefault()}
              className="wki-link inline-flex items-center gap-1 pb-1"
            >
              <WkiIcon icon={History} size="xs" />
              <span>{isZh ? "查看历史" : "View history"}</span>
            </a>
          </nav>
        </div>

        {/* Classic Wikipedia Main Page Welcome Banner */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] px-4 py-4 sm:px-6"
        >
          <div className="grid gap-4 md:grid-cols-12 md:items-center">
            <div className="min-w-0 space-y-1 md:col-span-6">
              <h1
                style={{ fontFamily: "var(--wki-font-serif)" }}
                className="text-2xl font-normal text-[var(--wki-ink-emphasized)] sm:text-[26px]"
              >
                {isZh ? "欢迎来到开放百科" : "Welcome to OpenPedia"}
              </h1>
              <p className="text-[13px] text-[var(--wki-ink-subtle)]">
                {isZh ? (
                  <>
                    海纳百川，有容乃大。人人可编辑与查证的自由百科全书。中文版现有{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-progressive)]">
                      1,468,912
                    </strong>{" "}
                    篇条目，全球协作收录{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-ink)]">
                      6,842,910
                    </strong>{" "}
                    篇词条。
                  </>
                ) : (
                  <>
                    The free encyclopedia that anyone can edit. Currently indexing{" "}
                    <strong className="wki-tabular font-semibold text-[var(--wki-progressive)]">
                      6,842,910
                    </strong>{" "}
                    verifiable articles across volunteer communities worldwide.
                  </>
                )}
              </p>
            </div>

            <div className="min-w-0 md:col-span-6">
              <div className="flex flex-wrap gap-1.5 md:justify-end">
                {PORTAL_TOPICS.map((topic) => {
                  const active = selectedTopic === topic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedTopic(topic.id)}
                      style={{ borderRadius: "var(--wki-radius-base)" }}
                      className={[
                        "wki-control-transition cursor-pointer border px-2.5 py-1 text-xs font-medium",
                        "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                        active
                          ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)] text-[var(--wki-progressive)]"
                          : "border-[var(--wki-border)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                      ].join(" ")}
                    >
                      {isZh ? topic.zh : topic.en}
                    </button>
                  );
                })}
              </div>
              <div className="wki-tabular mt-2 text-xs text-[var(--wki-ink-muted)] md:text-right">
                {(() => {
                  const t =
                    PORTAL_TOPICS.find((item) => item.id === selectedTopic) ?? PORTAL_TOPICS[0];
                  return isZh
                    ? `学科分类索引：${t.zh} · 收录 ${t.count} 篇词条`
                    : `Portal index: ${t.en} · ${t.count} articles`;
                })()}
              </div>
            </div>
          </div>
        </section>

        {/* Authentic 2-Column Wikipedia Main Page Layout (Mint Left + Blue Right) */}
        <section className="grid gap-4 lg:grid-cols-12">
          {/* LEFT COLUMN (Pastel Mint #f5fffa): Featured Article + Did You Know */}
          <div
            style={{
              backgroundColor: "var(--wki-bg-portal-a)",
              borderColor: "var(--wki-bg-portal-a-border)",
              borderRadius: "var(--wki-radius-base)",
            }}
            className="min-w-0 space-y-5 border p-4 sm:p-5 lg:col-span-7"
          >
            {/* From today's featured article */}
            <article className="space-y-3">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-a-head)",
                  borderColor: "var(--wki-bg-portal-a-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-1.5"
              >
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  <WkiIcon icon={BookOpen} size="sm" />
                  <span>{isZh ? "今日典范条目" : "From today's featured article"}</span>
                </h2>
                <span className="text-[11px] font-medium text-[var(--wki-ink-subtle)]">
                  {isZh ? "典范评选" : "Featured"}
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-12">
                <div className="min-w-0 space-y-2.5 text-[13.5px] leading-relaxed text-[var(--wki-ink)] sm:col-span-7">
                  <p>
                    {isZh ? (
                      <>
                        <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                          等角海图投影
                        </strong>
                        （Conformal map projection）是一类在局部范围内严格保持角度与微小形状不变的
                        <a
                          href="#cartography"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link"
                        >
                          数学地图投影
                        </a>
                        体系。自 1569
                        年墨卡托发表世界航海图以来，远洋水手一直借助恒向线直线化特性进行罗盘定航；现代大地测量则使用
                        <a
                          href="#tissot"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-visited"
                        >
                          底索变形椭圆
                        </a>
                        量化高纬地区的面积膨胀效应
                        <WkiCitationChip
                          index={1}
                          active={showCiteNote}
                          onClick={() => setShowCiteNote((v) => !v)}
                        />
                        。
                      </>
                    ) : (
                      <>
                        A{" "}
                        <strong className="font-semibold text-[var(--wki-ink-emphasized)]">
                          conformal map projection
                        </strong>{" "}
                        preserves every local angle and infinitesimal shape across a curved
                        planetary surface through{" "}
                        <a
                          href="#cartography"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link"
                        >
                          analytic geometry
                        </a>
                        . First popularized for ocean compass charts in 1569, modern geodesy audits
                        high-latitude area inflation using{" "}
                        <a
                          href="#tissot"
                          onClick={(e) => e.preventDefault()}
                          className="wki-link-visited"
                        >
                          Tissot&apos;s indicatrix
                        </a>{" "}
                        and regional equal-area atlases
                        <WkiCitationChip
                          index={1}
                          active={showCiteNote}
                          onClick={() => setShowCiteNote((v) => !v)}
                        />
                        .
                      </>
                    )}
                  </p>

                  {showCiteNote ? (
                    <WkiNoticeBanner
                      tone="notice"
                      onDismiss={() => setShowCiteNote(false)}
                      dismissLabel={isZh ? "收起脚注" : "Close note"}
                    >
                      <span className="text-xs">
                        {isZh
                          ? "[1] 约翰·P·斯奈德 (1987). 《地图投影实用手册》(Map Projections: A Working Manual), USGS 专业论文 1395 号。"
                          : "[1] Snyder, J. P. (1987). Map Projections: A Working Manual, USGS Professional Paper 1395."}
                      </span>
                    </WkiNoticeBanner>
                  ) : null}

                  <div className="flex flex-wrap items-center gap-2.5 pt-1 text-xs">
                    <a
                      href="#read-full"
                      onClick={(e) => e.preventDefault()}
                      className="wki-link inline-flex items-center gap-1 font-semibold"
                    >
                      <span>{isZh ? "阅读完整条目" : "Full article"}</span>
                      <WkiIcon icon={ArrowRight} size="xs" />
                    </a>
                    <span className="text-[var(--wki-border-heading)]">·</span>
                    <a href="#archive" onClick={(e) => e.preventDefault()} className="wki-link">
                      {isZh ? "典范存档" : "Archive"}
                    </a>
                    <span className="text-[var(--wki-border-heading)]">·</span>
                    <a href="#more-fa" onClick={(e) => e.preventDefault()} className="wki-link">
                      {isZh ? "更多典范条目" : "More featured articles"}
                    </a>
                    <span className="text-[var(--wki-border-heading)]">·</span>
                    <a href="#missing" onClick={(e) => e.preventDefault()} className="wki-link-red">
                      {isZh ? "提名候选" : "Nominate"}
                    </a>
                  </div>
                </div>

                <figure className="min-w-0 space-y-1.5 sm:col-span-5">
                  <MeridianDiagramSvg />
                  <figcaption className="text-[11px] leading-snug text-[var(--wki-ink-subtle)]">
                    {isZh
                      ? "经纬网格上的等角局部圆形保持示意"
                      : "Conformal graticule preserving circular indicatrices"}
                  </figcaption>
                </figure>
              </div>
            </article>

            {/* Did You Know... */}
            <section className="space-y-3 border-t border-[var(--wki-bg-portal-a-border)] pt-4">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-a-head)",
                  borderColor: "var(--wki-bg-portal-a-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center gap-2 border px-3 py-1.5"
              >
                <WkiIcon icon={Sparkles} size="sm" />
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  {isZh ? "你知道吗……" : "Did you know..."}
                </h2>
              </div>

              <ul className="list-disc space-y-2 pl-5 text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                <li>
                  {isZh ? (
                    <>
                      ……1873 年建成的第一台
                      <a
                        href="#tide"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        机械潮汐预测机
                      </a>
                      仅依靠黄铜滑轮与十组谐波齿轮，就能在四小时内绘制整年港口潮汐曲线？
                    </>
                  ) : (
                    <>
                      ... that the first{" "}
                      <a
                        href="#tide"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        harmonic tide-predicting machine
                      </a>{" "}
                      (1873) plotted a full year of harbor tides in four hours using ten geared
                      brass pulleys?
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      ……1884 年国际子午线会议采用格林尼治天文台的
                      <a
                        href="#transit"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        艾里子午环望远镜
                      </a>
                      光学中心作为全球零度经线基准？
                    </>
                  ) : (
                    <>
                      ... that the 1884 International Meridian Conference anchored global zero
                      longitude to the optical axis of the{" "}
                      <a
                        href="#transit"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        Airy Transit Circle
                      </a>{" "}
                      at Greenwich?
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      ……北宋工匠毕昇在庆历年间创制的
                      <a
                        href="#movable-type"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link"
                      >
                        胶泥活字印刷术
                      </a>
                      曾被沈括详细记录于《梦溪笔谈》第十八卷？
                    </>
                  ) : (
                    <>
                      ... that Bi Sheng&apos;s 11th-century{" "}
                      <a
                        href="#movable-type"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link"
                      >
                        ceramic movable type
                      </a>{" "}
                      was documented step-by-step by polymath Shen Kuo in <em>Dream Pool Essays</em>
                      ?
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      ……中世纪手抄本页边注（Gloss）演化为现代学术出版物中的
                      <a
                        href="#footnote"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link-visited"
                      >
                        行内编号脚注
                      </a>
                      体系？
                    </>
                  ) : (
                    <>
                      ... that medieval manuscript marginalia and glosses evolved into the modern
                      scholarly{" "}
                      <a
                        href="#footnote"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link-visited"
                      >
                        numbered footnote apparatus
                      </a>
                      ?
                    </>
                  )}
                </li>
              </ul>
            </section>
          </div>

          {/* RIGHT COLUMN (Pastel Blue #f5faff): In the News + On This Day */}
          <div
            style={{
              backgroundColor: "var(--wki-bg-portal-b)",
              borderColor: "var(--wki-bg-portal-b-border)",
              borderRadius: "var(--wki-radius-base)",
            }}
            className="min-w-0 space-y-5 border p-4 sm:p-5 lg:col-span-5"
          >
            {/* In the News */}
            <section className="space-y-3">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-b-head)",
                  borderColor: "var(--wki-bg-portal-b-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center gap-2 border px-3 py-1.5"
              >
                <WkiIcon icon={Newspaper} size="sm" />
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  {isZh ? "新闻动态" : "In the news"}
                </h2>
              </div>

              <ul className="list-disc space-y-2.5 pl-5 text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                <li>
                  {isZh ? (
                    <>
                      国际数字档案馆联盟发布{" "}
                      <a
                        href="#news1"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        2026 开放语料长期保存协议
                      </a>
                      ，将 140 种濒危语言词典纳入公共领域镜像。
                    </>
                  ) : (
                    <>
                      The International Digital Preservation Consortium adopts the{" "}
                      <a
                        href="#news1"
                        onClick={(e) => e.preventDefault()}
                        className="wki-link font-semibold"
                      >
                        2026 Open Corpus Archival Protocol
                      </a>
                      , mirroring 140 endangered-language lexicons.
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      南极冰芯测年团队在{" "}
                      <a href="#news2" onClick={(e) => e.preventDefault()} className="wki-link">
                        多姆 C 冰川钻孔
                      </a>
                      完成 150 万年古大气二氧化碳连续记录校验。
                    </>
                  ) : (
                    <>
                      Glaciologists at{" "}
                      <a href="#news2" onClick={(e) => e.preventDefault()} className="wki-link">
                        Dome C Ice Core Station
                      </a>{" "}
                      validate a continuous 1.5-million-year paleoclimate record.
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      深海测绘船在东太平洋洋中脊完成{" "}
                      <a href="#news3" onClick={(e) => e.preventDefault()} className="wki-link">
                        热液喷口群高分辨率声呐制图
                      </a>
                      ，新记录 14 处化能合成生态群落。
                    </>
                  ) : (
                    <>
                      Oceanographic survey vessels complete high-resolution sonar mapping of{" "}
                      <a href="#news3" onClick={(e) => e.preventDefault()} className="wki-link">
                        East Pacific hydrothermal vents
                      </a>
                      , cataloging 14 newly observed vent fields.
                    </>
                  )}
                </li>
                <li>
                  {isZh ? (
                    <>
                      全球月球激光测距台网启用新型{" "}
                      <a href="#news4" onClick={(e) => e.preventDefault()} className="wki-link">
                        红外角反射器阵列
                      </a>
                      ，地月距离测定精度提升至亚毫米级。
                    </>
                  ) : (
                    <>
                      Observatories calibrate a new{" "}
                      <a href="#news4" onClick={(e) => e.preventDefault()} className="wki-link">
                        lunar laser ranging retroreflector
                      </a>
                      , refining Earth–Moon distance telemetry to sub-millimeter precision.
                    </>
                  )}
                </li>
              </ul>

              <div className="border-t border-[var(--wki-bg-portal-b-border)] pt-2 text-xs text-[var(--wki-ink-subtle)]">
                <strong className="text-[var(--wki-ink)]">
                  {isZh ? "持续事件：" : "Ongoing: "}
                </strong>
                <a href="#ongoing1" onClick={(e) => e.preventDefault()} className="wki-link">
                  {isZh ? "国际极地海洋观测年" : "International Polar Ocean Year"}
                </a>{" "}
                ·{" "}
                <a href="#ongoing2" onClick={(e) => e.preventDefault()} className="wki-link">
                  {isZh ? "古籍数字化联合目录" : "Global Manuscript Digitization"}
                </a>
              </div>
            </section>

            {/* On This Day */}
            <section className="space-y-3 border-t border-[var(--wki-bg-portal-b-border)] pt-4">
              <div
                style={{
                  backgroundColor: "var(--wki-bg-portal-b-head)",
                  borderColor: "var(--wki-bg-portal-b-border)",
                  borderRadius: "var(--wki-radius-base)",
                }}
                className="flex items-center justify-between gap-2 border px-3 py-1.5"
              >
                <h2
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  <WkiIcon icon={Calendar} size="sm" />
                  <span>{isZh ? "历史上的今天" : "On this day"}</span>
                </h2>
                <span className="wki-tabular text-[11px] font-medium text-[var(--wki-ink-subtle)]">
                  {isZh ? "11 月 23 日" : "November 23"}
                </span>
              </div>

              <ul className="space-y-2 text-[13px] leading-relaxed text-[var(--wki-ink)]">
                <li className="flex items-baseline gap-2">
                  <span
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="wki-tabular shrink-0 font-semibold text-[var(--wki-ink-subtle)]"
                  >
                    1644
                  </span>
                  <span>
                    {isZh ? (
                      <>
                        约翰·弥尔顿发表{" "}
                        <a href="#otd1" onClick={(e) => e.preventDefault()} className="wki-link">
                          《论出版自由》
                        </a>
                        ，成为公共知识开放传播史上的重要文献。
                      </>
                    ) : (
                      <>
                        John Milton publishes{" "}
                        <a href="#otd1" onClick={(e) => e.preventDefault()} className="wki-link">
                          Areopagitica
                        </a>
                        , arguing for open public inquiry and unencumbered printing.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="wki-tabular shrink-0 font-semibold text-[var(--wki-ink-subtle)]"
                  >
                    1889
                  </span>
                  <span>
                    {isZh ? (
                      <>
                        国际天文台协作通过全天照相星表（
                        <a href="#otd2" onClick={(e) => e.preventDefault()} className="wki-link">
                          Carte du Ciel
                        </a>
                        ）赤纬分区观测协议。
                      </>
                    ) : (
                      <>
                        International observatories ratify declination zones for the{" "}
                        <a href="#otd2" onClick={(e) => e.preventDefault()} className="wki-link">
                          Carte du Ciel
                        </a>{" "}
                        photographic star atlas.
                      </>
                    )}
                  </span>
                </li>
                <li className="flex items-baseline gap-2">
                  <span
                    style={{ fontFamily: "var(--wki-font-mono)" }}
                    className="wki-tabular shrink-0 font-semibold text-[var(--wki-ink-subtle)]"
                  >
                    1960
                  </span>
                  <span>
                    {isZh ? (
                      <>
                        气象卫星{" "}
                        <a href="#otd3" onClick={(e) => e.preventDefault()} className="wki-link">
                          TIROS-2
                        </a>{" "}
                        发射入轨，首次携带红外辐射计观测地球大气热平衡。
                      </>
                    ) : (
                      <>
                        Weather satellite{" "}
                        <a href="#otd3" onClick={(e) => e.preventDefault()} className="wki-link">
                          TIROS-2
                        </a>{" "}
                        launches with infrared radiometers to measure planetary heat balance.
                      </>
                    )}
                  </span>
                </li>
              </ul>
            </section>
          </div>
        </section>

        {/* FULL-WIDTH LAVENDER BOX: Interactive Today's Featured Picture */}
        <section
          style={{
            backgroundColor: "var(--wki-bg-portal-c)",
            borderColor: "var(--wki-bg-portal-c-border)",
            borderRadius: "var(--wki-radius-base)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <div
            style={{
              backgroundColor: "var(--wki-bg-portal-c-head)",
              borderColor: "var(--wki-bg-portal-c-border)",
              borderRadius: "var(--wki-radius-base)",
            }}
            className="flex flex-wrap items-center justify-between gap-2 border px-3 py-1.5"
          >
            <h2
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="inline-flex items-center gap-2 text-lg font-semibold text-[var(--wki-ink-emphasized)]"
            >
              <WkiIcon icon={Image} size="sm" />
              <span>{isZh ? "今日特色图片" : "Today's featured picture"}</span>
            </h2>
            <span className="text-[11px] font-medium text-[var(--wki-ink-subtle)]">
              {isZh ? "天体测量仪器示意图" : "Astronomical Instrumentation Schematic"}
            </span>
          </div>

          <div className="grid gap-5 md:grid-cols-12 md:items-center">
            <div className="min-w-0 md:col-span-6">
              <AstronomicalTransitSvg focus={pictureFocus} />
            </div>

            <div className="min-w-0 space-y-3 md:col-span-6">
              <div className="space-y-1">
                <h3
                  style={{ fontFamily: "var(--wki-font-serif)" }}
                  className="text-lg font-semibold text-[var(--wki-ink-emphasized)]"
                >
                  {isZh
                    ? "子午环天体测量仪与天球中天观测原理"
                    : "Meridian Transit Circle & Celestial Transit Geometry"}
                </h3>
                <p className="text-[13.5px] leading-relaxed text-[var(--wki-ink)]">
                  {isZh
                    ? pictureNotes[pictureFocus].caption.zh
                    : pictureNotes[pictureFocus].caption.en}
                </p>
              </div>

              <div className="space-y-1.5">
                <div className="text-xs font-semibold text-[var(--wki-ink-subtle)]">
                  {isZh ? "点击切换图示高亮部件：" : "Inspect optical assembly:"}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {(["meridian", "declination", "reticle"] as const).map((part) => {
                    const active = pictureFocus === part;
                    return (
                      <button
                        key={part}
                        type="button"
                        onClick={() => setPictureFocus(part)}
                        style={{ borderRadius: "var(--wki-radius-base)" }}
                        className={[
                          "wki-control-transition cursor-pointer border px-2.5 py-1 text-xs font-semibold",
                          "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                          active
                            ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive)] text-[var(--wki-ink-on-progressive)]"
                            : "border-[var(--wki-border-interactive)] bg-[var(--wki-bg)] text-[var(--wki-ink)] hover:bg-[var(--wki-bg-hover)]",
                        ].join(" ")}
                      >
                        {isZh ? pictureNotes[part].label.zh : pictureNotes[part].label.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="text-xs text-[var(--wki-ink-subtle)]">
                {isZh ? "绘图许可：CC BY-SA 4.0 · " : "Diagram license: CC BY-SA 4.0 · "}
                <a href="#fp-archive" onClick={(e) => e.preventDefault()} className="wki-link">
                  {isZh ? "更多特色图片" : "More featured pictures"}
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* Multilingual Edition Strip */}
        <section
          style={{ borderRadius: "var(--wki-radius-base)" }}
          className="border border-[var(--wki-border-divider)] bg-[var(--wki-bg-subtle)] p-4"
        >
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--wki-border)] pb-2">
            <h2
              style={{ fontFamily: "var(--wki-font-serif)" }}
              className="inline-flex items-center gap-2 text-lg font-normal text-[var(--wki-ink-emphasized)]"
            >
              <WkiIcon icon={Globe} size="sm" />
              <span>{isZh ? "开放百科多语言版本" : "OpenPedia Languages"}</span>
            </h2>
            <span className="inline-flex items-center gap-1 text-xs text-[var(--wki-ink-subtle)]">
              <WkiIcon icon={Compass} size="xs" />
              <span>{isZh ? "全球 310+ 语言社区协作" : "310+ active language editions"}</span>
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-8">
            {EDITIONS.map((ed) => {
              const active = selectedEdition === ed.code;
              return (
                <button
                  key={ed.code}
                  type="button"
                  onClick={() => setSelectedEdition(ed.code)}
                  style={{ borderRadius: "var(--wki-radius-base)" }}
                  className={[
                    "wki-control-transition cursor-pointer border px-2.5 py-2 text-left",
                    "focus-visible:outline-none focus-visible:shadow-[var(--wki-shadow-focus)]",
                    active
                      ? "border-[var(--wki-progressive)] bg-[var(--wki-progressive-subtle)]"
                      : "border-[var(--wki-border)] bg-[var(--wki-bg)] hover:bg-[var(--wki-bg-hover)]",
                  ].join(" ")}
                >
                  <div className="text-[13px] font-semibold text-[var(--wki-progressive)]">
                    {ed.native}
                  </div>
                  <div className="wki-tabular text-[11px] text-[var(--wki-ink-subtle)]">
                    {ed.articles}
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>

      {/* Authentic Encyclopedic Footer */}
      <footer className="mt-6 border-t border-[var(--wki-border)] bg-[var(--wki-bg-subtle)] px-4 py-5 text-xs text-[var(--wki-ink-subtle)] sm:px-6 lg:px-8">
        <div className="mx-auto max-w-6xl space-y-2.5">
          <p>
            {isZh
              ? "本百科全部文本采用知识共享署名-相同方式共享 4.0 国际许可协议（CC BY-SA 4.0）发布，附加条款亦可能适用。"
              : "Text is available under the Creative Commons Attribution-ShareAlike 4.0 International License; additional terms may apply."}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
            {(isZh
              ? [
                  "隐私政策",
                  "关于开放百科",
                  "免责声明",
                  "行为准则",
                  "开发者文档",
                  "统计数据",
                  "移动版视图",
                ]
              : [
                  "Privacy policy",
                  "About OpenPedia",
                  "Disclaimers",
                  "Code of Conduct",
                  "Developers",
                  "Statistics",
                  "Mobile view",
                ]
            ).map((item) => (
              <a
                key={item}
                href={`#footer-${item}`}
                onClick={(e) => e.preventDefault()}
                className="wki-link"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
