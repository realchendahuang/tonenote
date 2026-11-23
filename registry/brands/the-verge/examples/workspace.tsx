import * as React from "react";
import {
  ArrowLeftRight,
  Award,
  Check,
  Search,
  SlidersHorizontal,
  Sparkles,
  X,
} from "lucide-react";
import {
  VrgButton,
  VrgEditorialPlate,
  VrgScorecard,
  VrgSectionHeader,
  VrgShell,
  VrgSlashBadge,
  VrgSlashBar,
  type VrgLocale,
  type VrgPlateKind,
  type VrgScorecardData,
} from "../primitives";

type CategoryId = "all" | "phones" | "audio" | "laptops" | "gaming";
type SortId = "score" | "price-asc" | "latest";

interface ReviewedProduct {
  id: string;
  name: string;
  category: Exclude<CategoryId, "all">;
  categoryLabelZh: string;
  categoryLabelEn: string;
  guidePickZh?: string;
  guidePickEn?: string;
  score: number;
  price: string;
  priceNum: number;
  reviewedDate: string;
  plate: VrgPlateKind;
  reviewer: string;
  specs: {
    highlightZh: string;
    highlightEn: string;
    batteryZh: string;
    batteryEn: string;
    weight: string;
    tradeoffZh: string;
    tradeoffEn: string;
  };
  verdictZh: string;
  verdictEn: string;
  goodZh: string[];
  goodEn: string[];
  badZh: string[];
  badEn: string[];
  testedNoteZh: string;
  testedNoteEn: string;
}

