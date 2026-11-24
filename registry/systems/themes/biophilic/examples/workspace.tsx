import { Check, CloudSun, Droplets, Leaf, Sprout, Sun, Thermometer, Wind } from "lucide-react";
import * as React from "react";
import {
  BioBadge,
  BioButton,
  BioCard,
  BioIcon,
  BioLeafSprig,
  type BioSprigKind,
} from "../primitives";

type Locale = "zh" | "en";
type FilterKey = "all" | "needs_water" | "thriving";

interface PlantItem {
  id: string;
  nameZh: string;
  nameEn: string;
  botanical: string;
  spotZh: string;
  spotEn: string;
  lightZh: string;
  lightEn: string;
  moisture: number;
  sprig: BioSprigKind;
}

const INITIAL_PLANTS: PlantItem[] = [
  {
    id: "monstera",
    nameZh: "龟背竹 · 窗边老株",
    nameEn: "Monstera Deliciosa",
    botanical: "Monstera deliciosa",
    spotZh: "东向亚麻窗台",
    spotEn: "East Linen Sill",
    lightZh: "柔和散射光",
    lightEn: "Filtered Morning",
    moisture: 38,
    sprig: "fern",
  },
  {
    id: "eucalyptus",
    nameZh: "银叶尤加利",
    nameEn: "Silver Dollar Eucalyptus",
    botanical: "Eucalyptus cinerea",
    spotZh: "阳光露台陶盆",
    spotEn: "Terracotta Terrace",
    lightZh: "明亮直晒 5h",
    lightEn: "Bright Sun 5h",
    moisture: 44,
    sprig: "eucalyptus",
  },
  {
    id: "olive",
    nameZh: "地中海油橄榄",
    nameEn: "Potted Olive Tree",
    botanical: "Olea europaea",
    spotZh: "南向书房角落",
    spotEn: "South Reading Corner",
    lightZh: "温润全日照",
    lightEn: "Warm Full Sun",
    moisture: 76,
    sprig: "olive",
  },
  {
    id: "calathea",
    nameZh: "青苹果竹芋",
    nameEn: "Orbifolia Prayer Plant",
    botanical: "Goeppertia orbifolia",
    spotZh: "茶室苔藓架",
    spotEn: "Tea Room Moss Shelf",
    lightZh: "林下微光",
    lightEn: "Canopy Shade",
    moisture: 68,
    sprig: "droplet",
  },
];

const COPY = {
  zh: {
    badge: "植物养护与每日仪式",
    title: "林隙温室 · 植护工坊",
    subtitle: "轻触为绿植补水喷雾，勾选今日身心慢仪式，观察本周自然日照节律。",
    harmonyLabel: "温室平衡度",
    filters: {
      all: "全部植栽",
      needs_water: "待补水",
      thriving: "生机饱满",
    },
    moistureLabel: "土壤含水率",
    waterBtn: "记录浇水 +22%",
    mistedBtn: "已润泽",
    needsWaterTag: "轻度缺水",
    thrivingTag: "润泽良好",
    ritualsTitle: "今日植物与正念微仪式",
    rituals: [
      { id: "mist", label: "晨雾轻喷龟背竹与竹芋叶面", time: "07:45" },
      { id: "rotate", label: "顺时针旋转陶盆 90° 均匀受光", time: "09:10" },
      { id: "tea", label: "冲泡洋甘菊迷迭香草本热茶", time: "15:00" },
      { id: "breath", label: "日落前完成 3 轮 4-7-8 深呼吸", time: "18:30" },
    ],
    sunTitle: "本周自然光照曲线（小时）",
    days: ["周一", "周二", "周三", "周四", "周五", "周六", "周日"],
    metrics: [
      { label: "室温", value: "21.5°C" },
      { label: "空气湿度", value: "61%" },
      { label: "今日通风", value: "微风良好" },
    ],
  },
  en: {
    badge: "Botanical Ritual & Plant Care",
    title: "Silvan Conservatory Workspace",
    subtitle:
      "Log gentle watering for potted flora, check off mindful daily rituals, and follow weekly daylight hours.",
    harmonyLabel: "Canopy Harmony",
    filters: {
      all: "All Flora",
      needs_water: "Needs Mist",
      thriving: "Thriving",
    },
    moistureLabel: "Soil Moisture",
    waterBtn: "Log Water +22%",
    mistedBtn: "Hydrated",
    needsWaterTag: "Needs Mist",
    thrivingTag: "Thriving",
    ritualsTitle: "Today's Mindful Plant Rituals",
    rituals: [
      { id: "mist", label: "Mist Monstera and Calathea foliage softly", time: "07:45" },
      { id: "rotate", label: "Turn terracotta pots 90 degrees for even sun", time: "09:10" },
      { id: "tea", label: "Steep fresh chamomile and rosemary infusion", time: "15:00" },
      { id: "breath", label: "Complete 3 rounds of 4-7-8 dusk breathing", time: "18:30" },
    ],
    sunTitle: "Weekly Daylight Rhythm (hrs)",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    metrics: [
      { label: "Ambient Temp", value: "21.5°C" },
      { label: "Humidity", value: "61% RH" },
      { label: "Airflow", value: "Gentle Breeze" },
    ],
  },
};

