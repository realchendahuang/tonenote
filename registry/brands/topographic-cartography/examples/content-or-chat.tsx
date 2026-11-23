import { Compass, Layers, Mountain, RotateCcw, SlidersHorizontal } from "lucide-react";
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
  TpoSwitch,
  type TpoPlateId,
} from "../primitives";

type WorkbenchLocale = "zh" | "en";

const PLATES: { id: TpoPlateId; zh: string; en: string; summitM: number; baseM: number }[] = [
  { id: "alpine-massif", zh: "阿莱奇主峰", en: "Alpine Massif", summitM: 3463, baseM: 1240 },
  { id: "glacial-cirque", zh: "高海拔冰斗湖", en: "Glacial Cirque", summitM: 3118, baseM: 1780 },
  { id: "col-traverse", zh: "双峰鞍部垭口", en: "Saddle Col", summitM: 2894, baseM: 1420 },
  { id: "ridge-profile", zh: "刃脊纵剖面", en: "Ridge Profile", summitM: 3612, baseM: 1180 },
];

export default function TopographicElevationStudio({
  locale = "zh",
}: {
  locale?: WorkbenchLocale;
}) {
  const isZh = locale === "zh";
  const [plateId, setPlateId] = React.useState<TpoPlateId>("alpine-massif");
  const [contourInterval, setContourInterval] = React.useState<10 | 20 | 50>(20);
  const [snowline, setSnowline] = React.useState(2650);
  const [declination, setDeclination] = React.useState(3.4);
  const [showHydro, setShowHydro] = React.useState(true);
  const [showGraticule, setShowGraticule] = React.useState(true);

  const activePlate = PLATES.find((p) => p.id === plateId) ?? PLATES[0];
  const reliefSpan = activePlate.summitM - activePlate.baseM;
  const contourCount = Math.round(reliefSpan / contourInterval);
  const slopePct = Math.round((reliefSpan / 4800) * 100);
  const glacialCoverPct = Math.max(
    6,
    Math.min(72, Math.round(((activePlate.summitM - snowline) / reliefSpan) * 100))
  );

  const resetStudio = () => {
    setPlateId("alpine-massif");
    setContourInterval(20);
    setSnowline(2650);
    setDeclination(3.4);
    setShowHydro(true);
    setShowGraticule(true);
  };

  return (
    <div
      className={`tpo-root min-h-full w-full overflow-x-hidden ${showGraticule ? "tpo-graticule-bg" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="tpo-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <TpoSurveyMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="tpo-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--tpo-sepia-text)] uppercase">
                {isZh
                  ? "交互式等高距与高程分层设色工作台"
                  : "INTERACTIVE HYPSOMETRIC RELIEF WORKBENCH"}
              </div>
              <h1 className="tpo-serif text-2xl font-bold text-[var(--tpo-ink)]">
                {isZh ? "等高线高程与雪线测绘台" : "Contour Interval & Snowline Studio"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <TpoBadge tone="sepia">CI {contourInterval}M</TpoBadge>
            <TpoBadge tone="hydro">{isZh ? `雪线 ${snowline}m` : `SNOW ${snowline}M`}</TpoBadge>
            <TpoButton variant="sheet" size="sm" onClick={resetStudio}>
              <TpoIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位参数" : "Reset"}</span>
            </TpoButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Survey Plate Chamber */}
          <TpoMapFrame
            sheetNo={`LIVE PLATE · ${activePlate.id.toUpperCase()}`}
            coords={`▲ ${activePlate.summitM}M · REL ${reliefSpan}M`}
            title={isZh ? activePlate.zh : activePlate.en}
            band="parchment"
            rulerTicks
            className="lg:col-span-7"
          >
            <TpoContourPlate
              plate={plateId}
              contourInterval={contourInterval}
              snowline={snowline}
              showHydro={showHydro}
              showGraticule={showGraticule}
              className="h-60 w-full"
            />

            {/* Derived Geodetic Telemetry Strip */}
            <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "高差振幅" : "RELIEF",
                  value: `${reliefSpan} m`,
                  tone: "text-[var(--tpo-ink)]",
                },
                {
                  label: isZh ? "等高线条数" : "CONTOURS",
                  value: `${contourCount}`,
                  tone: "text-[var(--tpo-sepia-text)]",
                },
                {
                  label: isZh ? "平均坡度" : "SLOPE",
                  value: `${slopePct}%`,
                  tone: "text-[var(--tpo-beacon-text)]",
                },
                {
                  label: isZh ? "冰川覆盖" : "GLACIAL",
                  value: `${glacialCoverPct}%`,
                  tone: "text-[var(--tpo-hydro-text)]",
                },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{ borderColor: "var(--tpo-border)" }}
                  className="tpo-recess border p-2.5"
                >
                  <div className="tpo-mono text-[9.5px] font-semibold tracking-[0.08em] text-[var(--tpo-ink-muted)] uppercase">
                    {m.label}
                  </div>
                  <div className={`tpo-mono mt-1 text-base font-bold ${m.tone}`}>{m.value}</div>
                </div>
              ))}
            </div>

            {/* Live Terrain Cross-Section Sync */}
            <div
              style={{
                borderColor: "var(--tpo-border)",
                backgroundColor: "var(--tpo-bg-surface)",
              }}
              className="mt-4 border p-3"
            >
              <div className="tpo-mono mb-2 flex items-center justify-between text-[10px] font-semibold text-[var(--tpo-ink-muted)]">
                <span>{isZh ? "同步海拔剖面与雪线标高" : "SYNCED CROSS-SECTION & SNOWLINE"}</span>
                <span className="text-[var(--tpo-hydro-text)]">{snowline} m DATUM</span>
              </div>
              <TpoContourPlate
                plate="ridge-profile"
                contourInterval={contourInterval}
                snowline={snowline}
                showHydro={showHydro}
                showGraticule={false}
                className="h-28 w-full"
              />
            </div>
          </TpoMapFrame>

          {/* Right Cartographic Calibration Console */}
          <TpoMapFrame
            sheetNo="CARTOGRAPHIC INSTRUMENTS"
            coords="IMHOF RELIEF CALIBRATION"
            title={isZh ? "制图参数与罗盘校准" : "Relief & Declination Controls"}
            band="surface"
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Plate Switcher */}
              <div className="space-y-2">
                <div className="tpo-mono flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-secondary)] uppercase">
                  <TpoIcon icon={Mountain} size="xs" />
                  <span>{isZh ? "测绘地貌图板" : "Terrain Specimen Plate"}</span>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PLATES.map((p) => (
                    <TpoButton
                      key={p.id}
                      size="sm"
                      variant={plateId === p.id ? "hydro" : "sheet"}
                      onClick={() => setPlateId(p.id)}
                    >
                      {isZh ? p.zh : p.en}
                    </TpoButton>
                  ))}
                </div>
              </div>

              {/* Contour Interval Selector */}
              <div className="space-y-2 border-t border-[var(--tpo-border)] pt-4">
                <div className="tpo-mono flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.1em] text-[var(--tpo-ink-secondary)] uppercase">
                  <TpoIcon icon={Layers} size="xs" />
                  <span>{isZh ? "等高距密度 (CONTOUR INTERVAL)" : "Contour Interval Density"}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {([10, 20, 50] as const).map((ci) => (
                    <TpoButton
                      key={ci}
                      size="sm"
                      variant={contourInterval === ci ? "sepia" : "sheet"}
                      onClick={() => setContourInterval(ci)}
                    >
                      {ci}m
                    </TpoButton>
                  ))}
                </div>
              </div>

              {/* Snowline Altitude Slider */}
              <div className="space-y-2 border-t border-[var(--tpo-border)] pt-4">
                <div className="tpo-mono flex items-center justify-between text-[10.5px] font-semibold">
                  <span className="flex items-center gap-1.5 text-[var(--tpo-ink-secondary)] uppercase">
                    <TpoIcon icon={SlidersHorizontal} size="xs" />
                    <span>{isZh ? "冰川雪线高度" : "Snowline Altitude"}</span>
                  </span>
                  <span className="text-[var(--tpo-hydro-text)]">{snowline} m</span>
                </div>
                <input
                  type="range"
                  min={1800}
                  max={3400}
                  step={50}
                  value={snowline}
                  onChange={(e) => setSnowline(Number(e.target.value))}
                  aria-label={isZh ? "雪线海拔滑块" : "Snowline altitude slider"}
                  className="w-full cursor-pointer accent-[var(--tpo-hydro)]"
                />
                <div className="tpo-mono flex justify-between text-[9.5px] text-[var(--tpo-ink-muted)]">
                  <span>1,800m</span>
                  <span>2,600m</span>
                  <span>3,400m</span>
                </div>
              </div>

              {/* Magnetic Declination + Live Compass */}
              <div className="flex items-center justify-between gap-4 border-t border-[var(--tpo-border)] pt-4">
                <div className="min-w-0 flex-1 space-y-2">
                  <div className="tpo-mono flex items-center justify-between text-[10.5px] font-semibold">
                    <span className="flex items-center gap-1.5 text-[var(--tpo-ink-secondary)] uppercase">
                      <TpoIcon icon={Compass} size="xs" />
                      <span>{isZh ? "磁偏角" : "Declination"}</span>
                    </span>
                    <span className="text-[var(--tpo-beacon-text)]">
                      {declination >= 0
                        ? `+${declination.toFixed(1)}°E`
                        : `${declination.toFixed(1)}°W`}
                    </span>
                  </div>
                  <input
                    type="range"
                    min={-12}
                    max={12}
                    step={0.2}
                    value={declination}
                    onChange={(e) => setDeclination(Number(e.target.value))}
                    aria-label={isZh ? "磁偏角调整" : "Magnetic declination"}
                    className="w-full cursor-pointer accent-[var(--tpo-beacon)]"
                  />
                </div>
                <TpoCompassRose declination={declination} size={66} />
              </div>

              {/* Overlay Switches */}
              <div className="space-y-3 border-t border-[var(--tpo-border)] pt-4">
                <TpoSwitch
                  checked={showHydro}
                  onChange={setShowHydro}
                  label={isZh ? "高山水系与冰川湖图层" : "Alpine Hydrography Layer"}
                />
                <TpoSwitch
                  checked={showGraticule}
                  onChange={setShowGraticule}
                  label={isZh ? "经纬图廓十字格网" : "Lat/Lon Coordinate Graticule"}
                />
              </div>

              <div className="border-t border-[var(--tpo-border)] pt-3">
                <TpoScaleBar
                  scaleLabel={
                    contourInterval === 10
                      ? "1:10,000"
                      : contourInterval === 20
                        ? "1:25,000"
                        : "1:50,000"
                  }
                />
              </div>
            </div>
          </TpoMapFrame>
        </div>
      </div>
    </div>
  );
}
