import { CheckCircle2, KeyRound, Sliders } from "lucide-react";
import * as React from "react";
import {
  ArwBadge,
  ArwButton,
  ArwFrame,
  ArwIcon,
  ArwInput,
  ArwTabs,
  ArwToggle,
  type ArwFrameVariant,
  type ArwLocale,
} from "../primitives";

export default function ArwesSciFiFrameAuthAndSettings({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"clearance" | "calibrator">("clearance");

  const [callsign, setCallsign] = React.useState("HELIOS-CMDR-04");
  const [cipherKey, setCipherKey] = React.useState("ARW-9402-ORBIT");
  const [passcode, setPasscode] = React.useState("Vector#2099");
  const [errors, setErrors] = React.useState<{
    callsign?: string;
    cipherKey?: string;
    passcode?: string;
  }>({});
  const [cleared, setCleared] = React.useState(false);

  const [frameStyle, setFrameStyle] = React.useState<ArwFrameVariant>("kranox");
  const [frameTone, setFrameTone] = React.useState<"cyan" | "amber">("cyan");
  const [pulseBorder, setPulseBorder] = React.useState(false);
  const [audioBleeps, setAudioBleeps] = React.useState(true);

  function handleValidate(e: React.FormEvent) {
    e.preventDefault();
    const next: { callsign?: string; cipherKey?: string; passcode?: string } = {};
    if (callsign.trim().length < 4) {
      next.callsign = isZh ? "呼叫代号至少 4 个字符。" : "Callsign must be at least 4 characters.";
    }
    if (!/^ARW-[A-Z0-9-]+$/i.test(cipherKey.trim())) {
      next.cipherKey = isZh
        ? "轨道密匙必须以 ARW- 开头（例：ARW-9402-ORBIT）。"
        : "Orbital cipher must start with ARW- (e.g. ARW-9402-ORBIT).";
    }
    if (passcode.length < 8) {
      next.passcode = isZh
        ? "安全口令长度不可少于 8 位。"
        : "Passcode must be at least 8 characters.";
    }
    setErrors(next);
    setCleared(Object.keys(next).length === 0);
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1080px] px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant={frameStyle}
          tone={frameTone}
          pulse={pulseBorder}
          title={
            isZh ? "舰桥密匙认证与框体校准 // DECK CONFIG" : "BRIDGE CLEARANCE & FRAME CALIBRATOR"
          }
          tag={cleared ? "CLEARANCE // GRANTED" : "CLEARANCE // STANDBY"}
        >
          <div className="space-y-5">
            <ArwTabs
              value={tab}
              onChange={setTab}
              options={[
                {
                  value: "clearance",
                  label: isZh ? "舰桥密匙认证" : "Bridge Clearance",
                  icon: KeyRound,
                },
                {
                  value: "calibrator",
                  label: isZh ? "框体几何校准" : "Frame Calibrator",
                  icon: Sliders,
                },
              ]}
            />

            {tab === "clearance" ? (
              <form onSubmit={handleValidate} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <ArwInput
                    label={isZh ? "舰桥呼叫代号" : "BRIDGE CALLSIGN"}
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    mono
                    error={errors.callsign}
                  />
                  <ArwInput
                    label={isZh ? "轨道访问密匙 (ARW-*)" : "ORBITAL CIPHER KEY (ARW-*)"}
                    value={cipherKey}
                    onChange={(e) => setCipherKey(e.target.value)}
                    mono
                    error={errors.cipherKey}
                  />
                  <ArwInput
                    label={isZh ? "指令安全口令" : "SECURITY PASSCODE"}
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    error={errors.passcode}
                  />

                  <div className="flex flex-wrap items-center gap-2.5">
                    <ArwButton type="submit" variant="cyan">
                      <span>{isZh ? "校验并解锁舰桥" : "VERIFY & UNLOCK"}</span>
                    </ArwButton>
                    <ArwButton
                      variant="amber"
                      onClick={() => {
                        setCallsign("X");
                        setCipherKey("INVALID");
                        setPasscode("123");
                        setCleared(false);
                      }}
                    >
                      <span>{isZh ? "测试异常告警态" : "TRIGGER ALERTS"}</span>
                    </ArwButton>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <ArwFrame
                    variant="nefrex"
                    tone={cleared ? "cyan" : "amber"}
                    title={isZh ? "认证状态遥测" : "CLEARANCE STATUS"}
                    elevated
                  >
                    <div className="space-y-3">
                      <ArwBadge tone={cleared ? "nominal" : "amber"}>
                        {cleared
                          ? isZh
                            ? "权限已授予"
                            : "GRANTED"
                          : isZh
                            ? "等待鉴权"
                            : "AWAITING"}
                      </ArwBadge>
                      {cleared ? (
                        <div className="flex items-start gap-2 text-xs text-[var(--arw-nominal-text)]">
                          <ArwIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                          <span>
                            {isZh
                              ? "舰桥密匙校验通过，现可进入框体几何校准器切换 SVG 切角样式。"
                              : "Bridge cipher verified. Proceed to Frame Calibrator to configure SVG chamfer styles."}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                          {isZh
                            ? '每个密匙输入框均具备无障碍 role="alert" 错误提示与高对比度聚焦框。'
                            : 'All clearance fields enforce aria-invalid and role="alert" accessible diagnostics.'}
                        </p>
                      )}
                    </div>
                  </ArwFrame>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <div>
                    <div className="arw-mono mb-2 text-[11px] font-bold uppercase text-[var(--arw-cyan-text)]">
                      {isZh ? "外框 SVG 几何形态" : "PARAMETRIC FRAME TOPOLOGY"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["octa", "kranox", "nefrex", "lines"] as ArwFrameVariant[]).map((v) => (
                        <ArwButton
                          key={v}
                          size="sm"
                          variant={frameStyle === v ? "amber" : "cyan"}
                          onClick={() => setFrameStyle(v)}
                        >
                          {v.toUpperCase()}
                        </ArwButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="arw-mono mb-2 text-[11px] font-bold uppercase text-[var(--arw-cyan-text)]">
                      {isZh ? "主线框照明通道" : "ILLUMINATION CHANNEL"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ArwButton
                        size="sm"
                        variant={frameTone === "cyan" ? "cyan" : "ghost"}
                        onClick={() => setFrameTone("cyan")}
                      >
                        {isZh ? "电光青 (CYAN)" : "ELECTRIC CYAN"}
                      </ArwButton>
                      <ArwButton
                        size="sm"
                        variant={frameTone === "amber" ? "amber" : "ghost"}
                        onClick={() => setFrameTone("amber")}
                      >
                        {isZh ? "太阳琥珀 (AMBER)" : "SOLAR AMBER"}
                      </ArwButton>
                    </div>
                  </div>

                  <div
                    style={{
                      borderColor: "var(--arw-border-subtle)",
                      backgroundColor: "var(--arw-bg-elevated)",
                    }}
                    className="divide-y divide-[var(--arw-border-subtle)] border"
                  >
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                      <span className="font-medium text-[var(--arw-ink)]">
                        {isZh ? "边框能量脉冲呼吸" : "Wireframe Border Pulse"}
                      </span>
                      <ArwToggle
                        checked={pulseBorder}
                        onChange={setPulseBorder}
                        ariaLabel={isZh ? "边框脉冲" : "Border pulse"}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                      <span className="font-medium text-[var(--arw-ink)]">
                        {isZh ? "合成提示音反馈 (Arwes Bleeps)" : "Synthesized UI Bleeps"}
                      </span>
                      <ArwToggle
                        checked={audioBleeps}
                        onChange={setAudioBleeps}
                        ariaLabel={isZh ? "合成提示音" : "UI bleeps"}
                      />
                    </div>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-5">
                  <ArwFrame
                    variant="lines"
                    tone={frameTone}
                    title={isZh ? "实时令牌摘要" : "ACTIVE DECK CONFIG"}
                    elevated
                  >
                    <div className="arw-mono space-y-1.5 text-xs text-[var(--arw-ink-secondary)]">
                      <div>
                        frame_topology ={" "}
                        <span className="text-[var(--arw-cyan-text)]">{frameStyle}</span>
                      </div>
                      <div>
                        channel_tone ={" "}
                        <span className="text-[var(--arw-amber-text)]">{frameTone}</span>
                      </div>
                      <div>border_pulse = {String(pulseBorder)}</div>
                      <div>bleep_audio = {String(audioBleeps)}</div>
                    </div>
                  </ArwFrame>
                </div>
              </div>
            )}
          </div>
        </ArwFrame>
      </div>
    </div>
  );
}
