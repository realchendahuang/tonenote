import { BookOpen, Compass, Layers, Radio, Send, Snowflake, Thermometer } from "lucide-react";
import * as React from "react";
import {
  NraBadge,
  NraButton,
  NraIcon,
  NraInput,
  type NraBadgeTone,
  type NraLocale,
} from "../primitives";

interface RadioDispatch {
  id: string;
  utc: string;
  callsign: string;
  band: "557.7nm" | "CORE-420M" | "ICE-SONAR" | "HF-LOG";
  snr: string;
  tone: NraBadgeTone;
  text: { zh: string; en: string };
}

const INITIAL_DISPATCHES: RadioDispatch[] = [
  {
    id: "d1",
    utc: "21:14 UTC",
    callsign: "SVB-NORTH",
    band: "557.7nm",
    snr: "+19 dB",
    tone: "green",
    text: {
      zh: "东北海平线出现柔和绿青极光幕帘，气压稳定在 1014.6 hPa，能见度 38km。",
      en: "Soft green-cyan aurora curtain rising along the NNE horizon; pressure steady at 1014.6 hPa, visibility 38km.",
    },
  },
  {
    id: "d2",
    utc: "21:42 UTC",
    callsign: "GLC-CAMP",
    band: "CORE-420M",
    snr: "+16 dB",
    tone: "frost",
    text: {
      zh: "162 米深冰芯切面检出清晰 1783 拉基火山灰微粒层，已完成低温封管与编号。",
      en: "162m core segment reveals distinct 1783 Laki tephra microparticles; sealed and logged in cold vault.",
    },
  },
  {
    id: "d3",
    utc: "22:05 UTC",
    callsign: "FJORD-07",
    band: "ICE-SONAR",
    snr: "+12 dB",
    tone: "amber",
    text: {
      zh: "外湾下降风升至 9.2 m/s，海冰浮标自动切入低温低功耗轮询周期。",
      en: "Outer fjord katabatic gusts reached 9.2 m/s; sea-ice buoy entered low-power polling cadence.",
    },
  },
  {
    id: "d4",
    utc: "22:16 UTC",
    callsign: "HORN-ION",
    band: "557.7nm",
    snr: "+21 dB",
    tone: "purple",
    text: {
      zh: "630nm 红光高空电离层回波与南极共轭站对齐完成，F2 层临界频率平稳。",
      en: "630nm F-region backscatter aligned with conjugate Antarctic station; critical frequency steady.",
    },
  },
];

interface IceStratum {
  id: string;
  depth: string;
  depthTop: number;
  depthBottom: number;
  epoch: string;
  temp: string;
  co2: string;
  density: string;
  fillVar: string;
  strokeVar: string;
  tone: NraBadgeTone;
  zh: string;
  en: string;
  noteZh: string;
  noteEn: string;
}

