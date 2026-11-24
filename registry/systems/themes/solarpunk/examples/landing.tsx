import {
  ArrowRight,
  BatteryCharging,
  Calendar,
  Check,
  Compass,
  Droplets,
  Leaf,
  MapPin,
  Sprout,
  Sun,
  Trees,
  Users,
  Wind,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  SlrBadge,
  SlrButton,
  SlrConservatoryMark,
  SlrDomeCard,
  SlrIcon,
  SlrMicrogridGauge,
  SlrTabs,
  type SlrLocale,
} from "../primitives";

type SeasonPreset = "noon" | "breeze" | "monsoon";

interface HarvestTelemetry {
  solarKw: number;
  windKw: number;
  cisternPct: number;
  surplusKw: number;
  tempC: string;
  note: { zh: string; en: string };
}

const SEASON_TELEMETRY: Record<SeasonPreset, HarvestTelemetry> = {
  noon: {
    solarKw: 48.6,
    windKw: 13.4,
    cisternPct: 78,
    surplusKw: 16.2,
    tempC: "24.5°C",
    note: {
      zh: "正午晴空：主穹顶光伏玻璃满载输出，多余电力正为社区电动货车与鱼菜泵房充电。",
      en: "High noon clear sky: main glasshouse PV arches run at peak, charging shared cargo e-bikes and aquaponic pumps.",
    },
  },
  breeze: {
    solarKw: 34.2,
    windKw: 21.8,
    cisternPct: 84,
    surplusKw: 11.4,
    tempC: "21.0°C",
    note: {
      zh: "午后谷风：屋脊垂直轴风轮提速，温室百叶半开形成自然穿堂降温气流。",
      en: "Afternoon valley breeze: roof vertical-axis turbines accelerate while conservatory louvers cool the terrace naturally.",
    },
  },
  monsoon: {
    solarKw: 18.5,
    windKw: 19.2,
    cisternPct: 96,
    surplusKw: 4.1,
    tempC: "19.2°C",
    note: {
      zh: "甘霖蓄水：东翼石灰石导水槽正将屋顶雨水引入地下蓄池，电池组平稳兜底负荷。",
      en: "Rainwater harvest active: eastern limestone aqueducts channel roof runoff into cisterns while batteries smooth load.",
    },
  },
};

interface GreenwayHighlight {
  id: string;
  accent: "emerald" | "honey" | "cistern" | "clay";
  eyebrow: { zh: string; en: string };
  title: { zh: string; en: string };
  metric: string;
  summary: { zh: string; en: string };
  icon: typeof Sun;
}

const GREENWAY_HIGHLIGHTS: GreenwayHighlight[] = [
  {
    id: "canopy-walk",
    accent: "honey",
    eyebrow: { zh: "南翼绿道 · 01", en: "SOUTH GREENWAY · 01" },
    title: { zh: "光伏玻璃连廊与遮荫步道", en: "Photovoltaic Glass Arcade" },
    metric: "420 m · 58 kWp",
    summary: {
      zh: "半透明钙钛矿拱顶同时过滤正午强光并采集清洁电力，连通 12 栋居民合院与儿童果园。",
      en: "Semi-translucent solar arches filter midday glare while harvesting clean power across 12 courtyard blocks.",
    },
    icon: Sun,
  },
  {
    id: "aquaponic-hall",
    accent: "emerald",
    eyebrow: { zh: "中庭温室 · 02", en: "ATRIUM GLASSHOUSE · 02" },
    title: { zh: "阶梯鱼菜共生温控花房", en: "Terraced Aquaponics Conservatory" },
    metric: "148 kg / wk",
    summary: {
      zh: "由微电网余热与雨水循环滋养的三层立体菜床，每周向 210 户社员家庭供应当季鲜蔬与香草。",
      en: "Three-tier hydroponic beds nourished by rainwater loops deliver seasonal greens and herbs to 210 households.",
    },
    icon: Sprout,
  },
  {
    id: "cistern-plaza",
    accent: "cistern",
    eyebrow: { zh: "西庭水脉 · 03", en: "WEST AQUEDUCT · 03" },
    title: { zh: "石灰石蓄水庭院与生态湿地", en: "Limestone Cistern & Reed Plaza" },
    metric: "45,000 L",
    summary: {
      zh: "屋面雨水经芦苇砾石床自然净化后汇入地库蓄池，干旱季自动启停全社区微喷灌管网。",
      en: "Roof rainfall filters through reed-gravel basins into cool stone vaults for dry-season neighborhood irrigation.",
    },
    icon: Droplets,
  },
  {
    id: "tool-library",
    accent: "clay",
    eyebrow: { zh: "东坊共造 · 04", en: "EAST COMMONS · 04" },
    title: { zh: "邻里工具图书馆与修缮工坊", en: "Tool Library & Repair Atelier" },
    metric: "340+ tools",
    summary: {
      zh: "共享木工器械、自行车检修台、种子交换柜与陶土器皿窑炉，让修复成为日常邻里聚会。",
      en: "Shared woodworking rigs, bike stands, heirloom seed cabinets, and clay kilns turning repair into civic ritual.",
    },
    icon: Wrench,
  },
];

