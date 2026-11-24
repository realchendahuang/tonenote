import { Anchor, ArrowRight, Compass, Radio, Waves } from "lucide-react";
import * as React from "react";
import {
  NrtAdmiraltySeal,
  NrtBadge,
  NrtButton,
  NrtChartFrame,
  NrtCompassRose,
  NrtIcon,
  NrtSeaChartPlate,
  NrtSoundingScale,
  type NrtChartPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface AdmiraltyPlate {
  id: string;
  chartNo: string;
  coords: string;
  scale: string;
  heading: number;
  lightCode: string;
  plate: NrtChartPlateId;
  band: "seafoam" | "sandbank" | "shoal";
  title: { zh: string; en: string };
  channel: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const CHARTS: AdmiraltyPlate[] = [
  {
    id: "northreach",
    chartNo: "NHO-1842 · BA 417",
    coords: "50°04'18\"N 005°42'36\"W",
    scale: "1:25,000",
    heading: 248,
    lightCode: "Fl(2) W 10s 18M",
    plate: "strait-soundings",
    band: "seafoam",
    title: {
      zh: "北岬主航道水深测深与灯塔扇区图",
      en: "Northreach Main Strait Soundings & Light Sector",
    },
    channel: {
      zh: "最低天文潮面（LAT） · 最小水深 14.6 米",
      en: "Lowest Astronomical Tide (LAT) · Controlling Depth 14.6 m",
    },
    summary: {
      zh: "采用海军部标准淡海沫绿海域与五噚淡蓝等深区，配双闪白光灯塔扇区及 16 方位恒向线罗盘玫瑰，清晰标示主航道与近岸暗礁界线。",
      en: "Drafted in classic Admiralty seafoam and 5-fathom bathymetric blue, uniting twin-flash lighthouse arcs and a 16-point rhumb compass rose over tabular depth soundings.",
    },
  },
  {
    id: "gannet",
    chartNo: "NHO-1842 · BA 429",
    coords: "50°19'04\"N 005°18'52\"W",
    scale: "1:15,000",
    heading: 112,
    lightCode: "Oc R 6s 12M",
    plate: "sandbank-shoals",
    band: "sandbank",
    title: {
      zh: "塘鹅干出沙洲与潮间浅滩复测图",
      en: "Gannet Drying Sandbank & Intertidal Shoal Survey",
    },
    channel: {
      zh: "干出高程 +1.8 米 · 右舷航标浮筒锁定",
      en: "Drying Height +1.8 m · Starboard Buoyage Verified",
    },
    summary: {
      zh: "以温润沙洲米黄（Sandbank Buff）区分低潮干出区域，结合虚线等深线与密集等宽水深读数，协助引航员在强潮差海域安全绕行。",
      en: "Drying shoal contours tinted in warm sandbank buff alongside dashed depth curves and tabular soundings for safe pilotage across strong spring-tide currents.",
    },
  },
  {
    id: "haven",
    chartNo: "NHO-1842 · BA 452",
    coords: "49°58'41\"N 005°51'14\"W",
    scale: "1:12,500",
    heading: 315,
    lightCode: "Iso G 4s 10M",
    plate: "harbor-approach",
    band: "shoal",
    title: {
      zh: "深水锚地进港导标与夜间舰桥图",
      en: "Deepwater Anchorage Approach & Night-Bridge Plot",
    },
    channel: {
      zh: "推荐进港恒向线 315°T · 锚地底质细砂",
      en: "Recommended Leading Line 315°T · Fine Sand Holding Ground",
    },
    summary: {
      zh: "面向夜间舰桥与近岸引航任务设计，支持白昼海图与暗夜深蓝海图桌一键切换，保持灯塔扇区与水深数值在低照度下的高辨识度。",
      en: "Engineered for coastal harbor pilotage across both daylight chartrooms and nocturnal bridge tables with clear legibility on every sounding and beacon code.",
    },
  },
];

export default function MaritimeNauticalLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(CHARTS[0].id);
  const [showRhumb, setShowRhumb] = React.useState(true);
  const [showLightSector, setShowLightSector] = React.useState(true);
  const [activeNotice, setActiveNotice] = React.useState(0);

  const active = CHARTS.find((c) => c.id === activeId) ?? CHARTS[0];

  const tenets = [
    {
      code: "01 · BATHYMETRY",
      icon: Waves,
      title: isZh ? "淡海沫绿与沙洲等深分层" : "Seafoam & Sandbank Bathymetry",
      body: isZh
        ? "克制的低饱和水域海沫绿、沙洲米黄与五噚淡蓝，让数百个等宽测深数字与等深虚线清晰可辨。"
        : "Restrained seafoam water, sandbank buff, and 5-fathom contour blue keep dense depth soundings instantaneously legible.",
    },
    {
      code: "02 · RHUMB ROSE",
      icon: Compass,
      title: isZh ? "双环恒向线罗盘玫瑰" : "Dual-Ring Rhumb Compass Rose",
      body: isZh
        ? "真北外环（000°–360°）与磁偏内环以纯 SVG 精绘，航向指针采用液浮阻尼曲线平稳归位。"
        : "True-north outer degree rings and magnetic variation inner roses rendered in crisp SVG with liquid-damped heading motion.",
    },
    {
      code: "03 · LIGHT SECTOR",
      icon: Radio,
      title: isZh ? "海军藏青与灯塔信号朱红" : "Maritime Navy & Beacon Crimson",
      body: isZh
        ? "海军藏青勾勒主航道与操作锚点，灯塔朱红仅标示闪光扇区、浅滩风险与航行警报，白昼暗夜皆清晰醒目。"
        : "Maritime navy anchors fairways and primary actions while lighthouse crimson marks sectors, hazards, and pilotage alerts clearly day and night.",
    },
  ];

  const notices = [
    {
      id: "NM-2026-114",
      zone: "BA 417",
      zh: "北岬角灯塔主扇区已更新为双闪白光 Fl(2) W 10s，射程 18 海里。",
      en: "Northreach Head Lighthouse updated to Fl(2) W 10s, nominal range 18 NM.",
      tag: isZh ? "灯质通告" : "LIGHT LIST",
      tone: "signal" as const,
    },
    {
      id: "NM-2026-118",
      zone: "BA 429",
      zh: "塘鹅沙洲西侧新测 5 米等深线向东漂移 0.2 海里，请修正水深图。",
      en: "Gannet Shoal 5m contour shifted 0.2 NM east following spring survey.",
      tag: isZh ? "水深修正" : "SOUNDING",
      tone: "brass" as const,
    },
    {
      id: "NM-2026-121",
      zone: "BA 452",
      zh: "深水锚地 3 号右舷灯浮恢复正常闪烁 Iso G 4s，主航道畅通。",
      en: "Anchorage Starboard Buoy No. 3 restored to Iso G 4s; fairway clear.",
      tag: isZh ? "航道畅通" : "FAIRWAY OK",
      tone: "kelp" as const,
    },
  ];

  return (
    <div
      className={`nrt-root min-h-full w-full overflow-x-hidden ${showRhumb ? "nrt-rhumb-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Admiralty Top Collar */}
        <header className="nrt-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <NrtAdmiraltySeal className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
                NORTHREACH HYDROGRAPHIC OFFICE · NHO-1842
              </div>
              <div className="nrt-serif text-lg font-bold text-[var(--nrt-ink)]">
                {isZh ? "北岬海军部水文海图总馆" : "Northreach Admiralty Sea Charts"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <NrtButton variant="chart" size="sm" onClick={() => setShowRhumb((v) => !v)}>
              <NrtIcon icon={Compass} size="xs" />
              <span>
                {showRhumb
                  ? isZh
                    ? "恒向线：开"
                    : "Rhumb: ON"
                  : isZh
                    ? "恒向线：关"
                    : "Rhumb: OFF"}
              </span>
            </NrtButton>
            <NrtButton variant="chart" size="sm" onClick={() => setShowLightSector((v) => !v)}>
              <NrtIcon icon={Radio} size="xs" />
              <span>
                {showLightSector
                  ? isZh
                    ? "灯塔光扇：开"
                    : "Light Sector: ON"
                  : isZh
                    ? "灯塔光扇：关"
                    : "Light Sector: OFF"}
              </span>
            </NrtButton>
            <NrtBadge tone="navy">MERCATOR · LAT</NrtBadge>
          </div>
        </header>

        {/* Hero Chart Plate Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <NrtChartFrame
            chartNo={active.chartNo}
            coords={active.coords}
            band={active.band}
            minuteCollar
            title={
              isZh ? "沧溟水深皆入尺，恒向罗盘定航程" : "Admiralty Soundings & Rhumb-Line Precision"
            }
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--nrt-ink-secondary)]">
              {isZh
                ? "承袭英国海军部铜版水文海图传统：以淡海沫绿海域、干出沙洲米黄与五噚等深浅蓝构建平静背景，借纯 SVG 恒向线罗盘玫瑰、灯塔朱红光扇与等宽水深读数呈现精准航海界面。"
                : "Rooted in British Admiralty hydrographic print traditions: pale bathymetric seafoam, sandbank buff, and 5-fathom contour washes supporting pure-SVG rhumb compass roses, crimson light sectors, and tabular soundings."}
            </p>

            {/* Chart Folio Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {CHARTS.map((chart) => {
                const selected = chart.id === active.id;
                return (
                  <NrtButton
                    key={chart.id}
                    variant={selected ? "navy" : "chart"}
                    size="sm"
                    onClick={() => setActiveId(chart.id)}
                  >
                    <span>{chart.chartNo.split("·")[1].trim()}</span>
                    <span className="nrt-mono">· {chart.scale}</span>
                  </NrtButton>
                );
              })}
            </div>

            <div className="mt-5 border border-[var(--nrt-border)] bg-[var(--nrt-bg-surface)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="nrt-serif text-lg font-bold text-[var(--nrt-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h3>
                <NrtBadge tone="signal">{active.lightCode}</NrtBadge>
              </div>
              <div className="nrt-mono mt-1 text-xs font-medium text-[var(--nrt-navy-text)]">
                {isZh ? active.channel.zh : active.channel.en}
              </div>
              <p className="mt-2 text-sm leading-relaxed text-[var(--nrt-ink-secondary)]">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4 border-t border-[var(--nrt-border)] pt-3">
                <NrtSoundingScale scale={active.scale} unit="metres" />
              </div>
            </div>
          </NrtChartFrame>

          {/* Right Column: Live Hydrographic Plate & Notices to Mariners */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <NrtChartFrame
              chartNo={`HYDROGRAPHIC PLATE · ${active.scale}`}
              coords={`COURSE ${String(active.heading).padStart(3, "0")}°T`}
              band="shoal"
              minuteCollar
            >
              <NrtSeaChartPlate
                plate={active.plate}
                showRhumb={showRhumb}
                showLightSector={showLightSector}
                heading={active.heading}
                className="nrt-chart-unroll h-52 w-full"
              />
              <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--nrt-border)] pt-3">
                <div className="flex items-center gap-3">
                  <NrtCompassRose heading={active.heading} variation={-3.2} size={64} />
                  <div className="nrt-mono text-[11px] text-[var(--nrt-ink-muted)]">
                    <div className="font-semibold text-[var(--nrt-ink)]">
                      {String(active.heading).padStart(3, "0")}° TRUE
                    </div>
                    <div>VAR 3.2°W (2026)</div>
                  </div>
                </div>
                <NrtButton
                  variant="ink"
                  size="sm"
                  onClick={() => setActiveNotice((n) => (n + 1) % notices.length)}
                >
                  <span>{isZh ? "下一条通告" : "Next Notice"}</span>
                  <NrtIcon icon={ArrowRight} size="xs" />
                </NrtButton>
              </div>
            </NrtChartFrame>

            <NrtChartFrame
              chartNo="NOTICES TO MARINERS · WEEKLY"
              coords="3 BULLETINS"
              band="sandbank"
            >
              <div className="space-y-2.5">
                {notices.map((notice, idx) => {
                  const focused = idx === activeNotice;
                  return (
                    <button
                      key={notice.id}
                      type="button"
                      onClick={() => setActiveNotice(idx)}
                      style={{
                        backgroundColor: focused ? "var(--nrt-bg-shoal)" : "var(--nrt-bg-elevated)",
                        borderColor: focused ? "var(--nrt-navy)" : "var(--nrt-border)",
                        borderRadius: "var(--nrt-radius-control)",
                      }}
                      className="nrt-transition block w-full cursor-pointer border p-3 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--nrt-navy)]"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="nrt-mono text-[11px] font-semibold text-[var(--nrt-ink)]">
                          {notice.id} · {notice.zone}
                        </span>
                        <NrtBadge tone={notice.tone}>{notice.tag}</NrtBadge>
                      </div>
                      <p className="mt-1.5 text-xs leading-relaxed text-[var(--nrt-ink-secondary)]">
                        {isZh ? notice.zh : notice.en}
                      </p>
                    </button>
                  );
                })}
              </div>
            </NrtChartFrame>
          </div>
        </div>

        {/* Bathymetry Bar & Three Tenets */}
        <div className="nrt-bathymetry-bar h-3 w-full border border-[var(--nrt-border-strong)]" />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((tenet) => (
            <div
              key={tenet.code}
              className="nrt-neatline flex min-w-0 flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)]">
                    {tenet.code}
                  </span>
                  <NrtIcon icon={tenet.icon} size="md" className="text-[var(--nrt-navy-text)]" />
                </div>
                <h3 className="nrt-serif mt-3 text-lg font-bold text-[var(--nrt-ink)]">
                  {tenet.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--nrt-ink-secondary)]">
                  {tenet.body}
                </p>
              </div>
              <div className="mt-4 flex items-center gap-1.5 border-t border-[var(--nrt-border)] pt-2.5 text-[10px] text-[var(--nrt-ink-muted)]">
                <NrtIcon icon={Anchor} size="xs" />
                <span className="nrt-mono uppercase">ADMIRALTY STANDARD · NHO-1842</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
