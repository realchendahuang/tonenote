import {
  AlertTriangle,
  Disc,
  Printer,
  RotateCcw,
  Scissors,
  Search,
  ShoppingBag,
  Sparkles,
  Ticket,
} from "lucide-react";
import * as React from "react";
import {
  ZneBadge,
  ZneButton,
  ZneCoupon,
  ZneFlyerPlate,
  ZneIcon,
  ZneInput,
  ZneRansomStrip,
  ZneSafetyPinMark,
  ZneTabs,
  ZneTapedCard,
  type ZneFlyerVariant,
  type ZneLocale,
} from "../primitives";

type DistroCategory = "all" | "zine" | "tape" | "flyer" | "pin";

interface DistroItem {
  id: string;
  code: string;
  category: Exclude<DistroCategory, "all">;
  price: number;
  run: string;
  plate: ZneFlyerVariant;
  spec: { zh: string; en: string };
  title: { zh: string; en: string };
  blurb: { zh: string; en: string };
}

const DISTRO_CATALOG: DistroItem[] = [
  {
    id: "dst-1",
    code: "ZNE-009",
    category: "zine",
    price: 3,
    run: "042 / 150",
    plate: "toner-jam",
    spec: { zh: "32 页 A5 · 80g 再生新闻纸 · 骑马钉", en: "32p A5 · 80gsm Newsprint · Stapled" },
    title: { zh: "STATIC // ZINE 第 09 期（噪点特辑）", en: "STATIC // ZINE #09 (NOISE ISSUE)" },
    blurb: {
      zh: "收录三篇地下室录音笔记、十二张原寸演出传单剪贴与手写设备清单。",
      en: "Three basement recording logs, twelve full-bleed gig flyers, and hand-inked amp schematics.",
    },
  },
  {
    id: "dst-2",
    code: "TAP-060",
    category: "tape",
    price: 6,
    run: "019 / 075",
    plate: "cassette",
    spec: { zh: "C-60 现场磁带 · 手剪折页封面", en: "C-60 Live Chrome · Scissor-Cut J-Card" },
    title: { zh: "锅炉房 4 轨磁带合辑 VOL.2", en: "BOILER ROOM 4-TRACK COMP VOL.2" },
    blurb: {
      zh: "直接由卡座母带实时复录，附送荧光酸黄手戳歌词内页。",
      en: "Real-time dubbed straight from cassette master with acid-yellow stamped lyric insert.",
    },
  },
  {
    id: "dst-3",
    code: "FLY-112",
    category: "flyer",
    price: 2,
    run: "088 / 200",
    plate: "amp",
    spec: { zh: "A3 对折传单 · 双色黑/洋红", en: "A3 Folded Flyer · Black + Magenta" },
    title: {
      zh: "失真音箱墙 A3 影印海报组（3张）",
      en: "AMPLIFIER STACK A3 XEROX POSTER PACK (3×)",
    },
    blurb: {
      zh: "保留复印机滚筒刮痕与边角噪点，直接用牛皮胶带贴上卧室墙面。",
      en: "Preserves raw drum streaks and gritty halftone edges—ready for masking tape on concrete walls.",
    },
  },
  {
    id: "dst-4",
    code: "PIN-004",
    category: "pin",
    price: 4,
    run: "031 / 100",
    plate: "safety-pin",
    spec: { zh: "38mm 别针徽章 ×4 + 剪贴贴纸", en: "38mm Safety-Pin Badges ×4 + Stickers" },
    title: { zh: "别针星芒与剪刀记号徽章袋", en: "SAFETY-PIN STAR & SCISSOR BADGE BAG" },
    blurb: {
      zh: "装入手工油印牛皮小纸袋，夹克翻领与帆布邮差包必备。",
      en: "Packed inside a stamped kraft envelope—built for denim jackets and canvas distro bags.",
    },
  },
];

