import {
  BookOpen,
  CloudRain,
  Compass,
  Droplets,
  Eye,
  FileCode2,
  Leaf,
  Mountain,
  Sprout,
  Trees,
} from "lucide-react";
import * as React from "react";
import {
  EVF_BOTANICAL_PIGMENTS,
  EVF_CONTRAST_TIERS,
  EvfBadge,
  EvfButton,
  EvfContrastLadder,
  EvfHerbariumMark,
  EvfIcon,
  EvfTabs,
  EvfYamlWindow,
  evfContrastClass,
  type EvfBadgeTone,
  type EvfContrastTier,
  type EvfLocale,
  type EvfYamlLine,
} from "../primitives";

type StratumId = "canopy" | "creek" | "cliff" | "peat";
type BufferKind = "vim" | "markdown";

interface HabitatStratum {
  id: StratumId;
  elevation: string;
  code: string;
  species: string;
  common: { zh: string; en: string };
  zoneLabel: { zh: string; en: string };
  humidity: string;
  lux: string;
  temp: string;
  tone: Exclude<EvfBadgeTone, "neutral">;
  pressedDate: string;
  note: { zh: string; en: string };
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
}

const HABITAT_STRATA: HabitatStratum[] = [
  {
    id: "canopy",
    elevation: "24m",
    code: "BRY-127",
    species: "Polytrichum commune",
    common: { zh: "大金发藓 · 针叶林冠", en: "Common Haircap · Pine Canopy" },
    zoneLabel: { zh: "针叶林冠 24m", en: "Canopy 24m" },
    humidity: "74% RH",
    lux: "1,850 lux",
    temp: "13.4 °C",
    tone: "yellow",
    pressedDate: "2026-10-12",
    note: {
      zh: "柳杉树冠过滤直射阳光，形成柔和斑驳漫射；金发藓成熟孢蒴透出温和枯叶琥珀色。",
      en: "Cedar crowns scatter harsh midday sun into even dappled shade where ochre spore capsules mature.",
    },
    icon: Trees,
  },
  {
    id: "creek",
    elevation: "4m",
    code: "BRY-118",
    species: "Leucobryum glaucum",
    common: { zh: "垫状白发藓 · 溪涧北坡", en: "Pincushion Moss · Creek Bank" },
    zoneLabel: { zh: "溪涧湿坡 4m", en: "Creek 4m" },
    humidity: "86% RH",
    lux: "620 lux",
    temp: "11.8 °C",
    tone: "aqua",
    pressedDate: "2026-10-14",
    note: {
      zh: "冷冽溪雾萦绕砾石北坡，白发藓垫层吸饱水分后泛起澄澈安静的林泉青色。",
      en: "Cool creek mist clings to north gravel banks, tinting dense moss cushions in quiet spring aqua.",
    },
    icon: Droplets,
  },
  {
    id: "cliff",
    elevation: "2m",
    code: "BRY-142",
    species: "Marchantia polymorpha",
    common: { zh: "普通地钱 · 砂岩渗水缝", en: "Umbrella Liverwort · Sandstone Cliff" },
    zoneLabel: { zh: "砂岩岩缝 2m", en: "Cliff 2m" },
    humidity: "68% RH",
    lux: "940 lux",
    temp: "12.5 °C",
    tone: "red",
    pressedDate: "2026-10-15",
    note: {
      zh: "附生于含铁红砂岩微潮裂隙，暖赤陶岩壁与青绿叶状体构成沉稳清晰的自然对比。",
      en: "Anchored along iron-rich damp sandstone seams where warm terracotta stone frames verdant thalli.",
    },
    icon: CloudRain,
  },
  {
    id: "peat",
    elevation: "0m",
    code: "BRY-104",
    species: "Sphagnum palustre",
    common: { zh: "阔叶泥炭藓 · 腐木地被层", en: "Blunt-Leaved Bog Moss · Peat Floor" },
    zoneLabel: { zh: "腐木地被 0m", en: "Peat 0m" },
    humidity: "94% RH",
    lux: "310 lux",
    temp: "10.6 °C",
    tone: "sage",
    pressedDate: "2026-10-18",
    note: {
      zh: "透明储水细胞锁住山谷晨雾，整片苔原呈现极低眩光的鼠尾草灰绿，久视而不疲。",
      en: "Hyaline water cells hold valley mist all afternoon, carpeting the forest floor in restful sage.",
    },
    icon: Sprout,
  },
];

