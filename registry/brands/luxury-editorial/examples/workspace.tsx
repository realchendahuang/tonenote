import * as React from "react";
import { Bookmark, Check, Search, SlidersHorizontal } from "lucide-react";
import {
  LuxuryButton,
  LuxuryDoubleRule,
  LuxuryEditorialPlate,
  LuxuryIcon,
  LuxurySegmentedRail,
  LuxurySmallCapsTag,
  type LuxuryPlateKind,
} from "../primitives";

type WorkspaceLocale = "zh" | "en";
type CategoryFilter = "all" | "architecture" | "tailoring" | "objects" | "monographs";

interface CatalogPiece {
  id: string;
  folio: string;
  issue: string;
  category: Exclude<CategoryFilter, "all">;
  year: string;
  plate: LuxuryPlateKind;
  title: { zh: string; en: string };
  maison: { zh: string; en: string };
  material: { zh: string; en: string };
  dimensions: string;
  edition: string;
  provenance: { zh: string; en: string };
}

const CATALOG_ITEMS: CatalogPiece[] = [
  {
    id: "cat-01",
    folio: "ARC-042",
    issue: "XLII",
    category: "architecture",
    year: "2026",
    plate: "colonnade",
    title: { zh: "布雷拉十二柱静默长廊", en: "Brera Twelve-Pier Colonnade" },
    maison: { zh: "维斯孔蒂建筑事务所 · 米兰", en: "Studio Visconti · Milan" },
    material: { zh: "罗马洞石 · 干挂无饰面", en: "Honed Roman Travertine" },
    dimensions: "12.4 × 4.8 × 6.2 m",
    edition: "Plate I · 1/120",
    provenance: {
      zh: "收录于第四十二辑建筑特刊，通过精确 1:1.618 拱券开间捕获北向漫射光。",
      en: "Featured in Issue XLII; calibrated at a 1:1.618 bay ratio to hold diffuse northern light.",
    },
  },
  {
    id: "cat-02",
    folio: "CTR-019",
    issue: "XLI",
    category: "tailoring",
    year: "2026",
    plate: "drapery",
    title: { zh: "四十五度斜裁象牙真丝晚礼服", en: "Bias-Cut Ivory Silk Column Gown" },
    maison: { zh: "圣奥诺雷工坊 · 巴黎", en: "Atelier Saint-Honoré · Paris" },
    material: { zh: "28 姆米双绉桑蚕丝 · 手工卷边", en: "28-Momme Silk Crepe · Hand-Rolled" },
    dimensions: "148 cm Drop · 0 Boning",
    edition: "Archive Look 07",
    provenance: {
      zh: "由整幅未拼接丝绸斜向剪裁而成，全衣仅靠肩部三枚隐形手工丝扣平衡重心。",
      en: "Cut from an unbroken diagonal silk panel suspended solely from three hidden hand-wrapped shoulder clasps.",
    },
  },
  {
    id: "cat-03",
    folio: "OBJ-088",
    issue: "XLII",
    category: "objects",
    year: "2025",
    plate: "plinth",
    title: { zh: "卡拉拉大理石静物基座与器皿", en: "Carrara Plinth & Turned Vessel" },
    maison: { zh: "博尔盖塞器物室 · 佛罗伦萨", en: "Fondazione Borghese · Florence" },
    material: { zh: "哑光卡拉拉白石 · 黄铜标线", en: "Matte Carrara Marble & Brass Rule" },
    dimensions: "38 × 38 × 94 cm",
    edition: "Numbered 14/25",
    provenance: {
      zh: "为私人图书室定制的雕塑基座，侧面嵌有 1mm 香槟金黄铜铅垂刻度。",
      en: "Commissioned library plinth inlaid with a 1mm brushed-brass plumb calibration rule.",
    },
  },
  {
    id: "cat-04",
    folio: "ARC-037",
    issue: "XL",
    category: "architecture",
    year: "2025",
    plate: "staircase",
    title: { zh: "圆窗螺旋灰石阶梯厅", en: "Oculus Limestone Stair Rotunda" },
    maison: { zh: "北欧空间工坊 · 哥本哈根", en: "Nordic Room Atelier · Copenhagen" },
    material: { zh: "戈特兰灰石 · 手擦石灰墙", en: "Gotland Limestone & Limewash" },
    dimensions: "Ø 7.2 × 9.6 m",
    edition: "Plate IV · Monograph",
    provenance: {
      zh: "取消传统扶手栏杆，以连续阶梯厚壁与顶层圆窗天光共同定义行进节律。",
      en: "Eliminates applied handrails so stepped limestone mass and overhead oculus light choreograph ascent.",
    },
  },
  {
    id: "cat-05",
    folio: "MON-012",
    issue: "XLI",
    category: "monographs",
    year: "2026",
    plate: "botanical",
    title: { zh: "植物单线铜版画限量对开本", en: "Botanical Hairline Folio Monograph" },
    maison: { zh: "阿尔卑斯手工印社 · 苏黎世", en: "Alpine Letterpress · Zurich" },
    material: { zh: "220gsm 无酸纯棉纸 · 麻线锁装", en: "220gsm Acid-Free Cotton · Smyth-Sewn" },
    dimensions: "290 × 380 mm",
    edition: "Edition 042/300",
    provenance: {
      zh: "包含 36 幅植物学干刻铜版线稿，附手工压印香槟金扉页与双语注释别册。",
      en: "Contains 36 drypoint botanical engravings with blind-debossed gilt frontispiece and bilingual notes.",
    },
  },
  {
    id: "cat-06",
    folio: "MON-009",
    issue: "XL",
    category: "monographs",
    year: "2025",
    plate: "atelier",
    title: { zh: "高定沙龙黄金比例平面图鉴", en: "Maison Salon Proportion Atlas" },
    maison: { zh: "MAISON FOLIO 档案馆 · 巴黎", en: "Maison Folio Archive · Paris" },
    material: { zh: "亚麻精装书盒 · 烫金脊标", en: "Linen Slipcase · Foil Spine" },
    dimensions: "260 × 340 mm",
    edition: "Edition 108/250",
    provenance: {
      zh: "系统测绘欧洲十二座历史高定沙龙的试衣间尺幅、镜面角度与自然采光路径。",
      en: "Surveys fitting room proportions, mirror sightlines, and daylight orientation across twelve historic salons.",
    },
  },
];

