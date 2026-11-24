import {
  Activity,
  Compass,
  Gauge,
  Radio,
  Satellite,
  Snowflake,
  Thermometer,
  Wind,
} from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraCompassMark,
  NraIcon,
  NraNordTaxonomyStrip,
  NraPolarityComparator,
  type NraBadgeTone,
  type NraLocale,
} from "../primitives";

interface OutpostNode {
  id: string;
  code: string;
  coords: string;
  temp: string;
  metric: string;
  nordRef: string;
  tone: NraBadgeTone;
  title: { zh: string; en: string };
  desc: { zh: string; en: string };
  instrument: { zh: string; en: string };
}

const OUTPOSTS: OutpostNode[] = [
  {
    id: "ny-alesund",
    code: "SVB-01",
    coords: "78.92°N · 11.93°E",
    temp: "-14.2°C",
    metric: "420m CORE",
    nordRef: "nord8 #88C0D0",
    tone: "frost",
    title: { zh: "新奥尔松冰芯钻探站", en: "Ny-Alesund Ice-Core Rig" },
    desc: {
      zh: "逐层记录 420 米深冰川气泡地层与极夜长波净辐射平衡。",
      en: "Profiling 420m glacier air-pocket strata and calm polar-night longwave radiation flux.",
    },
    instrument: { zh: "钻孔热敏链 · 0.02°C 精度", en: "Borehole Thermistor · ±0.02°C" },
  },
  {
    id: "adventdalen",
    code: "SVB-04",
    coords: "78.20°N · 15.83°E",
    temp: "-11.8°C",
    metric: "557.7nm ARC",
    nordRef: "nord14 #A3BE8C",
    tone: "green",
    title: { zh: "阿德文特极光光谱阵", en: "Adventdalen Aurora Array" },
    desc: {
      zh: "全天氧谱光度计实时解算 557.7nm 绿光弧带与地磁扰动指数。",
      en: "All-sky photometers tracking 557.7nm oxygen emission ribbons and geomagnetic Kp.",
    },
    instrument: { zh: "全天光谱仪 · 12Hz 曝光", en: "All-Sky Spectrometer · 12Hz" },
  },
  {
    id: "kongsfjorden",
    code: "SVB-07",
    coords: "78.96°N · 12.14°E",
    temp: "-16.5°C",
    metric: "1.42m DRAFT",
    nordRef: "nord13 #EBCB8B",
    tone: "amber",
    title: { zh: "国王峡湾海冰声呐浮标", en: "Kongsfjorden Sea-Ice Buoy" },
    desc: {
      zh: "高频声呐测量峡湾浮冰吃水厚度与大西洋暖流冷盐下沉边界。",
      en: "Upward acoustic sonar mapping seasonal sea-ice draft and brine stratification.",
    },
    instrument: { zh: "冰下声呐 · 10min 轮询", en: "Sub-Ice Sonar · 10m Cadence" },
  },
  {
    id: "hornsund",
    code: "SVB-09",
    coords: "77.00°N · 15.55°E",
    temp: "-9.4°C",
    metric: "630.0nm F2",
    nordRef: "nord15 #B48EAD",
    tone: "purple",
    title: { zh: "霍恩松电离层雷达站", en: "Hornsund Ionosphere Radar" },
    desc: {
      zh: "低噪 HF 短波反射监测极冠高空电子密度与太阳风耦合通道。",
      en: "Low-noise HF backscatter measuring polar-cap F-region density and solar-wind coupling.",
    },
    instrument: { zh: "高频短波阵 · 4.62 MHz", en: "HF Backscatter · 4.62 MHz" },
  },
];

function buildWavePath(kp: number, baseY: number, phase: number, ampScale: number): string {
  const amp = (5 + kp * 3.1) * ampScale;
  const freq = 0.011 + kp * 0.0014;
  const pts: string[] = [];
  for (let x = 0; x <= 560; x += 20) {
    const wave =
      Math.sin(x * freq + phase) * amp + Math.cos(x * freq * 1.7 - phase * 0.6) * (amp * 0.35);
    const y = Math.max(14, Math.min(138, baseY + wave));
    pts.push(`${x === 0 ? "M" : "L"}${x} ${y.toFixed(1)}`);
  }
  return pts.join(" ");
}

