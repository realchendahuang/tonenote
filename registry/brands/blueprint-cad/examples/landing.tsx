import {
  ArrowUpRight,
  Building2,
  Check,
  Compass,
  Crosshair,
  DraftingCompass,
  FileCheck2,
  Grid3x3,
  Layers,
  Ruler,
  Stamp,
  Wrench,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  BlueprintBadge,
  BlueprintButton,
  BlueprintCompassMark,
  BlueprintDimensionLine,
  BlueprintFloorplanSvg,
  BlueprintIcon,
  BlueprintSheetFrame,
  BlueprintTabs,
  BlueprintTitleBlock,
  DEFAULT_BLUEPRINT_LAYERS,
  type BlueprintCalloutId,
  type BlueprintLayersState,
  type BlueprintLocale,
  type BlueprintProjectionView,
} from "../primitives";

interface DisciplinePlate {
  code: string;
  revision: string;
  span: string;
  icon: typeof Building2;
  title: { zh: string; en: string };
  spec: { zh: string; en: string };
  datum: string;
}

const DISCIPLINE_PLATES: DisciplinePlate[] = [
  {
    code: "S-201",
    revision: "REV C",
    span: "300 mm RC",
    icon: Building2,
    title: { zh: "主体剪力墙与柱网核心", en: "Reinforced Concrete Shear Core" },
    spec: {
      zh: "C40 清水混凝土现浇体系，轴线 A–D 主跨 6400 mm，角部配设抗震暗柱与断桥保温层。",
      en: "Cast-in-place C40 architectural concrete across 6400 mm primary bay with seismic boundary columns.",
    },
    datum: "DATUM ±0.000 → +3.600",
  },
  {
    code: "E-401",
    revision: "REV C",
    span: "6400 mm SPAN",
    icon: Compass,
    title: { zh: "北向锯齿采光天窗桁架", en: "North-Light Sawtooth Skylight" },
    spec: {
      zh: "Q355B 焊接方管沃伦桁架与 62° 北向三玻夹胶采光面，全天候提供零眩光均匀制图天光。",
      en: "Q355B welded Warren truss pitched 62° North with triple low-iron glazing for shadow-free daylight.",
    },
    datum: "RIDGE +5.800 M",
  },
  {
    code: "M-302",
    revision: "REV B",
    span: "450×240 mm",
    icon: Zap,
    title: { zh: "综合机电风管与防眩灯轨", en: "Suspended MEP Plenum Spine" },
    spec: {
      zh: "低噪 28 dBA 镀锌螺旋送风主管居中布置于 B–C 轴线，集成 4000K CRI97 制图台线性灯槽。",
      en: "28 dBA galvanized supply trunk centered along B–C axis paired with 4000K CRI97 drafting luminaires.",
    },
    datum: "SOFFIT +3.150 M",
  },
  {
    code: "D-502",
    revision: "REV C",
    span: "1240 mm BAY",
    icon: Wrench,
    title: { zh: "声学门洞与悬挑折板钢梯", en: "Acoustic Portal & Steel Stair" },
    spec: {
      zh: "1240 mm 无障碍通行净宽配合 90° 声学隔音平开门，东翼 16 mm 折板钢梯内嵌 A0 图纸归档柜。",
      en: "1240 mm clear corridor portal with STC-46 door leaf and 16 mm folded steel stair over A0 flat-files.",
    },
    datum: "TOLERANCE ±1.5 MM",
  },
];

const ISSUANCE_MILESTONES = [
  {
    id: "pkg-a",
    code: "PKG-01 · A-101..A-108",
    date: "2026-11-23",
    title: {
      zh: "建筑施工平面与立面出图包",
      en: "Architectural Construction Plan & Elevation Set",
    },
    meta: {
      zh: "SCALE 1:50 · ISO A1 晒蓝 8 张 · 已核验轴线闭合",
      en: "SCALE 1:50 · 8 ISO A1 Plates · Grid Verified",
    },
  },
  {
    id: "pkg-s",
    code: "PKG-02 · S-201..S-206",
    date: "2026-11-26",
    title: { zh: "钢桁架与节点配筋详图包", en: "Steel Truss & Rebar Connection Schedule" },
    meta: {
      zh: "SCALE 1:20 · 含焊缝无损探伤与地脚螺栓公差表",
      en: "SCALE 1:20 · Weld NDT & Anchor Bolt Tolerances",
    },
  },
];

