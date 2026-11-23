import { Play, Sparkles, Terminal } from "lucide-react";
import * as React from "react";
import {
  HlgAngleSwitcher,
  HlgAuthSeal,
  HlgBadge,
  HlgButton,
  HlgDispersionBar,
  HlgIcon,
  HlgPrismCard,
  HlgToggle,
  hlgAngleClass,
  type HlgAngleId,
  type HlgLocale,
} from "../primitives";

interface OpticalSubstrate {
  id: string;
  label: { zh: string; en: string };
  thicknessNm: number;
  incidenceDeg: number;
  refractiveIndex: number;
  angle: HlgAngleId;
  note: { zh: string; en: string };
}

const SUBSTRATES: OpticalSubstrate[] = [
  {
    id: "obsidian",
    label: { zh: "黑曜石冕玻璃 · BK7", en: "Obsidian Crown · BK7" },
    thicknessNm: 360,
    incidenceDeg: 45,
    refractiveIndex: 1.54,
    angle: "prism",
    note: {
      zh: "标准黑曜石暗室光学基底，在 45° 入射角下清晰分离 485 nm 棱镜青与虹彩紫双峰。",
      en: "Darkroom obsidian crown substrate yielding crisp 485 nm cyan-violet separation at 45 deg.",
    },
  },
  {
    id: "opal",
    label: { zh: "蛋白石石英 · SiO2", en: "Opal Quartz · SiO2" },
    thicknessNm: 470,
    incidenceDeg: 35,
    refractiveIndex: 1.46,
    angle: "opal",
    note: {
      zh: "多孔蛋白石石英阵列产生丝绸般蛋白石玫与柔和紫蓝干涉，护墨层保持零反光眩影。",
      en: "Opal quartz silica array produces delicate rose-iris interference while the ink plate remains matte.",
    },
  },
  {
    id: "bismuth",
    label: { zh: "铋晶氧化箔 · Bi2O3", en: "Bismuth Oxide · Bi2O3" },
    thicknessNm: 540,
    incidenceDeg: 58,
    refractiveIndex: 1.78,
    angle: "prism",
    note: {
      zh: "高折射率氧化物镀膜在大倾角下迅速跨越蓝绿至金玫波段，防伪辨识度极高。",
      en: "High-index bismuth oxide shifts cleanly across cyan-emerald-rose bands under steep viewing angles.",
    },
  },
  {
    id: "pearl",
    label: { zh: "珠光雪花石膏 · Al2O3", en: "Pearl Alabaster · Al2O3" },
    thicknessNm: 320,
    incidenceDeg: 28,
    refractiveIndex: 1.58,
    angle: "opal",
    note: {
      zh: "面向日光展柜标定的雪花石膏低雾度镀膜，浅色模式下依然保持清晰深邃的光学对比。",
      en: "Low-haze alabaster coating calibrated for sunlit archive showcases with crisp deep-teal contrast.",
    },
  },
];

