import {
  Activity,
  BatteryCharging,
  Bell,
  Cpu,
  Fan,
  Gauge,
  HelpCircle,
  Settings,
  SlidersHorizontal,
  Thermometer,
  Users,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmCompatBadge,
  StmGameArt,
  type StmGameArtId,
  StmGlyphBar,
  StmIcon,
  StmPanel,
  StmShoulderTabs,
  StmStatusBar,
  StmSwitch,
  StmTag,
  StmTelemetryStat,
} from "../primitives";

type OverlayLevel = "0" | "1" | "2" | "3" | "4";
type ScalingFilter = "linear" | "integer" | "fsr" | "nis";
type FanCurve = "quiet" | "balanced" | "performance";

const FPS_STEPS = [30, 40, 45, 60, 90] as const;

const LIVE_STAGES: {
  id: StmGameArtId;
  title: string;
  sceneLabel: { zh: string; en: string };
  baseGpuLoad: number;
  hudTag: string;
}[] = [
  {
    id: "valkyrie",
    title: "Valkyrie Drift EX",
    sceneLabel: { zh: "第 9 区 · 轨道峡谷竞速", en: "Sector 09 · Orbital Canyon Run" },
    baseGpuLoad: 52,
    hudTag: "LAP 2/3 · 842 KM/H",
  },
  {
    id: "bastion",
    title: "Hollow Bastion IX",
    sceneLabel: { zh: "月影堡垒 · 钟楼大厅", en: "Moonlit Keep · Belltower Hall" },
    baseGpuLoad: 38,
    hudTag: "HP 100% · SOUL 4,820",
  },
  {
    id: "kurogane",
    title: "Kurogane Blade Zero",
    sceneLabel: { zh: "绯红鸟居 · 决斗场", en: "Crimson Torii · Duel Arena" },
    baseGpuLoad: 58,
    hudTag: "POSTURE 92% · PARRY ×7",
  },
];

