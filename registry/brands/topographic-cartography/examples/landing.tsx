import { ArrowRight, Compass, Layers, Map as MapIcon, Mountain, Waves } from "lucide-react";
import * as React from "react";
import {
  TpoBadge,
  TpoButton,
  TpoCompassRose,
  TpoContourPlate,
  TpoIcon,
  TpoMapFrame,
  TpoScaleBar,
  TpoSurveyMark,
  type TpoPlateId,
} from "../primitives";

type LandingLocale = "zh" | "en";

interface SurveySheet {
  id: string;
  quad: string;
  coords: string;
  peak: string;
  scale: string;
  declination: number;
  plate: TpoPlateId;
  band: "parchment" | "lowland" | "alpine";
  title: { zh: string; en: string };
  river: { zh: string; en: string };
  summary: { zh: string; en: string };
}

const SHEETS: SurveySheet[] = [
  {
    id: "aletsch",
    quad: "QUAD 1249 · SHEET A-04",
    coords: "46°32'18\"N 07°59'04\"E",
    peak: "▲ 3,463 m",
    scale: "1:25,000",
    declination: 3.4,
    plate: "alpine-massif",
    band: "parchment",
    title: {
      zh: "阿莱奇山脊与上游冰川图幅",
      en: "Aletsch Ridge & Upper Glacier Quadrangle",
    },
    river: {
      zh: "罗讷冰融支流 · 20m 等高距",
      en: "Upper Rhône Meltwater · 20m Contour Interval",
    },
    summary: {
      zh: "采用爱德华·伊姆霍夫分层设色法：低海拔鼠尾草绿平稳过渡至羊皮纸山脊与冰川蓝槽，清晰呈现陡峭刃脊与百米计曲线。",
      en: "Drafted under Imhof hypsometric relief principles: cool sage lowlands ascend smoothly to warm parchment ridges and glacial hydrography.",
    },
  },
  {
    id: "cirque",
    quad: "QUAD 1252 · SHEET B-11",
    coords: "46°21'44\"N 07°41'29\"E",
    peak: "▲ 3,118 m",
    scale: "1:25,000",
    declination: 2.8,
    plate: "glacial-cirque",
    band: "alpine",
    title: {
      zh: "高海拔冰斗湖与终碛脊实测图",
      en: "High-Altitude Glacial Cirque & Moraine Sheet",
    },
    river: {
      zh: "冰碛溢流溪谷 · 高山水系蓝精绘",
      en: "Moraine Outflow Creek · Alpine Hydrography Blue",
    },
    summary: {
      zh: "围绕闭合冰斗湖泊布置同心双级等高线，冰面水域采用高山水系蓝（#1C5D8C）实线勾勒，精确记录冰川退缩线与三角水准点。",
      en: "Concentric index and intermediate contours wrap a recessed tarn lake, etched in crisp alpine blue hydrography with verified trig benchmarks.",
    },
  },
  {
    id: "col",
    quad: "QUAD 1264 · SHEET C-07",
    coords: "46°14'09\"N 08°12'51\"E",
    peak: "▲ 2,894 m",
    scale: "1:50,000",
    declination: 4.1,
    plate: "col-traverse",
    band: "lowland",
    title: {
      zh: "双峰垭口穿越与林线等高图幅",
      en: "Twin-Peak Saddle Col & Timberline Survey",
    },
    river: {
      zh: "南坡集水沟谷 · 鞍部 2,480 m",
      en: "South-Face Catchment · Saddle Pass 2,480 m",
    },
    summary: {
      zh: "面向野外测绘队与高山科考设计的双峰鞍部图幅，以朱红虚线标定安全等高穿越路线，并在图廓边栏锁定磁偏角与公制比例尺。",
      en: "Engineered for alpine field survey parties: beacon-red traverse bearings thread cleanly through the 2,480m saddle with calibrated magnetic declination.",
    },
  },
];

