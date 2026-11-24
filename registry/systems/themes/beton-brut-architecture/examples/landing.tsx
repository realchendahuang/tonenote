import { ArrowRight, Building2, Grid3x3, Landmark, Ruler, Sun } from "lucide-react";
import * as React from "react";
import {
  BtnBadge,
  BtnButton,
  BtnConcretePlate,
  BtnIcon,
  BtnMonolithMark,
  BtnMonolithSlab,
  type BtnLintelTone,
  type BtnPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface ArchitecturalStudy {
  id: string;
  code: string;
  elevation: string;
  year: string;
  plate: BtnPlateId;
  lintel: Exclude<BtnLintelTone, "none">;
  solar: number;
  title: { zh: string; en: string };
  subtitle: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const STUDIES: ArchitecturalStudy[] = [
  {
    id: "light-sanctuary",
    code: "FB54-01",
    elevation: "EL. +08.60M",
    year: "1971",
    plate: "light-cross-wall",
    lintel: "ochre",
    solar: 38,
    title: {
      zh: "光之壁与清水混凝土静思厅",
      en: "WALL OF LIGHT & RAW CONCRETE SANCTUARY",
    },
    subtitle: {
      zh: "丝绸般细腻对拉螺栓墙体 × 切裂暗室的十字日光",
      en: "Silky tie-rod formwork walls carved solely by natural daylight",
    },
    summary: {
      zh: "撤除一切装饰涂装与灯具喧嚣，仅在 380mm 厚清水墙面切开无玻璃十字缝隙，令日光在灰岩肌理上随时间缓慢游移。",
      en: "Strips away ornament so a single aperture sliced through 380mm cast concrete turns passing daylight into living sculpture.",
    },
  },
  {
    id: "barbican-podium",
    code: "FB54-02",
    elevation: "EL. +16.20M",
    year: "1969",
    plate: "coffer-vault",
    lintel: "steel",
    solar: 52,
    title: {
      zh: "巴比肯高台与密肋井字顶盖",
      en: "BARBICAN PODIUM & COFFERED VAULTS",
    },
    subtitle: {
      zh: "剁斧粗面混凝土高架广场 × 深邃结构阴角",
      en: "Bush-hammered elevated plazas & deep structural coffers",
    },
    summary: {
      zh: "通过大跨度密肋梁格与高架人行平台组织城市公共文化聚落，粗粝集料表皮在阴天与晴日间呈现截然不同的雕塑体量。",
      en: "Monumental ribbed concrete coffers and elevated civic walkways organize public cultural spaces with uncompromising material honesty.",
    },
  },
  {
    id: "unite-loggia",
    code: "FB54-03",
    elevation: "EL. +22.60M",
    year: "1952",
    plate: "board-form-facade",
    lintel: "umber",
    solar: 46,
    title: {
      zh: "松木模板挑廊与建筑模度立面",
      en: "BOARD-FORMED LOGGIA & MODULOR FACADE",
    },
    subtitle: {
      zh: "粗锯松木浇筑印痕 × 陶土赭红深凹遮阳格",
      en: "Rough-sawn pine shuttering imprints & burnt-umber brise-soleil",
    },
    summary: {
      zh: "将未经打磨的松木模板年轮永久留存于巨型架空柱廊之上，深凹遮阳阳台内壁点缀克制的建筑彩度，定义战后清水粗野主义源头。",
      en: "Preserves rough pine shuttering grain across pilotis and deep brise-soleil balconies, punctuated quietly by architectural polychromy.",
    },
  },
];

export default function BetonBrutLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(STUDIES[0].id);
  const [formworkGrain, setFormworkGrain] = React.useState(true);

  const active = STUDIES.find((s) => s.id === activeId) ?? STUDIES[0];

  const principles = [
    {
      datum: "01 · FORMWORK",
      lintel: "monolith" as const,
      icon: Grid3x3,
      title: isZh ? "诚实的松木模板肌理" : "Honest Board-Formed Shuttering",
      body: isZh
        ? "不粉刷、不贴面、不遮掩接缝：浇筑拆模后的木纹、缝隙与对拉螺栓孔阵本身即是建筑的最终饰面。"
        : "Unpainted and unclad: horizontal timber board impressions, pour joints, and tie-rod cones stand as the finished surface.",
    },
    {
      datum: "02 · DAYLIGHT",
      lintel: "ochre" as const,
      icon: Sun,
      title: isZh ? "斜射日光与深凹阴影" : "Diagonal Daylight & Deep Coffers",
      body: isZh
        ? "以高窗狭缝与悬挑挑檐雕刻出锐利的斜射光束与深邃阴角，取代肤浅的波普色块与人工霓虹。"
        : "Carves raw mineral mass with oblique sunlight shafts and recessed soffit shadows instead of synthetic neon.",
    },
    {
      datum: "03 · MODULOR",
      lintel: "steel" as const,
      icon: Ruler,
      title: isZh ? "美术馆级巨构克制" : "Museum-Grade Monolithic Scale",
      body: isZh
        ? "充裕留白、1px 细接缝配 4px 顶梁与严格 0px 浇筑棱角，赋予数字界面如纪念碑建筑般的沉静力量。"
        : "Generous negative space, quiet 1px cast seams under a 4px lintel, and crisp 0px cast edges project quiet permanence.",
    },
  ];

  return (
    <div
      className={`btn-root min-h-full w-full overflow-x-hidden ${formworkGrain ? "btn-board-formed" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border border-t-[4px] px-4 py-3.5 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <BtnMonolithMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="btn-display text-base font-bold tracking-[0.06em] uppercase sm:text-lg">
                FONDATION BRUT · {isZh ? "清水混凝土建筑档案馆" : "ATELIER MODULOR 54"}
              </div>
              <div className="btn-mono text-[10px] font-semibold tracking-[0.14em] uppercase text-[var(--btn-ink-muted)]">
                BÉTON BRUT · 1950–1978 · MODULOR 2260MM
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BtnButton variant="concrete" size="sm" onClick={() => setFormworkGrain((v) => !v)}>
              {formworkGrain
                ? isZh
                  ? "隐藏模板木纹"
                  : "Hide Formwork"
                : isZh
                  ? "显示模板木纹"
                  : "Show Formwork"}
            </BtnButton>
            <BtnButton
              variant="monolith"
              size="sm"
              onClick={() => {
                const idx = STUDIES.findIndex((s) => s.id === activeId);
                setActiveId(STUDIES[(idx + 1) % STUDIES.length].id);
              }}
            >
              <span>{isZh ? "切换建筑剖面" : "Next Elevation"}</span>
              <BtnIcon icon={ArrowRight} size="xs" />
            </BtnButton>
          </div>
        </header>

        {/* Monolithic Hero Gallery */}
        <section
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
            boxShadow: "var(--btn-shadow-soffit)",
          }}
          className="btn-sun-shaft grid grid-cols-1 border border-t-[4px] lg:grid-cols-12"
        >
          <div className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7 lg:border-r lg:border-[var(--btn-seam)]">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <BtnBadge tone="monolith">{active.code}</BtnBadge>
                <BtnBadge tone="ochre">{active.elevation}</BtnBadge>
                <BtnBadge tone="concrete">{active.year}</BtnBadge>
              </div>
              <h1 className="btn-display text-3xl leading-[1.02] font-bold uppercase sm:text-4xl lg:text-5xl">
                {active.title[locale]}
              </h1>
              <div className="btn-mono mt-2.5 text-xs font-semibold tracking-[0.06em] text-[var(--btn-ochre-text)]">
                {active.subtitle[locale]}
              </div>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--btn-ink-secondary)] sm:text-base">
                {active.summary[locale]}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {STUDIES.map((study) => (
                <BtnButton
                  key={study.id}
                  size="sm"
                  variant={study.id === active.id ? "monolith" : "concrete"}
                  onClick={() => setActiveId(study.id)}
                >
                  {`${study.year} · ${study.elevation}`}
                </BtnButton>
              ))}
            </div>
          </div>

          <div
            style={{ backgroundColor: "var(--btn-bg-surface)" }}
            className="flex min-w-0 flex-col justify-between border-t border-[var(--btn-seam)] p-5 lg:col-span-5 lg:border-t-0"
          >
            <BtnConcretePlate
              plate={active.plate}
              solarAngle={active.solar}
              className="h-48 w-full"
            />
            <div
              style={{ borderColor: "var(--btn-seam)" }}
              className="btn-recess mt-4 flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2.5"
            >
              <span className="btn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--btn-ink-muted)]">
                {isZh ? "太阳入射角" : "SOLAR AZIMUTH"} · {active.solar}°
              </span>
              <span className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-umber-text)]">
                C40 · RAW FORMWORK
              </span>
            </div>
          </div>
        </section>

        {/* Three Architectural Doctrine Slabs */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {principles.map((p) => (
            <BtnMonolithSlab key={p.datum} lintel={p.lintel} elevation={p.datum} title={p.title}>
              <div
                style={{
                  borderColor: "var(--btn-seam)",
                  backgroundColor: "var(--btn-bg-surface)",
                }}
                className="mb-3 inline-flex border p-2"
              >
                <BtnIcon icon={p.icon} size="md" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--btn-ink-secondary)]">{p.body}</p>
            </BtnMonolithSlab>
          ))}
        </section>

        {/* Curated Spatial Studies */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="btn-mono text-[11px] font-semibold tracking-[0.16em] uppercase text-[var(--btn-steel-text)]">
                {isZh ? "常设建筑剖面图集" : "PERMANENT MONOGRAPH PLATES"}
              </div>
              <h2 className="btn-display mt-1 text-2xl font-bold uppercase sm:text-3xl">
                {isZh ? "巨构空间与光影研究" : "MONOLITHIC SPACE & DAYLIGHT STUDIES"}
              </h2>
            </div>
            <BtnBadge tone="umber">
              <BtnIcon icon={Landmark} size="xs" />
              <span>{isZh ? "零波普噪音" : "ZERO POP NOISE"}</span>
            </BtnBadge>
          </div>
          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {[
              {
                code: "SEC-01",
                lintel: "ochre" as const,
                plate: "sun-shaft-atrium" as BtnPlateId,
                title: isZh ? "天窗日光中庭剖面" : "Skylight Sun-Shaft Atrium",
                spec: "EL. +18.00M · SLIT 640MM",
              },
              {
                code: "SEC-02",
                lintel: "steel" as const,
                plate: "cantilever-tower" as BtnPlateId,
                title: isZh ? "深悬挑混凝土塔楼" : "Cantilever Concrete Tower",
                spec: "EL. +34.50M · SPAN 7.8M",
              },
              {
                code: "SEC-03",
                lintel: "umber" as const,
                plate: "modulor-section" as BtnPlateId,
                title: isZh ? "黄金模度复式剖面" : "Modulor Duplex Section",
                spec: "GRID 2260MM · RATIO 1.618",
              },
            ].map((item) => (
              <BtnMonolithSlab
                key={item.code}
                lintel={item.lintel}
                elevation={item.code}
                title={item.title}
              >
                <BtnConcretePlate plate={item.plate} className="mb-3 h-36 w-full" />
                <div className="btn-mono flex items-center justify-between text-[11px] font-semibold text-[var(--btn-ink-muted)]">
                  <span>{item.spec}</span>
                  <BtnIcon icon={Building2} size="xs" />
                </div>
              </BtnMonolithSlab>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
