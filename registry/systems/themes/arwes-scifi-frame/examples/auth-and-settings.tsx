import {
  Check,
  CheckCircle2,
  Copy,
  Fingerprint,
  KeyRound,
  Sliders,
  Terminal,
  Wand2,
} from "lucide-react";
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

type ExportFmt = "ts" | "json";
type AnimatorPace = 120 | 240 | 400;

export default function ArwesSciFiFrameAuthAndSettings({ locale = "zh" }: { locale?: ArwLocale }) {
  const isZh = locale === "zh";
  const [tab, setTab] = React.useState<"clearance" | "calibrator">("clearance");

  // Bridge Officer Biometric & Cipher Auth state
  const [callsign, setCallsign] = React.useState("HELIOS-CMDR-04");
  const [stationRole, setStationRole] = React.useState<"COMMAND" | "NAVIGATION" | "ENGINEERING">(
    "COMMAND"
  );
  const [cipherKey, setCipherKey] = React.useState("ARW-9402-ORBIT");
  const [passcode, setPasscode] = React.useState("Vector#2099");
  const [errors, setErrors] = React.useState<{
    callsign?: string;
    cipherKey?: string;
    passcode?: string;
  }>({});
  const [cleared, setCleared] = React.useState(false);

  // Live Arwes Frame / Bleep / Animator Config Exporter state
  const [frameStyle, setFrameStyle] = React.useState<ArwFrameVariant>("kranox");
  const [frameTone, setFrameTone] = React.useState<"cyan" | "amber">("cyan");
  const [animatorMs, setAnimatorMs] = React.useState<AnimatorPace>(240);
  const [pulseBorder, setPulseBorder] = React.useState(false);
  const [audioBleeps, setAudioBleeps] = React.useState(true);
  const [staggerNodes, setStaggerNodes] = React.useState(true);
  const [exportFmt, setExportFmt] = React.useState<ExportFmt>("ts");
  const [copiedCfg, setCopiedCfg] = React.useState(false);

  function handleValidate(e: React.FormEvent) {
    e.preventDefault();
    const next: { callsign?: string; cipherKey?: string; passcode?: string } = {};
    if (callsign.trim().length < 4) {
      next.callsign = isZh ? "呼叫代号至少 4 个字符。" : "Callsign must be at least 4 characters.";
    }
    if (!/^ARW-[A-Z0-9-]{6,}$/i.test(cipherKey.trim())) {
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

  function handleDemoOfficer() {
    setCallsign("HELIOS-CMDR-04");
    setStationRole("COMMAND");
    setCipherKey("ARW-9402-ORBIT");
    setPasscode("Vector#2099");
    setErrors({});
    setCleared(true);
  }

  function handleTriggerFaults() {
    setCallsign("X");
    setCipherKey("INVALID");
    setPasscode("123");
    setCleared(false);
    setErrors({
      callsign: isZh ? "呼叫代号至少 4 个字符。" : "Callsign must be at least 4 characters.",
      cipherKey: isZh
        ? "轨道密匙必须以 ARW- 开头（例：ARW-9402-ORBIT）。"
        : "Orbital cipher must start with ARW- (e.g. ARW-9402-ORBIT).",
      passcode: isZh ? "安全口令长度不可少于 8 位。" : "Passcode must be at least 8 characters.",
    });
  }

  const exportedCode =
    exportFmt === "ts"
      ? `// Helios Arwes Deck — Frame / Bleep / Animator Config
export const arwesDeckConfig = {
  frame: "${frameStyle}" as const,
  channel: "${frameTone}" as const,
  animator: {
    durationMs: ${animatorMs},
    manager: "${staggerNodes ? "stagger" : "parallel"}",
    borderPulse: ${String(pulseBorder)},
  },
  bleeps: {
    enabled: ${String(audioBleeps)},
    masterGain: 0.42,
  },
} as const;`
      : JSON.stringify(
          {
            deck: "helios-arwes",
            frameTopology: frameStyle,
            illuminationChannel: frameTone,
            animator: {
              durationMs: animatorMs,
              manager: staggerNodes ? "stagger" : "parallel",
              borderPulse: pulseBorder,
            },
            bleeps: {
              enabled: audioBleeps,
              masterGain: 0.42,
            },
          },
          null,
          2
        );

  function handleCopyConfig() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(exportedCode).catch(() => {});
    }
    setCopiedCfg(true);
    window.setTimeout(() => setCopiedCfg(false), 1600);
  }

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1140px] px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant={frameStyle}
          tone={frameTone}
          pulse={pulseBorder}
          title={
            isZh
              ? "舰桥军官生物密匙鉴权与框体校准 // DECK CONFIG"
              : "BRIDGE OFFICER AUTH & ARWES FRAME CALIBRATOR"
          }
          tag={cleared ? "CLEARANCE // GRANTED" : `FRAME // ${frameStyle.toUpperCase()}`}
        >
          <div className="space-y-5">
            <ArwTabs
              value={tab}
              onChange={setTab}
              options={[
                {
                  value: "clearance",
                  label: isZh ? "01 · 舰桥生物密匙鉴权" : "01 · Officer Biometric Auth",
                  icon: KeyRound,
                },
                {
                  value: "calibrator",
                  label: isZh
                    ? "02 · 框体 / 音效 / Animator 导出"
                    : "02 · Frame & Animator Exporter",
                  icon: Sliders,
                },
              ]}
            />

            {tab === "clearance" ? (
              <form onSubmit={handleValidate} className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-7">
                  <ArwInput
                    label={isZh ? "舰桥军官呼号" : "BRIDGE OFFICER CALLSIGN"}
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    mono
                    error={errors.callsign}
                    validMessage={
                      cleared && !errors.callsign
                        ? isZh
                          ? "呼号已通过舰队花名册核验"
                          : "Callsign matched on Helios roster"
                        : undefined
                    }
                  />

                  <div>
                    <div className="arw-mono mb-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[var(--arw-cyan-text)]">
                      {isZh ? "舰桥执勤席位" : "BRIDGE DUTY STATION"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {(["COMMAND", "NAVIGATION", "ENGINEERING"] as const).map((role) => (
                        <ArwButton
                          key={role}
                          size="sm"
                          variant={stationRole === role ? "amber" : "ghost"}
                          onClick={() => setStationRole(role)}
                        >
                          {role}
                        </ArwButton>
                      ))}
                    </div>
                  </div>

                  <ArwInput
                    label={isZh ? "轨道访问密匙 (ARW-*)" : "ORBITAL CIPHER KEY (ARW-*)"}
                    value={cipherKey}
                    onChange={(e) => setCipherKey(e.target.value)}
                    mono
                    error={errors.cipherKey}
                    validMessage={
                      cleared && !errors.cipherKey
                        ? isZh
                          ? "量子密匙签名有效"
                          : "Quantum cipher signature valid"
                        : undefined
                    }
                  />

                  <ArwInput
                    label={isZh ? "指令安全口令" : "SECURITY PASSCODE"}
                    type="password"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    error={errors.passcode}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-1">
                    <ArwButton type="submit" variant="cyan">
                      <ArwIcon icon={Fingerprint} size="xs" />
                      <span>{isZh ? "核验生物密匙" : "VERIFY BIOMETRIC KEY"}</span>
                    </ArwButton>
                    <ArwButton variant="ghost" onClick={handleDemoOfficer}>
                      <ArwIcon icon={Wand2} size="xs" />
                      <span>{isZh ? "填入演示军官" : "DEMO FILL"}</span>
                    </ArwButton>
                    <ArwButton variant="amber" onClick={handleTriggerFaults}>
                      <span>{isZh ? "触发异常警报" : "TEST FAULTS"}</span>
                    </ArwButton>
                  </div>
                </div>

                {/* Right Biometric Reticle Scan Card */}
                <div className="min-w-0 lg:col-span-5">
                  <ArwFrame
                    variant="nefrex"
                    tone={cleared ? "cyan" : "amber"}
                    title={isZh ? "生物光学验证视窗" : "BIOMETRIC RETICLE SCAN"}
                    tag={stationRole}
                    elevated
                  >
                    <div className="space-y-4">
                      {/* Inline SVG Biometric Reticle */}
                      <div
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="flex items-center justify-center border py-4"
                      >
                        <svg
                          viewBox="0 0 120 120"
                          fill="none"
                          className="h-28 w-28"
                          role="img"
                          aria-label="Biometric reticle indicator"
                        >
                          <polygon
                            points="60,8 104,34 104,86 60,112 16,86 16,34"
                            stroke={cleared ? "var(--arw-nominal)" : "var(--arw-amber)"}
                            strokeWidth="1.4"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="30"
                            stroke="var(--arw-cyan)"
                            strokeWidth="1.1"
                            strokeDasharray="4 3"
                          />
                          <circle
                            cx="60"
                            cy="60"
                            r="14"
                            stroke={cleared ? "var(--arw-nominal)" : "var(--arw-amber)"}
                            strokeWidth="1.3"
                          />
                          <line
                            x1="60"
                            y1="16"
                            x2="60"
                            y2="34"
                            stroke="var(--arw-cyan)"
                            strokeWidth="1.1"
                          />
                          <line
                            x1="60"
                            y1="86"
                            x2="60"
                            y2="104"
                            stroke="var(--arw-cyan)"
                            strokeWidth="1.1"
                          />
                          <line
                            x1="16"
                            y1="60"
                            x2="34"
                            y2="60"
                            stroke="var(--arw-cyan)"
                            strokeWidth="1.1"
                          />
                          <line
                            x1="86"
                            y1="60"
                            x2="104"
                            y2="60"
                            stroke="var(--arw-cyan)"
                            strokeWidth="1.1"
                          />
                        </svg>
                      </div>

                      <div className="flex flex-wrap items-center gap-2">
                        <ArwBadge
                          tone={
                            cleared ? "nominal" : Object.keys(errors).length > 0 ? "alert" : "amber"
                          }
                        >
                          {cleared
                            ? isZh
                              ? "权限已授予"
                              : "CLEARANCE GRANTED"
                            : Object.keys(errors).length > 0
                              ? isZh
                                ? "密匙拒绝"
                                : "CIPHER REJECTED"
                              : isZh
                                ? "等待核验"
                                : "AWAITING SCAN"}
                        </ArwBadge>
                        <ArwBadge tone="cyan">{stationRole}</ArwBadge>
                      </div>

                      {cleared ? (
                        <div className="flex items-start gap-2 text-xs text-[var(--arw-nominal-text)]">
                          <ArwIcon icon={CheckCircle2} size="sm" className="mt-0.5" />
                          <span>
                            {isZh
                              ? `军官 ${callsign} 已解锁 ${stationRole} 席位权限，可前往校准器导出 Arwes 框体配置。`
                              : `Officer ${callsign} verified for ${stationRole}. Proceed to Calibrator to export deck config.`}
                          </span>
                        </div>
                      ) : (
                        <p className="text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                          {isZh
                            ? "请输入有效的舰桥呼号与 ARW-* 轨道量子密匙，异常凭据将以舰体红警框立即标示。"
                            : "Provide your bridge callsign and ARW-* orbital cipher key; invalid credentials highlight immediately in alert crimson."}
                        </p>
                      )}
                    </div>
                  </ArwFrame>
                </div>
              </form>
            ) : (
              <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
                <div className="min-w-0 space-y-4 lg:col-span-6">
                  <div>
                    <div className="arw-mono mb-2 text-[11px] font-bold uppercase text-[var(--arw-cyan-text)]">
                      {isZh ? "外框 SVG 几何形态 (5 种)" : "PARAMETRIC SVG FRAME TOPOLOGY"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(
                        ["octa", "kranox", "nefrex", "lines", "underline"] as ArwFrameVariant[]
                      ).map((v) => (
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
                        {isZh ? "电光青 (#26DAFD)" : "ELECTRIC CYAN"}
                      </ArwButton>
                      <ArwButton
                        size="sm"
                        variant={frameTone === "amber" ? "amber" : "ghost"}
                        onClick={() => setFrameTone("amber")}
                      >
                        {isZh ? "太阳琥珀 (#FFB833)" : "SOLAR AMBER"}
                      </ArwButton>
                    </div>
                  </div>

                  <div>
                    <div className="arw-mono mb-2 text-[11px] font-bold uppercase text-[var(--arw-cyan-text)]">
                      {isZh ? "Animator 点亮节拍" : "ANIMATOR ENTER DURATION"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {([120, 240, 400] as AnimatorPace[]).map((ms) => (
                        <ArwButton
                          key={ms}
                          size="sm"
                          variant={animatorMs === ms ? "amber" : "ghost"}
                          onClick={() => setAnimatorMs(ms)}
                        >
                          {ms}ms
                        </ArwButton>
                      ))}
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
                        {isZh ? "合成交互提示音 (Arwes Bleeps)" : "Synthesized UI Bleeps"}
                      </span>
                      <ArwToggle
                        checked={audioBleeps}
                        onChange={setAudioBleeps}
                        ariaLabel={isZh ? "合成提示音" : "UI bleeps"}
                      />
                    </div>
                    <div className="flex items-center justify-between gap-3 px-3.5 py-2.5 text-xs">
                      <span className="font-medium text-[var(--arw-ink)]">
                        {isZh ? "子节点交错序列点亮 (Stagger)" : "Staggered Animator Manager"}
                      </span>
                      <ArwToggle
                        checked={staggerNodes}
                        onChange={setStaggerNodes}
                        ariaLabel={isZh ? "交错序列点亮" : "Staggered animator"}
                      />
                    </div>
                  </div>
                </div>

                {/* Live Exportable Arwes Config */}
                <div className="min-w-0 lg:col-span-6">
                  <ArwFrame
                    variant="underline"
                    tone={frameTone}
                    title={exportFmt === "ts" ? "arwes.deck.config.ts" : "arwes.deck.config.json"}
                    tag={`${animatorMs}MS`}
                    elevated
                  >
                    <div className="space-y-3">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex gap-1.5">
                          <ArwButton
                            size="sm"
                            variant={exportFmt === "ts" ? "cyan" : "ghost"}
                            onClick={() => setExportFmt("ts")}
                          >
                            TypeScript
                          </ArwButton>
                          <ArwButton
                            size="sm"
                            variant={exportFmt === "json" ? "cyan" : "ghost"}
                            onClick={() => setExportFmt("json")}
                          >
                            JSON
                          </ArwButton>
                        </div>
                        <ArwButton size="sm" variant="amber" onClick={handleCopyConfig}>
                          <ArwIcon icon={copiedCfg ? Check : Copy} size="xs" />
                          <span>
                            {copiedCfg ? (isZh ? "已复制" : "COPIED") : isZh ? "复制配置" : "COPY"}
                          </span>
                        </ArwButton>
                      </div>

                      <pre
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="arw-mono m-0 overflow-x-auto border p-3.5 text-[11.5px] leading-relaxed text-[var(--arw-ink-secondary)]"
                      >
                        <code>{exportedCode}</code>
                      </pre>

                      <div className="arw-mono flex items-center justify-between text-[10.5px] text-[var(--arw-ink-muted)]">
                        <span className="inline-flex items-center gap-1.5">
                          <ArwIcon icon={Terminal} size="xs" />
                          <span>HELIOS // OS-9.4</span>
                        </span>
                        <span className="text-[var(--arw-cyan-text)]">
                          {frameStyle.toUpperCase()} · {frameTone.toUpperCase()}
                        </span>
                      </div>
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
