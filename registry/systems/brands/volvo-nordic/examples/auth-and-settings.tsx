import { KeyRound, Lock, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  HavenCompassMark,
  VlvAlert,
  VlvBadge,
  VlvButton,
  VlvIcon,
  VlvInput,
  VlvPanel,
  VlvSegmented,
  VlvSwitch,
} from "../primitives";

export default function VolvoNordicAuthSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [ownerEmail, setOwnerEmail] = React.useState("astrid.lind@skandiahaven.se");
  const [dossierCode, setDossierCode] = React.useState("SH90-GOT-2026-412");
  const [emailErr, setEmailErr] = React.useState("");
  const [dossierErr, setDossierErr] = React.useState("");
  const [saving, setSaving] = React.useState(false);
  const [verified, setVerified] = React.useState(false);

  const [careKeyLimit, setCareKeyLimit] = React.useState<"110" | "130" | "160" | "180">("130");
  const [safetyPrefs, setSafetyPrefs] = React.useState({
    rearChildLock: true,
    occupantReminder: true,
    calmNightMode: true,
    winterPreWarm: false,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    let valid = true;

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail.trim())) {
      setEmailErr(
        isZh ? "请输入有效的车主联系邮箱地址。" : "Please enter a valid owner email address."
      );
      valid = false;
    } else {
      setEmailErr("");
    }

    if (!/^SH[0-9]{2}-[A-Z]{3}-[0-9]{4}-[0-9]{3}$/.test(dossierCode.trim())) {
      setDossierErr(
        isZh
          ? "安全档案码格式应为 SH90-GOT-2026-412。"
          : "Safety dossier code must follow the SH90-GOT-2026-412 format."
      );
      valid = false;
    } else {
      setDossierErr("");
    }

    if (!valid) {
      setVerified(false);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setVerified(true);
    }, 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--vlv-bg)",
        color: "var(--vlv-ink)",
        fontFamily: "var(--vlv-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <HavenCompassMark className="h-8 w-8" />
            <div>
              <h1
                style={{ fontFamily: "var(--vlv-font-serif)" }}
                className="text-[22px] leading-[1.2] font-medium"
              >
                {isZh
                  ? "车主档案与 Care Key 家庭安全设置"
                  : "Owner Profile & Care Key Safety Settings"}
              </h1>
              <p style={{ color: "var(--vlv-ink-muted)" }} className="text-[12.5px]">
                {isZh
                  ? "绑定数字钥匙与家庭成员最高限速，守护每一次从容出行。"
                  : "Pair your digital key dossier and set calm family speed limits with Care Key."}
              </p>
            </div>
          </div>
          <VlvBadge tone="primary" dot mono>
            CARE KEY · {careKeyLimit} km/h
          </VlvBadge>
        </header>

        <div className="grid gap-6 lg:grid-cols-12">
          {/* Owner Profile Pairing Form */}
          <VlvPanel
            className="lg:col-span-6"
            eyebrow={isZh ? "数字钥匙绑定" : "DIGITAL KEY HANDOVER"}
            title={isZh ? "验证车主身份与安全档案" : "Verify Owner & Chassis Dossier"}
          >
            <form onSubmit={handleSubmit} className="space-y-4" noValidate>
              <VlvInput
                label={isZh ? "车主账号邮箱" : "Owner Account Email"}
                type="email"
                value={ownerEmail}
                onChange={(val) => {
                  setOwnerEmail(val);
                  if (emailErr) setEmailErr("");
                }}
                error={emailErr}
                placeholder="name@skandiahaven.se"
              />

              <VlvInput
                label={isZh ? "交付安全档案编号" : "Handover Safety Dossier Code"}
                value={dossierCode}
                onChange={(val) => {
                  setDossierCode(val);
                  if (dossierErr) setDossierErr("");
                }}
                mono
                error={dossierErr}
                helperText={
                  isZh
                    ? "点击下方“测试异常格式”可预览温和而清晰的 --vlv-danger 校验告警。"
                    : "Use Test Invalid Format below to inspect calm accessible error alerts."
                }
              />

              {verified && (
                <VlvAlert
                  tone="safe"
                  title={isZh ? "Care Key 家庭档案已同步" : "Care Key Profile Synced"}
                >
                  {isZh
                    ? `车辆 ${dossierCode} 已启用 ${careKeyLimit} km/h 家庭安全限速与乘员守护策略。`
                    : `Vehicle ${dossierCode} synced with a ${careKeyLimit} km/h Care Key cap and cabin safeguards.`}
                </VlvAlert>
              )}

              <div className="flex flex-wrap items-center gap-2.5 pt-1">
                <VlvButton variant="primary" type="submit" loading={saving}>
                  <VlvIcon icon={KeyRound} size="xs" />
                  <span>{isZh ? "同步安全档案" : "Sync Safety Profile"}</span>
                </VlvButton>
                <VlvButton
                  variant="ghost"
                  onClick={() => {
                    setOwnerEmail("invalid-owner");
                    setDossierCode("BAD-000");
                    setVerified(false);
                  }}
                >
                  {isZh ? "测试异常格式" : "Test Invalid Format"}
                </VlvButton>
              </div>
            </form>
          </VlvPanel>

          {/* Care Key & Sanctuary Safeguards */}
          <VlvPanel
            className="lg:col-span-6"
            surface="birch"
            eyebrow={isZh ? "家庭安全守护" : "FAMILY SANCTUARY SAFEGUARDS"}
            title={isZh ? "Care Key 最高限速与座舱保护" : "Care Key Speed Cap & Cabin Locks"}
          >
            <div className="space-y-5">
              <div className="space-y-2">
                <div
                  style={{ color: "var(--vlv-ink-muted)", fontFamily: "var(--vlv-font-mono)" }}
                  className="flex items-center gap-1.5 text-[11px] font-medium uppercase"
                >
                  <VlvIcon icon={Lock} size="xs" />
                  <span>{isZh ? "CARE KEY 家庭限速上限" : "CARE KEY MAXIMUM SPEED CAP"}</span>
                </div>
                <VlvSegmented
                  label={isZh ? "Care Key 最高限速" : "Care Key speed limit"}
                  value={careKeyLimit}
                  onChange={setCareKeyLimit}
                  options={[
                    { value: "110", label: "110 km/h" },
                    { value: "130", label: "130 km/h" },
                    { value: "160", label: "160 km/h" },
                    { value: "180", label: "180 km/h" },
                  ]}
                />
              </div>

              <div
                style={{ borderColor: "var(--vlv-birch-border)" }}
                className="space-y-4 border-t pt-4"
              >
                <VlvSwitch
                  checked={safetyPrefs.rearChildLock}
                  onChange={(v) => setSafetyPrefs((s) => ({ ...s, rearChildLock: v }))}
                  tone="safe"
                  label={isZh ? "后排电动儿童安全锁" : "Electric Rear Child Safety Lock"}
                  statusText={
                    safetyPrefs.rearChildLock
                      ? isZh
                        ? "已锁定"
                        : "LOCKED"
                      : isZh
                        ? "解锁"
                        : "OPEN"
                  }
                  description={
                    isZh
                      ? "防止行驶中后排车门与车窗误开启。"
                      : "Prevents accidental rear door or window opening while underway."
                  }
                />
                <VlvSwitch
                  checked={safetyPrefs.occupantReminder}
                  onChange={(v) => setSafetyPrefs((s) => ({ ...s, occupantReminder: v }))}
                  tone="safe"
                  label={isZh ? "离车乘员与宠物雷达守护" : "Occupant & Pet Radar Guard"}
                  statusText={
                    safetyPrefs.occupantReminder
                      ? isZh
                        ? "守护中"
                        : "GUARD"
                      : isZh
                        ? "关闭"
                        : "OFF"
                  }
                  description={
                    isZh
                      ? "锁车后检测座舱微动并自动维持适宜空调温度。"
                      : "Detects cabin occupancy after locking and maintains safe cabin climate."
                  }
                />
                <VlvSwitch
                  checked={safetyPrefs.calmNightMode}
                  onChange={(v) => setSafetyPrefs((s) => ({ ...s, calmNightMode: v }))}
                  tone="primary"
                  label={isZh ? "夜间峡湾低眩光模式" : "Night Fjord Low-Glare Mode"}
                  statusText={
                    safetyPrefs.calmNightMode ? (isZh ? "自动" : "AUTO") : isZh ? "关闭" : "OFF"
                  }
                />
                <VlvSwitch
                  checked={safetyPrefs.winterPreWarm}
                  onChange={(v) => setSafetyPrefs((s) => ({ ...s, winterPreWarm: v }))}
                  tone="primary"
                  label={isZh ? "北欧寒冬热泵预暖" : "Winter Heat-Pump Pre-Warm"}
                  statusText={safetyPrefs.winterPreWarm ? "07:30" : isZh ? "手动" : "MANUAL"}
                />
              </div>

              <div
                style={{
                  backgroundColor: "var(--vlv-surface)",
                  borderColor: "var(--vlv-birch-border)",
                  borderRadius: "var(--vlv-radius-md)",
                }}
                className="flex items-center gap-2.5 border p-3 text-[12px]"
              >
                <span style={{ color: "var(--vlv-safe-ink)" }}>
                  <VlvIcon icon={ShieldCheck} size="sm" />
                </span>
                <span style={{ color: "var(--vlv-ink-secondary)" }}>
                  {isZh
                    ? "所有 Care Key 配置均加密存储在本地安全元件，严格尊重隐私边界。"
                    : "Care Key profiles stay encrypted in the vehicle secure enclave with full privacy respect."}
                </span>
              </div>
            </div>
          </VlvPanel>
        </div>
      </div>
    </div>
  );
}
