import { Activity, Check, Compass, Copy, Gauge, Radio, Radar, Sparkles, Waves } from "lucide-react";
import * as React from "react";
import {
  BlmBadge,
  BlmButton,
  BlmChannelSwitcher,
  BlmContourBackdrop,
  BlmIcon,
  BlmMedusaMark,
  BlmMembraneCard,
  BlmSonarGauge,
  blmChannelClass,
  type BlmChannelId,
  type BlmLocale,
} from "../primitives";

interface DepthZoneBrief {
  id: "meso" | "bathy" | "abyss";
  code: string;
  depthMeters: number;
  wavelengthNm: number;
  tone: "cyan" | "violet" | "plankton";
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  title: { zh: string; en: string };
  summary: { zh: string; en: string };
  metric: string;
}

const DEPTH_ZONES: DepthZoneBrief[] = [
  {
    id: "meso",
    code: "ZONE 01 · 200–1,000 M",
    depthMeters: 680,
    wavelengthNm: 472,
    tone: "cyan",
    icon: Waves,
    title: { zh: "中层暮光水母带", en: "Mesopelagic Medusa Shelf" },
    summary: {
      zh: "微弱蓝光穿透边界，冠水母与栉水母以 472 nm 荧光青脉冲展开垂直洄游。",
      en: "Fading twilight boundary where coronate medusae and ctenophores pulse at 472 nm during vertical migration.",
    },
    metric: "6.9 MPa · 6.2 °C",
  },
  {
    id: "bathy",
    code: "ZONE 02 · 1,000–3,500 M",
    depthMeters: 2640,
    wavelengthNm: 418,
    tone: "violet",
    icon: Sparkles,
    title: { zh: "深层午夜发光膜带", en: "Bathypelagic Midnight Zone" },
    summary: {
      zh: "零自然日光、绝对静水高压，76% 水体生物依靠荧光素酶释放冷光蓝紫波谱。",
      en: "Zero sunlight under crushing hydrostatic load, where 76% of water-column species emit cold cyan-violet luciferin light.",
    },
    metric: "26.7 MPa · 2.4 °C",
  },
  {
    id: "abyss",
    code: "ZONE 03 · 3,500–4,800 M",
    depthMeters: 4280,
    wavelengthNm: 486,
    tone: "plankton",
    icon: Radar,
    title: { zh: "深渊海沟声呐观测带", en: "Abyssopelagic Trench Basin" },
    summary: {
      zh: "ROV 潜器沿热液等深线巡航，通过低频声呐同心涟漪记录深渊底栖冷光集群。",
      en: "ROV hulls glide along abyssal bathymetry contours, mapping benthic photophore colonies with concentric acoustic sonar.",
    },
    metric: "43.2 MPa · 1.5 °C",
  },
];

