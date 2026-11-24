import { CheckCircle2, Gauge, KeyRound, Mail, ShieldCheck, SlidersHorizontal } from "lucide-react";
import * as React from "react";
import {
  AudAlert,
  AudBadge,
  AudButton,
  AudIcon,
  AudInput,
  AudRule,
  AudSectionHeader,
  AudSwitch,
  VorsprungMark,
} from "../primitives";

type ClusterDensity = "minimal" | "progressive" | "track";

const KEY_PERMISSIONS = [
  {
    capability: { zh: "Drive Select 与扭矩自定义", en: "Drive Select & Axle Bias" },
    owner: { zh: "全部模式含自定义", en: "All Modes + Individual" },
    codriver: { zh: "高效 / 舒适 / 自动", en: "Efficiency / Comfort / Auto" },
    valet: { zh: "仅限低速受限模式", en: "Speed-Capped Only" },
  },
  {
    capability: { zh: "800V 超充额度与账单", en: "800V Plug & Charge Billing" },
    owner: { zh: "无感扣费 + 限额配置", en: "Auto-Charge + Limits" },
    codriver: { zh: "允许无感充电", en: "Plug & Charge Allowed" },
    valet: { zh: "禁用", en: "Disabled" },
  },
  {
    capability: { zh: "最高车速与地理围栏", en: "Top Speed & Geofence" },
    owner: { zh: "无限制", en: "Unrestricted" },
    codriver: { zh: "可设 180 km/h 提醒", en: "Optional 180 km/h Alert" },
    valet: { zh: "强制 50 km/h · 2 km 围栏", en: "50 km/h · 2 km Fence" },
  },
];

