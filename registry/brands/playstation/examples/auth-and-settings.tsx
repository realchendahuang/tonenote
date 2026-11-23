import { CheckCircle2, Monitor, ShieldCheck, UserCheck } from "lucide-react";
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

export default function ConsoleAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";

  const [onlineId, setOnlineId] = React.useState("aegis_ranger_07");
  const [parentalPin, setParentalPin] = React.useState("2048");
  const [idErr, setIdErr] = React.useState<string | null>(null);
  const [pinErr, setPinErr] = React.useState<string | null>(null);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  const [perfMode, setPerfMode] = React.useState<"performance" | "fidelity">("performance");
  const [consolePrefs, setConsolePrefs] = React.useState({
    hdrOutput: true,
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
          ? `玩家档案 @${onlineId} 与主控台 PIN 已同步至云端。`
          : `Profile @${onlineId} and console passcode synced to cloud.`
      );
    }, 380);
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
      <div className="mx-auto grid max-w-6xl items-start gap-5 lg:grid-cols-12">
        {/* Left: Console Profile & Parental PIN Validation */}
        <ConsoleGlassCard radius="lg" className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-7">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <AegisPlayMark className="h-6 w-6" />
                <span
                  style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                  className="text-[11px] font-semibold uppercase tracking-[0.1em]"
                >
                  {isZh ? "玩家账户与登录锁" : "PROFILE & CONSOLE PASSCODE"}
                </span>
              </div>
              <h1
                style={{ fontFamily: "var(--psx-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.025em]"
              >
                {isZh ? "神盾主机身份与安全校验" : "AegisPlay Identity & Passcode Settings"}
              </h1>
            </div>
            <ConsoleTrophyBadge tier="platinum" count={2} locale={locale} />
          </div>

          <form onSubmit={handleSave} noValidate className="space-y-4">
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
              label={isZh ? "4 位主机登录密码 (PIN)" : "4-Digit Console Login Passcode"}
              value={parentalPin}
              onChange={(e) => {
                setParentalPin(e.target.value);
                if (pinErr) setPinErr(null);
              }}
              mono
              maxLength={6}
              error={pinErr}
            />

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
              <ConsoleButton type="submit" variant="cobalt" loading={saving}>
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

        {/* Right: Performance Mode & Hardware Switches */}
        <ConsoleGlassCard radius="lg" className="min-w-0 space-y-5 p-5 sm:p-6 lg:col-span-5">
          <div className="flex items-center justify-between gap-2">
            <div className="inline-flex items-center gap-1.5 text-sm font-extrabold">
              <ConsoleIcon icon={Monitor} size="sm" className="text-[var(--psx-cobalt-ink)]" />
              <span>{isZh ? "显示性能与空间音频" : "Display Mode & Spatial Audio"}</span>
            </div>
            <ConsoleIcon icon={ShieldCheck} size="sm" className="text-[var(--psx-positive)]" />
          </div>

          <div className="grid grid-cols-2 gap-2.5">
            {(
              [
                {
                  id: "performance",
                  title: isZh ? "性能优先" : "Performance",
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
                    backgroundColor: active ? "var(--psx-cobalt-soft)" : "var(--psx-bg-subtle)",
                    border: "1px solid var(--psx-border)",
                    borderRadius: "var(--psx-radius-md)",
                  }}
                  className={`psx-spatial-motion psx-spatial-focus cursor-pointer p-3 text-left ${
                    active ? "psx-spatial-active" : ""
                  }`}
                >
                  <div className="text-xs font-extrabold">{mode.title}</div>
                  <div
                    style={{ fontFamily: "var(--psx-font-mono)", color: "var(--psx-cobalt-ink)" }}
                    className="mt-0.5 text-[10px] font-bold"
                  >
                    {mode.sub}
                  </div>
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            {(
              [
                {
                  key: "hdrOutput",
                  title: { zh: "自动 HDR10 输出", en: "Automatic HDR10 Output" },
                  desc: {
                    zh: "仅在支持的电影级游戏与电视上启用高动态范围。",
                    en: "Enable high dynamic range automatically for supported titles.",
                  },
                },
                {
                  key: "spatialAudio",
                  title: { zh: "耳机 3D 空间音效", en: "3D Spatial Audio for Headphones" },
                  desc: {
                    zh: "提供多方位声场定位，增强沉浸感与听声辨位。",
                    en: "Deliver directional object-based audio through any headset.",
                  },
                },
                {
                  key: "cloudAutoSync",
                  title: { zh: "退出后自动同步云存档", en: "Auto-Sync Cloud Saves" },
                  desc: {
                    zh: "关闭游戏时将最新进度与奖杯记录自动备份。",
                    en: "Back up save states and trophy snapshots on game exit.",
                  },
                },
                {
                  key: "restModeUsb",
                  title: { zh: "待机模式手柄供电", en: "Supply USB Power in Rest Mode" },
                  desc: {
                    zh: "主机休眠后持续为无线手柄充电 3 小时。",
                    en: "Keep charging wireless controllers for 3 hours while resting.",
                  },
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
                className="flex items-start justify-between gap-3 p-3"
              >
                <div className="min-w-0 space-y-0.5">
                  <div className="text-xs font-bold">{row.title[locale]}</div>
                  <div style={{ color: "var(--psx-ink-muted)" }} className="text-[11px]">
                    {row.desc[locale]}
                  </div>
                </div>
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
      </div>
    </div>
  );
}