export default function CyberBioluminescentLanding({ locale = "zh" }: { locale?: BlmLocale }) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<BlmChannelId>("cyan");
  const [zoneId, setZoneId] = React.useState<DepthZoneBrief["id"]>("bathy");
  const [copied, setCopied] = React.useState(false);

  const activeZone = DEPTH_ZONES.find((z) => z.id === zoneId) ?? DEPTH_ZONES[1];
  const activeWavelength = channel === "cyan" ? 472 : 418;
  const rovCommand = `pelagos-rov dive --station PLG-04 --depth ${activeZone.depthMeters}m --band ${activeWavelength}nm`;

  const handleCopyCommand = () => {
    setCopied(true);
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(rovCommand).catch(() => undefined);
    }
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Top Observatory Navigation Strip */}
        <header className="blm-panel flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <BlmMedusaMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="blm-display truncate text-[16px] font-bold text-[var(--blm-ink)]">
                {isZh ? "深渊浮光四号 · PELAGOS-IV" : "PELAGOS-IV OBSERVATORY"}
              </div>
              <div className="blm-mono truncate text-[11px] text-[var(--blm-ink-muted)]">
                {isZh
                  ? "马里亚纳深渊遥测母站 · ROV MEDUSA-09 在线"
                  : "BATHYPELAGIC TELEMETRY STATION · ROV MEDUSA-09 ONLINE"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BlmBadge tone="plankton">
              <span className="blm-pulse-beacon h-1.5 w-1.5 rounded-full bg-[var(--blm-plankton)]" />
              <span>{isZh ? "声呐链路稳定" : "SONAR LOCKED"}</span>
            </BlmBadge>
            <BlmChannelSwitcher channel={channel} onChange={setChannel} locale={locale} />
          </div>
        </header>

        {/* Hero Stage: Organic Contour Membrane + Live Sonar Pressure Gauge */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <BlmMembraneCard active className="relative lg:col-span-7">
            <BlmContourBackdrop className="absolute inset-x-0 bottom-0 h-44 w-full opacity-80" />
            <div className="relative z-10 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <BlmBadge tone="channel">TN-BRAND-169 · PLG-04</BlmBadge>
                <BlmBadge tone="violet">
                  {isZh ? "深海生物荧光遥测" : "BATHYPELAGIC BIOLUMINESCENCE"}
                </BlmBadge>
              </div>

              <div className="space-y-3">
                <h1 className="blm-display text-[28px] leading-[1.12] font-extrabold text-[var(--blm-ink)] sm:text-[38px]">
                  {isZh
                    ? "在四千米静默深海里，聆听冷光等深膜的脉动。"
                    : "Read the living cold-light telemetry of the four-kilometer abyss."}
                </h1>
                <p className="max-w-[54ch] text-[14.5px] leading-[1.68] text-[var(--blm-ink-sub)]">
                  {isZh
                    ? "PELAGOS-IV 以海沟靛蓝为渊底、水母荧光青与浮游紫为双频光谱，用有机等深曲线与静水压声呐仪重构深海科研终端，并可一键切换至日照浅礁远洋浅色模式。"
                    : "PELAGOS-IV layers luminous jellyfish cyan and pelagic violet photophores over abyssal trench indigo—pairing undulating bathymetric membranes with acoustic pressure telemetry across dark abyss and sunlit reef light modes."}
                </p>
              </div>

              {/* Depth Layer Selector Pills */}
              <div className="space-y-2">
                <div className="blm-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--blm-ink-muted)] uppercase">
                  {isZh ? "切换当前观测水层" : "SELECT ACTIVE BATHYMETRIC STRATUM"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {DEPTH_ZONES.map((z) => (
                    <BlmButton
                      key={z.id}
                      variant="outline"
                      size="sm"
                      selected={zoneId === z.id}
                      onClick={() => setZoneId(z.id)}
                    >
                      <BlmIcon icon={z.icon} size="xs" />
                      <span>{isZh ? z.title.zh : z.title.en}</span>
                    </BlmButton>
                  ))}
                </div>
              </div>

              {/* ROV Dispatch Command Bar */}
              <div className="blm-chamber flex flex-col gap-2.5 p-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 overflow-x-auto">
                  <code className="blm-mono block text-[12px] whitespace-nowrap text-[var(--blm-channel-text)]">
                    $ {rovCommand}
                  </code>
                </div>
                <BlmButton
                  variant="primary"
                  size="sm"
                  onClick={handleCopyCommand}
                  className="shrink-0"
                >
                  <BlmIcon icon={copied ? Check : Copy} size="xs" />
                  <span>
                    {copied
                      ? isZh
                        ? "已复制指令"
                        : "Copied"
                      : isZh
                        ? "复制潜航指令"
                        : "Copy Dive"}
                  </span>
                </BlmButton>
              </div>
            </div>
          </BlmMembraneCard>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <BlmMembraneCard active>
              <BlmSonarGauge
                depthMeters={activeZone.depthMeters}
                wavelengthNm={activeWavelength}
                pingActive
                locale={locale}
              />
              <div className="mt-4 grid grid-cols-3 gap-2.5">
                <div className="blm-deck p-2.5">
                  <div className="blm-mono text-[10px] text-[var(--blm-ink-muted)] uppercase">
                    {isZh ? "激发峰" : "PEAK"}
                  </div>
                  <div className="blm-mono mt-0.5 text-[14px] font-bold text-[var(--blm-channel-text)]">
                    {activeWavelength} nm
                  </div>
                </div>
                <div className="blm-deck p-2.5">
                  <div className="blm-mono text-[10px] text-[var(--blm-ink-muted)] uppercase">
                    {isZh ? "耐压壳" : "HULL"}
                  </div>
                  <div className="blm-mono mt-0.5 text-[14px] font-bold text-[var(--blm-ink)]">
                    99.4%
                  </div>
                </div>
                <div className="blm-deck p-2.5">
                  <div className="blm-mono text-[10px] text-[var(--blm-ink-muted)] uppercase">
                    {isZh ? "溶氧度" : "O₂"}
                  </div>
                  <div className="blm-mono mt-0.5 text-[14px] font-bold text-[var(--blm-plankton-text)]">
                    3.4 mL/L
                  </div>
                </div>
              </div>
            </BlmMembraneCard>
          </div>
        </section>

        {/* Three Pelagic Stratum Briefings */}
        <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
          {DEPTH_ZONES.map((zone) => {
            const isSelected = zone.id === zoneId;
            return (
              <BlmMembraneCard key={zone.id} active={isSelected}>
                <div className="flex h-full flex-col justify-between gap-4">
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <BlmBadge tone={zone.tone}>{zone.code}</BlmBadge>
                      <BlmIcon
                        icon={zone.icon}
                        size="md"
                        className="text-[var(--blm-channel-text)]"
                      />
                    </div>
                    <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                      {isZh ? zone.title.zh : zone.title.en}
                    </h2>
                    <p className="text-[13.5px] leading-relaxed text-[var(--blm-ink-sub)]">
                      {isZh ? zone.summary.zh : zone.summary.en}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--blm-border-faint)] pt-3">
                    <span className="blm-mono text-[12px] font-semibold text-[var(--blm-ink-muted)]">
                      {zone.metric}
                    </span>
                    <button
                      type="button"
                      onClick={() => setZoneId(zone.id)}
                      className="blm-transition blm-mono cursor-pointer text-[12px] font-semibold text-[var(--blm-channel-text)] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blm-channel)]"
                    >
                      {isSelected
                        ? isZh
                          ? "● 当前跟踪"
                          : "● TRACKING"
                        : isZh
                          ? "锁定水层 →"
                          : "LOCK ZONE →"}
                    </button>
                  </div>
                </div>
              </BlmMembraneCard>
            );
          })}
        </section>

        {/* Bottom Acoustic Telemetry Status Footer */}
        <footer className="blm-panel flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12px]">
          <div className="flex flex-wrap items-center gap-4 text-[var(--blm-ink-sub)]">
            <span className="inline-flex items-center gap-1.5">
              <BlmIcon icon={Compass} size="xs" className="text-[var(--blm-channel-text)]" />
              <span className="blm-mono">11°21&apos;N 142°12&apos;E</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BlmIcon icon={Gauge} size="xs" className="text-[var(--blm-violet-text)]" />
              <span className="blm-mono">{activeZone.depthMeters} m</span>
            </span>
            <span className="inline-flex items-center gap-1.5">
              <BlmIcon icon={Activity} size="xs" className="text-[var(--blm-plankton-text)]" />
              <span>{isZh ? "光学采样 24 Hz" : "Photophore Capture 24 Hz"}</span>
            </span>
          </div>
          <span className="blm-mono inline-flex items-center gap-1.5 text-[var(--blm-ink-muted)]">
            <BlmIcon icon={Radio} size="xs" />
            <span>PELAGOS-IV · BATHYPELAGIC ARCHIVE</span>
          </span>
        </footer>
      </div>
    </div>
  );
}
