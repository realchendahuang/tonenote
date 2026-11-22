import * as React from "react";
import {
  AlertTriangle,
  Crosshair,
  Navigation,
  Pause,
  Play,
  Radar,
  Satellite,
  Shield,
} from "lucide-react";
import {
  HudBadge,
  HudButton,
  HudChamferPanel,
  HudIcon,
  HudRadarScope,
  HudReticleMark,
  HudTacticalSpecimen,
  HudTelemetryBar,
  threatToTone,
  type HudRadarContact,
  type HudSpecimenKind,
  type HudThreatLevel,
} from "../primitives";

type Locale = "zh" | "en";

const CONTACTS: HudRadarContact[] = [
  { id: "uav-04", code: "UAV-04", x: 142, y: 62, bearing: "044°", rangeKm: "12.8 KM" },
  { id: "orb-09", code: "SAT-09", x: 58, y: 76, bearing: "308°", rangeKm: "38.4 KM" },
  { id: "int-77", code: "BOGEY-7", x: 148, y: 136, bearing: "132°", rangeKm: "19.1 KM", hostile: true },
  { id: "rel-02", code: "RLY-02", x: 74, y: 146, bearing: "212°", rangeKm: "26.5 KM" },
];

const POSTURE_META: Record<
  HudThreatLevel,
  {
    zh: { label: string; banner: string; status: string };
    en: { label: string; banner: string; status: string };
  }
> = {
  nominal: {
    zh: {
      label: "常态 NOMINAL",
      banner: "所有轨道链路与无人侦察编队处于常态受控状态，雷达自动巡航扫描中。",
      status: "ORBITAL LOCK NOMINAL",
    },
    en: {
      label: "NOMINAL",
      banner: "All orbital relays and autonomous drone wings operating inside nominal corridor.",
      status: "ORBITAL LOCK NOMINAL",
    },
  },
  caution: {
    zh: {
      label: "警戒 CAUTION",
      banner: "扇区 132° 侦测到未识别应答信号，已自动提高雷达扫描密度并启动伴飞追踪。",
      status: "ELEVATED TRACKING",
    },
    en: {
      label: "CAUTION",
      banner: "Unidentified transponder detected along bearing 132°; elevated tracking engaged.",
      status: "ELEVATED TRACKING",
    },
  },
  alert: {
    zh: {
      label: "警报 ALERT",
      banner: "BOGEY-7 逼近 20KM 边界走廊！防卫准星已自动锁定并等待指挥官越权指令。",
      status: "PERIMETER ALERT LOCK",
    },
    en: {
      label: "ALERT",
      banner: "BOGEY-7 crossing 20 KM defense corridor. Interception reticles locked and armed.",
      status: "PERIMETER ALERT LOCK",
    },
  },
};

const COPY = {
  zh: {
    unit: "AEGIS-09 轨道遥测指挥网",
    coords: "35.6762°N · 139.6503°E · LEO 418.4KM",
    eyebrow: "自主无人机与低轨遥测 FUI 架构",
    headline: "毫秒锁定每一条轨道矢量。",
    subhead:
      "为无人飞行器编队、空间站遥测与实时态势推演而生。以 45° 切角视框、L 形角标准星与实时 SVG 雷达扫描仪构筑全天候高对比指挥座舱。",
    engageCta: "接管自动领航",
    disengageCta: "自动领航运行中",
    pingCta: "发射全频探测",
    threatLabel: "态势威胁等级切换",
    metrics: [
      { k: "ORBIT ALT", v: "418.4 KM" },
      { k: "VELOCITY", v: "7.66 KM/S" },
      { k: "LINK SNR", v: "+28.4 dB" },
      { k: "LATENCY", v: "11.2 MS" },
    ],
    radarTitle: "实时轨道扫描仪 · 50KM",
    targetHeader: "已选目标读数",
    pillars: [
      {
        code: "SYS-01",
        title: "45° 切角双层视框",
        body: "所有核心视窗采用同步内外 clip-path 45° 斜切多边形，斜角边缘依然保有锐利完整的 1px 航电边界。",
        specimen: "chamfer-frame" as HudSpecimenKind,
      },
      {
        code: "SYS-02",
        title: "四角准星与实时雷达",
        body: "L 形角标准星标定锁定模块，内嵌矢量雷达支持点击追踪目标并随威胁等级实时切换信号色。",
        specimen: "radar-sweep" as HudSpecimenKind,
      },
      {
        code: "SYS-03",
        title: "深空虚空 / 昼间航电双极",
        body: "暗色深空模式释放高能青/琥珀/绯红；切换浅色模式自动校准为高对比度昼间座舱航电配色。",
        specimen: "altitude-ladder" as HudSpecimenKind,
      },
    ],
  },
  en: {
    unit: "AEGIS-09 ORBITAL TELEMETRY NET",
    coords: "35.6762°N · 139.6503°E · LEO 418.4KM",
    eyebrow: "AUTONOMOUS DRONE & ORBITAL TELEMETRY FUI",
    headline: "Lock every orbital vector in milliseconds.",
    subhead:
      "Engineered for autonomous UAV swarms, low-Earth telemetry, and mission-critical flight decks. Sharp 45° chamfered frames, corner L-brackets, and live rotating SVG radar scopes built for zero ambiguity.",
    engageCta: "ENGAGE AUTOPILOT",
    disengageCta: "AUTOPILOT LOCKED",
    pingCta: "DISPATCH PING",
    threatLabel: "THREAT POSTURE SWITCHER",
    metrics: [
      { k: "ORBIT ALT", v: "418.4 KM" },
      { k: "VELOCITY", v: "7.66 KM/S" },
      { k: "LINK SNR", v: "+28.4 dB" },
      { k: "LATENCY", v: "11.2 MS" },
    ],
    radarTitle: "ORBITAL RADAR SWEEP · 50KM",
    targetHeader: "LOCKED CONTACT TELEMETRY",
    pillars: [
      {
        code: "SYS-01",
        title: "Edged 45° Chamfer Frames",
        body: "Synchronized outer border shells and clipped polygon surfaces preserve crisp 1px avionics seams around every 45° diagonal bevel.",
        specimen: "chamfer-frame" as HudSpecimenKind,
      },
      {
        code: "SYS-02",
        title: "Reticles & Live Radar Scope",
        body: "Corner L-brackets frame active bays while interactive SVG radar scopes adapt dynamically across NOMINAL, CAUTION, and ALERT postures.",
        specimen: "radar-sweep" as HudSpecimenKind,
      },
      {
        code: "SYS-03",
        title: "Void & Daylight Avionics",
        body: "Deep Tactical Void dark mode shifts cleanly into high-contrast Daylight Avionics with calibrated signal inks for sunlit cockpits.",
        specimen: "altitude-ladder" as HudSpecimenKind,
      },
    ],
  },
};

