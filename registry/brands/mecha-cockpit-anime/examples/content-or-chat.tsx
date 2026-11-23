import { Activity, Play, Shield, Terminal, Zap } from "lucide-react";
import * as React from "react";
import {
  DEFAULT_HEX_CELLS,
  MchAlertSwitcher,
  MchBadge,
  MchBanner,
  MchButton,
  MchFrame,
  MchHexAlertGrid,
  MchIcon,
  MchToggle,
  MchWaveMonitor,
  mchAlertClass,
  type MchAlertMode,
  type MchHexCell,
  type MchLocale,
} from "../primitives";

interface CombatProfile {
  id: string;
  label: { zh: string; en: string };
  gain: number;
  phase: number;
  alert: MchAlertMode;
  note: { zh: string; en: string };
}

const PROFILES: CombatProfile[] = [
  {
    id: "standby",
    label: { zh: "待命锁相", en: "STANDBY" },
    gain: 84,
    phase: 2,
    alert: "amber",
    note: {
      zh: "低功耗神经巡航模式，双曲线平稳贴合，蜂巢护盾维持标准巡检。",
      en: "Low-drain neural cruise locking dual harmonic curves calmly with standby hex shields.",
    },
  },
  {
    id: "intercept",
    label: { zh: "高速迎击", en: "INTERCEPT" },
    gain: 95,
    phase: 0,
    alert: "amber",
    note: {
      zh: "相位差归零达到 95% 峰态同步，反应堆与四肢液压伺服全速响应。",
      en: "Zero phase offset peaking at 95% harmonic sync across actuator servo buses.",
    },
  },
  {
    id: "overdrive",
    label: { zh: "限界突破", en: "OVERDRIVE" },
    gain: 100,
    phase: -9,
    alert: "vermilion",
    note: {
      zh: "朱红一级警戒超频态，同步增益拉满但伴随 -9° 谐波抖动，需严密监控蜂巢温升。",
      en: "Condition Red overdrive pushing 100% gain with -9 deg harmonic drift; monitor hex heat.",
    },
  },
  {
    id: "lockdown",
    label: { zh: "强制阻隔", en: "LOCKDOWN" },
    gain: 56,
    phase: 14,
    alert: "vermilion",
    note: {
      zh: "切断高增益直连并将能量回流至六边形阻隔壁，防止神经反向过载。",
      en: "Clamps neural feedback gain and reroutes reserve energy into hexagonal containment plates.",
    },
  },
];

