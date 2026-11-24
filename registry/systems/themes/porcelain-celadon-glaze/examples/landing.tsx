import { BookOpen, Compass, Droplets, Eye, Flame, Layers, Sparkles, Sun } from "lucide-react";
import * as React from "react";
import {
  PrcBadge,
  PrcButton,
  PrcGlazeSwatchBar,
  PrcIcon,
  PrcKilnSealMark,
  PrcTabs,
  PrcVitrineCard,
  type PrcCraquelureStyle,
  type PrcLocale,
} from "../primitives";

interface FeaturedVessel {
  id: string;
  code: string;
  dynasty: { zh: string; en: string };
  title: { zh: string; en: string };
  glaze: { zh: string; en: string };
  summary: { zh: string; en: string };
  firingTemp: string;
  refractiveIndex: string;
  crackleType: PrcCraquelureStyle;
  tone: "cobalt" | "celadon" | "ochre";
}

const FEATURED_VESSELS: FeaturedVessel[] = [
  {
    id: "ru-washer",
    code: "RYV-101",
    dynasty: { zh: "北宋 · 汝窑天青系", en: "Northern Song · Ru-Yao Lineage" },
    title: { zh: "天青冰裂葵口洗", en: "Sky-Blue Craquelure Mallow Washer" },
    glaze: { zh: "天青细开片玉釉", en: "Sky-Blue Ice-Crackle Glaze" },
    summary: {
      zh: "胎质香灰细腻，釉面如雨过天青云破处，斜光下呈现细密冰裂鱼鳞纹与柔和漫反射玉光。",
      en: "Fine ash-gray stoneware beneath an unctuous sky-blue glaze whose delicate ice-crackle network catches raking gallery light with jade-like softness.",
    },
    firingTemp: "1,245 °C",
    refractiveIndex: "1.53 nD",
    crackleType: "ice",
    tone: "celadon",
  },
  {
    id: "cobalt-flask",
    code: "RYV-115",
    dynasty: { zh: "明初 · 景德镇窑系", en: "Early Ming · Jingdezhen Kiln" },
    title: { zh: "青花海水云龙扁壶", en: "Kiln-Cobalt Cloud-Wave Moon Flask" },
    glaze: { zh: "甜白透明釉下钴蓝", en: "Underglaze Cobalt on Kaolin White" },
    summary: {
      zh: "高纯高岭土洁白致密，釉下青花发色沉稳浓翠，在 1,285 °C 还原焰中与玻璃釉层浑然相融。",
      en: "Dense high-kaolin porcelain body painted with rich kiln-cobalt mineral pigment suspended beneath a clear vitrified glaze fired at 1,285 °C.",
    },
    firingTemp: "1,285 °C",
    refractiveIndex: "1.54 nD",
    crackleType: "mixed",
    tone: "cobalt",
  },
  {
    id: "longquan-vase",
    code: "RYV-104",
    dynasty: { zh: "南宋 · 龙泉厚釉系", en: "Southern Song · Longquan Kiln" },
    title: { zh: "梅子青金丝双鱼耳瓶", en: "Plum-Celadon Twin-Fish Mallet Vase" },
    glaze: { zh: "多层叠施梅子青金丝纹", en: "Multi-Dip Plum Celadon & Jin-Si" },
    summary: {
      zh: "历经四次素烧叠釉，厚釉中悬浮微米气泡折射柔和深翠光泽，开片呈淡金丝线脉络。",
      en: "Quadruple-dipped celadon glaze suspending micro-bubbles that scatter emerald-jade depth across fine golden-thread jin-si crackle lines.",
    },
    firingTemp: "1,270 °C",
    refractiveIndex: "1.52 nD",
    crackleType: "gold",
    tone: "ochre",
  },
];

