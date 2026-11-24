import {
  ArrowRightLeft,
  Gamepad2,
  HardDrive,
  Lock,
  Monitor,
  ShieldCheck,
  Sparkles,
  WifiOff,
} from "lucide-react";
import * as React from "react";
import {
  StmAlert,
  StmButton,
  StmGlyphBar,
  StmIcon,
  StmInput,
  StmPanel,
  StmStatusBar,
  StmSwitch,
  StmTag,
} from "../primitives";

type SettingsPane = "account" | "display" | "storage" | "controller";
type GripId = "L4" | "L5" | "R4" | "R5";

interface StorageVolumeRow {
  id: "nvme" | "sd";
  drive: string;
  mountPath: string;
  capacityGb: number;
  usedGb: number;
  shaderGb: number;
  titles: number;
  status: "Primary" | "Mounted";
}

const GRIP_OPTIONS = [
  { id: "L3", zh: "左摇杆按下 (冲刺)", en: "L3 Click (Sprint)" },
  { id: "R3", zh: "右摇杆按下 (锁定)", en: "R3 Click (Lock-On)" },
  { id: "A", zh: "A 键 (跳跃 / 确认)", en: "A Button (Jump)" },
  { id: "X", zh: "X 键 (装弹 / 交互)", en: "X Button (Reload)" },
  { id: "CAPTURE", zh: "系统截图", en: "Screenshot" },
  { id: "HUD", zh: "切换性能浮层", en: "Toggle HUD" },
  { id: "GYRO", zh: "按住启用陀螺仪", en: "Hold for Gyro Aim" },
] as const;

