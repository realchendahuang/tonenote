import {
  Check,
  Compass,
  Flame,
  Grid3x3,
  Layers,
  Plus,
  RotateCcw,
  Ruler,
  Search,
  Sparkles,
  X,
} from "lucide-react";
import * as React from "react";
import {
  GeoArchCard,
  GeoBadge,
  GeoButton,
  GeoIcon,
  GeoInput,
  GeoKhatamBorder,
  GeoTabs,
  GeoTessellationCanvas,
  GeoToggle,
  type GeoArchStyle,
  type GeoFoldOrder,
  type GeoGlazePalette,
  type GeoLocale,
} from "../primitives";

interface TilePatternEntry {
  id: string;
  catalogCode: string;
  folds: GeoFoldOrder;
  glaze: GeoGlazePalette;
  arch: GeoArchStyle;
  tesseraePerSqm: number;
  groutMm: string;
  firingTemp: string;
  title: { zh: string; en: string };
  origin: { zh: string; en: string };
  constructionNote: { zh: string; en: string };
}

const PATTERN_ARCHIVE: TilePatternEntry[] = [
  {
    id: "pat-01",
    catalogCode: "QSR-08-A",
    folds: 8,
    glaze: "lapis",
    arch: "ogee",
    tesseraePerSqm: 64,
    groutMm: "1.5mm",
    firingTemp: "1040°C",
    title: { zh: "纳斯里德八芒青金星盘", en: "Nasrid 8-Fold Cobalt Khatam" },
    origin: { zh: "格拉纳达 · 桃金娘庭院", en: "Granada · Courtyard of Myrtles" },
    constructionNote: {
      zh: "双正方形 45° 旋转互锁，外缘延伸十字翼瓣，适合大面积回廊墙裙连续铺贴。",
      en: "Dual 45°-rotated squares linked by cross-arms; ideal for continuous courtyard dado walls.",
    },
  },
  {
    id: "pat-02",
    catalogCode: "QSR-10-B",
    folds: 10,
    glaze: "turquoise",
    arch: "horseshoe",
    title: { zh: "布伊纳尼亚十瓣松石星纹", en: "Bou Inania 10-Fold Turquoise Girih" },
    origin: { zh: "非斯 · 经学院喷泉廊", en: "Fez · Madrasa Fountain Arcade" },
    tesseraePerSqm: 96,
    groutMm: "1.2mm",
    firingTemp: "1015°C",
    constructionNote: {
      zh: "36° 黄金比例十等分星盘，五边形花瓣紧密咬合，松石铜釉与锡白编带形成澄澈反差。",
      en: "36° golden-ratio decagonal star locked by pentagonal petals in alkaline copper turquoise.",
    },
  },
  {
    id: "pat-03",
    catalogCode: "QSR-12-C",
    folds: 12,
    glaze: "brass",
    arch: "pointed",
    title: { zh: "科尔多瓦十二芒鎏金星穹", en: "Cordoba 12-Fold Brass Rosette" },
    origin: { zh: "科尔多瓦 · 拱顶藻井拓片", en: "Cordoba · Ribbed Vault Medallion" },
    tesseraePerSqm: 128,
    groutMm: "1.0mm",
    firingTemp: "980°C",
    constructionNote: {
      zh: "30° 十二瓣放射结构，二次还原烧制黄铜虹彩釉片，呈献典籍扉页般的精密层次。",
      en: "30° twelve-fold radial star finished in second-fire brass lustre for vaulted alcoves.",
    },
  },
  {
    id: "pat-04",
    catalogCode: "QSR-06-D",
    folds: 6,
    glaze: "alhambra",
    arch: "pointed",
    title: { zh: "六瓣雪花石膏蜂巢镶嵌", en: "Alabaster 6-Fold Hexagonal Lattice" },
    origin: { zh: "塞维利亚 · 日光回廊窗格", en: "Seville · Sunlit Cloister Screen" },
    tesseraePerSqm: 48,
    groutMm: "2.0mm",
    firingTemp: "1030°C",
    constructionNote: {
      zh: "60° 等边三角网格演化六瓣星纹，大面积锡白留白配合青金细点，适合通透明亮的建筑立面。",
      en: "60° triangular grid generating open alabaster spacing punctuated by royal cobalt nodes.",
    },
  },
  {
    id: "pat-05",
    catalogCode: "QSR-08-E",
    folds: 8,
    glaze: "turquoise",
    arch: "horseshoe",
    title: { zh: "海风庭院八芒松石花砖", en: "Coastal Courtyard 8-Fold Turquoise" },
    origin: { zh: "丹吉尔 · 临海露台壁龛", en: "Tangier · Sea-Terrace Alcove" },
    tesseraePerSqm: 68,
    groutMm: "1.5mm",
    firingTemp: "1020°C",
    constructionNote: {
      zh: "在经典八芒星外叠加双层松石菱片，耐盐雾风化，适合户外喷泉与敞廊立柱。",
      en: "Layered turquoise lozenges over an 8-point core; frost- and salt-resistant for outdoor arcades.",
    },
  },
  {
    id: "pat-06",
    catalogCode: "QSR-12-F",
    folds: 12,
    glaze: "lapis",
    arch: "ogee",
    title: { zh: "夜穹十二瓣天际青金星盘", en: "Nocturne 12-Fold Celestial Lapis" },
    origin: { zh: "撒马尔罕 · 天文台立面 study", en: "Samarkand · Observatory Portal" },
    tesseraePerSqm: 132,
    groutMm: "1.0mm",
    firingTemp: "1055°C",
    constructionNote: {
      zh: "高饱和钴蓝釉与松石星眼在夜色灯光下呈现星图般的纵深秩序。",
      en: "High-cobalt glaze paired with turquoise star eyes evoking astronomical dome tilework.",
    },
  },
];