export default function HolographicIridescentContent({ locale = "zh" }: { locale?: HlgLocale }) {
  const isZh = locale === "zh";
  const [substrateId, setSubstrateId] = React.useState("obsidian");
  const [angle, setAngle] = React.useState<HlgAngleId>("prism");
  const [thicknessNm, setThicknessNm] = React.useState(360);
  const [incidenceDeg, setIncidenceDeg] = React.useState(45);
  const [sealOrbit, setSealOrbit] = React.useState(true);
  const [sampleRun, setSampleRun] = React.useState(200);

  const substrate = SUBSTRATES.find((s) => s.id === substrateId) ?? SUBSTRATES[0];

  const handleSelectSubstrate = (next: OpticalSubstrate) => {
    setSubstrateId(next.id);
    setThicknessNm(next.thicknessNm);
    setIncidenceDeg(next.incidenceDeg);
    setAngle(next.angle);
    setSampleRun((n) => n + 1);
  };

  // Thin-film Bragg optical path approximation mapped cleanly into visible 380-700 nm band
  const cosTheta = Math.cos((incidenceDeg * Math.PI) / 180);
  const rawOpticalPath = 2 * substrate.refractiveIndex * thicknessNm * Math.max(0.35, cosTheta);
  const peakNm = Math.round(380 + (((rawOpticalPath % 320) + 320) % 320));

  const telemetryLog = [
    `[SCAN #${sampleRun}] SUBSTRATE=${substrate.id.toUpperCase()} INDEX=${substrate.refractiveIndex.toFixed(2)} CHANNEL=${angle.toUpperCase()}`,
    `[BRAGG] FILM_D=${thicknessNm}nm THETA=${incidenceDeg}deg COS_T=${cosTheta.toFixed(3)} PEAK_LAMBDA=${peakNm}nm`,
    `[STACK] ISOLATION=ISOLATE SHIMMER_Z=-1 INK_PLATE=OPAQUE_AA_PASS`,
    `[SEAL] GUILLOCHE_ORBIT=${sealOrbit ? "ACTIVE" : "STATIC"} STATUS=AUTHENTICATED`,
  ];

  return (
    <div className={`hlg-root ${hlgAngleClass(angle)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <HlgPrismCard active shimmer>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="hlg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hlg-angle-text)] uppercase">
                SPECTRA-200 // THIN-FILM DIFFRACTION WORKBENCH
              </div>
              <h1 className="hlg-display mt-1 text-[22px] font-bold text-[var(--hlg-ink)] sm:text-[26px]">
                {isZh ? "薄膜干涉色散与防伪印章实验室" : "Thin-Film Diffraction & Seal Workbench"}
              </h1>
            </div>
            <HlgAngleSwitcher angle={angle} onChange={setAngle} locale={locale} />
          </div>
        </HlgPrismCard>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Substrate Presets, Thickness/Angle Sliders & Optical Telemetry */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HlgPrismCard active shimmer>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <HlgIcon icon={Sparkles} size="sm" className="text-[var(--hlg-angle-text)]" />
                  <h2 className="hlg-display text-[17px] font-bold text-[var(--hlg-ink)]">
                    {isZh ? "光学基底与薄膜干涉参数" : "Substrate Presets & Film Geometry"}
                  </h2>
                </div>
                <HlgBadge tone="iris">λ = {peakNm} nm</HlgBadge>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {SUBSTRATES.map((sub) => (
                  <HlgButton
                    key={sub.id}
                    variant={sub.id === substrateId ? "primary" : "outline"}
                    onClick={() => handleSelectSubstrate(sub)}
                  >
                    {sub.label[isZh ? "zh" : "en"]}
                  </HlgButton>
                ))}
              </div>

              <p className="mt-3 text-[13px] leading-[1.6] text-[var(--hlg-ink-sub)]">
                {substrate.note[isZh ? "zh" : "en"]}
              </p>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="hlg-deck p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="hlg-film-slider"
                      className="hlg-mono text-[11px] font-semibold text-[var(--hlg-ink-sub)] uppercase"
                    >
                      {isZh ? "镀膜厚度 d" : "FILM DEPTH d"}
                    </label>
                    <span className="hlg-mono text-[12px] font-bold text-[var(--hlg-angle-text)]">
                      {thicknessNm} nm
                    </span>
                  </div>
                  <input
                    id="hlg-film-slider"
                    type="range"
                    min="180"
                    max="640"
                    step="5"
                    value={thicknessNm}
                    onChange={(e) => setThicknessNm(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--hlg-angle)]"
                  />
                </div>

                <div className="hlg-deck p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="hlg-angle-slider"
                      className="hlg-mono text-[11px] font-semibold text-[var(--hlg-ink-sub)] uppercase"
                    >
                      {isZh ? "观测入射角 θ" : "INCIDENCE ANGLE θ"}
                    </label>
                    <span className="hlg-mono text-[12px] font-bold text-[var(--hlg-iris-text)]">
                      {incidenceDeg}°
                    </span>
                  </div>
                  <input
                    id="hlg-angle-slider"
                    type="range"
                    min="15"
                    max="75"
                    step="1"
                    value={incidenceDeg}
                    onChange={(e) => setIncidenceDeg(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--hlg-iris)]"
                  />
                </div>
              </div>

              <div className="mt-4">
                <HlgDispersionBar
                  peakNm={peakNm}
                  filmThicknessNm={thicknessNm}
                  incidenceDeg={incidenceDeg}
                  locale={locale}
                />
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <HlgButton variant="primary" onClick={() => setSampleRun((n) => n + 1)}>
                  <HlgIcon icon={Play} size="xs" />
                  <span>{isZh ? "记录光谱采样" : "Capture Spectral Frame"}</span>
                </HlgButton>
                <HlgButton variant="outline" onClick={() => handleSelectSubstrate(SUBSTRATES[0])}>
                  {isZh ? "恢复黑曜石基准" : "Reset to Obsidian"}
                </HlgButton>
              </div>
            </HlgPrismCard>

            <HlgPrismCard>
              <div className="flex items-center gap-2">
                <HlgIcon icon={Terminal} size="sm" className="text-[var(--hlg-angle-text)]" />
                <span className="hlg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hlg-ink-muted)] uppercase">
                  {isZh ? "布拉格干涉实时遥测流" : "LIVE BRAGG DIFFRACTION TELEMETRY"}
                </span>
              </div>
              <div className="hlg-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="hlg-mono text-[11.5px] leading-[1.65] text-[var(--hlg-ink-sub)]">
                  {telemetryLog.join("\n")}
                </pre>
              </div>
            </HlgPrismCard>
          </div>

          {/* Right: Live Optical Authentication Seal Preview */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <HlgPrismCard active shimmer>
              <HlgAuthSeal
                serial={`SPC-${sampleRun}-OPT`}
                peakNm={peakNm}
                refractiveIndex={substrate.refractiveIndex}
                state={peakNm > 655 ? "refracting" : "verified"}
                orbit={sealOrbit}
                locale={locale}
              />
              <div className="mt-4">
                <HlgToggle
                  label={isZh ? "微缩扭索纹缓速旋轨" : "Guilloché Seal Slow Orbit"}
                  description={
                    isZh
                      ? "关闭后防伪印章保持完全静止检视态"
                      : "Freeze outer diffraction ring for inspection"
                  }
                  checked={sealOrbit}
                  onChange={setSealOrbit}
                />
              </div>
            </HlgPrismCard>
          </div>
        </div>
      </div>
    </div>
  );
}
