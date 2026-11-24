import {
  Bell,
  Camera,
  Check,
  Fingerprint,
  KeyRound,
  Laptop,
  Layers,
  Lock,
  Mic,
  Monitor,
  Moon,
  Palette,
  ShieldCheck,
  Sparkles,
  Sun,
  UserCheck,
} from "lucide-react";
import * as React from "react";
import {
  AcrAcrylicPane,
  AcrBadge,
  AcrButton,
  AcrIcon,
  AcrInput,
  AcrNavItem,
  AcrPrismMark,
  AcrSettingsCard,
  type AcrLocale,
} from "../primitives";

type SettingsNavId = "system" | "personalization" | "accounts" | "privacy";

interface AccentOption {
  id: string;
  label: { zh: string; en: string };
  hex: string;
}

const ACCENT_OPTIONS: AccentOption[] = [
  { id: "cobalt", label: { zh: "流光钴蓝", en: "Fluent Cobalt" }, hex: "#005a9e" },
  { id: "teal", label: { zh: "岚青碧玉", en: "Storm Teal" }, hex: "#0b6b63" },
  { id: "indigo", label: { zh: "暮蓝云母", en: "Mica Indigo" }, hex: "#374f96" },
  { id: "ochre", label: { zh: "暖光琥珀", en: "Warm Ochre" }, hex: "#8a4b00" },
  { id: "forest", label: { zh: "松林冷翠", en: "Pine Sage" }, hex: "#1e6b43" },
  { id: "berry", label: { zh: "绛红微光", en: "Berry Rose" }, hex: "#a81c28" },
];

function CompactSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`acr-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
        checked
          ? "border-transparent bg-[var(--acr-accent-fill)]"
          : "border-[var(--acr-border-strong)] bg-[var(--acr-bg-card)]"
      }`}
    >
      <span
        aria-hidden="true"
        className={`acr-transition h-4 w-4 rounded-full ${
          checked
            ? "translate-x-5 bg-[var(--acr-on-accent)]"
            : "translate-x-0.5 bg-[var(--acr-ink-sub)]"
        }`}
      />
    </button>
  );
}

