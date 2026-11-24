import {
  Check,
  Copy,
  Crosshair,
  KeyRound,
  ShieldCheck,
  Sliders,
  Terminal,
  Wand2,
} from "lucide-react";
import * as React from "react";
import {
  VctBadge,
  VctBeamPicker,
  VctButton,
  VctIcon,
  VctInput,
  VctPolyMark,
  VctToggle,
  VctWireframeBox,
  vctBeamClass,
  type VctBeamId,
  type VctGridDensity,
  type VctLocale,
} from "../primitives";

type PersistenceMode = "short" | "standard" | "storage";
type ConfigFormat = "json" | "vec";

const PERSISTENCE_SPEC: Record<
  PersistenceMode,
  { zh: string; en: string; ms: string; phosphor: string }
> = {
  short: { zh: "短余辉 (12ms)", en: "SHORT (12ms)", ms: "12ms", phosphor: "P11 Fast Blue-Cyan" },
  standard: {
    zh: "标准余辉 (45ms)",
    en: "STD (45ms)",
    ms: "45ms",
    phosphor: "P31 Medium Green-Cyan",
  },
  storage: {
    zh: "存储管 (180ms)",
    en: "STORAGE (180ms)",
    ms: "180ms",
    phosphor: "Tek-4010 Direct View",
  },
};

