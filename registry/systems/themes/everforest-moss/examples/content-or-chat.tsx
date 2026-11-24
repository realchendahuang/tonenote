import {
  BookOpen,
  CloudRain,
  Compass,
  Droplets,
  Leaf,
  Mountain,
  Send,
  Sprout,
  Trees,
} from "lucide-react";
import * as React from "react";
import {
  EvfBadge,
  EvfButton,
  EvfContrastLadder,
  EvfIcon,
  EvfInput,
  evfContrastClass,
  type EvfBadgeTone,
  type EvfContrastTier,
  type EvfLocale,
} from "../primitives";

type ProbeId = "canopy" | "trunk" | "creek" | "peat";
type FontScale = "compact" | "standard" | "generous";
type LineRhythm = "snug" | "airy";

interface FieldLog {
  id: string;
  time: string;
  author: string;
  habitat: ProbeId;
  humidity: string;
  tone: EvfBadgeTone;
  body: { zh: string; en: string };
}

interface AltitudeProbe {
  id: ProbeId;
  height: string;
  tag: string;
  tone: EvfBadgeTone;
  label: { zh: string; en: string };
  species: string;
  humidity: number;
  temp: string;
  lux: string;
  ySvg: number;
  note: { zh: string; en: string };
}

const ALTITUDE_PROBES: AltitudeProbe[] = [
  {
    id: "canopy",
    height: "24m",
    tag: "CANOPY",
    tone: "yellow",
    label: { zh: "柳杉树冠散射层", en: "Cedar Canopy Crown" },
    species: "Polytrichum commune",
    humidity: 74,
    temp: "13.4 °C",
    lux: "1,850 lux",
    ySvg: 34,
    note: {
      zh: "针叶枝桠将正午强光筛成均匀漫射光斑，高光不过曝、阴影不死黑，视觉适应极其平顺。",
      en: "Cedar needles break harsh midday sun into even dappled shade with neither blown glare nor pitch shadow.",
    },
  },
  {
    id: "trunk",
    height: "8m",
    tag: "TRUNK",
    tone: "orange",
    label: { zh: "湿润树皮附生层", en: "Damp Bark Epiphyte" },
    species: "Frullania tamarisci",
    humidity: 82,
    temp: "12.6 °C",
    lux: "880 lux",
    ySvg: 84,
    note: {
      zh: "云雾沿树干流下形成微酸性润膜，棕红树皮与松绿苔带之间呈现温润自然的低反差过渡。",
      en: "Stemflow mist coats cedar bark in a damp film where warm bark orange borders muted sage cushions.",
    },
  },
  {
    id: "creek",
    height: "4m",
    tag: "CREEK",
    tone: "aqua",
    label: { zh: "溪涧北坡砾石带", en: "North Creek Gravel" },
    species: "Leucobryum glaucum",
    humidity: 88,
    temp: "11.5 °C",
    lux: "540 lux",
    ySvg: 134,
    note: {
      zh: "流动山泉带来稳定冷雾，白发藓垫在漫反射下显露柔和青碧，与水藓共同维持谷底微湿平衡。",
      en: "Cold brook spray sustains continuous vapour, giving pincushion moss a calm spring-aqua glow.",
    },
  },
  {
    id: "peat",
    height: "0m",
    tag: "PEAT",
    tone: "sage",
    label: { zh: "林地泥炭腐殖层", en: "Peat Moss Floor" },
    species: "Sphagnum palustre",
    humidity: 94,
    temp: "10.6 °C",
    lux: "310 lux",
    ySvg: 182,
    note: {
      zh: "倒木与泥炭藓吸收了绝大部分杂散反射光，形成宛如护眼暗底画布般的静谧阅读基底。",
      en: "Nurse logs and bog moss absorb stray reflections, forming a hushed low-glare floor beneath the forest.",
    },
  },
];