export default function FrostedAcrylicFluentAuthAndSettings({
  locale = "zh",
}: {
  locale?: AcrLocale;
}) {
  const isZh = locale === "zh";

  const [activeNav, setActiveNav] = React.useState<SettingsNavId>("personalization");

  // Account Hello PIN / Passkey Verification
  const [accountEmail, setAccountEmail] = React.useState("lin.qiao@fluentdesk.app");
  const [passkey, setPasskey] = React.useState("FLU-2026-HELLO");
  const [authError, setAuthError] = React.useState<string | undefined>(undefined);
  const [verified, setVerified] = React.useState(false);

  // WinUI 3 Personalization & System Controls
  const [transparencyOn, setTransparencyOn] = React.useState(true);
  const [micaEffectsOn, setMicaEffectsOn] = React.useState(true);
  const [accentId, setAccentId] = React.useState("cobalt");
  const [titlebarAccent, setTitlebarAccent] = React.useState(true);
  const [nightLightOn, setNightLightOn] = React.useState(false);
  const [nightWarmth, setNightWarmth] = React.useState(48);
  const [focusAssistOn, setFocusAssistOn] = React.useState(true);
  const [startupAlertsOn, setStartupAlertsOn] = React.useState(false);
  const [displayScale, setDisplayScale] = React.useState<"100%" | "125%" | "150%">("125%");
  const [cameraAccess, setCameraAccess] = React.useState(true);
  const [micAccess, setMicAccess] = React.useState(true);

  const selectedAccent = ACCENT_OPTIONS.find((item) => item.id === accentId) ?? ACCENT_OPTIONS[0];

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = passkey.trim();
    const validPasskey = cleaned.startsWith("FLU-") && cleaned.length >= 10;
    const validPin = /^\d{6}$/.test(cleaned);
    if (!validPasskey && !validPin) {
      setVerified(false);
      setAuthError(
        isZh
          ? "请输入有效的 Hello 通行密钥（以 FLU- 开头且不少于 10 位）或 6 位数字 PIN。"
          : "Enter a valid Hello Passkey starting with FLU- (10+ characters) or a 6-digit PIN."
      );
      return;
    }
    setAuthError(undefined);
    setVerified(true);
  };

  const navItems: Array<{
    id: SettingsNavId;
    label: { zh: string; en: string };
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }> = [
    { id: "system", label: { zh: "系统", en: "System" }, icon: Monitor },
    { id: "personalization", label: { zh: "个性化", en: "Personalization" }, icon: Palette },
    { id: "accounts", label: { zh: "账户安全", en: "Accounts" }, icon: UserCheck },
    { id: "privacy", label: { zh: "隐私与权限", en: "Privacy" }, icon: ShieldCheck },
  ];

  const activeNavMeta = navItems.find((item) => item.id === activeNav) ?? navItems[1];

  return (
    <div className="acr-root min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto max-w-[1180px]">
        <AcrAcrylicPane surface="mica" padded={false}>
          <div className="grid lg:grid-cols-12">
            {/* Left WinUI 3 Navigation Rail */}
            <aside className="flex flex-col justify-between gap-5 border-b border-[var(--acr-border-faint)] bg-[var(--acr-pane)] p-4 lg:col-span-3 lg:border-r lg:border-b-0">
              <div className="space-y-4">
                {/* User Account Badge */}
                <div className="acr-layer flex items-center gap-3 p-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--acr-accent-fill)] text-xs font-bold text-[var(--acr-on-accent)]">
                    LQ
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-[var(--acr-ink)]">Lin Qiao</div>
                    <div className="truncate text-[11px] text-[var(--acr-ink-muted)]">
                      {accountEmail}
                    </div>
                  </div>
                </div>

                {/* Navigation Rail with 3px Vertical Fluent Cobalt Accent Pill */}
                <nav
                  aria-label={isZh ? "系统设置分类" : "Settings categories"}
                  className="space-y-1"
                >
                  {navItems.map((item) => (
                    <AcrNavItem
                      key={item.id}
                      icon={item.icon}
                      label={isZh ? item.label.zh : item.label.en}
                      active={activeNav === item.id}
                      onClick={() => setActiveNav(item.id)}
                    />
                  ))}
                </nav>
              </div>

              <div className="acr-well space-y-1.5 p-3 text-xs">
                <div className="flex items-center gap-2 font-semibold text-[var(--acr-ink)]">
                  <AcrPrismMark className="h-5 w-5 shrink-0" />
                  <span>FluentDesk 11</span>
                </div>
                <div className="acr-mono text-[10.5px] text-[var(--acr-ink-muted)]">
                  {isZh ? "版本 26H2 · 已同步云端配置" : "Version 26H2 · Cloud Synced"}
                </div>
              </div>
            </aside>

            {/* Right Settings Content Pane */}
            <main className="min-w-0 space-y-5 p-4 sm:p-6 lg:col-span-9">
              {/* Header */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--acr-border-faint)] pb-4">
                <div>
                  <div className="acr-mono text-[10.5px] font-semibold tracking-[0.11em] text-[var(--acr-accent-text)]">
                    FLUENTDESK 11 · WINUI SETTINGS
                  </div>
                  <h1 className="acr-display mt-0.5 text-xl font-bold text-[var(--acr-ink)] sm:text-2xl">
                    {isZh
                      ? `系统设置 · ${activeNavMeta.label.zh}`
                      : `Settings · ${activeNavMeta.label.en}`}
                  </h1>
                </div>

                <AcrBadge tone={verified ? "teal" : "accent"}>
                  <AcrIcon icon={verified ? Check : Fingerprint} size="xs" />
                  {verified
                    ? isZh
                      ? "Hello 密钥已验证"
                      : "HELLO VERIFIED"
                    : isZh
                      ? "待验证账户密钥"
                      : "VERIFY HELLO PASSKEY"}
                </AcrBadge>
              </div>

              <div className="grid gap-5 xl:grid-cols-12">
                {/* Left 7 Cols: Authentic WinUI 3 Settings Expander Cards */}
                <div className="min-w-0 space-y-3 xl:col-span-7">
                  {activeNav === "personalization" ? (
                    <>
                      <AcrSettingsCard
                        icon={Layers}
                        title={isZh ? "透明与 Mica 云母效果" : "Transparency & Mica effects"}
                        subtitle={
                          isZh
                            ? "窗口基底与悬浮浮层呈现柔和半透明景深"
                            : "Show translucent Mica and Acrylic depth across windows and flyouts"
                        }
                        defaultExpanded
                        control={
                          <CompactSwitch
                            checked={transparencyOn}
                            onChange={setTransparencyOn}
                            label={isZh ? "透明与 Mica 云母效果" : "Transparency & Mica effects"}
                          />
                        }
                      >
                        <div className="flex flex-wrap items-center justify-between gap-3">
                          <div className="text-xs text-[var(--acr-ink-sub)]">
                            {isZh
                              ? "Mica 桌面壁纸采光（用于主窗口与设置侧栏）"
                              : "Mica desktop tint (for main windows and navigation panes)"}
                          </div>
                          <CompactSwitch
                            checked={micaEffectsOn}
                            onChange={setMicaEffectsOn}
                            label={isZh ? "Mica 桌面壁纸采光" : "Mica desktop tint"}
                          />
                        </div>
                      </AcrSettingsCard>

                      <AcrSettingsCard
                        icon={Palette}
                        title={isZh ? "主题强调色" : "Accent color"}
                        subtitle={
                          isZh
                            ? `当前选用：${selectedAccent.label.zh}`
                            : `Active swatch: ${selectedAccent.label.en}`
                        }
                        defaultExpanded
                        control={
                          <span
                            style={{ backgroundColor: selectedAccent.hex }}
                            className="h-5 w-5 rounded-full border border-[var(--acr-border-strong)]"
                            aria-hidden="true"
                          />
                        }
                      >
                        <div className="space-y-3">
                          <div className="flex flex-wrap gap-2">
                            {ACCENT_OPTIONS.map((swatch) => {
                              const active = swatch.id === accentId;
                              return (
                                <button
                                  key={swatch.id}
                                  type="button"
                                  onClick={() => setAccentId(swatch.id)}
                                  aria-pressed={active}
                                  className={`acr-transition inline-flex cursor-pointer items-center gap-2 rounded-[8px] border px-2.5 py-1.5 text-xs font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--acr-accent)] ${
                                    active
                                      ? "border-[var(--acr-accent)] bg-[var(--acr-bg-active)] text-[var(--acr-ink)]"
                                      : "border-[var(--acr-border)] bg-[var(--acr-bg-card)] text-[var(--acr-ink-sub)] hover:text-[var(--acr-ink)]"
                                  }`}
                                >
                                  <span
                                    style={{ backgroundColor: swatch.hex }}
                                    className="flex h-4 w-4 items-center justify-center rounded-full text-[#ffffff]"
                                  >
                                    {active ? <AcrIcon icon={Check} size="xs" /> : null}
                                  </span>
                                  <span>{isZh ? swatch.label.zh : swatch.label.en}</span>
                                </button>
                              );
                            })}
                          </div>
                          <div className="flex items-center justify-between gap-3 border-t border-[var(--acr-border-faint)] pt-2.5">
                            <span className="text-xs text-[var(--acr-ink-sub)]">
                              {isZh
                                ? "在窗口标题栏与导航胶囊显示强调色"
                                : "Show accent color on title bars and window borders"}
                            </span>
                            <CompactSwitch
                              checked={titlebarAccent}
                              onChange={setTitlebarAccent}
                              label={
                                isZh ? "在窗口标题栏显示强调色" : "Show accent color on title bars"
                              }
                            />
                          </div>
                        </div>
                      </AcrSettingsCard>

                      <AcrSettingsCard
                        icon={Moon}
                        title={isZh ? "夜间模式计划" : "Night light schedule"}
                        subtitle={
                          nightLightOn
                            ? isZh
                              ? `已开启 · 暖色强度 ${nightWarmth}%`
                              : `Enabled · Warmth ${nightWarmth}%`
                            : isZh
                              ? "日落至日出自动切换低蓝光色温"
                              : "Shift to warmer tones from sunset to sunrise"
                        }
                        control={
                          <CompactSwitch
                            checked={nightLightOn}
                            onChange={setNightLightOn}
                            label={isZh ? "夜间模式计划" : "Night light schedule"}
                          />
                        }
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span className="font-semibold text-[var(--acr-ink)]">
                              {isZh ? "色温暖度" : "Color warmth"}
                            </span>
                            <span className="acr-mono font-semibold text-[var(--acr-accent-text)]">
                              {nightWarmth}%
                            </span>
                          </div>
                          <input
                            aria-label={isZh ? "调节夜间模式暖度" : "Adjust night light warmth"}
                            type="range"
                            min={15}
                            max={85}
                            value={nightWarmth}
                            onChange={(e) => setNightWarmth(Number(e.target.value))}
                            className="w-full cursor-pointer accent-[var(--acr-accent)]"
                          />
                        </div>
                      </AcrSettingsCard>

                      <AcrSettingsCard
                        icon={Sparkles}
                        title={isZh ? "专注助手与启动通知" : "Focus assist & startup alerts"}
                        subtitle={
                          isZh
                            ? "全屏演示与专注时段静音桌面弹窗通知"
                            : "Silence toast banners during focus blocks and presentations"
                        }
                        control={
                          <CompactSwitch
                            checked={focusAssistOn}
                            onChange={setFocusAssistOn}
                            label={isZh ? "专注助手" : "Focus assist"}
                          />
                        }
                      >
                        <div className="flex items-center justify-between gap-3">
                          <span className="text-xs text-[var(--acr-ink-sub)]">
                            {isZh ? "登录桌面时显示新功能通知" : "Show startup tips after sign-in"}
                          </span>
                          <CompactSwitch
                            checked={startupAlertsOn}
                            onChange={setStartupAlertsOn}
                            label={isZh ? "启动通知" : "Startup notifications"}
                          />
                        </div>
                      </AcrSettingsCard>
                    </>
                  ) : null}

                  {activeNav === "system" ? (
                    <>
                      <AcrSettingsCard
                        icon={Sun}
                        title={isZh ? "显示缩放与布局" : "Display scale & layout"}
                        subtitle={
                          isZh
                            ? `当前缩放比例 ${displayScale}（推荐用于高分屏）`
                            : `Active scale ${displayScale} (recommended for HiDPI displays)`
                        }
                        defaultExpanded
                        control={<AcrBadge tone="accent">{displayScale}</AcrBadge>}
                      >
                        <div className="flex flex-wrap gap-2">
                          {(["100%", "125%", "150%"] as const).map((scale) => (
                            <AcrButton
                              key={scale}
                              size="sm"
                              variant={displayScale === scale ? "accent" : "acrylic"}
                              onClick={() => setDisplayScale(scale)}
                            >
                              {scale}
                            </AcrButton>
                          ))}
                        </div>
                      </AcrSettingsCard>

                      <AcrSettingsCard
                        icon={Moon}
                        title={isZh ? "夜间低蓝光滤镜" : "Night light filter"}
                        subtitle={isZh ? "22:00 至 07:00 自动启用" : "Scheduled 22:00 – 07:00"}
                        control={
                          <CompactSwitch
                            checked={nightLightOn}
                            onChange={setNightLightOn}
                            label={isZh ? "夜间低蓝光滤镜" : "Night light filter"}
                          />
                        }
                      />

                      <AcrSettingsCard
                        icon={Bell}
                        title={isZh ? "系统启动与通知提醒" : "Startup notifications"}
                        subtitle={
                          isZh
                            ? "登录系统后展示云盘同步与日历摘要"
                            : "Show cloud sync summary and calendar reminders on sign-in"
                        }
                        control={
                          <CompactSwitch
                            checked={startupAlertsOn}
                            onChange={setStartupAlertsOn}
                            label={isZh ? "系统启动通知" : "Startup notifications"}
                          />
                        }
                      />
                    </>
                  ) : null}

                  {activeNav === "accounts" ? (
                    <>
                      <AcrSettingsCard
                        icon={Fingerprint}
                        title={isZh ? "Hello 安全密钥与 PIN 登录" : "Hello Passkey & PIN sign-in"}
                        subtitle={
                          verified
                            ? isZh
                              ? "当前设备已通过安全密钥核验"
                              : "Verified on this device with hardware-backed passkey"
                            : isZh
                              ? "在右侧输入 FLU-* 密钥或 6 位 PIN 完成验证"
                              : "Complete verification on the right with your FLU-* key or 6-digit PIN"
                        }
                        control={
                          <AcrBadge tone={verified ? "teal" : "amber"}>
                            {verified
                              ? isZh
                                ? "已验证"
                                : "Verified"
                              : isZh
                                ? "未验证"
                                : "Pending"}
                          </AcrBadge>
                        }
                      />
                      <AcrSettingsCard
                        icon={Laptop}
                        title={isZh ? "已同步的流光设备" : "Synced FluentDesk devices"}
                        subtitle={
                          isZh
                            ? "Studio Book 15 · Workstation Pro（壁纸与主题同步中）"
                            : "Studio Book 15 · Workstation Pro (theme & preferences synced)"
                        }
                        control={<AcrBadge tone="accent">2</AcrBadge>}
                      />
                    </>
                  ) : null}

                  {activeNav === "privacy" ? (
                    <>
                      <AcrSettingsCard
                        icon={Camera}
                        title={isZh ? "摄像头访问权限" : "Camera access"}
                        subtitle={
                          isZh
                            ? "允许视频会议与桌面录屏应用调用摄像头"
                            : "Allow meeting and screen-recording apps to use the camera"
                        }
                        control={
                          <CompactSwitch
                            checked={cameraAccess}
                            onChange={setCameraAccess}
                            label={isZh ? "摄像头访问权限" : "Camera access"}
                          />
                        }
                      />
                      <AcrSettingsCard
                        icon={Mic}
                        title={isZh ? "麦克风访问权限" : "Microphone access"}
                        subtitle={
                          isZh
                            ? "允许语音备忘录与会议频道使用内置麦克风"
                            : "Allow voice notes and conference channels to access microphone"
                        }
                        control={
                          <CompactSwitch
                            checked={micAccess}
                            onChange={setMicAccess}
                            label={isZh ? "麦克风访问权限" : "Microphone access"}
                          />
                        }
                      />
                      <AcrSettingsCard
                        icon={Lock}
                        title={isZh ? "应用诊断数据最小化" : "Minimal diagnostic telemetry"}
                        subtitle={
                          isZh
                            ? "仅在遇到崩溃时发送必要系统状态"
                            : "Send only required stability reports when an app closes unexpectedly"
                        }
                        control={<AcrBadge tone="teal">{isZh ? "已开启" : "Protected"}</AcrBadge>}
                      />
                    </>
                  ) : null}
                </div>

                {/* Right 5 Cols: Hello PIN / Passkey Verification + Live Mica/Acrylic Preview */}
                <div className="min-w-0 space-y-4 xl:col-span-5">
                  {/* Live Mica & Acrylic Window Preview Card */}
                  <div className="acr-layer space-y-3 p-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="acr-display text-xs font-bold text-[var(--acr-ink)]">
                        {isZh ? "实时云母与亚克力预览" : "Live Mica & Acrylic Preview"}
                      </span>
                      <AcrBadge tone={transparencyOn ? "accent" : "neutral"}>
                        {transparencyOn
                          ? micaEffectsOn
                            ? "Mica + Acrylic"
                            : "Acrylic"
                          : isZh
                            ? "纯色模式"
                            : "Solid"}
                      </AcrBadge>
                    </div>

                    {/* Interactive Mini Desktop Preview */}
                    <div
                      className="relative overflow-hidden rounded-[10px] border border-[var(--acr-border)] p-3"
                      style={{
                        background: nightLightOn
                          ? "linear-gradient(135deg, var(--acr-amber-soft), var(--acr-accent-soft))"
                          : "linear-gradient(135deg, var(--acr-accent-soft), var(--acr-teal-soft))",
                      }}
                    >
                      <div
                        className={`overflow-hidden rounded-[8px] border border-[var(--acr-border)] shadow-[var(--acr-shadow-tile)] ${
                          transparencyOn
                            ? "bg-[var(--acr-pane-elevated)]"
                            : "bg-[var(--acr-bg-card)]"
                        }`}
                      >
                        <div
                          className="flex items-center justify-between border-b border-[var(--acr-border-faint)] px-2.5 py-1.5 text-[10px] font-semibold"
                          style={
                            titlebarAccent
                              ? { backgroundColor: selectedAccent.hex, color: "#ffffff" }
                              : {
                                  backgroundColor: "var(--acr-bg-surface)",
                                  color: "var(--acr-ink)",
                                }
                          }
                        >
                          <span>FluentDesk 11</span>
                          <span className="acr-mono">— □ ×</span>
                        </div>

                        <div className="grid grid-cols-12 gap-2 p-2.5">
                          <div className="col-span-5 space-y-1">
                            <div className="relative rounded-[5px] bg-[var(--acr-bg-active)] py-1 pr-1.5 pl-2.5 text-[10px] font-semibold text-[var(--acr-ink)]">
                              <span
                                aria-hidden="true"
                                style={{ backgroundColor: selectedAccent.hex }}
                                className="absolute top-1 bottom-1 left-0.5 w-[3px] rounded-full"
                              />
                              {isZh ? "概览" : "Home"}
                            </div>
                            <div className="rounded-[5px] py-1 pr-1.5 pl-2.5 text-[10px] text-[var(--acr-ink-muted)]">
                              {isZh ? "文档" : "Files"}
                            </div>
                          </div>
                          <div className="col-span-7 flex flex-col justify-between gap-2">
                            <div className="text-[10px] text-[var(--acr-ink-sub)]">
                              {focusAssistOn
                                ? isZh
                                  ? "专注静音已开启"
                                  : "Focus Assist active"
                                : isZh
                                  ? "全部桌面通知开启"
                                  : "All alerts active"}
                            </div>
                            <span
                              style={{ backgroundColor: selectedAccent.hex }}
                              className="inline-flex w-fit rounded-[5px] px-2 py-0.5 text-[10px] font-semibold text-[#ffffff]"
                            >
                              {isZh ? selectedAccent.label.zh : selectedAccent.label.en}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Hello PIN / Passkey Account Verification Form */}
                  <form onSubmit={handleVerify} className="acr-layer space-y-3.5 p-4">
                    <div className="flex items-center gap-2 text-sm font-bold text-[var(--acr-ink)]">
                      <AcrIcon
                        icon={KeyRound}
                        size="sm"
                        className="text-[var(--acr-accent-text)]"
                      />
                      <span>{isZh ? "Hello 账户密钥验证" : "Hello Account Verification"}</span>
                    </div>

                    <AcrInput
                      label={isZh ? "流光账户邮箱" : "FluentDesk Account"}
                      type="email"
                      value={accountEmail}
                      onChange={(e) => setAccountEmail(e.target.value)}
                    />

                    <AcrInput
                      label={
                        isZh
                          ? "通行密钥（FLU-*）或 6 位 PIN"
                          : "Hello Passkey (FLU-*) or 6-Digit PIN"
                      }
                      value={passkey}
                      onChange={(e) => {
                        setPasskey(e.target.value);
                        if (authError) setAuthError(undefined);
                      }}
                      error={authError}
                      helper={
                        isZh
                          ? "支持以 FLU- 开头的设备通行密钥或 6 位安全 PIN 码"
                          : "Accepts a FLU-* device passkey or a 6-digit Hello PIN"
                      }
                    />

                    <div className="flex flex-wrap gap-2 pt-0.5">
                      <AcrButton type="submit" variant="accent" size="sm">
                        <AcrIcon icon={ShieldCheck} size="xs" />
                        {isZh ? "验证并同步设置" : "Verify & Sync"}
                      </AcrButton>
                      <AcrButton
                        type="button"
                        variant="acrylic"
                        size="sm"
                        onClick={() => {
                          setPasskey("FLU-2026-HELLO");
                          setAuthError(undefined);
                          setVerified(false);
                        }}
                      >
                        {isZh ? "填入示例密钥" : "Fill Demo Passkey"}
                      </AcrButton>
                    </div>

                    {verified ? (
                      <div className="acr-well flex items-center gap-2 p-2.5 text-xs font-semibold text-[var(--acr-teal-text)]">
                        <AcrIcon icon={Check} size="sm" />
                        <span>
                          {isZh
                            ? "账户已验证，个性化外观与隐私偏好已同步至云端。"
                            : "Account verified. Personalization and privacy preferences synced."}
                        </span>
                      </div>
                    ) : null}
                  </form>
                </div>
              </div>
            </main>
          </div>
        </AcrAcrylicPane>
      </div>
    </div>
  );
}
