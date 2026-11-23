import { Activity, Play, Radio, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctIcon,
  VctScopePlot,
  VctToggle,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctLocale,
} from "../primitives";

interface HarmonicPreset {
  id: string;
  label: string;
  a: number;
  b: number;
  freqHz: string;
}

const HARMONIC_PRESETS: HarmonicPreset[] = [
  { id: "1:2", label: "1:2", a: 1, b: 2, freqHz: "440 / 880 Hz" },
  { id: "2:3", label: "2:3", a: 2, b: 3, freqHz: "520 / 780 Hz" },
  { id: "3:4", label: "3:4", a: 3, b: 4, freqHz: "600 / 800 Hz" },
  { id: "5:4", label: "5:4", a: 5, b: 4, freqHz: "1000 / 800 Hz" },
];

export default function CyberWireframeVectorContent({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [presetId, setPresetId] = React.useState("3:4");
  const [phaseDeg, setPhaseDeg] = React.useState<0 | 45 | 90>(45);
  const [dualBeam, setDualBeam] = React.useState(true);
  const [diagCount, setDiagCount] = React.useState(1);

  const preset = HARMONIC_PRESETS.find((p) => p.id === presetId) ?? HARMONIC_PRESETS[2];

  const opcodeLines = [
    `0001  SYNC_BEAM   60.0Hz   // CRT vertical blank lock`,
    `0002  SET_PHOSPHOR ${beam.toUpperCase()}    // Active emitter channel`,
    `0003  MOVE_ABS    +000, +000`,
    `0004  DRAW_LISSAJ A=${preset.a}, B=${preset.b}, PHASE=${phaseDeg}DEG`,
    `0005  DUAL_TRACE  ${dualBeam ? "ENABLED (CH2 EMERALD)" : "SINGLE CHANNEL"}`,
    `0006  EXEC_DIAG   PASS #${String(diagCount).padStart(2, "0")} · 0 CLIPPED VECTORS`,
  ];

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1160px] space-y-6">
        <VctWireframeBox active className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <div className="vct-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--vct-emerald-text)]">
                TEK-4010 / VECTRA-82 · XY OSCILLOSCOPE LAB
              </div>
              <h1 className="vct-display mt-1 text-2xl font-bold text-[var(--vct-ink)]">
                {isZh ? "XY 示波器与矢量指令实验室" : "XY Oscilloscope & Vector Opcode Lab"}
              </h1>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          <div className="mt-6 grid gap-5 lg:grid-cols-12">
            {/* Left Live XY Scope Plot & Harmonic Controls */}
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <VctScopePlot
                ratioA={preset.a}
                ratioB={preset.b}
                phaseDeg={phaseDeg}
                dualBeam={dualBeam}
              />

              <div className="vct-chamber space-y-3 p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="vct-mono text-[11px] font-semibold text-[var(--vct-ink-sub)]">
                    {isZh ? "利萨如谐波频率比（X:Y）" : "LISSAJOUS HARMONIC RATIO (X:Y)"}
                  </span>
                  <VctBadge tone="cyan">{preset.freqHz}</VctBadge>
                </div>

                <div className="flex flex-wrap gap-2">
                  {HARMONIC_PRESETS.map((item) => (
                    <VctButton
                      key={item.id}
                      size="sm"
                      variant={presetId === item.id ? "solid" : "outline"}
                      onClick={() => setPresetId(item.id)}
                    >
                      {item.label}
                    </VctButton>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--vct-border)] pt-3">
                  <span className="vct-mono text-[11px] text-[var(--vct-ink-muted)]">
                    {isZh ? "相位偏转角" : "PHASE SHIFT"}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {([0, 45, 90] as const).map((deg) => (
                      <VctButton
                        key={deg}
                        size="sm"
                        variant={phaseDeg === deg ? "solid" : "muted"}
                        onClick={() => setPhaseDeg(deg)}
                      >
                        {deg}°
                      </VctButton>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[var(--vct-border)] pt-1">
                  <VctToggle
                    checked={dualBeam}
                    onChange={setDualBeam}
                    label={
                      isZh ? "叠加第二电子束（矢量翡翠 CH2）" : "Dual-Beam Emerald Trace (CH2)"
                    }
                    description={
                      isZh
                        ? "以 90° 正交相移叠加第二条 1px 翡翠示波曲线。"
                        : "Overlays a quadrature 90° Vector Emerald beam trace across the graticule."
                    }
                  />
                </div>
              </div>
            </div>

            {/* Right Calligraphic Vector Opcode Stream */}
            <div className="min-w-0 lg:col-span-5">
              <div className="vct-chamber flex h-full flex-col justify-between gap-4 p-4">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="vct-mono inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--vct-beam-text)]">
                      <VctIcon icon={Terminal} size="sm" />
                      display_list.vec
                    </span>
                    <VctBadge tone="emerald">
                      <VctIcon icon={Activity} size="xs" />
                      LOCKED
                    </VctBadge>
                  </div>

                  <pre className="vct-mono overflow-x-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-3.5 text-[11.5px] leading-relaxed text-[var(--vct-ink-sub)]">
                    <code>{opcodeLines.join("\n")}</code>
                  </pre>
                </div>

                <div className="space-y-3 border-t border-[var(--vct-border)] pt-3">
                  <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5">
                      <VctIcon icon={Radio} size="xs" />
                      {isZh ? "累计诊断扫描" : "DIAGNOSTIC PASSES"}
                    </span>
                    <span className="text-[var(--vct-emerald-text)]">
                      #{String(diagCount).padStart(2, "0")} · OK
                    </span>
                  </div>
                  <VctButton
                    variant="outline"
                    className="w-full"
                    onClick={() => setDiagCount((c) => c + 1)}
                  >
                    <VctIcon icon={Play} size="xs" />
                    <VctIcon icon={Zap} size="xs" />
                    {isZh ? "运行电子束偏转诊断" : "RUN BEAM DEFLECTION CHECK"}
                  </VctButton>
                </div>
              </div>
            </div>
          </div>
        </VctWireframeBox>
      </div>
    </div>
  );
}
