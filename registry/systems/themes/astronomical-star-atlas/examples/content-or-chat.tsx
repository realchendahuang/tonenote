import { Orbit, RotateCcw } from "lucide-react";
import * as React from "react";
import {
  CelAstrolabeDial,
  CelAstrolabeSeal,
  CelAtlasFrame,
  CelBadge,
  CelButton,
  CelIcon,
  CelMagnitudeScale,
  CelStarPlate,
  CelSwitch,
  type CelStarPlateId,
} from "../primitives";

type WorkbenchLocale = "zh" | "en";

export default function AstronomicalPlanisphereWorkbench({
  locale = "zh",
}: {
  locale?: WorkbenchLocale;
}) {
  const isZh = locale === "zh";
  const [plate, setPlate] = React.useState<CelStarPlateId>("orion-folio");
  const [siderealHour, setSiderealHour] = React.useState(6);
  const [maxMagnitude, setMaxMagnitude] = React.useState(4.5);
  const [showEcliptic, setShowEcliptic] = React.useState(true);
  const [showAsterism, setShowAsterism] = React.useState(true);

  const skyCondition =
    maxMagnitude >= 5.5
      ? isZh
        ? "高山暗夜极清（可达 6 等微星）"
        : "Pristine Alpine Zenith (Mag VI)"
      : maxMagnitude >= 3.5
        ? isZh
          ? "天文台穹顶标准视宁度（Mag IV）"
          : "Observatory Dome Standard (Mag IV)"
        : isZh
          ? "暮光亮星初现（仅 1–2 等主星）"
          : "Twilight Brightest Beacons (Mag I–II)";

  return (
    <div className="cel-root cel-graticule-bg min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header className="cel-folio flex flex-wrap items-center justify-between gap-4 p-4 sm:p-5">
          <div className="flex min-w-0 items-center gap-3">
            <CelAstrolabeSeal className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="cel-mono text-[10px] font-semibold tracking-[0.14em] text-[var(--cel-gold-text)] uppercase">
                PLANISPHERE BENCH · SIDEREAL &amp; MAGNITUDE CALIBRATION
              </div>
              <h1 className="cel-display text-lg font-bold text-[var(--cel-ink)] sm:text-xl">
                {isZh ? "黄铜星盘恒星时与极限星等工作台" : "Planisphere & Star-Magnitude Workbench"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <CelBadge tone="gold">LST {String(siderealHour).padStart(2, "0")}h 00m</CelBadge>
            <CelBadge tone="indigo">LIM MAG {maxMagnitude.toFixed(1)}</CelBadge>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Brass Astrolabe & Magnitude Controls */}
          <CelAtlasFrame
            plateNo="ASTROLABE CONTROLS · RETE & LIMB"
            coords="OBLIQUITY 23.5°"
            band="surface"
            title={isZh ? "旋转恒星时与调节极限星等" : "Dial Sidereal Time & Magnitude"}
            className="lg:col-span-5"
          >
            <div className="space-y-5">
              {/* Plate Switcher */}
              <div>
                <div className="cel-mono mb-2 text-[11px] font-semibold text-[var(--cel-ink-secondary)] uppercase">
                  {isZh ? "选择铜版星座图幅" : "SELECT CONSTELLATION FOLIO"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {(
                    [
                      { id: "orion-folio", zh: "猎户座", en: "ORIONIS" },
                      { id: "ursa-major-borealis", zh: "大熊座", en: "URSA MAJOR" },
                      { id: "cygnus-milky-way", zh: "天鹅座", en: "CYGNUS" },
                      { id: "cassiopeia-zenith", zh: "仙后座", en: "CASSIOPEIA" },
                    ] as const
                  ).map((item) => (
                    <CelButton
                      key={item.id}
                      variant={plate === item.id ? "gold" : "folio"}
                      size="sm"
                      onClick={() => setPlate(item.id)}
                    >
                      {isZh ? item.zh : item.en}
                    </CelButton>
                  ))}
                </div>
              </div>

              {/* Local Sidereal Time Slider */}
              <div>
                <div className="cel-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--cel-ink-secondary)]">
                  <span>{isZh ? "本地恒星时 (LST)" : "LOCAL SIDEREAL TIME"}</span>
                  <span className="text-[var(--cel-gold-text)]">
                    {String(siderealHour).padStart(2, "0")}h 00m ({siderealHour * 15}°)
                  </span>
                </div>
                <input
                  type="range"
                  min={0}
                  max={23}
                  step={1}
                  value={siderealHour}
                  onChange={(e) => setSiderealHour(Number(e.target.value))}
                  aria-label={isZh ? "调节本地恒星时" : "Adjust local sidereal time hour"}
                  className="w-full accent-[var(--cel-gold)]"
                />
              </div>

              {/* Limiting Visual Magnitude Slider */}
              <div>
                <div className="cel-mono mb-1.5 flex items-center justify-between text-[11px] font-semibold text-[var(--cel-ink-secondary)]">
                  <span>{isZh ? "极限目视星等 (MAGNITUDO)" : "LIMITING APPARENT MAGNITUDE"}</span>
                  <span className="text-[var(--cel-indigo-text)]">
                    mV &le; {maxMagnitude.toFixed(1)}
                  </span>
                </div>
                <input
                  type="range"
                  min={1.0}
                  max={6.0}
                  step={0.5}
                  value={maxMagnitude}
                  onChange={(e) => setMaxMagnitude(Number(e.target.value))}
                  aria-label={isZh ? "调节极限目视星等" : "Adjust limiting apparent magnitude"}
                  className="w-full accent-[var(--cel-indigo)]"
                />
              </div>

              <div className="space-y-3 border border-[var(--cel-border)] bg-[var(--cel-bg-elevated)] p-3.5">
                <CelSwitch
                  checked={showEcliptic}
                  onChange={setShowEcliptic}
                  label={isZh ? "显示黄道与赤道坐标环" : "Ecliptic & Equatorial Rings"}
                />
                <CelSwitch
                  checked={showAsterism}
                  onChange={setShowAsterism}
                  label={isZh ? "显示古典星官连星金线" : "Constellation Asterism Lines"}
                />
              </div>
            </div>
          </CelAtlasFrame>

          {/* Right: Live Copperplate Star-Field & Astrolabe Telemetry */}
          <CelAtlasFrame
            plateNo="LIVE PLANISPHERE PLATE"
            coords={`LST ${String(siderealHour).padStart(2, "0")}h · MAG ≤ ${maxMagnitude.toFixed(1)}`}
            band="ecliptic"
            className="lg:col-span-7"
          >
            <CelStarPlate
              plate={plate}
              maxMagnitude={maxMagnitude}
              showEcliptic={showEcliptic}
              showAsterism={showAsterism}
              siderealRotation={siderealHour * 15}
              className="h-60 w-full"
            />

            <div className="mt-5 grid grid-cols-1 items-center gap-4 border-t border-[var(--cel-border)] pt-4 sm:grid-cols-12">
              <div className="flex justify-center sm:col-span-4">
                <CelAstrolabeDial siderealHour={siderealHour} size={116} />
              </div>

              <div className="space-y-3 sm:col-span-8">
                <div className="cel-recess border border-[var(--cel-border)] p-3">
                  <div className="cel-mono text-[10px] text-[var(--cel-ink-muted)] uppercase">
                    {isZh ? "当前视宁度与星等判读" : "OBSERVING CLARITY & MAGNITUDE"}
                  </div>
                  <div className="cel-serif mt-1 text-base font-bold text-[var(--cel-ink)]">
                    {skyCondition}
                  </div>
                </div>
                <CelMagnitudeScale maxMagnitude={maxMagnitude} />
              </div>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--cel-border)] pt-3">
              <span className="cel-mono text-[11px] text-[var(--cel-ink-muted)]">
                {isZh
                  ? "拖动极限星等滑块可即时观察 1–6 等铜版星点显隐"
                  : "SLIDE MAGNITUDE TO REVEAL ENGRAVED MAG I–VI STARS LIVE"}
              </span>
              <div className="flex flex-wrap gap-2">
                <CelButton
                  variant="folio"
                  size="sm"
                  onClick={() => {
                    setSiderealHour(6);
                    setMaxMagnitude(4.5);
                    setShowEcliptic(true);
                    setShowAsterism(true);
                  }}
                >
                  <CelIcon icon={RotateCcw} size="xs" />
                  <span>{isZh ? "复位子午历元" : "Reset Meridian"}</span>
                </CelButton>
                <CelButton variant="gold" size="sm" onClick={() => setMaxMagnitude(6.0)}>
                  <CelIcon icon={Orbit} size="xs" />
                  <span>{isZh ? "全开 6 等星场" : "Full Mag VI Sky"}</span>
                </CelButton>
              </div>
            </div>
          </CelAtlasFrame>
        </div>
      </div>
    </div>
  );
}