export default function AudiUiAuthAndSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driverEmail, setDriverEmail] = React.useState("lukas.meyer@ingolstadt.example");
  const [pairCode, setPairCode] = React.useState("ING-2026-84Q2");
  const [submitted, setSubmitted] = React.useState(false);
  const [verifying, setVerifying] = React.useState(false);
  const [pairedBanner, setPairedBanner] = React.useState(false);

  const [sportCluster, setSportCluster] = React.useState(true);
  const [predictiveAssist, setPredictiveAssist] = React.useState(true);
  const [autoPreheat, setAutoPreheat] = React.useState(true);
  const [matrixLaser, setMatrixLaser] = React.useState(true);
  const [acousticPulse, setAcousticPulse] = React.useState(false);
  const [density, setDensity] = React.useState<ClusterDensity>("progressive");

  const emailError =
    submitted && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(driverEmail.trim())
      ? isZh
        ? "请输入有效的车主 ID 电子邮箱地址。"
        : "Enter a valid Driver ID email address."
      : null;

  const codeError =
    pairCode.trim().length > 0 && !/^ING-\d{4}-[A-Z0-9]{4}$/.test(pairCode.trim())
      ? isZh
        ? "车辆安全配对码需匹配 ING-2026-84Q2（13 位大写字母与数字）。"
        : "Vehicle pairing code must follow ING-2026-84Q2 (13 uppercase characters)."
      : null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setPairedBanner(false);
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(driverEmail.trim());
    const validCode =
      pairCode.trim().length === 0 || /^ING-\d{4}-[A-Z0-9]{4}$/.test(pairCode.trim());
    if (!validEmail || !validCode) return;

    setVerifying(true);
    window.setTimeout(() => {
      setVerifying(false);
      setPairedBanner(true);
    }, 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--aud-bg)",
        color: "var(--aud-ink)",
        fontFamily: "var(--aud-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <VorsprungMark compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                className="text-[10.5px] font-bold tracking-[0.12em] uppercase"
              >
                {isZh ? "数字车钥匙与虚拟座舱标定" : "DIGITAL VEHICLE KEY & COCKPIT CALIBRATION"}
              </div>
              <h1 className="aud-display text-[22px] font-bold sm:text-[26px]">
                {isZh
                  ? "车主安全配对、仪表密度与底盘偏好"
                  : "Driver Key Verification & Cockpit Preferences"}
              </h1>
            </div>
          </div>
          <AudBadge tone="quattro">{isZh ? "UWB 钥匙 · 已加密" : "UWB KEY · ENCRYPTED"}</AudBadge>
        </header>

        <AudRule laserLead />

        {/* Two-Column Split: Validated Pairing Form vs Cockpit Calibration Toggles */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <form
            onSubmit={handleSubmit}
            noValidate
            style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.1em] uppercase"
              >
                <AudIcon icon={ShieldCheck} size="sm" />
                <span>{isZh ? "车主 ID 与车辆配对核验" : "DRIVER ID & PAIRING ACCESS"}</span>
              </span>
              <span
                style={{ color: "var(--aud-ink-muted)", fontFamily: "var(--aud-font-mono)" }}
                className="aud-tabular text-[11px]"
              >
                UWB · TLS 1.3
              </span>
            </div>

            <AudInput
              id="aud-driver-email"
              type="email"
              label={isZh ? "车主 ID 电子邮箱" : "Driver ID Email"}
              value={driverEmail}
              onChange={(val) => {
                setDriverEmail(val);
                setPairedBanner(false);
              }}
              placeholder="driver@ingolstadt.example"
              leftIcon={<AudIcon icon={Mail} size="sm" />}
              hint={
                isZh
                  ? "用于同步座椅记忆、Drive Select 配置与 800V 即插即充账单。"
                  : "Syncs seating memory, Drive Select profiles, and 800V Plug & Charge."
              }
              error={emailError}
            />

            <AudInput
              id="aud-pair-code"
              label={isZh ? "车辆安全配对码（可选）" : "Vehicle Security Pairing Code (Optional)"}
              value={pairCode}
              onChange={(val) => {
                setPairCode(val);
                setPairedBanner(false);
              }}
              placeholder="ING-2026-84Q2"
              leftIcon={<AudIcon icon={KeyRound} size="sm" />}
              hint={
                isZh
                  ? "格式为 ING-2026-84Q2；输入不完整字符将实时触发报错校验。"
                  : "Format ING-2026-84Q2; malformed codes trigger immediate inline alerts."
              }
              error={codeError}
            />

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <AudButton
                type="submit"
                variant="primary"
                size="lg"
                loading={verifying}
                leftIcon={<AudIcon icon={CheckCircle2} size="sm" />}
              >
                {isZh ? "核验并绑定数字钥匙" : "Verify & Bind Digital Key"}
              </AudButton>
              <AudButton
                variant="default"
                size="lg"
                onClick={() => {
                  setDriverEmail("hannah.weber@ingolstadt-drive.example");
                  setPairCode("ING-800V-4912");
                  setSubmitted(false);
                  setPairedBanner(false);
                }}
              >
                {isZh ? "重置配对信息" : "Reset Pairing"}
              </AudButton>
            </div>

            {pairedBanner ? (
              <AudAlert
                tone="regen"
                title={isZh ? "数字车钥匙校验通过" : "Digital Vehicle Key Verified"}
              >
                {isZh
                  ? `账户 ${driverEmail} 已完成 UWB 硬件证书签名，当前虚拟座舱密度「${density.toUpperCase()}」已同步至车载端。`
                  : `Account ${driverEmail} signed UWB hardware attestation; cockpit layout "${density.toUpperCase()}" synced to vehicle.`}
              </AudAlert>
            ) : null}
          </form>

          {/* Right 6 Columns: Virtual Cockpit Density & Assistance Switches */}
          <div
            style={{ backgroundColor: "var(--aud-surface)", borderColor: "var(--aud-border)" }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <div className="flex items-center justify-between gap-2">
              <span
                style={{ color: "var(--aud-primary-ink)", fontFamily: "var(--aud-font-mono)" }}
                className="flex items-center gap-1.5 text-[10.5px] font-bold tracking-[0.1em] uppercase"
              >
                <AudIcon icon={SlidersHorizontal} size="sm" />
                <span>{isZh ? "虚拟座舱与电驱偏好" : "COCKPIT & E-DRIVE PREFERENCES"}</span>
              </span>
              <AudBadge tone="neutral">{density.toUpperCase()}</AudBadge>
            </div>

            <div className="space-y-2">
              <div style={{ color: "var(--aud-ink)" }} className="text-[12px] font-semibold">
                {isZh ? "120Hz 仪表盘信息密度" : "120Hz Instrument Cluster Density"}
              </div>
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    { id: "minimal", zh: "极简巡航", en: "Minimal" },
                    { id: "progressive", zh: "精进双环", en: "Progressive" },
                    { id: "track", zh: "赛道遥测", en: "Track Telemetry" },
                  ] as const
                ).map((item) => (
                  <AudButton
                    key={item.id}
                    variant={density === item.id ? "mono" : "default"}
                    size="sm"
                    onClick={() => setDensity(item.id)}
                  >
                    {isZh ? item.zh : item.en}
                  </AudButton>
                ))}
              </div>
            </div>

            <AudRule />

            <div className="space-y-3.5">
              <AudSwitch
                label={isZh ? "运动双径向遥测布局" : "Dual Radial Telemetry Cluster"}
                description={
                  isZh
                    ? "在虚拟座舱主视区常驻 quattro 扭矩环与动能回收 kW 环。"
                    : "Keeps quattro torque ring and recuperation kW ring anchored in primary HUD."
                }
                checked={sportCluster}
                onChange={setSportCluster}
              />
              <AudSwitch
                label={isZh ? "预见性能效滑行辅助" : "Predictive Efficiency Coasting"}
                description={
                  isZh
                    ? "依据导航坡度与限速标志在入弯前自动介入平顺能量回收。"
                    : "Engages smooth regenerative coasting ahead of curves and speed limits."
                }
                checked={predictiveAssist}
                onChange={setPredictiveAssist}
              />
              <AudSwitch
                label={isZh ? "800V 超充自动电芯预热" : "800V Automatic Pack Pre-Heat"}
                description={
                  isZh
                    ? "设定超充目的地后自动调控电池均温至 31°C。"
                    : "Automatically conditions battery modules to 31°C for DC hubs."
                }
                checked={autoPreheat}
                onChange={setAutoPreheat}
              />
              <AudSwitch
                label={isZh ? "64 像素矩阵激光远光" : "64-Zone Matrix Laser High-Beam"}
                description={
                  isZh
                    ? "高速夜间自动遮蔽对向车辆并保持路侧 600 m 纵深照明。"
                    : "Masks oncoming traffic while maintaining 600 m roadside depth."
                }
                checked={matrixLaser}
                onChange={setMatrixLaser}
              />
              <AudSwitch
                label={isZh ? "低速电子声浪脉冲" : "Low-Speed Acoustic E-Pulse"}
                description={
                  isZh
                    ? "车速低于 30 km/h 时输出低频线性声学提示。"
                    : "Emits refined low-frequency linear acoustic signature below 30 km/h."
                }
                checked={acousticPulse}
                onChange={setAcousticPulse}
              />
            </div>
          </div>
        </div>

        {/* Multi-Key Access Matrix */}
        <section className="space-y-3">
          <AudSectionHeader
            kicker={isZh ? "多钥匙安全权限" : "KEY ACCESS TIERS"}
            title={
              isZh
                ? "主车主、副驾与代客模式权限对照"
                : "Owner, Co-Driver & Valet Key Permission Matrix"
            }
          />
          <div style={{ borderColor: "var(--aud-border)" }} className="overflow-x-auto border">
            <table className="w-full min-w-[580px] border-collapse text-left text-[13px]">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--aud-surface-elevated)",
                    borderBottomColor: "var(--aud-rule)",
                    color: "var(--aud-ink-muted)",
                  }}
                  className="border-b text-[10.5px] font-bold tracking-[0.08em] uppercase"
                >
                  <th className="px-3.5 py-2.5">{isZh ? "座舱能力" : "Cockpit Capability"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "主车主密钥" : "Primary Owner"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "副驾数字钥匙" : "Co-Driver Key"}</th>
                  <th className="px-3.5 py-2.5">{isZh ? "代客泊车通行" : "Valet Pass"}</th>
                </tr>
              </thead>
              <tbody>
                {KEY_PERMISSIONS.map((row) => (
                  <tr
                    key={row.capability.en}
                    style={{
                      backgroundColor: "var(--aud-bg)",
                      borderBottomColor: "var(--aud-border)",
                    }}
                    className="border-b last:border-b-0"
                  >
                    <td className="px-3.5 py-3 font-semibold">
                      {isZh ? row.capability.zh : row.capability.en}
                    </td>
                    <td
                      style={{ color: "var(--aud-primary-ink)" }}
                      className="px-3.5 py-3 text-[12.5px] font-semibold"
                    >
                      {isZh ? row.owner.zh : row.owner.en}
                    </td>
                    <td
                      style={{ color: "var(--aud-ink-secondary)" }}
                      className="px-3.5 py-3 text-[12.5px]"
                    >
                      {isZh ? row.codriver.zh : row.codriver.en}
                    </td>
                    <td
                      style={{ color: "var(--aud-ink-muted)" }}
                      className="px-3.5 py-3 text-[12.5px]"
                    >
                      {isZh ? row.valet.zh : row.valet.en}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <AudRule />

        <footer
          style={{ color: "var(--aud-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <span className="flex items-center gap-1.5">
            <AudIcon icon={Gauge} size="xs" />
            {isZh
              ? "Vorsprung Drive OS · 数字钥匙与座舱标定中心"
              : "Vorsprung Drive OS · Digital Key & Calibration Center"}
          </span>
          <span style={{ fontFamily: "var(--aud-font-mono)" }} className="aud-tabular">
            CLUSTER: {density.toUpperCase()}
          </span>
        </footer>
      </div>
    </div>
  );
}
