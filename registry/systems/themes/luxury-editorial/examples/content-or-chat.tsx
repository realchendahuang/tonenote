import { BookOpen, Columns, Feather, Type } from "lucide-react";
import * as React from "react";
import {
  LuxuryDoubleRule,
  LuxuryDropCap,
  LuxuryEditorialPlate,
  LuxuryIcon,
  LuxuryPullQuote,
  LuxuryRuleToggle,
  LuxurySegmentedRail,
  LuxurySmallCapsTag,
} from "../primitives";

type ArticleLocale = "zh" | "en";
type LayoutMode = "monograph" | "broadsheet";

interface FootnoteEntry {
  id: number;
  refCode: string;
  title: { zh: string; en: string };
  note: { zh: string; en: string };
}

const FOOTNOTES: FootnoteEntry[] = [
  {
    id: 1,
    refCode: "[1]",
    title: { zh: "布雷拉拱廊采光测绘", en: "Brera Arcade Daylight Survey" },
    note: {
      zh: "测绘于 2026 年 2 月晨间八时三十分，洞石墙面漫反射照度保持在 210 lux，无人工补光。",
      en: "Measured at 08:30 in February 2026; travertine wall luminance held steady at 210 lux with zero artificial fill.",
    },
  },
  {
    id: 2,
    refCode: "[2]",
    title: { zh: "十九世纪欧洲双线铅条", en: "19th-Century Broadsheet Scotch Rule" },
    note: {
      zh: "源自十九世纪欧洲活字印刷的「苏格兰双线」（Scotch Rule），用于大开本刊头的视觉压舱。",
      en: "Derived from 19th-century European letterpress Scotch Rules—anchoring broadsheet mastheads with quiet poise.",
    },
  },
  {
    id: 3,
    refCode: "[3]",
    title: { zh: "无涂布纯棉档案纸", en: "Uncoated Archival Cotton Stock" },
    note: {
      zh: "220gsm 无酸棉纸在自然光下呈柔和暖象牙色调，较冷白涂布纸显著降低长篇阅读眩光。",
      en: "220gsm acid-free rag reads as warm ivory in daylight, softening glare during extended library study.",
    },
  },
  {
    id: 4,
    refCode: "[4]",
    title: { zh: "斜裁工艺与垂坠几何", en: "Bias Cut & Draped Geometry" },
    note: {
      zh: "参见巴黎高定工坊档案卷宗 NO. 1934-B，展示单幅丝绸仅凭重力形成建筑褶皱的剪裁图纸。",
      en: "Cf. Atelier Archive Folder No. 1934-B, charting how unsupported silk establishes architectural folds under gravity.",
    },
  },
];

