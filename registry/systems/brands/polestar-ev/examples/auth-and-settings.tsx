import {
  BatteryCharging,
  CheckCircle2,
  KeyRound,
  ShieldCheck,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import * as React from "react";
import {
  NordAxisMark,
  PlsAlert,
  PlsBadge,
  PlsButton,
  PlsIcon,
  PlsInput,
  PlsPanel,
  PlsSegmented,
  PlsSwitch,
} from "../primitives";

export default function PolestarHmiHandoverSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [onePedal, setOnePedal] = React.useState<"off" | "low" | "standard">("standard");
  const [steering, setSteering] = React.useState<"light" | "standard" | "firm">("firm");
  const [chargeLimit, setChargeLimit] = React.useState<80 | 90 | 100>(90);
  const [precondition, setPrecondition] = React.useState(true);
  const [creepMode, setCreepMode] = React.useState(false);

  const [orderRef, setOrderRef] = React.useState("NS4-GBG-2026-0842");
  const [ownerEmail, setOwnerEmail] = React.useState("linnea.lindqvist@nordstjarna.example");
  const [errors, setErrors] = React.useState<{ order?: string; email?: string }>({});
  const [saving, setSaving] = React.useState(false);
  const [paired, setPaired] = React.useState(false);

  const validateAndPair = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { order?: string; email?: string } = {};
    if (!/^NS[234]-[A-Z]{3}-\d{4}-\d{4}$/.test(orderRef.trim())) {
      nextErr.order = isZh
        ? "请输入规范交付编码（例如 NS4-GBG-2026-0842）。"
        : "Enter a valid handover chassis code (e.g. NS4-GBG-2026-0842).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail.trim())) {
      nextErr.email = isZh
        ? "车主账户邮箱格式无效，请检查 @ 与域名。"
        : "Owner email address is invalid; check @ and domain.";
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) {
      setPaired(false);
      return;
    }
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setPaired(true);
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pls-bg)",
        color: "var(--pls-ink)",
        fontFamily: "var(--pls-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top HMI Settings Bar */}
        <header
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3.5 sm:px-5"
        >
          <div className="flex items-center gap-3">
            <NordAxisMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                className="text-[10px] tracking-[0.14em] uppercase"
              >
                {isZh ? "座舱 HMI 驾驶偏好与车主密钥" : "COCKPIT HMI PREFERENCES & DIGITAL KEY"}
              </div>
              <h1 className="text-[18px] font-semibold tracking-[-0.02em] sm:text-[20px]">
                {isZh ? "驾驶标定与交付绑定" : "Drive Calibration & Handover Pairing"}
              </h1>
            </div>
          </div>

          <PlsBadge tone={paired ? "success" : "gold"} mono>
            <PlsIcon icon={paired ? CheckCircle2 : KeyRound} size="xs" />
            {paired
              ? isZh
                ? "数字钥匙已同步"
                : "DIGITAL KEY SYNCED"
              : isZh
                ? "待完成交付配对"
                : "AWAITING HANDOVER"}
          </PlsBadge>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: HMI Cockpit Driving & Charging Preferences */}
          <div className="space-y-5 lg:col-span-7">
            <PlsPanel
              eyebrow={isZh ? "HMI 01 · 底盘与单踏板设定" : "HMI 01 · CHASSIS & REGEN DYNAMICS"}
              title={isZh ? "驾驶手感实时预置" : "Pre-Delivery Drive Calibration"}
              goldAccent
            >
              <div className="space-y-5">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold">
                      {isZh ? "单踏板动能回收 (One-Pedal Drive)" : "One-Pedal Drive Regen"}
                    </span>
                    <span
                      style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                      className="text-[11px] uppercase"
                    >
                      {onePedal}
                    </span>
                  </div>
                  <PlsSegmented
                    ariaLabel={isZh ? "单踏板动能回收" : "One-Pedal Drive"}
                    value={onePedal}
                    onChange={setOnePedal}
                    options={[
                      { value: "off", label: isZh ? "关闭滑行" : "Off" },
                      { value: "low", label: isZh ? "低阻尼" : "Low" },
                      { value: "standard", label: isZh ? "标准单踏板" : "Standard" },
                    ]}
                  />
                </div>

                <div
                  style={{ borderColor: "var(--pls-divider)" }}
                  className="space-y-2 border-t pt-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-[13.5px] font-semibold">
                      {isZh ? "电动助力转向阻尼 (Steering Feel)" : "Steering Feel Weight"}
                    </span>
                    <span
                      style={{ color: "var(--pls-gold-ink)", fontFamily: "var(--pls-font-mono)" }}
                      className="text-[11px] uppercase"
                    >
                      {steering}
                    </span>
                  </div>
                  <PlsSegmented
                    ariaLabel={isZh ? "转向阻尼" : "Steering Feel"}
                    value={steering}
                    onChange={setSteering}
                    options={[
                      { value: "light", label: isZh ? "轻盈城区" : "Light" },
                      { value: "standard", label: isZh ? "标准均衡" : "Standard" },
                      { value: "firm", label: isZh ? "沉稳高速" : "Firm" },
                    ]}
                  />
                </div>

                <div style={{ borderColor: "var(--pls-divider)" }} className="border-t pt-4">
                  <PlsSwitch
                    checked={creepMode}
                    onChange={setCreepMode}
                    label={isZh ? "开启低速蠕行模式 (Creep)" : "Low-Speed Creep Assist"}
                    statusText={creepMode ? "ON" : "OFF"}
                    description={
                      isZh
                        ? "松开加速踏板后以 6 km/h 缓慢前行；关闭则完全停稳并自动驻车。"
                        : "Maintains a gentle 6 km/h roll at standstill; disable for full Auto-Hold stops."
                    }
                  />
                </div>
              </div>
            </PlsPanel>

            {/* Charging Limit & Pre-Conditioning */}
            <PlsPanel
              eyebrow={isZh ? "HMI 02 · 充电策略与热泵" : "HMI 02 · CHARGING & PRE-CONDITIONING"}
              title={isZh ? "日常电池健康上限" : "Daily Battery Charge Target"}
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <PlsIcon icon={BatteryCharging} size="md" />
                    <span className="text-[13.5px] font-semibold">
                      {isZh ? "直流/交流充电上限" : "AC / DC Charge Limit"}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    {([80, 90, 100] as const).map((pct) => {
                      const active = chargeLimit === pct;
                      return (
                        <button
                          key={pct}
                          type="button"
                          aria-pressed={active}
                          onClick={() => setChargeLimit(pct)}
                          style={{
                            height: "var(--pls-control-h-sm)",
                            backgroundColor: active
                              ? pct === 90
                                ? "var(--pls-gold)"
                                : "var(--pls-primary)"
                              : "var(--pls-surface-elevated)",
                            color: active
                              ? pct === 90
                                ? "var(--pls-ink-on-gold)"
                                : "var(--pls-ink-on-primary)"
                              : "var(--pls-ink)",
                            borderColor: "var(--pls-border)",
                            borderRadius: "var(--pls-radius-none)",
                            fontFamily: "var(--pls-font-mono)",
                          }}
                          className="pls-btn-motion pls-focus-ring pls-tabular cursor-pointer border px-3 text-[12px] font-semibold"
                        >
                          {pct}%
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Hairline Charge Limit Gauge */}
                <div
                  style={{
                    backgroundColor: "var(--pls-surface-inset)",
                    borderColor: "var(--pls-border)",
                  }}
                  className="border p-3"
                >
                  <div className="mb-1.5 flex items-center justify-between font-mono text-[11px]">
                    <span style={{ color: "var(--pls-ink-muted)" }}>
                      {isZh ? "当前电量 64%" : "CURRENT SOC 64%"}
                    </span>
                    <span
                      style={{ color: "var(--pls-gold-ink)" }}
                      className="pls-tabular font-semibold"
                    >
                      {isZh ? `目标 ${chargeLimit}%` : `TARGET ${chargeLimit}%`}
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--pls-surface-elevated)" }}
                    className="relative h-2.5 w-full"
                  >
                    <div
                      style={{
                        width: "64%",
                        backgroundColor: "var(--pls-success)",
                      }}
                      className="h-full"
                    />
                    <div
                      style={{
                        left: `${chargeLimit}%`,
                        backgroundColor: "var(--pls-gold-brand)",
                      }}
                      className="absolute top-0 bottom-0 w-[3px] -translate-x-1/2"
                    />
                  </div>
                </div>

                <PlsSwitch
                  checked={precondition}
                  onChange={setPrecondition}
                  goldWhenActive
                  label={
                    isZh
                      ? "出发前 07:30 自动预调座舱与电芯温度"
                      : "07:30 Scheduled Cabin & Pack Pre-Conditioning"
                  }
                  statusText={precondition ? "20°C" : "OFF"}
                  description={
                    isZh
                      ? "连接家充桩时优先使用电网电力预热，最大限度保留低温满电续航。"
                      : "Draws wallbox grid power before departure to preserve maximum winter driving range."
                  }
                />
              </div>
            </PlsPanel>
          </div>

          {/* Right: Validated Handover & Digital Key Pairing Form */}
          <div className="space-y-5 lg:col-span-5">
            <PlsPanel
              eyebrow={isZh ? "车主身份校验" : "OWNER HANDOVER VERIFICATION"}
              title={isZh ? "绑定交付编号与数字钥匙" : "Bind Chassis Code & Digital Key"}
            >
              <form onSubmit={validateAndPair} className="space-y-4" noValidate>
                <PlsInput
                  label={isZh ? "车辆交付编码 (VIN / ORDER)" : "CHASSIS HANDOVER CODE"}
                  value={orderRef}
                  onChange={(val) => {
                    setOrderRef(val);
                    setPaired(false);
                  }}
                  mono
                  error={errors.order}
                  helperText={
                    isZh
                      ? "格式示例：NS4-GBG-2026-0842（清空或改错可触发无障碍告警）。"
                      : "Format: NS4-GBG-2026-0842 (edit to an invalid string to test inline alert)."
                  }
                />

                <PlsInput
                  label={isZh ? "车主注册邮箱" : "REGISTERED OWNER EMAIL"}
                  value={ownerEmail}
                  onChange={(val) => {
                    setOwnerEmail(val);
                    setPaired(false);
                  }}
                  error={errors.email}
                />

                <div
                  style={{
                    backgroundColor: "var(--pls-surface-code)",
                    borderColor: "var(--pls-border)",
                  }}
                  className="space-y-1.5 border p-3 text-[12px]"
                >
                  <div
                    style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                    className="text-[10px] uppercase"
                  >
                    {isZh ? "将同步至车机的偏好摘要" : "HMI PROFILE SYNC SUMMARY"}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    <PlsBadge tone="neutral" mono>
                      OPD: {onePedal.toUpperCase()}
                    </PlsBadge>
                    <PlsBadge tone="gold" mono>
                      STEER: {steering.toUpperCase()}
                    </PlsBadge>
                    <PlsBadge tone="success" mono>
                      LIMIT: {chargeLimit}%
                    </PlsBadge>
                  </div>
                </div>

                <PlsButton type="submit" variant="primary" size="lg" fullWidth loading={saving}>
                  <PlsIcon icon={ShieldCheck} size="sm" />
                  {isZh ? "校验并同步至哥德堡交付中心" : "Verify & Sync to Handover Studio"}
                </PlsButton>
              </form>

              {paired && (
                <div className="pls-panel-in mt-4">
                  <PlsAlert
                    tone="success"
                    title={isZh ? "座舱偏好与数字钥匙已就绪" : "HMI Profile & Digital Key Ready"}
                  >
                    {isZh
                      ? `编码 ${orderRef} 已绑定至 ${ownerEmail}，提车解锁瞬间将自动加载您的单踏板与 ${chargeLimit}% 充电策略。`
                      : `Chassis ${orderRef} paired with ${ownerEmail}. Your One-Pedal Drive and ${chargeLimit}% charge cap will load on first unlock.`}
                  </PlsAlert>
                </div>
              )}
            </PlsPanel>

            <div
              style={{
                backgroundColor: "var(--pls-surface)",
                borderColor: "var(--pls-border)",
              }}
              className="flex items-start gap-3 border p-4 text-[12.5px]"
            >
              <span style={{ color: "var(--pls-gold-ink)" }} className="mt-0.5 shrink-0">
                <PlsIcon icon={Zap} size="sm" />
              </span>
              <div style={{ color: "var(--pls-ink-secondary)" }} className="leading-[1.55]">
                <span className="font-semibold" style={{ color: "var(--pls-ink)" }}>
                  {isZh ? "无密钥直达交付 · " : "Direct Keyless Handover · "}
                </span>
                {isZh
                  ? "所有偏好均以零圆角本地明文配置写入车端，无云端隐私追踪。"
                  : "All cockpit preferences persist directly to the local vehicle profile with zero ad telemetry."}
              </div>
            </div>

            <div
              className="flex items-center gap-2 text-[11.5px]"
              style={{ color: "var(--pls-ink-muted)" }}
            >
              <PlsIcon icon={SlidersHorizontal} size="xs" />
              <span>
                {isZh
                  ? "支持键盘 Tab 聚焦与瑞典金双环校验。"
                  : "Full keyboard focus navigation with Swedish Gold double-offset rings."}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
