import { BellRing, CheckCircle2, KeyRound, Lock, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  AstroBadge,
  AstroButton,
  AstroClock,
  AstroPanel,
  AstroSwitch,
  AstroTextField,
  OtnMark,
} from "../primitives";

export default function AstroAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [callsign, setCallsign] = React.useState("FLT-OPS-09");
  const [clearanceKey, setClearanceKey] = React.useState("");
  const [callsignError, setCallsignError] = React.useState<string | null>(null);
  const [keyError, setKeyError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);
  const [authenticated, setAuthenticated] = React.useState(false);

  const [showDoy, setShowDoy] = React.useState(true);
  const [alarmRules, setAlarmRules] = React.useState({
    criticalAudio: true,
    seriousAutoPage: true,
    cautionDigest: false,
    twoPersonLock: true,
  });

  const handleConsoleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    let hasError = false;
    if (!/^[A-Z]{3}-[A-Z]{3}-\d{2}$/.test(callsign.trim())) {
      setCallsignError(
        isZh
          ? "席位呼号格式应为 XXX-XXX-00（如 FLT-OPS-09）。"
          : "Callsign must follow XXX-XXX-00 format (e.g. FLT-OPS-09)."
      );
      hasError = true;
    } else {
      setCallsignError(null);
    }

    if (clearanceKey.trim().length < 8) {
      setKeyError(
        isZh
          ? "值守口令至少需要 8 位硬件令牌字符。"
          : "Clearance token must be at least 8 hardware-key characters."
      );
      hasError = true;
    } else {
      setKeyError(null);
    }

    if (hasError) {
      setAuthenticated(false);
      return;
    }

    setSubmitting(true);
    window.setTimeout(() => {
      setSubmitting(false);
      setAuthenticated(true);
    }, 550);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        color: "var(--ast-ink)",
        fontFamily: "var(--ast-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6"
    >
      <div className="mx-auto grid max-w-5xl items-start gap-6 lg:grid-cols-12">
        {/* Left: Operator Console Sign-In & Clearance Validation */}
        <div className="min-w-0 lg:col-span-5">
          <AstroPanel
            elevated
            title={isZh ? "飞控席位交接认证" : "FLIGHT CONSOLE HANDOVER"}
            subtitle={isZh ? "双因素值守席位核验" : "Hardware token shift authentication"}
          >
            <div className="mb-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <OtnMark className="h-7 w-7" />
                <span className="text-xs font-bold text-[var(--ast-ink)]">
                  {isZh ? "OTN 地面测控网" : "OTN GROUND OPS"}
                </span>
              </div>
              <AstroBadge status={authenticated ? "normal" : "standby"}>
                {authenticated
                  ? isZh
                    ? "席位已解锁"
                    : "SHIFT ACTIVE"
                  : isZh
                    ? "待交接"
                    : "STANDBY"}
              </AstroBadge>
            </div>

            <form onSubmit={handleConsoleAuth} noValidate className="space-y-4">
              <AstroTextField
                id="ast-callsign"
                label={isZh ? "值守席位呼号" : "Operator Callsign"}
                value={callsign}
                onChange={(e) => {
                  setCallsign(e.target.value.toUpperCase());
                  if (callsignError) setCallsignError(null);
                }}
                placeholder="FLT-OPS-09"
                error={callsignError}
              />

              <AstroTextField
                id="ast-clearance"
                type="password"
                label={isZh ? "硬件令牌值守密钥" : "Hardware Clearance Token"}
                value={clearanceKey}
                onChange={(e) => {
                  setClearanceKey(e.target.value);
                  if (keyError) setKeyError(null);
                }}
                placeholder="••••••••"
                error={keyError}
                hint={
                  isZh
                    ? "直接点击提交可触发字段级与表单级告警校验"
                    : "Submit blank to verify inline and form-level error alerts"
                }
              />

              {callsignError || keyError ? (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "var(--ast-status-critical-soft)",
                    borderColor: "var(--ast-status-critical)",
                    borderRadius: "var(--ast-radius-sm)",
                    color: "var(--ast-status-critical-ink)",
                  }}
                  className="border px-3 py-2 text-xs font-semibold"
                >
                  {isZh
                    ? "席位认证未通过，请修正上方标红字段后重试。"
                    : "Clearance check failed. Correct the highlighted fields above."}
                </div>
              ) : null}

              <AstroButton type="submit" variant="primary" loading={submitting} className="w-full">
                <KeyRound size={14} />
                <span>
                  {submitting
                    ? isZh
                      ? "正在核验席位权限…"
                      : "Verifying Clearance…"
                    : isZh
                      ? "接管当前测控席位"
                      : "Assume Console Watch"}
                </span>
              </AstroButton>

              {authenticated ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--ast-status-normal-soft)",
                    borderColor: "var(--ast-status-normal)",
                    borderRadius: "var(--ast-radius-sm)",
                    color: "var(--ast-status-normal-ink)",
                  }}
                  className="flex items-center gap-2 border px-3 py-2 text-xs font-semibold"
                >
                  <CheckCircle2 size={14} />
                  <span>
                    {isZh
                      ? `席位 ${callsign} 已获得 S/X 波段指令授权。`
                      : `Console ${callsign} cleared for S/X-band command uplink.`}
                  </span>
                </div>
              ) : null}
            </form>
          </AstroPanel>
        </div>

        {/* Right: Alarm Routing & Clock Preferences */}
        <div className="min-w-0 space-y-5 lg:col-span-7">
          <AstroPanel
            title={isZh ? "六级告警路由与值守偏好" : "SEVERITY ALARM ROUTING & CLOCK"}
            action={<AstroClock showDoy={showDoy} />}
          >
            <div className="space-y-3">
              {[
                {
                  key: "criticalAudio" as const,
                  title: {
                    zh: "Critical 危急级声光强提醒",
                    en: "Critical Audible Klaxon & Banner",
                  },
                  desc: {
                    zh: "星敏感器失锁或链路中断时立即触发控制台蜂鸣与顶栏置顶",
                    en: "Trigger console alert chime and pinned banner on Critical faults",
                  },
                },
                {
                  key: "seriousAutoPage" as const,
                  title: {
                    zh: "Serious 严重级自动呼叫值班主管",
                    en: "Auto-Page Shift Lead on Serious",
                  },
                  desc: {
                    zh: "超过 120 秒未确认的 Serious 级告警自动转交热备席位",
                    en: "Escalate unacknowledged Serious alerts after 120 seconds",
                  },
                },
                {
                  key: "cautionDigest" as const,
                  title: {
                    zh: "Caution 注意级合并为 15 分钟摘要",
                    en: "Batch Caution Notices (15m Digest)",
                  },
                  desc: {
                    zh: "降低夜间低优先级遥测漂移导致的告警疲劳",
                    en: "Reduce operator alarm fatigue on minor thermal/SNR drifts",
                  },
                },
                {
                  key: "twoPersonLock" as const,
                  title: {
                    zh: "强制双人复核指令发射锁",
                    en: "Enforce Two-Person Uplink Interlock",
                  },
                  desc: {
                    zh: "涉及轨道姿态修改的上行指令需副席位二次签名",
                    en: "Require co-operator confirmation before attitude maneuvers",
                  },
                },
              ].map((row) => (
                <div
                  key={row.key}
                  style={{
                    backgroundColor: "var(--ast-bg-canvas)",
                    borderColor: "var(--ast-border)",
                    borderRadius: "var(--ast-radius-md)",
                  }}
                  className="flex items-center justify-between gap-4 border p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--ast-ink)]">
                      {row.key === "twoPersonLock" ? (
                        <Lock size={13} className="text-[var(--ast-accent)]" />
                      ) : (
                        <BellRing size={13} className="text-[var(--ast-accent)]" />
                      )}
                      <span>{isZh ? row.title.zh : row.title.en}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--ast-ink-muted)]">
                      {isZh ? row.desc.zh : row.desc.en}
                    </p>
                  </div>
                  <AstroSwitch
                    checked={alarmRules[row.key]}
                    onChange={(next) => setAlarmRules((prev) => ({ ...prev, [row.key]: next }))}
                    label={isZh ? row.title.zh : row.title.en}
                  />
                </div>
              ))}

              <div
                style={{
                  backgroundColor: "var(--ast-bg-elevated)",
                  borderColor: "var(--ast-border)",
                  borderRadius: "var(--ast-radius-md)",
                }}
                className="flex items-center justify-between gap-4 border p-3.5"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold text-[var(--ast-ink)]">
                    <ShieldCheck size={13} className="text-[var(--ast-status-normal-ink)]" />
                    <span>
                      {isZh
                        ? "在全局状态栏显示年积日 (DOY)"
                        : "Show Day-of-Year (DOY) in UTC Clock"}
                    </span>
                  </div>
                  <p className="mt-1 text-[11px] text-[var(--ast-ink-muted)]">
                    {isZh
                      ? "遵循航天任务标准格式 2026 · DOY 327 14:22:09 UTC"
                      : "Follows mission-control epoch format 2026 · DOY 327 14:22:09 UTC"}
                  </p>
                </div>
                <AstroSwitch
                  checked={showDoy}
                  onChange={setShowDoy}
                  label={isZh ? "显示年积日" : "Show DOY"}
                />
              </div>
            </div>
          </AstroPanel>
        </div>
      </div>
    </div>
  );
}
