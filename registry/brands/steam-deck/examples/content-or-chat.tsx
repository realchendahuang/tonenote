import {
  Activity,
  BatteryCharging,
  Cpu,
  Fan,
  Gauge,
  SlidersHorizontal,
  Thermometer,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmCompatBadge,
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

const FPS_STEPS = [30, 40, 45, 60, 90] as const;

export default function SteamDeckPerformanceHud({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [hudLevel, setHudLevel] = React.useState<OverlayLevel>("3");
  const [fpsCap, setFpsCap] = React.useState<number>(60);
  const [tdpWatts, setTdpWatts] = React.useState<number>(11);
  const [gpuMhz, setGpuMhz] = React.useState<number>(1200);
  const [scaling, setScaling] = React.useState<ScalingFilter>("fsr");
  const [perGameProfile, setPerGameProfile] = React.useState<boolean>(true);
  const [halfRateShading, setHalfRateShading] = React.useState<boolean>(false);
  const [allowTearing, setAllowTearing] = React.useState<boolean>(false);

  const frametimeMs = (1000 / fpsCap).toFixed(1);
  const totalDrawW = +(tdpWatts + 3.6 + (fpsCap >= 90 ? 1.4 : 0)).toFixed(1);
  const batteryHours = +(50 / totalDrawW).toFixed(1);
  const apuTempC = Math.round(52 + tdpWatts * 1.45 + (gpuMhz - 800) / 160);
  const fanRpm = Math.round(2400 + tdpWatts * 190);
  const gpuUtil = Math.min(98, Math.round(42 + fpsCap * 0.45 + (15 - tdpWatts) * 1.6));

  // Deterministic smooth frametime sparkline bars derived from FPS cap + TDP headroom
  const sparkBars = React.useMemo(() => {
    const jitter =
      tdpWatts < 7 && fpsCap >= 60
        ? [12, 18, 10, 22, 14, 24, 16, 20, 12, 19, 15, 21]
        : [2, 1, 2, 1, 3, 1, 2, 1, 2, 2, 1, 2];
    const basePct = Math.min(82, Math.max(24, Math.round((1000 / fpsCap) * 2.1)));
    return jitter.map((j, idx) => ({
      id: idx,
      heightPct: Math.min(95, basePct + j),
      stressed: tdpWatts < 7 && fpsCap >= 60 && j >= 18,
    }));
  }, [fpsCap, tdpWatts]);

  const applyBatteryPreset = () => {
    setFpsCap(40);
    setTdpWatts(8);
    setGpuMhz(1000);
    setScaling("fsr");
    setHalfRateShading(true);
  };

  const applyOledSmoothPreset = () => {
    setFpsCap(90);
    setTdpWatts(14);
    setGpuMhz(1500);
    setScaling("linear");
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
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <StmStatusBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Live Simulated Viewport + Gamescope Overlay Strip */}
          <div className="min-w-0 space-y-4 lg:col-span-7">
            <StmPanel
              hud
              accentTop
              title={isZh ? "Gamescope 实时性能监控浮层" : "Gamescope Live Performance Overlay"}
              subtitle={
                isZh
                  ? "Valkyrie Drift EX · 1280×800 OLED · 调整右侧 TDP/FPS 即时观察帧时间与续航。"
                  : "Valkyrie Drift EX · 1280×800 OLED · Adjust TDP/FPS controls to inspect frametime & battery."
              }
              headerRight={<StmCompatBadge status="verified" locale={locale} compact />}
            >
              <div className="space-y-4">
                {/* Simulated Game Stage with Corner Overlay HUD */}
                <div
                  style={{
                    backgroundColor: "var(--stm-surface-inset)",
                    borderColor: "var(--stm-border-strong)",
                    borderRadius: "var(--stm-radius-md)",
                  }}
                  className="space-y-3 border p-3.5"
                >
                  {/* Top Overlay Telemetry Strip (Reflects Overlay Level 0-4) */}
                  {hudLevel === "0" ? (
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="flex items-center justify-between text-[11px]"
                    >
                      <span>{isZh ? "浮层已隐藏 (Level 0)" : "Overlay Hidden (Level 0)"}</span>
                      <StmTag tone="neutral">1280×800</StmTag>
                    </div>
                  ) : (
                    <div
                      style={{
                        backgroundColor: "var(--stm-surface-hud)",
                        borderColor: "var(--stm-border)",
                        borderRadius: "var(--stm-radius-sm)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular flex flex-wrap items-center gap-x-3 gap-y-1.5 border px-3 py-2 text-[11px] font-semibold"
                    >
                      <span style={{ color: "var(--stm-verified-ink)" }}>FPS {fpsCap}</span>
                      {Number(hudLevel) >= 2 && (
                        <>
                          <span style={{ color: "var(--stm-telemetry-ink)" }}>
                            FT {frametimeMs}ms
                          </span>
                          <span style={{ color: "var(--stm-primary-ink)" }}>
                            GPU {gpuUtil}% · {gpuMhz}MHz
                          </span>
                        </>
                      )}
                      {Number(hudLevel) >= 3 && (
                        <>
                          <span style={{ color: "var(--stm-playable-ink)" }}>
                            TDP {tdpWatts}W ({totalDrawW}W)
                          </span>
                          <span style={{ color: "var(--stm-ink-secondary)" }}>
                            APU {apuTempC}°C
                          </span>
                        </>
                      )}
                      {Number(hudLevel) >= 4 && (
                        <>
                          <span style={{ color: "var(--stm-ink-muted)" }}>FAN {fanRpm} RPM</span>
                          <span style={{ color: "var(--stm-verified-ink)" }}>
                            BAT {batteryHours}h
                          </span>
                        </>
                      )}
                    </div>
                  )}

                  {/* Frametime Graph Bars */}
                  <div className="space-y-1.5">
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="stm-tabular flex items-center justify-between text-[10px] tracking-[0.06em] uppercase"
                    >
                      <span className="inline-flex items-center gap-1">
                        <StmIcon icon={Activity} size="xs" />
                        <span>
                          {isZh
                            ? "实时帧时间波形 (Frametime Pacing)"
                            : "Live Frametime Pacing Graph"}
                        </span>
                      </span>
                      <span style={{ color: "var(--stm-telemetry-ink)" }}>
                        {frametimeMs} ms · {scaling.toUpperCase()}
                      </span>
                    </div>
                    <div
                      style={{
                        backgroundColor: "var(--stm-surface-hud)",
                        borderColor: "var(--stm-border)",
                        borderRadius: "var(--stm-radius-sm)",
                      }}
                      className="flex h-24 items-end gap-1.5 border p-2.5"
                    >
                      {sparkBars.map((bar) => (
                        <div
                          key={bar.id}
                          style={{
                            height: `${bar.heightPct}%`,
                            backgroundColor: bar.stressed
                              ? "var(--stm-playable)"
                              : "var(--stm-telemetry)",
                            borderRadius: "2px 2px 0 0",
                            transition: "height var(--stm-dur-hud) var(--stm-ease-deck)",
                          }}
                          className="min-w-0 flex-1"
                        />
                      ))}
                    </div>
                  </div>

                  {/* Quick Hardware Readout Row */}
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    <StmTelemetryStat label="BATTERY" value={`${batteryHours}h`} tone="verified" />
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
                </div>

                {tdpWatts < 7 && fpsCap >= 60 ? (
                  <StmAlert
                    tone="playable"
                    title={
                      isZh
                        ? "检测到 TDP 功耗受限（帧时间波动）"
                        : "TDP Bottleneck Detected (Frametime Spikes)"
                    }
                  >
                    {isZh
                      ? `当前 ${tdpWatts}W 功耗墙不足以在 ${fpsCap} FPS 满载渲染，建议将帧率上限降至 40 FPS 或将 TDP 提升至 10W 以上。`
                      : `A ${tdpWatts}W cap starves ${fpsCap} FPS pacing. Lower the frame cap to 40 FPS or raise TDP above 10W.`}
                  </StmAlert>
                ) : (
                  <StmAlert
                    tone="verified"
                    title={
                      isZh
                        ? "帧时间曲线平稳 · 便携能效最佳区间"
                        : "Flat Frametime Pacing · Optimal Portable Efficiency"
                    }
                  >
                    {isZh
                      ? `当前配置预计续航 ${batteryHours} 小时，APU 温度维持在 ${apuTempC}°C，缩放滤镜 ${scaling.toUpperCase()} 已激活。`
                      : `Estimated ${batteryHours}h battery life at ${apuTempC}°C APU thermals with ${scaling.toUpperCase()} scaling active.`}
                  </StmAlert>
                )}
              </div>
            </StmPanel>
          </div>

          {/* Right: Quick Access Menu (QAM) Performance Drawer */}
          <div className="min-w-0 lg:col-span-5">
            <StmPanel
              hud
              title={
                <span className="inline-flex items-center gap-2">
                  <StmIcon icon={SlidersHorizontal} size="sm" />
                  <span>
                    {isZh ? "快捷菜单 · 性能调校抽屉" : "Quick Access · Performance Drawer"}
                  </span>
                </span>
              }
              headerRight={
                <StmTag tone="primary" dot>
                  {perGameProfile
                    ? isZh
                      ? "逐游戏档案"
                      : "Per-Game"
                    : isZh
                      ? "全局默认"
                      : "Global"}
                </StmTag>
              }
            >
              <div className="space-y-4">
                <StmSwitch
                  label={isZh ? "使用逐游戏性能配置档" : "Use Per-Game Profile"}
                  description={isZh ? "仅作用于 Valkyrie Drift EX" : "Scoped to Valkyrie Drift EX"}
                  checked={perGameProfile}
                  onChange={setPerGameProfile}
                />

                {/* Overlay Level Selector */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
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

                {/* Frame Limit Selector */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <span
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Gauge} size="xs" />
                      <span>{isZh ? "帧率与刷新率上限" : "Frame & Refresh Limit"}</span>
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
                          className="stm-deck-motion stm-focus-ring stm-tabular h-[30px] cursor-pointer border text-[12px] font-bold"
                        >
                          {step}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* TDP Limit Slider */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
                >
                  <div className="flex items-center justify-between text-[12px]">
                    <label
                      htmlFor="stm-tdp-slider"
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Zap} size="xs" />
                      <span>{isZh ? "TDP 功耗墙限制" : "Thermal Power (TDP) Limit"}</span>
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
                    min={3}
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
                    <span>3W ({isZh ? "超长续航" : "Silent"})</span>
                    <span>10W</span>
                    <span>15W ({isZh ? "满血释放" : "Max"})</span>
                  </div>
                </div>

                {/* Manual GPU Clock */}
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-[12px]">
                    <label
                      htmlFor="stm-gpu-slider"
                      style={{ color: "var(--stm-ink-secondary)" }}
                      className="inline-flex items-center gap-1.5 font-semibold"
                    >
                      <StmIcon icon={Cpu} size="xs" />
                      <span>{isZh ? "手动 GPU 频率锁定" : "Manual GPU Clock"}</span>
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

                {/* Scaling Filter */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
                >
                  <div
                    style={{ color: "var(--stm-ink-secondary)" }}
                    className="text-[12px] font-semibold"
                  >
                    {isZh ? "画面缩放滤镜" : "Scaling Filter"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {(["linear", "integer", "fsr", "nis"] as const).map((mode) => (
                      <StmTag key={mode} active={scaling === mode} onClick={() => setScaling(mode)}>
                        {mode.toUpperCase()}
                      </StmTag>
                    ))}
                  </div>
                </div>

                {/* Extra Toggles & Quick Presets */}
                <div
                  style={{ borderColor: "var(--stm-divider)" }}
                  className="space-y-2 border-t pt-3"
                >
                  <StmSwitch
                    label={isZh ? "半速率着色 (Half-Rate Shading)" : "Half-Rate Shading"}
                    checked={halfRateShading}
                    onChange={setHalfRateShading}
                  />
                  <StmSwitch
                    label={isZh ? "允许撕裂（降低输入延迟）" : "Allow Screen Tearing"}
                    checked={allowTearing}
                    onChange={setAllowTearing}
                  />
                  <div className="flex flex-wrap gap-2 pt-2">
                    <StmButton variant="verified" size="sm" onClick={applyBatteryPreset}>
                      {isZh ? "40Hz 续航预设" : "40Hz Battery Preset"}
                    </StmButton>
                    <StmButton variant="primary" size="sm" onClick={applyOledSmoothPreset}>
                      {isZh ? "90Hz OLED 丝滑预设" : "90Hz OLED Preset"}
                    </StmButton>
                  </div>
                </div>
              </div>
            </StmPanel>
          </div>
        </div>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "切换开关" : "Toggle" },
            {
              button: "X",
              label: isZh ? "40Hz 省电预设" : "40Hz Preset",
              onClick: applyBatteryPreset,
            },
            {
              button: "Y",
              label: isZh ? "90Hz 性能预设" : "90Hz Preset",
              onClick: applyOledSmoothPreset,
            },
            { button: "B", label: isZh ? "关闭浮层" : "Close QAM" },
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
