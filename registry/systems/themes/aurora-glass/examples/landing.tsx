import {
  ArrowRight,
  Bell,
  Check,
  CloudMoon,
  Compass,
  Eye,
  MapPin,
  Radio,
  Sparkles,
  Telescope,
  Wind,
} from "lucide-react";
import * as React from "react";
import {
  AurButton,
  AurCrestMark,
  AurGlassPanel,
  AurIcon,
  AurLuminousBadge,
  AurMetricMeter,
  AurSegmented,
  AurShell,
  type AurLocale,
  type AurMood,
} from "../primitives";

interface StationForecast {
  id: "tromso" | "abisko" | "reykjavik" | "yellowknife";
  mood: AurMood;
  nameZh: string;
  nameEn: string;
  coords: string;
  kp: string;
  kpPct: number;
  solarWind: string;
  bz: string;
  cloudClearPct: number;
  windowZh: string;
  windowEn: string;
  outlookZh: string;
  outlookEn: string;
  tone: "teal" | "indigo" | "rose";
}

const STATIONS: StationForecast[] = [
  {
    id: "tromso",
    mood: "boreal",
    nameZh: "特罗姆瑟峡湾站",
    nameEn: "Tromsø Fjord Station",
    coords: "69.65° N · 18.96° E",
    kp: "Kp 5.4",
    kpPct: 78,
    solarWind: "548 km/s",
    bz: "-6.8 nT",
    cloudClearPct: 92,
    windowZh: "今晚 22:15 – 02:40 澄澈高发",
    windowEn: "Tonight 22:15 – 02:40 Clear Peak",
    outlookZh: "北地平线已出现稳定翡翠弧带，午夜前后预计迎来主亚暴爆发，肉眼可见度极佳。",
    outlookEn:
      "Steady emerald arc forming over the northern fjord with a main substorm break expected around midnight.",
    tone: "teal",
  },
  {
    id: "abisko",
    mood: "cosmic",
    nameZh: "阿比斯库蓝洞台",
    nameEn: "Abisko Sky Reserve",
    coords: "68.35° N · 18.83° E",
    kp: "Kp 6.1",
    kpPct: 88,
    solarWind: "612 km/s",
    bz: "-9.2 nT",
    cloudClearPct: 96,
    windowZh: "今晚 21:40 – 03:10 全天冠冕",
    windowEn: "Tonight 21:40 – 03:10 Overhead Corona",
    outlookZh: "山地微气候带来近乎无云的干爽夜空，高能粒子流正向天顶扩展，适合广角延时记录。",
    outlookEn:
      "Rain-shadow microclimate delivers crystal-clear zenith skies as energetic ribbons expand directly overhead.",
    tone: "indigo",
  },
  {
    id: "reykjavik",
    mood: "dawn",
    nameZh: "斯奈山海岸观测点",
    nameEn: "Snæfellsnes Coast Watch",
    coords: "64.86° N · 23.78° W",
    kp: "Kp 6.8",
    kpPct: 94,
    solarWind: "685 km/s",
    bz: "-11.4 nT",
    cloudClearPct: 84,
    windowZh: "今晚 23:00 – 02:20 强磁暴",
    windowEn: "Tonight 23:00 – 02:20 G2 Storm",
    outlookZh: "高纬日冕物质抛射抵达磁层，高空氧原子激发罕见洋红与深紫垂幕，海岸视野开阔。",
    outlookEn:
      "Arriving coronal stream sparks rare crimson and violet upper-altitude curtains along the open Atlantic horizon.",
    tone: "rose",
  },
  {
    id: "yellowknife",
    mood: "boreal",
    nameZh: "黄刀大奴湖观测营",
    nameEn: "Yellowknife Lake Camp",
    coords: "62.45° N · 114.37° W",
    kp: "Kp 5.0",
    kpPct: 72,
    solarWind: "510 km/s",
    bz: "-5.1 nT",
    cloudClearPct: 95,
    windowZh: "今晚 22:30 – 03:30 持续活跃",
    windowEn: "Tonight 22:30 – 03:30 Sustained Arc",
    outlookZh: "寒带高压稳固维持通透大气视宁度，连续四小时具备高概率极光跃动。",
    outlookEn:
      "Arctic high pressure locks in crystalline seeing with four uninterrupted hours of active dancing arcs.",
    tone: "teal",
  },
];

