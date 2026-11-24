import { BellRing, CheckCircle2, KeyRound, Lock, Users } from "lucide-react";
import * as React from "react";
import { SmxAppShell, SmxBadge, SmxButton, SmxPanel, SmxSwitch, SmxTextField } from "../primitives";

const SHIFT_ROSTER = [
  {
    id: "OPS-4412",
    name: "M. Schneider",
    role: "Lead SCADA Engineer",
    zone: "HALL-A / HALL-B",
    active: true,
  },
  { id: "OPS-4198", name: "H. Weber", role: "Turbine Reliability", zone: "HALL-A", active: true },
  {
    id: "OPS-3920",
    name: "L. Hoffmann",
    role: "Safety Interlock Officer",
    zone: "PLANT-WIDE",
    active: false,
  },
];

export default function SiemensIxAuthAndSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";

  const [badgeId, setBadgeId] = React.useState("OPS-4412");
  const [writePin, setWritePin] = React.useState("");
  const [badgeError, setBadgeError] = React.useState<string | null>(null);
  const [pinError, setPinError] = React.useState<string | null>(null);
  const [verifying, setVerifying] = React.useState(false);
  const [unlocked, setUnlocked] = React.useState(false);

  const [rules, setRules] = React.useState({
    hornOnCritical: true,
    requireDualSign: true,
    autoArchiveLogs: true,
    fastPoll500ms: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^OPS-\d{4}$/.test(badgeId.trim())) {
      setBadgeError(
        isZh
          ? "工牌格式无效：请输入 OPS- 加四位数字（如 OPS-4412）。"
          : "Invalid badge format: enter OPS- followed by 4 digits (e.g. OPS-4412)."
      );
      invalid = true;
    } else {
      setBadgeError(null);
    }

    if (writePin.trim().length < 6) {
      setPinError(
        isZh
          ? "PLC 写入授权口令至少 6 位字符。"
          : "PLC write authorization key requires at least 6 characters."
      );
      invalid = true;
    } else {
      setPinError(null);
    }

    if (invalid) {
      setUnlocked(false);
      return;
    }

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setUnlocked(true);
    }, 520);
  };

  return (
    <SmxAppShell
      locale={locale}
      activeSection="auth"
      subtitle="SIL-3 SHIFT AUTHORIZATION & ESCALATION POLICY"
    >
      <div className="grid items-start gap-6 xl:grid-cols-12">
        {/* Left: Shift Operator Auth + Active Shift Roster */}
        <div className="min-w-0 space-y-5 xl:col-span-5">
          <SmxPanel
            elevated
            title={isZh ? "SCADA 写入权限解锁" : "SCADA WRITE AUTHORIZATION"}
            subtitle={isZh ? "OPC-UA 控制层双因子认证" : "Control-plane shift sign-in"}
            action={
              <SmxBadge tone={unlocked ? "mint" : "warning"} liveDot={unlocked}>
                {unlocked ? (isZh ? "写入已解锁" : "WRITE ARMED") : isZh ? "只读监控" : "READ ONLY"}
              </SmxBadge>
            }
          >
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <SmxTextField
                id="smx-badge-id"
                label={isZh ? "值班工程师工牌号" : "Shift Engineer Badge ID"}
                value={badgeId}
                onChange={(e) => {
                  setBadgeId(e.target.value.toUpperCase());
                  if (badgeError) setBadgeError(null);
                }}
                placeholder="OPS-4412"
                error={badgeError}
              />

              <SmxTextField
                id="smx-write-pin"
                type="password"
                label={isZh ? "PLC 写入硬件令牌" : "PLC Write Token"}
                value={writePin}
                onChange={(e) => {
                  setWritePin(e.target.value);
                  if (pinError) setPinError(null);
                }}
                placeholder="••••••"
                error={pinError}
                hint={
                  isZh
                    ? "输入 6 位及以上班组硬件令牌以开启寄存器写入权限"
                    : "Enter 6+ character hardware key to arm PLC write clearance"
                }
              />

              {badgeError || pinError ? (
                <div
                  role="alert"
                  style={{
                    backgroundColor: "var(--smx-alarm-soft)",
                    borderColor: "var(--smx-border-alarm)",
                    borderRadius: "var(--smx-radius-sm)",
                    color: "var(--smx-alarm-ink)",
                  }}
                  className="border px-3 py-2 text-xs font-bold"
                >
                  {isZh
                    ? "PLC 控制权核验失败，请检查工牌号与写入令牌。"
                    : "PLC clearance rejected. Review badge ID and write token above."}
                </div>
              ) : null}

              <SmxButton type="submit" variant="primary" loading={verifying} className="w-full">
                <KeyRound size={14} />
                <span>
                  {verifying
                    ? isZh
                      ? "正在核验控制权…"
                      : "Verifying Clearance…"
                    : isZh
                      ? "解锁当前班组 PLC 写入"
                      : "Unlock PLC Control Access"}
                </span>
              </SmxButton>

              {unlocked ? (
                <div
                  role="status"
                  style={{
                    backgroundColor: "var(--smx-mint-soft)",
                    borderColor: "var(--smx-mint)",
                    borderRadius: "var(--smx-radius-sm)",
                    color: "var(--smx-mint-ink)",
                  }}
                  className="flex items-center gap-2 border px-3 py-2 text-xs font-bold"
                >
                  <CheckCircle2 size={14} />
                  <span>
                    {isZh
                      ? `工牌 ${badgeId} 已获 HALL-A / HALL-B 参数写入授权。`
                      : `Badge ${badgeId} authorized for HALL-A / HALL-B PLC writes.`}
                  </span>
                </div>
              ) : null}
            </form>
          </SmxPanel>

          <SmxPanel
            title={isZh ? "当班主控室值守名册" : "ACTIVE CONTROL-ROOM ROSTER"}
            action={<Users size={14} className="text-[var(--smx-teal-ink)]" />}
          >
            <div className="space-y-2">
              {SHIFT_ROSTER.map((op) => (
                <div
                  key={op.id}
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-2 border px-3 py-2 text-xs"
                >
                  <div>
                    <div className="font-mono font-bold text-[var(--smx-ink)]">
                      {op.id} · {op.name}
                    </div>
                    <div className="text-[11px] text-[var(--smx-ink-muted)]">
                      {op.role} · {op.zone}
                    </div>
                  </div>
                  <SmxBadge tone={op.active ? "mint" : "neutral"} liveDot={op.active}>
                    {op.active ? (isZh ? "在岗" : "ON DUTY") : isZh ? "备班" : "STANDBY"}
                  </SmxBadge>
                </div>
              ))}
            </div>
          </SmxPanel>
        </div>

        {/* Right: Alarm Policy & Polling Settings */}
        <div className="min-w-0 xl:col-span-7">
          <SmxPanel title={isZh ? "工厂告警联锁与轮询策略" : "PLANT ALARM ESCALATION & POLLING"}>
            <div className="space-y-3">
              {[
                {
                  key: "hornOnCritical" as const,
                  zhTitle: "Critical 级喘振/超温触发主控室警笛",
                  enTitle: "Sound Control-Room Horn on Critical Trips",
                  zhDesc: "压缩机或汽轮机进入硬联锁停机时立即触发声光警报",
                  enDesc: "Activate audible annunciator immediately on hard safety trips",
                },
                {
                  key: "requireDualSign" as const,
                  zhTitle: "高危设定点修改强制双人确认",
                  enTitle: "Dual-Operator Confirmation for High-Load Writes",
                  zhDesc: "主进气调门超过 90% 时需要值长二次刷卡复核",
                  enDesc: "Require shift supervisor co-sign above 90% valve aperture",
                },
                {
                  key: "autoArchiveLogs" as const,
                  zhTitle: "每小时自动归档 OPC-UA 审计日志",
                  enTitle: "Hourly OPC-UA Audit Ledger Archival",
                  zhDesc: "按工业安全规范留存只读变更记录",
                  enDesc: "Persist immutable setpoint change ledger per plant policy",
                },
                {
                  key: "fastPoll500ms" as const,
                  zhTitle: "开启 500ms 高频振动波形采集",
                  enTitle: "Enable 500ms High-Frequency Vibration Polling",
                  zhDesc: "用于启停机过渡期的轴承谐波诊断",
                  enDesc: "Recommended during turbine ramp-up and bearing diagnostics",
                },
              ].map((item) => (
                <div
                  key={item.key}
                  style={{
                    backgroundColor: "var(--smx-bg-canvas)",
                    borderColor: "var(--smx-border)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-4 border p-3.5"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-ink)]">
                      {item.key === "requireDualSign" ? (
                        <Lock size={13} className="text-[var(--smx-teal-ink)]" />
                      ) : (
                        <BellRing size={13} className="text-[var(--smx-teal-ink)]" />
                      )}
                      <span>{isZh ? item.zhTitle : item.enTitle}</span>
                    </div>
                    <p className="mt-1 text-[11px] text-[var(--smx-ink-muted)]">
                      {isZh ? item.zhDesc : item.enDesc}
                    </p>
                  </div>
                  <SmxSwitch
                    checked={rules[item.key]}
                    onChange={(next) => setRules((prev) => ({ ...prev, [item.key]: next }))}
                    label={isZh ? item.zhTitle : item.enTitle}
                  />
                </div>
              ))}
            </div>
          </SmxPanel>
        </div>
      </div>
    </SmxAppShell>
  );
}
