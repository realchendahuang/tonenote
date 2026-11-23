import { Check, KeyRound, ShieldCheck, Sliders, Terminal } from "lucide-react";
import * as React from "react";
import {
  BlmBadge,
  BlmButton,
  BlmChannelSwitcher,
  BlmIcon,
  BlmInput,
  BlmMedusaMark,
  BlmMembraneCard,
  BlmToggle,
  blmChannelClass,
  type BlmChannelId,
  type BlmLocale,
} from "../primitives";

export default function CyberBioluminescentAuthAndSettings({
  locale = "zh",
}: {
  locale?: BlmLocale;
}) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<BlmChannelId>("cyan");
  const [pilotCallsign, setPilotCallsign] = React.useState("ROV-PILOT-09");
  const [diveKey, setDiveKey] = React.useState("PLG04-ABYSS-72");
  const [keyError, setKeyError] = React.useState<string | undefined>(undefined);
  const [authorized, setAuthorized] = React.useState(false);

  const [membraneGlow, setMembraneGlow] = React.useState(true);
  const [sonarRipple, setSonarRipple] = React.useState(true);
  const [autoReefLight, setAutoReefLight] = React.useState(true);
  const [silentMode, setSilentMode] = React.useState(false);

  const handleAuthorize = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = diveKey.trim();
    if (!cleaned.startsWith("PLG04-") || cleaned.length < 10) {
      setAuthorized(false);
      setKeyError(
        isZh
          ? "潜航密匙无效：必须以 PLG04- 开头且长度不少于 10 位。"
          : "Invalid pilot key: must begin with PLG04- and be at least 10 characters."
      );
      return;
    }
    setKeyError(undefined);
    setAuthorized(true);
  };

  const configSnapshot = JSON.stringify(
    {
      station: "PELAGOS-IV",
      pilot: pilotCallsign.trim() || "ROV-PILOT-09",
      photophoreChannel: channel === "cyan" ? "472nm-medusa-cyan" : "418nm-pelagic-violet",
      membraneGlow,
      sonarRipple,
      coastalReefLightSync: autoReefLight,
      silentOpticalSampling: silentMode,
    },
    null,
    2
  );

  return (
    <div className={`blm-root ${blmChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <BlmMembraneCard active>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3">
              <BlmMedusaMark className="h-9 w-9 shrink-0" />
              <div className="min-w-0">
                <div className="blm-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--blm-channel-text)] uppercase">
                  PELAGOS-IV · PILOT ACCESS & CALIBRATION
                </div>
                <h1 className="blm-display text-[22px] font-bold text-[var(--blm-ink)] sm:text-[26px]">
                  {isZh ? "潜航员密钥验证与声呐校准" : "ROV Pilot Auth & Sonar Calibration"}
                </h1>
              </div>
            </div>
            <BlmChannelSwitcher channel={channel} onChange={setChannel} locale={locale} />
          </div>
        </BlmMembraneCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Pilot Access Form */}
          <div className="min-w-0 lg:col-span-6">
            <BlmMembraneCard active={authorized}>
              <form onSubmit={handleAuthorize} className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <BlmIcon icon={KeyRound} size="sm" className="text-[var(--blm-channel-text)]" />
                    <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                      {isZh ? "深潜控制席鉴权" : "Submersible Helm Access"}
                    </h2>
                  </div>
                  <BlmBadge tone={authorized ? "plankton" : "muted"}>
                    {authorized ? (isZh ? "已解锁" : "VERIFIED") : isZh ? "待核验" : "LOCKED"}
                  </BlmBadge>
                </div>

                <BlmInput
                  id="blm-pilot-callsign"
                  label={isZh ? "潜航员呼号" : "Pilot Callsign"}
                  value={pilotCallsign}
                  onChange={(e) => setPilotCallsign(e.target.value)}
                  helper={isZh ? "写入本潜次遥测日志头" : "Stamped onto dive telemetry logs"}
                />

                <BlmInput
                  id="blm-dive-key"
                  label={isZh ? "PELAGOS 潜航密匙（PLG04-*）" : "PELAGOS Dive Key (PLG04-*)"}
                  value={diveKey}
                  onChange={(e) => {
                    setDiveKey(e.target.value);
                    if (keyError) setKeyError(undefined);
                  }}
                  error={keyError}
                  helper={
                    isZh
                      ? "输入错误前缀可测试无障碍红色告警，或点击示范一键填入。"
                      : "Try removing PLG04- to test accessible alerts, or fill a demo key."
                  }
                />

                {authorized ? (
                  <div className="blm-deck flex items-center gap-2 p-3 text-[12.5px] font-medium text-[var(--blm-plankton-text)]">
                    <BlmIcon icon={ShieldCheck} size="sm" />
                    <span>
                      {isZh
                        ? `潜航席位 ${pilotCallsign} 已通过深渊耐压安全核验。`
                        : `Helm session ${pilotCallsign} verified for bathypelagic dispatch.`}
                    </span>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2.5 pt-1">
                  <BlmButton type="submit" variant="primary">
                    <BlmIcon icon={Check} size="sm" />
                    <span>{isZh ? "核验并接入 ROV" : "Verify & Link ROV"}</span>
                  </BlmButton>
                  <BlmButton
                    variant="outline"
                    onClick={() => {
                      setDiveKey("PLG04-MEDUSA-99");
                      setKeyError(undefined);
                      setAuthorized(true);
                    }}
                  >
                    {isZh ? "一键填入示范密匙" : "Fill Demo Key"}
                  </BlmButton>
                  <BlmButton
                    variant="ghost"
                    onClick={() => {
                      setDiveKey("BAD-KEY");
                      setAuthorized(false);
                      setKeyError(
                        isZh
                          ? "潜航密匙无效：必须以 PLG04- 开头且长度不少于 10 位。"
                          : "Invalid pilot key: must begin with PLG04- and be at least 10 characters."
                      );
                    }}
                  >
                    {isZh ? "触发报错示例" : "Test Error"}
                  </BlmButton>
                </div>
              </form>
            </BlmMembraneCard>
          </div>

          {/* Right: Telemetry Calibration Toggles & JSON Export */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <BlmMembraneCard>
              <div className="mb-3 flex items-center gap-2">
                <BlmIcon icon={Sliders} size="sm" className="text-[var(--blm-violet-text)]" />
                <h2 className="blm-display text-[17px] font-bold text-[var(--blm-ink)]">
                  {isZh ? "光学与声呐遥测偏好" : "Optical & Sonar Preferences"}
                </h2>
              </div>

              <div className="divide-y divide-[var(--blm-border-faint)]">
                <BlmToggle
                  checked={membraneGlow}
                  onChange={setMembraneGlow}
                  label={isZh ? "等深膜荧光辉光" : "Contour-Membrane Halo"}
                  description={
                    isZh
                      ? "在激活遥测舱板外缘投射水母青/浮游紫冷光晕。"
                      : "Project active cyan or violet bioluminescent halo around active panels."
                  }
                />
                <BlmToggle
                  checked={sonarRipple}
                  onChange={setSonarRipple}
                  label={isZh ? "声呐同心涟漪脉冲" : "Concentric Sonar Ripple"}
                  description={
                    isZh
                      ? "每 3.4 秒发射一轮声呐波纹（自动响应减弱动效）。"
                      : "Emit acoustic ping every 3.4s while respecting prefers-reduced-motion."
                  }
                />
                <BlmToggle
                  checked={autoReefLight}
                  onChange={setAutoReefLight}
                  label={isZh ? "浅礁白昼高对比同步" : "Coastal Reef Daylight Sync"}
                  description={
                    isZh
                      ? "上浮至甲板日光环境时无缝映射为浅礁雾白与深海青高对比模式。"
                      : "Map tokens cleanly to sunlit coastal reef mist and marine teal above deck."
                  }
                />
                <BlmToggle
                  checked={silentMode}
                  onChange={setSilentMode}
                  label={isZh ? "静默纯光采样模式" : "Silent Optical Sampling"}
                  description={
                    isZh
                      ? "降低推进器噪声，避免惊扰深海冠水母与管水母群落。"
                      : "Throttle thruster telemetry to avoid startling nearby medusa colonies."
                  }
                />
              </div>
            </BlmMembraneCard>

            <BlmMembraneCard>
              <div className="mb-2 flex items-center justify-between gap-2">
                <span className="blm-mono inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--blm-ink-muted)] uppercase">
                  <BlmIcon icon={Terminal} size="xs" className="text-[var(--blm-channel-text)]" />
                  <span>pelagos04.calibration.json</span>
                </span>
                <BlmBadge tone="violet">LIVE JSON</BlmBadge>
              </div>
              <div className="blm-chamber overflow-x-auto p-3">
                <pre className="blm-mono text-[11.5px] leading-[1.65] text-[var(--blm-ink-sub)]">
                  {configSnapshot}
                </pre>
              </div>
            </BlmMembraneCard>
          </div>
        </div>
      </div>
    </div>
  );
}