const REVIEW_CATALOG: ReviewedProduct[] = [
  {
    id: "neko-anc",
    name: "NEKO STUDIO ANC",
    category: "audio",
    categoryLabelZh: "无线耳机",
    categoryLabelEn: "AUDIO",
    guidePickZh: "2026 最佳降噪头戴",
    guidePickEn: "BEST ANC HEADPHONES",
    score: 9.0,
    price: "$379",
    priceNum: 379,
    reviewedDate: "NOV 19",
    plate: "audio",
    reviewer: "M. PATEL",
    specs: {
      highlightZh: "40mm 碳纤维振膜 + USB-C 无损 DAC",
      highlightEn: "40mm carbon driver + lossless USB-C DAC",
      batteryZh: "48 小时（开启自适应降噪）",
      batteryEn: "48h (adaptive ANC enabled)",
      weight: "245 g",
      tradeoffZh: "硬壳收纳包体积偏大",
      tradeoffEn: "Bulky hardshell carry case",
    },
    verdictZh:
      "物理旋钮、零底噪通透模式与 48 小时续航让它稳坐今年通勤与监听双栖首选。",
    verdictEn:
      "Knurled hardware dials, hiss-free transparency, and 48-hour stamina make these our clear daily audio pick.",
    goodZh: [
      "48 小时连续降噪续航，USB-C 无损直连零延迟",
      "金属阻尼音量旋钮，盲操远胜触控滑动",
      "磁吸耳罩支持免工具 3 秒快速更换",
    ],
    goodEn: [
      "48-hour ANC endurance plus zero-latency USB-C DAC mode",
      "Knurled aluminum dial beats touch gestures in winter",
      "Magnetic ear cushions swap cleanly in three seconds",
    ],
    badZh: [
      "硬质收纳盒占用扁平双肩包较多空间",
      "双设备蓝牙抢占切换偶发 2 秒延迟",
    ],
    badEn: [
      "Hardshell travel case takes generous backpack depth",
      "Multipoint Bluetooth handoff pauses for roughly two seconds",
    ],
    testedNoteZh: "实测固件 v3.1 · 声学实验室 + 10 天通勤测试",
    testedNoteEn: "FIRMWARE v3.1 · ACOUSTIC LAB + 10-DAY COMMUTE",
  },
  {
    id: "arc-book-14",
    name: "ARCBOOK AIR 14",
    category: "laptops",
    categoryLabelZh: "轻薄笔电",
    categoryLabelEn: "LAPTOPS",
    guidePickZh: "编辑精选 · 移动主力本",
    guidePickEn: "BEST ULTRABOOK",
    score: 9.0,
    price: "$1,299",
    priceNum: 1299,
    reviewedDate: "NOV 14",
    plate: "silicon",
    reviewer: "L. CHEN",
    specs: {
      highlightZh: "14.2 英寸 120Hz 抗反射 OLED · 无风扇 14W",
      highlightEn: "14.2-in 120Hz anti-glare OLED · 14W fanless",
      batteryZh: "17 小时 20 分钟（混合办公实测）",
      batteryEn: "17h 20m (mixed web & code rundown)",
      weight: "1.18 kg",
      tradeoffZh: "仅配备 2 个全速雷电接口",
      tradeoffEn: "Limited to two full-speed Thunderbolt ports",
    },
    verdictZh:
      "在 1.18 公斤无风扇机身里交付全天候续航与冷酷的本地推理吞吐，是多数读者闭眼可买的生产力标杆。",
    verdictEn:
      "Silent all-day stamina and crisp tandem OLED clarity in a 1.18 kg chassis — the laptop we recommend first.",
    goodZh: [
      "无风扇全铝机身在满载编译下依然安静低温",
      "17 小时实测混合续航，出差两日无需带电源",
      "1.4mm 键程剪刀脚键盘回弹干脆利落",
    ],
    goodEn: [
      "Fanless milled aluminum stays silent through heavy builds",
      "17-hour lab rundown covers two travel days unplugged",
      "Crisp 1.4mm scissor switches built for long deadlines",
    ],
    badZh: [
      "机身两侧仅有 2 个雷电口，缺少原生 HDMI",
      "基础版 256GB 固态容量偏紧",
    ],
    badEn: [
      "Only two Thunderbolt ports and no built-in HDMI",
      "Base 256GB SSD fills quickly with local models",
    ],
    testedNoteZh: "实测配置 24GB / 1TB · 200 尼特标准循环",
    testedNoteEn: "TESTED 24GB / 1TB · 200-NIT LAB LOOP",
  },
  {
    id: "kino-fold-6",
    name: "KINO FOLD 6 PRO",
    category: "phones",
    categoryLabelZh: "旗舰手机",
    categoryLabelEn: "PHONES",
    guidePickZh: "最佳大折叠手机",
    guidePickEn: "BEST FOLDABLE PHONE",
    score: 8.5,
    price: "$1,499",
    priceNum: 1499,
    reviewedDate: "NOV 22",
    plate: "optics",
    reviewer: "A. REYES",
    specs: {
      highlightZh: "展开 4.3mm 钛合金铰链 · 双 120Hz OLED",
      highlightEn: "4.3mm unfolded titanium hinge · dual 120Hz OLED",
      batteryZh: "14 小时 18 分钟（5G + Wi-Fi 7 混合）",
      batteryEn: "14h 18m (5G + Wi-Fi 7 mixed use)",
      weight: "218 g",
      tradeoffZh: "$1,499 售价门槛偏高",
      tradeoffEn: "Steep $1,499 flagship entry price",
    },
    verdictZh:
      "第一台在闭合握持、外屏打字和全天续航上都无需迁就的大折叠旗舰，仅暗光长焦略有遗憾。",
    verdictEn:
      "The first book-style foldable that feels effortless closed and lasts all day open, held back only by price.",
    goodZh: [
      "展开 4.3mm 超轻钛合金机身，闭合仅 8.8mm",
      "内外双屏色彩与抗反射观感高度一致",
      "双硅碳电芯带来 14 小时稳定续航",
    ],
    goodEn: [
      "Featherweight 4.3mm unfolded frame, 8.8mm closed",
      "Matching anti-reflective 120Hz OLEDs inside and out",
      "Twin silicon-carbon cells clear 14 hours of mixed use",
    ],
    badZh: [
      "$1,499 起售价依然远离大众甜点区间",
      "夜间 5x 长焦算法锐化略显生硬",
    ],
    badEn: [
      "$1,499 starting price stays well above mainstream flagships",
      "Nighttime 5x telephoto oversharpens fine grain",
    ],
    testedNoteZh: "实测版本 512GB · 14 天主力机评测",
    testedNoteEn: "TESTED 512GB · 14-DAY DAILY DRIVER",
  },
  {
    id: "vela-9-mini",
    name: "VELA 9 COMPACT",
    category: "phones",
    categoryLabelZh: "旗舰手机",
    categoryLabelEn: "PHONES",
    guidePickZh: "最佳性价比小屏机",
    guidePickEn: "BEST VALUE COMPACT",
    score: 8.5,
    price: "$699",
    priceNum: 699,
    reviewedDate: "NOV 08",
    plate: "neural",
    reviewer: "A. REYES",
    specs: {
      highlightZh: "6.1 英寸单手直屏 · 7 年系统更新承诺",
      highlightEn: "6.1-in one-handed flat OLED · 7-yr OS updates",
      batteryZh: "13 小时 45 分钟（日常混合实测）",
      batteryEn: "13h 45m (daily mixed benchmark)",
      weight: "168 g",
      tradeoffZh: "无线充电上限 15W",
      tradeoffEn: "Wireless charging caps at 15W",
    },
    verdictZh:
      "不靠堆砌镜头模组博眼球，把 $699 预算全部花在单手手感、准确主摄和七年安全支持上。",
    verdictEn:
      "Skips gimmicks and puts every dollar into one-handed ergonomics, honest camera color, and seven-year longevity.",
    goodZh: [
      "168g 轻巧直屏机身，单手打字毫无坠手感",
      "主摄肤色自然克制，连拍零快门延迟",
      "提供 7 年系统大版本与官方可拆电池备件",
    ],
    goodEn: [
      "168g flat frame stays comfortable in one hand",
      "Natural skin tones with zero shutter lag",
      "Seven years of OS updates plus official spare cells",
    ],
    badZh: [
      "缺少独立光学长焦镜头，3x 以上全靠裁切",
      "无线充电功率停留在 15W",
    ],
    badEn: [
      "No dedicated telephoto lens past 2x sensor crop",
      "Wireless charging tops out at a modest 15W",
    ],
    testedNoteZh: "实测零售版 256GB · 11 天户外实拍",
    testedNoteEn: "RETAIL 256GB UNIT · 11-DAY FIELD TEST",
  },
  {
    id: "helios-x",
    name: "HELIOS HANDHELD X",
    category: "gaming",
    categoryLabelZh: "便携掌机",
    categoryLabelEn: "GAMING",
    score: 7.5,
    price: "$699",
    priceNum: 699,
    reviewedDate: "NOV 16",
    plate: "prism",
    reviewer: "T. BROOKS",
    specs: {
      highlightZh: "7.4 英寸 120Hz HDR OLED · 霍尔摇杆",
      highlightEn: "7.4-in 120Hz HDR OLED · Hall-effect sticks",
      batteryZh: "4.5h 独立游戏 / 1.9h 28W 3A 大作",
      batteryEn: "4.5h indie / 1.9h at full 28W AAA",
      weight: "640 g",
      tradeoffZh: "满载风扇高频声明显",
      tradeoffEn: "Audible fan pitch under 28W peak",
    },
    verdictZh:
      "屏幕观感与握持工学几近满分，但 28W 激进性能档位下的续航与风扇声仍需要你随身带耳机。",
    verdictEn:
      "Glorious HDR OLED visuals and crisp controls offset by thirsty peak wattage and an audible exhaust fan.",
    goodZh: [
      "7.4 英寸 120Hz OLED 暗场对比度远超 LCD 竞品",
      "霍尔摇杆与微动肩键零漂移、触发干脆",
    ],
    goodEn: [
      "7.4-inch 120Hz OLED crushes LCD rivals in dark scenes",
      "Zero-drift Hall sticks and snappy micro-switch bumpers",
    ],
    badZh: [
      "28W 满功耗运行 3A 游戏续航不足 2 小时",
      "满载散热风扇高频啸叫较容易打断沉浸感",
    ],
    badEn: [
      "Under two hours unplugged at full 28W AAA wattage",
      "Noticeable high-pitched fan noise under sustained load",
    ],
    testedNoteZh: "实测 1TB OLED 版 · 12 款实机帧率曲线",
    testedNoteEn: "1TB OLED MODEL · 12-GAME FRAME-TIME BENCHMARK",
  },
  {
    id: "pulse-buds-3",
    name: "PULSE BUDS OPEN 3",
    category: "audio",
    categoryLabelZh: "无线耳机",
    categoryLabelEn: "AUDIO",
    score: 7.0,
    price: "$169",
    priceNum: 169,
    reviewedDate: "NOV 02",
    plate: "audio",
    reviewer: "M. PATEL",
    specs: {
      highlightZh: "耳夹开放声学 · IP56 运动防汗",
      highlightEn: "Clip-on open acoustics · IP56 sweatproof",
      batteryZh: "9 小时单次 / 34 小时配充电盒",
      batteryEn: "9h buds / 34h total with pocket case",
      weight: "5.4 g / ear",
      tradeoffZh: "地铁高噪环境低频流失明显",
      tradeoffEn: "Bass drops off on loud subway lines",
    },
    verdictZh:
      "路跑与办公全天佩戴几乎零存在感，只是开放结构注定无法替代地铁通勤用的主动降噪耳塞。",
    verdictEn:
      "Featherlight comfort for runners and desk calls, though open acoustics naturally lose sub-bass on noisy trains.",
    goodZh: [
      "5.4 克零耳道压迫，佩戴 6 小时毫无胀痛",
      "通话抗风噪算法在 25km/h 骑行中清晰稳定",
    ],
    goodEn: [
      "5.4g open fit stays painless across six-hour shifts",
      "Wind-resistant mics stay clear on breezy bike rides",
    ],
    badZh: [
      "嘈杂地铁车厢下低频量感衰减明显",
      "不支持多点蓝牙同时连接三台设备",
    ],
    badEn: [
      "Sub-bass disappears quickly inside loud metro cars",
      "No wireless charging coil in the compact case",
    ],
    testedNoteZh: "实测固件 v1.8 · 跑步/通勤/会议三场景",
    testedNoteEn: "FIRMWARE v1.8 · RUN / COMMUTE / CALL SUITE",
  },
];