export default function NordArcticLanding({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [kp, setKp] = React.useState<number>(3.4);
  const [selectedNord, setSelectedNord] = React.useState<string>("nord8");
  const [selectedOutpost, setSelectedOutpost] = React.useState<string>("ny-alesund");

  const kpStatus: { zh: string; en: string; tone: NraBadgeTone } =
    kp >= 5.5
      ? { zh: "G2–G3 极光磁暴", en: "G2–G3 Geomagnetic Storm", tone: "red" }
      : kp >= 4.0
        ? { zh: "活跃极光幕帘", en: "Active Aurora Curtain", tone: "amber" }
        : kp >= 2.6
          ? { zh: "清晰 557.7nm 弧带", en: "Clear 557.7nm Arc", tone: "green" }
          : { zh: "平静地磁走廊", en: "Quiet Polar Corridor", tone: "frost" };

  const oxygen557 = (0.7 + kp * 0.82).toFixed(2);
  const oxygen630 = (0.28 + kp * 0.34).toFixed(2);
  const solarWind = Math.round(310 + kp * 56);
  const bzImf = (1.8 - kp * 1.95).toFixed(1);

  const greenRibbon = buildWavePath(kp, 64, 0.4, 1.0);
  const mintRibbon = buildWavePath(kp, 78, 1.5, 0.85);
  const frostRibbon = buildWavePath(kp, 90, 2.6, 0.72);
  const purpleRibbon = buildWavePath(kp, 50, 3.8, 0.9);
  const auroraFill = `${greenRibbon} L560 148 L0 148 Z`;

  const activeOutpost = OUTPOSTS.find((o) => o.id === selectedOutpost) ?? OUTPOSTS[0];

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Top Scandinavian Polar Research Telemetry Strip */}
        <header className="nra-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] px-4 py-2 font-mono text-[11px] text-[var(--nra-ink-muted)]">
            <div className="flex flex-wrap items-center gap-3">
              <span className="font-semibold text-[var(--nra-frost-text)]">
                SVALBARD FIELD DESK
              </span>
              <span>78°55&apos;23&quot;N · 11°55&apos;41&quot;E</span>
              <span>22:18 UTC</span>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-1">
                <NraIcon icon={Thermometer} size="xs" className="text-[var(--nra-frost-text)]" />
                -14.2°C
              </span>
              <span className="inline-flex items-center gap-1">
                <NraIcon icon={Wind} size="xs" className="text-[var(--nra-aurora-green-text)]" />
                4.8 m/s NNE
              </span>
              <span className="inline-flex items-center gap-1">
                <NraIcon icon={Gauge} size="xs" className="text-[var(--nra-glacier-text)]" />
                1014.6 hPa
              </span>
            </div>
          </div>

          {/* Instrument Hero: Architectural Spec + Live Svalbard Geomagnetic Aurora Monitor */}
          <div className="grid grid-cols-1 divide-y divide-[var(--nra-rule)] lg:grid-cols-12 lg:divide-x lg:divide-y-0">
            {/* Left Instrument Column: Nordic Optical Thesis + Interactive Kp Control */}
            <div className="flex min-w-0 flex-col justify-between space-y-5 p-5 sm:p-6 lg:col-span-5">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <NraCompassMark className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <div className="nra-mono text-[10.5px] font-semibold uppercase tracking-[0.12em] text-[var(--nra-frost-text)]">
                      TN-THEME-051 · NORD ARCTIC
                    </div>
                    <div className="nra-display truncate text-sm font-bold text-[var(--nra-ink)]">
                      {isZh ? "斯瓦尔巴极地光学仪器表" : "Arctic 16-Color Instrument Sheet"}
                    </div>
                  </div>
                </div>

                <h1 className="nra-display text-2xl font-bold leading-tight text-[var(--nra-ink)] sm:text-3xl">
                  {isZh
                    ? "极夜蓝灰、风雪素白与冰川霜青的北方精密秩序。"
                    : "Polar Night slates, Snow Storm paper, and crystalline Frost telemetry."}
                </h1>

                <p className="text-sm leading-relaxed text-[var(--nra-ink-sub)]">
                  {isZh
                    ? "严格映射 Nord0–Nord15 四族十六色规范：以 Polar Night 消除纯黑眩光，用冰晶 Frost 锁定唯一焦点，将克制极光五色保留给真实地磁与系统状态。"
                    : "Faithful to all 16 Nord0–Nord15 pigments: Polar Night grounds nocturnal depth without glare, Frost anchors interactive focus, and muted Aurora encodes live telemetry."}
                </p>
              </div>

              {/* Interactive Svalbard Kp Geomagnetic Slider */}
              <div className="nra-panel-deep space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="nra-kp-slider"
                    className="nra-mono text-[11px] font-semibold uppercase tracking-[0.08em] text-[var(--nra-ink)]"
                  >
                    {isZh ? "地磁扰动指数 Kp 调节" : "Geomagnetic Kp Index"}
                  </label>
                  <NraBadge tone={kpStatus.tone}>
                    Kp {kp.toFixed(1)} · {isZh ? kpStatus.zh : kpStatus.en}
                  </NraBadge>
                </div>

                <input
                  id="nra-kp-slider"
                  type="range"
                  min={1.0}
                  max={7.0}
                  step={0.2}
                  value={kp}
                  onChange={(e) => setKp(Number(e.target.value))}
                  style={{ accentColor: "var(--nra-frost-fill)" }}
                  className="h-2 w-full cursor-pointer"
                />

                <div className="flex flex-wrap items-center justify-between gap-1.5">
                  {[
                    { val: 1.6, zh: "平静 1.6", en: "Calm 1.6" },
                    { val: 3.4, zh: "弧带 3.4", en: "Arc 3.4" },
                    { val: 5.2, zh: "亚暴 5.2", en: "Substorm 5.2" },
                    { val: 6.8, zh: "磁暴 6.8", en: "Storm 6.8" },
                  ].map((preset) => (
                    <NraButton
                      key={preset.val}
                      size="sm"
                      variant={Math.abs(kp - preset.val) < 0.25 ? "frost" : "outline"}
                      onClick={() => setKp(preset.val)}
                      className="h-7 px-2.5 text-[11px]"
                    >
                      {isZh ? preset.zh : preset.en}
                    </NraButton>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Instrument Column: Live Svalbard Aurora Wave SVG Monitor */}
            <div className="flex min-w-0 flex-col justify-between bg-[var(--nra-bg-deep)] p-5 sm:p-6 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3">
                <div className="flex items-center gap-2">
                  <NraIcon
                    icon={Activity}
                    size="sm"
                    className="text-[var(--nra-aurora-green-text)]"
                  />
                  <span className="nra-mono text-xs font-semibold uppercase tracking-[0.08em] text-[var(--nra-ink)]">
                    {isZh
                      ? "斯瓦尔巴极光地磁光谱实时波形"
                      : "Svalbard Aurora Spectral Wave Monitor"}
                  </span>
                </div>
                <span className="nra-mono text-[11px] text-[var(--nra-ink-muted)]">
                  557.7nm / 630.0nm · LIVE SVG
                </span>
              </div>

              {/* Calibrated Polar Night SVG Horizon Viewport */}
              <div
                style={{
                  borderRadius: "var(--nra-radius-ctrl)",
                  backgroundColor: "var(--nra-nord0)",
                  borderColor: "var(--nra-nord2)",
                }}
                className="relative overflow-hidden border"
              >
                <svg
                  viewBox="0 0 560 185"
                  fill="none"
                  className="block h-[185px] w-full"
                  role="img"
                  aria-label={
                    isZh
                      ? `斯瓦尔巴极光波形图，当前地磁指数 Kp ${kp.toFixed(1)}`
                      : `Svalbard aurora wave monitor at geomagnetic index Kp ${kp.toFixed(1)}`
                  }
                >
                  {/* Coordinate reticle */}
                  {[36, 72, 108, 144].map((y) => (
                    <line
                      key={y}
                      x1="0"
                      y1={y}
                      x2="560"
                      y2={y}
                      stroke="var(--nra-nord1)"
                      strokeWidth="1"
                    />
                  ))}
                  {[70, 140, 210, 280, 350, 420, 490].map((x) => (
                    <line
                      key={x}
                      x1={x}
                      y1="0"
                      x2={x}
                      y2="185"
                      stroke="var(--nra-nord1)"
                      strokeWidth="1"
                    />
                  ))}

                  {/* Translucent aurora curtain glow */}
                  <path
                    d={auroraFill}
                    fill="var(--nra-nord8)"
                    fillOpacity={Math.min(0.24, 0.06 + kp * 0.024)}
                  />

                  {/* High-altitude 630nm crimson/mauve fringe (emerges at Kp >= 4.2) */}
                  <path
                    d={purpleRibbon}
                    stroke={kp >= 5.6 ? "var(--nra-nord11)" : "var(--nra-nord15)"}
                    strokeWidth={kp >= 4.2 ? "2.1" : "1.2"}
                    strokeOpacity={Math.min(0.92, 0.22 + kp * 0.11)}
                    className="nra-aurora-wave"
                  />

                  {/* Primary 557.7nm oxygen green curtain */}
                  <path
                    d={greenRibbon}
                    stroke="var(--nra-nord14)"
                    strokeWidth={1.8 + kp * 0.22}
                    strokeOpacity={Math.min(0.98, 0.45 + kp * 0.08)}
                    className="nra-aurora-wave"
                  />

                  {/* Glacier mint secondary ribbon (Nord7) */}
                  <path
                    d={mintRibbon}
                    stroke="var(--nra-nord7)"
                    strokeWidth="1.9"
                    strokeOpacity={Math.min(0.94, 0.4 + kp * 0.08)}
                  />

                  {/* Frost cyan lower boundary (Nord8) */}
                  <path
                    d={frostRibbon}
                    stroke={kp >= 5.8 ? "var(--nra-nord13)" : "var(--nra-nord8)"}
                    strokeWidth="2.2"
                    strokeOpacity="0.95"
                  />

                  {/* Svalbard layered mountain horizon silhouettes */}
                  <path
                    d="M0 185L68 142L124 156L194 126L262 150L338 118L408 146L478 130L560 154V185H0Z"
                    fill="var(--nra-nord1)"
                  />
                  <path
                    d="M0 185L108 156L196 168L298 140L396 162L560 148V185H0Z"
                    fill="var(--nra-nord2)"
                  />
                  {/* Snow Storm summit highlight facets */}
                  <path
                    d="M338 118L360 130L344 134L338 118Z"
                    fill="var(--nra-nord6)"
                    fillOpacity="0.78"
                  />
                  <path
                    d="M194 126L210 136L199 139L194 126Z"
                    fill="var(--nra-nord4)"
                    fillOpacity="0.65"
                  />
                  {/* Station beacon */}
                  <circle cx="338" cy="118" r="3" fill="var(--nra-nord13)" />
                  <circle
                    cx="338"
                    cy="118"
                    r="7"
                    stroke="var(--nra-nord13)"
                    strokeOpacity="0.45"
                    strokeWidth="1.2"
                  />
                </svg>

                <div className="pointer-events-none absolute top-2.5 left-3 flex items-center gap-2 font-mono text-[10px] tracking-[0.08em] text-[var(--nra-nord6)]">
                  <span
                    style={{ backgroundColor: "var(--nra-nord14)" }}
                    className="h-2 w-2 rounded-full"
                  />
                  <span>NNE 18° AZIMUTH · 110KM ALT</span>
                </div>
                <div className="pointer-events-none absolute top-2.5 right-3 font-mono text-[10px] text-[var(--nra-nord8)]">
                  KP {kp.toFixed(1)}
                </div>
              </div>

              {/* 4-column Instrument Readout Strip */}
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                <div
                  style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                  className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] p-3"
                >
                  <div className="nra-mono text-[10px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    557.7nm Green
                  </div>
                  <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-aurora-green-text)]">
                    {oxygen557} kR
                  </div>
                </div>
                <div
                  style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                  className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] p-3"
                >
                  <div className="nra-mono text-[10px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    630.0nm Red
                  </div>
                  <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-aurora-purple-text)]">
                    {oxygen630} kR
                  </div>
                </div>
                <div
                  style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                  className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] p-3"
                >
                  <div className="nra-mono text-[10px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    {isZh ? "太阳风速" : "Solar Wind"}
                  </div>
                  <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-frost-text)]">
                    {solarWind} km/s
                  </div>
                </div>
                <div
                  style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                  className="min-w-0 border border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] p-3"
                >
                  <div className="nra-mono text-[10px] uppercase tracking-[0.08em] text-[var(--nra-ink-muted)]">
                    IMF Bz
                  </div>
                  <div className="nra-mono mt-1 text-base font-bold text-[var(--nra-aurora-amber-text)]">
                    {bzImf} nT
                  </div>
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Full-Width Official 16-Swatch Nord0–Nord15 Interactive Taxonomy Strip */}
        <section aria-label={isZh ? "Nord 官方十六色交互色带" : "Official 16-color Nord strip"}>
          <NraNordTaxonomyStrip
            locale={locale}
            selectedId={selectedNord}
            onSelect={(sw) => setSelectedNord(sw.id)}
          />
        </section>

        {/* Dual-Polarity Comparator + Scandinavian Architectural Station Telemetry Grid */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="nra-card min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <NraIcon icon={Snowflake} size="sm" className="text-[var(--nra-frost-text)]" />
                <h2 className="nra-display text-base font-bold text-[var(--nra-ink)]">
                  {isZh
                    ? "Polar Night 与 Snow Storm 昼夜样本对照"
                    : "Polar Night vs Snow Storm Comparator"}
                </h2>
              </div>
              <NraBadge tone="frost">NORD0 ↔ NORD6</NraBadge>
            </div>
            <NraPolarityComparator locale={locale} />
          </div>

          {/* Scandinavian Architectural Station Matrix */}
          <div className="nra-card flex min-w-0 flex-col justify-between overflow-hidden lg:col-span-5">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--nra-rule)] bg-[var(--nra-bg-elevated)] px-4 py-3">
              <div className="flex items-center gap-2">
                <NraIcon icon={Satellite} size="sm" className="text-[var(--nra-frost-text)]" />
                <h2 className="nra-display text-sm font-bold text-[var(--nra-ink)]">
                  {isZh ? "斯瓦尔巴前哨站遥测矩阵" : "Svalbard Outpost Telemetry Matrix"}
                </h2>
              </div>
              <span className="nra-mono text-[11px] text-[var(--nra-aurora-green-text)]">
                4 / 4 SYNC
              </span>
            </div>

            <div className="divide-y divide-[var(--nra-rule-faint)]">
              {OUTPOSTS.map((st) => {
                const isActive = st.id === activeOutpost.id;
                return (
                  <button
                    key={st.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSelectedOutpost(st.id)}
                    className={[
                      "nra-transition flex w-full cursor-pointer items-center justify-between gap-3 px-4 py-3 text-left",
                      isActive
                        ? "bg-[var(--nra-fjord-soft)]"
                        : "hover:bg-[var(--nra-bg-elevated)]/60",
                      "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--nra-frost)]",
                    ].join(" ")}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <NraBadge tone={st.tone}>{st.code}</NraBadge>
                        <span className="truncate text-xs font-semibold text-[var(--nra-ink)]">
                          {isZh ? st.title.zh : st.title.en}
                        </span>
                      </div>
                      <div className="nra-mono mt-1 truncate text-[10.5px] text-[var(--nra-ink-muted)]">
                        {st.coords} · {st.nordRef}
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <div className="nra-mono text-xs font-bold text-[var(--nra-ink)]">
                        {st.temp}
                      </div>
                      <div className="nra-mono text-[10px] text-[var(--nra-frost-text)]">
                        {st.metric}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Active Outpost Footer Specification */}
            <div className="border-t border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--nra-ink)]">
                  <NraIcon icon={Compass} size="xs" className="text-[var(--nra-frost-text)]" />
                  {isZh ? activeOutpost.title.zh : activeOutpost.title.en}
                </span>
                <span className="nra-mono inline-flex items-center gap-1 text-[10.5px] text-[var(--nra-aurora-green-text)]">
                  <NraIcon icon={Radio} size="xs" />
                  {isZh ? activeOutpost.instrument.zh : activeOutpost.instrument.en}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                {isZh ? activeOutpost.desc.zh : activeOutpost.desc.en}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
