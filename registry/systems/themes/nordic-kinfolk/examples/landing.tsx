import { ArrowRight, BookOpen, Check, Compass, Feather, Layers, Leaf, Sun } from "lucide-react";
import * as React from "react";
import {
  NrdBadge,
  NrdButton,
  NrdDivider,
  NrdEditorialPlate,
  NrdEmblem,
  NrdIcon,
  type NrdLocale,
  type NrdPlateVariant,
} from "../primitives";

interface SeasonalObject {
  id: string;
  code: string;
  material: "clay" | "linen" | "birch";
  plate: NrdPlateVariant;
  price: string;
  dimensions: string;
  name: { zh: string; en: string };
  origin: { zh: string; en: string };
  note: { zh: string; en: string };
}

const SEASONAL_OBJECTS: SeasonalObject[] = [
  {
    id: "obj-01",
    code: "OBJ · 014",
    material: "clay",
    plate: "vessel",
    price: "DKK 680",
    dimensions: "Ø 165 × H 210 mm",
    name: { zh: "未施釉铁斑素陶宽口瓶", en: "Unglazed Speckled Stoneware Vessel" },
    origin: { zh: "博恩霍尔姆窑口 · 手拉坯", en: "Bornholm Kiln · Wheel-Thrown" },
    note: {
      zh: "保留原矿铁点与微哑手感，适合插置一枝秋日枯苇或单支桉树叶。",
      en: "Raw iron-flecked clay fired at 1240°C, shaped for a single autumn reed or eucalyptus stem.",
    },
  },
  {
    id: "obj-02",
    code: "OBJ · 019",
    material: "linen",
    plate: "loom",
    price: "DKK 520",
    dimensions: "145 × 240 cm · 215 gsm",
    name: { zh: "雨洗原色亚麻餐桌布", en: "Rain-Washed Raw Flax Table Cloth" },
    origin: { zh: "哥本哈根织坊 · 经纬平织", en: "Copenhagen Loom · Plain Weave" },
    note: {
      zh: "未经漂白的燕麦纤维保留自然褶皱，无需熨烫即可垂坠于木桌边缘。",
      en: "Unbleached oat-linen flax woven to drape effortlessly across birch timber without ironing.",
    },
  },
  {
    id: "obj-03",
    code: "OBJ · 023",
    material: "birch",
    plate: "window",
    price: "DKK 1,240",
    dimensions: "W 420 × D 280 mm",
    name: { zh: "熏桦木低矮窗台茶盘", en: "Smoked Birch Low Sill Tea Tray" },
    origin: { zh: "奥胡斯木工坊 · 榫卯接角", en: "Aarhus Woodshop · Mitered Joinery" },
    note: {
      zh: "以天然蜂蜡薄涂封护，盛放两只手工茶杯与晨间翻开的口袋书。",
      en: "Finished in raw beeswax, proportioned to hold two stoneware cups and an open paperback.",
    },
  },
];

interface EditorialStory {
  no: string;
  readTime: { zh: string; en: string };
  section: { zh: string; en: string };
  title: { zh: string; en: string };
  excerpt: { zh: string; en: string };
}

const STORIES: EditorialStory[] = [
  {
    no: "I.",
    readTime: { zh: "阅读 7 分钟", en: "7 MIN READ" },
    section: { zh: "建筑与光", en: "ARCHITECTURE" },
    title: {
      zh: "十一月的北向窗：在漫长低照度里重拾室内秩序",
      en: "North-Facing Windows in November: Designing for Low Light",
    },
    excerpt: {
      zh: "当白昼缩短至七小时，白灰墙面、原木地板与一杯温热黑麦茶如何共同柔化漫长冬日。",
      en: "When daylight contracts to seven hours, lime-washed walls and raw timber hold warmth long after dusk.",
    },
  },
  {
    no: "II.",
    readTime: { zh: "阅读 5 分钟", en: "5 MIN READ" },
    section: { zh: "器物工艺", en: "CRAFT" },
    title: {
      zh: "泥土的记忆：走访三座坚持柴烧的北欧海岛陶坊",
      en: "Memory of Clay: Inside Three Coastal Island Kilns",
    },
    excerpt: {
      zh: "没有模具与工业釉料，只有潮汐砂土、手腕转速与七十二小时静默降温。",
      en: "No plaster molds or synthetic glazes—only tidal clay, slow wheel turning, and three days of cooling.",
    },
  },
  {
    no: "III.",
    readTime: { zh: "阅读 6 分钟", en: "6 MIN READ" },
    section: { zh: "餐桌物候", en: "GATHERING" },
    title: {
      zh: "六人静谧晚餐：烤根茎蔬菜、燕麦酸种与烛火",
      en: "A Quiet Table for Six: Roasted Roots, Oat Sourdough & Tallow",
    },
    excerpt: {
      zh: "摒弃繁复摆盘，让粗陶大碗与手写亚麻餐卡成为秋末聚会的唯一装饰。",
      en: "Setting aside formality so shared stoneware bowls and handwritten linen cards carry the evening.",
    },
  },
];

