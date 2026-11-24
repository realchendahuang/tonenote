import {
  CheckCircle2,
  Gamepad2,
  Lock,
  Palette,
  Settings,
  ShieldCheck,
  Vibrate,
} from "lucide-react";
import * as React from "react";
import {
  NswActionLegend,
  NswAlert,
  NswBadge,
  NswButton,
  NswCard,
  NswIcon,
  NswInput,
  NswSwitch,
} from "../primitives";

type SettingsSection = "themes" | "controllers" | "parental";

export default function NintendoSwitchSystemSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [section, setSection] = React.useState<SettingsSection>("controllers");
  const [themePref, setThemePref] = React.useState<"basic-white" | "basic-black">("basic-white");
  const [gripOrder, setGripOrder] = React.useState<"dual" | "single-coop">("dual");
  const [rumbleEnabled, setRumbleEnabled] = React.useState(true);
  const [rumbleTestActive, setRumbleTestActive] = React.useState(false);

  const [pin, setPin] = React.useState("2580");
  const [friendCode, setFriendCode] = React.useState("KB-4820-9173-6504");
  const [errors, setErrors] = React.useState<{ pin?: string; code?: string }>({});
  const [savedNotice, setSavedNotice] = React.useState(false);

  const testRumble = () => {
    setRumbleTestActive(true);
    window.setTimeout(() => setRumbleTestActive(false), 700);
  };

  const handleSaveSecurity = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { pin?: string; code?: string } = {};
    if (!/^\d{4}$/.test(pin.trim())) {
      nextErr.pin = isZh
        ? "家长控制 PIN 必须为 4 位纯数字。"
        : "Parental Control PIN must be exactly 4 digits.";
    }
    if (!/^KB-\d{4}-\d{4}-\d{4}$/.test(friendCode.trim())) {
      nextErr.code = isZh
        ? "好友码格式错误，请使用 KB-4820-9173-6504 格式。"
        : "Friend Code format invalid; use KB-4820-9173-6504.";
    }
    setErrors(nextErr);
    if (Object.keys(nextErr).length > 0) {
      setSavedNotice(false);
      return;
    }
    setSavedNotice(true);
  };

  const navItems: Array<{
    id: SettingsSection;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: { zh: string; en: string };
  }> = [
    {
      id: "controllers",
      icon: Gamepad2,
      label: { zh: "手柄与感应器", en: "Controllers & Sensors" },
    },
    { id: "themes", icon: Palette, label: { zh: "主机主题", en: "Themes" } },
    { id: "parental", icon: Lock, label: { zh: "家长控制与好友码", en: "Parental PIN & ID" } },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nsw-bg)",
        color: "var(--nsw-ink)",
        fontFamily: "var(--nsw-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top System Settings Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              style={{
                backgroundColor: "var(--nsw-surface)",
                borderColor: "var(--nsw-border)",
                borderRadius: "var(--nsw-radius-pill)",
                boxShadow: "var(--nsw-shadow-tile)",
              }}
              className="flex h-10 w-10 items-center justify-center border"
            >
              <NswIcon icon={Settings} size="md" />
            </span>
            <div className="min-w-0">
              <h1 className="text-[20px] font-extrabold tracking-[-0.02em] sm:text-[22px]">
                {isZh ? "主机系统设置" : "System Settings"}
              </h1>
              <div
                style={{ color: "var(--nsw-ink-muted)", fontFamily: "var(--nsw-font-mono)" }}
                className="text-[11.5px] font-bold"
              >
                KIBŌ POCKET OS · VER. 19.2.0
              </div>
            </div>
          </div>

          <NswBadge tone="aqua" mono>
            {gripOrder === "dual"
              ? isZh
                ? "1P 双轨合体握把"
                : "1P DUAL GRIP"
              : isZh
                ? "2P 分享双人模式"
                : "2P SPLIT CO-OP"}
          </NswBadge>
        </header>

        {/* Authentic Split-Pane System Settings Layout */}
        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left Settings Rail with Aqua Vertical Bar Indicator */}
          <aside className="lg:col-span-4">
            <NswCard bodyClassName="p-2.5 space-y-1.5">
              {navItems.map((item) => {
                const active = item.id === section;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSection(item.id)}
                    style={{
                      backgroundColor: active ? "var(--nsw-aqua-soft)" : "transparent",
                      color: active ? "var(--nsw-aqua-ink)" : "var(--nsw-ink)",
                      borderLeft: active
                        ? "4px solid var(--nsw-brand-aqua)"
                        : "4px solid transparent",
                      borderRadius: "var(--nsw-radius-sm)",
                    }}
                    className="nsw-btn-motion nsw-focus-ring flex w-full cursor-pointer items-center gap-3 px-3.5 py-3 text-left text-[14px] font-extrabold"
                  >
                    <NswIcon icon={item.icon} size="sm" />
                    <span>{isZh ? item.label.zh : item.label.en}</span>
                  </button>
                );
              })}
            </NswCard>
          </aside>

          {/* Right Settings Detail Pane */}
          <div className="space-y-5 lg:col-span-8">
            {section === "controllers" && (
              <NswCard
                title={isZh ? "手柄配对与左右轨状态" : "Controller Grip Pairing & Status"}
                subtitle={
                  isZh
                    ? "查看左水蓝 / 右绯红分体手柄电量，并切换单人或双人分享握法"
                    : "Inspect Left Aqua / Right Crimson grips and toggle solo or 2P split sharing"
                }
              >
                <div className="space-y-5">
                  {/* Twin Joy-Con Visual Status Cards */}
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div
                      style={{
                        backgroundColor: "var(--nsw-aqua-soft)",
                        borderColor: "var(--nsw-brand-aqua)",
                        borderRadius: "var(--nsw-radius-tile)",
                      }}
                      className="flex items-center justify-between gap-3 border-2 p-3.5"
                    >
                      <div>
                        <div
                          style={{ color: "var(--nsw-aqua-ink)" }}
                          className="text-[13.5px] font-extrabold"
                        >
                          {isZh ? "左轨手柄 · 水蓝" : "Left Grip · Aqua"}
                        </div>
                        <div
                          style={{
                            color: "var(--nsw-ink-muted)",
                            fontFamily: "var(--nsw-font-mono)",
                          }}
                          className="mt-0.5 text-[11px] font-bold"
                        >
                          P1 · BATTERY 94%
                        </div>
                      </div>
                      <NswBadge tone="aqua" mono>
                        L
                      </NswBadge>
                    </div>

                    <div
                      style={{
                        backgroundColor: "var(--nsw-primary-soft)",
                        borderColor: "var(--nsw-brand-crimson)",
                        borderRadius: "var(--nsw-radius-tile)",
                      }}
                      className="flex items-center justify-between gap-3 border-2 p-3.5"
                    >
                      <div>
                        <div
                          style={{ color: "var(--nsw-primary-ink)" }}
                          className="text-[13.5px] font-extrabold"
                        >
                          {isZh ? "右轨手柄 · 绯红" : "Right Grip · Crimson"}
                        </div>
                        <div
                          style={{
                            color: "var(--nsw-ink-muted)",
                            fontFamily: "var(--nsw-font-mono)",
                          }}
                          className="mt-0.5 text-[11px] font-bold"
                        >
                          {gripOrder === "dual" ? "P1 · BATTERY 88%" : "P2 · BATTERY 88%"}
                        </div>
                      </div>
                      <NswBadge tone="crimson" mono>
                        R
                      </NswBadge>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <NswButton
                      variant={gripOrder === "dual" ? "aqua" : "surface"}
                      size="md"
                      onClick={() => setGripOrder("dual")}
                    >
                      {isZh ? "双手合并（1P 握把）" : "Dual-Grip (1P)"}
                    </NswButton>
                    <NswButton
                      variant={gripOrder === "single-coop" ? "crimson" : "surface"}
                      size="md"
                      onClick={() => setGripOrder("single-coop")}
                    >
                      {isZh ? "横握分享（2P 同屏）" : "Sideways Split (2P)"}
                    </NswButton>
                    <NswButton
                      variant="surface"
                      size="md"
                      loading={rumbleTestActive}
                      onClick={testRumble}
                    >
                      <NswIcon icon={Vibrate} size="sm" />
                      {rumbleTestActive
                        ? isZh
                          ? "震动测试中..."
                          : "Testing Rumble..."
                        : isZh
                          ? "查找手柄（震动）"
                          : "Find Controllers"}
                    </NswButton>
                  </div>

                  <div style={{ borderColor: "var(--nsw-divider)" }} className="border-t pt-4">
                    <NswSwitch
                      checked={rumbleEnabled}
                      onChange={setRumbleEnabled}
                      accent="aqua"
                      label={isZh ? "手柄触感震动反馈" : "Tactile Controller Rumble"}
                      statusLabel={rumbleEnabled ? "ON" : "OFF"}
                      description={
                        isZh
                          ? "允许游戏与系统卡扣提示触发高精度线性马达反馈。"
                          : "Allows games and HOME snap transitions to trigger crisp linear haptic feedback."
                      }
                    />
                  </div>
                </div>
              </NswCard>
            )}

            {section === "themes" && (
              <NswCard
                title={isZh ? "官方双主题选择" : "Official Console System Themes"}
                subtitle={
                  isZh
                    ? "纯粹哑光的基本白 (#EBEBEB) 与基本黑 (#2D2D2D)"
                    : "Glare-free matte Basic White (#EBEBEB) & Basic Black (#2D2D2D)"
                }
              >
                <div className="grid gap-3 sm:grid-cols-2">
                  {[
                    {
                      id: "basic-white" as const,
                      title: isZh ? "基本白 (Basic White)" : "Basic White",
                      desc: isZh
                        ? "经典明亮哑光灰白画布，户外掌机零眩光。"
                        : "Bright matte light canvas for clear daytime handheld play.",
                    },
                    {
                      id: "basic-black" as const,
                      title: isZh ? "基本黑 (Basic Black)" : "Basic Black",
                      desc: isZh
                        ? "柔和深炭哑光画布，夜间卧室畅玩护眼舒适。"
                        : "Calm matte charcoal canvas tuned for late-night sessions.",
                    },
                  ].map((item) => {
                    const active = themePref === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => setThemePref(item.id)}
                        style={{
                          backgroundColor: active
                            ? "var(--nsw-aqua-soft)"
                            : "var(--nsw-surface-elevated)",
                          borderColor: active ? "var(--nsw-border-focus)" : "var(--nsw-border)",
                          borderRadius: "var(--nsw-radius-tile)",
                        }}
                        className={`nsw-btn-motion nsw-focus-ring cursor-pointer border-2 p-4 text-left ${
                          active ? "nsw-aqua-cursor" : ""
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[14.5px] font-extrabold">{item.title}</span>
                          {active && (
                            <NswBadge tone="aqua">
                              <NswIcon icon={CheckCircle2} size="xs" />
                              {isZh ? "已选" : "Selected"}
                            </NswBadge>
                          )}
                        </div>
                        <p
                          style={{ color: "var(--nsw-ink-secondary)" }}
                          className="mt-1.5 text-[12.5px] leading-[1.55] font-medium"
                        >
                          {item.desc}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </NswCard>
            )}

            {/* Always visible or selectable Parental PIN & Friend Code Validation Card */}
            <NswCard
              title={isZh ? "家长控制 PIN 与好友码安全校验" : "Parental Control PIN & Friend Code"}
              subtitle={
                isZh
                  ? "保护儿童商店消费与每日游玩时长，提供即时无障碍错误提示"
                  : "Guard eShop spending & playtime limits with accessible inline validation"
              }
            >
              <form onSubmit={handleSaveSecurity} className="space-y-4" noValidate>
                <div className="grid gap-4 sm:grid-cols-2">
                  <NswInput
                    label={isZh ? "4 位家长控制 PIN" : "4-Digit Parental PIN"}
                    value={pin}
                    onChange={(val) => {
                      setPin(val);
                      setSavedNotice(false);
                    }}
                    mono
                    error={errors.pin}
                    helperText={
                      isZh
                        ? "输入非 4 位数字后点击保存可测试无障碍红框校验。"
                        : "Enter non-4 digits and save to test accessible red validation."
                    }
                  />
                  <NswInput
                    label={isZh ? "玩家好友码 (Friend Code)" : "Player Friend Code"}
                    value={friendCode}
                    onChange={(val) => {
                      setFriendCode(val);
                      setSavedNotice(false);
                    }}
                    mono
                    error={errors.code}
                  />
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <NswButton type="submit" variant="crimson" size="md">
                    <NswIcon icon={ShieldCheck} size="sm" />
                    {isZh ? "校验并保存安全设定" : "Verify & Save Security Settings"}
                  </NswButton>
                  <NswButton
                    type="button"
                    variant="surface"
                    size="md"
                    onClick={() => {
                      setPin("2580");
                      setFriendCode("KB-4820-9173-6504");
                      setErrors({});
                      setSavedNotice(false);
                    }}
                  >
                    {isZh ? "还原示例值" : "Reset Sample"}
                  </NswButton>
                </div>

                {savedNotice && (
                  <div className="nsw-tile-in">
                    <NswAlert
                      tone="success"
                      title={isZh ? "主机安全偏好已更新" : "Console Security Preferences Updated"}
                    >
                      {isZh
                        ? `家长控制 PIN 与好友码 ${friendCode} 已校验保存，当前主题偏好为 ${
                            themePref === "basic-white" ? "基本白" : "基本黑"
                          }。`
                        : `Parental PIN and Friend Code ${friendCode} saved cleanly (${
                            themePref === "basic-white" ? "Basic White" : "Basic Black"
                          }).`}
                    </NswAlert>
                  </div>
                )}
              </form>
            </NswCard>
          </div>
        </div>

        <NswActionLegend
          leftNote="SYSTEM SETTINGS · KIBŌ OS"
          items={[
            { keyCap: "B", label: isZh ? "返回桌面" : "Back" },
            { keyCap: "A", label: isZh ? "确认" : "OK" },
          ]}
        />
      </div>
    </div>
  );
}