const ICE_STRATA: IceStratum[] = [
  {
    id: "firn",
    depth: "0–18m",
    depthTop: 0,
    depthBottom: 18,
    epoch: "1998–2026",
    temp: "-13.8°C",
    co2: "412 ppm",
    density: "0.52 g/cm³",
    fillVar: "var(--nra-nord4)",
    strokeVar: "var(--nra-nord6)",
    tone: "neutral",
    zh: "表层粒雪压实带",
    en: "Surface Firn Compaction",
    noteZh: "近三十年季节性积雪逐步烧结成多孔粒雪，保留着与外界连通的微弱极地空气通道。",
    noteEn:
      "Three decades of seasonal snowfall sintering into porous firn with open polar air channels.",
  },
  {
    id: "clear",
    depth: "18–84m",
    depthTop: 18,
    depthBottom: 84,
    epoch: "1840–1998",
    temp: "-13.4°C",
    co2: "318 ppm",
    density: "0.84 g/cm³",
    fillVar: "var(--nra-nord8)",
    strokeVar: "var(--nra-nord7)",
    tone: "frost",
    zh: "透明冰川冰闭合层",
    en: "Translucent Glacial Close-Off",
    noteZh: "孔隙完全闭合，大气气泡被精准封存在冰晶之间，光学散射呈清澈 Nord8 冰霜青。",
    noteEn:
      "Pore close-off traps ancient atmosphere inside crystal pockets scattering pure Nord8 frost blue.",
  },
  {
    id: "tephra",
    depth: "84–162m",
    depthTop: 84,
    depthBottom: 162,
    epoch: "1760–1840",
    temp: "-13.9°C",
    co2: "281 ppm",
    density: "0.89 g/cm³",
    fillVar: "var(--nra-nord13)",
    strokeVar: "var(--nra-nord12)",
    tone: "amber",
    zh: "1783 冰岛拉基火山灰标记层",
    en: "1783 Laki Volcanic Tephra Horizon",
    noteZh: "高导电率硫酸盐峰值与暗琥珀火山玻璃微粒构成北大西洋极地冰芯的绝对定年基准。",
    noteEn:
      "High-conductivity sulfate spike and ochre volcanic glass shards anchoring North Atlantic core dating.",
  },
  {
    id: "lia",
    depth: "162–290m",
    depthTop: 162,
    depthBottom: 290,
    epoch: "1450–1760",
    temp: "-14.6°C",
    co2: "278 ppm",
    density: "0.91 g/cm³",
    fillVar: "var(--nra-nord9)",
    strokeVar: "var(--nra-nord8)",
    tone: "mint",
    zh: "小冰期高密冷冰层",
    en: "Little Ice Age Dense Glacier Band",
    noteZh: "氧同位素 δ¹⁸O 显著偏负，记录了十五至十八世纪斯瓦尔巴群岛持续偏冷的冬季序列。",
    noteEn:
      "Depleted δ¹⁸O oxygen isotope ratios recording sustained cold winters across 15th–18th century Svalbard.",
  },
  {
    id: "basal",
    depth: "290–420m",
    depthTop: 290,
    depthBottom: 420,
    epoch: "1100–1450",
    temp: "-11.2°C",
    co2: "275 ppm",
    density: "0.92 g/cm³",
    fillVar: "var(--nra-nord10)",
    strokeVar: "var(--nra-nord15)",
    tone: "purple",
    zh: "基岩剪切深层蓝冰",
    en: "420m Basal Bedrock Shear Ice",
    noteZh: "受地热通量与冰川底部剪切应力共同作用，冰晶颗粒拉长至厘米级，呈深峡湾蓝紫色泽。",
    noteEn:
      "Geothermal warmth and basal shear elongate ice grains to centimeter scale in deep fjord-mauve tones.",
  },
];