export default function NordicKinfolkLanding({ locale = "zh" }: { locale?: NrdLocale }) {
  const isZh = locale === "zh";
  const [materialFilter, setMaterialFilter] = React.useState<"all" | "clay" | "linen" | "birch">(
    "all"
  );
  const [savedIds, setSavedIds] = React.useState<string[]>(["obj-01"]);

  const visibleObjects =
    materialFilter === "all"
      ? SEASONAL_OBJECTS
      : SEASONAL_OBJECTS.filter((item) => item.material === materialFilter);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="nrd-root nrd-linen-weave min-h-full w-full overflow-x-hidden">
      {/* Top Architectural Masthead */}
      <header
        style={{ borderColor: "var(--nrd-rule)" }}
        className="border-b px-5 py-5 sm:px-10 lg:px-14"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <NrdEmblem className="h-7 w-7 text-[var(--nrd-ink)]" />
            <div className="min-w-0">
              <div className="nrd-serif text-xl leading-none font-medium tracking-[0.02em] text-[var(--nrd-ink)]">
                {isZh ? "峡湾素舍 · Fjord & Linen" : "Fjord & Linen"}
              </div>
              <div className="nrd-mono mt-1 text-[10px] tracking-[0.18em] text-[var(--nrd-ink-muted)] uppercase">
                {isZh ? "慢生活季刊 · 哥本哈根" : "SLOW-LIVING QUARTERLY · COPENHAGEN"}
              </div>
            </div>
          </div>

          <nav
            aria-label={isZh ? "刊物导航" : "Editorial navigation"}
            className="flex flex-wrap items-center gap-5 text-xs tracking-[0.12em] text-[var(--nrd-ink-secondary)] uppercase"
          >
            <span className="nrd-mono text-[var(--nrd-clay-text)]">
              {isZh ? "第 14 期" : "ISSUE 14"}
            </span>
            <span>{isZh ? "物候长文" : "JOURNAL"}</span>
            <span>{isZh ? "器物目录" : "OBJECTS"}</span>
            <NrdBadge tone="sage">
              {isZh ? `已收藏 ${savedIds.length}` : `SAVED ${savedIds.length}`}
            </NrdBadge>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-16 px-5 py-12 sm:px-10 sm:py-16 lg:px-14">
        {/* Hero Spread */}
        <section className="nrd-linen-settle grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          <div className="min-w-0 space-y-6 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-3">
              <NrdBadge tone="clay">
                {isZh ? "秋季特辑 · NO. 14" : "AUTUMN FOLIO · NO. 14"}
              </NrdBadge>
              <span className="nrd-mono text-[11px] tracking-[0.14em] text-[var(--nrd-ink-muted)]">
                55.6761° N · 12.5683° E
              </span>
            </div>

            <h1 className="nrd-serif text-4xl leading-[1.08] font-normal text-[var(--nrd-ink)] sm:text-5xl lg:text-[54px]">
              {isZh ? (
                <>
                  留白之处，
                  <span className="text-[var(--nrd-clay-text)] italic">器物与晨光</span>
                  自然落定。
                </>
              ) : (
                <>
                  Where quiet space holds{" "}
                  <span className="text-[var(--nrd-clay-text)] italic">linen &amp; daylight</span>.
                </>
              )}
            </h1>

            <p className="max-w-xl text-sm leading-[1.85] text-[var(--nrd-ink-secondary)] sm:text-[15px]">
              {isZh
                ? "《峡湾素舍》第十四期探访北欧沿海陶坊、原色亚麻织机与冬季北向居所，以极简建筑版式记录缓慢而有分寸的日常。"
                : "Issue 14 visits coastal stoneware kilns, unbleached linen workshops, and north-facing timber homes—archiving unhurried domestic rituals across warm oat paper."}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <NrdButton variant="primary" size="lg">
                <NrdIcon icon={BookOpen} size="sm" />
                <span>{isZh ? "阅读本期封面文章" : "Read Cover Essay"}</span>
                <NrdIcon icon={ArrowRight} size="xs" />
              </NrdButton>
              <NrdButton variant="outline" size="lg">
                <NrdIcon icon={Compass} size="sm" />
                <span>{isZh ? "浏览秋季器物" : "Explore Objects"}</span>
              </NrdButton>
            </div>

            <div
              style={{ borderColor: "var(--nrd-rule)" }}
              className="grid grid-cols-3 gap-4 border-t pt-6"
            >
              <div className="min-w-0">
                <div className="nrd-serif text-2xl text-[var(--nrd-ink)]">168</div>
                <div className="nrd-mono mt-0.5 text-[10px] tracking-[0.12em] text-[var(--nrd-ink-muted)] uppercase">
                  {isZh ? "无涂布棉纸页" : "UNCOATED PAGES"}
                </div>
              </div>
              <div className="min-w-0">
                <div className="nrd-serif text-2xl text-[var(--nrd-ink)]">12</div>
                <div className="nrd-mono mt-0.5 text-[10px] tracking-[0.12em] text-[var(--nrd-ink-muted)] uppercase">
                  {isZh ? "独立手工作坊" : "ATELIERS VISITED"}
                </div>
              </div>
              <div className="min-w-0">
                <div className="nrd-serif text-2xl text-[var(--nrd-ink)]">4×</div>
                <div className="nrd-mono mt-0.5 text-[10px] tracking-[0.12em] text-[var(--nrd-ink-muted)] uppercase">
                  {isZh ? "四季准时印行" : "SEASONAL EDITIONS"}
                </div>
              </div>
            </div>
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-6">
            <NrdEditorialPlate
              variant="vessel"
              caption={
                isZh
                  ? "封面静物 · 博恩霍尔姆未施釉素陶与冬日北窗斜影"
                  : "Cover Study · Bornholm stoneware under north window light"
              }
              indexCode="FIG. 01 · AUTUMN"
            />
            <div className="grid grid-cols-2 gap-4">
              <NrdEditorialPlate
                variant="fjord"
                caption={isZh ? "西峡湾低雾" : "West Fjord Mist"}
                indexCode="FIG. 02"
              />
              <NrdEditorialPlate
                variant="window"
                caption={isZh ? "午后桦木桌" : "Birch Sill Noon"}
                indexCode="FIG. 03"
              />
            </div>
          </div>
        </section>

        <NrdDivider
          label={isZh ? "本期长文索引 · TABLE OF CONTENTS" : "ISSUE 14 · TABLE OF CONTENTS"}
        />

        {/* Editorial Story Index */}
        <section className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="nrd-mono text-[11px] tracking-[0.18em] text-[var(--nrd-sage-text)] uppercase">
                {isZh ? "深度慢读" : "SELECTED ESSAYS"}
              </span>
              <h2 className="nrd-serif text-3xl font-normal text-[var(--nrd-ink)] sm:text-4xl">
                {isZh ? "三篇关于光、土与餐桌的秋日手记" : "Three Notes on Light, Clay & Table"}
              </h2>
            </div>
            <span className="nrd-mono text-xs text-[var(--nrd-ink-muted)]">
              {isZh ? "双语纸本同步收录" : "PRINTED IN EN / ZH"}
            </span>
          </div>

          <div
            style={{ borderColor: "var(--nrd-rule)" }}
            className="grid grid-cols-1 divide-y border-y lg:grid-cols-3 lg:divide-x lg:divide-y-0"
          >
            {STORIES.map((story) => (
              <article
                key={story.no}
                style={{ borderColor: "var(--nrd-rule)" }}
                className="flex min-w-0 flex-col justify-between gap-5 py-7 lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="nrd-serif text-xl text-[var(--nrd-clay-text)] italic">
                      {story.no}
                    </span>
                    <span className="nrd-mono text-[10px] tracking-[0.15em] text-[var(--nrd-ink-muted)] uppercase">
                      {story.section[locale]} · {story.readTime[locale]}
                    </span>
                  </div>
                  <h3 className="nrd-serif text-2xl leading-snug font-normal text-[var(--nrd-ink)]">
                    {story.title[locale]}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--nrd-ink-secondary)]">
                    {story.excerpt[locale]}
                  </p>
                </div>
                <div className="nrd-mono inline-flex items-center gap-1.5 text-[11px] tracking-[0.12em] text-[var(--nrd-slate-text)] uppercase">
                  <NrdIcon icon={Feather} size="xs" />
                  <span>{isZh ? "展开全文" : "CONTINUE READING"}</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Tactile Homewares Object Archive */}
        <section className="space-y-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="space-y-1">
              <span className="nrd-mono text-[11px] tracking-[0.18em] text-[var(--nrd-clay-text)] uppercase">
                {isZh ? "峡湾器物选集" : "QUIET HOMEWARES ARCHIVE"}
              </span>
              <h2 className="nrd-serif text-3xl font-normal text-[var(--nrd-ink)] sm:text-4xl">
                {isZh ? "按天然材质筛选季节陈列" : "Curated Objects by Natural Material"}
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {(
                [
                  { id: "all", label: isZh ? "全部" : "All" },
                  { id: "clay", label: isZh ? "素陶" : "Raw Clay" },
                  { id: "linen", label: isZh ? "原麻" : "Oat Linen" },
                  { id: "birch", label: isZh ? "熏桦" : "Smoked Birch" },
                ] as const
              ).map((chip) => {
                const active = materialFilter === chip.id;
                return (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setMaterialFilter(chip.id)}
                    style={{
                      backgroundColor: active ? "var(--nrd-slate)" : "var(--nrd-bg-elevated)",
                      color: active ? "var(--nrd-on-slate)" : "var(--nrd-ink-secondary)",
                      borderColor: active ? "var(--nrd-slate)" : "var(--nrd-rule)",
                      borderRadius: "var(--nrd-radius-sm)",
                    }}
                    className="nrd-transition nrd-mono border px-3 py-1.5 text-[11px] tracking-[0.1em] uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrd-focus)]"
                  >
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {visibleObjects.map((item) => {
              const saved = savedIds.includes(item.id);
              return (
                <div
                  key={item.id}
                  style={{
                    backgroundColor: "var(--nrd-bg-elevated)",
                    borderColor: "var(--nrd-rule)",
                    borderRadius: "var(--nrd-radius-sm)",
                  }}
                  className="flex min-w-0 flex-col justify-between border p-5"
                >
                  <div className="space-y-4">
                    <NrdEditorialPlate variant={item.plate} indexCode={item.code} />
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="nrd-mono text-[10px] tracking-[0.14em] text-[var(--nrd-ink-muted)] uppercase">
                          {item.origin[locale]}
                        </span>
                        <span className="nrd-mono text-xs font-medium text-[var(--nrd-clay-text)]">
                          {item.price}
                        </span>
                      </div>
                      <h3 className="nrd-serif text-2xl leading-snug font-normal text-[var(--nrd-ink)]">
                        {item.name[locale]}
                      </h3>
                      <p className="text-xs leading-relaxed text-[var(--nrd-ink-secondary)]">
                        {item.note[locale]}
                      </p>
                    </div>
                  </div>

                  <div
                    style={{ borderColor: "var(--nrd-rule-faint)" }}
                    className="mt-5 flex items-center justify-between gap-3 border-t pt-4"
                  >
                    <span className="nrd-mono text-[10px] text-[var(--nrd-ink-muted)]">
                      {item.dimensions}
                    </span>
                    <NrdButton
                      variant={saved ? "sage" : "outline"}
                      size="sm"
                      onClick={() => toggleSave(item.id)}
                    >
                      {saved ? (
                        <NrdIcon icon={Check} size="xs" />
                      ) : (
                        <NrdIcon icon={Leaf} size="xs" />
                      )}
                      <span>
                        {saved ? (isZh ? "已入清单" : "Collected") : isZh ? "加入清单" : "Collect"}
                      </span>
                    </NrdButton>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Quiet Colophon Banner */}
        <footer
          style={{
            backgroundColor: "var(--nrd-bg-surface)",
            borderColor: "var(--nrd-rule)",
            borderRadius: "var(--nrd-radius-sm)",
          }}
          className="flex flex-col gap-5 border p-7 sm:flex-row sm:items-center sm:justify-between sm:p-9"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="nrd-mono flex items-center gap-2 text-[11px] tracking-[0.16em] text-[var(--nrd-slate-text)] uppercase">
              <NrdIcon icon={Sun} size="xs" />
              <span>
                {isZh ? "四季订阅 · 纸本与数字同步" : "SEASONAL EDITION · PRINT & DIGITAL"}
              </span>
            </div>
            <p className="nrd-serif text-2xl text-[var(--nrd-ink)]">
              {isZh
                ? "在春分、夏至、秋分与冬至各寄出一部静谧刊物。"
                : "Four unhurried monographs dispatched at every solstice and equinox."}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <NrdButton variant="clay">
              <NrdIcon icon={Layers} size="xs" />
              <span>{isZh ? "订阅全年四册" : "Subscribe Yearly"}</span>
            </NrdButton>
          </div>
        </footer>
      </main>
    </div>
  );
}