const WEEKLY_SUN = [5.2, 6.8, 4.9, 7.1, 6.4, 7.6, 6.2];

export default function BiophilicWorkspaceExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const isZh = locale === "zh";

  const [plants, setPlants] = React.useState<PlantItem[]>(INITIAL_PLANTS);
  const [filter, setFilter] = React.useState<FilterKey>("all");
  const [doneRituals, setDoneRituals] = React.useState<Record<string, boolean>>({
    mist: true,
    rotate: true,
    tea: false,
    breath: false,
  });

  const waterPlant = (id: string) => {
    setPlants((prev) =>
      prev.map((p) => (p.id === id ? { ...p, moisture: Math.min(92, p.moisture + 22) } : p))
    );
  };

  const toggleRitual = (id: string) => {
    setDoneRituals((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredPlants = plants.filter((p) => {
    if (filter === "needs_water") return p.moisture < 55;
    if (filter === "thriving") return p.moisture >= 55;
    return true;
  });

  const avgMoisture = Math.round(plants.reduce((sum, p) => sum + p.moisture, 0) / plants.length);
  const ritualDoneCount = Object.values(doneRituals).filter(Boolean).length;
  const harmonyPct = Math.min(100, Math.round(avgMoisture * 0.6 + (ritualDoneCount / 4) * 40));

  return (
    <div className="bio-canvas min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Conservatory Header & Telemetry */}
        <BioCard tone="linen" shape="pebble" className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-2">
              <BioBadge tone="sage">
                <BioIcon icon={Sprout} size="xs" />
                {t.badge}
              </BioBadge>
              <h1
                style={{ fontFamily: "var(--bio-font-display)" }}
                className="text-2xl font-semibold text-[var(--bio-ink)] sm:text-3xl"
              >
                {t.title}
              </h1>
              <p className="max-w-xl text-xs leading-relaxed text-[var(--bio-ink-secondary)] sm:text-sm">
                {t.subtitle}
              </p>
            </div>

            <div className="bio-oat-surface bio-stone min-w-[160px] space-y-1.5 px-4 py-3">
              <div className="flex items-center justify-between gap-3 text-xs font-semibold text-[var(--bio-ink-secondary)]">
                <span>{t.harmonyLabel}</span>
                <span className="font-mono text-[var(--bio-sage-ink)] tabular-nums">
                  {harmonyPct}%
                </span>
              </div>
              <div className="h-2.5 w-full overflow-hidden rounded-full bg-[var(--bio-surface)]">
                <div
                  style={{
                    width: `${harmonyPct}%`,
                    backgroundColor: "var(--bio-sage)",
                    transition: "width 420ms var(--bio-ease-settle)",
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {t.metrics.map((m, idx) => {
              const IconComp = idx === 0 ? Thermometer : idx === 1 ? Droplets : Wind;
              return (
                <div
                  key={m.label}
                  className="bio-oat-surface bio-stone flex min-w-0 items-center justify-between gap-2 px-4 py-2.5"
                >
                  <span className="inline-flex min-w-0 items-center gap-1.5 text-xs font-medium text-[var(--bio-ink-secondary)]">
                    <BioIcon icon={IconComp} size="xs" />
                    <span className="truncate">{m.label}</span>
                  </span>
                  <span className="shrink-0 font-mono text-xs font-semibold text-[var(--bio-ink)] tabular-nums">
                    {m.value}
                  </span>
                </div>
              );
            })}
          </div>
        </BioCard>

        {/* Main Workspace Split */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left: Interactive Plant-Care Cards */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              {(["all", "needs_water", "thriving"] as FilterKey[]).map((key) => (
                <BioButton
                  key={key}
                  size="sm"
                  tone={filter === key ? "sage" : "linen"}
                  onClick={() => setFilter(key)}
                >
                  {t.filters[key]}
                </BioButton>
              ))}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {filteredPlants.map((plant) => {
                const dry = plant.moisture < 55;
                return (
                  <BioCard
                    key={plant.id}
                    tone="linen"
                    shape="pebble"
                    className="flex min-w-0 flex-col justify-between gap-4 p-4"
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-2">
                        <BioLeafSprig kind={plant.sprig} className="h-11 w-11 shrink-0" />
                        <BioBadge tone={dry ? "terracotta" : "sage"}>
                          <BioIcon icon={dry ? Droplets : Leaf} size="xs" />
                          {dry ? t.needsWaterTag : t.thrivingTag}
                        </BioBadge>
                      </div>

                      <div className="min-w-0">
                        <h2
                          style={{ fontFamily: "var(--bio-font-display)" }}
                          className="truncate text-base font-semibold text-[var(--bio-ink)]"
                        >
                          {isZh ? plant.nameZh : plant.nameEn}
                        </h2>
                        <div className="truncate text-[11px] italic text-[var(--bio-ink-muted)]">
                          {plant.botanical}
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2 text-[11px] font-medium text-[var(--bio-ink-secondary)]">
                        <span className="inline-flex items-center gap-1 rounded-full bg-[var(--bio-surface-alt)] px-2.5 py-0.5">
                          <BioIcon icon={Sun} size="xs" />
                          {isZh ? plant.lightZh : plant.lightEn}
                        </span>
                        <span className="truncate rounded-full bg-[var(--bio-surface-alt)] px-2.5 py-0.5">
                          {isZh ? plant.spotZh : plant.spotEn}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2.5 pt-1">
                      <div className="flex items-center justify-between text-xs font-semibold">
                        <span className="text-[var(--bio-ink-muted)]">{t.moistureLabel}</span>
                        <span className="font-mono text-[var(--bio-ink)] tabular-nums">
                          {plant.moisture}%
                        </span>
                      </div>
                      <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--bio-surface-alt)]">
                        <div
                          style={{
                            width: `${plant.moisture}%`,
                            backgroundColor: dry ? "var(--bio-terracotta)" : "var(--bio-sage)",
                            transition: "width 400ms var(--bio-ease-settle)",
                          }}
                          className="h-full rounded-full"
                        />
                      </div>

                      <BioButton
                        size="sm"
                        tone={dry ? "terracotta" : "oat"}
                        className="w-full"
                        onClick={() => waterPlant(plant.id)}
                        disabled={plant.moisture >= 90}
                      >
                        <BioIcon icon={Droplets} size="xs" />
                        {plant.moisture >= 90 ? t.mistedBtn : t.waterBtn}
                      </BioButton>
                    </div>
                  </BioCard>
                );
              })}
            </div>
          </div>

          {/* Right: Mindful Ritual Checklist & Weekly Sunlight Bars */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <BioCard tone="linen" shape="leaf" className="space-y-3.5 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2
                  style={{ fontFamily: "var(--bio-font-display)" }}
                  className="text-base font-semibold text-[var(--bio-ink)]"
                >
                  {t.ritualsTitle}
                </h2>
                <BioBadge tone="sage">
                  <span className="font-mono tabular-nums">{ritualDoneCount}/4</span>
                </BioBadge>
              </div>

              <div className="space-y-2">
                {t.rituals.map((ritual) => {
                  const checked = Boolean(doneRituals[ritual.id]);
                  return (
                    <button
                      key={ritual.id}
                      type="button"
                      onClick={() => toggleRitual(ritual.id)}
                      style={{
                        backgroundColor: checked
                          ? "var(--bio-sage-soft)"
                          : "var(--bio-surface-alt)",
                        borderColor: checked ? "var(--bio-sage)" : "var(--bio-border)",
                      }}
                      className="bio-interactive bio-stone flex w-full cursor-pointer items-center justify-between gap-3 border px-3.5 py-2.5 text-left"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{
                            backgroundColor: checked ? "var(--bio-sage)" : "var(--bio-surface)",
                            color: checked ? "var(--bio-on-sage)" : "var(--bio-ink-muted)",
                          }}
                          className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full border border-[var(--bio-border)]"
                        >
                          {checked ? <Check size={12} strokeWidth={2.6} /> : <Sprout size={11} />}
                        </span>
                        <span
                          className={`truncate text-xs font-semibold ${
                            checked
                              ? "text-[var(--bio-sage-ink)] line-through opacity-85"
                              : "text-[var(--bio-ink)]"
                          }`}
                        >
                          {ritual.label}
                        </span>
                      </div>
                      <span className="shrink-0 font-mono text-[10px] font-medium text-[var(--bio-ink-muted)] tabular-nums">
                        {ritual.time}
                      </span>
                    </button>
                  );
                })}
              </div>
            </BioCard>

            {/* Weekly Sunlight Rhythm */}
            <BioCard tone="oat" shape="stone" className="space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--bio-ink)]">
                  <BioIcon icon={CloudSun} size="sm" />
                  {t.sunTitle}
                </span>
                <span className="font-mono text-xs font-semibold text-[var(--bio-ochre-ink)] tabular-nums">
                  {isZh ? "日均 6.3h" : "6.3h avg"}
                </span>
              </div>

              <div className="grid grid-cols-7 items-end gap-2 pt-2">
                {WEEKLY_SUN.map((hrs, idx) => {
                  const pct = Math.round((hrs / 8) * 100);
                  const peak = hrs >= 7;
                  return (
                    <div key={t.days[idx]} className="flex min-w-0 flex-col items-center gap-1.5">
                      <span className="font-mono text-[10px] text-[var(--bio-ink-muted)] tabular-nums">
                        {hrs}
                      </span>
                      <div className="flex h-24 w-full items-end rounded-full bg-[var(--bio-surface)] p-1">
                        <div
                          style={{
                            height: `${pct}%`,
                            backgroundColor: peak ? "var(--bio-terracotta)" : "var(--bio-sage)",
                          }}
                          className="w-full rounded-full transition-all duration-300"
                        />
                      </div>
                      <span className="truncate text-[10px] font-semibold text-[var(--bio-ink-secondary)]">
                        {t.days[idx]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </BioCard>
          </div>
        </div>
      </div>
    </div>
  );
}
