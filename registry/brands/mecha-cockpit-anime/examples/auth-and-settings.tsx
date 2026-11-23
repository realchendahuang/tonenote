import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  MchAlertSwitcher,
  MchBadge,
  MchButton,
  MchFrame,
  MchHexEmblem,
  MchIcon,
  MchInput,
  MchToggle,
  mchAlertClass,
  type MchAlertMode,
  type MchLocale,
} from "../primitives";

export default function MechaCockpitAnimeAuthAndSettings({
  locale = "zh",
}: {
  locale?: MchLocale;
}) {
  const isZh = locale === "zh";
  const [alertMode, setAlertMode] = React.useState<MchAlertMode>("amber");
  const [pilotCallsign, setPilotCallsign] = React.useState("PILOT-07-AKIRA");
  const [plugKey, setPlugKey] = React.useState("AGS07-SYNC-946");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [unlocked, setUnlocked] = React.useState(false);

  const [hazardRails, setHazardRails] = React.useState(true);
  const [hexOverlay, setHexOverlay] = React.useState(true);
  const [harmonicSweep, setHarmonicSweep] = React.useState(true);
  const [manualPaperSync, setManualPaperSync] = React.useState(true);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = plugKey.trim();
    if (!cleaned.startsWith("AGS07-") || cleaned.length < 10) {
      setUnlocked(false);
      setKeyError(
        isZh
          ? "插入栓密钥被拒：必须以 AGS07- 开头且长度不少于 10 位。"
          : "Plug key rejected: must begin with AGS07- and be at least 10 characters."
      );
      return;
    }
    setKeyError(undefined);
    setUnlocked(true);
  };

  const cockpitManifest = JSON.stringify(
    {
      unit: "AIGIS-07",
      pilot: pilotCallsign.trim() || "PILOT-07-AKIRA",
      condition: alertMode === "vermilion" ? "CONDITION-RED-VERMILION" : "CONDITION-AMBER",
      jisHazardRails: hazardRails,
      honeycombOverlay: hexOverlay,
      harmonicWaveSweep: harmonicSweep,
      daylightManualLightSync: manualPaperSync,
      plugAuthorized: unlocked,
    },
    null,
    2
  );

  return (
    <div className={`mch-root ${mchAlertClass(alertMode)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <MchFrame active hazard={hazardRails}>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <MchHexEmblem className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="mch-mono text-[11px] font-bold tracking-[0.14em] text-[var(--mch-alert-text)] uppercase">
                  AIGIS-07 // PILOT PLUG AUTH & HUD CALIBRATION
                </div>
                <h1 className="mch-display text-[23px] font-bold text-[var(--mch-ink)] uppercase sm:text-[27px]">
                  {isZh ? "驾驶员插入栓鉴权与 HUD 校准" : "Pilot Plug Auth & HUD Calibration"}
                </h1>
              </div>
            </div>
            <MchAlertSwitcher mode={alertMode} onChange={setAlertMode} locale={locale} />
          </div>
        </MchFrame>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <MchFrame active={unlocked} hazard={hazardRails}>
              <form onSubmit={handleVerify} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <MchIcon icon={KeyRound} size="sm" className="text-[var(--mch-alert-text)]" />
                    <h2 className="mch-display text-[18px] font-bold text-[var(--mch-ink)] uppercase">
                      {isZh ? "插入栓神经启动许可" : "Entry Plug Neural Clearance"}
                    </h2>
                  </div>
                  <MchBadge tone={unlocked ? "sync" : "muted"}>
                    {unlocked ? (isZh ? "已解封" : "CLEARED") : isZh ? "待锁定" : "SEALED"}
                  </MchBadge>
                </div>

                <MchInput
                  id="mch-pilot-id"
                  label={isZh ? "驾驶员呼号" : "PILOT CALLSIGN"}
                  value={pilotCallsign}
                  onChange={(e) => setPilotCallsign(e.target.value)}
                  helper={
                    isZh
                      ? "同步写入三重演算合议审计日志"
                      : "Logged onto Tri-Core consensus telemetry"
                  }
                />

                <MchInput
                  id="mch-plug-key"
                  label={isZh ? "插入栓认证密钥（AGS07-*）" : "PLUG ACCESS KEY (AGS07-*)"}
                  value={plugKey}
                  onChange={(e) => {
                    setPlugKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "修改前缀可验证朱红无障碍报错，或一键填入示范密钥。"
                      : "Change prefix to trigger accessible vermilion alert, or autofill sample key."
                  }
                />

                <div className="flex flex-wrap gap-2 pt-1">
                  <MchButton type="submit" variant="primary">
                    <MchIcon icon={ShieldCheck} size="xs" />
                    <span>{isZh ? "核验神经密匙" : "AUTHORIZE PLUG"}</span>
                  </MchButton>
                  <MchButton
                    variant="outline"
                    onClick={() => {
                      setPlugKey("AGS07-SYNC-946");
                      setKeyError(undefined);
                    }}
                  >
                    {isZh ? "填入示范密钥" : "FILL DEMO KEY"}
                  </MchButton>
                  <MchButton
                    variant="ghost"
                    onClick={() => {
                      setPlugKey("BAD-PLUG");
                      setUnlocked(false);
                    }}
                  >
                    {isZh ? "触发报错态" : "TEST ERROR"}
                  </MchButton>
                </div>

                {unlocked ? (
                  <div
                    role="status"
                    className="mch-deck flex items-center gap-2 border-[var(--mch-sync)] px-3.5 py-2.5 text-[12.5px] font-medium text-[var(--mch-sync-text)]"
                  >
                    <MchIcon icon={Check} size="sm" className="shrink-0" />
                    <span>
                      {isZh
                        ? `插入栓权限已核准：${pilotCallsign || "PILOT-07"} 已接入 AIGIS-07 主神经总线。`
                        : `Plug clearance approved: ${pilotCallsign || "PILOT-07"} connected to AIGIS-07 neural bus.`}
                    </span>
                  </div>
                ) : null}
              </form>
            </MchFrame>
          </div>

          <div className="min-w-0 space-y-5 lg:col-span-6">
            <MchFrame hazard={hazardRails}>
              <div className="flex items-center gap-2">
                <MchIcon icon={Sliders} size="sm" className="text-[var(--mch-alert-text)]" />
                <h2 className="mch-display text-[18px] font-bold text-[var(--mch-ink)] uppercase">
                  {isZh ? "驾驶舱 HUD 显示校准" : "Cockpit HUD Display Calibration"}
                </h2>
              </div>
              <div className="mt-3 space-y-2.5">
                <MchToggle
                  label={isZh ? "JIS 斜纹警示顶条" : "JIS Diagonal Hazard Trim"}
                  description={
                    isZh
                      ? "在主指挥面板顶缘绘制 6px 警示斜纹"
                      : "Draws 6px hazard stripe trim along primary HUD rails"
                  }
                  checked={hazardRails}
                  onChange={setHazardRails}
                />
                <MchToggle
                  label={isZh ? "蜂巢阻隔单元叠加层" : "Honeycomb Containment Grid"}
                  description={
                    isZh
                      ? "保持 7 组六边形护盾实时遥测显影"
                      : "Keeps 7-cell hexagonal shield matrix visible"
                  }
                  checked={hexOverlay}
                  onChange={setHexOverlay}
                />
                <MchToggle
                  label={isZh ? "谐波参考曲线行波扫描" : "Harmonic Scope Wave Sweep"}
                  description={
                    isZh
                      ? "自动遵守系统减弱动态偏好"
                      : "Honors prefers-reduced-motion automatically"
                  }
                  checked={harmonicSweep}
                  onChange={setHarmonicSweep}
                />
                <MchToggle
                  label={isZh ? "日光整备手册浅色映射" : "Daylight Technical-Manual Light Sync"}
                  description={
                    isZh
                      ? "亮色模式切换为米白整备档案纸与深琥珀印刷墨"
                      : "Maps light polarity to warm technical manual paper & deep amber"
                  }
                  checked={manualPaperSync}
                  onChange={setManualPaperSync}
                />
              </div>
            </MchFrame>

            <MchFrame>
              <div className="flex items-center gap-2">
                <MchIcon icon={Terminal} size="sm" className="text-[var(--mch-alert-text)]" />
                <span className="mch-mono text-[11px] font-bold tracking-[0.12em] text-[var(--mch-ink-muted)] uppercase">
                  {isZh ? "实时驾驶舱配置 JSON" : "LIVE COCKPIT JSON MANIFEST"}
                </span>
              </div>
              <div className="mch-chamber mt-3 overflow-x-auto p-3.5">
                <pre className="mch-mono text-[11.5px] leading-[1.6] text-[var(--mch-ink-sub)]">
                  {cockpitManifest}
                </pre>
              </div>
            </MchFrame>
          </div>
        </div>
      </div>
    </div>
  );
}
