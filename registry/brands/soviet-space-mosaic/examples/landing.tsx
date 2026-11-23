import { Grid2x2, Landmark, Orbit, Rocket, Satellite } from "lucide-react";
import * as React from "react";
import {
  SvmBadge,
  SvmBrassFrieze,
  SvmButton,
  SvmIcon,
  SvmMissionPlaque,
  SvmMonumentFrame,
  SvmMosaicMural,
  SvmPavilionMark,
  type SvmMuralId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface FeaturedMural {
  id: string;
  code: string;
  orbitSpec: string;
  mural: SvmMuralId;
  band: "band" | "cobalt" | "vermilion";
  title: { zh: string; en: string };
  tesserae: { zh: string; en: string };
  dimensions: string;
  summary: { zh: string; en: string };
}

const FEATURED_MURALS: FeaturedMural[] = [
  {
    id: "sputnik",
    code: "ZOP-61-01",
    orbitSpec: "APOGEE 939 KM · 65.1°",
    mural: "sputnik-orbit-arc",
    band: "band",
    title: { zh: "伴星一号椭圆轨道釉面壁画", en: "Sputnik Elliptical Orbit Smalt Mural" },
    tesserae: {
      zh: "18,400 块宇宙钴蓝与伴星黄铜玻璃马赛克",
      en: "18,400 Cosmic Cobalt & Brass Smalt Tesserae",
    },
    dimensions: "8.4 × 4.2 M · MAIN ATRIUM WALL",
    summary: {
      zh: "纪念 1957 年人类首颗人造卫星入轨：深邃宇宙钴蓝玻璃釉砖铺陈穹顶星海，航天员朱红发射尾迹斜切石材墙面，镀金黄铜球体与四根天线精确锁定椭圆轨迹。",
      en: "Commemorating the first artificial Earth satellite: deep Cosmic Cobalt glass tesserae form the vault while a Cosmonaut Vermilion launch wedge sweeps beneath a hammered brass Sputnik sphere.",
    },
  },
  {
    id: "cosmonaut",
    code: "ZOP-61-04",
    orbitSpec: "APOGEE 327 KM · 64.9°",
    mural: "cosmonaut-visor-ray",
    band: "cobalt",
    title: { zh: "航天员金色面罩与星芒浮雕", en: "Cosmonaut Gilded Visor & Starburst Frieze" },
    tesserae: {
      zh: "24,200 块手工切角釉面马赛克与黄铜嵌条",
      en: "24,200 Hand-Cut Smalt Tiles & Cast Brass Rays",
    },
    dimensions: "9.6 × 5.0 M · EAST COLONNADE",
    summary: {
      zh: "以纪念碑式对称几何重塑宇航员头盔与金色反光面罩，八道黄铜金射线穿透深钴蓝釉面夜空，呈现中世纪末太空纪念馆恢弘而克制的建筑气度。",
      en: "Monumental geometric symmetry frames a cosmonaut helmet and reflective gold-smalt visor, radiating eight brass trajectories across deep cobalt architectural masonry.",
    },
  },
  {
    id: "vostok",
    code: "ZOP-61-09",
    orbitSpec: "ORBIT 108 MIN · 1961",
    mural: "vostok-launch-plume",
    band: "vermilion",
    title: { zh: "东方号垂直点火朱红尾焰壁画", en: "Vostok Ignition Vermilion Plume Frieze" },
    tesserae: {
      zh: "15,800 块朱红、钴蓝与石灰华镶嵌瓷片",
      en: "15,800 Vermilion, Cobalt & Travertine Tesserae",
    },
    dimensions: "6.8 × 6.8 M · LAUNCH HALL ROTUNDA",
    summary: {
      zh: "几何切角箭体垂直拔起于朱红与黄铜阶梯尾焰之上，全部线条遵循 2px 砖缝模数，在浅色石灰华展厅与暗色玄武岩穹顶模式下均具备极高雕塑对比度。",
      en: "An angular launch vehicle ascends above stepped Cosmonaut Vermilion and brass-gold exhaust polygons, locked to a 2px masonry grid across Travertine Light and Basalt Dark modes.",
    },
  },
];

export default function SovietSpaceMosaicLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(FEATURED_MURALS[0].id);
  const [showTesserae, setShowTesserae] = React.useState(true);
  const [showOrbits, setShowOrbits] = React.useState(true);
  const [wallGrid, setWallGrid] = React.useState(true);

  const active = FEATURED_MURALS.find((m) => m.id === activeId) ?? FEATURED_MURALS[0];

  const pillars = [
    {
      code: "01 · SMALT TILEWORK",
      icon: Grid2x2,
      title: isZh ? "宇宙钴蓝与朱红玻璃马赛克" : "Cosmic Cobalt & Vermilion Smalt Glazes",
      body: isZh
        ? "忠实还原中世纪末航天馆釉面玻璃砖三色体系，配合 18px 纯 CSS 砖缝底纹与石灰华/玄武岩石材双极性。"
        : "Translates authentic mid-century vitreous cobalt, vermilion, and brass-gold tesserae onto travertine and orbital basalt surfaces with 18px grout grids.",
    },
    {
      code: "02 · ORBITAL VECTORS",
      icon: Orbit,
      title: isZh ? "锐角椭圆轨道与黄铜嵌饰" : "Angular Orbital Trajectories & Brass Inlays",
      body: isZh
        ? "以倾斜椭圆伴星轨道、八芒星罗盘与黄铜色标带串联板块，所有遥测数字均采用等宽制表对齐。"
        : "Swept elliptical satellite trajectories, compass stars, and brass telemetry friezes anchor visual motion with crisp tabular engineering data.",
    },
    {
      code: "03 · MONUMENTAL SLAB",
      icon: Landmark,
      title: isZh ? "纪念碑几何粗体与零漂浮架构" : "Monumental Geometric Slab & Masonry Weight",
      body: isZh
        ? "采用 Chakra Petch 几何切角展馆字体、2px 建筑框线与 130ms 沉稳按压回弹，摒弃轻浮毛玻璃与圆润气泡。"
        : "Pairs Chakra Petch chamfered slab headlines with 2px carved borders and weighty 130ms architectural detents — zero airy glass blur.",
    },
  ];

  const wings = [
    {
      code: "WING I · 1957",
      spec: "18,400 TILES",
      zh: "首星入轨展厅：伴星黄铜雕塑与深钴蓝穹顶镶嵌画",
      en: "First Orbit Wing: Brass Satellite Friezes & Cobalt Dome Tilework",
      status: isZh ? "开放参观" : "OPEN HALL",
      tone: "cobalt" as const,
    },
    {
      code: "WING II · 1961",
      spec: "24,200 TILES",
      zh: "载人航天长廊：宇航员面罩星芒与发射场朱红壁画",
      en: "Cosmonaut Colonnade: Gilded Visor Murals & Ignition Plume Reliefs",
      status: isZh ? "常设精选" : "FEATURED",
      tone: "vermilion" as const,
    },
    {
      code: "WING III · 1969",
      spec: "RESTORATION",
      zh: "深空玄武岩夜间穹顶：暗模式轨道遥测与马赛克保护室",
      en: "Orbital Basalt Nocturne: Dark-Mode Telemetry & Smalt Conservation",
      status: isZh ? "预约导览" : "BY PASS",
      tone: "brassTile" as const,
    },
  ];

  return (
    <div
      className={`svm-root min-h-full w-full overflow-x-hidden ${wallGrid ? "svm-tessera-grid" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Pavilion Masthead */}
        <header className="svm-monument-frame flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <SvmPavilionMark className="h-10 w-10 shrink-0" />
            <div className="min-w-0">
              <div className="svm-mono text-[10px] font-bold tracking-[0.14em] text-[var(--svm-cobalt-text)] uppercase">
                ZVEZDA ORBITAL PAVILION · SMALT ARCHIVE · EST. 1961
              </div>
              <div className="svm-display text-lg font-bold text-[var(--svm-ink)] uppercase sm:text-xl">
                {isZh ? "星辰轨道镶嵌纪念馆" : "Zvezda Orbital Pavilion"}
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <SvmButton variant="stone" size="sm" onClick={() => setWallGrid((v) => !v)}>
              <SvmIcon icon={Grid2x2} size="xs" />
              <span>
                {wallGrid
                  ? isZh
                    ? "砖缝展墙：开"
                    : "Grout Wall: ON"
                  : isZh
                    ? "砖缝展墙：关"
                    : "Grout Wall: OFF"}
              </span>
            </SvmButton>
            <SvmButton variant="brassTile" size="sm" onClick={() => setShowTesserae((v) => !v)}>
              <SvmIcon icon={Satellite} size="xs" />
              <span>
                {showTesserae
                  ? isZh
                    ? "壁画釉缝：开"
                    : "TILES: ON"
                  : isZh
                    ? "壁画釉缝：关"
                    : "TILES: OFF"}
              </span>
            </SvmButton>
            <SvmBadge tone="cobalt">ZOP-61</SvmBadge>
          </div>
        </header>

        {/* Hero Monumental Mosaic Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <SvmMonumentFrame
            code={active.code}
            orbit={active.orbitSpec}
            title={
              isZh
                ? "中世纪航天员纪念碑式釉面马赛克"
                : "Mid-Century Cosmonaut Monumental Smalt Mosaics"
            }
            band={active.band}
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed font-medium text-[var(--svm-ink-secondary)]">
              {isZh
                ? "以 1957–1975 航天展馆大型釉面马赛克壁画为蓝本：石灰华石材与深空玄武岩承载宇宙钴蓝瓷砖、航天员朱红尾焰、伴星黄铜嵌饰及锐角椭圆轨道，呈现沉雄克制的太空纪念美学。"
                : "Inspired by 1957–1975 public space pavilion smalt murals: architectural travertine and orbital basalt unite Cosmic Cobalt tilework, Cosmonaut Vermilion plumes, Sputnik brass-gold, and swept elliptical orbits."}
            </p>

            {/* 3-Mural Switcher */}
            <div className="mt-5 flex flex-wrap gap-2">
              {FEATURED_MURALS.map((m) => {
                const selected = m.id === active.id;
                return (
                  <SvmButton
                    key={m.id}
                    variant={selected ? "cobalt" : "stone"}
                    size="sm"
                    onClick={() => setActiveId(m.id)}
                  >
                    <span className="svm-mono">{m.code}</span>
                    <span>{isZh ? m.title.zh.slice(0, 6) : m.id.toUpperCase()}</span>
                  </SvmButton>
                );
              })}
              <SvmButton variant="vermilion" size="sm" onClick={() => setShowOrbits((v) => !v)}>
                <SvmIcon icon={Orbit} size="xs" />
                <span>
                  {showOrbits
                    ? isZh
                      ? "轨道线：开"
                      : "ORBITS: ON"
                    : isZh
                      ? "轨道线：关"
                      : "ORBITS: OFF"}
                </span>
              </SvmButton>
            </div>

            {/* Active Mural Essay */}
            <div
              style={{
                backgroundColor: "var(--svm-bg-surface)",
                borderColor: "var(--svm-border-strong)",
              }}
              className="mt-5 rounded-[var(--svm-radius-control)] border-2 p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="svm-display text-base font-bold text-[var(--svm-ink)] uppercase sm:text-lg">
                  {isZh ? active.title.zh : active.title.en}
                </div>
                <SvmBadge tone="brassTile">{active.orbitSpec}</SvmBadge>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[var(--svm-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
              <div className="mt-4">
                <SvmBrassFrieze
                  orbitLabel={active.orbitSpec}
                  tileCount={showTesserae ? "SMALT GROUT ACTIVE" : "FLAT GLAZE"}
                />
              </div>
            </div>
          </SvmMonumentFrame>

          {/* Right Live SVG Smalt Mural + Cast-Stone Plaque */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <div
              style={{ boxShadow: "var(--svm-shadow-vermilion)" }}
              className="svm-mural-settle"
              key={`${active.id}-${String(showTesserae)}-${String(showOrbits)}`}
            >
              <SvmMosaicMural
                mural={active.mural}
                showTesserae={showTesserae}
                showOrbits={showOrbits}
                inscription={`${active.code} · SMALT GLASS`}
                className="h-64 w-full sm:h-72"
              />
            </div>

            <SvmMissionPlaque
              code={active.code}
              title={isZh ? active.title.zh : active.title.en}
              orbitSpec={active.orbitSpec}
              tesserae={isZh ? active.tesserae.zh : active.tesserae.en}
              dimensions={active.dimensions}
            />
          </div>
        </div>

        {/* Three Architectural Pillars */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {pillars.map((p) => (
            <SvmMonumentFrame key={p.code} code={p.code} band="surface">
              <div className="flex items-center gap-2.5">
                <div
                  style={{
                    backgroundColor: "var(--svm-cobalt)",
                    color: "var(--svm-on-cobalt)",
                    borderColor: "var(--svm-border-strong)",
                  }}
                  className="flex h-8 w-8 shrink-0 items-center justify-center border-2"
                >
                  <SvmIcon icon={p.icon} size="sm" />
                </div>
                <h3 className="svm-display text-sm leading-snug font-bold text-[var(--svm-ink)] uppercase">
                  {p.title}
                </h3>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--svm-ink-secondary)]">
                {p.body}
              </p>
            </SvmMonumentFrame>
          ))}
        </div>

        {/* Pavilion Exhibition Wings */}
        <SvmMonumentFrame
          code="PAVILION SECTOR DIRECTORY"
          orbit="BAIKONUR · VDNKH ARCHIVE"
          title={isZh ? "航天马赛克纪念馆展区导览" : "Orbital Pavilion Exhibition Wings"}
          band="stone"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {wings.map((w) => (
              <div
                key={w.code}
                style={{
                  backgroundColor: "var(--svm-bg-surface)",
                  borderColor: "var(--svm-border-strong)",
                }}
                className="flex min-w-0 flex-col justify-between rounded-[var(--svm-radius-control)] border-2 p-4"
              >
                <div>
                  <div className="svm-mono flex items-center justify-between gap-2 text-[10px] font-bold text-[var(--svm-cobalt-text)] uppercase">
                    <span>{w.code}</span>
                    <span>{w.spec}</span>
                  </div>
                  <div className="svm-display mt-2 text-sm leading-snug font-bold text-[var(--svm-ink)]">
                    {isZh ? w.zh : w.en}
                  </div>
                </div>
                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--svm-border)] pt-3">
                  <SvmBadge tone={w.tone}>{w.status}</SvmBadge>
                  <span className="svm-mono flex items-center gap-1 text-[10px] font-bold text-[var(--svm-ink-muted)]">
                    <SvmIcon icon={Rocket} size="xs" />
                    <span>ZOP-61</span>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </SvmMonumentFrame>
      </div>
    </div>
  );
}
