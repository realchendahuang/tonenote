import {
  CheckCircle2,
  Gamepad2,
  Headphones,
  Lock,
  Monitor,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  AegisPlayMark,
  ConsoleButton,
  ConsoleGlassCard,
  ConsoleIcon,
  ConsoleSwitch,
  ConsoleTextField,
  ConsoleTrophyBadge,
} from "../primitives";

type SettingsSection = "account" | "display" | "dualsense" | "audio";
type TriggerIntensity = "strong" | "medium" | "weak" | "off";

export default function ConsoleAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [activeSection, setActiveSection] = React.useState<SettingsSection>("account");
  const [onlineId, setOnlineId] = React.useState("aegis_ranger_07");
  const [parentalPin, setParentalPin] = React.useState("2048");
  const [idErr, setIdErr] = React.useState<string | null>(null);
  const [pinErr, setPinErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [perfMode, setPerfMode] = React.useState<"performance" | "fidelity">("performance");
  const [triggerIntensity, setTriggerIntensity] = React.useState<TriggerIntensity>("strong");
  const [vibrationIntensity, setVibrationIntensity] = React.useState<TriggerIntensity>("medium");
  const [consolePrefs, setConsolePrefs] = React.useState({
    hdrOutput: true,
    vrrOutput: true,
    spatialAudio: true,
    cloudAutoSync: true,
    restModeUsb: false,
  });

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[a-zA-Z0-9_-]{4,16}$/.test(onlineId.trim())) {
      setIdErr(
        isZh
          ? "在线玩家 ID 须为 4–16 位字母、数字、下划线或短横线，不可含空格。"
          : "Online ID must be 4–16 characters (letters, numbers, underscores, or hyphens)."
      );
      invalid = true;
    } else {
      setIdErr(null);
    }

    if (!/^\d{4}$/.test(parentalPin.trim())) {
      setPinErr(
        isZh
          ? "主机登录与家长限制 PIN 须为 4 位数字（例如 2048）。"
          : "Console passcode PIN must be exactly 4 numeric digits (e.g. 2048)."
      );
      invalid = true;
    } else {
      setPinErr(null);
    }

    if (invalid) {
      setSavedNotice(null);
      return;
    }

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedNotice(
        isZh
          ? `玩家档案 @${onlineId} 与主控台 4 位 PIN 已加密同步至云端。`
          : `Profile @${onlineId} and 4-digit console passcode synced securely to cloud.`
      );
    }, 380);
  };

  const navCategories: Array<{
    id: SettingsSection;
    icon: typeof UserCheck;
    label: { zh: string; en: string };
    meta: { zh: string; en: string };
  }> = [
    {
      id: "account",
      icon: Lock,
      label: { zh: "用户与登录密码", en: "Users & Passcode" },
      meta: { zh: "Online ID · 4 位 PIN", en: "Online ID · 4-digit PIN" },
    },
    {
      id: "display",
      icon: Monitor,
      label: { zh: "屏幕和视频", en: "Screen and Video" },
      meta: { zh: "4K · 120Hz · VRR · HDR10", en: "4K · 120Hz · VRR · HDR10" },
    },
    {
      id: "dualsense",
      icon: Gamepad2,
      label: { zh: "手柄与自适应扳机", en: "Controller & Triggers" },
      meta: { zh: "阻尼强度 · 触觉震动", en: "Trigger Effect · Haptics" },
    },
    {
      id: "audio",
      icon: Headphones,
      label: { zh: "Tempest 3D 音频", en: "Tempest 3D Audio" },
      meta: { zh: "耳机空间声场配置", en: "Spatial Headset Profile" },
    },
  ];

  const intensityLabels: Record<TriggerIntensity, { zh: string; en: string }> = {
    strong: { zh: "强 (标准)", en: "Strong" },
    medium: { zh: "中", en: "Medium" },
    weak: { zh: "弱", en: "Weak" },
    off: { zh: "关闭", en: "Off" },
  };

  return (
    <div
      style={{
        backgroundColor: "var(--psx-bg-canvas)",
        color: "var(--psx-ink)",
        fontFamily: "var(--psx-font-sans)",
      }}
      className="psx-cobalt-bloom min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <AegisPlayMark className="h-7 w-7" />
            <div>
              <div
                style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.12em]"
              >
                {isZh ? "系统设置 · SYSTEM SETTINGS" : "CONSOLE SYSTEM SETTINGS"}
              </div>
              <h1
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-2xl font-light tracking-[-0.025em]"
              >
                {isZh
                  ? "主机账户安全、显示校准与手柄触觉"
                  : "Identity, Display Output & Controller Calibration"}
              </h1>
            </div>
          </div>
          <ConsoleTrophyBadge tier="platinum" count={2} locale={locale} />
        </header>

        {/* Two-Pane PS5 Settings Layout */}
        <div className="grid items-start gap-5 lg:grid-cols-12">
          {/* Left Vertical Settings Category Rail */}
          <ConsoleGlassCard radius="lg" className="min-w-0 space-y-1.5 p-3 lg:col-span-4">
            {navCategories.map((cat) => {
              const active = activeSection === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveSection(cat.id)}
                  style={{
                    backgroundColor: active ? "var(--psx-cobalt-soft)" : "transparent",
                    border: active ? "1px solid var(--psx-focus-ring)" : "1px solid transparent",
                    borderRadius: "var(--psx-radius-md)",
                  }}
                  className={`psx-spatial-motion psx-spatial-focus flex w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left ${
                    active ? "psx-spatial-active" : "hover:bg-[var(--psx-bg-subtle)]"
                  }`}
                >
                  <span
                    style={{
                      backgroundColor: active ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
                      color: active ? "var(--psx-ink-on-cobalt)" : "var(--psx-ink-secondary)",
                    }}
                    className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full"
                  >
                    <ConsoleIcon icon={cat.icon} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{cat.label[locale]}</div>
                    <div style={{ color: "var(--psx-ink-muted)" }} className="truncate text-[11px]">
                      {cat.meta[locale]}
                    </div>
                  </div>
                </button>
              );
            })}

            <div
              style={{
                borderTop: "1px solid var(--psx-border)",
                color: "var(--psx-ink-muted)",
              }}
              className="mt-3 flex items-center justify-between px-3 pt-3 font-mono text-[10px]"
            >
              <span>FIRMWARE 24.08-10.40</span>
              <span style={{ color: "var(--psx-positive-ink)" }}>VERIFIED</span>
            </div>
          </ConsoleGlassCard>

          {/* Right: Validated Account Form + Hardware Calibration Cards */}
          <div className="min-w-0 space-y-5 lg:col-span-8">
            <ConsoleGlassCard radius="lg" className="min-w-0 space-y-5 p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2 text-sm font-semibold">
                  <ConsoleIcon
                    icon={UserCheck}
                    size="sm"
                    className="text-[var(--psx-cobalt-ink)]"
                  />
                  <span>
                    {isZh
                      ? "在线身份与 4 位主机登录密码"
                      : "Online Identity & 4-Digit Login Passcode"}
                  </span>
                </div>
                <ConsoleIcon icon={ShieldCheck} size="sm" className="text-[var(--psx-positive)]" />
              </div>

              <form onSubmit={handleSave} noValidate className="space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <ConsoleTextField
                    id="psx-online-id"
                    label={isZh ? "在线玩家 ID (Online ID)" : "Console Online ID"}
                    value={onlineId}
                    onChange={(e) => {
                      setOnlineId(e.target.value);
                      if (idErr) setIdErr(null);
                    }}
                    mono
                    error={idErr}
                    hint={
                      isZh
                        ? "用于好友联机与奖杯排行榜展示（4–16 字符）"
                        : "Shown across co-op parties and trophy leaderboards (4–16 chars)"
                    }
                  />

                  <ConsoleTextField
                    id="psx-parental-pin"
                    label={isZh ? "4 位主机登录与家长 PIN" : "4-Digit Login & Parental PIN"}
                    value={parentalPin}
                    onChange={(e) => {
                      setParentalPin(e.target.value);
                      if (pinErr) setPinErr(null);
                    }}
                    mono
                    maxLength={6}
                    error={pinErr}
                    hint={
                      isZh
                        ? "切换用户或商店购买前验证（仅限 4 位数字）"
                        : "Required before user switch or Store checkout (4 digits)"
                    }
                  />
                </div>

                {savedNotice ? (
                  <div
                    style={{
                      backgroundColor: "var(--psx-positive-soft)",
                      border: "1px solid var(--psx-border)",
                      color: "var(--psx-positive-ink)",
                      borderRadius: "var(--psx-radius-sm)",
                    }}
                    className="flex items-center gap-2 px-3 py-2.5 text-xs font-semibold"
                  >
                    <ConsoleIcon icon={CheckCircle2} size="sm" />
                    <span>{savedNotice}</span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center gap-2.5 pt-1">
                  <ConsoleButton type="submit" variant="white" loading={saving}>
                    <ConsoleIcon icon={UserCheck} size="xs" />
                    <span>
                      {saving
                        ? isZh
                          ? "同步档案中…"
                          : "Syncing profile…"
                        : isZh
                          ? "保存并同步档案"
                          : "Save & Sync Profile"}
                    </span>
                  </ConsoleButton>
                  <ConsoleButton
                    variant="glass"
                    onClick={() => {
                      setOnlineId("bad id!");
                      setParentalPin("12AB");
                    }}
                  >
                    <span>{isZh ? "填入非法样例" : "Trigger Validation"}</span>
                  </ConsoleButton>
                </div>
              </form>
            </ConsoleGlassCard>

            {/* Display Output + Adaptive Trigger & Haptic Controls */}
            <div className="grid gap-5 md:grid-cols-2">
              <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <ConsoleIcon icon={Monitor} size="sm" className="text-[var(--psx-cobalt-ink)]" />
                  <span>{isZh ? "视频输出预设与系统开关" : "Video Output & Console Toggles"}</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5">
                  {(
                    [
                      {
                        id: "performance",
                        title: isZh ? "性能模式" : "Performance",
                        sub: "120Hz · VRR",
                      },
                      {
                        id: "fidelity",
                        title: isZh ? "画质优先" : "Fidelity",
                        sub: "Native 4K · RT",
                      },
                    ] as const
                  ).map((mode) => {
                    const active = perfMode === mode.id;
                    return (
                      <button
                        key={mode.id}
                        type="button"
                        onClick={() => setPerfMode(mode.id)}
                        style={{
                          backgroundColor: active
                            ? "var(--psx-cobalt-soft)"
                            : "var(--psx-bg-subtle)",
                          border: "1px solid var(--psx-border)",
                          borderRadius: "var(--psx-radius-md)",
                        }}
                        className={`psx-spatial-motion psx-spatial-focus cursor-pointer p-3 text-left ${
                          active ? "psx-spatial-active" : ""
                        }`}
                      >
                        <div className="text-xs font-semibold">{mode.title}</div>
                        <div
                          style={{
                            fontFamily: "var(--psx-font-mono)",
                            color: "var(--psx-cobalt-ink)",
                          }}
                          className="mt-0.5 text-[10px] font-bold"
                        >
                          {mode.sub}
                        </div>
                      </button>
                    );
                  })}
                </div>

                <div className="space-y-2">
                  {(
                    [
                      {
                        key: "hdrOutput",
                        title: { zh: "自动 HDR10 输出", en: "Automatic HDR10" },
                      },
                      {
                        key: "vrrOutput",
                        title: { zh: "可变刷新率 (VRR)", en: "Variable Refresh Rate (VRR)" },
                      },
                      {
                        key: "spatialAudio",
                        title: { zh: "Tempest 3D 耳机声场", en: "Tempest 3D Audio for Headphones" },
                      },
                      {
                        key: "cloudAutoSync",
                        title: { zh: "自动同步云存档", en: "Auto-Sync Cloud Saves" },
                      },
                      {
                        key: "restModeUsb",
                        title: { zh: "待机 USB 持续充电", en: "Rest Mode USB Charging" },
                      },
                    ] as const
                  ).map((row) => (
                    <div
                      key={row.key}
                      style={{
                        backgroundColor: "var(--psx-bg-subtle)",
                        border: "1px solid var(--psx-border)",
                        borderRadius: "var(--psx-radius-sm)",
                      }}
                      className="flex items-center justify-between gap-3 px-3 py-2.5"
                    >
                      <span className="truncate text-xs font-medium">{row.title[locale]}</span>
                      <ConsoleSwitch
                        checked={consolePrefs[row.key]}
                        onCheckedChange={() =>
                          setConsolePrefs((prev) => ({ ...prev, [row.key]: !prev[row.key] }))
                        }
                        label={row.title[locale]}
                      />
                    </div>
                  ))}
                </div>
              </ConsoleGlassCard>

              {/* DualSense Adaptive Trigger & Haptic Feedback Studio */}
              <ConsoleGlassCard radius="lg" className="min-w-0 space-y-4 p-5">
                <div className="inline-flex items-center gap-1.5 text-sm font-semibold">
                  <ConsoleIcon icon={Gamepad2} size="sm" className="text-[var(--psx-cobalt-ink)]" />
                  <span>
                    {isZh ? "无线手柄自适应扳机调校" : "Controller Trigger & Haptic Tuning"}
                  </span>
                </div>

                <div className="space-y-2">
                  <div
                    style={{ color: "var(--psx-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? "自适应扳机阻尼强度 (L2 / R2)" : "Trigger Effect Intensity (L2 / R2)"}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(["strong", "medium", "weak", "off"] as TriggerIntensity[]).map((level) => {
                      const active = triggerIntensity === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setTriggerIntensity(level)}
                          style={{
                            backgroundColor: active ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
                            color: active ? "var(--psx-ink-on-cobalt)" : "var(--psx-ink-secondary)",
                            border: "1px solid var(--psx-border)",
                            borderRadius: "var(--psx-radius-sm)",
                          }}
                          className="psx-spatial-motion psx-spatial-focus cursor-pointer px-3 py-2 text-xs font-semibold"
                        >
                          {intensityLabels[level][locale]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="space-y-2 pt-1">
                  <div
                    style={{ color: "var(--psx-ink-secondary)" }}
                    className="text-xs font-medium"
                  >
                    {isZh ? "线性马达触觉震动强度" : "Haptic Vibration Intensity"}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {(["strong", "medium", "weak", "off"] as TriggerIntensity[]).map((level) => {
                      const active = vibrationIntensity === level;
                      return (
                        <button
                          key={level}
                          type="button"
                          onClick={() => setVibrationIntensity(level)}
                          style={{
                            backgroundColor: active ? "var(--psx-cobalt)" : "var(--psx-bg-subtle)",
                            color: active ? "var(--psx-ink-on-cobalt)" : "var(--psx-ink-secondary)",
                            border: "1px solid var(--psx-border)",
                            borderRadius: "var(--psx-radius-sm)",
                          }}
                          className="psx-spatial-motion psx-spatial-focus cursor-pointer px-3 py-2 text-xs font-semibold"
                        >
                          {intensityLabels[level][locale]}
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--psx-bg-subtle)",
                    border: "1px solid var(--psx-border)",
                    borderRadius: "var(--psx-radius-sm)",
                    color: "var(--psx-ink-muted)",
                  }}
                  className="p-3 text-[11px] leading-relaxed"
                >
                  {isZh
                    ? `当前配置：扳机阻力「${intensityLabels[triggerIntensity].zh}」、触觉震动「${intensityLabels[vibrationIntensity].zh}」。在竞速刹车与拉弓蓄力时实时反馈阻力曲线。`
                    : `Active profile: Trigger "${intensityLabels[triggerIntensity].en}", Haptics "${intensityLabels[vibrationIntensity].en}" — dynamically mapped to brake tension and bow draw.`}
                </div>
              </ConsoleGlassCard>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