const ISSUE_INDEX = [
  { id: "ALL", zh: "全部辑次 (06)", en: "All Issues (06)" },
  { id: "XLII", zh: "第 XLII 辑 · 洞石与真丝", en: "Issue XLII · Travertine" },
  { id: "XLI", zh: "第 XLI 辑 · 斜裁重力", en: "Issue XLI · Bias Cut" },
  { id: "XL", zh: "第 XL 辑 · 静物与基座", en: "Issue XL · Plinth" },
];

export default function LuxuryEditorialWorkspace({
  locale = "zh",
}: {
  locale?: WorkspaceLocale;
}) {
  const isZh = locale === "zh";
  const [category, setCategory] = React.useState<CategoryFilter>("all");
  const [selectedIssue, setSelectedIssue] = React.useState<string>("ALL");
  const [query, setQuery] = React.useState("");
  const [activeId, setActiveId] = React.useState<string>("cat-01");
  const [folioSaved, setFolioSaved] = React.useState<string[]>(["cat-01", "cat-05"]);

  const filtered = CATALOG_ITEMS.filter((item) => {
    const matchCategory = category === "all" || item.category === category;
    const matchIssue = selectedIssue === "ALL" || item.issue === selectedIssue;
    const q = query.trim().toLowerCase();
    const matchQuery =
      !q ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.folio.toLowerCase().includes(q) ||
      item.maison.zh.toLowerCase().includes(q) ||
      item.maison.en.toLowerCase().includes(q);
    return matchCategory && matchIssue && matchQuery;
  });

  const activePiece =
    filtered.find((item) => item.id === activeId) ??
    CATALOG_ITEMS.find((item) => item.id === activeId) ??
    CATALOG_ITEMS[0];

  const toggleSave = (id: string) => {
    setFolioSaved((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );
  };

  return (
    <div className="lux-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1260px] px-5 py-10 sm:px-8 sm:py-12">
        {/* Masthead Header */}
        <header className="mb-10">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <span className="lux-smallcaps text-[var(--lux-gold-text)]">
              {isZh ? "MAISON FOLIO · 馆藏与画册索引" : "MAISON FOLIO · CURATED LOOKBOOK ARCHIVE"}
            </span>
            <div className="flex items-center gap-3">
              <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                {isZh ? `私人收藏夹：${folioSaved.length} 件` : `PRIVATE FOLIO: ${folioSaved.length}`}
              </span>
              <LuxurySmallCapsTag tone="bordeaux">
                {isZh ? "在线编目" : "CATALOGUE"}
              </LuxurySmallCapsTag>
            </div>
          </div>

          <LuxuryDoubleRule variant="classic" className="mb-6" />

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="min-w-0">
              <h1 className="lux-serif text-[clamp(1.9rem,4vw,3rem)] leading-[1.08] font-normal text-[var(--lux-ink)]">
                {isZh ? "馆藏画册与建筑目录" : "Curated Maison Catalog & Archive"}
              </h1>
              <p className="lux-serif-italic mt-1.5 text-base text-[var(--lux-ink-muted)]">
                {isZh
                  ? "按辑次、工艺门类检索典藏图版，阅览原始尺幅与出处档案。"
                  : "Browse numbered architectural plates, couture silhouettes, and collector monographs."}
              </p>
            </div>

            {/* Razor Hairline Search Input */}
            <div
              style={{ borderColor: "var(--lux-rule)" }}
              className="flex w-full max-w-xs items-center gap-2 border-b pb-2"
            >
              <LuxuryIcon icon={Search} size="sm" className="text-[var(--lux-ink-muted)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isZh ? "检索编号、工坊或作品..." : "Search folio, maison, or piece..."}
                aria-label={isZh ? "检索馆藏作品" : "Search archive items"}
                className="w-full min-w-0 bg-transparent text-sm text-[var(--lux-ink)] placeholder:text-[var(--lux-ink-muted)] focus:outline-none"
              />
            </div>
          </div>
        </header>

        {/* Category Filter Rail */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <LuxurySegmentedRail
            value={category}
            onChange={(v) => setCategory(v)}
            options={[
              { value: "all", label: isZh ? "全部馆藏" : "All Holdings" },
              { value: "architecture", numeral: "I.", label: isZh ? "建筑空间" : "Architecture" },
              { value: "tailoring", numeral: "II.", label: isZh ? "高定裁艺" : "Tailoring" },
              { value: "objects", numeral: "III.", label: isZh ? "器物雕塑" : "Objects" },
              { value: "monographs", numeral: "IV.", label: isZh ? "限量专著" : "Monographs" },
            ]}
          />
          <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
            {isZh ? `显示 ${filtered.length} / ${CATALOG_ITEMS.length} 件图版` : `SHOWING ${filtered.length} OF ${CATALOG_ITEMS.length} PLATES`}
          </span>
        </div>

        {/* 3-Column Editorial Archive Layout: Issue Index | Collection Grid | Provenance Inspector */}
        <div
          style={{ borderColor: "var(--lux-rule-subtle)" }}
          className="grid grid-cols-1 border-t lg:grid-cols-12"
        >
          {/* Left Rail: Interactive Issue Index */}
          <aside
            style={{ borderColor: "var(--lux-rule-subtle)" }}
            className="min-w-0 border-b py-6 lg:col-span-3 lg:border-r lg:border-b-0 lg:pr-6"
          >
            <div className="mb-4 flex items-center gap-2">
              <LuxuryIcon icon={SlidersHorizontal} size="xs" className="text-[var(--lux-gold-text)]" />
              <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                {isZh ? "刊期索引" : "ISSUE INDEX"}
              </span>
            </div>

            <div
              style={{ borderColor: "var(--lux-rule-faint)" }}
              className="divide-y border-t border-b"
            >
              {ISSUE_INDEX.map((iss) => {
                const active = selectedIssue === iss.id;
                return (
                  <button
                    key={iss.id}
                    type="button"
                    onClick={() => setSelectedIssue(iss.id)}
                    style={{
                      borderColor: "var(--lux-rule-faint)",
                      backgroundColor: active ? "var(--lux-bg-surface)" : "transparent",
                      color: active ? "var(--lux-ink)" : "var(--lux-ink-muted)",
                    }}
                    className="lux-velvet-transition flex w-full cursor-pointer items-center justify-between gap-2 px-3 py-3 text-left text-xs hover:text-[var(--lux-ink)]"
                  >
                    <span className={active ? "font-medium" : ""}>
                      {isZh ? iss.zh : iss.en}
                    </span>
                    {active ? (
                      <span
                        style={{ backgroundColor: "var(--lux-gold)" }}
                        className="h-1.5 w-1.5 shrink-0"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            {/* Private Folio Summary */}
            <div
              style={{
                borderColor: "var(--lux-rule-subtle)",
                backgroundColor: "var(--lux-bg-surface)",
              }}
              className="mt-6 border p-4"
            >
              <div className="lux-smallcaps mb-2 text-[10px] text-[var(--lux-bordeaux-text)]">
                {isZh ? "我的私人收藏夹" : "PRIVATE FOLIO LIST"}
              </div>
              {folioSaved.length === 0 ? (
                <p className="lux-serif-italic text-xs text-[var(--lux-ink-muted)]">
                  {isZh ? "尚未标记馆藏图版。" : "No plates bookmarked yet."}
                </p>
              ) : (
                <ul className="space-y-1.5">
                  {folioSaved.map((savedId) => {
                    const found = CATALOG_ITEMS.find((c) => c.id === savedId);
                    if (!found) return null;
                    return (
                      <li key={savedId}>
                        <button
                          type="button"
                          onClick={() => setActiveId(found.id)}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 text-left text-xs text-[var(--lux-ink-secondary)] hover:text-[var(--lux-ink)]"
                        >
                          <span className="truncate">{isZh ? found.title.zh : found.title.en}</span>
                          <span className="lux-mono shrink-0 text-[10px] text-[var(--lux-gold-text)]">
                            {found.folio}
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          </aside>

          {/* Center Column: Filterable Collection Lookbook Grid */}
          <main
            style={{ borderColor: "var(--lux-rule-subtle)" }}
            className="min-w-0 border-b py-6 lg:col-span-5 lg:border-r lg:border-b-0 lg:px-6"
          >
            {filtered.length === 0 ? (
              <div
                style={{ borderColor: "var(--lux-rule-subtle)" }}
                className="border p-8 text-center"
              >
                <p className="lux-serif-italic text-base text-[var(--lux-ink-muted)]">
                  {isZh ? "当前筛选条件下暂无对应图版。" : "No archival plates match this filter."}
                </p>
                <LuxuryButton
                  size="sm"
                  variant="outline"
                  className="mt-4"
                  onClick={() => {
                    setCategory("all");
                    setSelectedIssue("ALL");
                    setQuery("");
                  }}
                >
                  {isZh ? "重置目录筛选" : "Reset Archive Filter"}
                </LuxuryButton>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                {filtered.map((item) => {
                  const isSelected = activePiece.id === item.id;
                  const isSaved = folioSaved.includes(item.id);
                  return (
                    <article
                      key={item.id}
                      style={{
                        borderColor: isSelected ? "var(--lux-ink)" : "var(--lux-rule-subtle)",
                        backgroundColor: isSelected
                          ? "var(--lux-bg-elevated)"
                          : "transparent",
                      }}
                      className="lux-velvet-transition min-w-0 border p-3.5"
                    >
                      <button
                        type="button"
                        onClick={() => setActiveId(item.id)}
                        className="block w-full cursor-pointer text-left"
                      >
                        <LuxuryEditorialPlate
                          kind={item.plate}
                          aspect="portrait"
                          plateCode={item.folio}
                        />
                        <div className="mt-3 flex items-center justify-between gap-2">
                          <span className="lux-smallcaps text-[10px] text-[var(--lux-gold-text)]">
                            ISSUE {item.issue}
                          </span>
                          <span className="lux-mono text-[10px] text-[var(--lux-ink-muted)]">
                            {item.year}
                          </span>
                        </div>
                        <h2 className="lux-serif mt-1 text-lg leading-[1.25] font-normal text-[var(--lux-ink)]">
                          {isZh ? item.title.zh : item.title.en}
                        </h2>
                        <p className="lux-serif-italic mt-1 text-xs text-[var(--lux-ink-muted)]">
                          {isZh ? item.maison.zh : item.maison.en}
                        </p>
                      </button>

                      <div
                        style={{ borderColor: "var(--lux-rule-faint)" }}
                        className="mt-3 flex items-center justify-between gap-2 border-t pt-2.5"
                      >
                        <span className="lux-mono text-[10px] text-[var(--lux-ink-muted)]">
                          {item.edition}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleSave(item.id)}
                          aria-label={isZh ? "加入收藏夹" : "Bookmark piece"}
                          style={{
                            color: isSaved
                              ? "var(--lux-bordeaux-text)"
                              : "var(--lux-ink-muted)",
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 text-[11px] hover:text-[var(--lux-ink)]"
                        >
                          <LuxuryIcon icon={isSaved ? Check : Bookmark} size="xs" />
                          <span className="lux-smallcaps text-[10px]">
                            {isSaved
                              ? isZh
                                ? "已藏"
                                : "SAVED"
                              : isZh
                                ? "收藏"
                                : "SAVE"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </main>

          {/* Right Column: Museum Provenance & Plate Inspector */}
          <aside className="min-w-0 py-6 lg:col-span-4 lg:pl-6">
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="lux-smallcaps text-[10px] text-[var(--lux-bordeaux-text)]">
                {isZh ? "馆藏出处详情" : "PROVENANCE SPECIMEN"}
              </span>
              <span className="lux-mono text-[11px] text-[var(--lux-ink-muted)]">
                {activePiece.folio}
              </span>
            </div>

            <LuxuryEditorialPlate
              kind={activePiece.plate}
              aspect="landscape"
              plateCode={activePiece.edition}
              className="mb-5"
            />

            <h2 className="lux-serif text-2xl leading-[1.2] font-normal text-[var(--lux-ink)]">
              {isZh ? activePiece.title.zh : activePiece.title.en}
            </h2>
            <p className="lux-serif-italic mt-1 text-sm text-[var(--lux-ink-muted)]">
              {isZh ? activePiece.maison.zh : activePiece.maison.en}
            </p>

            <dl
              style={{ borderColor: "var(--lux-rule-subtle)" }}
              className="mt-5 divide-y border-t border-b text-xs"
            >
              {[
                {
                  k: isZh ? "材质工艺" : "MEDIUM",
                  v: isZh ? activePiece.material.zh : activePiece.material.en,
                },
                {
                  k: isZh ? "实测尺幅" : "DIMENSIONS",
                  v: activePiece.dimensions,
                },
                {
                  k: isZh ? "收录辑次" : "ISSUE FOLIO",
                  v: `Vol. ${activePiece.issue} · ${activePiece.year}`,
                },
                {
                  k: isZh ? "版次印记" : "EDITION",
                  v: activePiece.edition,
                },
              ].map((row) => (
                <div
                  key={row.k}
                  style={{ borderColor: "var(--lux-rule-faint)" }}
                  className="flex items-baseline justify-between gap-3 py-2.5"
                >
                  <dt className="lux-smallcaps shrink-0 text-[10px] text-[var(--lux-ink-muted)]">
                    {row.k}
                  </dt>
                  <dd className="min-w-0 text-right text-[var(--lux-ink)]">{row.v}</dd>
                </div>
              ))}
            </dl>

            <p className="mt-5 text-sm leading-[1.85] text-[var(--lux-ink-secondary)]">
              {isZh ? activePiece.provenance.zh : activePiece.provenance.en}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <LuxuryButton
                variant={folioSaved.includes(activePiece.id) ? "bordeaux" : "obsidian"}
                size="sm"
                onClick={() => toggleSave(activePiece.id)}
              >
                <LuxuryIcon
                  icon={folioSaved.includes(activePiece.id) ? Check : Bookmark}
                  size="xs"
                />
                <span>
                  {folioSaved.includes(activePiece.id)
                    ? isZh
                      ? "已收录至私人收藏夹"
                      : "In Private Folio"
                    : isZh
                      ? "收入私人收藏夹"
                      : "Add to Private Folio"}
                </span>
              </LuxuryButton>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