export default function NordArcticContentOrChat({ locale = "zh" }: { locale?: NraLocale }) {
  const isZh = locale === "zh";
  const [dispatches, setDispatches] = React.useState<RadioDispatch[]>(INITIAL_DISPATCHES);
  const [draft, setDraft] = React.useState("");
  const [draftBand, setDraftBand] = React.useState<RadioDispatch["band"]>("HF-LOG");
  const [selectedLayerId, setSelectedLayerId] = React.useState<string>("tephra");
  const [rhythm, setRhythm] = React.useState<"standard" | "generous">("generous");

  const activeLayer = ICE_STRATA.find((s) => s.id === selectedLayerId) ?? ICE_STRATA[1];

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    const toneByBand: Record<RadioDispatch["band"], NraBadgeTone> = {
      "557.7nm": "green",
      "CORE-420M": "frost",
      "ICE-SONAR": "amber",
      "HF-LOG": "mint",
    };
    setDispatches((prev) => [
      ...prev,
      {
        id: `d-${Date.now()}`,
        utc: "22:24 UTC",
        callsign: "DESK-OP",
        band: draftBand,
        snr: "+18 dB",
        tone: toneByBand[draftBand],
        text: { zh: trimmed, en: trimmed },
      },
    ]);
    setDraft("");
  };

  return (
    <div className="nra-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:grid-cols-12">
        {/* Left: Polar Overwintering Expedition Log & 420m Ice-Core Cross-Section */}
        <article className="nra-card min-w-0 space-y-6 p-5 sm:p-7 lg:col-span-7">
          {/* Expedition Masthead */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--nra-rule)] pb-4">
            <div className="flex flex-wrap items-center gap-2">
              <NraBadge tone="frost">
                <NraIcon icon={BookOpen} size="xs" />
                {isZh ? "斯瓦尔巴越冬纪事 · 第 42 日" : "OVERWINTER LOG · DAY 42"}
              </NraBadge>
              <span className="nra-mono text-xs text-[var(--nra-ink-muted)]">
                78.92°N · SOLAR ELEV -9.4°
              </span>
            </div>
            <div className="flex items-center gap-1.5">
              <NraButton
                size="sm"
                variant={rhythm === "standard" ? "frost" : "outline"}
                onClick={() => setRhythm("standard")}
                className="h-7 px-2.5 text-[11px]"
              >
                {isZh ? "紧凑" : "Compact"}
              </NraButton>
              <NraButton
                size="sm"
                variant={rhythm === "generous" ? "frost" : "outline"}
                onClick={() => setRhythm("generous")}
                className="h-7 px-2.5 text-[11px]"
              >
                {isZh ? "舒朗" : "Calm"}
              </NraButton>
            </div>
          </div>

          <header className="space-y-2.5">
            <h1 className="nra-display text-2xl font-bold leading-snug text-[var(--nra-ink)] sm:text-3xl">
              {isZh
                ? "在极夜蓝灰与雪原漫射之间：北纬 78° 的静谧光学记录"
                : "Between Polar Night and Snowfield Diffusion: Field Notes from 78° North"}
            </h1>
            <div className="flex flex-wrap items-center gap-4 font-mono text-[11px] text-[var(--nra-ink-muted)]">
              <span>{isZh ? "记录人：Astrid Holm" : "Observer: Astrid Holm"}</span>
              <span>Kongsvegen Borehole #4</span>
              <span>-14.2°C · 1014.6 hPa</span>
            </div>
          </header>

          {/* Long-Form Scandinavian Essay Prose */}
          <div
            className={[
              "max-w-[65ch] space-y-4 text-sm text-[var(--nra-ink-sub)]",
              rhythm === "generous" ? "leading-7" : "leading-6",
            ].join(" ")}
          >
            <p>
              {isZh
                ? "进入极夜第六周，新奥尔松的雪原从未坠入绝对的漆黑，也从未被刺眼的纯白灼伤。正午时分，南方地平线下方九度处残存着一层微弱的钢青天光，经过冰川表面数次漫射后，屋檐、测风塔与雪脊全部落在一套极克制的冷蓝灰阶梯里。"
                : "Six weeks into polar night at Ny-Alesund, the snowfield never drops into absolute black nor glares in stark white. At solar noon, twilight nine degrees below the southern rim diffuses across ridges and anemometers in restrained steel-blue tonal steps."}
            </p>
            <p>
              {isZh
                ? "我们在低温实验室切开 420 米深冰芯时，最直观的感受便是这种光学节制：只有冰晶内部的空气泡在 480nm 冷光源下泛起清冽的冰川霜青，而 1783 年拉基火山灰层则以一道极细的琥珀灰带横贯剖面——色彩只出现在地质事实发生变化的边界。"
                : "Slicing the 420-meter core inside the cold lab echoes that exact visual restraint: trapped air bubbles scatter pale glacier frost beneath calibrated work lights, while the 1783 Laki tephra seam crosses the column as a slender ochre marker—color enters only where physical state shifts."}
            </p>
            <p>
              {isZh
                ? "晚间九点后，阿德文特谷地的 557.7nm 光度计开始抬升。我们把观测台屏幕的焦点色限定在单一霜青通道，将绿、琥珀与丁香紫严格留给氧谱跃迁、风速警戒与高层电离层回波，十小时连续值守后的视线依旧平和稳定。"
                : "After 21:00 UTC, the 557.7nm photometer in Adventdalen climbs steadily. By confining station focus to a single Frost register and reserving sage, ochre, and mauve strictly for spectral arcs, wind alerts, and F-region echoes, ten-hour overnight watches stay effortless."}
            </p>
          </div>

          {/* Interactive 420m Ice-Core Stratigraphic Depth Cross-Section SVG */}
          <section className="nra-panel-deep space-y-4 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <NraIcon icon={Layers} size="sm" className="text-[var(--nra-frost-text)]" />
                <h2 className="nra-mono text-xs font-semibold uppercase tracking-[0.09em] text-[var(--nra-frost-text)]">
                  {isZh
                    ? "420m 冰芯地层纵剖面交互检视"
                    : "420m Ice-Core Stratigraphic Cross-Section"}
                </h2>
              </div>
              <NraBadge tone={activeLayer.tone}>
                {activeLayer.depth} · {activeLayer.epoch}
              </NraBadge>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {/* Interactive Vertical Stratigraphic Core SVG */}
              <div className="min-w-0 sm:col-span-5">
                <svg
                  viewBox="0 0 210 250"
                  fill="none"
                  className="h-[250px] w-full"
                  role="img"
                  aria-label={
                    isZh
                      ? `420米冰芯地层剖面图，当前选中 ${activeLayer.depth}`
                      : `420 meter ice-core cross-section highlighting ${activeLayer.depth}`
                  }
                >
                  {/* Depth axis ruler */}
                  <line
                    x1="44"
                    y1="14"
                    x2="44"
                    y2="236"
                    stroke="var(--nra-rule-strong)"
                    strokeWidth="1.2"
                  />
                  {[
                    { y: 16, label: "0m" },
                    { y: 54, label: "18m" },
                    { y: 102, label: "84m" },
                    { y: 148, label: "162m" },
                    { y: 194, label: "290m" },
                    { y: 234, label: "420m" },
                  ].map((tick) => (
                    <g key={tick.label}>
                      <line
                        x1="39"
                        y1={tick.y}
                        x2="44"
                        y2={tick.y}
                        stroke="var(--nra-rule-strong)"
                        strokeWidth="1.2"
                      />
                      <text
                        x="35"
                        y={tick.y + 3}
                        textAnchor="end"
                        fill="var(--nra-ink-muted)"
                        fontSize="9.5"
                        fontFamily="var(--nra-font-mono)"
                      >
                        {tick.label}
                      </text>
                    </g>
                  ))}

                  {/* 5 Interactive Stratigraphic Ice Bands */}
                  {ICE_STRATA.map((st, idx) => {
                    const yTop = 16 + idx * 43;
                    const bandH = 39;
                    const isSel = st.id === activeLayer.id;
                    return (
                      <g
                        key={st.id}
                        onClick={() => setSelectedLayerId(st.id)}
                        className="cursor-pointer"
                      >
                        <rect
                          x="56"
                          y={yTop}
                          width="126"
                          height={bandH}
                          rx="4"
                          fill={st.fillVar}
                          fillOpacity={isSel ? 0.34 : 0.16}
                          stroke={isSel ? "var(--nra-frost)" : st.strokeVar}
                          strokeWidth={isSel ? 2 : 1}
                        />
                        {/* Micro air-bubble stipple pattern inside core cylinder */}
                        <circle
                          cx="76"
                          cy={yTop + 14}
                          r="1.8"
                          fill={st.strokeVar}
                          fillOpacity="0.85"
                        />
                        <circle
                          cx="98"
                          cy={yTop + 26}
                          r="1.3"
                          fill={st.strokeVar}
                          fillOpacity="0.65"
                        />
                        <circle
                          cx="148"
                          cy={yTop + 17}
                          r="1.6"
                          fill={st.strokeVar}
                          fillOpacity="0.75"
                        />
                        {st.id === "tephra" ? (
                          <line
                            x1="58"
                            y1={yTop + 20}
                            x2="180"
                            y2={yTop + 20}
                            stroke="var(--nra-nord13)"
                            strokeWidth="2"
                            strokeDasharray="4 3"
                          />
                        ) : null}
                        <text
                          x="66"
                          y={yTop + 17}
                          fill="var(--nra-ink)"
                          fontSize="10"
                          fontWeight="600"
                          fontFamily="var(--nra-font-mono)"
                        >
                          {st.depth}
                        </text>
                        <text
                          x="66"
                          y={yTop + 31}
                          fill="var(--nra-ink-sub)"
                          fontSize="9"
                          fontFamily="var(--nra-font-mono)"
                        >
                          {st.epoch} · {st.co2}
                        </text>
                        {isSel ? (
                          <path
                            d={`M190 ${yTop + bandH / 2}L198 ${yTop + bandH / 2 - 5}V${yTop + bandH / 2 + 5}Z`}
                            fill="var(--nra-frost)"
                          />
                        ) : null}
                      </g>
                    );
                  })}
                </svg>
              </div>

              {/* Right: Depth Layer Selector & Lab Telemetry Readout */}
              <div className="flex min-w-0 flex-col justify-between space-y-3 sm:col-span-7">
                <div className="flex flex-wrap gap-1.5">
                  {ICE_STRATA.map((st) => {
                    const active = st.id === activeLayer.id;
                    return (
                      <button
                        key={st.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setSelectedLayerId(st.id)}
                        style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                        className={[
                          "nra-transition nra-mono cursor-pointer border px-2.5 py-1 text-[11px] font-medium",
                          active
                            ? "border-[var(--nra-frost)] bg-[var(--nra-frost-soft)] text-[var(--nra-frost-text)]"
                            : "border-[var(--nra-rule)] bg-[var(--nra-bg-surface)] text-[var(--nra-ink-sub)] hover:border-[var(--nra-frost)]/60",
                        ].join(" ")}
                      >
                        {st.depth}
                      </button>
                    );
                  })}
                </div>

                <div className="nra-card space-y-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="nra-display text-sm font-bold text-[var(--nra-ink)]">
                      {isZh ? activeLayer.zh : activeLayer.en}
                    </h3>
                    <span className="nra-mono text-[11px] text-[var(--nra-frost-text)]">
                      {activeLayer.epoch}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? activeLayer.noteZh : activeLayer.noteEn}
                  </p>

                  <div className="grid grid-cols-3 gap-2 border-t border-[var(--nra-rule-faint)] pt-3">
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-[10px] text-[var(--nra-ink-muted)]">
                        <NraIcon
                          icon={Thermometer}
                          size="xs"
                          className="text-[var(--nra-frost-text)]"
                        />
                        <span>{isZh ? "冰温" : "Temp"}</span>
                      </div>
                      <div className="nra-mono mt-0.5 text-xs font-bold text-[var(--nra-ink)]">
                        {activeLayer.temp}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-[10px] text-[var(--nra-ink-muted)]">
                        <NraIcon
                          icon={Snowflake}
                          size="xs"
                          className="text-[var(--nra-aurora-green-text)]"
                        />
                        <span>CO₂</span>
                      </div>
                      <div className="nra-mono mt-0.5 text-xs font-bold text-[var(--nra-aurora-green-text)]">
                        {activeLayer.co2}
                      </div>
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 text-[10px] text-[var(--nra-ink-muted)]">
                        <NraIcon
                          icon={Compass}
                          size="xs"
                          className="text-[var(--nra-aurora-amber-text)]"
                        />
                        <span>{isZh ? "密度" : "Density"}</span>
                      </div>
                      <div className="nra-mono mt-0.5 text-xs font-bold text-[var(--nra-ink)]">
                        {activeLayer.density}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </article>

        {/* Right: Live Appendable Shortwave Aurora Radio Dispatch Feed */}
        <aside className="nra-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2 border-b border-[var(--nra-rule)] pb-3">
              <div className="flex items-center gap-2">
                <NraIcon icon={Radio} size="sm" className="text-[var(--nra-aurora-green-text)]" />
                <div>
                  <h2 className="nra-display text-sm font-bold text-[var(--nra-ink)]">
                    {isZh ? "短波极光观测电台" : "Shortwave Radio Dispatch"}
                  </h2>
                  <p className="nra-mono text-[10.5px] text-[var(--nra-ink-muted)]">
                    USB 4.62 MHz · {dispatches.length} {isZh ? "条通联" : "LOGGED"}
                  </p>
                </div>
              </div>
              <NraBadge tone="green">RX ACTIVE</NraBadge>
            </div>

            <div className="space-y-3">
              {dispatches.map((msg) => (
                <div key={msg.id} className="nra-panel-deep nra-frost-settle space-y-1.5 p-3.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-1.5">
                      <NraBadge tone={msg.tone}>{msg.callsign}</NraBadge>
                      <span className="nra-mono text-[10.5px] text-[var(--nra-frost-text)]">
                        {msg.band}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 font-mono text-[10.5px] text-[var(--nra-ink-muted)]">
                      <span>{msg.snr}</span>
                      <span>{msg.utc}</span>
                    </div>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--nra-ink-sub)]">
                    {isZh ? msg.text.zh : msg.text.en}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <form onSubmit={handleSend} className="space-y-3 border-t border-[var(--nra-rule)] pt-4">
            <div className="flex flex-wrap items-center gap-1.5">
              {(["HF-LOG", "557.7nm", "CORE-420M", "ICE-SONAR"] as const).map((band) => (
                <button
                  key={band}
                  type="button"
                  aria-pressed={draftBand === band}
                  onClick={() => setDraftBand(band)}
                  style={{ borderRadius: "var(--nra-radius-ctrl)" }}
                  className={[
                    "nra-transition nra-mono cursor-pointer border px-2 py-1 text-[10.5px] font-medium",
                    draftBand === band
                      ? "border-[var(--nra-frost)] bg-[var(--nra-frost-soft)] text-[var(--nra-frost-text)]"
                      : "border-[var(--nra-rule)] bg-[var(--nra-bg-deep)] text-[var(--nra-ink-muted)] hover:text-[var(--nra-ink)]",
                  ].join(" ")}
                >
                  {band}
                </button>
              ))}
            </div>
            <NraInput
              label={isZh ? "发报现场观测电文" : "Transmit Field Dispatch"}
              placeholder={
                isZh
                  ? "输入极光方位、冰芯深度或海冰风速记录..."
                  : "Log aurora azimuth, core depth, or sky clarity..."
              }
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
            />
            <NraButton type="submit" variant="frost" className="w-full">
              <NraIcon icon={Send} size="xs" />
              {isZh ? `通过 ${draftBand} 发送电文` : `Transmit on ${draftBand}`}
            </NraButton>
          </form>
        </aside>
      </div>
    </div>
  );
}
