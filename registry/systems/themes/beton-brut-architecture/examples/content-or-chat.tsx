import { Compass, Grid3x3, RotateCcw, Sun } from "lucide-react";
import * as React from "react";
import {
  BtnBadge,
  BtnButton,
  BtnConcretePlate,
  BtnIcon,
  BtnMonolithMark,
  BtnMonolithSlab,
  BtnSwitch,
  type BtnPlateId,
} from "../primitives";

type StudyLocale = "zh" | "en";

const VOLUMES: { id: BtnPlateId; zh: string; en: string; datum: string }[] = [
  { id: "sun-shaft-atrium", zh: "窄缝天窗中庭", en: "Atrium Light Slit", datum: "EL. +18.00M" },
  { id: "light-cross-wall", zh: "光之十字墙体", en: "Cross-Slit Wall", datum: "EL. +08.60M" },
  { id: "cantilever-tower", zh: "深悬挑混凝土塔", en: "Cantilever Tower", datum: "EL. +34.50M" },
  { id: "coffer-vault", zh: "密肋井字屋盖", en: "Coffered Vault", datum: "EL. +16.20M" },
];

export default function BetonBrutDaylightStudy({ locale = "zh" }: { locale?: StudyLocale }) {
  const isZh = locale === "zh";
  const [solarAngle, setSolarAngle] = React.useState(38);
  const [volume, setVolume] = React.useState<BtnPlateId>("sun-shaft-atrium");
  const [boardForm, setBoardForm] = React.useState(true);
  const [tieRods, setTieRods] = React.useState(true);

  const activeVolume = VOLUMES.find((v) => v.id === volume) ?? VOLUMES[0];

  // Derived architectural daylight metrics
  const shadowDepthMm = Math.round(1400 - (solarAngle - 15) * 14);
  const luminanceRatio = (3.2 + (solarAngle / 75) * 8.4).toFixed(1);
  const timeOfDay =
    solarAngle < 28
      ? isZh
        ? "07:45 晨光斜射"
        : "07:45 LOW DAWN"
      : solarAngle < 55
        ? isZh
          ? "10:30 建筑高光"
          : "10:30 OBLIQUE SUN"
        : isZh
          ? "13:00 正午天顶"
          : "13:00 HIGH ZENITH";

  const resetStudy = () => {
    setSolarAngle(38);
    setVolume("sun-shaft-atrium");
    setBoardForm(true);
    setTieRods(true);
  };

  return (
    <div
      className={`btn-root min-h-full w-full overflow-x-hidden ${boardForm ? "btn-board-formed" : ""}`}
    >
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-7 sm:px-6 lg:px-8">
        <header
          style={{
            borderColor: "var(--btn-seam)",
            borderTopColor: "var(--btn-lintel)",
            backgroundColor: "var(--btn-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border border-t-[4px] p-4 sm:p-5"
        >
          <div className="flex min-w-0 items-center gap-3">
            <BtnMonolithMark className="h-9 w-9 shrink-0" />
            <div className="min-w-0">
              <div className="btn-mono text-[10px] font-semibold tracking-[0.16em] uppercase text-[var(--btn-ochre-text)]">
                {isZh
                  ? "交互式建筑日光与混凝土体块剖面台"
                  : "INTERACTIVE DAYLIGHT & CONCRETE SECTION STUDY"}
              </div>
              <h1 className="btn-display text-2xl font-bold uppercase sm:text-3xl">
                {isZh ? "建筑日光与阴角雕刻工坊" : "SOLAR AZIMUTH SECTION STUDIO"}
              </h1>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BtnBadge tone="ochre">{`${solarAngle}° · ${timeOfDay}`}</BtnBadge>
            <BtnButton variant="concrete" size="sm" onClick={resetStudy}>
              <BtnIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "复位太阳角" : "Reset Solar Study"}</span>
            </BtnButton>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Daylight Chamber (7 cols) */}
          <div className="min-w-0 lg:col-span-7">
            <BtnMonolithSlab
              lintel="ochre"
              elevation={activeVolume.datum}
              title={isZh ? activeVolume.zh : activeVolume.en}
              sunShaft
            >
              <div
                style={{
                  borderColor: "var(--btn-seam-strong)",
                }}
                className="btn-recess border p-4 sm:p-5"
              >
                <BtnConcretePlate
                  plate={volume}
                  solarAngle={solarAngle}
                  showTieRods={tieRods}
                  className="h-56 w-full sm:h-64"
                />
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div
                    style={{
                      borderColor: "var(--btn-seam)",
                      backgroundColor: "var(--btn-bg-elevated)",
                    }}
                    className="border p-3"
                  >
                    <div className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                      {isZh ? "太阳入射角" : "SOLAR ALTITUDE"}
                    </div>
                    <div className="btn-display mt-1 text-2xl font-bold text-[var(--btn-ochre-text)]">
                      {solarAngle}°
                    </div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--btn-seam)",
                      backgroundColor: "var(--btn-bg-elevated)",
                    }}
                    className="border p-3"
                  >
                    <div className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                      {isZh ? "挑檐投影深度" : "SOFFIT SHADOW"}
                    </div>
                    <div className="btn-display mt-1 text-2xl font-bold">{shadowDepthMm} MM</div>
                  </div>
                  <div
                    style={{
                      borderColor: "var(--btn-seam)",
                      backgroundColor: "var(--btn-bg-elevated)",
                    }}
                    className="border p-3"
                  >
                    <div className="btn-mono text-[10px] font-semibold uppercase text-[var(--btn-ink-muted)]">
                      {isZh ? "明暗照度比" : "LUMINANCE RATIO"}
                    </div>
                    <div className="btn-display mt-1 text-2xl font-bold text-[var(--btn-steel-text)]">
                      {luminanceRatio} : 1
                    </div>
                  </div>
                </div>
              </div>
            </BtnMonolithSlab>
          </div>

          {/* Solar & Formwork Controls (5 cols) */}
          <div className="min-w-0 space-y-6 lg:col-span-5">
            <BtnMonolithSlab
              lintel="steel"
              elevation="PARAMETERS"
              title={isZh ? "太阳高度角与空间体块控制" : "SOLAR ANGLE & VOLUME CONTROLS"}
            >
              <div className="space-y-5">
                <div>
                  <div className="btn-mono mb-2 flex items-center justify-between text-[11px] font-semibold uppercase">
                    <span className="inline-flex items-center gap-1.5">
                      <BtnIcon icon={Sun} size="xs" />
                      <span>{isZh ? "太阳高度角 (15°–75°)" : "SOLAR ALTITUDE (15°–75°)"}</span>
                    </span>
                    <span className="text-[var(--btn-ochre-text)]">{solarAngle}°</span>
                  </div>
                  <input
                    type="range"
                    min={15}
                    max={75}
                    step={1}
                    value={solarAngle}
                    onChange={(e) => setSolarAngle(Number(e.target.value))}
                    aria-label={isZh ? "太阳高度角" : "Solar Altitude"}
                    style={{ accentColor: "var(--btn-ochre-fill)" }}
                    className="w-full cursor-pointer"
                  />
                  <div className="mt-2 flex flex-wrap gap-2">
                    {[
                      { deg: 18, label: isZh ? "晨光 18°" : "Dawn 18°" },
                      { deg: 38, label: isZh ? "上午 38°" : "Morning 38°" },
                      { deg: 66, label: isZh ? "正午 66°" : "Zenith 66°" },
                    ].map((preset) => (
                      <BtnButton
                        key={preset.deg}
                        size="sm"
                        variant={solarAngle === preset.deg ? "ochre" : "concrete"}
                        onClick={() => setSolarAngle(preset.deg)}
                      >
                        {preset.label}
                      </BtnButton>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="btn-mono mb-2 flex items-center gap-1.5 text-[11px] font-semibold uppercase">
                    <BtnIcon icon={Compass} size="xs" />
                    <span>{isZh ? "混凝土空间体块" : "CONCRETE VOLUME"}</span>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {VOLUMES.map((v) => (
                      <button
                        key={v.id}
                        type="button"
                        onClick={() => setVolume(v.id)}
                        style={{
                          borderColor: "var(--btn-seam-strong)",
                          backgroundColor:
                            volume === v.id ? "var(--btn-ink)" : "var(--btn-bg-surface)",
                          color: volume === v.id ? "var(--btn-on-ink)" : "var(--btn-ink)",
                        }}
                        className="btn-mono btn-transition cursor-pointer border px-2.5 py-2 text-left text-[11px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--btn-steel)]"
                      >
                        <div>{isZh ? v.zh : v.en}</div>
                        <div className="mt-0.5 text-[9px] opacity-75">{v.datum}</div>
                      </button>
                    ))}
                  </div>
                </div>

                <div
                  style={{ borderColor: "var(--btn-seam)" }}
                  className="btn-recess space-y-3 border p-4"
                >
                  <BtnSwitch
                    checked={boardForm}
                    onChange={setBoardForm}
                    label={isZh ? "松木模板水平肌理" : "Pine Board-Formwork Grain"}
                    description={
                      isZh
                        ? "重现拆模后的原始水平木纹接缝"
                        : "Renders horizontal timber shuttering lines"
                    }
                  />
                  <BtnSwitch
                    checked={tieRods}
                    onChange={setTieRods}
                    label={isZh ? "对拉螺栓锥孔阵列" : "Formwork Tie-Rod Cone Grid"}
                    description={
                      isZh
                        ? "显示 900×1800mm 覆膜模板孔位"
                        : "Shows symmetrical 900×1800mm cone marks"
                    }
                  />
                </div>
              </div>
            </BtnMonolithSlab>

            <div
              style={{
                borderColor: "var(--btn-seam)",
                backgroundColor: "var(--btn-bg-elevated)",
              }}
              className="flex items-center justify-between border px-4 py-3"
            >
              <div className="flex items-center gap-2">
                <BtnIcon icon={Grid3x3} size="sm" />
                <span className="btn-mono text-xs font-semibold uppercase">
                  {isZh ? "静谧博物馆光影规范" : "MUSEUM DAYLIGHT RESTRAINT"}
                </span>
              </div>
              <BtnBadge tone="steel">BOARD-FORMED</BtnBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