export default function AuroraGlassLandingExample({ locale = "zh" }: { locale?: AurLocale }) {
  const isZh = locale === "zh";

  const [stationId, setStationId] = React.useState<StationForecast["id"]>("tromso");
  const [alertSubscribed, setAlertSubscribed] = React.useState<boolean>(false);
  const [alertLoading, setAlertLoading] = React.useState<boolean>(false);

  const station = STATIONS.find((s) => s.id === stationId) ?? STATIONS[0];

  const handleToggleAlert = () => {
    if (alertSubscribed) {
      setAlertSubscribed(false);
      return;
    }
    setAlertLoading(true);
    window.setTimeout(() => {
      setAlertLoading(false);
      setAlertSubscribed(true);
    }, 520);
  };

  return (
    <AurShell mood={station.mood} className="min-h-[720px]">
      <div className="mx-auto max-w-[1220px] space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Authentic Floating Observatory Navigation Bar */}
        <header>
          <AurGlassPanel
            tier="elevated"
            prism
            className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span className="aur-glass-subtle inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[var(--aur-teal-ink)]">
                <AurCrestMark className="h-5 w-5" />
              </span>
              <div className="min-w-0">
                <div className="aur-font-display truncate text-sm font-bold tracking-[-0.01em] text-[var(--aur-ink)]">
                  {isZh ? "Solis 极境星穹台" : "Solis Observatory"}
                </div>
                <div className="aur-font-mono truncate text-[10px] text-[var(--aur-ink-muted)]">
                  {isZh
                    ? "北纬 62°–70° 实时极光预报网络"
                    : "ARCTIC AURORA FORECAST NETWORK · 62°–70° N"}
                </div>
              </div>
            </div>

            <nav
              aria-label={isZh ? "主导航" : "Primary navigation"}
              className="hidden items-center gap-5 text-xs font-medium text-[var(--aur-ink-secondary)] md:flex"
            >
              <span>{isZh ? "今晚预报" : "Tonight"}</span>
              <span>{isZh ? "全天观测站" : "Stations"}</span>
              <span>{isZh ? "太阳风实况" : "Solar Wind"}</span>
              <span>{isZh ? "摄影指南" : "Field Notes"}</span>
            </nav>

            <AurButton
              size="sm"
              variant={alertSubscribed ? "glass" : "aurora"}
              loading={alertLoading}
              onClick={handleToggleAlert}
            >
              <AurIcon icon={alertSubscribed ? Check : Bell} size="xs" />
              <span>
                {alertSubscribed
                  ? isZh
                    ? "已开启亚暴提醒"
                    : "Storm Alerts On"
                  : isZh
                    ? "订阅今夜极光提醒"
                    : "Enable Storm Alerts"}
              </span>
            </AurButton>
          </AurGlassPanel>
        </header>

        {/* Main Observatory Forecast Hero */}
        <AurGlassPanel tier="base" prism className="p-5 sm:p-8">
          <div className="grid grid-cols-1 items-center gap-7 lg:grid-cols-12">
            {/* Left: Narrative + Station Switcher */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <AurLuminousBadge tone={station.tone}>
                  <AurIcon icon={Radio} size="xs" />
                  <span>{isZh ? `实况地磁 ${station.kp}` : `LIVE GEOMAGNETIC ${station.kp}`}</span>
                </AurLuminousBadge>
                <AurLuminousBadge tone="neutral">
                  <AurIcon icon={MapPin} size="xs" />
                  <span>{station.coords}</span>
                </AurLuminousBadge>
              </div>

              <h1 className="aur-font-display text-2xl leading-[1.12] font-bold tracking-[-0.025em] text-[var(--aur-ink)] sm:text-[40px]">
                {isZh
                  ? "在太阳风抵达大气层前，为你锁定最清澈的极夜窗口。"
                  : "Know the exact hour the northern sky breaks open."}
              </h1>

              <p className="max-w-[56ch] text-xs leading-relaxed text-[var(--aur-ink-secondary)] sm:text-sm">
                {isZh
                  ? "Solis 融合 L1 拉格朗日点卫星太阳风数据、北极圈 14 座全天相机与逐小时高空云图，提前 45 分钟推送高概率极光爆发预警，让每一次追光都不再盲等。"
                  : "Solis fuses L1 satellite solar-wind readings, 14 Arctic all-sky cameras, and hourly cloud-ceiling maps to deliver 45-minute substorm alerts before the horizon ignites."}
              </p>

              {/* Organic Station Switcher (shifts atmospheric sky hue naturally) */}
              <div className="space-y-2 pt-1">
                <div className="text-[11px] font-semibold text-[var(--aur-ink-muted)]">
                  {isZh ? "切换实时观测站点" : "Inspect Live Polar Station"}
                </div>
                <AurSegmented
                  value={stationId}
                  onChange={setStationId}
                  ariaLabel={isZh ? "观测站点选择" : "Observatory station"}
                  options={STATIONS.map((s) => ({
                    value: s.id,
                    label: isZh ? s.nameZh : s.nameEn,
                  }))}
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <AurButton
                  size="lg"
                  variant="aurora"
                  loading={alertLoading}
                  onClick={handleToggleAlert}
                >
                  <AurIcon icon={alertSubscribed ? Check : Sparkles} size="sm" />
                  <span>
                    {alertSubscribed
                      ? isZh
                        ? `已订阅 ${station.nameZh} 预警`
                        : `Subscribed to ${station.nameEn}`
                      : isZh
                        ? "预约今夜追光播报"
                        : "Start Tonight's Watch"}
                  </span>
                </AurButton>
                <AurButton
                  size="lg"
                  variant="glass"
                  onClick={() => {
                    const idx = STATIONS.findIndex((s) => s.id === stationId);
                    const next = STATIONS[(idx + 1) % STATIONS.length];
                    setStationId(next.id);
                  }}
                >
                  <AurIcon icon={Compass} size="sm" />
                  <span>{isZh ? "巡检下一站点" : "Next Arctic Station"}</span>
                  <AurIcon icon={ArrowRight} size="xs" />
                </AurButton>
              </div>
            </div>

            {/* Right: Layered Floating Telemetry Stack */}
            <div className="min-w-0 space-y-3.5 lg:col-span-5">
              <AurGlassPanel tier="elevated" prism className="space-y-4 p-5">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <div className="aur-font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--aur-teal-ink)]">
                      {isZh ? station.windowZh : station.windowEn}
                    </div>
                    <h2 className="aur-font-display mt-1 truncate text-lg font-bold text-[var(--aur-ink)]">
                      {isZh ? station.nameZh : station.nameEn}
                    </h2>
                  </div>
                  <div className="aur-glass-subtle flex h-14 w-14 shrink-0 flex-col items-center justify-center rounded-2xl">
                    <span className="aur-font-mono text-sm font-bold text-[var(--aur-ink)]">
                      {station.kp.replace("Kp ", "")}
                    </span>
                    <span className="aur-font-mono text-[9px] text-[var(--aur-ink-muted)]">
                      KP IDX
                    </span>
                  </div>
                </div>

                <p className="text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                  {isZh ? station.outlookZh : station.outlookEn}
                </p>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="rounded-xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--aur-ink-muted)]">
                      <AurIcon icon={Wind} size="xs" />
                      <span>{isZh ? "太阳风速" : "Solar Wind"}</span>
                    </div>
                    <div className="aur-font-mono mt-1 text-sm font-bold text-[var(--aur-ink)]">
                      {station.solarWind}
                    </div>
                  </div>
                  <div className="rounded-xl border border-[var(--aur-border)] bg-[var(--aur-glass-well)] p-3">
                    <div className="flex items-center gap-1.5 text-[11px] text-[var(--aur-ink-muted)]">
                      <AurIcon icon={Compass} size="xs" />
                      <span>{isZh ? "行星际磁场 Bz" : "IMF Bz South"}</span>
                    </div>
                    <div className="aur-font-mono mt-1 text-sm font-bold text-[var(--aur-teal-ink)]">
                      {station.bz}
                    </div>
                  </div>
                </div>

                <div className="space-y-2.5 pt-1">
                  <AurMetricMeter
                    label={isZh ? "地磁爆发概率" : "Substorm Probability"}
                    valueText={`${station.kpPct}%`}
                    percent={station.kpPct}
                    tone={
                      station.tone === "rose"
                        ? "rose"
                        : station.tone === "indigo"
                          ? "violet"
                          : "teal"
                    }
                  />
                  <AurMetricMeter
                    label={isZh ? "高空晴朗视宁度" : "Clear Sky Window"}
                    valueText={`${station.cloudClearPct}%`}
                    percent={station.cloudClearPct}
                    tone="teal"
                  />
                </div>
              </AurGlassPanel>

              {/* Secondary Recessed Satellite Strip */}
              <AurGlassPanel
                tier="subtle"
                className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
              >
                <span className="inline-flex items-center gap-2 text-[var(--aur-ink-secondary)]">
                  <AurIcon icon={Telescope} size="xs" className="text-[var(--aur-accent-ink)]" />
                  <span>{isZh ? "DSCOVR 卫星遥测实时回传" : "DSCOVR L1 live solar telemetry"}</span>
                </span>
                <span className="aur-font-mono font-semibold text-[var(--aur-ok)]">
                  {isZh ? "38 分钟前抵达" : "38m lead time"}
                </span>
              </AurGlassPanel>
            </div>
          </div>
        </AurGlassPanel>

        {/* Bottom 3-Column Live Viewing Conditions Strip */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {[
            {
              icon: CloudMoon,
              tone: "teal" as const,
              badgeZh: "云层雷达",
              badgeEn: "CLOUD RADAR",
              titleZh: "逐 15 分钟峡湾云隙追踪",
              titleEn: "15-Minute Fjord Cloud-Break Map",
              bodyZh:
                "结合红外云顶温度与本地风向预测，自动标出车程 40 分钟内最可能放晴的观星谷地。",
              bodyEn:
                "Combines infrared cloud-top feeds with valley wind shifts to pinpoint clear dark-sky clearings within a 40-minute drive.",
            },
            {
              icon: Eye,
              tone: "indigo" as const,
              badgeZh: "全天鱼眼",
              badgeEn: "ALL-SKY CAM",
              titleZh: "14 座北极站实时广角天穹",
              titleEn: "14 Live Arctic Horizon Feeds",
              bodyZh:
                "无需彻夜守候在寒风里，直接查看阿比斯库与特罗姆瑟全天鱼眼实拍，等绿弧升起再出发。",
              bodyEn:
                "Inspect live all-sky horizon frames from Abisko and Tromsø before stepping outside into sub-zero wind.",
            },
            {
              icon: Bell,
              tone: "rose" as const,
              badgeZh: "亚暴预警",
              badgeEn: "SUBSTORM ALERT",
              titleZh: "磁场南偏即刻唤醒通知",
              titleEn: "Southward Bz Instant Wake-Up",
              bodyZh:
                "当行星际磁场 Bz 连续 20 分钟低于 -6 nT 且站点晴朗率超 75% 时，仅发送一条精准唤醒通知。",
              bodyEn:
                "Receive one quiet, high-confidence alert the moment southward Bz drops below -6 nT under clear skies.",
            },
          ].map((card) => (
            <AurGlassPanel key={card.badgeEn} tier="base" className="min-w-0 space-y-3 p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="aur-glass-elevated inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--aur-ink)]">
                  <AurIcon icon={card.icon} size="md" />
                </span>
                <AurLuminousBadge tone={card.tone}>
                  {isZh ? card.badgeZh : card.badgeEn}
                </AurLuminousBadge>
              </div>
              <h3 className="aur-font-display text-sm font-bold text-[var(--aur-ink)]">
                {isZh ? card.titleZh : card.titleEn}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--aur-ink-secondary)]">
                {isZh ? card.bodyZh : card.bodyEn}
              </p>
            </AurGlassPanel>
          ))}
        </section>
      </div>
    </AurShell>
  );
}