export default function TopographicLanding({ locale = "zh" }: { locale?: LandingLocale }) {
  const isZh = locale === "zh";
  const [activeId, setActiveId] = React.useState(SHEETS[0].id);
  const [showGraticule, setShowGraticule] = React.useState(true);
  const [showHydro, setShowHydro] = React.useState(true);

  const active = SHEETS.find((s) => s.id === activeId) ?? SHEETS[0];

  const tenets = [
    {
      code: "01 · HYPSOMETRIC",
      icon: Layers,
      title: isZh ? "温和的高程分层设色" : "Subtle Hypsometric Elevation Tints",
      body: isZh
        ? "遵循伊姆霍夫设色法则，让低地鼠尾草绿、暖羊皮纸与冰川浅蓝轻声托底，确保等高线与水准标注始终清晰锐利。"
        : "Low-chroma valley sage, warm parchment ridges, and pale glacier blue whisper altitude so contours and benchmarks stay unmistakably sharp.",
    },
    {
      code: "02 · CONTOURS",
      icon: Mountain,
      title: isZh ? "双级等高线雕版精度" : "Dual-Weight Engraved Contours",
      body: isZh
        ? "每五条等高线加粗为一条百米计曲线并嵌印高程数字，搭配 1.5px 铜版图标与等宽坐标，告别杂乱无序的雷达霓虹。"
        : "Every fifth contour thickens into a labeled index contour paired with 1.5px copperplate symbols and tabular DMS coordinates.",
    },
    {
      code: "03 · HYDROGRAPHY",
      icon: Waves,
      title: isZh ? "高山水系蓝与夜间测绘" : "Alpine Hydrography & Night-Survey",
      body: isZh
        ? "日间以棉质图幅与高山水系蓝再现 Swisstopo/USGS 典范，夜间无缝切换至深岩板战术测绘模式，全量保持 AA 级易读性。"
        : "Pairs daylight cotton-rag sheets and alpine blue water lines with a calibrated night-survey slate mode passing full WCAG 2.1 AA contrast.",
    },
  ];

  const editions = [
    {
      code: "MTB-2026-Q1",
      scale: "1:25,000",
      zh: "中央阿尔卑斯冰川退缩复测版（24 幅连拼）",
      en: "Central Alpine Glacier Recession Resurvey (24-Sheet Folio)",
      status: isZh ? "已校核" : "VERIFIED",
      tone: "pine" as const,
    },
    {
      code: "MTB-2026-Q2",
      scale: "1:10,000",
      zh: "高海拔山脊滑坡监测与精密三角点网",
      en: "High-Ridge Geodetic Trig Network & Slope Monitoring",
      status: isZh ? "印前审校" : "PROOFING",
      tone: "sepia" as const,
    },
    {
      code: "MTB-2026-Q3",
      scale: "1:50,000",
      zh: "夜间科考战术等高线图集（夜视低眩光印制）",
      en: "Nocturnal Field Survey Tactical Contour Atlas",
      status: isZh ? "开放订阅" : "OPEN EDITION",
      tone: "hydro" as const,
    },
  ];

  return (
    <div
      className={`tpo-root min-h-full w-full overflow-x-hidden ${showGraticule ? "tpo-graticule-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        {/* Top Coordinate Collar Header */}
        <header className="tpo-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TpoSurveyMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tpo-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--tpo-sepia-text)] uppercase">
                MERIDIAN TOPOGRAPHIC BUREAU · MTB-47
              </div>
              <div className="tpo-serif text-lg font-bold text-[var(--tpo-ink)]">
                {isZh ? "子午线地形测绘总图院" : "Meridian Topographic Atlas"}
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TpoButton variant="sheet" size="sm" onClick={() => setShowGraticule((v) => !v)}>
              <TpoIcon icon={MapIcon} size="xs" />
              <span>
                {showGraticule
                  ? isZh
                    ? "经纬网：开"
                    : "Graticule: ON"
                  : isZh
                    ? "经纬网：关"
                    : "Graticule: OFF"}
              </span>
            </TpoButton>
            <TpoButton variant="sheet" size="sm" onClick={() => setShowHydro((v) => !v)}>
              <TpoIcon icon={Waves} size="xs" />
              <span>
                {showHydro
                  ? isZh
                    ? "水系蓝：开"
                    : "Hydro: ON"
                  : isZh
                    ? "水系蓝：关"
                    : "Hydro: OFF"}
              </span>
            </TpoButton>
            <TpoBadge tone="hydro">WGS 84</TpoBadge>
          </div>
        </header>

        {/* Hero Quadrangle Plate Showcase */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <TpoMapFrame
            sheetNo={active.quad}
            coords={active.coords}
            title={
              isZh ? "山川起伏皆有度，等高墨线见乾坤" : "Measured Relief in Engraved Contour & Tint"
            }
            band={active.band}
            rulerTicks
            className="lg:col-span-7"
          >
            <p className="text-sm leading-relaxed text-[var(--tpo-ink-secondary)]">
              {isZh
                ? "承袭 USGS 七点五分标准图幅与瑞士 swisstopo 爱德华·伊姆霍夫地形表现法：以低饱和分层设色托起山地立体感，用锐利的双级棕褐等高线、高山水系蓝与等宽经纬图廓构建科学级数字测绘界面。"
                : "Rooted in USGS 7.5-minute quadrangle standards and Swiss alpine cartography: restrained hypsometric tints, dual-weight sepia contours, alpine blue hydrography, and tabular lat/lon neatlines."}
            </p>

            {/* Quadrangle Selector Tabs */}
            <div className="mt-5 flex flex-wrap gap-2">
              {SHEETS.map((sheet) => {
                const selected = sheet.id === active.id;
                return (
                  <TpoButton
                    key={sheet.id}
                    variant={selected ? "hydro" : "sheet"}
                    size="sm"
                    onClick={() => setActiveId(sheet.id)}
                  >
                    <span>{sheet.quad.split("·")[0].trim()}</span>
                    <span className="tpo-mono opacity-85">{sheet.peak}</span>
                  </TpoButton>
                );
              })}
            </div>

            {/* Active Plate Details */}
            <div
              style={{
                borderColor: "var(--tpo-border)",
                backgroundColor: "var(--tpo-bg-surface)",
              }}
              className="tpo-plate-reveal mt-5 border p-4"
              key={active.id}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="tpo-serif text-lg font-bold text-[var(--tpo-ink)]">
                  {isZh ? active.title.zh : active.title.en}
                </h2>
                <TpoBadge tone="beacon">{active.peak}</TpoBadge>
              </div>
              <p className="tpo-serif mt-1 text-sm italic text-[var(--tpo-hydro-text)]">
                {isZh ? active.river.zh : active.river.en}
              </p>
              <p className="mt-2 text-xs leading-relaxed text-[var(--tpo-ink-secondary)] sm:text-sm">
                {isZh ? active.summary.zh : active.summary.en}
              </p>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--tpo-border)] pt-4">
              <div className="min-w-0 flex-1">
                <TpoScaleBar scaleLabel={active.scale} />
              </div>
              <TpoButton variant="ink" size="md">
                <span>{isZh ? "调阅完整图幅档案" : "Open Quadrangle Folio"}</span>
                <TpoIcon icon={ArrowRight} size="sm" />
              </TpoButton>
            </div>
          </TpoMapFrame>

          {/* Right Live Topographic Plate + Compass Collar */}
          <TpoMapFrame
            sheetNo={`PLATE PREVIEW · ${active.scale}`}
            coords={`MAG +${active.declination}° E`}
            title={isZh ? active.title.zh : active.title.en}
            band="surface"
            className="lg:col-span-5"
          >
            <TpoContourPlate
              plate={active.plate}
              contourInterval={20}
              showHydro={showHydro}
              showGraticule={showGraticule}
              className="h-52 w-full"
            />
            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tpo-border)] pt-4">
              <div className="min-w-0 flex-1 space-y-2">
                <div className="tpo-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--tpo-ink-muted)] uppercase">
                  {isZh ? "分层设色图例 (HYPSOMETRIC)" : "HYPSOMETRIC LEGEND"}
                </div>
                <div className="tpo-hypsometric-bar h-3 w-full border border-[var(--tpo-border-strong)]" />
                <div className="tpo-mono flex justify-between text-[9.5px] text-[var(--tpo-ink-muted)]">
                  <span>400m</span>
                  <span>1,600m</span>
                  <span>2,800m</span>
                  <span>3,600m+</span>
                </div>
              </div>
              <TpoCompassRose declination={active.declination} size={68} />
            </div>
          </TpoMapFrame>
        </div>

        {/* Three Cartographic Tenets */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {tenets.map((item) => (
            <TpoMapFrame key={item.code} sheetNo={item.code} band="parchment">
              <div className="flex items-center gap-2.5 text-[var(--tpo-hydro-text)]">
                <TpoIcon icon={item.icon} size="md" />
                <h3 className="tpo-serif text-base font-bold text-[var(--tpo-ink)]">
                  {item.title}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-relaxed text-[var(--tpo-ink-secondary)] sm:text-sm">
                {item.body}
              </p>
            </TpoMapFrame>
          ))}
        </div>

        {/* Survey Publication Schedule */}
        <TpoMapFrame
          sheetNo="PUBLICATION LEDGER · 2026"
          coords="MERIDIAN ARCHIVE"
          title={isZh ? "本年度地形图幅出版计划" : "Annual Quadrangle Release Schedule"}
          band="lowland"
        >
          <div className="divide-y divide-[var(--tpo-border)]">
            {editions.map((ed) => (
              <div
                key={ed.code}
                className="flex flex-wrap items-center justify-between gap-3 py-3 first:pt-0 last:pb-0"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="tpo-mono flex flex-wrap items-center gap-2 text-[10.5px] font-semibold text-[var(--tpo-ink-muted)]">
                    <span>{ed.code}</span>
                    <span>·</span>
                    <span className="text-[var(--tpo-sepia-text)]">RF {ed.scale}</span>
                  </div>
                  <div className="text-sm font-semibold text-[var(--tpo-ink)]">
                    {isZh ? ed.zh : ed.en}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <TpoBadge tone={ed.tone}>{ed.status}</TpoBadge>
                  <TpoIcon icon={Compass} size="sm" className="text-[var(--tpo-ink-muted)]" />
                </div>
              </div>
            ))}
          </div>
        </TpoMapFrame>
      </div>
    </div>
  );
}