export default function LuxuryEditorialArticle({ locale = "zh" }: { locale?: ArticleLocale }) {
  const isZh = locale === "zh";
  const [layoutMode, setLayoutMode] = React.useState<LayoutMode>("monograph");
  const [showMarginRail, setShowMarginRail] = React.useState(true);
  const [largeProse, setLargeProse] = React.useState(false);
  const [activeFootnote, setActiveFootnote] = React.useState<number>(1);

  const proseSizeClass = largeProse ? "text-[17px] leading-[1.95]" : "text-[15px] leading-[1.88]";

  const renderRefButton = (num: number) => {
    const active = activeFootnote === num;
    return (
      <button
        type="button"
        onClick={() => {
          setActiveFootnote(num);
          setShowMarginRail(true);
        }}
        style={{
          color: active ? "var(--lux-bordeaux-ink)" : "var(--lux-bordeaux-text)",
          backgroundColor: active ? "var(--lux-bordeaux)" : "transparent",
          borderColor: "var(--lux-bordeaux)",
        }}
        className="lux-mono mx-0.5 inline-flex cursor-pointer items-center border px-1 align-super text-[10px] leading-tight"
      >
        {num}
      </button>
    );
  };

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-16">
        {/* Article Broadsheet Header */}
        <header className="mb-12">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <LuxurySmallCapsTag tone="bordeaux">
                {isZh ? "长篇特稿 · ESSAY" : "FEATURE ESSAY"}
              </LuxurySmallCapsTag>
              <span className="lux-smallcaps text-[var(--lux-gold-text)]">
                {isZh ? "第四十二辑 · 建筑与版面论" : "ISSUE XLII · SPACE & TYPOGRAPHY"}
              </span>
            </div>
            <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
              {isZh ? "阅读约 9 分钟 · P. 018–031" : "9 MIN READ · PP. 018–031"}
            </span>
          </div>

          <LuxuryDoubleRule variant="classic" className="mb-8" />

          <div className="max-w-[780px]">
            <h1 className="lux-serif text-[clamp(2.1rem,5.2vw,3.9rem)] leading-[1.08] font-normal tracking-[-0.02em] text-[var(--lux-ink)]">
              {isZh
                ? "空白的重量：论纸媒版面与古典廊柱之间的比例共鸣"
                : "The Weight of Silence: On Proportion Between Broadsheet Margins and Stone Colonnades"}
            </h1>
            <p className="lux-serif-italic mt-5 text-lg leading-[1.6] text-[var(--lux-ink-muted)] sm:text-xl">
              {isZh
                ? "在快节奏阅读无处不在的年代，重访十九世纪大开本季刊的宽阔页边、首字下沉与学术边注，反而成为最先锋的克制。"
                : "In an age of hurried reading, revisiting broadsheet margins, classical drop caps, and wide footnote columns becomes an act of quiet discipline."}
            </p>
          </div>

          {/* Byline & Interactive Reading Controls */}
          <div
            style={{ borderColor: "var(--lux-rule-subtle)" }}
            className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-b py-4"
          >
            <div className="flex flex-wrap items-center gap-4 text-xs text-[var(--lux-ink-muted)]">
              <span className="inline-flex items-center gap-1.5 text-[var(--lux-ink)]">
                <LuxuryIcon icon={Feather} size="xs" className="text-[var(--lux-gold-text)]" />
                <span>{isZh ? "撰文：林砚秋" : "By Elena Moretti"}</span>
              </span>
              <span className="lux-mono">2026.10.24 · MILAN</span>
            </div>

            <div className="flex flex-wrap items-center gap-5">
              <LuxurySegmentedRail
                value={layoutMode}
                onChange={(v) => setLayoutMode(v)}
                options={[
                  { value: "monograph", label: isZh ? "单栏专著" : "Single Column" },
                  { value: "broadsheet", label: isZh ? "双栏大开本" : "Broadsheet 2-Col" },
                ]}
              />

              <div className="flex items-center gap-2">
                <LuxuryIcon icon={Type} size="xs" className="text-[var(--lux-ink-muted)]" />
                <span className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                  {largeProse ? (isZh ? "舒朗大字" : "LARGE") : isZh ? "标准字号" : "STANDARD"}
                </span>
                <LuxuryRuleToggle
                  checked={largeProse}
                  onChange={setLargeProse}
                  ariaLabel={isZh ? "切换阅读字号" : "Toggle larger prose size"}
                />
              </div>

              <div className="flex items-center gap-2">
                <LuxuryIcon icon={Columns} size="xs" className="text-[var(--lux-ink-muted)]" />
                <span className="lux-smallcaps text-[10px] text-[var(--lux-ink-muted)]">
                  {isZh ? "边注" : "NOTES"}
                </span>
                <LuxuryRuleToggle
                  checked={showMarginRail}
                  onChange={setShowMarginRail}
                  ariaLabel={isZh ? "切换脚注边注栏" : "Toggle footnote margin rail"}
                />
              </div>
            </div>
          </div>
        </header>

        {/* Main Essay Body + Optional Interactive Footnote Margin Rail */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <article
            className={`min-w-0 ${showMarginRail ? "lg:col-span-8" : "lg:col-span-10 lg:col-start-2"}`}
          >
            {/* Opening Paragraph with Classic Drop Cap */}
            <LuxuryDropCap
              leadChar={isZh ? "走" : "S"}
              variant="gold-rule"
              className={proseSizeClass}
            >
              {isZh ? (
                <>
                  入清晨的布雷拉柱廊，最先令人屏息的并非雕饰，而是两根洞石立柱之间恰到好处的虚空
                  {renderRefButton(1)}
                  。建筑师深知，实体只能界定边界，真正赋予空间尊严的是光线与留白的尺度。在经典活字印刷季刊里，这一法则同样成立：刊头上方粗细相伴的苏格兰双线
                  {renderRefButton(2)}
                  ，并不是多余的装饰，而是像建筑檐口一样稳住整页视觉重心的结构基线。
                </>
              ) : (
                <>
                  tepping beneath the Brera colonnade at daybreak, one notices not ornament but the
                  measured void suspended between two limestone piers
                  {renderRefButton(1)}. Architects have long understood that stone merely frames the
                  room; dignity belongs to the interval of light. In museum-grade print editions,
                  the identical law holds: a classic Scotch double rule above the masthead
                  {renderRefButton(2)}
                  acts as an architectural cornice that steadies the entire folio.
                </>
              )}
            </LuxuryDropCap>

            {/* Body Paragraphs (switchable between Single-Column Monograph & 2-Column Broadsheet) */}
            <div
              className={`mt-7 text-[var(--lux-ink-secondary)] ${proseSizeClass} ${
                layoutMode === "broadsheet" ? "lux-multicolumn" : "space-y-6"
              }`}
            >
              <p className={layoutMode === "broadsheet" ? "mb-5" : ""}>
                {isZh ? (
                  <>
                    为什么当代长文阅读常常显得仓促？因为碎片化的短讯不断打断思绪，迫使眼球在喧嚣的讯息流之间来回跳跃。当我们回到无酸纯棉纸的暖象牙色调
                    {renderRefButton(3)}
                    ，留出宽裕页边，让章节结构与栏间细线安静地承托文字时，阅读的呼吸才会自然慢下来。
                  </>
                ) : (
                  <>
                    Why does contemporary reading so often feel hurried? Because fragmented feeds
                    fracture attention, forcing the eye to dart across restless alerts. Returning to
                    the warm ivory calm of uncoated cotton rag
                    {renderRefButton(3)}— restoring generous margins and calm column divisions —
                    immediately recovers an unhurried cadence.
                  </>
                )}
              </p>

              <p>
                {isZh ? (
                  <>
                    同样的克制也贯穿于巴黎高定工坊的剪裁室。沿着四十五度斜纹自然垂落的真丝面料
                    {renderRefButton(4)}
                    ，拒绝僵硬衬垫，只借由织物自身重力勾勒建筑般的轮廓。一部经得起时间检验的建筑与高定季刊亦复如是：既保留手工铜版图页的典藏温度，又以清晰坦率的文字让双语读者从容沉浸其中。
                  </>
                ) : (
                  <>
                    Identical restraint governs the couture cutting table. Silk cut on a
                    forty-five-degree bias
                    {renderRefButton(4)}
                    rejects stiff interlining, trusting gravity alone to establish line. An enduring
                    quarterly of architecture and dress succeeds by the same poise: honoring the
                    tactile ceremony of printed plates while letting quiet prose carry the argument.
                  </>
                )}
              </p>
            </div>

            {/* Pull Quote */}
            <LuxuryPullQuote
              quote={
                isZh
                  ? "留白与铅线不是为了围住文字，而是为了托起文字周围的安静。"
                  : "Margins and letterpress rules are never drawn to cage prose; they exist to uphold the silence around it."
              }
              attribution={
                isZh
                  ? "节选自《静默版面笔记》· 第 24 页"
                  : "EXCERPT FROM NOTES ON SILENT MARGINS · P. 24"
              }
            />

            {/* Embedded Engraved Plate Figure */}
            <figure className="my-10">
              <LuxuryEditorialPlate kind="atelier" aspect="landscape" plateCode="FIG. 02 · 1:50" />
              <figcaption
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="mt-3 flex flex-wrap items-baseline justify-between gap-2 border-t pt-2.5"
              >
                <span className="lux-serif-italic text-sm text-[var(--lux-ink-muted)]">
                  {isZh
                    ? "图 02 — 巴黎高定沙龙黄金比例平面与自然光轴线图"
                    : "Fig. 02 — Proportion plan and daylight sightlines of a Parisian couture salon"}
                </span>
                <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                  {isZh ? "档案测绘" : "ARCHIVAL SURVEY"}
                </span>
              </figcaption>
            </figure>

            <p className={`text-[var(--lux-ink-secondary)] ${proseSizeClass}`}>
              {isZh
                ? "最终，版面设计是一场关于时间的伦理选择。当我们在章节之间留下六十四像素以上的呼吸，在交互动效中保持五百二十毫秒的丝绒缓入，屏幕便不再催促读者滑动，而是邀请人们像翻阅一本精心装帧的画册那样，安然停驻于此刻。"
                : "Ultimately, editorial architecture is an ethic of time. Leaving sixty-four pixels of silence between chapters and slowing transitions to a 520ms velvet settle stops the screen from hurrying its reader—inviting them to linger as they would over a sewn hardcover folio."}
            </p>
          </article>

          {/* Interactive Footnote Margin Rail */}
          {showMarginRail ? (
            <aside
              style={{ borderColor: "var(--lux-rule-subtle)" }}
              className="min-w-0 border-t pt-8 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
            >
              <div className="mb-5 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <LuxuryIcon icon={BookOpen} size="xs" className="text-[var(--lux-gold-text)]" />
                  <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                    {isZh ? "联动脚注边注栏" : "FOOTNOTE MARGIN RAIL"}
                  </span>
                </div>
                <span className="lux-mono text-[10px] text-[var(--lux-ink-muted)]">[1] – [4]</span>
              </div>

              <p className="lux-serif-italic mb-5 text-xs text-[var(--lux-ink-muted)]">
                {isZh
                  ? "点击正文中的酒红色上标序号或下方条目，定位相应馆藏注释。"
                  : "Select any Bordeaux superscript in the essay or choose a reference below."}
              </p>

              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="divide-y border-t border-b"
              >
                {FOOTNOTES.map((fn) => {
                  const selected = activeFootnote === fn.id;
                  return (
                    <button
                      key={fn.id}
                      type="button"
                      onClick={() => setActiveFootnote(fn.id)}
                      style={{
                        borderColor: "var(--lux-rule-faint)",
                        backgroundColor: selected ? "var(--lux-bg-surface)" : "transparent",
                        borderLeftColor: selected ? "var(--lux-bordeaux)" : "transparent",
                      }}
                      className="lux-velvet-transition block w-full cursor-pointer border-l-2 px-3.5 py-4 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{
                            color: selected ? "var(--lux-bordeaux-text)" : "var(--lux-gold-text)",
                          }}
                          className="lux-mono text-xs font-medium"
                        >
                          {fn.refCode}
                        </span>
                        <span className="lux-smallcaps text-[9px] text-[var(--lux-ink-muted)]">
                          {selected
                            ? isZh
                              ? "当前聚焦"
                              : "ACTIVE"
                            : isZh
                              ? "点击查验"
                              : "INSPECT"}
                        </span>
                      </div>
                      <div className="lux-serif mt-1 text-base text-[var(--lux-ink)]">
                        {isZh ? fn.title.zh : fn.title.en}
                      </div>
                      <p className="mt-1.5 text-xs leading-[1.75] text-[var(--lux-ink-secondary)]">
                        {isZh ? fn.note.zh : fn.note.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </aside>
          ) : null}
        </div>
      </div>
    </div>
  );
}