export default function MechaCockpitAnimeContent({ locale = "zh" }: { locale?: MchLocale }) {
  const isZh = locale === "zh";
  const [profileId, setProfileId] = React.useState("intercept");
  const [alertMode, setAlertMode] = React.useState<MchAlertMode>("amber");
  const [syncGain, setSyncGain] = React.useState(95);
  const [phaseOffset, setPhaseOffset] = React.useState(0);
  const [waveAnimated, setWaveAnimated] = React.useState(true);
  const [cells, setCells] = React.useState<MchHexCell[]>(DEFAULT_HEX_CELLS);
  const [selectedHexId, setSelectedHexId] = React.useState("hx-5");
  const [pulseIndex, setPulseIndex] = React.useState(7);

  const activeProfile = PROFILES.find((p) => p.id === profileId) ?? PROFILES[1];
  const selectedCell = cells.find((c) => c.id === selectedHexId) ?? cells[0];

  const applyProfile = (profile: CombatProfile) => {
    setProfileId(profile.id);
    setSyncGain(profile.gain);
    setPhaseOffset(profile.phase);
    setAlertMode(profile.alert);
    setPulseIndex((n) => n + 1);
  };

  const reinforceSelectedCell = () => {
    setCells((prev) =>
      prev.map((c) => {
        if (c.id !== selectedHexId) return c;
        const nextInt = Math.min(100, c.integrity + 22);
        return {
          ...c,
          integrity: nextInt,
          status: nextInt >= 85 ? "nominal" : nextInt >= 60 ? "strain" : "breach",
        };
      })
    );
    setPulseIndex((n) => n + 1);
  };

  const lockRatio = Math.max(18, Math.min(100, Math.round(syncGain - Math.abs(phaseOffset) * 1.4)));

  const streamLines = [
    `[FRAME #${String(pulseIndex).padStart(3, "0")}] PROFILE=${activeProfile.id.toUpperCase()} CONDITION=${alertMode.toUpperCase()}`,
    `[HARMONIC] GAIN=${syncGain}% PHASE=${phaseOffset >= 0 ? `+${phaseOffset}` : phaseOffset}deg LOCK=${lockRatio}%`,
    `[HEX-CELL] TARGET=${selectedCell.code} INTEGRITY=${selectedCell.integrity}% STATE=${selectedCell.status.toUpperCase()}`,
    `[MAGI-BUS] KAGURA=OK TSUKIMI=OK HIKARI=${lockRatio < 65 ? "HOLD" : "OK"}`,
  ];

  return (
    <div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MchFrame active hazard>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <div className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
                AIGIS-07 // NEURAL SYNC & HONEYCOMB WORKBENCH
              </div>
              <h1 className="mch-display mt-1 text-[23px] font-bold text-[var(--mch-ink)] uppercase sm:text-[27px]">
                {isZh ? "神经同步波形与蜂巢阻隔实验台" : "Neural Sync Waveform & Honeycomb Lab"}
              </h1>
            </div>
            <MchAlertSwitcher mode={alertMode} onChange={setAlertMode} locale={locale} />
          </div>
          <div className="mt-4">
            <MchBanner
              code={`MODE // ${activeProfile.id.toUpperCase()}`}
              jp="波形同調解析"
              zh={activeProfile.note.zh}
              en={activeProfile.note.en}
              statusLabel={`${lockRatio}% LOCK`}
              tone={lockRatio < 65 ? "vermilion" : "sync"}
              locale={locale}
            />
          </div>
        </MchFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Combat Presets, Sliders & Command Log */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <MchFrame active>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MchIcon icon={Activity} size="sm" className="text-[var(--mch-alert-text)]" />
                  <h2 className="mch-display text-[18px] font-bold text-[var(--mch-ink)] uppercase">
                    {isZh ? "作战模式与谐波参数调谐" : "Combat Profile & Harmonic Tuning"}
                  </h2>
                </div>
                <MchBadge tone={alertMode === "vermilion" ? "vermilion" : "amber"}>
                  {activeProfile.label[isZh ? "zh" : "en"]}
                </MchBadge>
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {PROFILES.map((p) => (
                  <MchButton
                    key={p.id}
                    variant={p.id === profileId ? "primary" : "outline"}
                    onClick={() => applyProfile(p)}
                  >
                    {p.label[isZh ? "zh" : "en"]}
                  </MchButton>
                ))}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="mch-deck p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="mch-gain-slider"
                      className="mch-mono text-[11px] font-bold text-[var(--mch-ink-sub)] uppercase"
                    >
                      {isZh ? "神经同步增益" : "SYNC GAIN"}
                    </label>
                    <span className="mch-mono text-[12px] font-bold text-[var(--mch-alert-text)]">
                      {syncGain}%
                    </span>
                  </div>
                  <input
                    id="mch-gain-slider"
                    type="range"
                    min="40"
                    max="100"
                    step="1"
                    value={syncGain}
                    onChange={(e) => setSyncGain(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--mch-alert)]"
                  />
                </div>

                <div className="mch-deck p-3">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="mch-phase-slider"
                      className="mch-mono text-[11px] font-bold text-[var(--mch-ink-sub)] uppercase"
                    >
                      {isZh ? "相位偏移角" : "PHASE OFFSET"}
                    </label>
                    <span className="mch-mono text-[12px] font-bold text-[var(--mch-cyan-text)]">
                      {phaseOffset >= 0 ? `+${phaseOffset}°` : `${phaseOffset}°`}
                    </span>
                  </div>
                  <input
                    id="mch-phase-slider"
                    type="range"
                    min="-18"
                    max="18"
                    step="1"
                    value={phaseOffset}
                    onChange={(e) => setPhaseOffset(Number(e.target.value))}
                    className="mt-2 w-full accent-[var(--mch-cyan)]"
                  />
                </div>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <MchButton
                  variant="primary"
                  onClick={() => {
                    setPhaseOffset(0);
                    setPulseIndex((n) => n + 1);
                  }}
                >
                  <MchIcon icon={Play} size="xs" />
                  <span>{isZh ? "自动相位归零" : "AUTO-ZERO PHASE"}</span>
                </MchButton>
                <MchButton variant="outline" onClick={reinforceSelectedCell}>
                  <MchIcon icon={Shield} size="xs" />
                  <span>
                    {isZh
                      ? `加固单元 ${selectedCell.code} (+22%)`
                      : `REINFORCE ${selectedCell.code} (+22%)`}
                  </span>
                </MchButton>
              </div>

              <div className="mt-4">
                <MchToggle
                  label={isZh ? "示波器参考线行波动画" : "Oscilloscope Reference Wave Drift"}
                  description={
                    isZh
                      ? "关闭后波形静止以便精细相位比对"
                      : "Freeze reference trace for precision inspection"
                  }
                  checked={waveAnimated}
                  onChange={setWaveAnimated}
                />
              </div>
            </MchFrame>

            <MchFrame>
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <MchIcon icon={Terminal} size="sm" className="text-[var(--mch-alert-text)]" />
                  <span className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                    {isZh ? "管制总线遥测流" : "LIVE COMMAND BUS STREAM"}
                  </span>
                </div>
                <span className="mch-mono flex items-center gap-1 text-[11px] font-bold text-[var(--mch-sync-text)]">
                  <MchIcon icon={Zap} size="xs" /> 418 HZ
                </span>
              </div>
              <div className="mch-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="mch-mono text-[11.5px] leading-[1.65] text-[var(--mch-ink-sub)]">
                  {streamLines.join("\n")}
                </pre>
              </div>
            </MchFrame>
          </div>

          {/* Right: Live Oscilloscope + Interactive Honeycomb Matrix */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <MchFrame>
              <MchWaveMonitor
                syncGain={syncGain}
                phaseOffset={phaseOffset}
                animated={waveAnimated}
                locale={locale}
              />
            </MchFrame>
            <MchFrame hazard={selectedCell.status === "breach"}>
              <MchHexAlertGrid
                cells={cells}
                selectedId={selectedHexId}
                onSelect={setSelectedHexId}
                locale={locale}
              />
              <div className="mch-deck mt-3 flex items-center justify-between gap-2 px-3 py-2">
                <div className="min-w-0">
                  <div className="mch-mono text-[10px] text-[var(--mch-ink-muted)] uppercase">
                    {selectedCell.code}
                  </div>
                  <div className="truncate text-[13px] font-semibold text-[var(--mch-ink)]">
                    {selectedCell.label[isZh ? "zh" : "en"]}
                  </div>
                </div>
                <MchBadge
                  tone={
                    selectedCell.status === "breach"
                      ? "vermilion"
                      : selectedCell.status === "strain"
                        ? "amber"
                        : "sync"
                  }
                >
                  {selectedCell.integrity}%
                </MchBadge>
              </div>
            </MchFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