export default function CyberWireframeVectorAuthAndSettings({
  locale = "zh",
}: {
  locale?: VctLocale;
}) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [callsign, setCallsign] = React.useState("OPS-VECTOR-82");
  const [stationBay, setStationBay] = React.useState<"BAY-A" | "BAY-B" | "LAB-04">("BAY-A");
  const [keyCode, setKeyCode] = React.useState("VCT82-CRT-09");
  const [errorMsg, setErrorMsg] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  // Beam & Deflection Calibration Settings
  const [persistence, setPersistence] = React.useState<PersistenceMode>("standard");
  const [gridDensity, setGridDensity] = React.useState<VctGridDensity>("med");
  const [meshSweep, setMeshSweep] = React.useState(true);
  const [showCrosshairs, setShowCrosshairs] = React.useState(true);
  const [phosphorHalo, setPhosphorHalo] = React.useState(true);
  const [draftingSync, setDraftingSync] = React.useState(true);
  const [exportFmt, setExportFmt] = React.useState<ConfigFormat>("json");
  const [copiedCfg, setCopiedCfg] = React.useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!keyCode.trim().startsWith("VCT82-") || keyCode.trim().length < 10) {
      setVerified(false);
      setErrorMsg(
        isZh
          ? "操作员校准密匙无效：须以 VCT82- 开头且长度不少于 10 位。"
          : "Invalid calibration key: must start with VCT82- and be at least 10 characters."
      );
      return;
    }
    setErrorMsg(undefined);
    setVerified(true);
  }

  function handleDemoAutofill() {
    setCallsign("OPS-VECTOR-82");
    setStationBay("BAY-A");
    setKeyCode("VCT82-CRT-09");
    setErrorMsg(undefined);
    setVerified(true);
  }

  function handleTriggerInvalid() {
    setKeyCode("BAD-KEY");
    setVerified(false);
    setErrorMsg(
      isZh
        ? "操作员校准密匙无效：须以 VCT82- 开头且长度不少于 10 位。"
        : "Invalid calibration key: must start with VCT82- and be at least 10 characters."
    );
  }

  const exportedConfig =
    exportFmt === "json"
      ? JSON.stringify(
          {
            console: "vectra-82",
            stationBay,
            callsign: callsign || "OPS-GUEST",
            phosphorBeam: beam,
            phosphorPersistence: PERSISTENCE_SPEC[persistence].ms,
            gridDensity,
            strokeWidthPx: 1,
            solidFills: false,
            horizonMeshSweep: meshSweep,
            vertexCrosshairs: showCrosshairs,
            perimeterHalo: phosphorHalo,
            daylightPlotterMode: draftingSync,
          },
          null,
          2
        )
      : [
          `; VECTRA-82 DEFLECTION PROFILE (${stationBay})`,
          `SET_OPERATOR  ${callsign || "OPS-GUEST"}`,
          `SET_PHOSPHOR  ${beam.toUpperCase()} ; ${PERSISTENCE_SPEC[persistence].phosphor}`,
          `SET_DECAY     ${PERSISTENCE_SPEC[persistence].ms}`,
          `SET_GRID      ${gridDensity.toUpperCase()} SWEEP=${meshSweep ? "ON" : "OFF"}`,
          `SET_TICKS     ${showCrosshairs ? "CROSSHAIR_4X" : "NONE"}`,
          `SET_HALO      ${phosphorHalo ? "1PX_PERIMETER" : "OFF"}`,
          `COMMIT_YOKE   60.0HZ`,
        ].join("\n");

  function handleCopyConfig() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(exportedConfig).catch(() => {});
    }
    setCopiedCfg(true);
    window.setTimeout(() => setCopiedCfg(false), 1600);
  }

  const patternStep = gridDensity === "high" ? 16 : gridDensity === "low" ? 36 : 24;

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px]">
        <VctWireframeBox
          active={phosphorHalo}
          showCrosshairs={showCrosshairs}
          className="p-5 sm:p-6"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--vct-border)] pb-4">
            <div className="flex min-w-0 items-center gap-3">
              <VctPolyMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="vct-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--vct-beam-text)]">
                  VECTRA-82 OPERATOR DECK · DEFLECTION CALIBRATION
                </div>
                <h1 className="vct-display text-xl font-bold text-[var(--vct-ink)] sm:text-2xl">
                  {isZh
                    ? "操作员鉴权与电子束偏转校准台"
                    : "Vectra-82 Operator Calibration & Beam Config Deck"}
                </h1>
              </div>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Left Operator Clearance & Live Calibration Test Pattern */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <form onSubmit={handleSubmit} className="vct-chamber space-y-4 p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="vct-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--vct-ink)]">
                    <VctIcon icon={KeyRound} size="sm" className="text-[var(--vct-beam-text)]" />
                    {isZh ? "矢量控制台鉴权" : "OPERATOR SIGN-IN"}
                  </span>
                  <VctBadge tone={verified ? "emerald" : errorMsg ? "crimson" : "cyan"}>
                    {verified
                      ? isZh
                        ? "已解锁"
                        : "VERIFIED"
                      : errorMsg
                        ? isZh
                          ? "密匙错误"
                          : "REJECTED"
                        : isZh
                          ? "待核验"
                          : "STANDBY"}
                  </VctBadge>
                </div>

                <VctInput
                  label={isZh ? "操作员呼号" : "OPERATOR CALLSIGN"}
                  value={callsign}
                  onChange={(e) => setCallsign(e.target.value)}
                />

                <div className="space-y-1.5">
                  <div className="vct-mono text-[11px] font-semibold tracking-[0.05em] text-[var(--vct-ink-sub)]">
                    {isZh ? "CRT 机架席位" : "CRT STATION BAY"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {(["BAY-A", "BAY-B", "LAB-04"] as const).map((bay) => (
                      <VctButton
                        key={bay}
                        size="sm"
                        variant={stationBay === bay ? "solid" : "muted"}
                        onClick={() => setStationBay(bay)}
                      >
                        {bay}
                      </VctButton>
                    ))}
                  </div>
                </div>

                <VctInput
                  label={isZh ? "校准密匙（VCT82-*）" : "CALIBRATION KEY (VCT82-*)"}
                  value={keyCode}
                  onChange={(e) => {
                    setKeyCode(e.target.value);
                    if (errorMsg) setErrorMsg(undefined);
                  }}
                  error={errorMsg}
                  helper={
                    isZh
                      ? "输入合法 VCT82-* 密匙以解锁磁偏转写入权限"
                      : "Provide a valid VCT82-* clearance key to unlock yoke write access"
                  }
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <VctButton type="submit" variant="solid">
                    <VctIcon icon={ShieldCheck} size="sm" />
                    {isZh ? "锁定校准会话" : "AUTHORIZE BEAM"}
                  </VctButton>
                  <VctButton type="button" variant="outline" onClick={handleDemoAutofill}>
                    <VctIcon icon={Wand2} size="xs" />
                    {isZh ? "填入演示密匙" : "DEMO FILL"}
                  </VctButton>
                  <VctButton type="button" variant="muted" onClick={handleTriggerInvalid}>
                    {isZh ? "测试异常密匙" : "TEST FAULT"}
                  </VctButton>
                </div>

                {verified ? (
                  <div className="flex items-center gap-2 border border-[var(--vct-emerald)] bg-[var(--vct-emerald-soft)] p-3 text-xs font-medium text-[var(--vct-emerald-text)]">
                    <VctIcon icon={Check} size="sm" />
                    <span>
                      {isZh
                        ? `席位 ${stationBay} 操作员 ${callsign} 已获批，可导出偏转配置。`
                        : `${callsign} cleared on ${stationBay}. Live deflection config unlocked.`}
                    </span>
                  </div>
                ) : null}
              </form>

              {/* Live 1px CRT Calibration Test Pattern */}
              <div className="vct-chamber space-y-2.5 p-4">
                <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-muted)]">
                  <span>{isZh ? "实时偏转校准测试图" : "LIVE CALIBRATION TEST PATTERN"}</span>
                  <span className="text-[var(--vct-emerald-text)]">
                    {PERSISTENCE_SPEC[persistence].ms} · {gridDensity.toUpperCase()}
                  </span>
                </div>
                <div className="border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-2">
                  <svg
                    viewBox="0 0 240 120"
                    fill="none"
                    className="h-28 w-full"
                    role="img"
                    aria-label="CRT deflection test pattern"
                  >
                    {Array.from({ length: Math.floor(240 / patternStep) }).map((_, i) => (
                      <line
                        key={`vx-${i}`}
                        x1={(i + 1) * patternStep}
                        y1="6"
                        x2={(i + 1) * patternStep}
                        y2="114"
                        stroke="var(--vct-border-faint)"
                        strokeWidth="0.85"
                      />
                    ))}
                    {Array.from({ length: Math.floor(120 / patternStep) }).map((_, i) => (
                      <line
                        key={`vy-${i}`}
                        x1="6"
                        y1={(i + 1) * patternStep}
                        x2="234"
                        y2={(i + 1) * patternStep}
                        stroke="var(--vct-border-faint)"
                        strokeWidth="0.85"
                      />
                    ))}
                    <circle cx="120" cy="60" r="44" stroke="var(--vct-beam)" strokeWidth="1.2" />
                    <polygon
                      points="120,16 164,60 120,104 76,60"
                      stroke="var(--vct-emerald)"
                      strokeWidth="1"
                    />
                    <line
                      x1="12"
                      y1="60"
                      x2="228"
                      y2="60"
                      stroke="var(--vct-amber)"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                    <line
                      x1="120"
                      y1="8"
                      x2="120"
                      y2="112"
                      stroke="var(--vct-amber)"
                      strokeWidth="0.9"
                      strokeDasharray="3 3"
                    />
                    {showCrosshairs ? (
                      <>
                        <text
                          x="12"
                          y="18"
                          fill="var(--vct-beam-text)"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          +
                        </text>
                        <text
                          x="220"
                          y="18"
                          fill="var(--vct-beam-text)"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          +
                        </text>
                        <text
                          x="12"
                          y="110"
                          fill="var(--vct-beam-text)"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          +
                        </text>
                        <text
                          x="220"
                          y="110"
                          fill="var(--vct-beam-text)"
                          fontSize="10"
                          fontFamily="monospace"
                        >
                          +
                        </text>
                      </>
                    ) : null}
                  </svg>
                </div>
              </div>
            </div>

            {/* Right Deflection, Persistence, Grid Density & Live Export */}
            <div className="vct-chamber min-w-0 space-y-5 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="vct-mono inline-flex items-center gap-2 text-xs font-semibold text-[var(--vct-ink)]">
                  <VctIcon icon={Sliders} size="sm" className="text-[var(--vct-beam-text)]" />
                  {isZh
                    ? "电子束余辉、网格密度与偏转配置"
                    : "PERSISTENCE, GRID DENSITY & BEAM CONFIG"}
                </span>
                <VctBadge tone="muted">1PX · FILL NONE</VctBadge>
              </div>

              {/* Phosphor Persistence Selector */}
              <div className="space-y-2">
                <div className="vct-mono flex items-center justify-between text-[11px] text-[var(--vct-ink-sub)]">
                  <span>{isZh ? "荧光余辉衰减时间" : "PHOSPHOR PERSISTENCE DECAY"}</span>
                  <span className="text-[var(--vct-emerald-text)]">
                    {PERSISTENCE_SPEC[persistence].phosphor}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["short", "standard", "storage"] as PersistenceMode[]).map((mode) => (
                    <VctButton
                      key={mode}
                      size="sm"
                      variant={persistence === mode ? "solid" : "outline"}
                      onClick={() => setPersistence(mode)}
                    >
                      {isZh ? PERSISTENCE_SPEC[mode].zh : PERSISTENCE_SPEC[mode].en}
                    </VctButton>
                  ))}
                </div>
              </div>

              {/* Grid Density Selector */}
              <div className="space-y-2">
                <div className="vct-mono text-[11px] text-[var(--vct-ink-sub)]">
                  {isZh ? "透视网格与校准栅格密度" : "HORIZON & GRATICULE DENSITY"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["low", "med", "high"] as VctGridDensity[]).map((d) => (
                    <VctButton
                      key={d}
                      size="sm"
                      variant={gridDensity === d ? "solid" : "outline"}
                      onClick={() => setGridDensity(d)}
                    >
                      {d.toUpperCase()}
                    </VctButton>
                  ))}
                </div>
              </div>

              <div className="divide-y divide-[var(--vct-border)] border-y border-[var(--vct-border)]">
                <VctToggle
                  checked={meshSweep}
                  onChange={setMeshSweep}
                  label={isZh ? "三维透视地平线网匀速扫描" : "Perspective 3D Horizon Mesh Sweep"}
                  description={
                    isZh
                      ? "控制地平线网格 5.6s 匀速推进，保持稳定线性偏转速率。"
                      : "Drives steady 5.6s linear perspective grid sweep across the horizon."
                  }
                />
                <VctToggle
                  checked={showCrosshairs}
                  onChange={setShowCrosshairs}
                  label={isZh ? "四角 [+] 顶点准星刻度" : "Corner [+] Vertex Registration Ticks"}
                  description={
                    isZh
                      ? "在主线框视窗与测试图四角标注精准矢量顶点十字坐标。"
                      : "Marks primary wireframe frame corners and test patterns with [+] ticks."
                  }
                />
                <VctToggle
                  checked={phosphorHalo}
                  onChange={setPhosphorHalo}
                  label={isZh ? "激活线框 1px 磷光外晕" : "Active Wireframe Perimeter Halo"}
                  description={
                    isZh
                      ? "仅在激活外框上施加微弱阴极外晕，保持内部文字与坐标锐利。"
                      : "Applies subtle cathode glow strictly to active 1px outer frames."
                  }
                />
                <VctToggle
                  checked={draftingSync}
                  onChange={setDraftingSync}
                  label={isZh ? "工程绘图纸白昼自动切换" : "Daylight Drafting Plotter Mode"}
                  description={
                    isZh
                      ? "切换浅色模式时自动映射为工程青与示波翡翠绘图笔迹。"
                      : "Switches CRT beams to deep technical cyan and emerald plotter inks in daylight."
                  }
                />
              </div>

              {/* Live Vector Config Exporter */}
              <div className="space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="vct-mono inline-flex items-center gap-1.5 text-[11px] text-[var(--vct-ink-muted)]">
                    <VctIcon icon={Terminal} size="xs" />
                    <span>
                      {exportFmt === "json" ? "vectra82.deflection.json" : "vectra82.profile.vec"}
                    </span>
                  </div>
                  <div className="flex flex-wrap items-center gap-1.5">
                    <VctButton
                      size="sm"
                      variant={exportFmt === "json" ? "solid" : "muted"}
                      onClick={() => setExportFmt("json")}
                    >
                      JSON
                    </VctButton>
                    <VctButton
                      size="sm"
                      variant={exportFmt === "vec" ? "solid" : "muted"}
                      onClick={() => setExportFmt("vec")}
                    >
                      .VEC
                    </VctButton>
                    <VctButton size="sm" variant="outline" onClick={handleCopyConfig}>
                      <VctIcon icon={copiedCfg ? Check : Copy} size="xs" />
                      {copiedCfg ? (isZh ? "已复制" : "COPIED") : isZh ? "复制配置" : "COPY"}
                    </VctButton>
                  </div>
                </div>
                <pre className="vct-mono overflow-x-auto border border-[var(--vct-border)] bg-[var(--vct-bg-card)] p-3.5 text-[11.5px] leading-relaxed text-[var(--vct-ink-sub)]">
                  <code>{exportedConfig}</code>
                </pre>
                <div className="vct-mono flex items-center justify-end gap-1.5 text-[10.5px] text-[var(--vct-beam-text)]">
                  <VctIcon icon={Crosshair} size="xs" />
                  <span>
                    {stationBay} · {beam.toUpperCase()} · {PERSISTENCE_SPEC[persistence].ms}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </VctWireframeBox>
      </div>
    </div>
  );
}
