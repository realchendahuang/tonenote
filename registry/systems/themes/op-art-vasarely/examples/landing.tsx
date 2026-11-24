import { Activity, Eye, Grid3x3, Layers, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  OpaBadge,
  OpaButton,
  OpaChamberFrame,
  OpaFocalPlaque,
  OpaIcon,
  OpaIllusionPlate,
  OpaOpticalMark,
  OpaPhaseScaleBar,
  type OpaDensity,
  type OpaPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedOpticalPlate {
  id: string;
  code: string;
  frequency: string;
  plate: OpaPlateId;
  band: "band" | "cobalt" | "ink";
  title: { zh: string; en: string };
  topology: { zh: string; en: string };
  dimensions: string;
  summary: { zh: string; en: string };
}

const FEATURED_PLATES: FeaturedOpticalPlate[] = [
  {
    id: "vega",
    code: "ACL-65-01",
    frequency: "FREQ 18 HZ · 0°",
    plate: "vega-sphere",
    band: "band",
    title: { zh: "维加球面畸变矩阵一号", en: "Vega Spherical Deformation Matrix I" },
    topology: {
      zh: "单位正方形径向膨胀与钴蓝朱红焦点核心",
      en: "Radial Unit-Square Warp with Cobalt-Vermilion Core",
    },
    dimensions: "120 × 120 CM · SILKSCREEN ON BOARD",
    summary: {
      zh: "承袭瓦萨雷利《塑性字母》规则：平面黑白棋盘格按双曲距离函数逐格放大，在纯粹二维平面上引发强烈的三维球面隆起视错觉，并以中心钴蓝与朱红方块锁定视网膜焦点。",
      en: "Rooted in Victor Vasarely's Alphabet Plastique: monochrome unit squares swell along a radial distance curve, coaxing unmistakable 3D spherical relief from a flat plane anchored by cobalt and vermilion focal cores.",
    },
  },
  {
    id: "riley",
    code: "ACL-65-04",
    frequency: "FREQ 24 HZ · 30°",
    plate: "riley-wave",
    band: "cobalt",
    title: { zh: "高反差正弦摩尔波浪四号", en: "High-Contrast Sine Moire Wave IV" },
    topology: {
      zh: "黑白交替正弦曲线与相移压缩通道",
      en: "Alternating Monochrome Sine Ribbons & Phase Compression",
    },
    dimensions: "145 × 112 CM · EMULSION ON PANEL",
    summary: {
      zh: "致敬布里奇特·赖利 1965 年单色光学研究：高反差黑白垂直曲线通过精密线宽调制与相位偏移形成呼吸般的视觉波动，仅以两道钴蓝与朱红基准线标示相位零点。",
      en: "Honors Bridget Riley's 1965 monochrome wave investigations: crisp vertical curves modulate line weight and curvature to create serene perceptual shimmer, indexed by dual cobalt and vermilion phase baselines.",
    },
  },
  {
    id: "vortex",
    code: "ACL-65-09",
    frequency: "FREQ 12 HZ · 45°",
    plate: "checker-vortex",
    band: "ink",
    title: { zh: "阶梯棋盘渐旋光井九号", en: "Stepped Checker Optical Vortex IX" },
    topology: {
      zh: "奇偶交替缩放方框与 7° 渐进偏转轴",
      en: "Parity-Alternating Nested Squares at 7-Degree Step",
    },
    dimensions: "100 × 100 CM · KINETIC LITHOGRAPH",
    summary: {
      zh: "九层锐利直角方框按正负奇偶逐级内缩旋转，构筑深邃的光学透视井；在画廊纯白与黑曜暗室间切换时，整套黑白几何轮廓依然锋利透彻。",
      en: "Nine sharp orthogonal frames nest inward with alternating parity rotation, carving a deep optical funnel that preserves razor-crisp monochrome depth in both Gallery White and Chamber Obsidian halls.",
    },
  },
];

export default function OpArtVasarelyLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(FEATURED_PLATES[0].id);
  const [density, setDensity] = React.useState<OpaDensity>("medium");
  const [inverted, setInverted] = React.useState(false);
  const [wallGrid, setWallGrid] = React.useState(true);

  const active = FEATURED_PLATES.find((p) => p.id === activeId) ?? FEATURED_PLATES[0];

  const tenets = [
    {
      code: "01 · MOIRE OPTICS",
      icon: Activity,
      title: isZh ? "高反差纯 CSS 摩尔波纹与棋盘矩阵" : "High-Contrast Pure-CSS Moire & Checkers",
      body: isZh
        ? "全站零位图噪声，以精确数学周期构筑阶梯棋盘与摩尔干扰线，严格限定在阅读框外侧以兼顾震撼视效与舒适可读性。"
        : "Zero raster bitmaps — pure mathematical CSS checker and moire fields frame solid elevated cards so retinal precision never impairs long-form legibility.",
    },
    {
      code: "02 · FOCAL SQUARES",
      icon: Grid3x3,
      title: isZh
        ? "克制单色骨架 + 钴蓝朱红焦点方块"
        : "Monochrome Skeleton + Cobalt & Vermilion Focals",
      body: isZh
        ? "超过八成视觉面积保持黑白锐利对比，仅以瓦萨雷利钴蓝、动感朱红与光学金方块锁定交互焦点与关键相位。"
        : "Over 80% of the canvas holds crisp black-and-white contrast, letting Vasarely Cobalt, Kinetic Vermilion, and Optical Gold squares command immediate attention.",
    },
    {
      code: "03 · PHASE PRECISION",
      icon: Layers,
      title: isZh
        ? "零圆角 2px 几何框与护眼减动节律"
        : "0px 2px Geometric Rules & Vestibular Safety",
      body: isZh
        ? "所有面板严守 0px 直角与 120ms 相位阶跃回弹，杜绝高频闪烁，并在减动偏好下即时归零动画时长。"
        : "Every chamber locks to razor 0px corners and 120ms discrete phase snapping — strictly forbidding harsh strobes and honoring reduced-motion instantly.",
    },
  ];

  const programs = [
    {
      code: "HALL A · SPRING 65",
      spec: "18 HZ · VEGA",
      zh: "响应之眼：瓦萨雷利球面拓扑与单位正方形色阶回顾",
      en: "The Responsive Eye: Vasarely Spherical Grids & Unit-Square Chromatics",
      status: isZh ? "常设主厅" : "MAIN CHAMBER",
      tone: "cobalt" as const,
    },
    {
      code: "HALL B · SUMMER 65",
      spec: "24 HZ · RILEY",
      zh: "单色正弦波动：高反差线条调制与视网膜节律实验",
      en: "Monochrome Sine Waves: High-Contrast Line Modulation Studies",
      status: isZh ? "特别策划" : "FEATURED",
      tone: "vermilion" as const,
    },
    {
      code: "LAB C · AUTUMN 65",
      spec: "OBSIDIAN · 65",
      zh: "暗室黑曜光学厅：夜间黑白反相与钴蓝视差观测",
      en: "Chamber Obsidian Nocturne: Monochrome Inversion & Cobalt Parallax",
      status: isZh ? "开放预约" : "OPEN RSVP",
      tone: "gold" as const,
    },
  ];

  return (
    <div
      className={`opa-root min-h-full w-full overflow-x-hidden ${wallGrid ? "opa-moire-vertical" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Atelier Masthead */}
        <header className="opa-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <OpaOpticalMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="opa-mono text-[10px] font-bold tracking-[0.14em] text-[var(--opa-cobalt-text)] uppercase">
                ATELIER CINETIQUE LUMIERE · PARIS · EST. 1965
              </div>
              <div className="opa-display text-lg font-extrabold text-[var(--opa-ink)] uppercase sm:text-xl">
                {isZh ? "巴黎光动几何光学展厅" : "Atelier Cinetique Lumiere"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <OpaButton variant="chamber" size="sm" onClick={() => setWallGrid((v) => !v)}>
              <OpaIcon icon={Grid3x3} size="xs" />
              <span>
                {wallGrid
                  ? isZh
                    ? "摩尔展壁：开"
                    : "Moire Wall: ON"
                  : isZh
                    ? "摩尔展壁：关"
                    : "Moire Wall: OFF"}
              </span>
            </OpaButton>
            <OpaButton
              variant="gold"
              size="sm"
              onClick={() =>
                setDensity((prev) =>
                  prev === "low" ? "medium" : prev === "medium" ? "high" : "low"
                )
              }
            >
              <OpaIcon icon={SlidersHorizontal} size="xs" />
              <span>
                {isZh ? `光栅密度：${density.toUpperCase()}` : `DENSITY: ${density.toUpperCase()}`}
              </span>
            </OpaButton>
            <OpaBadge tone="cobalt">ACL-65</OpaBadge>
          </div>
        </header>

        {/* Hero Optical Illusion Exhibition */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <OpaChamberFrame
            code={active.code}
            phase={active.frequency}
            title={
              isZh
                ? "让二维几何在视网膜上精确跃动"
                : "Kinetic Optical Illusions & Rhythmic Monochrome Precision"
            }
            band={active.band}
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed font-medium text-[var(--opa-ink-secondary)]">
              {isZh
                ? "以 1965 年欧普光动艺术为设计内核：高反差黑白光栅摩尔波纹、阶梯棋盘变形矩阵与外科手术般精准的钴蓝/朱红光学焦点方块，构建极具催眠节律感的现代界面体系。"
                : "Engineered from 1965 Op Art kinetic precision: stark monochrome optical moire waves, stepped-checker SVG deformations, and surgical Cobalt and Vermilion focal squares calibrated across Light and Dark polarity."}
            </p>

            {/* 3-Plate Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {FEATURED_PLATES.map((item) => {
                const selected = item.id === active.id;
                return (
                  <OpaButton
                    key={item.id}
                    variant={selected ? "cobalt" : "chamber"}
                    size="sm"
                    onClick={() => setActiveId(item.id)}
                  >
                    <span className="opa-mono">{item.code}</span>
                    <span>{isZh ? item.title.zh.slice(0, 6) : item.plate.toUpperCase()}</span>
                  </OpaButton>
                );
              })}
              <OpaButton variant="vermilion" size="sm" onClick={() => setInverted((v) => !v)}>
                <OpaIcon icon={Eye} size="xs" />
                <span>
                  {isZh
                    ? inverted
                      ? "图底：反相"
                      : "图底：正相"
                    : inverted
                      ? "INVERTED"
                      : "STANDARD"}
                </span>
              </OpaButton>
            </div>

            {/* Active Plate Curatorial Notes */}
            <div
              style={{
                backgroundColor: "var(--opa-bg-surface)",
                borderColor: "var(--opa-border-strong)",
              }}
              className="mt-5 border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="opa-display text-base font-extrabold text-[var(--opa-ink)] uppercase sm:text-lg">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <OpaBadge tone="gold">{active.frequency}</OpaBadge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--opa-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <OpaPhaseScaleBar
                  phaseLabel={`GRATING · ${density.toUpperCase()}`}
                  parityLabel={inverted ? "PARITY -1" : "PARITY +1"}
                />
              </div>
            </div>
          </OpaChamberFrame>

          {/* Right Live SVG Plate Showcase & Wall Plaque */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{ boxShadow: "var(--opa-shadow-focal)" }}
              className="opa-phase-settle"
              key={`${active.id}-${density}-${String(inverted)}`}
            >
              <OpaIllusionPlate
                plate={active.plate}
                density={density}
                inverted={inverted}
                caption={`${active.code} · ${density.toUpperCase()}`}
                className="h-64 w-full sm:h-72"
              />
            </div>
            <OpaFocalPlaque
              code={active.code}
              title={isZh ? active.title.zh : active.title.en}
              topology={isZh ? active.topology.zh : active.topology.en}
              frequency={active.frequency}
              dimensions={active.dimensions}
            />
          </div>
        </div>

        {/* Three Perceptual Geometry Tenets */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((t) => (
            <OpaChamberFrame key={t.code} code={t.code} band="surface">
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    backgroundColor: "var(--opa-cobalt)",
                    color: "var(--opa-on-cobalt)",
                    borderColor: "var(--opa-border-strong)",
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2"
                >
                  <OpaIcon icon={t.icon} size="sm" />
                </div>
                <h3 className="opa-display text-sm leading-snug font-extrabold text-[var(--opa-ink)] uppercase">
                  {t.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--opa-ink-secondary)]">
                {t.body}
              </p>
            </OpaChamberFrame>
          ))}
        </div>

        {/* 1965 Season Exhibition Schedule */}
        <OpaChamberFrame
          code="EXHIBITION CALENDAR · 1965"
          phase="PARIS · GORDES · NEW YORK"
          title={isZh ? "光动几何年度特展日程" : "1965 Kinetic Optics Exhibition Program"}
          band="white"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {programs.map((prog) => (
              <div
                key={prog.code}
                style={{
                  backgroundColor: "var(--opa-bg-surface)",
                  borderColor: "var(--opa-border-strong)",
                }}
                className="flex min-w-0 flex-col justify-between border-2 p-4"
              >
                <div>
                  <div className="opa-mono flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--opa-cobalt-text)] uppercase">
                    <span>{prog.code}</span>
                    <span>{prog.spec}</span>
                  </div>
                  <div className="opa-display mt-2 text-sm leading-snug font-extrabold text-[var(--opa-ink)]">
                    {isZh ? prog.zh : prog.en}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--opa-border)] pt-3">
                  <OpaBadge tone={prog.tone}>{prog.status}</OpaBadge>
                  <span className="opa-mono text-[10px] font-bold text-[var(--opa-ink-muted)]">
                    KINETIC OPTICS
                  </span>
                </div>
              </div>
            ))}
          </div>
        </OpaChamberFrame>
      </div>
    </div>
  );
}