export default function SteamDeckAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [pane, setPane] = React.useState<SettingsPane>("account");

  // Account & Family View PIN validation state
  const [deviceAlias, setDeviceAlias] = React.useState("deckcore-oled-01");
  const [lockPin, setLockPin] = React.useState("4820");
  const [aliasError, setAliasError] = React.useState<string | undefined>(undefined);
  const [pinError, setPinError] = React.useState<string | undefined>(undefined);
  const [offlineMode, setOfflineMode] = React.useState(false);
  const [cloudAutoSync, setCloudAutoSync] = React.useState(true);
  const [steamGuard, setSteamGuard] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

  // Display 90Hz OLED state
  const [brightness, setBrightness] = React.useState(78);
  const [nightWarmth, setNightWarmth] = React.useState(22);
  const [hdrEnabled, setHdrEnabled] = React.useState(true);
  const [oled90Hz, setOled90Hz] = React.useState(true);
  const [dockScale, setDockScale] = React.useState<"auto" | "1080p" | "4k60">("auto");

  // Storage transfer state
  const [volumes, setVolumes] = React.useState<StorageVolumeRow[]>([
    {
      id: "nvme",
      drive: "Internal NVMe SSD",
      mountPath: "/home/deckcore",
      capacityGb: 512,
      usedGb: 312.4,
      shaderGb: 14.2,
      titles: 9,
      status: "Primary",
    },
    {
      id: "sd",
      drive: "microSDXC A2 U3",
      mountPath: "/run/media/mmcblk0p1",
      capacityGb: 1024,
      usedGb: 628.0,
      shaderGb: 6.8,
      titles: 18,
      status: "Mounted",
    },
  ]);
  const [transferNotice, setTransferNotice] = React.useState<string | null>(null);

  // Controller back-grip mapper state
  const [activeGrip, setActiveGrip] = React.useState<GripId>("L4");
  const [gripMap, setGripMap] = React.useState<Record<GripId, string>>({
    L4: "L3",
    L5: "CAPTURE",
    R4: "R3",
    R5: "HUD",
  });
  const [hapticsOn, setHapticsOn] = React.useState(true);
  const [gyroOnTouch, setGyroOnTouch] = React.useState(true);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    let invalid = false;

    if (!/^[a-z0-9-]{4,24}$/i.test(deviceAlias.trim())) {
      setAliasError(
        isZh
          ? "主机名称需为 4–24 位字母、数字或连字符。"
          : "Device hostname must be 4–24 alphanumeric or hyphen characters."
      );
      invalid = true;
    } else {
      setAliasError(undefined);
    }

    if (!/^\d{4}$/.test(lockPin.trim())) {
      setPinError(
        isZh
          ? "家庭监护锁定 PIN 必须为 4 位数字。"
          : "Family View PIN must be exactly 4 numeric digits."
      );
      invalid = true;
    } else {
      setPinError(undefined);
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
          ? `已保存设备 ${deviceAlias} 安全凭证（${offlineMode ? "离线旅行模式" : "云存档自动同步"}）。`
          : `Saved credentials for "${deviceAlias}" (${offlineMode ? "Offline Travel Mode" : "Cloud Sync Active"}).`
      );
    }, 550);
  };

  const transferSampleBundle = () => {
    setVolumes((prev) =>
      prev.map((v) =>
        v.id === "nvme"
          ? { ...v, usedGb: +(v.usedGb - 18.4).toFixed(1), titles: Math.max(1, v.titles - 1) }
          : { ...v, usedGb: +(v.usedGb + 18.4).toFixed(1), titles: v.titles + 1 }
      )
    );
    setTransferNotice(
      isZh
        ? "已将 Valkyrie Drift EX (18.4 GB) 从内部 NVMe 迁移至 microSDXC。"
        : "Transferred Valkyrie Drift EX (18.4 GB) from Internal NVMe to microSDXC."
    );
  };

  const navItems: {
    id: SettingsPane;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    label: { zh: string; en: string };
    meta: { zh: string; en: string };
  }[] = [
    {
      id: "account",
      icon: Lock,
      label: { zh: "账户与家庭监护", en: "Account & Guard" },
      meta: { zh: "2FA · PIN", en: "2FA · PIN" },
    },
    {
      id: "display",
      icon: Monitor,
      label: { zh: "显示 (90Hz OLED)", en: "Display 90Hz" },
      meta: { zh: `${brightness}% · HDR`, en: `${brightness}% · HDR` },
    },
    {
      id: "storage",
      icon: HardDrive,
      label: { zh: "存储空间管理", en: "Storage Drives" },
      meta: { zh: "NVMe + SD", en: "NVMe + SD" },
    },
    {
      id: "controller",
      icon: Gamepad2,
      label: { zh: "控制器与背键", en: "Controller Grips" },
      meta: { zh: "L4/L5/R4/R5", en: "L4/L5/R4/R5" },
    },
  ];

  const gripLabel = (bindingId: string) => {
    const found = GRIP_OPTIONS.find((opt) => opt.id === bindingId);
    return found ? found[locale] : bindingId;
  };

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-3.5 sm:p-5"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <StmStatusBar locale={locale} />

        {/* Two-Pane SteamOS System Settings Shell */}
        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left SteamOS Settings Rail */}
          <aside className="min-w-0 lg:col-span-4 xl:col-span-3">
            <StmPanel
              hud
              title={isZh ? "系统设置" : "Settings"}
              subtitle="DeckCore OS 3.6.14 · OLED"
              bodyClassName="p-2.5 space-y-1.5"
            >
              {navItems.map((item) => {
                const active = pane === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setPane(item.id)}
                    aria-current={active ? "page" : undefined}
                    style={{
                      backgroundColor: active ? "var(--stm-surface-elevated)" : "transparent",
                      borderColor: active ? "var(--stm-border-focus)" : "transparent",
                      color: active ? "var(--stm-ink)" : "var(--stm-ink-secondary)",
                      borderRadius: "var(--stm-radius-sm)",
                    }}
                    className="stm-deck-motion stm-focus-ring flex w-full cursor-pointer items-center justify-between gap-2 border px-3 py-2.5 text-left"
                  >
                    <span className="flex min-w-0 items-center gap-2.5">
                      <span
                        style={{
                          color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                        }}
                      >
                        <StmIcon icon={item.icon} size="sm" />
                      </span>
                      <span className="truncate text-[13px] font-semibold">
                        {item.label[locale]}
                      </span>
                    </span>
                    <span
                      style={{
                        color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                        fontFamily: "var(--stm-font-mono)",
                      }}
                      className="stm-tabular shrink-0 text-[10.5px]"
                    >
                      {item.meta[locale]}
                    </span>
                  </button>
                );
              })}

              <div
                style={{ borderColor: "var(--stm-divider)" }}
                className="mt-2 space-y-1.5 border-t px-2 pt-3 text-[11px]"
              >
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--stm-ink-muted)" }}>
                    {isZh ? "当前登录" : "Signed In"}
                  </span>
                  <span
                    style={{ color: "var(--stm-primary-ink)", fontFamily: "var(--stm-font-mono)" }}
                    className="font-semibold"
                  >
                    DeckPilot_01
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span style={{ color: "var(--stm-ink-muted)" }}>
                    {isZh ? "安全令牌" : "Guard 2FA"}
                  </span>
                  <span style={{ color: "var(--stm-verified-ink)" }} className="font-semibold">
                    {steamGuard ? (isZh ? "已保护" : "Protected") : isZh ? "未启用" : "Off"}
                  </span>
                </div>
              </div>
            </StmPanel>
          </aside>

          {/* Right Active Settings Content Pane */}
          <div className="min-w-0 space-y-4 lg:col-span-8 xl:col-span-9">
            {pane === "account" && (
              <StmPanel
                accentTop
                title={
                  <span className="inline-flex items-center gap-2">
                    <StmIcon icon={Lock} size="sm" />
                    <span>
                      {isZh
                        ? "账户身份、DeckCore Guard 与家庭监护 PIN"
                        : "Account, Guard 2FA & Family View PIN"}
                    </span>
                  </span>
                }
                headerRight={
                  <StmTag tone={offlineMode ? "playable" : "verified"} dot>
                    {offlineMode
                      ? isZh
                        ? "离线旅行模式"
                        : "Offline Ready"
                      : isZh
                        ? "云端已连接"
                        : "Cloud Linked"}
                  </StmTag>
                }
              >
                <form onSubmit={handleSave} className="space-y-4" noValidate>
                  <div className="grid gap-4 md:grid-cols-2">
                    <StmInput
                      label={isZh ? "掌机设备主机名 (Hostname)" : "Handheld Hostname"}
                      value={deviceAlias}
                      onChange={(v) => {
                        setDeviceAlias(v);
                        if (aliasError) setAliasError(undefined);
                      }}
                      mono
                      error={aliasError}
                      helper={
                        isZh
                          ? "用于局域网游戏文件传输与远程畅玩发现。"
                          : "Used for local network transfer and Remote Play discovery."
                      }
                    />
                    <StmInput
                      label={isZh ? "家庭监护 / 唤醒 4 位 PIN" : "Family View / Wake 4-Digit PIN"}
                      value={lockPin}
                      onChange={(v) => {
                        setLockPin(v);
                        if (pinError) setPinError(undefined);
                      }}
                      mono
                      type="password"
                      error={pinError}
                      helper={
                        isZh
                          ? "唤醒屏幕或进入桌面模式时通过方向键与 ABXY 输入。"
                          : "Entered via D-pad and ABXY face buttons on wake or desktop switch."
                      }
                    />
                  </div>

                  <div
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="space-y-2 border-t pt-3"
                  >
                    <StmSwitch
                      label={isZh ? "DeckCore Guard 移动双重认证" : "DeckCore Guard Mobile 2FA"}
                      description={
                        isZh
                          ? "新设备登录与局域网串流配对时要求手机动态口令确认。"
                          : "Require mobile authenticator confirmation for new logins and pairing."
                      }
                      checked={steamGuard}
                      onChange={setSteamGuard}
                    />
                    <StmSwitch
                      label={isZh ? "启用离线飞行模式" : "Enable Offline Travel Mode"}
                      description={
                        isZh
                          ? "缓存本地授权票据，飞行途中断网也可启动全部已安装作品。"
                          : "Cache local launch tickets so installed titles boot cleanly offline."
                      }
                      checked={offlineMode}
                      onChange={setOfflineMode}
                    />
                    <StmSwitch
                      label={isZh ? "休眠前自动同步云存档" : "Sync Cloud Saves Before Sleep"}
                      description={
                        isZh
                          ? "按下电源键进入待机前自动将进度上传至云端。"
                          : "Upload latest save slots before entering low-power suspend."
                      }
                      checked={cloudAutoSync}
                      onChange={setCloudAutoSync}
                    />
                  </div>

                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <StmButton
                      type="submit"
                      variant="primary"
                      loading={saving}
                      leftIcon={<StmIcon icon={ShieldCheck} size="sm" />}
                    >
                      {isZh ? "保存安全配置" : "Save Security Settings"}
                    </StmButton>
                    <StmButton
                      variant="default"
                      onClick={() => {
                        setDeviceAlias("bad");
                        setLockPin("12a");
                      }}
                    >
                      {isZh ? "触发校验示例" : "Check Invalid Input"}
                    </StmButton>
                  </div>

                  {savedNotice && (
                    <StmAlert
                      tone="verified"
                      title={isZh ? "配置已写入系统区" : "Settings Persisted"}
                    >
                      {savedNotice}
                    </StmAlert>
                  )}
                </form>
              </StmPanel>
            )}

            {pane === "display" && (
              <StmPanel
                accentTop
                title={
                  <span className="inline-flex items-center gap-2">
                    <StmIcon icon={Monitor} size="sm" />
                    <span>{isZh ? "90Hz OLED 显示与外接扩展坞" : "90Hz OLED Display & Dock"}</span>
                  </span>
                }
                headerRight={<StmTag tone="telemetry">1280×800 · HDR10</StmTag>}
              >
                <div className="space-y-4">
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label htmlFor="sd-bright" className="font-semibold">
                        {isZh ? "屏幕亮度" : "Screen Brightness"}
                      </label>
                      <span
                        style={{
                          color: "var(--stm-primary-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular font-bold"
                      >
                        {brightness}%
                      </span>
                    </div>
                    <input
                      id="sd-bright"
                      type="range"
                      min={15}
                      max={100}
                      value={brightness}
                      onChange={(e) => setBrightness(Number(e.target.value))}
                      style={{ accentColor: "var(--stm-primary)" }}
                      className="stm-focus-ring w-full cursor-pointer"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-[12.5px]">
                      <label htmlFor="sd-night" className="font-semibold">
                        {isZh ? "夜间护眼色温" : "Night Mode Tint"}
                      </label>
                      <span
                        style={{
                          color: "var(--stm-playable-ink)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="stm-tabular font-bold"
                      >
                        {nightWarmth}%
                      </span>
                    </div>
                    <input
                      id="sd-night"
                      type="range"
                      min={0}
                      max={80}
                      value={nightWarmth}
                      onChange={(e) => setNightWarmth(Number(e.target.value))}
                      style={{ accentColor: "var(--stm-playable)" }}
                      className="stm-focus-ring w-full cursor-pointer"
                    />
                  </div>

                  <div
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="space-y-2 border-t pt-3"
                  >
                    <StmSwitch
                      label={isZh ? "原生 90Hz OLED 界面刷新率" : "Native 90Hz OLED Shell Refresh"}
                      description={
                        isZh
                          ? "在游戏模式主屏、库网格与快捷菜单中保持 90Hz 顺滑滚动。"
                          : "Keep Gaming Mode shelves, library grid, and overlays running at 90Hz."
                      }
                      checked={oled90Hz}
                      onChange={setOled90Hz}
                    />
                    <StmSwitch
                      label={isZh ? "自动启用 HDR10 广色域映射" : "Enable HDR10 Wide Gamut"}
                      description={
                        isZh
                          ? "支持 HDR 的游戏自动切换 1000 尼特峰值亮度色调曲线。"
                          : "Switch to 1000-nit HDR10 tone mapping automatically for supported titles."
                      }
                      checked={hdrEnabled}
                      onChange={setHdrEnabled}
                    />
                  </div>

                  <div
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="flex flex-wrap items-center justify-between gap-2 border-t pt-3"
                  >
                    <span className="text-[12.5px] font-semibold">
                      {isZh ? "底座外接分辨率" : "External Dock Output"}
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {(["auto", "1080p", "4k60"] as const).map((res) => (
                        <StmTag
                          key={res}
                          active={dockScale === res}
                          onClick={() => setDockScale(res)}
                        >
                          {res.toUpperCase()}
                        </StmTag>
                      ))}
                    </div>
                  </div>
                </div>
              </StmPanel>
            )}

            {pane === "storage" && (
              <StmPanel
                accentTop
                title={
                  <span className="inline-flex items-center gap-2">
                    <StmIcon icon={HardDrive} size="sm" />
                    <span>{isZh ? "NVMe 与 microSD 存储迁移" : "NVMe & microSD Storage"}</span>
                  </span>
                }
                headerRight={
                  <StmButton
                    variant="primary"
                    size="sm"
                    leftIcon={<StmIcon icon={ArrowRightLeft} size="xs" />}
                    onClick={transferSampleBundle}
                  >
                    {isZh ? "迁移 18.4GB 至 SD" : "Move 18.4GB → SD"}
                  </StmButton>
                }
                bodyClassName="p-4 space-y-4"
              >
                <div className="grid gap-3 md:grid-cols-2">
                  {volumes.map((v) => {
                    const pct = Math.min(98, Math.round((v.usedGb / v.capacityGb) * 100));
                    return (
                      <div
                        key={v.id}
                        style={{
                          backgroundColor: "var(--stm-surface-inset)",
                          borderColor: "var(--stm-border)",
                          borderRadius: "var(--stm-radius-md)",
                        }}
                        className="space-y-2 border p-3.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[13px] font-bold">{v.drive}</span>
                          <StmTag tone={v.status === "Primary" ? "primary" : "verified"}>
                            {v.status === "Primary"
                              ? isZh
                                ? "默认卷"
                                : "Default"
                              : isZh
                                ? "已挂载"
                                : "Mounted"}
                          </StmTag>
                        </div>
                        <div
                          style={{
                            backgroundColor: "var(--stm-surface)",
                            borderRadius: "var(--stm-radius-pill)",
                          }}
                          className="h-2.5 w-full overflow-hidden"
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              backgroundColor: "var(--stm-primary)",
                              transition: "width var(--stm-dur-hud) var(--stm-ease-deck)",
                            }}
                            className="h-full"
                          />
                        </div>
                        <div
                          style={{
                            color: "var(--stm-ink-muted)",
                            fontFamily: "var(--stm-font-mono)",
                          }}
                          className="stm-tabular flex justify-between text-[11px]"
                        >
                          <span>
                            {v.usedGb} / {v.capacityGb} GB ({pct}%)
                          </span>
                          <span>
                            {v.titles} {isZh ? "款游戏" : "titles"}
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {transferNotice && (
                  <StmAlert
                    tone="verified"
                    title={isZh ? "存储卷迁移完成" : "Drive Transfer Complete"}
                  >
                    {transferNotice}
                  </StmAlert>
                )}

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[580px] border-collapse text-left text-[12px]">
                    <thead>
                      <tr
                        style={{
                          backgroundColor: "var(--stm-surface-inset)",
                          borderColor: "var(--stm-divider)",
                          color: "var(--stm-ink-muted)",
                          fontFamily: "var(--stm-font-mono)",
                        }}
                        className="border-b text-[11px] uppercase"
                      >
                        <th className="px-3.5 py-2.5 font-semibold">{isZh ? "存储卷" : "Drive"}</th>
                        <th className="px-3.5 py-2.5 font-semibold">
                          {isZh ? "挂载路径" : "Mount"}
                        </th>
                        <th className="px-3.5 py-2.5 font-semibold">
                          {isZh ? "着色器缓存" : "Shaders"}
                        </th>
                        <th className="px-3.5 py-2.5 font-semibold">{isZh ? "状态" : "State"}</th>
                      </tr>
                    </thead>
                    <tbody style={{ fontFamily: "var(--stm-font-mono)" }} className="stm-tabular">
                      {volumes.map((row) => (
                        <tr
                          key={row.id}
                          style={{ borderColor: "var(--stm-divider)" }}
                          className="border-b last:border-b-0"
                        >
                          <td
                            style={{ color: "var(--stm-ink)", fontFamily: "var(--stm-font-sans)" }}
                            className="px-3.5 py-2.5 font-semibold"
                          >
                            {row.drive}
                          </td>
                          <td style={{ color: "var(--stm-ink-muted)" }} className="px-3.5 py-2.5">
                            {row.mountPath}
                          </td>
                          <td
                            style={{ color: "var(--stm-telemetry-ink)" }}
                            className="px-3.5 py-2.5"
                          >
                            {row.shaderGb} GB
                          </td>
                          <td className="px-3.5 py-2.5">
                            <StmTag tone={row.status === "Primary" ? "primary" : "verified"}>
                              {row.status}
                            </StmTag>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </StmPanel>
            )}

            {pane === "controller" && (
              <StmPanel
                accentTop
                title={
                  <span className="inline-flex items-center gap-2">
                    <StmIcon icon={Gamepad2} size="sm" />
                    <span>
                      {isZh
                        ? "背键映射器 (L4 / L5 / R4 / R5) 与陀螺仪"
                        : "Back-Grip Mapper (L4 / L5 / R4 / R5) & Gyro"}
                    </span>
                  </span>
                }
                headerRight={
                  <StmTag tone="primary">
                    {activeGrip} {isZh ? "已选中" : "Selected"}
                  </StmTag>
                }
              >
                <div className="grid gap-4 md:grid-cols-12">
                  {/* Interactive Rear Handheld Grip Diagram */}
                  <div
                    style={{
                      backgroundColor: "var(--stm-surface-inset)",
                      borderColor: "var(--stm-border)",
                      borderRadius: "var(--stm-radius-md)",
                    }}
                    className="flex flex-col items-center justify-center gap-3 border p-4 md:col-span-6"
                  >
                    <svg viewBox="0 0 280 130" className="w-full max-w-[260px]" aria-hidden="true">
                      {/* Handheld rear shell silhouette */}
                      <rect
                        x="18"
                        y="16"
                        width="244"
                        height="96"
                        rx="24"
                        fill="var(--stm-surface)"
                        stroke="var(--stm-border-strong)"
                        strokeWidth="2"
                      />
                      {/* Center vent */}
                      <rect
                        x="110"
                        y="30"
                        width="60"
                        height="12"
                        rx="4"
                        fill="var(--stm-surface-inset)"
                        stroke="var(--stm-border)"
                      />
                      {/* L4 / L5 & R4 / R5 grip paddle shapes */}
                      {(
                        [
                          { id: "L4" as const, x: 52, y: 42 },
                          { id: "L5" as const, x: 52, y: 74 },
                          { id: "R4" as const, x: 184, y: 42 },
                          { id: "R5" as const, x: 184, y: 74 },
                        ] as const
                      ).map((g) => {
                        const selected = activeGrip === g.id;
                        return (
                          <g key={g.id}>
                            <rect
                              x={g.x}
                              y={g.y}
                              width="44"
                              height="22"
                              rx="5"
                              fill={selected ? "var(--stm-primary)" : "var(--stm-surface-elevated)"}
                              stroke={
                                selected ? "var(--stm-capsule-ring)" : "var(--stm-border-strong)"
                              }
                              strokeWidth="1.8"
                            />
                            <text
                              x={g.x + 22}
                              y={g.y + 15}
                              textAnchor="middle"
                              fontSize="11"
                              fontWeight="800"
                              fontFamily="JetBrains Mono, monospace"
                              fill={selected ? "var(--stm-ink-on-primary)" : "var(--stm-ink)"}
                            >
                              {g.id}
                            </text>
                          </g>
                        );
                      })}
                    </svg>

                    <div className="grid w-full grid-cols-2 gap-2">
                      {(["L4", "R4", "L5", "R5"] as const).map((gid) => {
                        const selected = activeGrip === gid;
                        return (
                          <button
                            key={gid}
                            type="button"
                            onClick={() => setActiveGrip(gid)}
                            aria-pressed={selected}
                            style={{
                              backgroundColor: selected
                                ? "var(--stm-primary-soft)"
                                : "var(--stm-surface)",
                              borderColor: selected
                                ? "var(--stm-border-focus)"
                                : "var(--stm-border)",
                              borderRadius: "var(--stm-radius-sm)",
                            }}
                            className="stm-deck-motion stm-focus-ring flex cursor-pointer items-center justify-between gap-2 border px-2.5 py-2 text-left text-[11.5px]"
                          >
                            <span
                              style={{
                                color: "var(--stm-primary-ink)",
                                fontFamily: "var(--stm-font-mono)",
                              }}
                              className="font-bold"
                            >
                              {gid}
                            </span>
                            <span
                              style={{ color: "var(--stm-ink-secondary)" }}
                              className="truncate"
                            >
                              {gripLabel(gripMap[gid])}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Action Rebind List + Haptics/Gyro Switches */}
                  <div className="space-y-3 md:col-span-6">
                    <div
                      style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                      className="text-[11px] font-semibold uppercase"
                    >
                      {isZh ? `为 ${activeGrip} 选择映射动作` : `Bind Action for ${activeGrip}`}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {GRIP_OPTIONS.map((opt) => (
                        <StmTag
                          key={opt.id}
                          active={gripMap[activeGrip] === opt.id}
                          onClick={() =>
                            setGripMap((prev) => ({
                              ...prev,
                              [activeGrip]: opt.id,
                            }))
                          }
                        >
                          {opt[locale]}
                        </StmTag>
                      ))}
                    </div>

                    <div
                      style={{ borderColor: "var(--stm-divider)" }}
                      className="space-y-2 border-t pt-3"
                    >
                      <StmSwitch
                        label={isZh ? "电容摇杆触摸启用陀螺仪" : "Capacitive Stick Touch Gyro"}
                        description={
                          isZh
                            ? "拇指轻触右摇杆顶部即激活高精度体感微调瞄准。"
                            : "Activate fine gyro aim whenever your thumb rests on the right stick."
                        }
                        checked={gyroOnTouch}
                        onChange={setGyroOnTouch}
                      />
                      <StmSwitch
                        label={isZh ? "双触控板线性马达触觉反馈" : "Dual Trackpad HD Haptics"}
                        checked={hapticsOn}
                        onChange={setHapticsOn}
                      />
                    </div>
                  </div>
                </div>
              </StmPanel>
            )}

            {/* Quick Summary Strip so other settings remain glanceable */}
            <StmPanel
              hud
              bodyClassName="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[12px]"
            >
              <div className="flex flex-wrap items-center gap-2">
                <span style={{ color: "var(--stm-primary-ink)" }}>
                  <StmIcon icon={Sparkles} size="sm" />
                </span>
                <span style={{ color: "var(--stm-ink)" }} className="font-semibold">
                  {isZh ? "当前快速概览：" : "Active Hardware Profile:"}
                </span>
                <span style={{ color: "var(--stm-ink-secondary)" }}>
                  {oled90Hz ? "90Hz OLED" : "60Hz"} · L4={gripMap.L4} · R5={gripMap.R5} ·{" "}
                  {volumes[0].usedGb}GB NVMe
                </span>
              </div>
              <StmTag tone="verified">{isZh ? "固件最新" : "Up to Date"}</StmTag>
            </StmPanel>
          </div>
        </div>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "选择 / 编辑" : "Select" },
            {
              button: "X",
              label: isZh ? "切换背键设置" : "Controller",
              onClick: () => setPane("controller"),
            },
            {
              button: "Y",
              label: isZh ? "存储管理" : "Storage",
              onClick: () => setPane("storage"),
            },
            { button: "B", label: isZh ? "返回主屏" : "Back" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={WifiOff} size="xs" />
              <span>
                {offlineMode ? (isZh ? "离线就绪" : "Offline Ready") : isZh ? "在线" : "Online"}
              </span>
            </>
          }
        />
      </div>
    </div>
  );
}