export default function BlueprintCadLanding({ locale = "zh" }: { locale?: BlueprintLocale }) {
  const isZh = locale === "zh";
  const [view, setView] = React.useState<BlueprintProjectionView>("plan");
  const [layerPreset, setLayerPreset] = React.useState<"full" | "structural" | "mep">("full");
  const [activeCallout, setActiveCallout] = React.useState<BlueprintCalloutId>("D-02");
  const [queuedPackages, setQueuedPackages] = React.useState<string[]>(["pkg-a"]);

  const resolvedLayers: BlueprintLayersState =
    layerPreset === "structural"
      ? { walls: true, axes: true, dimensions: true, mep: false, furniture: false }
      : layerPreset === "mep"
        ? { walls: true, axes: true, dimensions: false, mep: true, furniture: false }
        : DEFAULT_BLUEPRINT_LAYERS;

  const togglePackage = (id: string) => {
    setQueuedPackages((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="bpt-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-8 sm:py-12">
        {/* ================================================================
         * 1. Studio Plate Header Bar (Vektor Drafting Atelier)
         * ================================================================ */}
        <header className="mb-10">
          <div
            style={{
              borderColor: "var(--bpt-rule-strong)",
              backgroundColor: "var(--bpt-bg-surface)",
            }}
            className="mb-7 flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
          >
            <div className="flex min-w-0 items-center gap-3">
              <BlueprintCompassMark className="h-8 w-8 shrink-0 text-[var(--bpt-ink)]" />
              <div className="min-w-0">
                <div className="bpt-display truncate text-sm font-bold tracking-[0.06em] uppercase text-[var(--bpt-ink)]">
                  {isZh ? "维工制图所 · VEKTOR DRAFTING ATELIER" : "VEKTOR DRAFTING ATELIER"}
                </div>
                <div className="bpt-mono truncate text-[10px] tracking-[0.12em] uppercase text-[var(--bpt-ink-muted)]">
                  {isZh
                    ? "建筑工程蓝图与结构详图制图事务所 · ISO A1"
                    : "ARCHITECTURAL BLUEPRINT & STRUCTURAL CAD PRACTICE · ISO A1"}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BlueprintBadge tone="cyan">
                <BlueprintIcon icon={Crosshair} size="xs" />
                <span>SCALE 1:50 · REV C</span>
              </BlueprintBadge>
              <BlueprintBadge tone="plate">
                <BlueprintIcon icon={Grid3x3} size="xs" />
                <span>DWG A-101</span>
              </BlueprintBadge>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
            <div className="min-w-0 lg:col-span-8">
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <BlueprintBadge tone="amber">
                  <BlueprintIcon icon={DraftingCompass} size="xs" />
                  <span>
                    {isZh ? "PAVILION K-04 · 施工图总板" : "PAVILION K-04 · MASTER PLATE"}
                  </span>
                </BlueprintBadge>
                <span className="bpt-mono text-[11px] font-semibold text-[var(--bpt-cyan-text)]">
                  +03.600 M · GRID 20/100PX
                </span>
              </div>
              <h1 className="bpt-display text-[clamp(2rem,5vw,3.65rem)] leading-[1.04] font-bold text-[var(--bpt-ink)]">
                {isZh
                  ? "以毫米级正交坐标，绘制可施工的建筑蓝图"
                  : "Precision Orthogonal Blueprints Engineered to the Millimeter"}
              </h1>
            </div>

            <div className="min-w-0 space-y-3 lg:col-span-4 lg:text-right">
              <p className="text-sm leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh
                  ? "普鲁士青晒蓝底图与重氮白图双介质协同，从轴线柱网、1240 mm 净距通道到北向锯齿钢桁架，每一笔矢量线宽皆遵循 ISO 128 制图规范。"
                  : "Cyanotype dark plates and Diazo white-print vellum engineered to ISO 128 pen weights — from 1240 mm corridor clearances to 6400 mm sawtooth roof trusses."}
              </p>
              <BlueprintDimensionLine measurement="1240 mm" label="CLEAR BAY" tone="cyan" />
            </div>
          </div>
        </header>

        {/* ================================================================
         * 2. Primary Framed Blueprint Sheet (Dual-Scale Grid + Crosshairs + Title Block)
         * ================================================================ */}
        <section className="mb-14">
          <BlueprintSheetFrame sheetCode="A-101" showCoordinates showCrosshairs>
            {/* Interactive Plate Controls */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-2">
                <BlueprintTabs
                  value={view}
                  onChange={setView}
                  options={[
                    { value: "plan", code: "A-101", label: isZh ? "平面总图" : "Floorplan" },
                    { value: "elevation", code: "A–A", label: isZh ? "北向剖立面" : "Section A–A" },
                  ]}
                />
                <BlueprintTabs
                  value={layerPreset}
                  onChange={setLayerPreset}
                  options={[
                    { value: "full", label: isZh ? "全专业图层" : "All Layers" },
                    { value: "structural", label: isZh ? "仅结构+尺寸" : "Structural" },
                    { value: "mep", label: isZh ? "机电管综" : "MEP Spine" },
                  ]}
                />
              </div>

              <span className="bpt-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--bpt-cyan-text)]">
                <BlueprintIcon icon={Ruler} size="xs" />
                <span>
                  {isZh ? `当前焦点节点：${activeCallout}` : `ACTIVE CALLOUT: ${activeCallout}`}
                </span>
              </span>
            </div>

            {/* Interactive SVG Architectural Drawing */}
            <BlueprintFloorplanSvg
              view={view}
              layers={resolvedLayers}
              unit="mm"
              activeCallout={activeCallout}
              onSelectCallout={setActiveCallout}
              className="mb-4"
            />

            {/* Bottom Sheet Row: Dimension Summary Left + Authentic Bottom-Right Engineering Title Block */}
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12 lg:items-end">
              <div className="min-w-0 space-y-3 lg:col-span-6">
                <BlueprintDimensionLine
                  measurement="12800 mm"
                  label={isZh ? "建筑总面宽 A–D" : "OVERALL SPAN A–D"}
                  tone="cyan"
                />
                <BlueprintDimensionLine
                  measurement="1240 mm"
                  label={isZh ? "通道净宽 D-02" : "PORTAL CLEARANCE D-02"}
                  tone="amber"
                />
                <div className="grid grid-cols-3 gap-2 pt-1">
                  {[
                    { k: isZh ? "净高" : "CLEAR HT", v: "3600 mm" },
                    { k: isZh ? "屋脊标高" : "RIDGE", v: "+5.800 m" },
                    { k: isZh ? "抗震等级" : "SEISMIC", v: "GRADE II" },
                  ].map((stat) => (
                    <div
                      key={stat.k}
                      style={{
                        borderColor: "var(--bpt-rule)",
                        backgroundColor: "var(--bpt-bg-surface)",
                      }}
                      className="min-w-0 border px-2.5 py-2"
                    >
                      <div className="bpt-mono text-[9px] uppercase text-[var(--bpt-ink-muted)]">
                        {stat.k}
                      </div>
                      <div className="bpt-mono mt-0.5 text-xs font-bold text-[var(--bpt-ink)]">
                        {stat.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom-Right Structured Engineering Title Block */}
              <div className="min-w-0 lg:col-span-6">
                <BlueprintTitleBlock
                  firm="VEKTOR DRAFTING ATELIER"
                  firmZh="维工制图所 · 建筑与结构"
                  project="PAVILION K-04 STUDIO"
                  sheetCode={view === "plan" ? "A-101" : "E-401"}
                  scale="1:50"
                  revision="REV C"
                  unit="mm"
                  drawnBy="L. CHEN · VKT-PE-056"
                  date="2026-11-23"
                  locale={locale}
                />
              </div>
            </div>
          </BlueprintSheetFrame>
        </section>

        {/* ================================================================
         * 3. Four Structural & MEP Specification Plates
         * ================================================================ */}
        <section className="mb-14">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh
                  ? "TECHNICAL SPECIFICATION · 四大专业构造节点"
                  : "TECHNICAL SPECIFICATION · CORE DISCIPLINES"}
              </span>
              <h2 className="bpt-display mt-1 text-2xl font-bold text-[var(--bpt-ink)] sm:text-3xl">
                {isZh
                  ? "建筑、结构、机电与详图协同标准"
                  : "Architectural, Structural, MEP & Detail Standards"}
              </h2>
            </div>
            <BlueprintBadge tone="muted">
              <BlueprintIcon icon={Layers} size="xs" />
              <span>ISO 128 PEN WEIGHTS</span>
            </BlueprintBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {DISCIPLINE_PLATES.map((plate) => (
              <article
                key={plate.code}
                style={{
                  borderColor: "var(--bpt-rule-strong)",
                  backgroundColor: "var(--bpt-bg-surface)",
                }}
                className="flex min-w-0 flex-col border p-4"
              >
                <div className="mb-3 flex items-center justify-between gap-2">
                  <span className="bpt-mono inline-flex items-center gap-1.5 text-xs font-bold text-[var(--bpt-cyan-text)]">
                    <BlueprintIcon icon={plate.icon} size="xs" />
                    <span>{plate.code}</span>
                  </span>
                  <BlueprintBadge tone="amber">{plate.revision}</BlueprintBadge>
                </div>

                <div
                  style={{
                    borderColor: "var(--bpt-rule)",
                    backgroundColor: "var(--bpt-bg-plate)",
                  }}
                  className="bpt-grid-dense mb-3 border px-3 py-2.5"
                >
                  <BlueprintDimensionLine measurement={plate.span} tone="cyan" />
                </div>

                <h3 className="text-sm font-bold text-[var(--bpt-ink)]">
                  {isZh ? plate.title.zh : plate.title.en}
                </h3>
                <p className="mt-1.5 flex-1 text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                  {isZh ? plate.spec.zh : plate.spec.en}
                </p>

                <div
                  style={{ borderColor: "var(--bpt-rule)" }}
                  className="bpt-mono mt-3 border-t pt-2 text-[10px] text-[var(--bpt-ink-muted)]"
                >
                  {plate.datum}
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ================================================================
         * 4. Construction Blueprint Issuance Queue
         * ================================================================ */}
        <section
          style={{
            borderColor: "var(--bpt-rule-strong)",
            backgroundColor: "var(--bpt-bg-surface)",
          }}
          className="border-2 p-5 sm:p-7"
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div className="min-w-0">
              <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh
                  ? "PLOTTER RELEASE QUEUE · 蓝图签发排程"
                  : "PLOTTER RELEASE QUEUE · SHEET ISSUANCE"}
              </span>
              <h2 className="bpt-display mt-1 text-2xl font-bold text-[var(--bpt-ink)]">
                {isZh
                  ? "本期施工蓝图签章与晒图批次"
                  : "Current Revision Stamp & Cyanotype Plot Batches"}
              </h2>
            </div>
            <span className="bpt-mono inline-flex items-center gap-1.5 text-xs text-[var(--bpt-ink-muted)]">
              <BlueprintIcon icon={Stamp} size="xs" className="text-[var(--bpt-cyan-text)]" />
              <span>{isZh ? "核准印章：VKT-PE-056" : "STAMP AUTHORITY: VKT-PE-056"}</span>
            </span>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {ISSUANCE_MILESTONES.map((pkg) => {
              const queued = queuedPackages.includes(pkg.id);
              return (
                <div
                  key={pkg.id}
                  style={{
                    borderColor: queued ? "var(--bpt-cyan)" : "var(--bpt-rule)",
                    backgroundColor: "var(--bpt-bg-elevated)",
                  }}
                  className="flex min-w-0 flex-col justify-between gap-4 border p-4 sm:flex-row sm:items-center"
                >
                  <div className="min-w-0">
                    <div className="mb-1 flex flex-wrap items-center gap-2">
                      <BlueprintBadge tone="plate">{pkg.code}</BlueprintBadge>
                      <span className="bpt-mono text-[10px] text-[var(--bpt-amber-text)]">
                        {pkg.date}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-sm font-bold text-[var(--bpt-ink)]">
                      {isZh ? pkg.title.zh : pkg.title.en}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--bpt-ink-muted)]">
                      {isZh ? pkg.meta.zh : pkg.meta.en}
                    </p>
                  </div>

                  <div className="shrink-0">
                    <BlueprintButton
                      size="sm"
                      variant={queued ? "solid" : "cyan"}
                      onClick={() => togglePackage(pkg.id)}
                    >
                      <BlueprintIcon icon={queued ? Check : ArrowUpRight} size="xs" />
                      <span>
                        {queued
                          ? isZh
                            ? "已列入出图"
                            : "Queued for Plot"
                          : isZh
                            ? "加入晒图批次"
                            : "Queue Batch"}
                      </span>
                    </BlueprintButton>
                  </div>
                </div>
              );
            })}
          </div>

          <div
            style={{ borderColor: "var(--bpt-rule)" }}
            className="bpt-mono mt-5 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[10px] text-[var(--bpt-ink-muted)]"
          >
            <span className="inline-flex items-center gap-1.5">
              <BlueprintIcon icon={FileCheck2} size="xs" className="text-[var(--bpt-cyan-text)]" />
              <span>
                {isZh
                  ? `已选出图包：${queuedPackages.length} / ${ISSUANCE_MILESTONES.length} · 介质：ISO A1 重氮 / 青晒`
                  : `QUEUED PACKAGES: ${queuedPackages.length} / ${ISSUANCE_MILESTONES.length} · MEDIA: ISO A1 CYANOTYPE / DIAZO`}
              </span>
            </span>
            <span>VEKTOR DRAFTING ATELIER · REV C</span>
          </div>
        </section>
      </div>
    </div>
  );
}