export default function IslamicGeometricWorkspace({ locale = "zh" }: { locale?: GeoLocale }) {
  const isZh = locale === "zh";

  const [query, setQuery] = React.useState("");
  const [foldFilter, setFoldFilter] = React.useState<"all" | "6" | "8" | "10" | "12">("all");
  const [glazeFilter, setGlazeFilter] = React.useState<"all" | GeoGlazePalette>("all");
  const [showCompass, setShowCompass] = React.useState(true);
  const [focusedId, setFocusedId] = React.useState<string>("pat-01");
  const [cutListIds, setCutListIds] = React.useState<string[]>(["pat-01", "pat-02"]);
  const [orderDispatched, setOrderDispatched] = React.useState(false);

  const visiblePatterns = PATTERN_ARCHIVE.filter((p) => {
    if (foldFilter !== "all" && String(p.folds) !== foldFilter) return false;
    if (glazeFilter !== "all" && p.glaze !== glazeFilter) return false;
    const q = query.trim().toLowerCase();
    if (q) {
      const hay =
        `${p.catalogCode} ${p.title.zh} ${p.title.en} ${p.origin.zh} ${p.origin.en} ${p.glaze}`.toLowerCase();
      return hay.includes(q);
    }
    return true;
  });

  const focusedPattern =
    PATTERN_ARCHIVE.find((p) => p.id === focusedId) ?? visiblePatterns[0] ?? PATTERN_ARCHIVE[0];

  const isInCutList = cutListIds.includes(focusedPattern.id);

  const totalTesserae = cutListIds.reduce((sum, id) => {
    const found = PATTERN_ARCHIVE.find((item) => item.id === id);
    return sum + (found ? found.tesseraePerSqm : 0);
  }, 0);

  const toggleCutList = (id: string) => {
    setOrderDispatched(false);
    setCutListIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetAllFilters = () => {
    setQuery("");
    setFoldFilter("all");
    setGlazeFilter("all");
  };

  return (
    <div className="geo-root min-h-full w-full overflow-x-hidden">
      <GeoKhatamBorder variant="frieze" />

      <div className="mx-auto max-w-[1260px] px-4 py-8 sm:px-8 sm:py-10">
        {/* Top Archive Workbench Header */}
        <header className="mb-7">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <GeoBadge tone="cobalt">
                  <GeoIcon icon={Grid3x3} size="xs" />
                  <span>{isZh ? "星纹母版档案台 · QASR" : "TESSERA PATTERN ARCHIVE"}</span>
                </GeoBadge>
                <GeoBadge tone="gold">
                  <GeoIcon icon={Layers} size="xs" />
                  <span>
                    {isZh
                      ? `切料单已选：${cutListIds.length} 组`
                      : `CUT SHEET: ${cutListIds.length} MOTIFS`}
                  </span>
                </GeoBadge>
              </div>
              <h1 className="geo-display mt-2 text-2xl font-bold text-[var(--geo-ink)] sm:text-3xl">
                {isZh
                  ? "泽利吉星纹母版检索与庭院切料台"
                  : "Zellige Motif Library & Courtyard Cut-Sheet Bench"}
              </h1>
            </div>

            <div className="inline-flex items-center gap-2.5">
              <span className="geo-mono text-[10px] uppercase text-[var(--geo-ink-muted)]">
                {isZh ? "圆规构造线" : "COMPASS OVERLAY"}
              </span>
              <GeoToggle
                checked={showCompass}
                onChange={setShowCompass}
                ariaLabel={isZh ? "切换星纹圆规辅助线" : "Toggle compass construction lines"}
              />
            </div>
          </div>

          {/* Search & Multi-Axis Filter Bar */}
          <div
            style={{
              borderColor: "var(--geo-rule-strong)",
              backgroundColor: "var(--geo-bg-surface)",
              borderRadius: "var(--geo-radius-tile)",
            }}
            className="grid grid-cols-1 gap-3 border p-4 lg:grid-cols-12 lg:items-end"
          >
            <div className="min-w-0 lg:col-span-4">
              <GeoInput
                label={isZh ? "检索纹样编号、产地或名称" : "SEARCH CATALOG, ORIGIN OR MOTIF"}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={
                  isZh ? "如：格拉纳达 / QSR-10 / 松石..." : "e.g. Granada, QSR-10, turquoise..."
                }
              />
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="geo-mono mb-1.5 text-[10px] font-semibold tracking-[0.11em] uppercase text-[var(--geo-ink-muted)]">
                {isZh ? "对称阶数筛选" : "SYMMETRY FOLD"}
              </div>
              <GeoTabs
                value={foldFilter}
                onChange={setFoldFilter}
                options={[
                  { value: "all", label: isZh ? "全部" : "All" },
                  { value: "6", label: "6" },
                  { value: "8", label: "8" },
                  { value: "10", label: "10" },
                  { value: "12", label: "12" },
                ]}
              />
            </div>

            <div className="min-w-0 lg:col-span-4">
              <div className="geo-mono mb-1.5 text-[10px] font-semibold tracking-[0.11em] uppercase text-[var(--geo-ink-muted)]">
                {isZh ? "釉系配方筛选" : "CERAMIC GLAZE"}
              </div>
              <GeoTabs
                value={glazeFilter}
                onChange={setGlazeFilter}
                options={[
                  { value: "all", label: isZh ? "全釉" : "All" },
                  { value: "lapis", label: isZh ? "青金" : "Lapis" },
                  { value: "turquoise", label: isZh ? "松石" : "Turquoise" },
                  { value: "brass", label: isZh ? "黄铜" : "Brass" },
                ]}
              />
            </div>
          </div>
        </header>

        {/* Main 12-Col Workbench: Left Pattern Grid (7) + Right Inspector & Cut List (5) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
          {/* Pattern Grid */}
          <div className="min-w-0 lg:col-span-7">
            {visiblePatterns.length === 0 ? (
              <div
                style={{
                  borderColor: "var(--geo-gold)",
                  backgroundColor: "var(--geo-bg-surface)",
                  borderRadius: "var(--geo-radius-tile)",
                }}
                className="border p-8 text-center"
              >
                <div className="mx-auto mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[var(--geo-gold)] bg-[var(--geo-gold-soft)] text-[var(--geo-gold-text)]">
                  <GeoIcon icon={Search} size="md" />
                </div>
                <h2 className="geo-display text-lg font-bold text-[var(--geo-ink)]">
                  {isZh ? "未找到匹配的泽利吉星纹母版" : "No Matching Zellige Motifs Found"}
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[var(--geo-ink-muted)]">
                  {isZh
                    ? "当前对称阶数、釉料配方与检索词组合暂无归档拓本。请重置筛选条件以浏览全部 6 组工坊母版。"
                    : "No archived plate matches this combination of fold order, glaze recipe, and search query. Reset filters to restore all 6 studio motifs."}
                </p>
                <div className="mt-5 flex justify-center">
                  <GeoButton size="sm" variant="cobalt" onClick={resetAllFilters}>
                    <GeoIcon icon={RotateCcw} size="xs" />
                    <span>
                      {isZh ? "重置全部筛选并恢复档案" : "Reset All Filters & Restore Archive"}
                    </span>
                  </GeoButton>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {visiblePatterns.map((pat) => {
                  const selected = cutListIds.includes(pat.id);
                  const active = focusedPattern.id === pat.id;
                  return (
                    <article
                      key={pat.id}
                      style={{
                        borderColor: active ? "var(--geo-cobalt)" : "var(--geo-rule-strong)",
                        backgroundColor: "var(--geo-bg-elevated)",
                        borderRadius: "var(--geo-radius-tile)",
                      }}
                      className="geo-transition flex min-w-0 flex-col border p-4"
                    >
                      <div className="mb-2.5 flex items-center justify-between gap-2">
                        <span className="geo-mono text-[10px] font-bold text-[var(--geo-cobalt-text)]">
                          {pat.catalogCode}
                        </span>
                        <GeoBadge tone={selected ? "turquoise" : "muted"}>
                          <span>{pat.folds}-FOLD</span>
                        </GeoBadge>
                      </div>

                      <button
                        type="button"
                        onClick={() => setFocusedId(pat.id)}
                        className="block w-full cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
                      >
                        <GeoTessellationCanvas
                          folds={pat.folds}
                          glaze={pat.glaze}
                          showCompass={showCompass}
                        />
                      </button>

                      <h3 className="geo-display mt-3 truncate text-sm font-bold text-[var(--geo-ink)]">
                        {isZh ? pat.title.zh : pat.title.en}
                      </h3>
                      <p className="mt-0.5 truncate text-xs text-[var(--geo-ink-muted)]">
                        {isZh ? pat.origin.zh : pat.origin.en}
                      </p>

                      <div
                        style={{ borderColor: "var(--geo-rule)" }}
                        className="mt-3 flex items-center justify-between gap-2 border-t pt-3"
                      >
                        <span className="geo-mono text-[10px] text-[var(--geo-gold-text)]">
                          {pat.tesseraePerSqm} PCS/M² · {pat.firingTemp}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleCutList(pat.id)}
                          style={{
                            color: selected
                              ? "var(--geo-turquoise-text)"
                              : "var(--geo-cobalt-text)",
                          }}
                          className="geo-mono inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--geo-cobalt)]"
                        >
                          <GeoIcon icon={selected ? Check : Plus} size="xs" />
                          <span>
                            {selected ? (isZh ? "已入料单" : "ADDED") : isZh ? "加入料单" : "ADD"}
                          </span>
                        </button>
                      </div>
                    </article>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Inspector Drawer & Courtyard Cut Sheet (5 cols) */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <GeoArchCard
              arch={focusedPattern.arch}
              title={isZh ? focusedPattern.title.zh : focusedPattern.title.en}
              subtitle={`${focusedPattern.catalogCode} · ${isZh ? focusedPattern.origin.zh : focusedPattern.origin.en}`}
              badge={
                <GeoBadge tone="gold">
                  <span>{focusedPattern.folds}-FOLD</span>
                </GeoBadge>
              }
            >
              <div className="mx-auto max-w-[260px]">
                <GeoTessellationCanvas
                  folds={focusedPattern.folds}
                  glaze={focusedPattern.glaze}
                  repeat={2}
                  showCompass={showCompass}
                />
              </div>

              <div
                style={{
                  borderColor: "var(--geo-rule)",
                  backgroundColor: "var(--geo-bg-surface)",
                }}
                className="mt-4 grid grid-cols-2 gap-2.5 rounded-[4px] border p-3 sm:grid-cols-4"
              >
                {[
                  {
                    k: isZh ? "分度角" : "ANGLE",
                    v: `${(360 / focusedPattern.folds).toFixed(0)}°`,
                  },
                  { k: isZh ? "切砖量" : "TILES/M²", v: String(focusedPattern.tesseraePerSqm) },
                  { k: isZh ? "灰缝宽" : "GROUT", v: focusedPattern.groutMm },
                  { k: isZh ? "窑温" : "KILN", v: focusedPattern.firingTemp },
                ].map((stat) => (
                  <div key={stat.k} className="min-w-0">
                    <div className="geo-mono text-[9px] uppercase text-[var(--geo-ink-muted)]">
                      {stat.k}
                    </div>
                    <div className="geo-mono mt-0.5 text-xs font-bold text-[var(--geo-ink)]">
                      {stat.v}
                    </div>
                  </div>
                ))}
              </div>

              <p className="mt-3 text-xs leading-relaxed text-[var(--geo-ink-secondary)]">
                {isZh ? focusedPattern.constructionNote.zh : focusedPattern.constructionNote.en}
              </p>

              <div className="mt-4">
                <GeoButton
                  size="sm"
                  variant={isInCutList ? "turquoise" : "cobalt"}
                  className="w-full"
                  onClick={() => toggleCutList(focusedPattern.id)}
                >
                  <GeoIcon icon={isInCutList ? X : Plus} size="xs" />
                  <span>
                    {isInCutList
                      ? isZh
                        ? "从庭院切料单移除此母版"
                        : "Remove Motif from Cut Sheet"
                      : isZh
                        ? "将此星纹母版加入切料单"
                        : "Add Motif to Courtyard Cut Sheet"}
                  </span>
                </GeoButton>
              </div>
            </GeoArchCard>

            {/* Bill of Materials / Courtyard Cut Sheet */}
            <div
              style={{
                borderColor: "var(--geo-rule-strong)",
                backgroundColor: "var(--geo-bg-surface)",
                borderRadius: "var(--geo-radius-tile)",
              }}
              className="border p-5"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="geo-mono inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--geo-ink)]">
                  <GeoIcon icon={Ruler} size="xs" className="text-[var(--geo-gold-text)]" />
                  <span>{isZh ? "庭院铺贴切料清单" : "COURTYARD TILE CUT SHEET"}</span>
                </span>
                <span className="geo-mono text-xs font-semibold text-[var(--geo-cobalt-text)]">
                  {totalTesserae} {isZh ? "片/m²" : "PCS/M²"}
                </span>
              </div>

              {cutListIds.length === 0 ? (
                <p className="py-3 text-xs text-[var(--geo-ink-muted)]">
                  {isZh
                    ? "切料清单为空，请从左侧星纹档案中点选母版。"
                    : "Cut sheet is empty. Select motifs from the archive to calculate clay pieces."}
                </p>
              ) : (
                <div className="mb-4 flex flex-wrap gap-1.5">
                  {cutListIds.map((cid) => {
                    const entry = PATTERN_ARCHIVE.find((p) => p.id === cid);
                    if (!entry) return null;
                    return (
                      <button
                        key={cid}
                        type="button"
                        onClick={() => setFocusedId(entry.id)}
                        style={{
                          borderColor: "var(--geo-turquoise)",
                          backgroundColor: "var(--geo-turquoise-soft)",
                          color: "var(--geo-turquoise-text)",
                        }}
                        className="geo-mono inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] border px-2 py-1 text-[11px] font-semibold"
                      >
                        <GeoIcon icon={Compass} size="xs" />
                        <span>{entry.catalogCode}</span>
                      </button>
                    );
                  })}
                </div>
              )}

              <GeoButton
                variant={orderDispatched ? "turquoise" : "gold"}
                size="sm"
                className="w-full"
                disabled={cutListIds.length === 0}
                onClick={() => setOrderDispatched(true)}
              >
                <GeoIcon icon={orderDispatched ? Check : Sparkles} size="xs" />
                <span>
                  {orderDispatched
                    ? isZh
                      ? `已下发 ${cutListIds.length} 组母版至 4 号窑切砖车间`
                      : `Dispatched ${cutListIds.length} Motifs to Kiln 04`
                    : isZh
                      ? `提交 ${cutListIds.length} 组切料单至烧制工坊`
                      : `Send ${cutListIds.length} Motifs to Ceramic Kiln`}
                </span>
              </GeoButton>

              <div className="geo-mono mt-3 flex items-center justify-between text-[10px] text-[var(--geo-ink-muted)]">
                <span className="inline-flex items-center gap-1">
                  <GeoIcon icon={Flame} size="xs" />
                  <span>{isZh ? "预估窑期：6 日" : "EST. FIRING: 6 DAYS"}</span>
                </span>
                <span>{isZh ? "手工斧切 · 1.5mm 细缝" : "HAND-CHISELED · 1.5MM"}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
