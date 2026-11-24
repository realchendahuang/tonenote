import { Activity, Play, Radio, Sparkles, Waves } from "lucide-react";
import * as React from "react";
import {
  BlmBadge,
  BlmButton,
  BlmChannelSwitcher,
  BlmContourBackdrop,
  BlmIcon,
  BlmMembraneCard,
  BlmSonarGauge,
  BlmToggle,
  blmChannelClass,
  type BlmChannelId,
  type BlmLocale,
} from "../primitives";

interface OrganismPreset {
  id: string;
  label: { zh: string; en: string };
  depth: number;
  wavelengthNm: number;
  pulseHz: string;
  channel: BlmChannelId;
  summary: { zh: string; en: string };
}

const ORGANISM_PRESETS: OrganismPreset[] = [
  {
    id: "atolla",
    label: { zh: "冠水母 · 470 nm", en: "Atolla Medusa · 470 nm" },
    depth: 2200,
    wavelengthNm: 470,
    pulseHz: "2.4 Hz",
    channel: "cyan",
    summary: {
      zh: "环状伞缘冷青防卫频闪，在午夜带中穿透距离可达 45 米。",
      en: "Circumferential cyan defensive strobe travelling up to 45 m across clear bathypelagic water.",
    },
  },
  {
    id: "praya",
    label: { zh: "管水母 · 418 nm", en: "Praya Chain · 418 nm" },
    depth: 1840,
    wavelengthNm: 418,
    pulseHz: "0.8 Hz",
    channel: "violet",
    summary: {
      zh: "群落浮游紫链式波动，以极低功耗维持长距浮游诱光幕。",
      en: "Low-energy pelagic violet cascade shimmering along a 30 m colonial siphonophore chain.",
    },
  },
  {
    id: "beroe",
    label: { zh: "瓜水母 · 486 nm", en: "Abyssal Comb · 486 nm" },
    depth: 3860,
    wavelengthNm: 486,
    pulseHz: "3.1 Hz",
    channel: "cyan",
    summary: {
      zh: "八列梳板折射出冷青与浮游绿双峰干涉光谱，适应 39 MPa 高压。",
      en: "Ciliary diffraction rows paired with dual cyan-emerald luciferin discharge at 39 MPa.",
    },
  },
  {
    id: "angler",
    label: { zh: "深海鮟鱇 · 424 nm", en: "Hadal Angler · 424 nm" },
    depth: 4480,
    wavelengthNm: 424,
    pulseHz: "0.3 Hz",
    channel: "violet",
    summary: {
      zh: "海沟静默恒稳共生菌冷光点，声呐回波衰减率极低。",
      en: "Steady symbiotic bacterial point-lure suspended above hadal trench ooze.",
    },
  },
];

