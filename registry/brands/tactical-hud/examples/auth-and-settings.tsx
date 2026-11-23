import * as React from "react";
import {
  AlertTriangle,
  CheckCircle2,
  Fingerprint,
  Lock,
  Scan,
  SlidersHorizontal,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  HudBadge,
  HudButton,
  HudChamferPanel,
  HudIcon,
  HudInput,
  HudRadarScope,
  HudReticleMark,
  HudTelemetryBar,
} from "../primitives";

type Locale = "zh" | "en";
type ClearanceTier = "TIER-2" | "TIER-4" | "TIER-5";
type ReticleDensity = "low" | "standard" | "dense";
type AlertAudioMode = "chime" | "ping" | "silent";

export default function TacticalHudAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: Locale;
}) {
  const isZh = locale === "zh";

  // Biometric Clearance Auth state
  const [tier, setTier] = React.useState<ClearanceTier>("TIER-4");
  const [callsign, setCallsign] = React.useState("CDR-KESTREL-09");
  const [authPin, setAuthPin] = React.useState("409-AEGIS");
  const [scanState, setScanState] = React.useState<"locked" | "scanning" | "granted">("locked");
  const [scanProgress, setScanProgress] = React.useState(0);
  const [errors, setErrors] = React.useState<{ callsign?: string; authPin?: string }>({});

  // Live HUD Calibration Controls
  const [reticleDensity, setReticleDensity] = React.useState<ReticleDensity>("standard");
  const [scanSweep, setScanSweep] = React.useState(true);
  const [alertAudio, setAlertAudio] = React.useState<AlertAudioMode>("ping");
  const [gridOverlay, setGridOverlay] = React.useState(true);
  const [highContrastBrackets, setHighContrastBrackets] = React.useState(true);

  React.useEffect(() => {
    if (scanState !== "scanning") return;
    const id = window.setInterval(() => {
      setScanProgress((prev) => {
        if (prev >= 100) {
          window.clearInterval(id);
          setScanState("granted");
          return 100;
        }
        return prev + 25;
      });
    }, 220);
    return () => window.clearInterval(id);
  }, [scanState]);

  const startBiometricScan = (e: React.FormEvent) => {
    e.preventDefault();
    if (scanState === "granted") {
      setScanState("locked");
      setScanProgress(0);
      return;
    }
    const nextErr: { callsign?: string; authPin?: string } = {};
    const cleanCall = callsign.trim().toUpperCase();
    if (cleanCall.length < 4 || !/^[A-Z0-9-]+$/.test(cleanCall)) {
      nextErr.callsign = isZh
        ? "呼号需至少 4 位字母/数字/连字符组合（如 CDR-KESTREL-09）。"
        : "Callsign must be >= 4 alphanumeric/hyphen chars (e.g. CDR-KESTREL-09).";
    }
    if (authPin.trim().length < 6) {
      nextErr.authPin = isZh
        ? "动态授权口令至少需要 6 位字符。"
        : "Authorization key must be at least 6 characters.";
    }
    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setScanState("locked");
      setScanProgress(0);
      return;
    }
    setErrors({});
    setScanProgress(15);
    setScanState("scanning");
  };

  const loadValidOperator = () => {
    setCallsign("CDR-KESTREL-09");
    setAuthPin("409-AEGIS");
    setErrors({});
  };

  return (
    <div
      className={[
        gridOverlay ? "hud-cockpit" : "hud-cockpit-plain",
        "min-h-full w-full px-3 py-5 sm:px-6 lg:px-8",
      ].join(" ")}
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Top Calibration Header */}
        <HudChamferPanel
          chamfer="sm"
          tone={scanState === "granted" ? "green" : "cyan"}
          innerClassName="px-4 py-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex min-w-0 items-center gap-2.5">
              <HudReticleMark className="h-6 w-6 shrink-0 text-[var(--hud-ink)]" />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--hud-font-display)" }}
                  className="truncate text-sm font-bold tracking-[0.06em] text-[var(--hud-ink)] uppercase"
                >
                  {isZh ? "生物特征权限核验与 HUD 光学标校" : "BIOMETRIC CLEARANCE & HUD CALIBRATION"}
                </div>
                <div className="truncate font-mono text-[10px] text-[var(--hud-ink-muted)] tabular-nums">
                  TERMINAL NODE 07 · {tier} · RETICLE {reticleDensity.toUpperCase()}
                </div>
              </div>
            </div>

            <HudBadge
              tone={
                scanState === "granted"
                  ? "green"
                  : scanState === "scanning"
                    ? "amber"
                    : "cyan"
              }
              pulse
            >
              {scanState === "granted"
                ? isZh
                  ? "权限已授予"
                  : "CLEARANCE GRANTED"
                : scanState === "scanning"
                  ? isZh
                    ? "虹膜扫描中"
                    : "SCANNING..."
                  : isZh
                    ? "等待核验"
                    : "LOCKED"}
            </HudBadge>
          </div>
        </HudChamferPanel>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Column: Biometric Clearance Auth Terminal */}
          <div className="min-w-0 lg:col-span-5">
            <HudChamferPanel
              chamfer="md"
              tone={scanState === "granted" ? "green" : scanState === "scanning" ? "amber" : "cyan"}
              reticles={highContrastBrackets}
              code="BIO-AUTH"
              title={isZh ? "生物特征权鉴终端" : "BIOMETRIC CLEARANCE"}
              innerClassName="space-y-4 p-4 sm:p-5"
            >
              {/* Biometric Scanner Viewport */}
              <div className="relative flex flex-col items-center justify-center overflow-hidden border border-[var(--hud-border)] bg-[var(--hud-bg-inset)] p-5">
                {scanState === "scanning" ? (
                  <span
                    aria-hidden="true"
                    className="hud-scan-line pointer-events-none absolute inset-x-0 top-0 h-1 bg-[var(--hud-amber)]"
                  />
                ) : null}

                <div
                  style={{
                    borderColor:
                      scanState === "granted"
                        ? "var(--hud-green)"
                        : scanState === "scanning"
                          ? "var(--hud-amber)"
                          : "var(--hud-cyan-border)",
                  }}
                  className="flex h-20 w-20 items-center justify-center border-2 bg-[var(--hud-bg-panel)]"
                >
                  <HudIcon
                    icon={
                      scanState === "granted"
                        ? CheckCircle2
                        : scanState === "scanning"
                          ? Scan
                          : Fingerprint
                    }
                    size="lg"
                    className={
                      scanState === "granted"
                        ? "text-[var(--hud-green-ink)]"
                        : scanState === "scanning"
                          ? "text-[var(--hud-amber-ink)]"
                          : "text-[var(--hud-cyan-ink)]"
                    }
                  />
                </div>

                <div className="mt-3 text-center font-mono text-[11px] font-semibold text-[var(--hud-ink)] uppercase tabular-nums">
                  {scanState === "granted"
                    ? `${callsign} · ${tier} VERIFIED`
                    : scanState === "scanning"
                      ? `RETINA / BIOMETRIC MATCH ${scanProgress}%`
                      : isZh
                        ? "请核验操作员呼号与权限等级"
                        : "VERIFY OPERATOR CALLSIGN & TIER"}
                </div>

                <div className="mt-3 w-full">
                  <HudTelemetryBar
                    label="BIOMETRIC MATCH"
                    value={scanState === "granted" ? 100 : scanProgress}
                    segments={10}
                    tone={scanState === "granted" ? "green" : "amber"}
                  />
                </div>
              </div>

              {/* Clearance Form */}
              <form onSubmit={startBiometricScan} noValidate className="space-y-3.5">
                {errors.callsign || errors.authPin ? (
                  <div
                    role="alert"
                    className="hud-lock-in flex flex-wrap items-center justify-between gap-2 border border-[var(--hud-crimson-border)] bg-[var(--hud-crimson-tint)] px-3 py-2 font-mono text-[10px] font-semibold text-[var(--hud-crimson-ink)]"
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <HudIcon icon={AlertTriangle} size="xs" />
                      <span>
                        {isZh ? "权鉴拒绝 · 请核对下方高亮字段" : "CLEARANCE REJECTED · CHECK FIELDS"}
                      </span>
                    </span>
                    <button
                      type="button"
                      onClick={loadValidOperator}
                      className="cursor-pointer underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hud-cyan)]"
                    >
                      {isZh ? "一键填入有效呼号" : "LOAD VALID"}
                    </button>
                  </div>
                ) : null}

                <div className="space-y-1.5">
                  <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                    {isZh ? "权限密级" : "CLEARANCE TIER"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(["TIER-2", "TIER-4", "TIER-5"] as ClearanceTier[]).map((tOption) => (
                      <button
                        key={tOption}
                        type="button"
                        onClick={() => setTier(tOption)}
                        className={[
                          "hud-btn min-w-0 cursor-pointer border py-1.5 font-mono text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hud-cyan)]",
                          tier === tOption
                            ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                            : "border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink-muted)]",
                        ].join(" ")}
                      >
                        {tOption}
                      </button>
                    ))}
                  </div>
                </div>

                <HudInput
                  id="hud-callsign"
                  type="text"
                  label={isZh ? "操作员呼号" : "OPERATOR CALLSIGN"}
                  value={callsign}
                  error={errors.callsign}
                  onChange={(e) => {
                    setCallsign(e.target.value);
                    if (errors.callsign) setErrors((p) => ({ ...p, callsign: undefined }));
                  }}
                />

                <HudInput
                  id="hud-auth-pin"
                  type="password"
                  label={isZh ? "动态授权密钥" : "AUTHORIZATION KEY"}
                  value={authPin}
                  error={errors.authPin}
                  onChange={(e) => {
                    setAuthPin(e.target.value);
                    if (errors.authPin) setErrors((p) => ({ ...p, authPin: undefined }));
                  }}
                />

                <HudButton
                  type="submit"
                  size="lg"
                  variant={scanState === "granted" ? "ghost" : "primary"}
                  loading={scanState === "scanning"}
                  className="w-full"
                >
                  <HudIcon icon={scanState === "granted" ? Lock : Scan} size="sm" />
                  {scanState === "scanning"
                    ? isZh
                      ? "正在进行虹膜比对..."
                      : "SCANNING BIOMETRICS..."
                    : scanState === "granted"
                      ? isZh
                        ? "注销并重新锁定座舱"
                        : "RE-LOCK COCKPIT TERMINAL"
                      : isZh
                        ? "启动生物特征扫描"
                        : "INITIATE BIOMETRIC SCAN"}
                </HudButton>
              </form>

              {scanState === "granted" ? (
                <div className="border border-[var(--hud-green)] bg-[var(--hud-green-tint)] px-3 py-2 font-mono text-[10px] text-[var(--hud-green-ink)] tabular-nums">
                  SESSION HASH :: 9F4E-22A1-88C0-{tier}
                </div>
              ) : null}
            </HudChamferPanel>
          </div>

          {/* Right Column: Live HUD Calibration Controls + Embedded Reticle Preview */}
          <div className="min-w-0 lg:col-span-7">
            <HudChamferPanel
              chamfer="md"
              tone="neutral"
              reticles={highContrastBrackets}
              code="OPT-CAL"
              title={isZh ? "HUD 光学与告警标校台" : "HUD CALIBRATION CONTROLS"}
              rightSlot={
                <HudIcon icon={SlidersHorizontal} size="xs" className="text-[var(--hud-cyan-ink)]" />
              }
              innerClassName="space-y-5 p-4 sm:p-5"
            >
              {/* Live Embedded Preview Driven by Controls Below */}
              <div className="grid gap-4 sm:grid-cols-12 sm:items-center">
                <div className="min-w-0 sm:col-span-6">
                  <HudRadarScope
                    threatLevel="nominal"
                    sweepActive={scanSweep}
                    density={reticleDensity}
                  />
                </div>

                <div className="min-w-0 space-y-3 sm:col-span-6">
                  {/* Reticle Density */}
                  <div className="space-y-1.5">
                    <div className="font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                      {isZh ? "准星刻度密度" : "RETICLE DENSITY"}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["low", "standard", "dense"] as ReticleDensity[]).map((d) => (
                        <button
                          key={d}
                          type="button"
                          onClick={() => setReticleDensity(d)}
                          className={[
                            "hud-btn min-w-0 border py-1.5 font-mono text-[10px] font-semibold uppercase",
                            reticleDensity === d
                              ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)] text-[var(--hud-cyan-ink)]"
                              : "border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink-muted)]",
                          ].join(" ")}
                        >
                          {d}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Alert Audio Cue */}
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] tracking-[0.14em] text-[var(--hud-ink-muted)] uppercase">
                      <HudIcon icon={alertAudio === "silent" ? VolumeX : Volume2} size="xs" />
                      {isZh ? "威胁告警提示音" : "ALERT AUDIO CUE"}
                    </div>
                    <div className="grid grid-cols-3 gap-1.5">
                      {(["chime", "ping", "silent"] as AlertAudioMode[]).map((mode) => (
                        <button
                          key={mode}
                          type="button"
                          onClick={() => setAlertAudio(mode)}
                          className={[
                            "hud-btn min-w-0 border py-1.5 font-mono text-[10px] font-semibold uppercase",
                            alertAudio === mode
                              ? "border-[var(--hud-amber-border)] bg-[var(--hud-amber-tint)] text-[var(--hud-amber-ink)]"
                              : "border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] text-[var(--hud-ink-muted)]",
                          ].join(" ")}
                        >
                          {mode}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Tactical Boolean Switches */}
              <div className="divide-y divide-[var(--hud-border-soft)] border-t border-[var(--hud-border-soft)] pt-2">
                {[
                  {
                    label: isZh ? "连续雷达扫描线 (3.6S)" : "Continuous Radar Scan Sweep (3.6s)",
                    desc: isZh
                      ? "实时启停上方预览雷达扫描旋转，遵循减少动态偏好。"
                      : "Toggles live SVG radar rotation in the preview scope above.",
                    checked: scanSweep,
                    onToggle: () => setScanSweep((v) => !v),
                  },
                  {
                    label: isZh ? "座舱背景坐标网格" : "Cockpit Coordinate Grid Overlay",
                    desc: isZh
                      ? "在指挥视窗底层叠加主副比例航电方位坐标格线。"
                      : "Overlays primary and minor azimuth coordinate gridlines across the flight viewport.",
                    checked: gridOverlay,
                    onToggle: () => setGridOverlay((v) => !v),
                  },
                  {
                    label: isZh ? "四角 L 形准星角标" : "Corner L-Bracket Lock Reticles",
                    desc: isZh
                      ? "在活跃切角面板四角显示高亮瞄准角标框架。"
                      : "Mounts precision corner L-bracket reticles on active chamfer modules.",
                    checked: highContrastBrackets,
                    onToggle: () => setHighContrastBrackets((v) => !v),
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between gap-4 py-3"
                  >
                    <div className="min-w-0">
                      <div className="font-mono text-xs font-semibold text-[var(--hud-ink)]">
                        {row.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--hud-ink-muted)]">
                        {row.desc}
                      </div>
                    </div>
                    <button
                      type="button"
                      role="switch"
                      aria-checked={row.checked}
                      aria-label={row.label}
                      onClick={row.onToggle}
                      className={[
                        "hud-btn relative inline-flex h-6 w-12 shrink-0 items-center border p-0.5",
                        row.checked
                          ? "border-[var(--hud-cyan)] bg-[var(--hud-cyan-tint)]"
                          : "border-[var(--hud-border)] bg-[var(--hud-bg-inset)]",
                      ].join(" ")}
                    >
                      <span
                        style={{
                          transform: row.checked ? "translateX(22px)" : "translateX(0)",
                          backgroundColor: row.checked
                            ? "var(--hud-cyan)"
                            : "var(--hud-ink-muted)",
                          transition: "transform var(--hud-dur-lock) var(--hud-ease-lock)",
                        }}
                        className="block h-4 w-4"
                      />
                    </button>
                  </div>
                ))}
              </div>

              {/* Calibration Output Strip */}
              <div className="flex flex-wrap items-center justify-between gap-2 border border-[var(--hud-border-soft)] bg-[var(--hud-bg-inset)] px-3.5 py-2.5 font-mono text-[10px] text-[var(--hud-cyan-ink)] tabular-nums">
                <span>
                  CAL :: RETICLE={reticleDensity.toUpperCase()} · SWEEP={scanSweep ? "ON" : "OFF"} ·
                  AUDIO={alertAudio.toUpperCase()}
                </span>
                <span>GRID={gridOverlay ? "AZIMUTH" : "OFF"}</span>
              </div>
            </HudChamferPanel>
          </div>
        </div>
      </div>
    </div>
  );
}
