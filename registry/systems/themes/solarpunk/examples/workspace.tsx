import {
  CalendarClock,
  Check,
  Droplets,
  Leaf,
  RotateCcw,
  Search,
  Sprout,
  Sun,
  Users,
  Wrench,
} from "lucide-react";
import * as React from "react";
import {
  SlrBadge,
  SlrButton,
  SlrConservatoryMark,
  SlrDomeCard,
  SlrIcon,
  SlrInput,
  SlrTabs,
  type SlrLocale,
} from "../primitives";

type ZoneId = "all" | "solar-roof" | "aquaponics" | "tool-library" | "cistern";

interface CoopShift {
  id: string;
  zone: Exclude<ZoneId, "all">;
  code: string;
  timeWindow: { zh: string; en: string };
  title: { zh: string; en: string };
  detail: { zh: string; en: string };
  steward: { zh: string; en: string };
  credits: number;
  spotsOpen: number;
  defaultClaimed?: boolean;
}

const COOP_SHIFTS: CoopShift[] = [
  {
    id: "sh-01",
    zone: "solar-roof",
    code: "PV-A04",
    timeWindow: { zh: "周六 08:30 – 10:30", en: "Sat 08:30 – 10:30" },
    title: { zh: "南翼拱顶光伏玻璃除尘与倾角巡检", en: "South Arch PV Glass Wipe & Tilt Audit" },
    detail: {
      zh: "用雨水软刷清理第 3–6 号光伏拱顶表面花粉，并记录逆变器上午发电效率。",
      en: "Clear spring pollen from arches 3–6 with rainwater brushes and log morning inverter efficiency.",
    },
    steward: { zh: "领班：林澄", en: "Lead: Lin Cheng" },
    credits: 2.0,
    spotsOpen: 2,
    defaultClaimed: true,
  },
  {
    id: "sh-02",
    zone: "aquaponics",
    code: "AQ-B12",
    timeWindow: { zh: "周六 10:00 – 12:00", en: "Sat 10:00 – 12:00" },
    title: { zh: "罗勒与芝麻菜采收 · 水培营养液测 pH", en: "Basil & Arugula Harvest · pH Check" },
    detail: {
      zh: "采摘二层温控花床当季鲜叶分装 40 份社员菜篮，校核循环池溶氧量与 pH 6.8。",
      en: "Pack 40 resident harvest baskets from tier-2 beds and verify dissolved oxygen & pH 6.8 balance.",
    },
    steward: { zh: "领班：周禾", en: "Lead: Maya Zhou" },
    credits: 2.0,
    spotsOpen: 3,
  },
  {
    id: "sh-03",
    zone: "tool-library",
    code: "TL-E02",
    timeWindow: { zh: "周六 14:00 – 16:30", en: "Sat 14:00 – 16:30" },
    title: { zh: "工具图书馆借还值守与电动货车检修", en: "Tool Desk Check-In & Cargo E-Bike Tune" },
    detail: {
      zh: "登记木工钻头、修枝剪借还记录，并协助邻居检查两辆共享货运单车胎压与刹车。",
      en: "Log pruning shears and drill returns while helping neighbors tune shared cargo e-bike brakes.",
    },
    steward: { zh: "领班：陈屿", en: "Lead: Mateo Chen" },
    credits: 2.5,
    spotsOpen: 1,
  },
  {
    id: "sh-04",
    zone: "cistern",
    code: "CS-W09",
    timeWindow: { zh: "周日 09:00 – 11:00", en: "Sun 09:00 – 11:00" },
    title: {
      zh: "芦苇滤池落叶清淤与雨水阀压力测试",
      en: "Reed-Bed Skim & Cistern Valve Pressure Check",
    },
    detail: {
      zh: "清理西庭导水槽初滤网落叶，并将 2,400 L 过滤雨水切换至南果园滴灌支路。",
      en: "Clear leaf screens along the west aqueduct and route 2,400 L filtered rain to south orchard lines.",
    },
    steward: { zh: "领班：苏岚", en: "Lead: Hannah Su" },
    credits: 2.0,
    spotsOpen: 2,
  },
  {
    id: "sh-05",
    zone: "aquaponics",
    code: "AQ-B18",
    timeWindow: { zh: "周日 15:30 – 17:00", en: "Sun 15:30 – 17:00" },
    title: { zh: "幼苗移栽与传粉蜜蜂栖息箱养护", en: "Seedling Transplant & Pollinator Box Care" },
    detail: {
      zh: "将育苗盘樱桃番茄移入陶土种植槽，补充百里香与薰衣草花带供本土蜂群采蜜。",
      en: "Move cherry-tomato starts into clay planters and refresh thyme borders for native pollinators.",
    },
    steward: { zh: "领班：顾宁", en: "Lead: Elena Gu" },
    credits: 1.5,
    spotsOpen: 4,
  },
  {
    id: "sh-06",
    zone: "solar-roof",
    code: "PV-A09",
    timeWindow: { zh: "周一 18:00 – 19:30", en: "Mon 18:00 – 19:30" },
    title: {
      zh: "傍晚储能电池均衡与社区微电网例会",
      en: "Evening Battery Balancing & Grid Huddle",
    },
    detail: {
      zh: "核对铁锂储能柜夜间放电阈值，敲定本周四雨天备用电分配方案。",
      en: "Review LFP battery night discharge floor and confirm Thursday overcast-day power sharing plan.",
    },
    steward: { zh: "领班：许明", en: "Lead: Omar Xu" },
    credits: 1.5,
    spotsOpen: 2,
  },
];

