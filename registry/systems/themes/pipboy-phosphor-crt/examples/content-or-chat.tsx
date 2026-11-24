import { HeartPulse, ShieldCheck, Syringe, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  PpbBadge,
  PpbBioScanWireframe,
  PpbButton,
  PpbCrtFrame,
  PpbGeigerGauge,
  PpbIcon,
  PpbSegmentedBar,
  PpbTubeSwitcher,
  ppbTubeClass,
  type PpbLimbId,
  type PpbLocale,
  type PpbTubeId,
} from "../primitives";

const LIMB_META: Record<PpbLimbId, { zh: string; en: string; noteZh: string; noteEn: string }> = {
  head: {
    zh: "颅脑与视觉神经",
    en: "Cranium & Optic Link",
    noteZh: "头盔密封压力正常，视觉神经信号无辐射噪点干扰。",
    noteEn: "Helmet seal pressure stable; optic nerve tracking free of gamma noise.",
  },
  torso: {
    zh: "胸腔核心与心肺",
    en: "Thorax & Cardiopulmonary",
    noteZh: "静息心率 68 BPM，抗辐内衬完整覆盖主干器官。",
    noteEn: "Resting pulse 68 BPM; leaded liner shielding core vital organs.",
  },
  leftArm: {
    zh: "左臂（腕机佩戴侧）",
    en: "Left Forearm (VFM-04 Mount)",
    noteZh: "腕部护具存在轻微刮擦伤，建议注射野战凝血喷剂恢复至满值。",
    noteEn: "Minor abrasion below wrist cuff; apply field injector to restore peak integrity.",
  },
  rightArm: {
    zh: "右臂（工具操纵侧）",
    en: "Right Arm (Instrument Side)",
    noteZh: "握持与精细旋钮操作肌电响应 100% 达标。",
    noteEn: "Grip and fine rotary actuation EMG response nominal.",
  },
  legs: {
    zh: "双下肢机动关节",
    en: "Lower Limbs & Mobility",
    noteZh: "长距地形行军疲劳度中等，负重未触发膝关节告警。",
    noteEn: "Moderate terrain march fatigue; carry load safely below joint stress threshold.",
  },
};

