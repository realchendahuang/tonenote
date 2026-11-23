import { ArrowRight, Columns3, Compass, Grid2x2, Layers, Ruler, Square } from "lucide-react";
import * as React from "react";
import {
  DstGridFrame,
  DstIcon,
  DstNeoplasticMark,
  DstOrthoPlate,
  DstPlaneBadge,
  DstPlaneButton,
  type DstAccent,
  type DstPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface RatioStudy {
  id: string;
  code: string;
  ratio: string;
  year: string;
  plate: DstPlateId;
  accent: Exclude<DstAccent, "none">;
  title: { zh: string; en: string };
  location: { zh: string; en: string };
  summary: { zh: string; en: string };
  splits: [number, number, number];
}

const RATIO_STUDIES: RatioStudy[] = [
  {
    id: "leiden-1917",
    code: "LN17-01",
    ratio: "3 : 5 : 8",
    year: "1917",
    plate: "tableau-01",
    accent: "red",
    title: {
      zh: "新造型平面构图第一号",
      en: "NEOPLASTIC TABLEAU NO. I",
    },
    location: { zh: "莱顿线面工坊 · 北厅", en: "Atelier Lijn 17 · North Room" },
    summary: {
      zh: "以 4px 连续垂直与水平梁线建立非对称动态均衡，让单一镉红大面与右下群青、碳黑块形成静止张力。",
      en: "Uninterrupted 4px horizontal and vertical beams establish asymmetric equilibrium between a single cadmium red field and lower ultramarine counterweights.",
    },
    splits: [34, 42, 24],
  },
  {
    id: "utrecht-1924",
    code: "LN17-02",
    ratio: "2 : 5 : 3",
    year: "1924",
    plate: "schroder-facade",
    accent: "blue",
    title: {
      zh: "乌得勒支滑动隔墙立面研究",
      en: "UTRECHT SLIDING-PLANE FACADE",
    },
    location: { zh: "乌得勒支建筑档案室", en: "Utrecht Architectural Archive" },
    summary: {
      zh: "将二维正交画布推向三维建筑空间：悬挑白灰楼板、群青角窗柱与红黄直交梁杆完全脱离古典对称立面。",
      en: "Projects the two-dimensional orthogonal canvas into three-dimensional architecture through cantilevered white slabs and primary-hued structural mullions.",
    },
    splits: [20, 50, 30],
  },
  {
    id: "counter-1926",
    code: "LN17-03",
    ratio: "4 : 3 : 5",
    year: "1926",
    plate: "yellow-beam",
    accent: "yellow",
    title: {
      zh: "铬黄顶梁与非色留白平衡",
      en: "CHROME LINTEL & NON-COLOR BALANCE",
    },
    location: { zh: "海牙刊物排印所", en: "The Hague Monograph Press" },
    summary: {
      zh: "贯穿画幅顶端的铬黄横梁压缩上方空间，由左下深群青矩形和 70% 石膏白留白稳住整版视觉重心。",
      en: "A full-width chrome yellow lintel compresses the upper register while a deep ultramarine anchor and 70% plaster canvas stabilize the page.",
    },
    splits: [33, 25, 42],
  },
];

export default function DeStijlLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [selectedId, setSelectedId] = React.useState(RATIO_STUDIES[0].id);
  const [showMesh, setShowMesh] = React.useState(true);

  const activeStudy = RATIO_STUDIES.find((s) => s.id === selectedId) ?? RATIO_STUDIES[0];

  const manifestoLaws = [
    {
      code: "LAW 01",
      accent: "red" as const,
      icon: Grid2x2,
      title: isZh ? "绝对 0° 与 90° 正交律" : "Strict 0° & 90° Orthogonality",
      body: isZh
        ? "所有边界与分割线均被限定在纯水平与纯垂直方向。零斜线、零曲线、零正圆，彻底剥离自然主义模仿。"
        : "Every structural division locks to pure horizontal and vertical axes — zero diagonals, zero curves, zero circles.",
    },
    {
      code: "LAW 02",
      accent: "blue" as const,
      icon: Columns3,
      title: isZh ? "三原色与三非色配比" : "Primary & Non-Color Equilibrium",
      body: isZh
        ? "仅采用镉红、群青蓝、铬黄三种不可再分原色，并与画布白、石膏灰、碳黑三大非色形成 3:7 空间平衡。"
        : "Restricts pigment solely to cadmium red, ultramarine blue, and chrome yellow balanced against 70% canvas white, grey, and black.",
    },
    {
      code: "LAW 03",
      accent: "yellow" as const,
      icon: Ruler,
      title: isZh ? "非对称动态均势" : "Asymmetric Dynamic Balance",
      body: isZh
        ? "拒绝机械对称与均分卡片。通过 3:5:8 不等矩形面积与 4px 连续梁线，实现视觉重量相等却形态各异的秩序。"
        : "Rejects static symmetry in favor of unequal 3:5:8 rectilinear cells joined by continuous 4px grid beams.",
    },
  ];

  const collections = [
    {
      code: "S-01",
      plate: "rietveld-chair" as DstPlateId,
      tone: "red" as const,
      title: isZh ? "原色木构悬臂椅" : "Primary Planar Armchair",
      spec: "1918 · 880 × 660 × 830 MM",
    },
    {
      code: "S-02",
      plate: "counter-plane" as DstPlateId,
      tone: "blue" as const,
      title: isZh ? "莱顿双月刊排印网格" : "Leiden Journal Grid Issue IV",
      spec: "1921 · BEAM 4PX · 12-COL",
    },
    {
      code: "S-03",
      plate: "red-corner" as DstPlateId,
      tone: "yellow" as const,
      title: isZh ? "角隅色面室内模型" : "Corner-Plane Spatial Model",
      spec: "1925 · SCALE 1:20 · PLASTER",
    },
  ];

  return (
    <div
      className={`dst-root min-h-full w-full overflow-x-hidden ${showMesh ? "dst-ortho-mesh" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-8 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Masthead Beam */}
        <header
          style={{
            borderColor: "var(--dst-grid)",
            borderWidth: "var(--dst-grid-thick)",
            backgroundColor: "var(--dst-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border-solid px-4 py-3.5 sm:px-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <DstNeoplasticMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="dst-display text-sm font-extrabold tracking-[0.08em] uppercase sm:text-base">
                ATELIER LIJN 17 · {isZh ? "莱顿新造型档案馆" : "NEOPLASTIC ARCHIVE"}
              </div>
              <div className="dst-mono text-[10px] font-bold tracking-[0.14em] uppercase text-[var(--dst-ink-muted)]">
                LEIDEN / UTRECHT · 1917–1931 · 0°/90°
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <DstPlaneButton variant="surface" size="sm" onClick={() => setShowMesh((v) => !v)}>
              <DstIcon icon={Compass} size="xs" />
              <span>
                {showMesh
                  ? isZh
                    ? "隐藏构造辅助网"
                    : "Hide Sub-Mesh"
                  : isZh
                    ? "显示构造辅助网"
                    : "Show Sub-Mesh"}
              </span>
            </DstPlaneButton>
            <DstPlaneButton
              variant="red"
              size="sm"
              onClick={() => {
                const idx = RATIO_STUDIES.findIndex((s) => s.id === selectedId);
                setSelectedId(RATIO_STUDIES[(idx + 1) % RATIO_STUDIES.length].id);
              }}
            >
              <span>{isZh ? "切换比例图版" : "Next Proportion"}</span>
              <DstIcon icon={ArrowRight} size="xs" />
            </DstPlaneButton>
          </div>
        </header>

        {/* Asymmetric 4px-Ruled Neoplastic Poster Hero */}
        <section
          style={{
            borderColor: "var(--dst-grid)",
            borderWidth: "var(--dst-grid-thick)",
            backgroundColor: "var(--dst-grid)",
            boxShadow: "var(--dst-shadow-plane)",
          }}
          className="grid grid-cols-1 gap-[4px] border-solid lg:grid-cols-12"
        >
          {/* Left Hero Manifesto Cell (7 cols) */}
          <div
            style={{ backgroundColor: "var(--dst-bg-elevated)" }}
            className="flex min-w-0 flex-col justify-between p-5 sm:p-7 lg:col-span-7"
          >
            <div>
              <div className="mb-4 flex flex-wrap items-center gap-2">
                <DstPlaneBadge tone="red">{activeStudy.code}</DstPlaneBadge>
                <DstPlaneBadge tone="blue">{`RATIO ${activeStudy.ratio}`}</DstPlaneBadge>
                <DstPlaneBadge tone="yellow">{activeStudy.year}</DstPlaneBadge>
              </div>
              <h1 className="dst-display text-3xl leading-[1.02] font-extrabold uppercase sm:text-4xl lg:text-5xl">
                {isZh ? "垂直与水平的绝对和谐" : "ABSOLUTE HARMONY OF LINE & PLANE"}
              </h1>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--dst-ink-secondary)] sm:text-base">
                {activeStudy.summary[locale]}
              </p>
            </div>

            <div className="mt-6 space-y-4">
              {/* Interactive Ratio Bar */}
              <div>
                <div className="dst-mono mb-1.5 flex items-center justify-between text-[11px] font-bold uppercase text-[var(--dst-ink-muted)]">
                  <span>{isZh ? "当前平面面积比例" : "ACTIVE PLANE RATIO"}</span>
                  <span>{activeStudy.ratio}</span>
                </div>
                <div
                  style={{
                    borderColor: "var(--dst-grid)",
                    backgroundColor: "var(--dst-grid)",
                  }}
                  className="flex h-6 w-full gap-[3px] border-[3px]"
                >
                  <div
                    style={{
                      backgroundColor: "var(--dst-red-fill)",
                      width: `${activeStudy.splits[0]}%`,
                    }}
                    className="dst-transition h-full"
                  />
                  <div
                    style={{
                      backgroundColor: "var(--dst-bg-elevated)",
                      width: `${activeStudy.splits[1]}%`,
                    }}
                    className="dst-transition h-full"
                  />
                  <div
                    style={{
                      backgroundColor: "var(--dst-blue-fill)",
                      width: `${activeStudy.splits[2]}%`,
                    }}
                    className="dst-transition h-full"
                  />
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {RATIO_STUDIES.map((study) => {
                  const isActive = study.id === activeStudy.id;
                  return (
                    <DstPlaneButton
                      key={study.id}
                      variant={isActive ? "ink" : "surface"}
                      size="sm"
                      onClick={() => setSelectedId(study.id)}
                    >
                      {`${study.year} · ${study.ratio}`}
                    </DstPlaneButton>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Orthogonal Composition Column (5 cols) */}
          <div className="grid min-w-0 grid-rows-[auto_1fr_auto] gap-[4px] lg:col-span-5">
            <div
              style={{
                backgroundColor:
                  activeStudy.accent === "red"
                    ? "var(--dst-red-fill)"
                    : activeStudy.accent === "blue"
                      ? "var(--dst-blue-fill)"
                      : "var(--dst-yellow-fill)",
                color:
                  activeStudy.accent === "red"
                    ? "var(--dst-on-red)"
                    : activeStudy.accent === "blue"
                      ? "var(--dst-on-blue)"
                      : "var(--dst-on-yellow)",
              }}
              className="flex items-center justify-between px-4 py-3"
            >
              <span className="dst-mono text-xs font-bold tracking-[0.14em] uppercase">
                {activeStudy.title[locale]}
              </span>
              <DstIcon icon={Square} size="xs" />
            </div>

            <div
              style={{ backgroundColor: "var(--dst-bg-surface)" }}
              className="flex items-center justify-center p-4"
            >
              <DstOrthoPlate plate={activeStudy.plate} className="h-44 w-full" />
            </div>

            <div
              style={{ backgroundColor: "var(--dst-bg-elevated)" }}
              className="flex flex-wrap items-center justify-between gap-2 px-4 py-3"
            >
              <span className="dst-mono text-[11px] font-bold uppercase text-[var(--dst-ink-secondary)]">
                {activeStudy.location[locale]}
              </span>
              <span className="dst-mono text-[11px] font-bold text-[var(--dst-blue-text)]">
                BEAM 4PX · 0PX
              </span>
            </div>
          </div>
        </section>

        {/* Three Neoplastic Manifesto Laws */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {manifestoLaws.map((law) => (
            <DstGridFrame
              key={law.code}
              accent={law.accent}
              code={law.code}
              title={law.title}
              shadow
            >
              <div className="mb-3 inline-flex border-2 border-[var(--dst-grid)] bg-[var(--dst-bg-surface)] p-2">
                <DstIcon icon={law.icon} size="md" />
              </div>
              <p className="text-sm leading-relaxed text-[var(--dst-ink-secondary)]">{law.body}</p>
            </DstGridFrame>
          ))}
        </section>

        {/* Spatial & Furniture Archive Index */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-end justify-between gap-3">
            <div>
              <div className="dst-mono text-[11px] font-bold tracking-[0.16em] uppercase text-[var(--dst-red-text)]">
                {isZh ? "建筑、家具与刊物模型" : "ARCHITECTURE, FURNITURE & MONOGRAPHS"}
              </div>
              <h2 className="dst-display mt-1 text-2xl font-extrabold uppercase">
                {isZh ? "馆藏正交研究单元" : "CURATED ORTHOGONAL UNITS"}
              </h2>
            </div>
            <DstPlaneBadge tone="ink">
              <DstIcon icon={Layers} size="xs" />
              <span>{isZh ? "零曲线合规" : "ZERO-CURVE VERIFIED"}</span>
            </DstPlaneBadge>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {collections.map((item) => (
              <DstGridFrame key={item.code} accent={item.tone} code={item.code} title={item.title}>
                <DstOrthoPlate plate={item.plate} className="mb-3 h-32 w-full" />
                <div className="dst-mono text-xs font-bold text-[var(--dst-ink-muted)]">
                  {item.spec}
                </div>
              </DstGridFrame>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