const INITIAL_LOGS: FieldLog[] = [
  {
    id: "l1",
    time: "07:20",
    author: "M. Takahashi",
    habitat: "peat",
    humidity: "94% RH",
    tone: "sage",
    body: {
      zh: "晨雾穿过柳杉林冠，地面阔叶泥炭藓含水量回升至 94%，叶面在漫射光下呈温润鼠尾草灰绿。",
      en: "Morning fog drifted through cedar boughs; bog moss moisture reached 94% in soft sage hue.",
    },
  },
  {
    id: "l2",
    time: "08:50",
    author: "S. Lindholm",
    habitat: "creek",
    humidity: "88% RH",
    tone: "aqua",
    body: {
      zh: "北坡溪涧砾石区新记录三丛垫状白发藓，边缘水雾凝珠，已登记入编号 BRY-118 标本夹。",
      en: "Logged three fresh pincushion moss clumps along north creek boulders under accession BRY-118.",
    },
  },
  {
    id: "l3",
    time: "09:45",
    author: "Chen Yao",
    habitat: "canopy",
    humidity: "74% RH",
    tone: "yellow",
    body: {
      zh: "高地倒木采得大金发藓成熟孢蒴，琥珀金帽状体完整，已用未漂白羊皮吸潮纸平压。",
      en: "Collected intact haircap spore capsules on a highland nurse log and pressed them in rag parchment.",
    },
  },
  {
    id: "l4",
    time: "10:35",
    author: "H. Fujimoto",
    habitat: "trunk",
    humidity: "81% RH",
    tone: "orange",
    body: {
      zh: "离地 8 米杉树北侧树皮附生耳叶苔群落长势稳定，微风穿林时湿度波动不超过 3%。",
      en: "North-facing bark epiphytes at 8m remain steady with under 3% humidity drift during gusts.",
    },
  },
];

const HABITAT_BADGE_TONE: Record<ProbeId, EvfBadgeTone> = {
  canopy: "yellow",
  trunk: "orange",
  creek: "aqua",
  peat: "sage",
};

