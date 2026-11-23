import { ArrowRight, Flame, Home, Leaf, Sun, Waves } from "lucide-react";
import * as React from "react";
import {
  TrcArchCard,
  TrcArchMark,
  TrcBadge,
  TrcButton,
  TrcIcon,
  TrcVillaPlate,
  type TrcPlateId,
  type TrcTrimTone,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface AtelierStudy {
  id: string;
  batch: string;
  region: { zh: string; en: string };
  temp: string;
  plate: TrcPlateId;
  glaze: "terracotta" | "cobalt" | "olive";
  trim: Exclude<TrcTrimTone, "none">;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const STUDIES: AtelierStudy[] = [
  {
    id: "cycladic-arch",
    batch: "CS08 · ARCHIVE I",
    region: { zh: "爱琴海石灰拱廊", en: "CYCLADIC LIMEWASH" },
    temp: "32°C · CALCE",
    plate: "aegean-archway",
    glaze: "terracotta",
    trim: "cobalt",
    title: {
      zh: "洞石圆拱与爱琴海钴蓝窗景",
      en: "Vaulted Limewash Arch & Aegean Horizon",
    },
    subtitle: {
      zh: "厚实熟石灰抹面 × 凉荫深凹壁龛 × 钴蓝海风",
      en: "Breathable slaked-lime plaster · deep shadow niches · coastal cobalt",
    },
    summary: {
      zh: "顺应海岛烈日与海风，以厚重的洞石石灰拱门围合出清凉阴角，令陶土器物与远方的爱琴海钴蓝在同一画框内从容呼吸。",
      en: "Thick slaked-lime arches carve cool midday alcoves that frame hand-thrown clay against the deep Aegean horizon.",
    },
  },
  {
    id: "kiln-amphora",
    batch: "CS08 · ARCHIVE II",
    region: { zh: "托斯卡纳窑烧赤陶", en: "TUSCAN KILN CLAY" },
    temp: "1,020°C · CONE 04",
    plate: "terracotta-amphora",
    glaze: "terracotta",
    trim: "terracotta",
    title: {
      zh: "手拉坯赤陶双耳罐与自然窑变",
      en: "Hand-Thrown Red Clay Amphora & Earthen Kiln",
    },
    subtitle: {
      zh: "含铁红黏土拉坯 × 14 小时自然闷窑冷却",
      en: "Iron-rich earthenware clay · 14-hour unhurried kiln cooling",
    },
    summary: {
      zh: "保留泥胎拉坯指痕与微孔呼吸质感，在 1,020°C 氧化焰中烧出深沉而不刺眼的窑烧赤陶红，随岁月与日光日渐温润。",
      en: "Preserves subtle throwing rings and matte earthen porosity, emerging from a 1,020°C kiln in calm, sun-cured terracotta.",
    },
  },
  {
    id: "olive-courtyard",
    batch: "CS08 · ARCHIVE III",
    region: { zh: "安达卢西亚橄榄庭院", en: "OLIVE GROVE COURTYARD" },
    temp: "17:30 · SIESTA",
    plate: "olive-courtyard",
    glaze: "olive",
    trim: "olive",
    title: {
      zh: "日晒橄榄庭院与手工洞石铺地",
      en: "Sun-Cured Olive Courtyard & Travertine Paving",
    },
    subtitle: {
      zh: "银灰橄榄林绿 × 午后斜阳洞石地面",
      en: "Silvery olive-leaf shade · warm limestone flagstones",
    },
    summary: {
      zh: "将室内石灰墙面延伸至户外橄榄树荫下的洞石庭院，以舒缓留白与低饱和大地色系重塑当代慢生活编辑美学。",
      en: "Dissolves the threshold between plastered loggia and sunlit olive grove, cultivating unhurried hospitality and tactile calm.",
    },
  },
];

export default function TerracottaLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(STUDIES[0].id);
  const [limewashOn, setLimewashOn] = React.useState(true);

  const active = STUDIES.find((s) => s.id === activeId) ?? STUDIES[0];

  const pillars = [
    {
      eyebrow: "01 · CALCE LIMEWASH",
      trim: "ochre" as const,
      icon: Sun,
      title: isZh ? "呼吸感洞石石灰基底" : "Breathable Travertine Limewash",
      body: isZh
        ? "摒弃刺眼纯白与冷硬科技灰，以 #F6EFE6 与 #EFE5D8 手工抹面层叠出温润柔和的日光漫反射，深色模式切换至暮色橄榄褐庭院。"
        : "Replaces clinical white and cool slate with sun-warmed #F6EFE6 / #EFE5D8 limewash strata and a serene twilight olive-umber dark mode.",
    },
    {
      eyebrow: "02 · EARTHEN TRIAD",
      trim: "terracotta" as const,
      icon: Flame,
      title: isZh ? "赤陶、钴蓝与橄榄三原色" : "Terracotta, Aegean Cobalt & Olive Triad",
      body: isZh
        ? "每一抹色彩皆源自地中海矿物与风土：窑烧赤陶承载主行动，爱琴海钴蓝负责焦点与海风点缀，日晒橄榄绿标志阴干与确认态。"
        : "Grounded strictly in regional minerals: kiln terracotta leads primary actions, Aegean cobalt marks focus, and olive leaf confirms calm states.",
    },
    {
      eyebrow: "03 · VAULTED CALM",
      trim: "olive" as const,
      icon: Home,
      title: isZh ? "建筑圆拱与慢生活留白" : "Vaulted Arches & Slow-Living Measure",
      body: isZh
        ? "以圆拱壁龛承托精选版画与陶器摄影，搭配温润的 Fraunces 衬线与宽松行距，令每一次浏览都如午后漫步地中海廊亭般从容。"
        : "Frames signature ceramic plates inside vaulted plaster arches alongside soft Fraunces serif typography and generous editorial whitespace.",
    },
  ];

  const calendar = [
    {
      code: "AUTUMN · 09",
      zh: "秋季陶轮拉坯驻地与天然石灰壁面工作坊",
      en: "Autumn Wheel-Throwing Residency & Slaked-Lime Plaster Workshop",
      tag: isZh ? "开放预约" : "OPEN",
      tone: "olive" as const,
    },
    {
      code: "AUTUMN · 10",
      zh: "第 14 窑氧化焰赤陶出窑展与爱琴海釉色品鉴",
      en: "Kiln Batch #14 Unloading Exhibition & Aegean Glaze Study",
      tag: isZh ? "排窑中" : "FIRING",
      tone: "terracotta" as const,
    },
    {
      code: "WINTER · 11",
      zh: "暮色庭院烛光建筑 monograph 出版沙龙",
      en: "Twilight Courtyard Monograph Launch & Slow-Living Salon",
      tag: isZh ? "限定席位" : "SALON",
      tone: "cobalt" as const,
    },
  ];

  return (
    <div
      className={`trc-root min-h-full w-full overflow-x-hidden ${limewashOn ? "trc-limewash-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="trc-courtyard-card flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TrcArchMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="trc-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--trc-olive-text)] uppercase">
                CASA SOLIS · ATELIER CALCE &amp; ARGILLA (CS-08)
              </div>
              <div className="trc-display text-lg font-semibold text-[var(--trc-ink)]">
                {isZh ? "索利斯庄园 · 石灰与赤陶工坊" : "Casa Solis · Limewash & Ceramic House"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TrcButton variant="limewash" size="sm" onClick={() => setLimewashOn((v) => !v)}>
              <TrcIcon icon={Sun} size="xs" />
              <span>
                {limewashOn
                  ? isZh
                    ? "石灰肌理：开"
                    : "Limewash: ON"
                  : isZh
                    ? "石灰肌理：关"
                    : "Limewash: OFF"}
              </span>
            </TrcButton>
            <TrcBadge tone="terracotta">SLOW LIVING</TrcBadge>
          </div>
        </header>

        {/* Hero Arched Courtyard Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TrcArchCard
            eyebrow={isZh ? active.region.zh : active.region.en}
            title={
              isZh
                ? "阳光炙暖的洞石石灰，与手拉坯窑烧赤陶的静谧时光"
                : "Sun-Warmed Travertine Limewash & Hand-Thrown Terracotta Calm"
            }
            trim={active.trim}
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--trc-ink-secondary)]">
              {isZh
                ? "汲取爱琴海石灰民居、托斯卡纳赤陶古窑与安达卢西亚橄榄庭院的建筑韵律：用温润矿物肌理、优雅圆拱壁龛与高对比度地中海自然三原色，构筑松弛而具雕塑感的慢生活数字空间。"
                : "Inspired by Cycladic limewash houses, Tuscan earthenware kilns, and sunlit olive courtyards — uniting tactile plaster surfaces, vaulted arches, and AA-calibrated Mediterranean pigments."}
            </p>

            {/* Collection Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {STUDIES.map((study) => {
                const selected = study.id === active.id;
                return (
                  <TrcButton
                    key={study.id}
                    size="sm"
                    variant={selected ? "terracotta" : "limewash"}
                    onClick={() => setActiveId(study.id)}
                  >
                    <span>{isZh ? study.region.zh : study.region.en}</span>
                  </TrcButton>
                );
              })}
            </div>

            <div
              key={active.id}
              style={{
                borderColor: "var(--trc-border)",
                backgroundColor: "var(--trc-bg-surface)",
                borderRadius: "var(--trc-radius-control)",
              }}
              className="trc-arch-bloom mt-5 border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="trc-display text-lg font-semibold text-[var(--trc-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h2>
                <TrcBadge
                  tone={
                    active.glaze === "olive"
                      ? "olive"
                      : active.glaze === "cobalt"
                        ? "cobalt"
                        : "terracotta"
                  }
                >
                  {active.temp}
                </TrcBadge>
              </div>
              <p className="trc-display mt-1 text-sm italic text-[var(--trc-cobalt-text)]">
                {isZh ? active.subtitle.zh : active.subtitle.en}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--trc-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-3">
              <TrcButton variant="terracotta" size="md">
                <span>{isZh ? "探索本季陶器档案" : "Explore Seasonal Kiln Folio"}</span>
                <TrcIcon icon={ArrowRight} size="sm" />
              </TrcButton>
              <TrcButton variant="cobalt" size="md">
                <TrcIcon icon={Waves} size="sm" />
                <span>{isZh ? "预约驻地庭院造访" : "Book Courtyard Visit"}</span>
              </TrcButton>
            </div>
          </TrcArchCard>

          {/* Arched Visual Showcase */}
          <TrcArchCard
            eyebrow={active.batch}
            title={isZh ? active.title.zh : active.title.en}
            trim="ochre"
            className="lg:col-span-5"
          >
            <div
              style={{
                borderColor: "var(--trc-border)",
                backgroundColor: "var(--trc-bg-surface)",
              }}
              className="trc-arch-top overflow-hidden border p-3"
            >
              <TrcVillaPlate
                plate={active.plate}
                glaze={active.glaze}
                sunHour={15}
                className="h-56 w-full"
              />
            </div>
            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--trc-border)] pt-3.5">
              <div className="trc-mono text-[10.5px] font-semibold text-[var(--trc-ink-muted)]">
                {isZh ? "自然矿物釉料 · 无铅哑光" : "NATURAL MINERAL GLAZE · MATTE"}
              </div>
              <div className="flex items-center gap-1.5">
                <TrcIcon icon={Leaf} size="xs" className="text-[var(--trc-olive-text)]" />
                <span className="trc-mono text-[10.5px] font-semibold text-[var(--trc-olive-text)]">
                  CS-08
                </span>
              </div>
            </div>
          </TrcArchCard>
        </div>

        {/* Three Tactile Craft Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((item) => (
            <TrcArchCard key={item.eyebrow} eyebrow={item.eyebrow} trim={item.trim}>
              <div className="flex items-center gap-2.5 text-[var(--trc-accent-text)]">
                <TrcIcon icon={item.icon} size="md" />
                <h3 className="trc-display text-base font-semibold text-[var(--trc-ink)]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--trc-ink-secondary)] sm:text-sm">
                {item.body}
              </p>
            </TrcArchCard>
          ))}
        </div>

        {/* Seasonal Kiln & Residency Schedule */}
        <TrcArchCard
          eyebrow="SEASONAL RESIDENCY & KILN SCHEDULE"
          title={isZh ? "庄园窑烧与慢生活驻地日程" : "Courtyard Kiln & Residency Calendar"}
          trim="olive"
        >
          <div className="divide-y divide-[var(--trc-border)]">
            {calendar.map((row) => (
              <div
                key={row.code}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="trc-mono text-[10.5px] font-semibold text-[var(--trc-ink-muted)]">
                    {row.code}
                  </div>
                  <div className="text-sm font-semibold text-[var(--trc-ink)]">
                    {isZh ? row.zh : row.en}
                  </div>
                </div>
                <TrcBadge tone={row.tone}>{row.tag}</TrcBadge>
              </div>
            ))}
          </div>
        </TrcArchCard>
      </div>
    </div>
  );
}