export default function SolarpunkLanding({ locale = "zh" }: { locale?: SlrLocale }) {
  const isZh = locale === "zh";
  const [preset, setPreset] = React.useState<SeasonPreset>("noon");
  const [joinedWalk, setJoinedWalk] = React.useState(false);

  const live = SEASON_TELEMETRY[preset];

  return (
    <div className="slr-root slr-limestone-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Civic Top Bar */}
        <header
          style={{ borderColor: "var(--slr-rule)" }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b pb-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <SlrConservatoryMark className="h-9 w-9 shrink-0 text-[var(--slr-ink)]" />
            <div className="min-w-0">
              <div className="slr-display truncate text-lg font-bold text-[var(--slr-ink)]">
                {isZh ? "向阳共生社区 · Helios Commons" : "Helios Commons"}
              </div>
              <div className="slr-mono truncate text-[11px] text-[var(--slr-ink-muted)]">
                {isZh
                  ? "合作社微电网 · 植物园玻璃温室第 04 街区"
                  : "COOPERATIVE MICROGRID · WARD 04 CONSERVATORY"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlrBadge tone="emerald" pulse>
              <span>{isZh ? "100% 绿电自给中" : "100% SOLAR SELF-SUFFICIENT"}</span>
            </SlrBadge>
            <SlrBadge tone="honey">
              <SlrIcon icon={Compass} size="xs" />
              <span>{live.tempC}</span>
            </SlrBadge>
          </div>
        </header>

        {/* Arched Conservatory Hero */}
        <section className="slr-bloom-rise mb-12">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            <div className="min-w-0 lg:col-span-7">
              <SlrDomeCard
                accent="honey"
                eyebrow={
                  isZh ? "生态共建 · 2026 春季微电网播报" : "CIVIC COMMONS · SPRING 2026 DISPATCH"
                }
                title={
                  isZh
                    ? "把阳光、雨水与邻里协作，织进每一座拱形玻璃温室"
                    : "Weaving Sunlight, Rainwater & Civic Care Into Every Glass Arch"
                }
                badge={
                  <SlrBadge tone="emerald">
                    <SlrIcon icon={Users} size="xs" />
                    <span>{isZh ? "210 户社员共建" : "210 CO-OP HOUSEHOLDS"}</span>
                  </SlrBadge>
                }
                className="h-full"
              >
                <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)] sm:text-base">
                  {isZh
                    ? "向阳共生社区是一座开放式合作生态街区：南向玻璃穹顶将日光转化为邻里共享微电网，石灰石水渠蓄存甘霖滋养鱼菜花房，每位居民都能用两小时每周的轮值换取绿电分红与工具共享。"
                    : "Helios Commons is an open ecological neighborhood cooperative: south-facing glass domes feed our shared solar microgrid, travertine cisterns nourish terraced aquaponics, and two cooperative shift hours a week unlock clean power dividends and shared workshops."}
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <SlrButton
                    variant={joinedWalk ? "honey" : "emerald"}
                    onClick={() => setJoinedWalk((prev) => !prev)}
                  >
                    <SlrIcon icon={joinedWalk ? Check : Calendar} size="xs" />
                    <span>
                      {joinedWalk
                        ? isZh
                          ? "已预约周六温室导览"
                          : "Booked Saturday Dome Tour"
                        : isZh
                          ? "预约周六温室开放日"
                          : "Book Saturday Open Dome"}
                    </span>
                  </SlrButton>
                  <SlrButton
                    variant="outline"
                    onClick={() =>
                      setPreset((p) =>
                        p === "noon" ? "breeze" : p === "breeze" ? "monsoon" : "noon"
                      )
                    }
                  >
                    <SlrIcon icon={Wind} size="xs" />
                    <span>{isZh ? "切换气象情景" : "Cycle Weather Mode"}</span>
                    <SlrIcon icon={ArrowRight} size="xs" />
                  </SlrButton>
                </div>

                {/* Quick Community Metrics */}
                <div
                  style={{ borderColor: "var(--slr-rule)" }}
                  className="mt-7 grid grid-cols-3 gap-3 border-t pt-5"
                >
                  <div className="min-w-0">
                    <div className="slr-mono text-lg font-bold text-[var(--slr-emerald-text)] sm:text-xl">
                      +{live.surplusKw} kW
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--slr-ink-muted)]">
                      {isZh ? "当前邻里余电" : "Net Surplus"}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="slr-mono text-lg font-bold text-[var(--slr-honey-text)] sm:text-xl">
                      98.4%
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--slr-ink-muted)]">
                      {isZh ? "本季绿电占比" : "Seasonal Clean Mix"}
                    </div>
                  </div>
                  <div className="min-w-0">
                    <div className="slr-mono text-lg font-bold text-[var(--slr-cistern-text)] sm:text-xl">
                      45.0 t
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--slr-ink-muted)]">
                      {isZh ? "雨水蓄池总容积" : "Cistern Capacity"}
                    </div>
                  </div>
                </div>
              </SlrDomeCard>
            </div>

            {/* Right Arched Live Harvest Bay */}
            <div className="min-w-0 lg:col-span-5">
              <SlrDomeCard
                accent="emerald"
                eyebrow={isZh ? "实时采收 · LIVE HARVEST" : "REAL-TIME HARVEST ARCH"}
                title={isZh ? "穹顶气象与三路能量看板" : "Conservatory Weather & Harvest"}
                className="h-full"
              >
                <div className="mb-5">
                  <SlrTabs
                    ariaLabel={isZh ? "切换实时气象状态" : "Select weather state"}
                    value={preset}
                    onChange={setPreset}
                    options={[
                      { value: "noon", label: isZh ? "正午晴空" : "Clear Noon" },
                      { value: "breeze", label: isZh ? "午后谷风" : "Valley Wind" },
                      { value: "monsoon", label: isZh ? "甘霖蓄水" : "Rain Harvest" },
                    ]}
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 lg:grid-cols-1 xl:grid-cols-3">
                  <SlrMicrogridGauge
                    size="sm"
                    value={live.solarKw}
                    max={58}
                    unit="kW"
                    tone="honey"
                    label={isZh ? "光伏玻璃" : "Solar PV"}
                  />
                  <SlrMicrogridGauge
                    size="sm"
                    value={live.windKw}
                    max={26}
                    unit="kW"
                    tone="emerald"
                    label={isZh ? "屋脊风电" : "Micro-Wind"}
                  />
                  <SlrMicrogridGauge
                    size="sm"
                    value={live.cisternPct}
                    max={100}
                    unit="%"
                    tone="cistern"
                    label={isZh ? "雨水蓄池" : "Cistern"}
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--slr-rule)",
                    backgroundColor: "var(--slr-bg-canopy)",
                    borderRadius: "var(--slr-radius-control)",
                  }}
                  className="mt-5 flex items-start gap-2.5 border p-3.5 text-xs leading-relaxed text-[var(--slr-ink-secondary)]"
                >
                  <SlrIcon
                    icon={BatteryCharging}
                    size="sm"
                    className="mt-0.5 text-[var(--slr-emerald-text)]"
                  />
                  <span>{live.note[locale]}</span>
                </div>
              </SlrDomeCard>
            </div>
          </div>
        </section>

        {/* Civic Greenway & Botanical Infrastructure Grid */}
        <section className="mb-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="slr-mono text-[11px] font-semibold tracking-[0.14em] uppercase text-[var(--slr-emerald-text)]">
                {isZh
                  ? "街区绿道 · COMMONS INFRASTRUCTURE"
                  : "CIVIC GREENWAY · SHARED INFRASTRUCTURE"}
              </span>
              <h2 className="slr-display mt-1 text-2xl font-bold text-[var(--slr-ink)] sm:text-3xl">
                {isZh ? "四大共生基础设施与温室节点" : "Four Living Neighborhood Commons Nodes"}
              </h2>
            </div>
            <SlrBadge tone="muted">
              <SlrIcon icon={MapPin} size="xs" />
              <span>{isZh ? "步行 5 分钟全覆盖" : "5-MIN WALKABLE LOOP"}</span>
            </SlrBadge>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {GREENWAY_HIGHLIGHTS.map((node) => (
              <SlrDomeCard
                key={node.id}
                compact
                accent={node.accent}
                eyebrow={node.eyebrow[locale]}
                title={node.title[locale]}
                badge={
                  <SlrBadge tone={node.accent}>
                    <SlrIcon icon={node.icon} size="xs" />
                    <span>{node.metric}</span>
                  </SlrBadge>
                }
              >
                <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)]">
                  {node.summary[locale]}
                </p>
              </SlrDomeCard>
            ))}
          </div>
        </section>

        {/* Cooperative Charter Footer Strip */}
        <footer
          style={{
            borderColor: "var(--slr-rule)",
            backgroundColor: "var(--slr-bg-surface)",
            borderRadius: "var(--slr-radius-dome)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border px-6 py-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <SlrIcon icon={Trees} size="md" className="text-[var(--slr-emerald-text)]" />
            <div className="min-w-0">
              <div className="text-sm font-semibold text-[var(--slr-ink)]">
                {isZh
                  ? "向阳共生社区开放宪章 · 零碳公共账本"
                  : "Helios Commons Open Charter · Public Energy Ledger"}
              </div>
              <div className="text-xs text-[var(--slr-ink-muted)]">
                {isZh
                  ? "所有太阳能分红、温室收成与雨水蓄量均向全体居民实时公开。"
                  : "All solar dividends, greenhouse yields, and cistern reserves remain transparently open to residents."}
              </div>
            </div>
          </div>
          <SlrBadge tone="emerald">
            <SlrIcon icon={Leaf} size="xs" />
            <span>{isZh ? "2026 共生协作网络" : "CO-OP GRID 2026"}</span>
          </SlrBadge>
        </footer>
      </div>
    </div>
  );
}
