import * as React from "react";
import { CheckCircle2, KeyRound, Lock, Shield, ShieldCheck, Sliders } from "lucide-react";
import {
  TeslaBadge,
  TeslaButton,
  TeslaCard,
  TeslaIcon,
  TeslaSwitch,
  TeslaTextField,
  VoltaicMark,
} from "../primitives";

export default function TeslaAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  // Owner Phone Key & PIN-to-Drive Validation State
  const [ownerEmail, setOwnerEmail] = React.useState("driver@voltaic-motors.io");
  const [vin, setVin] = React.useState("5VLT9S7A4SF048291");
  const [pin, setPin] = React.useState("2048");
  const [errors, setErrors] = React.useState<{
    ownerEmail?: string | null;
    vin?: string | null;
    pin?: string | null;
  }>({});
  const [saving, setSaving] = React.useState(false);
  const [paired, setPaired] = React.useState(false);

  // Vehicle Safety & Cabin Guard Settings
  const [safety, setSafety] = React.useState({
    sentryMode: true,
    cabinOverheat: true,
    walkAwayLock: true,
    campKeep: false,
  });
  const [speedLimit, setSpeedLimit] = React.useState(130);
  const [otaChannel, setOtaChannel] = React.useState<"standard" | "advanced">("advanced");

  const handlePairSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: typeof errors = {};
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ownerEmail.trim())) {
      nextErr.ownerEmail = isZh
        ? "请输入有效的车主绑定邮箱。"
        : "Enter a valid Voltaic Owner Account email.";
    }
    if (!/^[A-HJ-NPR-Z0-9]{17}$/.test(vin.trim().toUpperCase())) {
      nextErr.vin = isZh
        ? "车架号 VIN 需为 17 位大写字母与数字组合（不含 I/O/Q）。"
        : "VIN must be 17 alphanumeric characters (excluding I, O, Q).";
    }
    if (!/^\d{4}$/.test(pin.trim())) {
      nextErr.pin = isZh
        ? "PIN 驾驶密码必须为 4 位纯数字。"
        : "PIN-to-Drive must be exactly 4 numeric digits.";
    }

    if (Object.keys(nextErr).length > 0) {
      setErrors(nextErr);
      setPaired(false);
      return;
    }

    setErrors({});
    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setPaired(true);
    }, 300);
  };

  const toggleSafety = (key: keyof typeof safety) => {
    setSafety((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const safetyRows: {
    key: keyof typeof safety;
    title: { zh: string; en: string };
    desc: { zh: string; en: string };
  }[] = [
    {
      key: "sentryMode",
      title: { zh: "哨兵模式 (Sentry Mode)", en: "Sentry Mode Perimeter Guard" },
      desc: {
        zh: "离车锁止后自动启动环视摄像头异常录像与告警推送",
        en: "Records perimeter events and alerts your phone while parked",
      },
    },
    {
      key: "cabinOverheat",
      title: { zh: "座舱过热保护 (40°C)", en: "Cabin Overheat Protection (40°C)" },
      desc: {
        zh: "烈日停放期间维持车内温度不超过 40°C（电量 > 20%）",
        en: "Prevents interior temperatures above 40°C while battery > 20%",
      },
    },
    {
      key: "walkAwayLock",
      title: { zh: "离车自动上锁与升窗", en: "Walk-Away Door Lock & Windows" },
      desc: {
        zh: "蓝牙手机钥匙远离车辆 3 米后自动锁车折叠后视镜",
        en: "Automatically locks doors and folds mirrors when Phone Key departs",
      },
    },
    {
      key: "campKeep",
      title: { zh: "宠物 / 露营恒温保持", en: "Dog / Camp Climate Keep" },
      desc: {
        zh: "驻车状态下保持恒定座舱送风并在中控屏显示当前温度",
        en: "Maintains cabin airflow while parked and displays temperature status",
      },
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--tsl-bg-canvas)",
        color: "var(--tsl-ink)",
        fontFamily: "var(--tsl-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Validated Phone Key Pairing & PIN-to-Drive Form */}
        <TeslaCard elevated className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <VoltaicMark className="h-7 w-7" />
              <div>
                <div className="text-sm font-semibold text-[var(--tsl-ink)]">
                  {isZh ? "手机钥匙与 PIN 驾驶" : "Phone Key & PIN-to-Drive"}
                </div>
                <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                  BLE 5.3 · UWB · Hardware Enclave
                </div>
              </div>
            </div>
            <TeslaBadge tone="electric" dot>
              UWB Key
            </TeslaBadge>
          </div>

          {paired ? (
            <div className="tsl-reveal space-y-4">
              <div
                style={{
                  backgroundColor: "var(--tsl-charge-soft)",
                  borderRadius: "var(--tsl-radius-sm)",
                }}
                className="space-y-1.5 p-4"
              >
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--tsl-charge-ink)]">
                  <TeslaIcon icon={CheckCircle2} size="sm" />
                  <span>{isZh ? "手机钥匙已配对并加密" : "Phone Key Paired & Encrypted"}</span>
                </div>
                <p className="text-xs text-[var(--tsl-ink-secondary)]">
                  {isZh
                    ? `车辆 VIN ${vin.toUpperCase()} 已启用 4 位 PIN 驾驶保护，支持无感解锁。`
                    : `Vehicle ${vin.toUpperCase()} secured with 4-digit PIN-to-Drive and passive entry.`}
                </p>
              </div>
              <TeslaButton variant="outline" className="w-full" onClick={() => setPaired(false)}>
                <TeslaIcon icon={Lock} size="xs" />
                <span>{isZh ? "修改配对或重设 PIN" : "Edit Pairing / Reset PIN"}</span>
              </TeslaButton>
            </div>
          ) : (
            <form noValidate onSubmit={handlePairSubmit} className="space-y-3.5">
              <TeslaTextField
                id="tsl-owner-email"
                type="email"
                label={isZh ? "车主账户邮箱" : "Owner Account Email"}
                value={ownerEmail}
                onChange={(e) => {
                  setOwnerEmail(e.target.value);
                  if (errors.ownerEmail) setErrors((prev) => ({ ...prev, ownerEmail: null }));
                }}
                error={errors.ownerEmail}
              />

              <TeslaTextField
                id="tsl-vehicle-vin"
                label={isZh ? "17 位车辆识别代号 (VIN)" : "17-Character Vehicle VIN"}
                value={vin}
                onChange={(e) => {
                  setVin(e.target.value);
                  if (errors.vin) setErrors((prev) => ({ ...prev, vin: null }));
                }}
                error={errors.vin}
                className="font-mono uppercase"
              />

              <TeslaTextField
                id="tsl-pin-drive"
                inputMode="numeric"
                label={isZh ? "4 位 PIN 驾驶密码" : "4-Digit PIN-to-Drive"}
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  if (errors.pin) setErrors((prev) => ({ ...prev, pin: null }));
                }}
                error={errors.pin}
                hint={
                  isZh
                    ? "输入无效格式可测试内联报错提示与红色警示边框。"
                    : "Enter invalid inputs or click Test Errors to verify inline validation."
                }
              />

              <div className="flex flex-wrap gap-2 pt-1">
                <TeslaButton
                  type="submit"
                  variant="electric"
                  size="lg"
                  loading={saving}
                  className="flex-1"
                >
                  <TeslaIcon icon={KeyRound} size="sm" />
                  <span>{isZh ? "配对钥匙并保存" : "Pair Key & Save"}</span>
                </TeslaButton>
                <TeslaButton
                  variant="ghost"
                  size="lg"
                  onClick={() => {
                    setOwnerEmail("not-an-email");
                    setVin("SHORT-VIN");
                    setPin("99");
                  }}
                >
                  <span>{isZh ? "测试报错" : "Test Errors"}</span>
                </TeslaButton>
              </div>
            </form>
          )}
        </TeslaCard>

        {/* Right: Vehicle Safety, Speed Limit & OTA Software Preferences */}
        <TeslaCard className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.08em] text-[var(--tsl-electric)]">
                <TeslaIcon icon={Shield} size="xs" />
                <span>{isZh ? "整车安全与 OTA 固件" : "VEHICLE SAFETY & OTA"}</span>
              </div>
              <h1
                style={{ fontFamily: "var(--tsl-font-display)" }}
                className="mt-1 text-lg font-semibold tracking-[-0.02em] text-[var(--tsl-ink)]"
              >
                {isZh ? "驻车守卫、限速保护与系统更新" : "Guard Controls, Speed Limit & Software"}
              </h1>
            </div>
            <TeslaBadge tone="charge" dot>
              v2026.18.4
            </TeslaBadge>
          </div>

          <div className="divide-y divide-[var(--tsl-border)] border-y border-[var(--tsl-border)]">
            {safetyRows.map((row) => (
              <div key={row.key} className="flex items-center justify-between gap-3 py-3.5">
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--tsl-ink)]">
                    {row.title[locale]}
                  </div>
                  <div className="text-[11px] text-[var(--tsl-ink-muted)]">{row.desc[locale]}</div>
                </div>
                <TeslaSwitch
                  checked={safety[row.key]}
                  onChange={() => toggleSafety(row.key)}
                  ariaLabel={row.title[locale]}
                />
              </div>
            ))}
          </div>

          {/* Speed Limit Slider */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2 text-xs">
              <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={Sliders} size="xs" className="text-[var(--tsl-electric)]" />
                <span>{isZh ? "代驾限速模式上限" : "Speed Limit Mode Cap"}</span>
              </span>
              <span className="tsl-tabular font-mono font-semibold text-[var(--tsl-electric)]">
                {speedLimit} km/h
              </span>
            </div>
            <input
              type="range"
              min={80}
              max={145}
              step={5}
              value={speedLimit}
              onChange={(e) => setSpeedLimit(Number(e.target.value))}
              aria-label={isZh ? "限速模式上限" : "Speed limit cap"}
              style={{ accentColor: "var(--tsl-electric)" }}
              className="w-full cursor-pointer"
            />
          </div>

          {/* OTA Release Channel */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tsl-border)] pt-4">
            <div className="min-w-0">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--tsl-ink)]">
                <TeslaIcon icon={ShieldCheck} size="xs" className="text-[var(--tsl-charge)]" />
                <span>{isZh ? "OTA 软件更新偏好" : "Software Update Preference"}</span>
              </div>
              <div className="text-[11px] text-[var(--tsl-ink-muted)]">
                {isZh ? "当前固件已是最新稳定版本" : "Your vehicle software is up to date"}
              </div>
            </div>
            <div
              style={{
                backgroundColor: "var(--tsl-bg-subtle)",
                borderRadius: "var(--tsl-radius-sm)",
              }}
              className="inline-flex gap-1 p-1"
            >
              {(["standard", "advanced"] as const).map((ch) => {
                const active = otaChannel === ch;
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setOtaChannel(ch)}
                    style={{
                      backgroundColor: active ? "var(--tsl-electric)" : "transparent",
                      color: active ? "var(--tsl-ink-on-electric)" : "var(--tsl-ink-secondary)",
                      borderRadius: "var(--tsl-radius-sm)",
                    }}
                    className="tsl-btn cursor-pointer px-3 py-1 text-xs font-semibold"
                  >
                    {ch === "standard"
                      ? isZh
                        ? "标准"
                        : "Standard"
                      : isZh
                        ? "高级优先"
                        : "Advanced"}
                  </button>
                );
              })}
            </div>
          </div>
        </TeslaCard>
      </div>
    </div>
  );
}
