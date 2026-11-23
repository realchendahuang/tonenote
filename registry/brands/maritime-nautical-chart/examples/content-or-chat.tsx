import { Compass, RotateCcw } from "lucide-react";
import * as React from "react";
import {
  NrtAdmiraltySeal,
  NrtBadge,
  NrtButton,
  NrtChartFrame,
  NrtCompassRose,
  NrtIcon,
  NrtSeaChartPlate,
  NrtSoundingScale,
  NrtSwitch,
} from "../primitives";

type WorkbenchLocale = "zh" | "en";

export default function MaritimeRhumbWorkbench({ locale = "zh" }: { locale?: WorkbenchLocale }) {
  const isZh = locale === "zh";
  const [heading, setHeading] = React.useState(248);
  const [tideHeight, setTideHeight] = React.useState(1.6);
  const [vesselDraft, setVesselDraft] = React.useState(6.2);
  const [unit, setUnit] = React.useState<"metres" | "fathoms">("metres");
  const [showRhumb, setShowRhumb] = React.useState(true);
  const [showLightSector, setShowLightSector] = React.useState(true);

  const chartedShoalM = 6.4;
  const totalWaterM = chartedShoalM + tideHeight;
  const ukcM = totalWaterM - vesselDraft;
  const magneticHeading = (heading + 3 + 360) % 360;
  const inSafeSector = heading >= 210 && heading <= 290;
  const clearanceSafe = ukcM >= 1.5;

  const fmtVal = (m: number) =>
    unit === "metres" ? `${m.toFixed(1)} m` : `${(m / 1.8288).toFixed(2)} fm`;

  return (
    <div className="nrt-root nrt-rhumb-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="nrt-neatline flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <NrtAdmiraltySeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="nrt-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--nrt-navy-text)] uppercase">
                BRIDGE PILOTAGE BENCH · RHUMB &amp; TIDAL CALCULATOR
              </div>
              <h1 className="nrt-serif text-lg font-bold text-[var(--nrt-ink)] sm:text-xl">
                {isZh ? "恒向线航向与潮汐水深标绘台" : "Rhumb-Line Bearing & Tidal Workbench"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <NrtBadge tone={clearanceSafe ? "kelp" : "signal"}>
              {clearanceSafe
                ? isZh
                  ? `富裕水深安全 (${fmtVal(ukcM)})`
                  : `UKC SAFE (${fmtVal(ukcM)})`
                : isZh
                  ? `浅滩预警 (${fmtVal(ukcM)})`
                  : `SHOAL WARNING (${fmtVal(ukcM)})`}
            </NrtBadge>
            <NrtBadge tone={inSafeSector ? "navy" : "brass"}>
              {inSafeSector
                ? isZh
                  ? "白光主扇区内"
                  : "IN WHITE SECTOR"
                : isZh
                  ? "偏离推荐扇区"
                  : "OFF SECTOR"}
            </NrtBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Interactive Navigation Controls */}
          <NrtChartFrame
            chartNo="PILOTAGE CONTROLS · PARALLEL RULER"
            coords="VAR 3.2°W"
            band="surface"
            title={isZh ? "航向罗盘与潮汐水深调节" : "Course Heading & Tidal Controls"}
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Heading Dial */}
              <div>
                <div className="nrt-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--nrt-ink-secondary)]">
                  <span>{isZh ? "真航向角 (TRUE BEARING)" : "TRUE HEADING (°T)"}</span>
                  <span className="text-[var(--nrt-navy-text)]">
                    {String(heading).padStart(3, "0")}°T /{" "}
                    {String(magneticHeading).padStart(3, "0")}°M
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={359}
                  step={1}
                  value={heading}
                  onChange={(e) => setHeading(Number(e.target.value))}
                  aria-label={isZh ? "调节真航向角" : "Adjust true heading degrees"}
                  className="w-full accent-[var(--nrt-navy)]"
                />
              </div>

              {/* Tidal Height Slider */}
              <div>
                <div className="nrt-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--nrt-ink-secondary)]">
                  <span>{isZh ? "实时潮高（相对 LAT 基准）" : "TIDAL HEIGHT (ABOVE LAT)"}</span>
                  <span className="text-[var(--nrt-navy-text)]">
                    {tideHeight >= 0 ? `+${tideHeight.toFixed(1)}` : tideHeight.toFixed(1)} m
                  </span>
                </div>
                <input
                  type="range"
                  min={-0.8}
                  max={4.2}
                  step={0.2}
                  value={tideHeight}
                  onChange={(e) => setTideHeight(Number(e.target.value))}
                  aria-label={isZh ? "调节天文潮高" : "Adjust tidal height"}
                  className="w-full accent-[var(--nrt-navy)]"
                />
              </div>

              {/* Vessel Draft Slider */}
              <div>
                <div className="nrt-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--nrt-ink-secondary)]">
                  <span>{isZh ? "船舶吃水深度" : "VESSEL DRAFT"}</span>
                  <span className="text-[var(--nrt-brass-text)]">{fmtVal(vesselDraft)}</span>
                </div>
                <input
                  type="range"
                  min={3.0}
                  max={8.5}
                  step={0.1}
                  value={vesselDraft}
                  onChange={(e) => setVesselDraft(Number(e.target.value))}
                  aria-label={isZh ? "调节船舶吃水" : "Adjust vessel draft"}
                  className="w-full accent-[var(--nrt-signal)]"
                />
              </div>

              {/* Sounding Unit Toggle */}
              <div>
                <div className="nrt-mono mb-2 text-[11px] font-semibold text-[var(--nrt-ink-secondary)] uppercase">
                  {isZh ? "水深测深单位" : "SOUNDING UNITS"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <NrtButton
                    variant={unit === "metres" ? "navy" : "chart"}
                    size="sm"
                    onClick={() => setUnit("metres")}
                  >
                    {isZh ? "公制米 (METRES)" : "METRES (m)"}
                  </NrtButton>
                  <NrtButton
                    variant={unit === "fathoms" ? "navy" : "chart"}
                    size="sm"
                    onClick={() => setUnit("fathoms")}
                  >
                    {isZh ? "英制噚 (FATHOMS)" : "FATHOMS (fm)"}
                  </NrtButton>
                </div>
              </div>

              <div className="space-y-3 border border-[var(--nrt-border)] bg-[var(--nrt-bg-surface)] p-3.5">
                <NrtSwitch
                  checked={showRhumb}
                  onChange={setShowRhumb}
                  label={isZh ? "叠加 16 方位恒向线" : "Overlay 16-Point Rhumb Rays"}
                />
                <NrtSwitch
                  checked={showLightSector}
                  onChange={setShowLightSector}
                  label={isZh ? "显示灯塔朱红光扇" : "Display Lighthouse Crimson Sector"}
                />
              </div>
            </div>
          </NrtChartFrame>

          {/* Right: Live Plotting Sheet & Telemetry Readout */}
          <NrtChartFrame
            chartNo="LIVE PLOTTING SHEET · BA 417"
            coords={`HDG ${String(heading).padStart(3, "0")}°T · TIDE ${tideHeight >= 0 ? "+" : ""}${tideHeight.toFixed(1)}M`}
            band="shoal"
            minuteCollar
            className="lg:col-span-7"
          >
            <NrtSeaChartPlate
              plate="strait-soundings"
              showRhumb={showRhumb}
              showLightSector={showLightSector}
              tideOffset={tideHeight}
              unit={unit}
              heading={heading}
              className="h-60 w-full"
            />

            <div className="mt-5 grid grid-cols-1 items-center gap-4 border-t border-[var(--nrt-border)] pt-4 sm:grid-cols-12">
              <div className="flex justify-center sm:col-span-4">
                <NrtCompassRose heading={heading} variation={-3.2} size={116} />
              </div>

              <div className="grid grid-cols-2 gap-3 sm:col-span-8">
                <div className="nrt-recess border border-[var(--nrt-border)] p-3">
                  <div className="nrt-mono text-[10px] text-[var(--nrt-ink-muted)] uppercase">
                    {isZh ? "实测总水深" : "ACTUAL WATER DEPTH"}
                  </div>
                  <div className="nrt-mono mt-1 text-base font-bold text-[var(--nrt-ink)]">
                    {fmtVal(totalWaterM)}
                  </div>
                </div>
                <div className="nrt-recess border border-[var(--nrt-border)] p-3">
                  <div className="nrt-mono text-[10px] text-[var(--nrt-ink-muted)] uppercase">
                    {isZh ? "龙骨下富裕水深 (UKC)" : "UNDER-KEEL CLEARANCE"}
                  </div>
                  <div
                    className="nrt-mono mt-1 text-base font-bold"
                    style={{
                      color: clearanceSafe ? "var(--nrt-kelp-text)" : "var(--nrt-signal-text)",
                    }}
                  >
                    {fmtVal(ukcM)}
                  </div>
                </div>
                <div className="col-span-2">
                  <NrtSoundingScale scale="1:25,000" unit={unit} />
                </div>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--nrt-border)] pt-3">
              <span className="nrt-mono text-[11px] text-[var(--nrt-ink-muted)]">
                {isZh
                  ? "安全航道推荐恒向角：210°T – 290°T · 最低富裕水深 1.5m"
                  : "RECOMMENDED FAIRWAY SECTOR: 210°T–290°T · MIN UKC 1.5m"}
              </span>
              <div className="flex flex-wrap gap-2">
                <NrtButton
                  variant="chart"
                  size="sm"
                  onClick={() => {
                    setHeading(248);
                    setTideHeight(1.6);
                    setVesselDraft(6.2);
                    setUnit("metres");
                  }}
                >
                  <NrtIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位标准潮位" : "Reset Datum"}</span>
                </NrtButton>
                <NrtButton variant="navy" size="sm" onClick={() => setHeading(248)}>
                  <NrtIcon icon={Compass} size="xs" />
                  <span>{isZh ? "对准主航道 248°T" : "Align 248°T Fairway"}</span>
                </NrtButton>
              </div>
            </div>
          </NrtChartFrame>
        </div>
      </div>
    </div>
  );
}