export default function EverforestMossContentOrChat({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [fontScale, setFontScale] = React.useState<FontScale>("standard");
  const [lineRhythm, setLineRhythm] = React.useState<LineRhythm>("airy");
  const [paperTier, setPaperTier] = React.useState<EvfContrastTier>("medium");
  const [probeId, setProbeId] = React.useState<ProbeId>("peat");

  const [logs, setLogs] = React.useState<FieldLog[]>(INITIAL_LOGS);
  const [streamFilter, setStreamFilter] = React.useState<ProbeId | "all">("all");
  const [composerHabitat, setComposerHabitat] = React.useState<ProbeId>("peat");
  const [composerRh, setComposerRh] = React.useState("90% RH");
  const [draft, setDraft] = React.useState("");

  const activeProbe = ALTITUDE_PROBES.find((p) => p.id === probeId) ?? ALTITUDE_PROBES[3];

  const visibleLogs =
    streamFilter === "all" ? logs : logs.filter((item) => item.habitat === streamFilter);

  const proseSizeClass =
    fontScale === "compact"
      ? "text-[14px]"
      : fontScale === "generous"
        ? "text-[17px]"
        : "text-[15.5px]";

  const proseLeadingClass = lineRhythm === "snug" ? "leading-[1.68]" : "leading-[1.92]";

  const handleAppend = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, "0");
    const mm = String(now.getMinutes()).padStart(2, "0");
    setLogs((prev) => [
      ...prev,
      {
        id: `l-${Date.now()}`,
        time: `${hh}:${mm}`,
        author: isZh ? "田野记录员" : "Field Naturalist",
        habitat: composerHabitat,
        humidity: composerRh,
        tone: HABITAT_BADGE_TONE[composerHabitat],
        body: { zh: text, en: text },
      },
    ]);
    setDraft("");
    if (streamFilter !== "all" && streamFilter !== composerHabitat) {
      setStreamFilter("all");
    }
  };

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6 sm:py-7">
        {/* Top Reading Comfort Control Bar */}
        <header className="evf-card flex flex-col gap-3.5 px-4 py-3.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 flex-wrap items-center gap-2">
            <EvfBadge tone="sage">
              <EvfIcon icon={BookOpen} size="xs" />
              {isZh ? "雾林生态专论 · 第 19 札" : "BOTANICAL MONOGRAPH · NO. 19"}
            </EvfBadge>
            <EvfBadge tone="aqua">1,420m · 88% RH</EvfBadge>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            {/* Font Size Toggle */}
            <div
              role="group"
              aria-label={isZh ? "正文字号" : "Prose size"}
              style={{ borderRadius: "var(--evf-radius-ctrl)" }}
              className="inline-flex items-center gap-0.5 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-0.5"
            >
              {(
                [
                  { id: "compact", label: "A-" },
                  { id: "standard", label: "A" },
                  { id: "generous", label: "A+" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={fontScale === opt.id}
                  onClick={() => setFontScale(opt.id)}
                  style={{ borderRadius: "4px" }}
                  className={[
                    "evf-transition evf-mono cursor-pointer px-2 py-1 text-[11px] font-semibold",
                    fontScale === opt.id
                      ? "bg-[var(--evf-bg-surface)] text-[var(--evf-sage-text)] ring-1 ring-[var(--evf-sage)]/45"
                      : "text-[var(--evf-ink-muted)] hover:text-[var(--evf-ink)]",
                  ].join(" ")}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {/* Line-Height Toggle */}
            <div
              role="group"
              aria-label={isZh ? "行距节奏" : "Line rhythm"}
              style={{ borderRadius: "var(--evf-radius-ctrl)" }}
              className="inline-flex items-center gap-0.5 border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] p-0.5"
            >
              {(
                [
                  { id: "snug", zh: "紧凑行距", en: "Snug" },
                  { id: "airy", zh: "舒朗行距", en: "Airy" },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={lineRhythm === opt.id}
                  onClick={() => setLineRhythm(opt.id)}
                  style={{ borderRadius: "4px" }}
                  className={[
                    "evf-transition cursor-pointer px-2.5 py-1 text-[11px] font-medium",
                    lineRhythm === opt.id
                      ? "bg-[var(--evf-bg-surface)] text-[var(--evf-aqua-text)] ring-1 ring-[var(--evf-aqua)]/45"
                      : "text-[var(--evf-ink-muted)] hover:text-[var(--evf-ink)]",
                  ].join(" ")}
                >
                  {isZh ? opt.zh : opt.en}
                </button>
              ))}
            </div>

            <EvfContrastLadder value={paperTier} onChange={setPaperTier} locale={locale} compact />
          </div>
        </header>

        {/* Main 2-Column Monograph + Field Observation Stream */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* LEFT: Long-Form Botanical Monograph + Interactive Altitude/Humidity SVG */}
          <article
            className={`${evfContrastClass(paperTier)} evf-specimen-sheet min-w-0 space-y-5 p-5 sm:p-7 lg:col-span-7`}
          >
            <div className="space-y-2.5 border-b border-[var(--evf-specimen-rule)] pb-4">
              <div className="evf-mono flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[var(--evf-ink-muted)]">
                <span>M. TAKAHASHI · CHEN YAO</span>
                <span>·</span>
                <span>
                  {isZh ? "屋久岛柳杉样带 · 十月秋雾季" : "YAKUSHIMA CEDAR TRANSECT · OCT 18"}
                </span>
              </div>
              <h1 className="evf-display text-2xl font-medium leading-snug text-[var(--evf-ink)] sm:text-[32px]">
                {isZh
                  ? "针叶林荫的光学静谧：从泥炭藓地被到长时研读的护眼底韵"
                  : "Optical Stillness Beneath the Cedar Canopy: How Forest Light Protects Long Reading"}
              </h1>
            </div>

            {/* 3-Paragraph Ecological Monograph with Herbarium Stamp Callouts */}
            <div
              className={`max-w-[65ch] space-y-4 text-[var(--evf-ink-sub)] ${proseSizeClass} ${proseLeadingClass}`}
            >
              <p>
                {isZh
                  ? "雨后步入海拔一千四百米的柳杉云雾林，最先舒缓下来的往往是双眼的睫状肌。上方二十四米高的针叶林冠像一层天然柔和滤镜，把刺眼的直射日光打散为均匀的青灰漫射；树干湿润的棕褐树皮与脚下饱水的泥炭藓垫，构成了明暗平顺、毫无锐利眩光的天然色阶。"
                  : "Stepping beneath a rain-washed cedar canopy at 1,420 meters, the first muscles to relax are the eyes. Twenty-four meters overhead, conifer needles disperse harsh sunlight into an even green-gray wash while wet bark and water-logged bog moss settle into soft, glare-free luminance steps."}
              </p>

              {/* Herbarium Archival Stamp Callout 1 */}
              <aside className="evf-panel-deep flex flex-col gap-2 border-l-2 border-l-[var(--evf-sage)] p-3.5 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0 space-y-0.5">
                  <div className="evf-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--evf-sage-text)]">
                    {isZh ? "标本印记 · BRY-104" : "HERBARIUM STAMP · BRY-104"}
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--evf-ink)]">
                    {isZh
                      ? "阔叶泥炭藓（Sphagnum palustre）透明储水细胞可锁住自身干重二十倍以上的林雾水分。"
                      : "Hyaline cells in Sphagnum palustre retain over twenty times their dry weight in valley mist."}
                  </p>
                </div>
                <EvfBadge tone="sage" className="shrink-0 self-start sm:self-center">
                  94% RH
                </EvfBadge>
              </aside>

              <p>
                {isZh
                  ? "传统的数字阅读界面常常在刺眼的纯白与冰冷的死黑之间剧烈摇摆，持续数小时翻阅田野志或代码库后，边缘高反差会迅速放大视觉残影。将林地炭松暗底与未漂白草纸引入日常笔记本后，无论是深夜复盘标本显微记录，还是白昼在窗畔对照分类检索表，画面都像刚压平的无酸植物标本纸一样安定沉着。"
                  : "Conventional digital pages swing sharply between bleached glare and cold pitch black, amplifying afterimages during multi-hour study. Grounding a research notebook in warm pine-charcoal nights and unbleached rag-paper days keeps both nocturnal microscopy logs and sunlit taxonomy keys quietly effortless."}
              </p>

              <p>
                {isZh
                  ? "更微妙的是自然界对强调色的克制：只有溪畔新苔泛起清浅林泉青，只有秋季成熟的金发藓孢蒴透出枯叶琥珀，只有含铁砂岩裂缝才显露温润赤陶。每一种微气候层次各司其职，既让关键注记一目了然，又绝不打扰沉潜思考的呼吸节奏。"
                  : "Equally restorative is nature's restraint with accent colour: spring aqua appears only along cool brook margins, ochre glows on autumn spore capsules, and warm terracotta traces iron-rich cliff seams. Every tone guides attention calmly without breaking the cadence of thought."}
              </p>

              {/* Herbarium Stamp Callout 2 */}
              <aside className="evf-panel-deep flex items-start gap-2.5 border-l-2 border-l-[var(--evf-yellow)] p-3.5">
                <EvfIcon
                  icon={Compass}
                  size="sm"
                  className="mt-0.5 text-[var(--evf-yellow-text)]"
                />
                <div className="min-w-0">
                  <div className="evf-mono text-[10.5px] font-semibold uppercase tracking-[0.1em] text-[var(--evf-yellow-text)]">
                    {isZh ? "季候采样提示 · 十月中下旬" : "SEASONAL FIELD ADVISORY · MID-OCTOBER"}
                  </div>
                  <p className="mt-0.5 text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh
                      ? "连续晴朗三日后，砂岩陡壁（2m 层）地钱群落含水量下降较快，建议优先在清晨八点前完成微气候探针采样。"
                      : "After three dry days, sandstone cliff liverworts lose moisture rapidly; log hygrometer readings before 08:00."}
                  </p>
                </div>
              </aside>
            </div>

            {/* Interactive Canopy Altitude & Humidity Cross-Section SVG */}
            <section className="evf-panel-deep space-y-3.5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <EvfIcon icon={Mountain} size="xs" className="text-[var(--evf-sage-text)]" />
                  <h2 className="evf-mono text-xs font-semibold uppercase tracking-[0.09em] text-[var(--evf-sage-text)]">
                    {isZh ? "林冠海拔与湿度剖面探针" : "Canopy Altitude & Humidity Cross-Section"}
                  </h2>
                </div>
                <EvfBadge tone={activeProbe.tone}>
                  {activeProbe.height} · {activeProbe.humidity}% RH
                </EvfBadge>
              </div>

              <svg
                viewBox="0 0 460 212"
                fill="none"
                className="h-auto w-full"
                role="img"
                aria-label={isZh ? "林冠海拔与湿度剖面图" : "Canopy altitude and humidity profile"}
              >
                {/* Background subtle vertical gradient bands */}
                <rect
                  x="66"
                  y="10"
                  width="380"
                  height="48"
                  rx="6"
                  fill="var(--evf-yellow-soft)"
                  fillOpacity="0.45"
                />
                <rect
                  x="66"
                  y="62"
                  width="380"
                  height="46"
                  rx="6"
                  fill="var(--evf-orange-soft)"
                  fillOpacity="0.35"
                />
                <rect
                  x="66"
                  y="112"
                  width="380"
                  height="46"
                  rx="6"
                  fill="var(--evf-aqua-soft)"
                  fillOpacity="0.45"
                />
                <rect
                  x="66"
                  y="162"
                  width="380"
                  height="42"
                  rx="6"
                  fill="var(--evf-sage-soft)"
                  fillOpacity="0.55"
                />

                {/* Cedar tree trunk & canopy cross-section silhouette */}
                <path
                  d="M120 198 V30"
                  stroke="var(--evf-orange)"
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeOpacity="0.55"
                />
                <path
                  d="M84 54 L120 16 L156 54 Z M92 78 L120 42 L148 78 Z"
                  fill="var(--evf-sage)"
                  fillOpacity="0.55"
                />
                {/* Creek ripple & peat hillock */}
                <path
                  d="M150 144 Q182 132 214 144 T278 144 T342 144"
                  stroke="var(--evf-aqua)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeOpacity="0.7"
                />
                <path
                  d="M74 198 C108 176 154 178 192 198 C236 178 292 178 338 198 Z"
                  fill="var(--evf-sage)"
                  fillOpacity="0.42"
                />

                {/* Vertical probe axis */}
                <line
                  x1="50"
                  y1="20"
                  x2="50"
                  y2="196"
                  stroke="var(--evf-rule-strong)"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />

                {/* Clickable altitude probes */}
                {ALTITUDE_PROBES.map((probe) => {
                  const isSel = probe.id === probeId;
                  const barWidth = Math.round((probe.humidity / 100) * 145);
                  return (
                    <g
                      key={probe.id}
                      onClick={() => setProbeId(probe.id)}
                      className="cursor-pointer"
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") setProbeId(probe.id);
                      }}
                    >
                      <text
                        x="40"
                        y={probe.ySvg + 4}
                        textAnchor="end"
                        fill={isSel ? "var(--evf-ink)" : "var(--evf-ink-muted)"}
                        style={{
                          fontFamily: "var(--evf-font-mono)",
                          fontSize: "10.5px",
                          fontWeight: 600,
                        }}
                      >
                        {probe.height}
                      </text>
                      <circle
                        cx="50"
                        cy={probe.ySvg}
                        r={isSel ? "5.5" : "3.5"}
                        fill={isSel ? "var(--evf-sage)" : "var(--evf-bg-surface)"}
                        stroke="var(--evf-sage)"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="56"
                        y1={probe.ySvg}
                        x2="192"
                        y2={probe.ySvg}
                        stroke={isSel ? "var(--evf-sage)" : "var(--evf-rule)"}
                        strokeWidth={isSel ? "1.4" : "0.8"}
                        strokeDasharray={isSel ? undefined : "2 3"}
                      />
                      <text
                        x="198"
                        y={probe.ySvg - 3}
                        fill="var(--evf-ink)"
                        style={{
                          fontFamily: "var(--evf-font-display)",
                          fontSize: "11.5px",
                          fontWeight: 600,
                        }}
                      >
                        {isZh ? probe.label.zh : probe.label.en}
                      </text>
                      {/* Humidity progress bar inside SVG */}
                      <rect
                        x="198"
                        y={probe.ySvg + 5}
                        width="145"
                        height="5.5"
                        rx="3"
                        fill="var(--evf-bg-surface)"
                      />
                      <rect
                        x="198"
                        y={probe.ySvg + 5}
                        width={barWidth}
                        height="5.5"
                        rx="3"
                        fill={
                          probe.id === "canopy"
                            ? "var(--evf-yellow)"
                            : probe.id === "trunk"
                              ? "var(--evf-orange)"
                              : probe.id === "creek"
                                ? "var(--evf-aqua)"
                                : "var(--evf-sage)"
                        }
                      />
                      <text
                        x="352"
                        y={probe.ySvg + 10}
                        fill={isSel ? "var(--evf-aqua-text)" : "var(--evf-ink-muted)"}
                        style={{
                          fontFamily: "var(--evf-font-mono)",
                          fontSize: "10px",
                          fontWeight: 600,
                        }}
                      >
                        {probe.humidity}% · {probe.temp}
                      </text>
                    </g>
                  );
                })}
              </svg>

              {/* Probe Selector Pills + Active Probe Ecological Readout */}
              <div className="flex flex-wrap gap-1.5">
                {ALTITUDE_PROBES.map((probe) => (
                  <EvfButton
                    key={probe.id}
                    size="sm"
                    variant={probeId === probe.id ? "sage" : "outline"}
                    onClick={() => setProbeId(probe.id)}
                  >
                    {probe.height} · {probe.tag}
                  </EvfButton>
                ))}
              </div>

              <div className="rounded-[6px] border border-[var(--evf-rule)] bg-[var(--evf-bg-surface)] p-3.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="evf-display text-sm font-semibold italic text-[var(--evf-ink)]">
                    {activeProbe.species}
                  </span>
                  <span className="evf-mono text-[11px] text-[var(--evf-aqua-text)]">
                    {activeProbe.humidity}% RH · {activeProbe.temp} · {activeProbe.lux}
                  </span>
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                  {isZh ? activeProbe.note.zh : activeProbe.note.en}
                </p>
              </div>
            </section>
          </article>

          {/* RIGHT: Live Naturalist Observation Stream & Habitat-Tagged Composer */}
          <aside className="evf-card flex min-w-0 flex-col justify-between space-y-4 p-5 lg:col-span-5">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--evf-rule)] pb-3">
                <div className="flex items-center gap-2">
                  <EvfIcon icon={Leaf} size="sm" className="text-[var(--evf-sage-text)]" />
                  <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                    {isZh ? "林地田野观察流" : "Naturalist Observation Stream"}
                  </h2>
                </div>
                <EvfBadge tone="sage">{visibleLogs.length}</EvfBadge>
              </div>

              {/* Habitat Stream Filter Chips */}
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { id: "all", zh: "全部", en: "All" },
                    { id: "canopy", zh: "林冠", en: "Canopy" },
                    { id: "trunk", zh: "树干", en: "Trunk" },
                    { id: "creek", zh: "溪涧", en: "Creek" },
                    { id: "peat", zh: "泥炭", en: "Peat" },
                  ] as const
                ).map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    onClick={() => setStreamFilter(chip.id)}
                    style={{ borderRadius: "var(--evf-radius-pill)" }}
                    className={[
                      "evf-transition evf-mono cursor-pointer border px-2.5 py-0.5 text-[11px]",
                      streamFilter === chip.id
                        ? "border-[var(--evf-sage)] bg-[var(--evf-sage-soft)] font-semibold text-[var(--evf-sage-text)]"
                        : "border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] text-[var(--evf-ink-muted)] hover:text-[var(--evf-ink)]",
                    ].join(" ")}
                  >
                    {isZh ? chip.zh : chip.en}
                  </button>
                ))}
              </div>

              {/* Observation Entries */}
              <div className="space-y-3">
                {visibleLogs.map((item) => (
                  <div key={item.id} className="evf-panel-deep evf-canopy-settle space-y-2 p-3.5">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-xs font-semibold text-[var(--evf-ink)]">
                          {item.author}
                        </span>
                        <EvfBadge tone={item.tone}>{item.habitat.toUpperCase()}</EvfBadge>
                      </div>
                      <span className="evf-mono text-[10.5px] text-[var(--evf-ink-muted)]">
                        {item.humidity} · {item.time}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                      {isZh ? item.body.zh : item.body.en}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Live Appendable Naturalist Composer with Habitat Badge Selector */}
            <form
              onSubmit={handleAppend}
              className="space-y-3 border-t border-[var(--evf-rule)] pt-4"
            >
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs text-[var(--evf-ink-sub)]">
                  <span>{isZh ? "选择采样生境标签" : "Habitat Tag"}</span>
                  <span className="evf-mono text-[11px] text-[var(--evf-aqua-text)]">
                    {composerRh}
                  </span>
                </div>
                <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-4">
                  {(
                    [
                      { id: "canopy", icon: Trees, zh: "林冠", en: "Canopy" },
                      { id: "trunk", icon: CloudRain, zh: "树干", en: "Trunk" },
                      { id: "creek", icon: Droplets, zh: "溪涧", en: "Creek" },
                      { id: "peat", icon: Sprout, zh: "泥炭", en: "Peat" },
                    ] as const
                  ).map((h) => {
                    const active = composerHabitat === h.id;
                    return (
                      <button
                        key={h.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => {
                          setComposerHabitat(h.id);
                          const matched = ALTITUDE_PROBES.find((p) => p.id === h.id);
                          if (matched) setComposerRh(`${matched.humidity}% RH`);
                        }}
                        style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                        className={[
                          "evf-transition flex cursor-pointer items-center justify-center gap-1 border px-2 py-1.5 text-xs font-medium",
                          active
                            ? "border-[var(--evf-sage)] bg-[var(--evf-sage-soft)] text-[var(--evf-sage-text)]"
                            : "border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] text-[var(--evf-ink-sub)] hover:border-[var(--evf-sage)]/60",
                        ].join(" ")}
                      >
                        <EvfIcon icon={h.icon} size="xs" />
                        <span>{isZh ? h.zh : h.en}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <EvfInput
                label={isZh ? "追加林地观察记录" : "Append Field Observation"}
                placeholder={
                  isZh
                    ? "记录苔藓含水变化、孢子成熟度或林冠照度..."
                    : "Record moss moisture, spore maturity, or dappled light..."
                }
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />

              <EvfButton type="submit" variant="sage" className="w-full">
                <EvfIcon icon={Send} size="xs" />
                {isZh ? "写入田野观察流" : "Append to Field Stream"}
              </EvfButton>
            </form>
          </aside>
        </div>
      </div>
    </div>
  );
}