function toScorecardData(p: ReviewedProduct, isZh: boolean): VrgScorecardData {
  return {
    productName: p.name,
    category: isZh ? p.categoryLabelZh : p.categoryLabelEn,
    score: p.score,
    price: p.price,
    verdict: isZh ? p.verdictZh : p.verdictEn,
    goodStuff: isZh ? p.goodZh : p.goodEn,
    badStuff: isZh ? p.badZh : p.badEn,
    testedNote: isZh ? p.testedNoteZh : p.testedNoteEn,
  };
}

export default function VergeWorkspaceExample({
  locale = "zh",
}: {
  locale?: VrgLocale;
}) {
  const isZh = locale === "zh";

  const [category, setCategory] = React.useState<CategoryId>("all");
  const [sortBy, setSortBy] = React.useState<SortId>("score");
  const [editorsOnly, setEditorsOnly] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string>(REVIEW_CATALOG[0].id);
  const [compareIds, setCompareIds] = React.useState<string[]>([
    "kino-fold-6",
    "vela-9-mini",
  ]);

  const filteredProducts = React.useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = REVIEW_CATALOG.filter((item) => {
      if (category !== "all" && item.category !== category) return false;
      if (editorsOnly && item.score < 8.5) return false;
      if (
        q &&
        !item.name.toLowerCase().includes(q) &&
        !item.categoryLabelZh.toLowerCase().includes(q) &&
        !item.categoryLabelEn.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === "score") {
      return [...list].sort((a, b) => b.score - a.score || a.priceNum - b.priceNum);
    }
    if (sortBy === "price-asc") {
      return [...list].sort((a, b) => a.priceNum - b.priceNum);
    }
    return list;
  }, [category, editorsOnly, query, sortBy]);

  const activeProduct =
    REVIEW_CATALOG.find((p) => p.id === selectedId) ?? REVIEW_CATALOG[0];

  const compareProducts = compareIds
    .map((id) => REVIEW_CATALOG.find((p) => p.id === id))
    .filter((p): p is ReviewedProduct => Boolean(p));

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) {
        return prev.length > 1 ? prev.filter((item) => item !== id) : prev;
      }
      if (prev.length >= 2) {
        return [prev[1], id];
      }
      return [...prev, id];
    });
  };

  const categories: { id: CategoryId; label: string }[] = [
    { id: "all", label: isZh ? "全部品类" : "ALL GEAR" },
    { id: "phones", label: isZh ? "手机" : "PHONES" },
    { id: "audio", label: isZh ? "音频" : "AUDIO" },
    { id: "laptops", label: isZh ? "笔电" : "LAPTOPS" },
    { id: "gaming", label: isZh ? "掌机" : "GAMING" },
  ];

  return (
    <VrgShell>
      <VrgSlashBar height={5} />

      <div className="mx-auto max-w-[1280px] space-y-8 px-4 py-6 sm:px-6 sm:py-8">
        {/* Masthead */}
        <VrgSectionHeader
          title={isZh ? "硬件评测索引与选购指南" : "REVIEWS INDEX & BUYING GUIDES"}
          deck={
            isZh
              ? "每一件设备均经独立实验室 10 天以上实测，拒绝厂商送测通稿"
              : "Every score earned through independent multi-week lab testing — zero sponsor influence"
          }
          accent="yellow"
          rightSlot={
            <VrgSlashBadge tone="yellow">
              <Award size={12} strokeWidth={2} />
              <span>
                {REVIEW_CATALOG.length} {isZh ? "份实测计分卡" : "LAB SCORECARDS"}
              </span>
            </VrgSlashBadge>
          }
        />

        {/* High-Voltage Verge Yellow Buying Guide Spotlight Block */}
        <section
          style={{
            backgroundColor: "var(--vrg-yellow)",
            color: "var(--vrg-yellow-ink)",
            borderColor: "var(--vrg-block-border)",
            borderRadius: "var(--vrg-radius-md)",
          }}
          className="grid grid-cols-1 gap-5 border-2 p-5 lg:grid-cols-12 lg:items-center sm:p-6"
        >
          <div className="min-w-0 space-y-2 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span
                style={{
                  backgroundColor: "var(--vrg-spotlight-badge-bg)",
                  color: "var(--vrg-spotlight-badge-fg)",
                }}
                className="vrg-mono inline-flex items-center gap-1.5 rounded-[2px] px-2.5 py-0.5 text-[11px] font-bold uppercase"
              >
                <Sparkles size={11} strokeWidth={2.5} />
                <span>{isZh ? "2026 秋季选购指南" : "2026 BUYING GUIDE"}</span>
              </span>
              <span className="vrg-mono text-xs font-bold uppercase opacity-80">
                {isZh ? "编辑精选门槛 >= 8.5 / 10" : "EDITORS' CHOICE >= 8.5 / 10"}
              </span>
            </div>
            <h1 className="vrg-display text-3xl font-bold uppercase leading-none sm:text-4xl">
              {isZh
                ? "把预算花在真正经得起实测的硬件上"
                : "THE BEST GEAR WE ACTUALLY TESTED THIS SEASON"}
            </h1>
            <p className="max-w-2xl text-sm font-medium leading-relaxed opacity-90">
              {isZh
                ? "按品类筛选全部 10 分制计分卡，或勾选任意两台设备在下方横向对比实测续航、重量与优缺点。"
                : "Filter our 10-point scorecard archive by beat, inspect full Good/Bad Stuff verdicts, or pin any two devices for a side-by-side spec showdown."}
            </p>
          </div>

          <div className="grid grid-cols-3 gap-2.5 lg:col-span-5">
            {REVIEW_CATALOG.filter((p) => p.guidePickEn)
              .slice(0, 3)
              .map((pick) => (
                <button
                  key={pick.id}
                  type="button"
                  onClick={() => setSelectedId(pick.id)}
                  style={{
                    backgroundColor: "var(--vrg-spotlight-card-bg)",
                    color: "var(--vrg-spotlight-card-ink)",
                    borderColor:
                      selectedId === pick.id ? "var(--vrg-mint)" : "var(--vrg-spotlight-card-border)",
                  }}
                  className="flex min-w-0 cursor-pointer flex-col justify-between rounded-[4px] border-2 p-3 text-left transition-transform hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-uv)]"
                >
                  <span
                    style={{ color: "var(--vrg-mint)" }}
                    className="vrg-mono truncate text-[10px] font-bold uppercase"
                  >
                    {isZh ? pick.guidePickZh : pick.guidePickEn}
                  </span>
                  <span className="vrg-display mt-2 truncate text-base font-bold uppercase">
                    {pick.name}
                  </span>
                  <div className="vrg-mono mt-2 flex items-baseline justify-between text-xs font-bold">
                    <span style={{ color: "var(--vrg-yellow)" }}>{pick.score.toFixed(1)}</span>
                    <span className="text-[10px] text-[var(--vrg-spotlight-card-muted)]">{pick.price}</span>
                  </div>
                </button>
              ))}
          </div>
        </section>

        {/* Filter, Search & Sort Bar */}
        <section
          style={{
            backgroundColor: "var(--vrg-surface)",
            borderColor: "var(--vrg-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 rounded-[2px] border p-3.5"
        >
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <VrgButton
                key={cat.id}
                size="sm"
                variant={category === cat.id ? "uv" : "outline"}
                onClick={() => setCategory(cat.id)}
              >
                {cat.label}
              </VrgButton>
            ))}
            <VrgButton
              size="sm"
              variant={editorsOnly ? "mint" : "outline"}
              onClick={() => setEditorsOnly((v) => !v)}
            >
              <Award size={12} strokeWidth={2} />
              <span>{isZh ? "仅看编辑精选 (8.5+)" : "EDITORS' CHOICE"}</span>
            </VrgButton>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative min-w-[180px]">
              <Search
                size={13}
                strokeWidth={2}
                className="pointer-events-none absolute top-1/2 left-2.5 -translate-y-1/2 text-[var(--vrg-ink-muted)]"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                aria-label={isZh ? "搜索评测设备" : "Filter reviewed gear"}
                placeholder={isZh ? "搜索机型或品类..." : "Filter devices..."}
                style={{
                  backgroundColor: "var(--vrg-bg)",
                  borderColor: "var(--vrg-border-strong)",
                  color: "var(--vrg-ink)",
                }}
                className="vrg-mono w-full rounded-[2px] border py-1.5 pr-2.5 pl-8 text-xs outline-none focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vrg-mint)]"
              />
            </div>

            <div className="inline-flex items-center gap-1.5">
              <SlidersHorizontal
                size={13}
                strokeWidth={2}
                className="text-[var(--vrg-ink-muted)]"
              />
              {(
                [
                  { id: "score", label: isZh ? "高分优先" : "TOP SCORE" },
                  { id: "price-asc", label: isZh ? "价格由低到高" : "PRICE ↑" },
                ] as const
              ).map((opt) => (
                <VrgButton
                  key={opt.id}
                  size="sm"
                  variant={sortBy === opt.id ? "yellow" : "outline"}
                  onClick={() => setSortBy(opt.id)}
                >
                  {opt.label}
                </VrgButton>
              ))}
            </div>
          </div>
        </section>

        {/* Main 12-Col Catalog + Active Scorecard Inspector */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Review Scorecard Catalog Cards */}
          <div className="min-w-0 space-y-3 lg:col-span-6">
            {filteredProducts.length === 0 ? (
              <div
                style={{
                  backgroundColor: "var(--vrg-surface)",
                  borderColor: "var(--vrg-border)",
                }}
                className="rounded-[2px] border p-8 text-center"
              >
                <p className="vrg-mono text-xs font-bold uppercase text-[var(--vrg-ink-muted)]">
                  {isZh ? "没有匹配的实测设备，请清空筛选条件。" : "No tested devices match your filter."}
                </p>
                <VrgButton
                  size="sm"
                  variant="mint"
                  className="mt-3"
                  onClick={() => {
                    setCategory("all");
                    setEditorsOnly(false);
                    setQuery("");
                  }}
                >
                  {isZh ? "重置筛选" : "RESET FILTERS"}
                </VrgButton>
              </div>
            ) : (
              filteredProducts.map((item) => {
                const isSelected = item.id === activeProduct.id;
                const isCompared = compareIds.includes(item.id);
                const scoreBg =
                  item.score >= 8.5
                    ? "var(--vrg-mint)"
                    : item.score >= 7.5
                      ? "var(--vrg-yellow)"
                      : "var(--vrg-surface-alt)";
                const scoreFg =
                  item.score >= 8.5
                    ? "var(--vrg-mint-ink)"
                    : item.score >= 7.5
                      ? "var(--vrg-yellow-ink)"
                      : "var(--vrg-ink)";

                return (
                  <article
                    key={item.id}
                    style={{
                      backgroundColor: isSelected
                        ? "var(--vrg-surface-alt)"
                        : "var(--vrg-surface)",
                      borderColor: isSelected
                        ? "var(--vrg-uv)"
                        : "var(--vrg-border)",
                    }}
                    className="grid grid-cols-1 gap-3 rounded-[2px] border-2 p-3.5 sm:grid-cols-12 sm:items-center"
                  >
                    <div className="min-w-0 sm:col-span-4">
                      <div className="relative">
                        <VrgEditorialPlate
                          kind={item.plate}
                          label={`${item.score.toFixed(1)} / 10`}
                        />
                        <span
                          style={{
                            backgroundColor: scoreBg,
                            color: scoreFg,
                            borderColor: "var(--vrg-block-border)",
                          }}
                          className="vrg-display absolute top-2 right-2 rounded-[2px] border px-2 py-0.5 text-xl font-bold leading-none"
                        >
                          {item.score.toFixed(1)}
                        </span>
                      </div>
                    </div>

                    <div className="min-w-0 space-y-2 sm:col-span-8">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                          <VrgSlashBadge tone="neutral">
                            {isZh ? item.categoryLabelZh : item.categoryLabelEn}
                          </VrgSlashBadge>
                          {item.guidePickEn ? (
                            <VrgSlashBadge tone="yellow">
                              {isZh ? item.guidePickZh : item.guidePickEn}
                            </VrgSlashBadge>
                          ) : null}
                        </div>
                        <span className="vrg-mono text-xs font-bold text-[var(--vrg-ink)]">
                          {item.price}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedId(item.id)}
                        className="vrg-display block w-full cursor-pointer text-left text-2xl font-bold uppercase text-[var(--vrg-ink)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vrg-mint)]"
                      >
                        {item.name}
                      </button>

                      <p className="text-xs leading-relaxed text-[var(--vrg-ink-secondary)]">
                        {isZh ? item.verdictZh : item.verdictEn}
                      </p>

                      <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                        <span className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                          {item.reviewer} / {item.reviewedDate}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                          <VrgButton
                            size="sm"
                            variant={isSelected ? "mint" : "outline"}
                            onClick={() => setSelectedId(item.id)}
                          >
                            {isZh ? "查看计分卡" : "SCORECARD"}
                          </VrgButton>
                          <VrgButton
                            size="sm"
                            variant={isCompared ? "uv" : "outline"}
                            onClick={() => toggleCompare(item.id)}
                          >
                            {isCompared ? (
                              <Check size={11} strokeWidth={2.5} />
                            ) : (
                              <ArrowLeftRight size={11} strokeWidth={2} />
                            )}
                            <span>
                              {isCompared
                                ? isZh
                                  ? "已加入对比"
                                  : "COMPARING"
                                : isZh
                                  ? "加入对比"
                                  : "COMPARE"}
                            </span>
                          </VrgButton>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })
            )}
          </div>

          {/* Right: Full Interactive Scorecard + Key Lab Metrics */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <VrgScorecard
              data={toScorecardData(activeProduct, isZh)}
              locale={locale}
            />

            {/* Lab Spec Snapshot */}
            <div
              style={{
                backgroundColor: "var(--vrg-surface)",
                borderColor: "var(--vrg-border)",
              }}
              className="rounded-[2px] border p-4"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <h2 className="vrg-display text-lg font-bold uppercase text-[var(--vrg-ink)]">
                  {isZh ? "实验室核心实测指标" : "KEY LAB MEASUREMENTS"}
                </h2>
                <span className="vrg-mono text-[11px] font-bold uppercase text-[var(--vrg-uv-text)]">
                  {activeProduct.name}
                </span>
              </div>
              <dl className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {[
                  {
                    label: isZh ? "核心规格" : "SIGNATURE HARDWARE",
                    value: isZh
                      ? activeProduct.specs.highlightZh
                      : activeProduct.specs.highlightEn,
                  },
                  {
                    label: isZh ? "实测续航" : "LAB BATTERY RUN",
                    value: isZh
                      ? activeProduct.specs.batteryZh
                      : activeProduct.specs.batteryEn,
                  },
                  {
                    label: isZh ? "实测重量" : "MEASURED WEIGHT",
                    value: activeProduct.specs.weight,
                  },
                  {
                    label: isZh ? "主要取舍" : "MAIN TRADE-OFF",
                    value: isZh
                      ? activeProduct.specs.tradeoffZh
                      : activeProduct.specs.tradeoffEn,
                  },
                ].map((spec) => (
                  <div
                    key={spec.label}
                    style={{
                      backgroundColor: "var(--vrg-bg)",
                      borderColor: "var(--vrg-border)",
                    }}
                    className="min-w-0 rounded-[2px] border p-3"
                  >
                    <dt className="vrg-mono text-[10px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                      {spec.label}
                    </dt>
                    <dd className="mt-1 text-xs font-semibold text-[var(--vrg-ink)]">
                      {spec.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </section>

        {/* Side-by-Side Head-to-Head Buying Guide Comparison Table */}
        <section className="space-y-4">
          <VrgSectionHeader
            title={isZh ? "双机横向选购对比台" : "HEAD-TO-HEAD SPEC COMPARISON"}
            deck={
              isZh
                ? "点击上方任意评测卡片的「加入对比」实时替换对比机型"
                : "Click COMPARE on any review above to swap devices in real time"
            }
            accent="uv"
            rightSlot={
              <VrgSlashBadge tone="mint">
                <ArrowLeftRight size={12} strokeWidth={2} />
                <span>
                  {compareProducts.length} / 2 {isZh ? "台对比中" : "PINNED"}
                </span>
              </VrgSlashBadge>
            }
          />

          <div
            style={{
              backgroundColor: "var(--vrg-surface)",
              borderColor: "var(--vrg-border-strong)",
            }}
            className="overflow-x-auto rounded-[2px] border-2"
          >
            <table className="w-full min-w-[560px] border-collapse text-left text-xs">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--vrg-surface-alt)",
                    borderColor: "var(--vrg-border-strong)",
                  }}
                  className="border-b-2"
                >
                  <th className="vrg-mono w-40 px-4 py-3 text-[11px] font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "对比维度" : "LAB METRIC"}
                  </th>
                  {compareProducts.map((p) => (
                    <th key={p.id} className="px-4 py-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="vrg-display text-xl font-bold uppercase text-[var(--vrg-ink)]">
                          {p.name}
                        </span>
                        {compareProducts.length > 1 ? (
                          <button
                            type="button"
                            aria-label={isZh ? `移除 ${p.name}` : `Remove ${p.name}`}
                            onClick={() => toggleCompare(p.id)}
                            className="inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[2px] border border-[var(--vrg-border)] text-[var(--vrg-ink-muted)] hover:text-[var(--vrg-ink)] focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--vrg-mint)]"
                          >
                            <X size={12} strokeWidth={2} />
                          </button>
                        ) : null}
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--vrg-border)]">
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "Verge 评测得分" : "REVIEW SCORE"}
                  </th>
                  {compareProducts.map((p) => (
                    <td key={p.id} className="px-4 py-3">
                      <span
                        style={{
                          backgroundColor:
                            p.score >= 8.5 ? "var(--vrg-mint)" : "var(--vrg-yellow)",
                          color:
                            p.score >= 8.5
                              ? "var(--vrg-mint-ink)"
                              : "var(--vrg-yellow-ink)",
                        }}
                        className="vrg-display inline-block rounded-[2px] px-2.5 py-0.5 text-xl font-bold"
                      >
                        {p.score.toFixed(1)} / 10
                      </span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "官方售价" : "MSRP PRICE"}
                  </th>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="vrg-mono px-4 py-3 font-bold text-[var(--vrg-ink)]"
                    >
                      {p.price}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "核心硬件亮点" : "KEY HARDWARE"}
                  </th>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="px-4 py-3 text-[var(--vrg-ink-secondary)]"
                    >
                      {isZh ? p.specs.highlightZh : p.specs.highlightEn}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "实验室续航" : "BATTERY BENCHMARK"}
                  </th>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="vrg-mono px-4 py-3 font-semibold text-[var(--vrg-mint-text)]"
                    >
                      {isZh ? p.specs.batteryZh : p.specs.batteryEn}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "实测重量" : "WEIGHT"}
                  </th>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="vrg-mono px-4 py-3 text-[var(--vrg-ink)]"
                    >
                      {p.specs.weight}
                    </td>
                  ))}
                </tr>
                <tr>
                  <th className="vrg-mono px-4 py-3 font-bold uppercase text-[var(--vrg-ink-muted)]">
                    {isZh ? "最大短板" : "MAIN TRADE-OFF"}
                  </th>
                  {compareProducts.map((p) => (
                    <td
                      key={p.id}
                      className="px-4 py-3 font-medium text-[var(--vrg-magenta-text)]"
                    >
                      {isZh ? p.specs.tradeoffZh : p.specs.tradeoffEn}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </VrgShell>
  );
}