export default function EverforestMossLanding({ locale = "zh" }: { locale?: EvfLocale }) {
  const isZh = locale === "zh";
  const [density, setDensity] = React.useState<EvfContrastTier>("medium");
  const [stratumId, setStratumId] = React.useState<StratumId>("peat");
  const [bufferKind, setBufferKind] = React.useState<BufferKind>("vim");
  const [pigmentId, setPigmentId] = React.useState<Exclude<EvfBadgeTone, "neutral">>("sage");

  const activeTier = EVF_CONTRAST_TIERS[density];
  const activeStratum = HABITAT_STRATA.find((s) => s.id === stratumId) ?? HABITAT_STRATA[3];
  const activePigment =
    EVF_BOTANICAL_PIGMENTS.find((p) => p.id === pigmentId) ?? EVF_BOTANICAL_PIGMENTS[0];

  const VIM_BUFFER: EvfYamlLine[] = [
    {
      tokens: [
        { text: "-- init.lua · Everforest ", tone: "muted" },
        { text: `${density} `, tone: "yellow" },
        { text: "herbarium reading desk", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "require", tone: "blue" },
        { text: "(", tone: "muted" },
        { text: '"everforest"', tone: "sage" },
        { text: ").", tone: "muted" },
        { text: "setup", tone: "aqua" },
        { text: "({", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  background", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: `"${density}"`, tone: "sage" },
        { text: `,  -- ${activeTier.darkBg} / ${activeTier.lightBg}`, tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  italics", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "purple" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  ui_contrast", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: density === "hard" ? '"high"' : '"low"', tone: "yellow" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  specimen_focus", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: `"${activeStratum.code}"`, tone: "orange" },
        { text: ",", tone: "muted" },
      ],
    },
    { tokens: [{ text: "})", tone: "muted" }] },
    {
      tokens: [
        { text: "vim.cmd.colorscheme", tone: "blue" },
        { text: "(", tone: "muted" },
        { text: '"everforest"', tone: "sage" },
        { text: ")", tone: "muted" },
      ],
    },
  ];

  const MARKDOWN_BUFFER: EvfYamlLine[] = [
    { tokens: [{ text: "---", tone: "muted" }] },
    {
      tokens: [
        { text: "voucher", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: activeStratum.code, tone: "sage" },
      ],
    },
    {
      tokens: [
        { text: "species", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `"${activeStratum.species}"`, tone: "yellow" },
      ],
    },
    {
      tokens: [
        { text: "stratum", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: `${activeStratum.id} (${activeStratum.elevation})`, tone: "orange" },
      ],
    },
    {
      tokens: [
        { text: "humidity", tone: "aqua" },
        { text: ": ", tone: "muted" },
        { text: activeStratum.humidity, tone: "blue" },
      ],
    },
    { tokens: [{ text: "---", tone: "muted" }] },
    {
      tokens: [
        { text: "# ", tone: "red" },
        { text: isZh ? activeStratum.common.zh : activeStratum.common.en, tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "See transect ", tone: "muted" },
        { text: "[[yakushima-cedar-floor]]", tone: "aqua" },
        { text: " · ", tone: "muted" },
        { text: `#${activeStratum.id}`, tone: "purple" },
      ],
    },
  ];

  const activeBuffer = bufferKind === "vim" ? VIM_BUFFER : MARKDOWN_BUFFER;
  const activeFilename =
    bufferKind === "vim"
      ? `everforest-${density}.lua`
      : `${activeStratum.code.toLowerCase()}-${activeStratum.id}.md`;

  return (
    <div className="evf-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-5 sm:px-6 sm:py-7">
        {/* Top Herbarium Binder Navigation Rail */}
        <nav
          aria-label={isZh ? "苔原标本志导览栏" : "Herbarium binder navigation"}
          className="evf-card flex flex-col gap-3.5 px-4 py-3.5 sm:px-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3">
            <EvfHerbariumMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <span className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? "苔原标本志" : "Bryophyte Field Herbarium"}
                </span>
                <span className="evf-mono rounded-[4px] border border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] px-1.5 py-0.5 text-[10px] tracking-[0.1em] text-[var(--evf-sage-text)]">
                  {isZh ? "第 19 卷 · 云雾针叶林" : "FOLIO XIX · CLOUD FOREST"}
                </span>
              </div>
              <div className="evf-mono mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-0.5 text-[11px] text-[var(--evf-ink-muted)]">
                <span>{isZh ? "标本图版" : "Plates"}</span>
                <span>·</span>
                <span>{isZh ? "林地剖面" : "Strata"}</span>
                <span>·</span>
                <span>{isZh ? "护眼阅览台" : "Reading Bench"}</span>
                <span>·</span>
                <span>{isZh ? "七色林地色票" : "Pigments"}</span>
              </div>
            </div>
          </div>

          {/* Live Hard / Medium / Soft Background-Density Switcher */}
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="evf-mono text-[10.5px] uppercase tracking-[0.09em] text-[var(--evf-ink-muted)]">
              {isZh ? "底纸密度" : "Canvas"}
            </span>
            <EvfContrastLadder value={density} onChange={setDensity} locale={locale} compact />
          </div>
        </nav>

        {/* Asymmetric Double-Page Botanical Field-Guide Spread */}
        <section className="evf-card relative overflow-hidden">
          {/* Subtle central book-spine hairline on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 bottom-0 left-1/2 hidden w-px -translate-x-1/2 bg-[var(--evf-rule)] lg:block"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* LEFT PAGE: Monograph Heading + Interactive Pressed-Moss Habitat Strata SVG Plate */}
            <div className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-6 lg:pr-7">
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--evf-rule-faint)] pb-3">
                <div className="flex items-center gap-2">
                  <EvfIcon icon={BookOpen} size="xs" className="text-[var(--evf-sage-text)]" />
                  <span className="evf-mono text-[11px] uppercase tracking-[0.11em] text-[var(--evf-ink-muted)]">
                    {isZh ? "左页 · 植物生境剖面图版" : "LEFT FOLIO · HABITAT STRATA PLATE"}
                  </span>
                </div>
                <EvfBadge tone={activeStratum.tone}>{activeStratum.code}</EvfBadge>
              </div>

              <div className="space-y-2.5">
                <h1 className="evf-display text-2xl font-medium leading-tight text-[var(--evf-ink)] sm:text-[32px]">
                  {isZh
                    ? "把雨后炭松林荫与旧羊皮纸的静谧，带回每一页长时研读。"
                    : "Quiet cedar shade and warm rag parchment, pressed for unhurried reading."}
                </h1>
                <p className="max-w-[54ch] text-sm leading-relaxed text-[var(--evf-ink-sub)]">
                  {isZh
                    ? "点击下方森林剖面中的任意海拔层，检视对应苔藓标本的湿度、照度与自然色彩来源；右侧阅览台将随顶部 Hard / Medium / Soft 档位实时切换底色。"
                    : "Select any forest stratum below to inspect pressed bryophyte telemetry and moisture notes while testing Hard, Medium, and Soft surfaces live on the right folio."}
                </p>
              </div>

              {/* Interactive Pressed-Moss Habitat Strata SVG Plate */}
              <div className="evf-panel-deep relative overflow-hidden p-4">
                <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                  <span className="evf-mono text-[10.5px] uppercase tracking-[0.1em] text-[var(--evf-sage-text)]">
                    {isZh
                      ? "屋久岛云雾针叶林垂直生境 · 点击切层"
                      : "CLOUD-FOREST VERTICAL STRATA · CLICK LAYER"}
                  </span>
                  <span className="evf-mono text-[10.5px] text-[var(--evf-ink-muted)]">
                    {activeStratum.elevation} · {activeStratum.humidity}
                  </span>
                </div>

                <svg
                  viewBox="0 0 420 208"
                  fill="none"
                  className="h-auto w-full"
                  role="img"
                  aria-label={isZh ? "苔藓生境海拔分层图" : "Moss habitat elevation strata plate"}
                >
                  {/* Vertical altitude ruler */}
                  <line
                    x1="46"
                    y1="14"
                    x2="46"
                    y2="194"
                    stroke="var(--evf-rule-strong)"
                    strokeWidth="1"
                    strokeDasharray="3 3"
                  />

                  {/* Stratum 1: Canopy 24m */}
                  <g
                    onClick={() => setStratumId("canopy")}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setStratumId("canopy");
                    }}
                  >
                    <rect
                      x="58"
                      y="12"
                      width="348"
                      height="40"
                      rx="6"
                      fill={
                        stratumId === "canopy" ? "var(--evf-yellow-soft)" : "var(--evf-bg-surface)"
                      }
                      stroke={stratumId === "canopy" ? "var(--evf-yellow)" : "var(--evf-rule)"}
                      strokeWidth={stratumId === "canopy" ? "1.5" : "1"}
                    />
                    <text
                      x="38"
                      y="36"
                      textAnchor="end"
                      fill={
                        stratumId === "canopy" ? "var(--evf-yellow-text)" : "var(--evf-ink-muted)"
                      }
                      style={{
                        fontFamily: "var(--evf-font-mono)",
                        fontSize: "10px",
                        fontWeight: 600,
                      }}
                    >
                      24m
                    </text>
                    <circle
                      cx="46"
                      cy="32"
                      r={stratumId === "canopy" ? "4.5" : "3"}
                      fill={stratumId === "canopy" ? "var(--evf-yellow)" : "var(--evf-rule-strong)"}
                    />
                    {/* Pine canopy silhouette */}
                    <path
                      d="M78 40 L90 21 L102 40 Z M94 40 L108 19 L122 40 Z M112 40 L124 23 L136 40 Z"
                      fill="var(--evf-yellow)"
                      fillOpacity={stratumId === "canopy" ? "0.78" : "0.35"}
                    />
                    <text
                      x="152"
                      y="29"
                      fill="var(--evf-ink)"
                      style={{
                        fontFamily: "var(--evf-font-display)",
                        fontSize: "12.5px",
                        fontWeight: 600,
                      }}
                    >
                      Polytrichum commune
                    </text>
                    <text
                      x="152"
                      y="43"
                      fill="var(--evf-ink-muted)"
                      style={{ fontFamily: "var(--evf-font-mono)", fontSize: "9.5px" }}
                    >
                      {isZh ? "针叶林冠 · 74% RH · 1,850 lux" : "Canopy Crown · 74% RH · 1,850 lux"}
                    </text>
                  </g>

                  {/* Stratum 2: Creek 4m */}
                  <g
                    onClick={() => setStratumId("creek")}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setStratumId("creek");
                    }}
                  >
                    <rect
                      x="58"
                      y="60"
                      width="348"
                      height="40"
                      rx="6"
                      fill={
                        stratumId === "creek" ? "var(--evf-aqua-soft)" : "var(--evf-bg-surface)"
                      }
                      stroke={stratumId === "creek" ? "var(--evf-aqua)" : "var(--evf-rule)"}
                      strokeWidth={stratumId === "creek" ? "1.5" : "1"}
                    />
                    <text
                      x="38"
                      y="84"
                      textAnchor="end"
                      fill={stratumId === "creek" ? "var(--evf-aqua-text)" : "var(--evf-ink-muted)"}
                      style={{
                        fontFamily: "var(--evf-font-mono)",
                        fontSize: "10px",
                        fontWeight: 600,
                      }}
                    >
                      4m
                    </text>
                    <circle
                      cx="46"
                      cy="80"
                      r={stratumId === "creek" ? "4.5" : "3"}
                      fill={stratumId === "creek" ? "var(--evf-aqua)" : "var(--evf-rule-strong)"}
                    />
                    {/* Creek ripples & cushion glyph */}
                    <path
                      d="M76 84 Q88 73 100 84 T124 84 T138 84"
                      stroke="var(--evf-aqua)"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeOpacity={stratumId === "creek" ? "0.95" : "0.45"}
                    />
                    <path
                      d="M80 91 Q95 85 110 91 T134 91"
                      stroke="var(--evf-blue)"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                      strokeOpacity={stratumId === "creek" ? "0.85" : "0.4"}
                    />
                    <text
                      x="152"
                      y="77"
                      fill="var(--evf-ink)"
                      style={{
                        fontFamily: "var(--evf-font-display)",
                        fontSize: "12.5px",
                        fontWeight: 600,
                      }}
                    >
                      Leucobryum glaucum
                    </text>
                    <text
                      x="152"
                      y="91"
                      fill="var(--evf-ink-muted)"
                      style={{ fontFamily: "var(--evf-font-mono)", fontSize: "9.5px" }}
                    >
                      {isZh ? "溪涧北坡 · 86% RH · 620 lux" : "Creek Cushion · 86% RH · 620 lux"}
                    </text>
                  </g>

                  {/* Stratum 3: Cliff 2m */}
                  <g
                    onClick={() => setStratumId("cliff")}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setStratumId("cliff");
                    }}
                  >
                    <rect
                      x="58"
                      y="108"
                      width="348"
                      height="40"
                      rx="6"
                      fill={stratumId === "cliff" ? "var(--evf-red-soft)" : "var(--evf-bg-surface)"}
                      stroke={stratumId === "cliff" ? "var(--evf-red)" : "var(--evf-rule)"}
                      strokeWidth={stratumId === "cliff" ? "1.5" : "1"}
                    />
                    <text
                      x="38"
                      y="132"
                      textAnchor="end"
                      fill={stratumId === "cliff" ? "var(--evf-red-text)" : "var(--evf-ink-muted)"}
                      style={{
                        fontFamily: "var(--evf-font-mono)",
                        fontSize: "10px",
                        fontWeight: 600,
                      }}
                    >
                      2m
                    </text>
                    <circle
                      cx="46"
                      cy="128"
                      r={stratumId === "cliff" ? "4.5" : "3"}
                      fill={stratumId === "cliff" ? "var(--evf-red)" : "var(--evf-rule-strong)"}
                    />
                    {/* Sandstone cliff strata glyph */}
                    <path
                      d="M76 138 L92 120 L108 130 L122 118 L138 138 Z"
                      fill="var(--evf-red)"
                      fillOpacity={stratumId === "cliff" ? "0.75" : "0.35"}
                    />
                    <text
                      x="152"
                      y="125"
                      fill="var(--evf-ink)"
                      style={{
                        fontFamily: "var(--evf-font-display)",
                        fontSize: "12.5px",
                        fontWeight: 600,
                      }}
                    >
                      Marchantia polymorpha
                    </text>
                    <text
                      x="152"
                      y="139"
                      fill="var(--evf-ink-muted)"
                      style={{ fontFamily: "var(--evf-font-mono)", fontSize: "9.5px" }}
                    >
                      {isZh ? "砂岩岩缝 · 68% RH · 940 lux" : "Sandstone Cliff · 68% RH · 940 lux"}
                    </text>
                  </g>

                  {/* Stratum 4: Peat 0m */}
                  <g
                    onClick={() => setStratumId("peat")}
                    className="cursor-pointer"
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") setStratumId("peat");
                    }}
                  >
                    <rect
                      x="58"
                      y="156"
                      width="348"
                      height="40"
                      rx="6"
                      fill={stratumId === "peat" ? "var(--evf-sage-soft)" : "var(--evf-bg-surface)"}
                      stroke={stratumId === "peat" ? "var(--evf-sage)" : "var(--evf-rule)"}
                      strokeWidth={stratumId === "peat" ? "1.5" : "1"}
                    />
                    <text
                      x="38"
                      y="180"
                      textAnchor="end"
                      fill={stratumId === "peat" ? "var(--evf-sage-text)" : "var(--evf-ink-muted)"}
                      style={{
                        fontFamily: "var(--evf-font-mono)",
                        fontSize: "10px",
                        fontWeight: 600,
                      }}
                    >
                      0m
                    </text>
                    <circle
                      cx="46"
                      cy="176"
                      r={stratumId === "peat" ? "4.5" : "3"}
                      fill={stratumId === "peat" ? "var(--evf-sage)" : "var(--evf-rule-strong)"}
                    />
                    {/* Pressed moss mounds */}
                    <path
                      d="M74 186 C82 170 96 170 104 186 C110 172 126 172 136 186 Z"
                      fill="var(--evf-sage)"
                      fillOpacity={stratumId === "peat" ? "0.88" : "0.42"}
                    />
                    <text
                      x="152"
                      y="173"
                      fill="var(--evf-ink)"
                      style={{
                        fontFamily: "var(--evf-font-display)",
                        fontSize: "12.5px",
                        fontWeight: 600,
                      }}
                    >
                      Sphagnum palustre
                    </text>
                    <text
                      x="152"
                      y="187"
                      fill="var(--evf-ink-muted)"
                      style={{ fontFamily: "var(--evf-font-mono)", fontSize: "9.5px" }}
                    >
                      {isZh ? "腐木地被 · 94% RH · 310 lux" : "Peat Floor · 94% RH · 310 lux"}
                    </text>
                  </g>
                </svg>

                {/* Active Stratum Field Notes Strip */}
                <div className="mt-3 space-y-2 border-t border-[var(--evf-rule-faint)] pt-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <EvfIcon
                        icon={activeStratum.icon}
                        size="xs"
                        className="text-[var(--evf-sage-text)]"
                      />
                      <span className="evf-display text-sm font-semibold text-[var(--evf-ink)]">
                        {isZh ? activeStratum.common.zh : activeStratum.common.en}
                      </span>
                    </div>
                    <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                      {activeStratum.temp} · {activeStratum.lux}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh ? activeStratum.note.zh : activeStratum.note.en}
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT PAGE: Live Eye-Comfort Vim / Markdown Reading Bench (driven by .evf-contrast-*) */}
            <div
              className={`${evfContrastClass(density)} evf-specimen-canvas m-0 flex min-w-0 flex-col justify-between space-y-4 rounded-none border-0 border-t border-[var(--evf-rule)] p-5 sm:p-6 lg:col-span-6 lg:border-t-0 lg:pl-7`}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--evf-specimen-rule)] pb-3">
                  <div className="flex items-center gap-2">
                    <EvfIcon icon={Eye} size="xs" className="text-[var(--evf-aqua-text)]" />
                    <span className="evf-mono text-[11px] uppercase tracking-[0.11em] text-[var(--evf-ink-muted)]">
                      {isZh ? "右页 · 实时护眼阅览台" : "RIGHT FOLIO · LIVE READING BENCH"}
                    </span>
                  </div>
                  <EvfBadge tone="sage">
                    {isZh ? activeTier.label.zh : activeTier.label.en}
                  </EvfBadge>
                </div>

                {/* Live Hex Readout + Glare-Comfort Meter */}
                <div className="evf-specimen-sheet space-y-3 p-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <div className="evf-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--evf-ink-muted)]">
                        {isZh ? "当前画布实测色值" : "Active Surface Readout"}
                      </div>
                      <div className="evf-mono mt-0.5 text-xs font-semibold text-[var(--evf-ink)]">
                        Dark {activeTier.darkBg} · Light {activeTier.lightBg}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="evf-mono text-[10.5px] uppercase tracking-[0.08em] text-[var(--evf-ink-muted)]">
                        {isZh ? "柔和防眩指数" : "Glare Comfort"}
                      </div>
                      <div className="evf-mono mt-0.5 text-xs font-semibold text-[var(--evf-sage-text)]">
                        {activeTier.glareScore} / 100
                      </div>
                    </div>
                  </div>

                  {/* Glare comfort meter bar */}
                  <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--evf-specimen-elevated)]">
                    <div
                      style={{
                        width: `${activeTier.glareScore}%`,
                        transition: "width var(--evf-dur-settle) var(--evf-ease-canopy)",
                      }}
                      className="h-full rounded-full bg-[var(--evf-sage)]"
                    />
                  </div>

                  <p className="text-xs leading-relaxed text-[var(--evf-ink-sub)]">
                    {isZh ? activeTier.note.zh : activeTier.note.en}
                  </p>
                </div>

                {/* Toggleable Vim vs Markdown Buffer */}
                <div className="space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <EvfTabs
                      value={bufferKind}
                      onChange={setBufferKind}
                      items={[
                        { id: "vim", label: isZh ? "Neovim 配置" : "Vim Buffer" },
                        { id: "markdown", label: isZh ? "Markdown 标本卡" : "Markdown Note" },
                      ]}
                    />
                    <span className="evf-mono flex items-center gap-1 text-[11px] text-[var(--evf-aqua-text)]">
                      <EvfIcon icon={FileCode2} size="xs" />
                      {bufferKind === "vim" ? "LUA" : "MD"}
                    </span>
                  </div>

                  <EvfYamlWindow
                    filename={activeFilename}
                    tag={density.toUpperCase()}
                    surface="specimen"
                    lines={activeBuffer}
                  />
                </div>
              </div>

              {/* Long-Read Prose Proof Strip inside Live Specimen Surface */}
              <div className="evf-specimen-sheet space-y-2 p-4">
                <div className="flex items-center justify-between gap-2 text-[11px] text-[var(--evf-ink-muted)]">
                  <span className="evf-mono uppercase tracking-[0.09em]">
                    {isZh ? "长文排版样本" : "Prose Specimen"}
                  </span>
                  <span className="evf-display italic">{activeStratum.species}</span>
                </div>
                <p className="evf-display text-[15px] leading-relaxed text-[var(--evf-ink)]">
                  {isZh
                    ? "「晨雾尚未散尽时翻开标本夹，页边记着海拔 1,420 米的湿度与温度；纸面温润如旧羊皮，字迹静谧若林下松烟。」"
                    : "“Opening the linen press before dawn mist lifts, every marginal note rests quietly on warm rag paper without glare.”"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive 7-Pigment Botanical Palette Strip */}
        <section className="evf-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <EvfIcon icon={Leaf} size="sm" className="text-[var(--evf-sage-text)]" />
                <h2 className="evf-display text-lg font-semibold text-[var(--evf-ink)]">
                  {isZh ? "林地七色天然色票带" : "Seven-Pigment Botanical Palette Strip"}
                </h2>
              </div>
              <p className="mt-0.5 text-xs text-[var(--evf-ink-sub)]">
                {isZh
                  ? "每一枚色彩都采自云雾针叶林的苔藓、林泉、枯叶与砂岩，点击色票查看暗/浅原色与笔记语义分工。"
                  : "Sampled from cloud-forest moss, streams, ochre spores, and sandstone. Click any pigment to inspect dark/light hexes and natural origin."}
              </p>
            </div>
            <EvfBadge tone={activePigment.id}>
              {activePigment.darkHex} · {activePigment.lightHex}
            </EvfBadge>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 lg:grid-cols-7">
            {EVF_BOTANICAL_PIGMENTS.map((pig) => {
              const selected = pig.id === activePigment.id;
              return (
                <button
                  key={pig.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setPigmentId(pig.id)}
                  style={{ borderRadius: "var(--evf-radius-ctrl)" }}
                  className={[
                    "evf-transition flex min-w-0 cursor-pointer flex-col gap-2 border p-2.5 text-left",
                    selected
                      ? "border-[var(--evf-sage)] bg-[var(--evf-bg-elevated)] ring-1 ring-[var(--evf-sage)]/40"
                      : "border-[var(--evf-rule)] bg-[var(--evf-bg-deep)] hover:border-[var(--evf-sage)]/60",
                    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--evf-sage)]",
                  ].join(" ")}
                >
                  <div
                    style={{ backgroundColor: `var(${pig.swatchVar})` }}
                    className="h-9 w-full rounded-[4px] border border-[var(--evf-rule-strong)]"
                  />
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold text-[var(--evf-ink)]">
                      {isZh ? pig.name.zh.split(" ")[0] : pig.name.en}
                    </div>
                    <div className="evf-mono truncate text-[10.5px] text-[var(--evf-ink-muted)]">
                      {pig.darkHex}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Active Pigment Inspection Strip */}
          <div className="evf-panel-deep grid grid-cols-1 gap-3 p-4 sm:grid-cols-12 sm:items-center">
            <div className="flex min-w-0 items-center gap-3 sm:col-span-4">
              <span
                style={{ backgroundColor: `var(${activePigment.swatchVar})` }}
                className="h-11 w-11 shrink-0 rounded-[6px] border border-[var(--evf-rule-strong)]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <div className="evf-display truncate text-base font-semibold text-[var(--evf-ink)]">
                  {isZh ? activePigment.name.zh : activePigment.name.en}
                </div>
                <div className="evf-display truncate text-xs italic text-[var(--evf-ink-muted)]">
                  {isZh ? activePigment.specimen.zh : activePigment.specimen.en}
                </div>
              </div>
            </div>
            <p className="min-w-0 text-xs leading-relaxed text-[var(--evf-ink-sub)] sm:col-span-5">
              {isZh ? activePigment.role.zh : activePigment.role.en}
            </p>
            <div className="evf-mono flex flex-wrap gap-2 text-[11px] sm:col-span-3 sm:justify-end">
              <span className="rounded-[4px] border border-[var(--evf-rule)] bg-[var(--evf-bg-surface)] px-2 py-1 text-[var(--evf-ink)]">
                D {activePigment.darkHex}
              </span>
              <span className="rounded-[4px] border border-[var(--evf-rule)] bg-[var(--evf-bg-surface)] px-2 py-1 text-[var(--evf-ink)]">
                L {activePigment.lightHex}
              </span>
            </div>
          </div>
        </section>

        {/* Pressed Voucher Index Strip */}
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <EvfIcon icon={Compass} size="sm" className="text-[var(--evf-aqua-text)]" />
              <h2 className="evf-display text-base font-semibold text-[var(--evf-ink)]">
                {isZh ? "近期压制标本索引" : "Pressed Voucher Index"}
              </h2>
            </div>
            <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
              {isZh ? "点击卡片联动上方生境剖面" : "Click any voucher to highlight stratum above"}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            {HABITAT_STRATA.map((item) => {
              const isSelected = item.id === stratumId;
              return (
                <article
                  key={item.id}
                  onClick={() => setStratumId(item.id)}
                  className={[
                    "evf-card evf-transition min-w-0 cursor-pointer space-y-2.5 p-4",
                    isSelected
                      ? "border-[var(--evf-sage)] ring-1 ring-[var(--evf-sage)]/45"
                      : "hover:border-[var(--evf-sage)]/60",
                  ].join(" ")}
                >
                  <div className="flex items-center justify-between gap-2">
                    <EvfBadge tone={item.tone}>{item.code}</EvfBadge>
                    <span className="evf-mono text-[11px] text-[var(--evf-ink-muted)]">
                      {item.humidity}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <h3 className="evf-display truncate text-sm font-semibold text-[var(--evf-ink)]">
                      {isZh ? item.common.zh.split(" · ")[0] : item.common.en.split(" · ")[0]}
                    </h3>
                    <p className="evf-display truncate text-xs italic text-[var(--evf-ink-muted)]">
                      {item.species}
                    </p>
                  </div>
                  <div className="flex items-center justify-between border-t border-[var(--evf-rule-faint)] pt-2 text-[11px] text-[var(--evf-ink-muted)]">
                    <span className="flex items-center gap-1">
                      <EvfIcon icon={Mountain} size="xs" className="text-[var(--evf-sage-text)]" />
                      {isZh ? item.zoneLabel.zh : item.zoneLabel.en}
                    </span>
                    <span className="evf-mono">{item.pressedDate}</span>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* Quiet Herbarium Colophon Footer */}
        <footer className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--evf-rule)] pt-4 text-xs text-[var(--evf-ink-muted)]">
          <div className="flex items-center gap-2">
            <EvfIcon icon={Trees} size="xs" className="text-[var(--evf-sage-text)]" />
            <span>
              {isZh
                ? "苔原标本志 · 屋久岛温带雨林苔藓采集馆（148 份压制标本在库）"
                : "Bryophyte Field Herbarium · Cloud-Forest Bryology Archive (148 pressed vouchers)"}
            </span>
          </div>
          <EvfButton
            size="sm"
            variant="outline"
            onClick={() => {
              const order: EvfContrastTier[] = ["hard", "medium", "soft"];
              const next = order[(order.indexOf(density) + 1) % order.length];
              setDensity(next);
            }}
          >
            {isZh
              ? `切换底纸档位（当前 ${density.toUpperCase()}）`
              : `Cycle Surface Tier (${density.toUpperCase()})`}
          </EvfButton>
        </footer>
      </div>
    </div>
  );
}
