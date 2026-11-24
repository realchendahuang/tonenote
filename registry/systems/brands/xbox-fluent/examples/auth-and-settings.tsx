import { CheckCircle2, Gamepad2, HardDrive, Lock, Power, ShieldCheck, User } from "lucide-react";
import * as React from "react";
import {
  EmeraldNexusMark,
  XbxAlert,
  XbxBadge,
  XbxButton,
  XbxGamerscorePill,
  XbxIcon,
  XbxInput,
  XbxPanel,
  XbxPromptBar,
  XbxSwitch,
} from "../primitives";

type PowerMode = "shutdown" | "sleep";

export default function XboxFluentAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [gamertag, setGamertag] = React.useState("EmeraldVanguard#4092");
  const [passkey, setPasskey] = React.useState("248610");
  const [powerMode, setPowerMode] = React.useState<PowerMode>("shutdown");
  const [highFocusRim, setHighFocusRim] = React.useState(true);
  const [narrator, setNarrator] = React.useState(false);
  const [copilot, setCopilot] = React.useState(true);
  const [vrr120, setVrr120] = React.useState(true);
  const [submitted, setSubmitted] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [savedBanner, setSavedBanner] = React.useState(false);

  const tagError =
    submitted && !/^[A-Za-z][A-Za-z0-9_#-]{3,21}$/.test(gamertag.trim())
      ? isZh
        ? "玩家代号需以字母开头，长度 4–22 位（仅支持字母、数字、_、#、-）。"
        : "Gamertag must start with a letter and be 4–22 chars (letters, digits, _, #, -)."
      : null;

  const passkeyError =
    submitted && !/^\d{6}$/.test(passkey.trim())
      ? isZh
        ? "主机 6 位手柄密钥必须为恰好 6 位数字。"
        : "Console passkey must be exactly 6 numeric digits."
      : null;

  const handleSave = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitted(true);
    setSavedBanner(false);
    const okTag = /^[A-Za-z][A-Za-z0-9_#-]{3,21}$/.test(gamertag.trim());
    const okKey = /^\d{6}$/.test(passkey.trim());
    if (!okTag || !okKey) return;

    setSaving(true);
    window.setTimeout(() => {
      setSaving(false);
      setSavedBanner(true);
    }, 480);
  };

  const storageVolumes = [
    {
      name: isZh ? "内置高速 NVMe SSD" : "Internal Velocity NVMe SSD",
      kind: "NVMe Gen4",
      usedGb: 618,
      totalGb: 802,
      quickResume: true,
    },
    {
      name: isZh ? "1TB 存储扩展卡 (插槽 A)" : "1TB Storage Expansion Card",
      kind: "CFexpress",
      usedGb: 412,
      totalGb: 920,
      quickResume: true,
    },
    {
      name: isZh ? "外置 USB 3.2 归档盘" : "External USB 3.2 Archive Drive",
      kind: "Cold Store",
      usedGb: 1180,
      totalGb: 2000,
      quickResume: false,
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmeraldNexusMark className="h-8 w-8" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--xbx-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh ? "主机账户、存储与 XAG 无障碍" : "PROFILE, STORAGE & XAG ACCESSIBILITY"}
              </div>
              <h1
                style={{ fontFamily: "var(--xbx-font-display)" }}
                className="text-[22px] leading-[1.1] font-extrabold sm:text-[25px]"
              >
                {isZh
                  ? "玩家档案安全、扩展存储与电源偏好"
                  : "Gamertag Security, Expansion Storage & Power"}
              </h1>
            </div>
          </div>

          <XbxGamerscorePill score={48720} />
        </header>

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left 6 Cols: Gamertag & 6-Digit Passkey Form */}
          <div className="min-w-0 lg:col-span-6">
            <XbxPanel
              title={isZh ? "玩家档案与主机登录密钥" : "Gamertag & Console Passkey"}
              subtitle={
                isZh
                  ? "用于家庭共享主机登录与通行证商店购买二次确认。"
                  : "Protects living-room sign-in and Emerald Pass store purchases."
              }
            >
              <form onSubmit={handleSave} noValidate className="space-y-4">
                <XbxInput
                  id="xbx-gamertag"
                  label={isZh ? "玩家代号（Gamertag）" : "Gamertag"}
                  value={gamertag}
                  onChange={setGamertag}
                  placeholder="EmeraldVanguard#4092"
                  error={tagError}
                  leftIcon={<XbxIcon icon={User} size="sm" />}
                />

                <XbxInput
                  id="xbx-passkey"
                  label={isZh ? "6 位主机密钥（Passkey）" : "6-Digit Console Passkey"}
                  type="password"
                  value={passkey}
                  onChange={setPasskey}
                  placeholder="248610"
                  error={passkeyError}
                  helperText={
                    isZh
                      ? "支持在手柄方向键与肩键上快速输入 6 位数字密钥。"
                      : "Can be entered rapidly using D-pad and shoulder triggers."
                  }
                  leftIcon={<XbxIcon icon={Lock} size="sm" />}
                />

                <div className="flex flex-wrap items-center gap-2 pt-1">
                  <XbxButton
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={saving}
                    leftIcon={<XbxIcon icon={ShieldCheck} size="sm" />}
                  >
                    {saving
                      ? isZh
                        ? "保存中…"
                        : "Saving…"
                      : isZh
                        ? "保存主机档案"
                        : "Save Console Profile"}
                  </XbxButton>
                  <XbxButton
                    variant="default"
                    size="lg"
                    onClick={() => {
                      setGamertag("99");
                      setPasskey("123");
                      setSubmitted(true);
                      setSavedBanner(false);
                    }}
                  >
                    {isZh ? "测试校验错误" : "Test Validation"}
                  </XbxButton>
                </div>

                {savedBanner ? (
                  <XbxAlert
                    tone="emerald"
                    title={isZh ? "主机档案已同步" : "Console Profile Synced"}
                  >
                    {isZh
                      ? `玩家 ${gamertag} 已更新 6 位密钥与电源偏好（${powerMode === "shutdown" ? "节能关机" : "休眠瞬启"}）。`
                      : `Profile ${gamertag} updated with 6-digit passkey and ${powerMode === "shutdown" ? "Shutdown (Energy Saver)" : "Sleep (Instant-On)"} power mode.`}
                  </XbxAlert>
                ) : null}
              </form>
            </XbxPanel>
          </div>

          {/* Right 6 Cols: XAG Accessibility & Power Mode */}
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <XbxPanel
              blade
              title={isZh ? "XAG 无障碍与显示增强" : "XAG Accessibility & Display"}
              subtitle={
                isZh
                  ? "遵循 Xbox Accessibility Guidelines (XAG 102 / 112) 标准。"
                  : "Aligned with Xbox Accessibility Guidelines (XAG 102 & 112)."
              }
            >
              <div style={{ borderColor: "var(--xbx-divider)" }} className="divide-y">
                <div style={{ borderColor: "var(--xbx-divider)" }}>
                  <XbxSwitch
                    label={
                      isZh
                        ? "高对比翠绿焦点发光环 (XAG 112)"
                        : "High-Contrast Emerald Focus Rim (XAG 112)"
                    }
                    description={
                      isZh
                        ? "强化游戏磁贴外缘 2px 隔离切口与翠绿外晕，提升客厅远距焦点识别。"
                        : "Emphasise 2px tile cutout and luminous emerald halo for 10-foot clarity."
                    }
                    checked={highFocusRim}
                    onChange={setHighFocusRim}
                  />
                </div>
                <div style={{ borderColor: "var(--xbx-divider)" }}>
                  <XbxSwitch
                    label={isZh ? "主机屏幕讲述人 (Narrator)" : "Console Screen Narrator"}
                    description={
                      isZh
                        ? "使用方向键切换磁贴与 Guide 刀片时实时播报标题与成就分。"
                        : "Reads focused tile headlines, badges, and Gamerscore aloud."
                    }
                    checked={narrator}
                    onChange={setNarrator}
                  />
                </div>
                <div style={{ borderColor: "var(--xbx-divider)" }}>
                  <XbxSwitch
                    label={isZh ? "双控制器协同模式 (Copilot)" : "Dual-Controller Copilot"}
                    description={
                      isZh
                        ? "将两支手柄合并为单一玩家输入，方便无障碍辅助或双人协作。"
                        : "Links two controllers as a single input for assisted or shared play."
                    }
                    checked={copilot}
                    onChange={setCopilot}
                  />
                </div>
                <div style={{ borderColor: "var(--xbx-divider)" }}>
                  <XbxSwitch
                    label={isZh ? "120Hz VRR 与自动低延迟模式" : "120Hz VRR & Auto Low-Latency"}
                    checked={vrr120}
                    onChange={setVrr120}
                  />
                </div>
              </div>
            </XbxPanel>

            <XbxPanel
              title={isZh ? "主机电源选项" : "Console Power Options"}
              headerRight={<XbxIcon icon={Power} size="sm" />}
            >
              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                {(
                  [
                    {
                      id: "shutdown" as const,
                      title: isZh ? "节能关机（推荐）" : "Shutdown (Energy Saver)",
                      watts: "0.5W · Carbon Aware",
                    },
                    {
                      id: "sleep" as const,
                      title: isZh ? "休眠瞬启（远程游玩）" : "Sleep (Remote Play)",
                      watts: "11W · Instant Wake",
                    },
                  ] as const
                ).map((mode) => {
                  const active = powerMode === mode.id;
                  return (
                    <button
                      key={mode.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setPowerMode(mode.id)}
                      style={{
                        backgroundColor: active
                          ? "var(--xbx-primary-soft)"
                          : "var(--xbx-surface-elevated)",
                        borderColor: active ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                        borderRadius: "var(--xbx-radius-md)",
                      }}
                      className="xbx-motion xbx-focus cursor-pointer border p-3 text-left"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[13px] font-bold">{mode.title}</span>
                        {active ? (
                          <span style={{ color: "var(--xbx-primary-ink)" }}>
                            <XbxIcon icon={CheckCircle2} size="sm" />
                          </span>
                        ) : null}
                      </div>
                      <div
                        style={{
                          color: "var(--xbx-ink-muted)",
                          fontFamily: "var(--xbx-font-mono)",
                        }}
                        className="xbx-tabular mt-1 text-[11px]"
                      >
                        {mode.watts}
                      </div>
                    </button>
                  );
                })}
              </div>
            </XbxPanel>
          </div>
        </div>

        {/* Storage Expansion Volumes Table (overflow-x-auto) */}
        <XbxPanel
          title={isZh ? "主机存储设备与扩展卡容量" : "Console Storage & Expansion Cards"}
          headerRight={
            <span
              style={{
                color: "var(--xbx-ink-muted)",
                fontFamily: "var(--xbx-font-mono)",
              }}
              className="inline-flex items-center gap-1.5 text-[11.5px]"
            >
              <XbxIcon icon={HardDrive} size="xs" />
              <span>3 Volumes Mounted</span>
            </span>
          }
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left">
              <thead>
                <tr
                  style={{
                    borderBottomColor: "var(--xbx-border)",
                    color: "var(--xbx-ink-muted)",
                  }}
                  className="border-b text-[11px] font-bold tracking-[0.05em] uppercase"
                >
                  <th className="px-3 py-2.5">{isZh ? "存储卷" : "Storage Device"}</th>
                  <th className="px-3 py-2.5">{isZh ? "总线类型" : "Interface"}</th>
                  <th className="px-3 py-2.5 text-right">
                    {isZh ? "已用 / 总容量" : "Used / Total"}
                  </th>
                  <th className="px-3 py-2.5">
                    {isZh ? "X|S 与 Quick Resume" : "X|S & Quick Resume"}
                  </th>
                </tr>
              </thead>
              <tbody className="text-[13px]">
                {storageVolumes.map((vol) => {
                  const pct = Math.round((vol.usedGb / vol.totalGb) * 100);
                  return (
                    <tr
                      key={vol.name}
                      style={{ borderBottomColor: "var(--xbx-divider)" }}
                      className="border-b"
                    >
                      <td className="px-3 py-3 font-semibold">{vol.name}</td>
                      <td
                        style={{
                          color: "var(--xbx-ink-muted)",
                          fontFamily: "var(--xbx-font-mono)",
                        }}
                        className="px-3 py-3 text-[12px]"
                      >
                        {vol.kind}
                      </td>
                      <td
                        style={{ fontFamily: "var(--xbx-font-mono)" }}
                        className="xbx-tabular px-3 py-3 text-right text-[12px]"
                      >
                        {vol.usedGb} / {vol.totalGb} GB ({pct}%)
                      </td>
                      <td className="px-3 py-3">
                        <XbxBadge tone={vol.quickResume ? "quick" : "neutral"}>
                          {vol.quickResume
                            ? isZh
                              ? "原生支持"
                              : "SUPPORTED"
                            : isZh
                              ? "仅归档存储"
                              : "ARCHIVE ONLY"}
                        </XbxBadge>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </XbxPanel>

        <XbxPromptBar
          prompts={[
            { button: "A", label: isZh ? "切换设置" : "Toggle Setting" },
            { button: "B", label: isZh ? "返回主屏" : "Back to Home" },
            { button: "X", label: isZh ? "校准 HDR" : "Calibrate HDR" },
          ]}
          rightMeta={
            <>
              <XbxIcon icon={Gamepad2} size="xs" />
              <span>{copilot ? "Copilot ON" : "Single Pad"}</span>
            </>
          }
        />
      </div>
    </div>
  );
}