export default function SteamDeckPerformanceHud({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [stageIdx, setStageIdx] = React.useState(0);
  const [hudLevel, setHudLevel] = React.useState<OverlayLevel>("4");
  const [fpsCap, setFpsCap] = React.useState<number>(60);
  const [tdpWatts, setTdpWatts] = React.useState<number>(11);
  const [gpuMhz, setGpuMhz] = React.useState<number>(1200);
  const [scaling, setScaling] = React.useState<ScalingFilter>("fsr");
  const [fsrSharpness, setFsrSharpness] = React.useState<number>(3);
  const [fanCurve, setFanCurve] = React.useState<FanCurve>("balanced");
  const [perGameProfile, setPerGameProfile] = React.useState<boolean>(true);
  const [halfRateShading, setHalfRateShading] = React.useState<boolean>(false);
  const [allowTearing, setAllowTearing] = React.useState<boolean>(false);

  const stage = LIVE_STAGES[stageIdx];
  const starved = tdpWatts < 7 && fpsCap >= 60;
  const effectiveFps = starved ? Math.max(36, Math.round(fpsCap * (tdpWatts / 8.5))) : fpsCap;
  const frametimeMs = (1000 / effectiveFps).toFixed(1);
  const fanBonus = fanCurve === "performance" ? 650 : fanCurve === "quiet" ? -420 : 0;
  const totalDrawW = +(
    tdpWatts +
    3.5 +
    (fpsCap >= 90 ? 1.4 : 0) -
    (halfRateShading ? 0.6 : 0)
  ).toFixed(1);
  const batteryHours = +(50 / Math.max(5.2, totalDrawW)).toFixed(1);
  const apuTempC = Math.round(
    51 +
      tdpWatts * 1.45 +
      (gpuMhz - 800) / 180 -
      (fanCurve === "performance" ? 5 : fanCurve === "quiet" ? -4 : 0)
  );
  const fanRpm = Math.max(1800, Math.round(2350 + tdpWatts * 185 + fanBonus));
  const gpuUtil = Math.min(
    99,
    Math.round(
      stage.baseGpuLoad + fpsCap * 0.36 + (15 - tdpWatts) * 1.4 - (halfRateShading ? 6 : 0)
    )
  );
  const cpuUtil = Math.min(92, Math.round(24 + fpsCap * 0.25 + (15 - tdpWatts) * 0.7));

  // Real-time SVG frametime polyline points reacting to FPS cap, TDP & FSR
  const frametimePoints = React.useMemo(() => {
    const jitter = starved
      ? [36, 14, 42, 10, 38, 12, 44, 15, 34, 9, 41, 18, 35, 11, 39, 16]
      : fpsCap >= 90
        ? [31, 30, 31, 32, 30, 31, 31, 30, 32, 31, 30, 31, 31, 30, 32, 31]
        : [25, 25, 26, 25, 24, 25, 25, 26, 25, 25, 24, 25, 26, 25, 25, 25];
    return jitter.map((y, idx) => `${idx * 16},${y}`).join(" ");
  }, [fpsCap, starved]);

  const applyBatteryPreset = () => {
    setFpsCap(40);
    setTdpWatts(8);
    setGpuMhz(1000);
    setScaling("fsr");
    setFsrSharpness(4);
    setFanCurve("quiet");
    setHalfRateShading(true);
  };

  const applyBalancedPreset = () => {
    setFpsCap(60);
    setTdpWatts(11);
    setGpuMhz(1200);
    setScaling("fsr");
    setFsrSharpness(3);
    setFanCurve("balanced");
    setHalfRateShading(false);
  };

  const applyOledSmoothPreset = () => {
    setFpsCap(90);
    setTdpWatts(14);
    setGpuMhz(1500);
    setScaling("linear");
    setFsrSharpness(2);
    setFanCurve("performance");
    setHalfRateShading(false);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <StmStatusBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Full Live Simulated In-Game Viewport + Real-Time 4-Level MangoHud Overlay */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <StmPanel
              hud
              accentTop
              title={
                <span className="inline-flex items-center gap-2">
                  <StmIcon icon={Activity} size="sm" />
                  <span>{stage.title}</span>
                </span>
              }
              subtitle={stage.sceneLabel[locale]}
              headerRight={
                <div className="flex flex-wrap items-center gap-1.5">
                  <StmCompatBadge status="verified" locale={locale} compact />
                  <StmTag tone="telemetry">1280×800 OLED</StmTag>
                </div>
              }
              bodyClassName="p-3.5 space-y-3.5"
            >
              {/* Simulated In-Game 16:10 Stage with Live MangoHud Overlay */}
              <div
                style={{
                  borderColor: "var(--stm-border-strong)",
                  borderRadius: "var(--stm-radius-md)",
                  backgroundColor: "#081018",
                }}
                className="relative aspect-[16/10] w-full overflow-hidden border"
              >
                {/* Live Game Art Backdrop */}
                <StmGameArt artId={stage.id} className="h-full w-full" />

                {/* Subtle In-Game Diegetic Cockpit / Gameplay HUD Reticle */}
                <div className="pointer-events-none absolute inset-0">
                  <div
                    style={{
                      background:
                        "radial-gradient(circle at 50% 50%, transparent 44%, rgba(6, 10, 16, 0.56) 100%)",
                    }}
                    className="absolute inset-0"
                  />
                  {/* Bottom-right diegetic game HUD */}
                  <div
                    style={{
                      backgroundColor: "rgba(10, 15, 21, 0.72)",
                      borderColor: "rgba(92, 192, 255, 0.35)",
                      color: "#e2f1ff",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular absolute right-3 bottom-3 rounded-[4px] border px-2.5 py-1 text-[10px] font-bold tracking-[0.08em]"
                  >
                    {stage.hudTag}
                  </div>
                </div>

                {/* MangoHud / Gamescope 4-Level Overlay Directly Over Live Gameplay */}
                {hudLevel === "1" && (
                  <div
                    style={{
                      backgroundColor: "rgba(8, 13, 20, 0.82)",
                      color: starved ? "#fbd06b" : "#59bf40",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular absolute top-3 left-3 rounded-[4px] px-2 py-0.5 text-[13px] font-extrabold"
                  >
                    {effectiveFps}
                  </div>
                )}

                {hudLevel === "2" && (
                  <div
                    style={{
                      backgroundColor: "rgba(8, 13, 20, 0.86)",
                      borderColor: "rgba(240, 246, 252, 0.14)",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular absolute inset-x-3 top-3 flex flex-wrap items-center justify-between gap-2 rounded-[4px] border px-2.5 py-1.5 text-[10.5px] font-bold text-[#f0f6fc]"
                  >
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                      <span className="text-[#59bf40]">FPS {effectiveFps}</span>
                      <span className="text-[#7aeaf8]">{frametimeMs}ms</span>
                      <span className="text-[#99d6ff]">
                        GPU {gpuUtil}% {gpuMhz}MHz
                      </span>
                      <span className="text-[#c8d7e8]">CPU {cpuUtil}%</span>
                      <span className="text-[#fbd06b]">{totalDrawW}W</span>
                    </div>
                    <svg viewBox="0 0 240 48" className="h-4 w-20 shrink-0" aria-hidden="true">
                      <polyline
                        fill="none"
                        stroke={starved ? "#f5b700" : "#59bf40"}
                        strokeWidth="3"
                        points={frametimePoints}
                      />
                    </svg>
                  </div>
                )}

                {(hudLevel === "3" || hudLevel === "4") && (
                  <div
                    style={{
                      backgroundColor: "rgba(9, 15, 22, 0.88)",
                      borderColor: "rgba(92, 192, 255, 0.28)",
                      fontFamily: "var(--stm-font-mono)",
                    }}
                    className="stm-tabular absolute top-3 left-3 w-[235px] max-w-[calc(100%-24px)] space-y-1.5 rounded-[6px] border p-2.5 text-[10.5px] text-[#f0f6fc] shadow-lg"
                  >
                    <div className="flex items-center justify-between border-b border-white/10 pb-1">
                      <span className="font-bold text-[#99d6ff]">GAMESCOPE L{hudLevel}</span>
                      <span
                        className={
                          starved ? "font-bold text-[#fbd06b]" : "font-bold text-[#59bf40]"
                        }
                      >
                        {effectiveFps} FPS · {frametimeMs}ms
                      </span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0.5 text-[10px]">
                      <span className="text-[#99d6ff]">GPU {gpuUtil}%</span>
                      <span className="text-right text-[#c8d7e8]">
                        {gpuMhz}MHz · {apuTempC}°C
                      </span>
                      <span className="text-[#7aeaf8]">CPU {cpuUtil}%</span>
                      <span className="text-right text-[#c8d7e8]">TDP {tdpWatts}W</span>
                      <span className="text-[#fbd06b]">BATT {batteryHours}h</span>
                      <span className="text-right text-[#c8d7e8]">{totalDrawW}W Draw</span>
                      {hudLevel === "4" && (
                        <>
                          <span className="text-[#c8d7e8]">FAN {fanRpm}RPM</span>
                          <span className="text-right text-[#86eba6]">
                            {scaling.toUpperCase()}
                            {scaling === "fsr" ? ` S${fsrSharpness}` : ""}
                          </span>
                        </>
                      )}
                    </div>
                    {/* Live Frametime SVG Sparkline */}
                    <div className="rounded-[4px] bg-black/45 px-1.5 py-1">
                      <svg viewBox="0 0 240 48" className="h-8 w-full" aria-hidden="true">
                        <line
                          x1="0"
                          y1="25"
                          x2="240"
                          y2="25"
                          stroke="rgba(255,255,255,0.14)"
                          strokeDasharray="4 4"
                        />
                        <polyline
                          fill="none"
                          stroke={starved ? "#f5b700" : "#26c6da"}
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          points={frametimePoints}
                        />
                      </svg>
                    </div>
                  </div>
                )}

                {/* Stage Switcher Pills bottom-left */}
                <div className="absolute bottom-3 left-3 flex flex-wrap gap-1">
                  {LIVE_STAGES.map((st, idx) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setStageIdx(idx)}
                      style={{
                        backgroundColor:
                          idx === stageIdx ? "var(--stm-primary)" : "rgba(10, 15, 21, 0.78)",
                        color: idx === stageIdx ? "var(--stm-ink-on-primary)" : "#c8d7e8",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-focus-ring cursor-pointer rounded-[3px] px-2 py-0.5 text-[10px] font-bold"
                    >
                      0{idx + 1}
                    </button>
                  ))}
                </div>
              </div>

              {/* Compact Telemetry Readouts */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                <StmTelemetryStat label="EST. BATTERY" value={`${batteryHours}h`} tone="verified" />
                <StmTelemetryStat
                  label="TOTAL DRAW"
                  value={`${totalDrawW}`}
                  unit="W"
                  tone="primary"
                />
                <StmTelemetryStat
                  label="APU TEMP"
                  value={`${apuTempC}°C`}
                  tone={apuTempC > 75 ? "playable" : "neutral"}
                />
                <StmTelemetryStat label="FAN RPM" value={`${fanRpm}`} tone="telemetry" />
              </div>

              {starved ? (
                <StmAlert
                  tone="playable"
                  title={
                    isZh
                      ? "TDP 功耗受限 · 帧时间出现抖动"
                      : "TDP Headroom Bottleneck · Frametime Spikes"
                  }
                >
                  {isZh
                    ? `${tdpWatts}W 功耗墙不足以稳定维持 ${fpsCap} FPS，建议降至 40 FPS 或将 TDP 调高至 10W 以上。`
                    : `${tdpWatts}W cap cannot sustain ${fpsCap} FPS steadily. Drop to 40 FPS or raise TDP above 10W.`}
                </StmAlert>
              ) : (
                <StmAlert
                  tone="verified"
                  title={
                    isZh
                      ? `帧时间平滑锁定 ${frametimeMs}ms · 续航 ${batteryHours}h`
                      : `Flat ${frametimeMs}ms Pacing · ${batteryHours}h Battery Estimate`
                  }
                >
                  {isZh
                    ? `当前 ${scaling.toUpperCase()}${scaling === "fsr" ? `（锐度 ${fsrSharpness}/5）` : ""} 与 ${fanCurve} 风扇曲线使 APU 维持在 ${apuTempC}°C。`
                    : `${scaling.toUpperCase()}${scaling === "fsr" ? ` (Sharpness ${fsrSharpness}/5)` : ""} and ${fanCurve} fan curve hold APU thermals at ${apuTempC}°C.`}
                </StmAlert>
              )}
            </StmPanel>
          </div>

          {/* Right: Authentic SteamOS Quick Access Menu (•••) Performance Workbench */}
          <div className="min-w-0 lg:col-span-5">
            <section
              style={{
                backgroundColor: "var(--stm-surface-hud)",
                borderColor: "var(--stm-border)",
                borderRadius: "var(--stm-radius-lg)",
                boxShadow: "var(--stm-shadow-hud)",
              }}
              className="flex min-w-0 overflow-hidden border"
            >
              {/* Performance Blade Body */}
              <div className="min-w-0 flex-1 space-y-3.5 p-4">
                <div className="flex items-center justify-between gap-2">
                  <h2
                    style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                    className="inline-flex items-center gap-2 text-[15px] font-bold"
                  >
                    <StmIcon icon={SlidersHorizontal} size="sm" />
                    <span>{isZh ? "快捷菜单 (•••) · 性能" : "Quick Access (•••) · Perf"}</span>
                  </h2>
                  <StmTag tone="primary" dot>
                    {perGameProfile ? (isZh ? "逐游戏" : "Per-Game") : isZh ? "全局" : "Global"}
                  </StmTag>
                </div>

                <StmSwitch
                  label={isZh ? "使用逐游戏性能配置档" : "Use Per-Game Profile"}
                  description={stage.title}
                  checked={perGameProfile}
                  onChange={setPerGameProfile}
                />

                {/* Overlay Level 0-4 */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-1.5 border-t pt-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span style={{ color: "var(--stm-ink-secondary)" }} className="font-semibold">
                      {isZh ? "性能监控浮层级别" : "Performance Overlay Level"}
                    </span>
                    <span
                      style={{
                        color: "var(--stm-primary-ink)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="font-bold"
                    >
                      L{hudLevel}
                    </span>
                  </div>
                  <StmShoulderTabs
                    showShoulders={false}
                    value={hudLevel}
                    onChange={setHudLevel}
                    items={[
                      { id: "0", label: isZh ? "关" : "Off" },
                      { id: "1", label: "1" },
                      { id: "2", label: "2" },
                      { id: "3", label: "3" },
                      { id: "4", label: "4" },
                    ]}
                  />
                </div>

                {/* Frame Rate Limit */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-1.5 border-t pt-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Gauge} size="xs" />
                      <span>{isZh ? "帧率与刷新率上限" : "Frame Limit (Hz)"}</span>
                    </span>
                    <span
                      style={{
                        color: "var(--stm-verified-ink)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular font-bold"
                    >
                      {fpsCap} FPS ({frametimeMs}ms)
                    </span>
                  </div>
                  <div className="grid grid-cols-5 gap-1.5">
                    {FPS_STEPS.map((step) => {
                      const active = fpsCap === step;
                      return (
                        <button
                          key={step}
                          type="button"
                          onClick={() => setFpsCap(step)}
                          aria-pressed={active}
                          style={{
                            backgroundColor: active
                              ? "var(--stm-primary)"
                              : "var(--stm-surface-elevated)",
                            color: active ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
                            borderColor: active ? "transparent" : "var(--stm-border)",
                            borderRadius: "var(--stm-radius-xs)",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="stm-deck-motion stm-focus-ring stm-tabular h-[28px] cursor-pointer border text-[11.5px] font-bold"
                        >
                          {step}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TDP Limit (5W - 15W) */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-1.5 border-t pt-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <label
                      htmlFor="stm-tdp-slider"
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Zap} size="xs" />
                      <span>{isZh ? "TDP 功耗限制" : "TDP Wattage Limit"}</span>
                    </label>
                    <span
                      style={{
                        color: "var(--stm-primary-ink)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular font-bold"
                    >
                      {tdpWatts} W
                    </span>
                  </div>
                  <input
                    id="stm-tdp-slider"
                    type="range"
                    min={5}
                    max={15}
                    step={1}
                    value={tdpWatts}
                    onChange={(e) => setTdpWatts(Number(e.target.value))}
                    style={{ accentColor: "var(--stm-primary)" }}
                    className="stm-focus-ring w-full cursor-pointer"
                  />
                  <div
                    style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                    className="stm-tabular flex justify-between text-[10px]"
                  >
                    <span>5W</span>
                    <span>10W</span>
                    <span>15W</span>
                  </div>
                </div>

                {/* GPU Clock */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[12px]">
                    <label
                      htmlFor="stm-gpu-slider"
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Cpu} size="xs" />
                      <span>{isZh ? "手动 GPU 频率" : "Manual GPU Clock"}</span>
                    </label>
                    <span
                      style={{
                        color: "var(--stm-telemetry-ink)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular font-bold"
                    >
                      {gpuMhz} MHz
                    </span>
                  </div>
                  <input
                    id="stm-gpu-slider"
                    type="range"
                    min={600}
                    max={1600}
                    step={100}
                    value={gpuMhz}
                    onChange={(e) => setGpuMhz(Number(e.target.value))}
                    style={{ accentColor: "var(--stm-telemetry)" }}
                    className="stm-focus-ring w-full cursor-pointer"
                  />
                </div>

                {/* Scaling Filter + FSR Sharpness */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="text-[12px] font-semibold"
                    >
                      {isZh ? "缩放滤镜" : "Scaling Filter"}
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {(["linear", "integer", "fsr", "nis"] as const).map((mode) => (
                        <StmTag
                          key={mode}
                          active={scaling === mode}
                          onClick={() => setScaling(mode)}
                        >
                          {mode.toUpperCase()}
                        </StmTag>
                      ))}
                    </div>
                  </div>
                  {scaling === "fsr" && (
                    <div className="space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <label htmlFor="stm-fsr-sharp" style={{ color: "var(--stm-ink-muted)" }}>
                          {isZh ? "FSR 锐度" : "FSR Sharpness"}
                        </label>
                        <span
                          style={{
                            color: "var(--stm-primary-ink)",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="font-bold"
                        >
                          {fsrSharpness} / 5
                        </span>
                      </div>
                      <input
                        id="stm-fsr-sharp"
                        type="range"
                        min={0}
                        max={5}
                        step={1}
                        value={fsrSharpness}
                        onChange={(e) => setFsrSharpness(Number(e.target.value))}
                        style={{ accentColor: "var(--stm-primary)" }}
                        className="stm-focus-ring w-full cursor-pointer"
                      />
                    </div>
                  )}
                </div>

                {/* Fan Curve & Advanced Toggles */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2.5 border-t pt-3"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 text-[12px] font-semibold"
                    >
                      <StmIcon icon={Fan} size="xs" />
                      <span>{isZh ? "风扇曲线" : "Fan Curve"}</span>
                    </span>
                    <div className="flex gap-1">
                      {(
                        [
                          { id: "quiet", label: isZh ? "静音" : "Quiet" },
                          { id: "balanced", label: isZh ? "均衡" : "Balanced" },
                          { id: "performance", label: isZh ? "强冷" : "Max" },
                        ] as const
                      ).map((fc) => (
                        <StmTag
                          key={fc.id}
                          active={fanCurve === fc.id}
                          onClick={() => setFanCurve(fc.id)}
                        >
                          {fc.label}
                        </StmTag>
                      ))}
                    </div>
                  </div>

                  <StmSwitch
                    label={isZh ? "半速率着色 (HRS)" : "Half-Rate Shading"}
                    checked={halfRateShading}
                    onChange={setHalfRateShading}
                  />
                  <StmSwitch
                    label={isZh ? "允许撕裂（更低延迟）" : "Allow Screen Tearing"}
                    checked={allowTearing}
                    onChange={setAllowTearing}
                  />

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    <StmButton variant="verified" size="sm" onClick={applyBatteryPreset}>
                      {isZh ? "40Hz 续航" : "40Hz Eco"}
                    </StmButton>
                    <StmButton variant="default" size="sm" onClick={applyBalancedPreset}>
                      {isZh ? "60Hz 均衡" : "60Hz Bal"}
                    </StmButton>
                    <StmButton variant="primary" size="sm" onClick={applyOledSmoothPreset}>
                      {isZh ? "90Hz OLED" : "90Hz OLED"}
                    </StmButton>
                  </div>
                </div>
              </div>

              {/* SteamOS QAM Far-Right Icon Strip */}
              <div
                style={{
                  backgroundColor: "var(--stm-header-bg)",
                  borderColor: "var(--stm-divider)",
                }}
                className="hidden w-11 shrink-0 flex-col items-center gap-3.5 border-l py-4 sm:flex"
              >
                <span style={{ color: "var(--stm-ink-muted)" }}>
                  <StmIcon icon={Bell} size="sm" />
                </span>
                <span style={{ color: "var(--stm-ink-muted)" }}>
                  <StmIcon icon={Users} size="sm" />
                </span>
                <span style={{ color: "var(--stm-ink-muted)" }}>
                  <StmIcon icon={Settings} size="sm" />
                </span>
                <span
                  style={{
                    backgroundColor: "var(--stm-primary-soft)",
                    color: "var(--stm-primary-ink)",
                    borderRadius: "var(--stm-radius-xs)",
                  }}
                  className="p-1.5"
                >
                  <StmIcon icon={Gauge} size="sm" />
                </span>
                <span style={{ color: "var(--stm-ink-muted)" }}>
                  <StmIcon icon={HelpCircle} size="sm" />
                </span>
              </div>
            </section>
          </div>
        </div>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "切换开关" : "Toggle" },
            {
              button: "X",
              label: isZh ? "40Hz 续航预设" : "40Hz Eco",
              onClick: applyBatteryPreset,
            },
            {
              button: "Y",
              label: isZh ? "90Hz OLED 预设" : "90Hz OLED",
              onClick: applyOledSmoothPreset,
            },
            { button: "QAM", label: isZh ? "收起快捷菜单" : "Close QAM" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={Thermometer} size="xs" />
              <span>{apuTempC}°C</span>
              <StmIcon icon={Fan} size="xs" />
              <span>{fanRpm} RPM</span>
              <StmIcon icon={BatteryCharging} size="xs" />
              <span>{batteryHours}h</span>
            </>
          }
        />
      </div>
    </div>
  );
}