export default function PorcelainCeladonGlazeLanding({ locale = "zh" }: { locale?: PrcLocale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState<string>("ru-washer");
  const [luxPreset, setLuxPreset] = React.useState<50 | 120 | 200>(120);
  const [crackleOverride, setCrackleOverride] = React.useState<PrcCraquelureStyle>("mixed");
  const [visitRequested, setVisitRequested] = React.useState(false);

  const vessel = FEATURED_VESSELS.find((v) => v.id === selectedId) ?? FEATURED_VESSELS[0];

  const luxCaption =
    luxPreset === 50
      ? isZh
        ? "特藏微光 · 50 lux"
        : "Archival Low · 50 lux"
      : luxPreset === 120
        ? isZh
          ? "标准展柜 · 120 lux"
          : "Gallery Std · 120 lux"
        : isZh
          ? "细部鉴赏 · 200 lux"
          : "Study Beam · 200 lux";

  return (
    <div className="prc-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-10">
      <div className="mx-auto max-w-[1160px] space-y-6">
        {/* Top Museum Exhibition Masthead */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="prc-vitrine-card inline-flex items-center gap-3 px-4 py-2.5">
            <PrcKilnSealMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="prc-display text-base font-bold text-[var(--prc-ink)]">
                {isZh ? "景德青瓷器物馆" : "Ru-Yao Celadon Vitrine"}
              </div>
              <div className="prc-mono text-[10px] font-medium tracking-[0.12em] text-[var(--prc-ink-muted)] uppercase">
                RYV-01 · CERAMIC CONSERVATION ARCHIVE
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PrcBadge tone="celadon">
              <span className="prc-glaze-breath h-1.5 w-1.5 rounded-full bg-[var(--prc-celadon)]" />
              {isZh ? "恒湿 48% RH" : "48% RH STABLE"}
            </PrcBadge>
            <PrcBadge tone="neutral">{luxCaption}</PrcBadge>
          </div>
        </header>

        {/* Primary Vitrine Hero Stage */}
        <PrcVitrineCard active craquelure craquelureVariant={crackleOverride}>
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Editorial Narrative & Exhibition Lighting Controls */}
            <div className="min-w-0 space-y-5 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <PrcBadge tone="cobalt">
                  {isZh ? "宋韵青瓷 · 冰裂釉光" : "CELADON · CRAQUELURE"}
                </PrcBadge>
                <PrcBadge tone="ochre">{isZh ? "景德青花钴蓝" : "KILN COBALT GLAZE"}</PrcBadge>
              </div>

              <h1 className="prc-display text-3xl leading-[1.12] font-bold text-[var(--prc-ink)] sm:text-[42px]">
                {isZh
                  ? "雨过天青云破处，静观器物冰裂釉光。"
                  : "Porcelain glaze suspended under quiet museum vitrine light."}
              </h1>

              <p className="max-w-xl text-sm leading-relaxed text-[var(--prc-ink-sub)] sm:text-[15px]">
                {isZh
                  ? "以景德镇高岭瓷胎、宋代汝窑与龙泉天青厚釉为光学蓝本：温和玉质底色、青花钴蓝交互焦点、纯 SVG 冰裂金丝开片肌理与 1px 陶瓷镜面釉边，让数字展陈如临静谧器物展柜。"
                  : "Modeled on Song Ru-ware celadon, Longquan layered jade glazes, and Jingdezhen underglaze cobalt: pale porcelain gloss, fine inline SVG craquelure hairlines, and top-left ceramic specular rims calibrated for museum-grade legibility."}
              </p>

              {/* Overhead Vitrine Lux & Craquelure Selector */}
              <div className="prc-plinth flex flex-wrap items-center justify-between gap-3 p-3.5">
                <div className="flex items-center gap-2.5">
                  <PrcIcon icon={Sun} size="sm" className="text-[var(--prc-cobalt-text)]" />
                  <div>
                    <div className="text-xs font-semibold text-[var(--prc-ink)]">
                      {isZh ? "展柜顶光照度预设" : "Overhead Vitrine Illumination"}
                    </div>
                    <div className="prc-mono text-[11px] text-[var(--prc-ink-muted)]">
                      {luxCaption}
                    </div>
                  </div>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {([50, 120, 200] as const).map((lx) => (
                    <PrcButton
                      key={lx}
                      size="sm"
                      variant={luxPreset === lx ? "cobalt" : "outline"}
                      onClick={() => setLuxPreset(lx)}
                    >
                      {lx} lux
                    </PrcButton>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <PrcButton variant="cobalt" onClick={() => setVisitRequested((prev) => !prev)}>
                  <PrcIcon icon={BookOpen} size="sm" />
                  {visitRequested
                    ? isZh
                      ? "已登记特展观摩席位"
                      : "Archive Viewing Reserved"
                    : isZh
                      ? "预约器物馆特展导览"
                      : "Reserve Curatorial Viewing"}
                </PrcButton>
                <PrcButton
                  variant="outline"
                  onClick={() => {
                    const idx = FEATURED_VESSELS.findIndex((item) => item.id === selectedId);
                    const next = FEATURED_VESSELS[(idx + 1) % FEATURED_VESSELS.length];
                    setSelectedId(next.id);
                    setCrackleOverride(next.crackleType);
                  }}
                >
                  <PrcIcon icon={Eye} size="sm" />
                  {isZh ? "轮换主展柜器物" : "Cycle Vitrine Specimen"}
                </PrcButton>
              </div>
            </div>

            {/* Right Elevated Porcelain Vessel Vitrine Showcase */}
            <div className="min-w-0 lg:col-span-5">
              <div className="prc-plinth flex h-full flex-col justify-between gap-4 p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="prc-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--prc-cobalt-text)] uppercase">
                    {vessel.code} · {isZh ? "主展柜藏品" : "FEATURED VITRINE"}
                  </span>
                  <PrcBadge tone={vessel.tone}>{vessel.firingTemp}</PrcBadge>
                </div>

                {/* Sculptural Pure-SVG Porcelain Vessel Profile */}
                <div className="prc-tray relative flex items-center justify-center overflow-hidden px-4 py-5">
                  <svg
                    viewBox="0 0 220 132"
                    fill="none"
                    className="h-[124px] w-full max-w-[220px]"
                    role="img"
                    aria-label={isZh ? vessel.title.zh : vessel.title.en}
                  >
                    {/* Vitrine Overhead Cone Light */}
                    <ellipse
                      cx="110"
                      cy="112"
                      rx="66"
                      ry="10"
                      fill="var(--prc-bg-active)"
                      stroke="var(--prc-border-strong)"
                      strokeWidth="1"
                    />
                    {/* Vessel Silhouette */}
                    <path
                      d="M84 22 C84 18, 136 18, 136 22 L128 42 C152 54, 158 84, 134 106 L86 106 C62 84, 68 54, 92 42 Z"
                      fill="var(--prc-bg-card)"
                      stroke="var(--prc-cobalt)"
                      strokeWidth="1.5"
                    />
                    {/* Glaze Rim & Cobalt Shoulder Band */}
                    <ellipse
                      cx="110"
                      cy="22"
                      rx="26"
                      ry="4.5"
                      fill="var(--prc-bg-surface)"
                      stroke="var(--prc-cobalt)"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M88 46 Q110 53 132 46"
                      stroke="var(--prc-cobalt)"
                      strokeWidth="1.2"
                      strokeDasharray="3 3"
                    />
                    <path d="M78 76 Q110 85 142 76" stroke="var(--prc-celadon)" strokeWidth="1.1" />
                    {/* Specular Glaze Highlight Arc */}
                    <path
                      d="M84 54 C76 66, 76 80, 86 94"
                      stroke="var(--prc-rim-specular)"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                    />
                    {/* Subtle Craquelure Hairlines on Vessel Body */}
                    <path
                      d="M96 58 L108 72 L100 92 M108 72 L124 68 L132 88"
                      stroke={
                        crackleOverride === "gold"
                          ? "var(--prc-crackle-gold)"
                          : "var(--prc-crackle-line)"
                      }
                      strokeWidth="1.05"
                    />
                  </svg>
                </div>

                <div className="space-y-1.5">
                  <div className="prc-mono text-[11px] font-medium text-[var(--prc-celadon-text)]">
                    {isZh ? vessel.dynasty.zh : vessel.dynasty.en}
                  </div>
                  <h2 className="prc-display text-2xl font-bold text-[var(--prc-ink)]">
                    {isZh ? vessel.title.zh : vessel.title.en}
                  </h2>
                  <p className="text-xs leading-relaxed text-[var(--prc-ink-sub)]">
                    {isZh ? vessel.summary.zh : vessel.summary.en}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  <div className="prc-tray p-2.5">
                    <div className="prc-mono text-[10px] text-[var(--prc-ink-muted)]">
                      {isZh ? "釉层折射率" : "REFRACTIVE"}
                    </div>
                    <div className="prc-mono mt-0.5 text-sm font-semibold text-[var(--prc-ink)]">
                      {vessel.refractiveIndex}
                    </div>
                  </div>
                  <div className="prc-tray p-2.5">
                    <div className="prc-mono text-[10px] text-[var(--prc-ink-muted)]">
                      {isZh ? "窑炉烧成" : "KILN TEMP"}
                    </div>
                    <div className="prc-mono mt-0.5 text-sm font-semibold text-[var(--prc-cobalt-text)]">
                      {vessel.firingTemp}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Specimen Selector Plinth Row */}
          <div className="mt-6 grid gap-3.5 md:grid-cols-3">
            {FEATURED_VESSELS.map((item) => {
              const isSelected = item.id === selectedId;
              return (
                <button
                  key={item.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {
                    setSelectedId(item.id);
                    setCrackleOverride(item.crackleType);
                  }}
                  className={`prc-transition min-w-0 cursor-pointer rounded-[var(--prc-radius-ctrl)] border p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--prc-cobalt)] ${
                    isSelected
                      ? "border-[var(--prc-cobalt)] bg-[var(--prc-bg-active)]"
                      : "border-[var(--prc-border)] bg-[var(--prc-bg-surface)] hover:border-[var(--prc-border-strong)]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="prc-mono text-[11px] font-semibold text-[var(--prc-cobalt-text)]">
                      {item.code}
                    </span>
                    <span className="prc-mono text-[11px] text-[var(--prc-ink-muted)]">
                      {item.firingTemp}
                    </span>
                  </div>
                  <div className="prc-display mt-1.5 text-lg font-bold text-[var(--prc-ink)]">
                    {isZh ? item.title.zh : item.title.en}
                  </div>
                  <div className="mt-1 text-xs text-[var(--prc-ink-sub)]">
                    {isZh ? item.glaze.zh : item.glaze.en}
                  </div>
                </button>
              );
            })}
          </div>
        </PrcVitrineCard>

        {/* Bottom Glaze Firing Spectrum & Curatorial Pillars */}
        <PrcVitrineCard>
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="prc-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--prc-celadon-text)] uppercase">
                {isZh ? "开片肌理与釉色谱系" : "CRAQUELURE & GLAZE SPECTRUM"}
              </div>
              <h2 className="prc-display mt-0.5 text-xl font-bold text-[var(--prc-ink)]">
                {isZh ? "景德青瓷与宋代龙泉火候色谱" : "Jingdezhen & Song Celadon Firing Palette"}
              </h2>
            </div>
            <PrcTabs
              ariaLabel={isZh ? "切换背景开片纹样" : "Switch backdrop craquelure style"}
              value={crackleOverride}
              onChange={setCrackleOverride}
              items={[
                { id: "mixed", label: isZh ? "双纹" : "Mixed" },
                { id: "ice", label: isZh ? "冰裂" : "Ice" },
                { id: "gold", label: isZh ? "金丝" : "Gold" },
              ]}
            />
          </div>

          <PrcGlazeSwatchBar locale={locale} />

          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            <div className="prc-tray flex items-start gap-3 p-3.5">
              <PrcIcon icon={Flame} size="sm" className="mt-0.5 text-[var(--prc-cobalt-text)]" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--prc-ink)]">
                  {isZh ? "1,285 °C 还原焰青花" : "1,285 °C Reduction Cobalt"}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--prc-ink-muted)]">
                  {isZh
                    ? "高岭瓷胎经高温玻璃化，赋予界面润泽而克制的对比深度。"
                    : "Vitrified kaolin porcelain anchors crisp cobalt interactions without harsh glare."}
                </p>
              </div>
            </div>
            <div className="prc-tray flex items-start gap-3 p-3.5">
              <PrcIcon
                icon={Droplets}
                size="sm"
                className="mt-0.5 text-[var(--prc-celadon-text)]"
              />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--prc-ink)]">
                  {isZh ? "玉质散射与 1px 釉边" : "Jade Scatter & 1px Specular Rim"}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--prc-ink-muted)]">
                  {isZh
                    ? "展卡顶左边缘呈现细腻白瓷高光，严格隔离于正文阅读层之下。"
                    : "Top-left ceramic specular rims frame each card while staying isolated beneath copy."}
                </p>
              </div>
            </div>
            <div className="prc-tray flex items-start gap-3 p-3.5">
              <PrcIcon icon={Compass} size="sm" className="mt-0.5 text-[var(--prc-ochre-text)]" />
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--prc-ink)]">
                  {isZh ? "日窑与暗室展柜切换" : "Daylight & Dark Kiln Vitrine"}
                </div>
                <p className="mt-0.5 text-xs leading-relaxed text-[var(--prc-ink-muted)]">
                  {isZh
                    ? "天青白昼与暗室展柜在光影流转间皆保持温润清透的宋瓷器物质感。"
                    : "Both pale celadon daylight and dark kiln-vitrine mode preserve serene ceramic clarity."}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--prc-border-faint)] pt-3 text-xs text-[var(--prc-ink-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <PrcIcon icon={Layers} size="xs" />
              {isZh
                ? "景德青瓷器物馆 · 净室器物档案"
                : "Ru-Yao Celadon Vitrine · Song Kiln Archive"}
            </span>
            <span className="prc-mono inline-flex items-center gap-1 text-[var(--prc-cobalt-text)]">
              <PrcIcon icon={Sparkles} size="xs" />
              TN-THEME-084
            </span>
          </div>
        </PrcVitrineCard>
      </div>
    </div>
  );
}