export default function TacticalHudLandingExample({ locale = "zh" }: { locale?: Locale }) {
  const t = COPY[locale];
  const [threat, setThreat] = React.useState<HudThreatLevel>("nominal");
  const [autopilot, setAutopilot] = React.useState(true);
  const [sweepActive, setSweepActive] = React.useState(true);
  const [selectedContactId, setSelectedContactId] = React.useState<string>("uav-04");
  const [pingCount, setPingCount] = React.useState(14);

  const tone = threatToTone(threat);
  const posture = POSTURE_META[threat][locale];
  const activeContact =
    CONTACTS.find((c) => c.id === selectedContactId) ?? CONTACTS[0];

  return (
    <div className="hud-cockpit min-h-full w-full px-3 py-5 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Orbital Command Ribbon */}
        <HudChamferPanel chamfer="sm" tone={tone} innerClassName="px-4 py-2.5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <HudReticleMark className="h-6 w-6 shrink-0 text-[var(--hud-ink)]" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="truncate text-xs font-bold tracking-[0.08em] text-[var(--hud-ink)] uppercase sm:text-sm"
                >
                  {t.unit}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  {t.coords}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <HudBadge tone={tone} pulse>
                {posture.status}
              </HudBadge>
              <span className="font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                PING #{String(pingCount).padStart(3, "0")}
              </span>
            </div>
          </div>
        </HudChamferPanel>

        {/* Main Hero Tactical Telemetry Deck */}
        <HudChamferPanel
          chamfer="lg"
          tone={tone}
          reticles
          code="CMD-CORE"
          title={t.eyebrow}
          rightSlot={
            <span className="font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
              UTC 14:28:09Z
            </span>
          }
          innerClassName="p-4 sm:p-6"
        >
          <div className="grid gap-6 lg:grid-cols-12 lg:items-start">
            {/* Left Briefing & Threat-Level Switcher */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center gap-2">
                  <HudBadge tone={tone}>
                    <HudIcon icon={threat === "alert" ? AlertTriangle : Satellite} size="xs" />
                    {posture.label}
                  </HudBadge>
                  <span className="font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                    LINK AES-256 · LOCKED
                  </span>
                </div>

                <h1
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="text-2xl leading-[1.18] font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase sm:text-4xl"
                >
                  {t.headline}
                </h1>

                <p className="text-xs leading-relaxed text-[var(--hud-ink-secondary)] sm:text-sm">
                  {t.subhead}
                </p>
              </div>

              {/* Dynamic Threat-Level Switcher (NOMINAL / CAUTION / ALERT) */}
              <div className="space-y-2 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] p-3.5">
                <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                  <span>{t.threatLabel}</span>
                  <span>POSTURE SELECT</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(["nominal", "caution", "alert"] as HudThreatLevel[]).map((lvl) => {
                    const active = threat === lvl;
                    return (
                      <HudButton
                        key={lvl}
                        size="sm"
                        variant={
                          active
                            ? lvl === "alert"
                              ? "danger"
                              : lvl === "caution"
                                ? "warning"
                                : "primary"
                            : "ghost"
                        }
                        onClick={() => {
                          setThreat(lvl);
                          if (lvl === "alert") setSelectedContactId("int-77");
                        }}
                      >
                        {lvl}
                      </HudButton>
                    );
                  })}
                </div>
                <p className="pt-1 font-mono text-[11px] leading-relaxed text-[var(--hud-ink-secondary)]">
                  {posture.banner}
                </p>
              </div>

              {/* Primary Mission Triggers */}
              <div className="flex flex-wrap items-center gap-3">
                <HudButton
                  size="lg"
                  variant={threat === "alert" ? "danger" : threat === "caution" ? "warning" : "primary"}
                  onClick={() => setAutopilot((a) => !a)}
                >
                  <HudIcon icon={autopilot ? Shield : Navigation} size="sm" />
                  {autopilot ? t.disengageCta : t.engageCta}
                </HudButton>

                <HudButton
                  size="lg"
                  variant="ghost"
                  onClick={() => setPingCount((c) => c + 1)}
                >
                  <HudIcon icon={Radar} size="sm" />
                  {t.pingCta}
                </HudButton>
              </div>

              {/* 4-Cell Tabular Orbital Telemetry Strip */}
              <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {t.metrics.map((m) => (
                  <div
                    key={m.k}
                    className="min-w-0 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-elevated)] px-3 py-2"
                  >
                    <div className="truncate font-mono text-[9px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                      {m.k}
                    </div>
                    <div className="mt-0.5 truncate font-mono text-xs font-bold text-[var(--hud-ink)] tabular-nums">
                      {m.v}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Interactive Rotating SVG Radar & Contact Telemetry */}
            <div className="min-w-0 space-y-3 lg:col-span-5">
              <div className="flex items-center justify-between font-mono text-[10px] tracking-[0.12em] text-[var(--hud-ink-secondary)] uppercase">
                <span className="truncate">{t.radarTitle}</span>
                <button
                  type="button"
                  onClick={() => setSweepActive((s) => !s)}
                  className="inline-flex shrink-0 items-center gap-1 border border-[var(--hud-border)] bg-[var(--hud-bg-elevated)] px-2 py-0.5 text-[10px] text-[var(--hud-cyan-ink)] hover:border-[var(--hud-cyan)]"
                >
                  <HudIcon icon={sweepActive ? Pause : Play} size="xs" />
                  {sweepActive ? "HOLD" : "SWEEP"}
                </button>
              </div>

              <HudRadarScope
                threatLevel={threat}
                sweepActive={sweepActive}
                contacts={CONTACTS}
                selectedContactId={selectedContactId}
                onSelectContact={setSelectedContactId}
              />

              {/* Selected Contact Detail Card */}
              <div className="space-y-2.5 border border-[var(--hud-border)] bg-[var(--hud-bg-elevated)] p-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[10px]">
                  <span className="inline-flex items-center gap-1.5 text-[var(--hud-ink-muted)]">
                    <HudIcon icon={Crosshair} size="xs" />
                    {t.targetHeader}
                  </span>
                  <HudBadge tone={activeContact.hostile ? "crimson" : tone}>
                    {activeContact.code}
                  </HudBadge>
                </div>

                <div className="grid grid-cols-3 gap-2 font-mono text-[11px] tabular-nums">
                  <div className="min-w-0">
                    <div className="text-[9px] text-[var(--hud-ink-muted)]">BEARING</div>
                    <div className="font-bold text-[var(--hud-ink)]">{activeContact.bearing}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] text-[var(--hud-ink-muted)]">RANGE</div>
                    <div className="font-bold text-[var(--hud-ink)]">{activeContact.rangeKm}</div>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[9px] text-[var(--hud-ink-muted)]">IFF</div>
                    <div
                      className="font-bold"
                      style={{
                        color: activeContact.hostile
                          ? "var(--hud-crimson-ink)"
                          : "var(--hud-green-ink)",
                      }}
                    >
                      {activeContact.hostile ? "HOSTILE" : "ALLY"}
                    </div>
                  </div>
                </div>

                <HudTelemetryBar
                  label={locale === "zh" ? "锁定信号强度" : "LOCK CONFIDENCE"}
                  value={activeContact.hostile ? 88 : 96}
                  segments={12}
                  tone={activeContact.hostile ? "crimson" : tone}
                />
              </div>
            </div>
          </div>
        </HudChamferPanel>

        {/* Bottom 3-Column FUI Architecture Modules */}
        <section className="grid gap-4 md:grid-cols-3">
          {t.pillars.map((p) => (
            <HudChamferPanel
              key={p.code}
              chamfer="md"
              tone="neutral"
              code={p.code}
              rightSlot={<HudTacticalSpecimen kind={p.specimen} className="h-7 w-7" />}
              innerClassName="space-y-2 p-4"
            >
              <h2
                style={{ fontFamily: "var(--hud-font-display)" }}
                className="text-sm font-bold tracking-[0.04em] text-[var(--hud-ink)] uppercase"
              >
                {p.title}
              </h2>
              <p className="text-xs leading-relaxed text-[var(--hud-ink-secondary)]">{p.body}</p>
            </HudChamferPanel>
          ))}
        </section>
      </div>
    </div>
  );
}