export default function CyberBioluminescentContent({ locale = "zh" }: { locale?: BlmLocale }) {
  const isZh = locale === "zh";
  const [presetId, setPresetId] = React.useState("atolla");
  const [channel, setChannel] = React.useState<BlmChannelId>("cyan");
  const [depth, setDepth] = React.useState(2200);
  const [sonarPing, setSonarPing] = React.useState(true);
  const [pingCount, setPingCount] = React.useState(3);

  const preset = ORGANISM_PRESETS.find((p) => p.id === presetId) ?? ORGANISM_PRESETS[0];

  const handleSelectPreset = (next: OrganismPreset) => {
    setPresetId(next.id);
    setDepth(next.depth);
    setChannel(next.channel);
  };

  const telemetryLines = [
    `[PING #${String(pingCount).padStart(3, "0")}] DEPTH=${depth}m PRESS=${(depth * 0.01008 + 0.1).toFixed(2)}MPa`,
    `[SPEC] ORGANISM=${preset.id.toUpperCase()} PEAK=${preset.wavelengthNm}nm CADENCE=${preset.pulseHz}`,
    `[OPTIC] LUCIFERIN_FLUX=${(14.2 + (depth / 4800) * 8.4).toFixed(1)}e9 photons/s · CHANNEL=${channel.toUpperCase()}`,
    `[SONAR] ECHO_RETURN=0.${Math.max(12, Math.round((depth / 4800) * 64))}s · DRIFT=NOMINAL`,
  ];

  return (
    <div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <BlmMembraneCard active className="relative">
          <BlmContourBackdrop className="absolute inset-x-0 bottom-0 h-28 w-full opacity-70" />
          <div className="relative z-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="blm-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--blm-channel-text)] uppercase">
                PHOTOPHORE SPECTRUM & ACOUSTIC LAB
              </div>
              <h1 className="blm-display mt-0.5 text-[22px] font-bold text-[var(--blm-ink)] sm:text-[26px]">
                {isZh ? "生物冷光光谱与声呐回波实验室" : "Photophore Spectrum & Sonar Workbench"}
              </h1>
            </div>
            <BlmChannelSwitcher channel={channel} onChange={setChannel} locale={locale} />
          </div>
        </BlmMembraneCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Organism & Depth Controls + Live Spectral Stream */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <BlmMembraneCard>
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                    {isZh ? "选择深海发光生物模型" : "Select Bioluminescent Specimen Model"}
                  </h2>
                  <BlmBadge tone="channel">{preset.pulseHz}</BlmBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {ORGANISM_PRESETS.map((item) => (
                    <BlmButton
                      key={item.id}
                      variant="outline"
                      size="sm"
                      selected={item.id === preset.id}
                      onClick={() => handleSelectPreset(item)}
                    >
                      <BlmIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? item.label.zh : item.label.en}</span>
                    </BlmButton>
                  ))}
                </div>

                <p className="text-[13.5px] leading-relaxed text-[var(--blm-ink-sub)]">
                  {isZh ? preset.summary.zh : preset.summary.en}
                </p>

                {/* Depth Scrubber */}
                <div className="blm-deck space-y-2.5 p-3.5">
                  <div className="flex items-center justify-between text-[12.5px]">
                    <label
                      htmlFor="blm-lab-depth"
                      className="inline-flex items-center gap-1.5 font-semibold text-[var(--blm-ink)]"
                    >
                      <BlmIcon icon={Waves} size="xs" className="text-[var(--blm-channel-text)]" />
                      <span>{isZh ? "实时潜深调节" : "Live Bathymetric Depth"}</span>
                    </label>
                    <span className="blm-mono font-bold text-[var(--blm-channel-text)]">
                      {depth.toLocaleString()} m
                    </span>
                  </div>
                  <input
                    id="blm-lab-depth"
                    type="range"
                    min={200}
                    max={4800}
                    step={40}
                    value={depth}
                    onChange={(e) => setDepth(Number(e.target.value))}
                    style={{ accentColor: "var(--blm-channel-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="blm-mono flex justify-between text-[10.5px] text-[var(--blm-ink-muted)]">
                    <span>200 m (MESO)</span>
                    <span>2,400 m (BATHY)</span>
                    <span>4,800 m (HADAL)</span>
                  </div>
                </div>

                {/* Live Photophore Telemetry Stream */}
                <div className="blm-chamber space-y-2 p-3.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="blm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--blm-ink-muted)] uppercase">
                      <BlmIcon
                        icon={Activity}
                        size="xs"
                        className="text-[var(--blm-plankton-text)]"
                      />
                      <span>{isZh ? "实时声呐光谱流" : "LIVE PHOTOPHORE STREAM"}</span>
                    </span>
                    <BlmButton
                      variant="primary"
                      size="sm"
                      onClick={() => setPingCount((c) => c + 1)}
                    >
                      <BlmIcon icon={Play} size="xs" />
                      <span>{isZh ? "触发回波脉冲" : "Trigger Ping"}</span>
                    </BlmButton>
                  </div>
                  <div className="overflow-x-auto">
                    <pre className="blm-mono text-[11.5px] leading-[1.7] text-[var(--blm-ink-sub)]">
                      {telemetryLines.join("\n")}
                    </pre>
                  </div>
                </div>
              </div>
            </BlmMembraneCard>
          </div>

          {/* Right: Live Circular Sonar Gauge + Controls */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <BlmMembraneCard active>
              <BlmSonarGauge
                depthMeters={depth}
                wavelengthNm={preset.wavelengthNm}
                pingActive={sonarPing}
                locale={locale}
              />
              <div className="mt-4 border-t border-[var(--blm-border-faint)] pt-3">
                <BlmToggle
                  checked={sonarPing}
                  onChange={setSonarPing}
                  label={isZh ? "连续声呐同心涟漪" : "Continuous Acoustic Ping"}
                  description={
                    isZh
                      ? "在低功耗潜航或静默采集期可暂停声呐波纹。"
                      : "Pause continuous acoustic ring animation during silent sampling."
                  }
                />
              </div>
              <div className="mt-3 flex items-center justify-between text-[12px] text-[var(--blm-ink-muted)]">
                <span className="inline-flex items-center gap-1.5">
                  <BlmIcon icon={Radio} size="xs" className="text-[var(--blm-channel-text)]" />
                  <span>{isZh ? "累计有效回波" : "Verified Echoes"}</span>
                </span>
                <span className="blm-mono font-bold text-[var(--blm-ink)]">#{pingCount}</span>
              </div>
            </BlmMembraneCard>
          </div>
        </div>
      </div>
    </div>
  );
}