const ZONE_META: Record<
  Exclude<ZoneId, "all">,
  {
    accent: "honey" | "emerald" | "clay" | "cistern";
    label: { zh: string; en: string };
    icon: typeof Sun;
  }
> = {
  "solar-roof": {
    accent: "honey",
    label: { zh: "光伏屋顶", en: "Solar Roof" },
    icon: Sun,
  },
  aquaponics: {
    accent: "emerald",
    label: { zh: "鱼菜共生", en: "Aquaponics" },
    icon: Sprout,
  },
  "tool-library": {
    accent: "clay",
    label: { zh: "工具图书馆", en: "Tool Library" },
    icon: Wrench,
  },
  cistern: {
    accent: "cistern",
    label: { zh: "雨水蓄池", en: "Cistern" },
    icon: Droplets,
  },
};

export default function SolarpunkWorkspace({ locale = "zh" }: { locale?: SlrLocale }) {
  const isZh = locale === "zh";

  const [zone, setZone] = React.useState<ZoneId>("all");
  const [query, setQuery] = React.useState("");
  const [onlyOpen, setOnlyOpen] = React.useState(false);
  const [claimedIds, setClaimedIds] = React.useState<string[]>(() =>
    COOP_SHIFTS.filter((s) => s.defaultClaimed).map((s) => s.id)
  );

  const toggleClaim = (id: string) => {
    setClaimedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const resetFilters = () => {
    setZone("all");
    setQuery("");
    setOnlyOpen(false);
  };

  const normalizedQuery = query.trim().toLowerCase();

  const filteredShifts = COOP_SHIFTS.filter((shift) => {
    if (zone !== "all" && shift.zone !== zone) return false;
    if (onlyOpen && claimedIds.includes(shift.id)) return false;
    if (!normalizedQuery) return true;
    const haystack = [
      shift.code,
      shift.title.zh,
      shift.title.en,
      shift.detail.zh,
      shift.detail.en,
      shift.steward.zh,
      shift.steward.en,
    ]
      .join(" ")
      .toLowerCase();
    return haystack.includes(normalizedQuery);
  });

  const totalCredits = COOP_SHIFTS.filter((s) => claimedIds.includes(s.id)).reduce(
    (sum, s) => sum + s.credits,
    0
  );

  return (
    <div className="slr-root slr-limestone-grain min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1200px] px-4 py-8 sm:px-8 sm:py-12">
        {/* Header */}
        <header className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div className="flex min-w-0 items-center gap-3">
            <SlrConservatoryMark className="h-9 w-9 shrink-0 text-[var(--slr-ink)]" />
            <div className="min-w-0">
              <div className="slr-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--slr-emerald-text)]">
                {isZh ? "向阳共生社区 · 合作排班与温室看板" : "HELIOS COMMONS · CO-OP SHIFT BOARD"}
              </div>
              <h1 className="slr-display text-2xl font-bold text-[var(--slr-ink)] sm:text-3xl">
                {isZh ? "邻里轮值排班与温室协作台" : "Neighborhood Scheduler & Greenhouse Desk"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SlrBadge tone="emerald" pulse>
              <SlrIcon icon={Users} size="xs" />
              <span>
                {isZh
                  ? `已认领 ${claimedIds.length} 个班次`
                  : `${claimedIds.length} SHIFTS CLAIMED`}
              </span>
            </SlrBadge>
            <SlrBadge tone="honey">
              <SlrIcon icon={Leaf} size="xs" />
              <span>
                {isZh
                  ? `本周绿电工分 ${totalCredits.toFixed(1)} h`
                  : `${totalCredits.toFixed(1)} h CO-OP CREDIT`}
              </span>
            </SlrBadge>
          </div>
        </header>

        {/* Filter & Search Bar inside Arched Panel */}
        <SlrDomeCard
          compact
          accent="emerald"
          eyebrow={isZh ? "分区筛选 · ZONE FILTER" : "CONSERVATORY ZONE FILTER"}
          className="mb-8"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <SlrTabs
              ariaLabel={isZh ? "按温室分区筛选" : "Filter shifts by zone"}
              value={zone}
              onChange={setZone}
              options={[
                { value: "all", label: isZh ? "全部" : "All", count: COOP_SHIFTS.length },
                {
                  value: "solar-roof",
                  label: ZONE_META["solar-roof"].label[locale],
                  count: COOP_SHIFTS.filter((s) => s.zone === "solar-roof").length,
                },
                {
                  value: "aquaponics",
                  label: ZONE_META.aquaponics.label[locale],
                  count: COOP_SHIFTS.filter((s) => s.zone === "aquaponics").length,
                },
                {
                  value: "tool-library",
                  label: ZONE_META["tool-library"].label[locale],
                  count: COOP_SHIFTS.filter((s) => s.zone === "tool-library").length,
                },
                {
                  value: "cistern",
                  label: ZONE_META.cistern.label[locale],
                  count: COOP_SHIFTS.filter((s) => s.zone === "cistern").length,
                },
              ]}
            />

            <div className="flex min-w-0 flex-1 flex-wrap items-center gap-2.5 lg:max-w-[420px] lg:justify-end">
              <div className="relative min-w-[200px] flex-1">
                <SlrInput
                  aria-label={isZh ? "搜索班次或领班" : "Search shifts or leads"}
                  placeholder={
                    isZh ? "搜索光伏、罗勒、工具或领班..." : "Search solar, basil, tools, lead..."
                  }
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
              <SlrButton
                size="sm"
                variant={onlyOpen ? "honey" : "outline"}
                onClick={() => setOnlyOpen((v) => !v)}
              >
                <span>
                  {isZh
                    ? onlyOpen
                      ? "仅看未认领"
                      : "筛选未认领"
                    : onlyOpen
                      ? "Unclaimed Only"
                      : "Show Unclaimed"}
                </span>
              </SlrButton>
            </div>
          </div>
        </SlrDomeCard>

        {/* Shift Cards Grid or Real Recoverable Empty State */}
        {filteredShifts.length === 0 ? (
          <SlrDomeCard
            accent="clay"
            eyebrow={isZh ? "空态 · NO MATCHING SHIFTS" : "EMPTY VIEW · NO MATCHING SHIFTS"}
            title={
              isZh ? "当前筛选下暂无待认领温室班次" : "No cooperative shifts match this filter"
            }
          >
            <div className="flex flex-col items-start gap-4 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-w-0 items-start gap-3">
                <div
                  style={{
                    backgroundColor: "var(--slr-clay-soft)",
                    color: "var(--slr-clay-text)",
                    borderRadius: "var(--slr-radius-control)",
                  }}
                  className="flex h-11 w-11 shrink-0 items-center justify-center"
                >
                  <SlrIcon icon={Search} size="md" />
                </div>
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[var(--slr-ink)]">
                    {isZh
                      ? `未找到与「${query || ZONE_META[zone === "all" ? "solar-roof" : zone].label.zh}」匹配的轮值安排。`
                      : `No scheduled tasks matched "${query || zone}".`}
                  </p>
                  <p className="mt-1 text-xs text-[var(--slr-ink-muted)]">
                    {isZh
                      ? "你可以一键重置所有分区与关键词筛选，立即浏览本周全部 6 项共建任务。"
                      : "Reset your zone and search filters in one click to restore all 6 cooperative shifts."}
                  </p>
                </div>
              </div>
              <SlrButton variant="emerald" onClick={resetFilters}>
                <SlrIcon icon={RotateCcw} size="xs" />
                <span>{isZh ? "一键重置筛选" : "Reset All Filters"}</span>
              </SlrButton>
            </div>
          </SlrDomeCard>
        ) : (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredShifts.map((shift) => {
              const meta = ZONE_META[shift.zone];
              const isClaimed = claimedIds.includes(shift.id);
              const remainingSpots = Math.max(0, shift.spotsOpen - (isClaimed ? 1 : 0));

              return (
                <SlrDomeCard
                  key={shift.id}
                  compact
                  accent={meta.accent}
                  eyebrow={`${shift.code} · ${meta.label[locale]}`}
                  title={shift.title[locale]}
                  badge={
                    <SlrBadge tone={isClaimed ? "emerald" : meta.accent}>
                      <SlrIcon icon={isClaimed ? Check : meta.icon} size="xs" />
                      <span>
                        {isClaimed
                          ? isZh
                            ? "已认领"
                            : "CLAIMED"
                          : isZh
                            ? `余 ${remainingSpots} 位`
                            : `${remainingSpots} OPEN`}
                      </span>
                    </SlrBadge>
                  }
                >
                  <p className="text-sm leading-relaxed text-[var(--slr-ink-secondary)]">
                    {shift.detail[locale]}
                  </p>

                  <div
                    style={{ borderColor: "var(--slr-rule-faint)" }}
                    className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
                  >
                    <div className="min-w-0 space-y-1">
                      <div className="slr-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--slr-ink)]">
                        <SlrIcon
                          icon={CalendarClock}
                          size="xs"
                          className="text-[var(--slr-emerald-text)]"
                        />
                        <span>{shift.timeWindow[locale]}</span>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--slr-ink-muted)]">
                        <span>{shift.steward[locale]}</span>
                        <span>·</span>
                        <span className="slr-mono font-semibold text-[var(--slr-honey-text)]">
                          +{shift.credits.toFixed(1)}h
                        </span>
                      </div>
                    </div>

                    <SlrButton
                      size="sm"
                      variant={isClaimed ? "outline" : "emerald"}
                      aria-pressed={isClaimed}
                      onClick={() => toggleClaim(shift.id)}
                    >
                      <SlrIcon icon={isClaimed ? Check : Sprout} size="xs" />
                      <span>
                        {isClaimed
                          ? isZh
                            ? "取消认领"
                            : "Release Shift"
                          : isZh
                            ? "认领此班次"
                            : "Claim Shift"}
                      </span>
                    </SlrButton>
                  </div>
                </SlrDomeCard>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