export default function PipboyPhosphorCrtContent({ locale = "zh" }: { locale?: PpbLocale }) {
  const isZh = locale === "zh";
  const [tube, setTube] = React.useState<PpbTubeId>("p31");
  const [selectedLimb, setSelectedLimb] = React.useState<PpbLimbId>("leftArm");
  const [geigerRate, setGeigerRate] = React.useState(1.45);
  const [radBurden, setRadBurden] = React.useState(24);
  const [limbs, setLimbs] = React.useState<Record<PpbLimbId, number>>({
    head: 96,
    torso: 90,
    leftArm: 68,
    rightArm: 94,
    legs: 82,
  });
  const [actionCount, setActionCount] = React.useState(4);

  const avgHp = Math.round(
    (limbs.head + limbs.torso + limbs.leftArm + limbs.rightArm + limbs.legs) / 5
  );

  const handleTreatLimb = () => {
    setLimbs((prev) => ({
      ...prev,
      [selectedLimb]: Math.min(100, prev[selectedLimb] + 18),
    }));
    setActionCount((c) => c + 1);
  };

  const handlePurgeRad = () => {
    setRadBurden((r) => Math.max(4, r - 14));
    setGeigerRate((g) => Number(Math.max(0.15, g - 1.2).toFixed(2)));
    setActionCount((c) => c + 1);
  };

  const handleSimulateSpike = () => {
    setGeigerRate(5.85);
    setRadBurden((r) => Math.min(92, r + 26));
    setLimbs((prev) => ({
      ...prev,
      [selectedLimb]: Math.max(38, prev[selectedLimb] - 20),
    }));
    setActionCount((c) => c + 1);
  };

  const logLines = [
    `[DIAG #${String(actionCount).padStart(3, "0")}] TARGET=${selectedLimb.toUpperCase()} INTEGRITY=${limbs[selectedLimb]}% AVG_HP=${avgHp}%`,
    `[GEIGER] DOSE_RATE=${geigerRate.toFixed(2)}mSv/h CPM=${Math.round(geigerRate * 185)} CUMULATIVE_RAD=${radBurden}%`,
    `[TUBE] PHOSPHOR=${tube.toUpperCase()} PERSISTENCE=MEDIUM-SHORT SCANLINES=ACTIVE`,
    `[FIELD] STATUS=${geigerRate >= 5 ? "EVACUATE_FALLOUT_POCKET" : "CONTINUOUS_MONITORING_OK"}`,
  ];

  const meta = LIMB_META[selectedLimb];

  return (
    <div className={`ppb-root ${ppbTubeClass(tube)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <PpbCrtFrame active>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="ppb-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ppb-tube-text)] uppercase">
                VFM-04 // BIO-DIAGNOSTIC & GEIGER WORKBENCH
              </div>
              <h1 className="ppb-display mt-1 text-[22px] font-bold text-[var(--ppb-ink)] sm:text-[26px]">
                {isZh ? "体征线框与盖革辐射诊断台" : "Bio-Limb & Geiger Diagnostic Lab"}
              </h1>
            </div>
            <PpbTubeSwitcher tube={tube} onChange={setTube} locale={locale} />
          </div>
        </PpbCrtFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Interactive Bio-Wireframe + Geiger Dial */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <PpbCrtFrame>
              <PpbBioScanWireframe
                limbs={limbs}
                selectedLimb={selectedLimb}
                onSelectLimb={setSelectedLimb}
                locale={locale}
              />
            </PpbCrtFrame>
            <PpbCrtFrame>
              <PpbGeigerGauge rateMSv={geigerRate} locale={locale} />
            </PpbCrtFrame>
          </div>

          {/* Right: Limb Detail, Radiation Slider, Field Actions & CRT Stream */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <PpbCrtFrame active>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PpbIcon icon={HeartPulse} size="md" className="text-[var(--ppb-tube-text)]" />
                  <h2 className="ppb-display text-[18px] font-bold text-[var(--ppb-ink)]">
                    {isZh ? meta.zh : meta.en}
                  </h2>
                </div>
                <PpbBadge
                  tone={
                    limbs[selectedLimb] < 55 ? "danger" : limbs[selectedLimb] < 80 ? "rad" : "tube"
                  }
                >
                  {limbs[selectedLimb]}% {isZh ? "完整度" : "INTEGRITY"}
                </PpbBadge>
              </div>
              <p className="mt-2 text-[13.5px] leading-[1.6] text-[var(--ppb-ink-sub)]">
                {isZh ? meta.noteZh : meta.noteEn}
              </p>

              <div className="mt-4 space-y-3 border-t border-[var(--ppb-border-faint)] pt-4">
                <PpbSegmentedBar
                  label={isZh ? "所选部位完整度" : "SELECTED ZONE INTEGRITY"}
                  value={limbs[selectedLimb]}
                  max={100}
                  segments={14}
                  tone={limbs[selectedLimb] < 55 ? "danger" : "tube"}
                />
                <PpbSegmentedBar
                  label={isZh ? "全身综合生命值 AVG HP" : "COMPOSITE BODY HP"}
                  value={avgHp}
                  max={100}
                  segments={14}
                  tone="tube"
                />
                <PpbSegmentedBar
                  label={isZh ? "累积辐射负载 RAD" : "ACCUMULATED RAD BURDEN"}
                  value={radBurden}
                  max={100}
                  segments={14}
                  tone={radBurden >= 50 ? "danger" : "rad"}
                />
              </div>

              {/* Ambient Geiger Rate Scrubber */}
              <div className="ppb-deck mt-4 p-3.5">
                <div className="flex items-center justify-between gap-2">
                  <label
                    htmlFor="ppb-rad-slider"
                    className="ppb-mono text-[11px] font-semibold tracking-[0.08em] text-[var(--ppb-ink-sub)] uppercase"
                  >
                    {isZh ? "模拟环境辐射率 (mSv/h)" : "SIMULATE AMBIENT RADIATION (mSv/h)"}
                  </label>
                  <span className="ppb-mono text-[12px] font-bold text-[var(--ppb-rad-text)]">
                    {geigerRate.toFixed(2)} mSv/h
                  </span>
                </div>
                <input
                  id="ppb-rad-slider"
                  type="range"
                  min="0.05"
                  max="8.50"
                  step="0.05"
                  value={geigerRate}
                  onChange={(e) => setGeigerRate(Number(e.target.value))}
                  className="mt-2 w-full accent-[var(--ppb-tube)]"
                />
              </div>

              {/* Interactive Treatment Actions */}
              <div className="mt-4 flex flex-wrap gap-2">
                <PpbButton variant="primary" onClick={handleTreatLimb}>
                  <PpbIcon icon={Syringe} size="xs" />
                  <span>{isZh ? "注射急救喷剂 (+18%)" : "APPLY FIELD MED (+18%)"}</span>
                </PpbButton>
                <PpbButton variant="outline" onClick={handlePurgeRad}>
                  <PpbIcon icon={ShieldCheck} size="xs" />
                  <span>{isZh ? "执行净辐螯合" : "PURGE RAD BURDEN"}</span>
                </PpbButton>
                <PpbButton variant="danger" onClick={handleSimulateSpike}>
                  <PpbIcon icon={Zap} size="xs" />
                  <span>{isZh ? "模拟高辐风暴" : "SIMULATE RAD SPIKE"}</span>
                </PpbButton>
              </div>
            </PpbCrtFrame>

            {/* Live Phosphor Telemetry Stream */}
            <PpbCrtFrame>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <PpbIcon icon={Terminal} size="sm" className="text-[var(--ppb-tube-text)]" />
                  <span className="ppb-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ppb-ink-muted)] uppercase">
                    {isZh ? "CRT 实时诊断日志" : "LIVE CRT DIAGNOSTIC STREAM"}
                  </span>
                </div>
                <span className="ppb-mono ppb-cursor-blink text-[11px] font-bold text-[var(--ppb-tube-text)]">
                  REC ●
                </span>
              </div>
              <div className="ppb-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="ppb-mono space-y-1 text-[11.5px] leading-[1.65] text-[var(--ppb-ink-sub)]">
                  {logLines.join("\n")}
                </pre>
              </div>
            </PpbCrtFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