export default function PunkZineWorkspace({ locale = "zh" }: { locale?: ZneLocale }) {
  const isZh = locale === "zh";
  const [cat, setCat] = React.useState<DistroCategory>("all");
  const [search, setSearch] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>("dst-1");
  const [bagIds, setBagIds] = React.useState<string[]>(["dst-1"]);

  const filtered = DISTRO_CATALOG.filter((item) => {
    const matchCat = cat === "all" || item.category === cat;
    const q = search.trim().toLowerCase();
    const matchQ =
      q.length === 0 ||
      item.title.zh.toLowerCase().includes(q) ||
      item.title.en.toLowerCase().includes(q) ||
      item.code.toLowerCase().includes(q) ||
      item.spec.zh.toLowerCase().includes(q) ||
      item.spec.en.toLowerCase().includes(q);
    return matchCat && matchQ;
  });

  const activeItem = filtered.find((i) => i.id === selectedId) ?? filtered[0] ?? null;
  const totalCost = DISTRO_CATALOG.filter((i) => bagIds.includes(i.id)).reduce(
    (sum, item) => sum + item.price,
    0
  );

  const toggleBag = (id: string) => {
    setBagIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const clearFilters = () => {
    setCat("all");
    setSearch("");
  };

  return (
    <div className="zne-root zne-xerox-grain min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-8 sm:py-12">
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Top Distro Header */}
        <header
          style={{ borderColor: "var(--zne-rule)" }}
          className="flex flex-col gap-4 border-b-4 pb-6 sm:flex-row sm:items-end sm:justify-between"
        >
          <div className="min-w-0 space-y-2">
            <div className="flex items-center gap-2.5">
              <ZneSafetyPinMark className="h-7 w-7" />
              <ZneRansomStrip tone="acid" tilt="right" className="text-[11px]">
                {isZh ? "噪点影印社 · 地下发行工作台" : "STATIC // DISTRO & CATALOG DESK"}
              </ZneRansomStrip>
            </div>
            <h1 className="zne-display text-3xl leading-tight text-[var(--zne-ink)] uppercase sm:text-4xl">
              {isZh ? "地下志书、磁带与传单剪贴目录" : "DIY ZINE, CASSETTE & FLYER DISTRO"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <ZneBadge tone="cutout">
              <ZneIcon icon={ShoppingBag} size="xs" />
              <span>
                {isZh
                  ? `发行袋 ${bagIds.length} 件 · $${totalCost}`
                  : `BAG: ${bagIds.length} ITEMS · $${totalCost}`}
              </span>
            </ZneBadge>
            <ZneBadge tone="magenta">
              <ZneIcon icon={Printer} size="xs" />
              <span>{isZh ? "成本价邮寄" : "AT-COST MAILORDER"}</span>
            </ZneBadge>
          </div>
        </header>

        {/* Filter Tabs + Search */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <ZneTabs
            value={cat}
            onChange={(id) => setCat(id as DistroCategory)}
            items={[
              { id: "all", label: isZh ? "全部" : "ALL", count: DISTRO_CATALOG.length },
              { id: "zine", label: isZh ? "志书" : "ZINES", count: 1 },
              { id: "tape", label: isZh ? "磁带" : "TAPES", count: 1 },
              { id: "flyer", label: isZh ? "传单" : "FLYERS", count: 1 },
              { id: "pin", label: isZh ? "别针" : "PINS", count: 1 },
            ]}
          />

          <div className="relative w-full min-w-0 lg:w-72">
            <ZneInput
              aria-label={isZh ? "搜索发行目录" : "Search distro catalog"}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={isZh ? "搜 ZNE-009、磁带、传单..." : "Search ZNE-009, tape, flyer..."}
              className="pl-9"
            />
            <span className="pointer-events-none absolute top-1/2 left-3 -translate-y-1/2 text-[var(--zne-ink)]">
              <ZneIcon icon={Search} size="xs" />
            </span>
          </div>
        </div>

        {/* Main Split: Catalog List + Inspector */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="min-w-0 space-y-4 lg:col-span-7">
            {filtered.length === 0 ? (
              /* Empty-State Recovery: Xerox Paper Jam */
              <div
                style={{ backgroundColor: "var(--zne-bg-elevated)" }}
                className="zne-coupon flex flex-col items-center justify-center gap-4 px-6 py-12 text-center"
              >
                <div className="bg-[var(--zne-acid)] p-3 text-[var(--zne-on-acid)] border-2 border-[var(--zne-rule)]">
                  <ZneIcon icon={AlertTriangle} size="lg" />
                </div>
                <div className="max-w-md space-y-2">
                  <ZneRansomStrip tone="magenta" tilt="left" className="text-lg">
                    {isZh ? "复印机卡纸：无匹配目录" : "PAPER JAM // ZERO MATCHES"}
                  </ZneRansomStrip>
                  <p className="zne-typewriter text-xs leading-relaxed text-[var(--zne-ink-secondary)]">
                    {isZh
                      ? "当前关键词或分类里没有找到对应的志书、磁带或传单。点击下方按钮清空筛选，马上恢复全部发行库存。"
                      : "Nothing in the distro box matched your search or tab. Hit reset below to dump every zine, cassette, and flyer back onto the table."}
                  </p>
                </div>
                <ZneButton variant="acid" onClick={clearFilters}>
                  <ZneIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "清空筛选恢复全部" : "CLEAR PAPER JAM & RESET"}</span>
                </ZneButton>
              </div>
            ) : (
              <div className="space-y-4">
                {filtered.map((item) => {
                  const isSelected = activeItem?.id === item.id;
                  const inBag = bagIds.includes(item.id);
                  return (
                    <div
                      key={item.id}
                      style={{
                        backgroundColor: isSelected
                          ? "var(--zne-bg-elevated)"
                          : "var(--zne-bg-surface)",
                        borderColor: isSelected ? "var(--zne-magenta)" : "var(--zne-rule)",
                      }}
                      className="zne-hard-box flex min-w-0 flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="min-w-0 flex-1 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--zne-focus)]"
                      >
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="zne-mono bg-[var(--zne-bg-cutout)] px-1.5 py-0.5 text-[10px] font-bold text-[var(--zne-on-cutout)]">
                            {item.code}
                          </span>
                          <span className="zne-mono text-[11px] font-bold text-[var(--zne-magenta-text)]">
                            RUN {item.run}
                          </span>
                          <span className="zne-mono bg-[var(--zne-acid)] px-1.5 py-0.5 text-[11px] font-bold text-[var(--zne-on-acid)]">
                            ${item.price}
                          </span>
                        </div>
                        <div className="zne-display mt-2 text-lg leading-snug text-[var(--zne-ink)] uppercase">
                          {item.title[locale]}
                        </div>
                        <div className="zne-mono mt-1 text-[11px] text-[var(--zne-ink-muted)]">
                          {item.spec[locale]}
                        </div>
                      </button>

                      <div className="flex shrink-0 items-center gap-2">
                        <ZneButton
                          variant={inBag ? "acid" : "magenta"}
                          size="sm"
                          onClick={() => toggleBag(item.id)}
                        >
                          <ZneIcon icon={Scissors} size="xs" />
                          <span>
                            {inBag
                              ? isZh
                                ? "已在袋中 ✓"
                                : "CLIPPED ✓"
                              : isZh
                                ? "剪入袋中"
                                : "ADD TO BAG"}
                          </span>
                        </ZneButton>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right: Taped Spec Inspector */}
          <aside className="min-w-0 lg:col-span-5">
            {activeItem ? (
              <ZneTapedCard tapePosition="corners" className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <ZneBadge tone="cutout">{activeItem.code}</ZneBadge>
                  <ZneBadge tone="acid">${activeItem.price} USD</ZneBadge>
                </div>

                <ZneFlyerPlate
                  variant={activeItem.plate}
                  stamp={activeItem.spec[locale]}
                  edition={activeItem.run}
                />

                <div className="space-y-2">
                  <h2 className="zne-display text-2xl leading-tight uppercase">
                    {activeItem.title[locale]}
                  </h2>
                  <p className="zne-typewriter text-xs leading-relaxed text-[var(--zne-ink-secondary)]">
                    {activeItem.blurb[locale]}
                  </p>
                </div>

                <ZneCoupon
                  code={`MAIL-${activeItem.code}`}
                  label={isZh ? "邮购裁剪回执" : "MAILORDER CLIP SLIP"}
                  clipped={bagIds.includes(activeItem.id)}
                  onToggleClip={() => toggleBag(activeItem.id)}
                >
                  <div className="zne-mono flex items-center justify-between text-xs font-bold">
                    <span className="inline-flex items-center gap-1.5">
                      <ZneIcon icon={Disc} size="xs" />
                      <span>{isZh ? "当前手编号" : "NUMBERED COPY"}</span>
                    </span>
                    <span className="text-[var(--zne-magenta-text)]">{activeItem.run}</span>
                  </div>
                </ZneCoupon>
              </ZneTapedCard>
            ) : (
              <div
                style={{ backgroundColor: "var(--zne-bg-surface)" }}
                className="zne-hard-box flex flex-col items-center justify-center gap-2 p-8 text-center"
              >
                <ZneIcon icon={Ticket} size="md" />
                <p className="zne-mono text-xs font-bold uppercase">
                  {isZh ? "重置筛选以查看印品详情" : "RESET FILTERS TO INSPECT SPEC"}
                </p>
              </div>
            )}

            <div
              style={{ backgroundColor: "var(--zne-bg-surface)" }}
              className="zne-hard-box mt-5 flex items-center justify-between gap-3 p-4"
            >
              <div className="zne-mono text-xs font-bold">
                <span className="inline-flex items-center gap-1.5 text-[var(--zne-magenta-text)]">
                  <ZneIcon icon={Sparkles} size="xs" />
                  <span>
                    {isZh
                      ? "以志换志：寄出你的自制刊物免费交换"
                      : "ZINE TRADE: SEND YOURS FOR FREE SWAP"}
                  </span>
                </span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
