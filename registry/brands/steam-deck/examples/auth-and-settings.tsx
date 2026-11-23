import { Gamepad2, HardDrive, Lock, ShieldCheck, WifiOff } from "lucide-react";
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

interface StorageVolumeRow {
  drive: string;
  mountPath: string;
  capacity: string;
  used: string;
  shaderCache: string;
  titles: number;
  status: "Primary" | "Mounted";
}

const STORAGE_VOLUMES: StorageVolumeRow[] = [
  {
    drive: "Internal NVMe SSD",
    mountPath: "/home/deckcore",
    capacity: "512 GB",
    used: "312.4 GB (61%)",
    shaderCache: "14.2 GB",
    titles: 9,
    status: "Primary",
  },
  {
    drive: "microSDXC A2 U3",
    mountPath: "/run/media/mmcblk0p1",
    capacity: "1024 GB",
    used: "628.0 GB (61%)",
    shaderCache: "6.8 GB",
    titles: 18,
    status: "Mounted",
  },
];

export default function SteamDeckAuthSettings({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [deviceAlias, setDeviceAlias] = React.useState("deckcore-oled-01");
  const [lockPin, setLockPin] = React.useState("4820");
  const [aliasError, setAliasError] = React.useState<string | undefined>(undefined);
  const [pinError, setPinError] = React.useState<string | undefined>(undefined);
  const [offlineMode, setOfflineMode] = React.useState(false);
  const [cloudAutoSync, setCloudAutoSync] = React.useState(true);
  const [betaChannel, setBetaChannel] = React.useState(false);
  const [backGripShift, setBackGripShift] = React.useState(true);
  const [saving, setSaving] = React.useState(false);
  const [savedNotice, setSavedNotice] = React.useState<string | null>(null);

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
          ? "掌机解锁 PIN 必须为 4 位数字。"
          : "Handheld unlock PIN must be exactly 4 numeric digits."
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
          ? `已更新设备 ${deviceAlias} 安全配置与 ${offlineMode ? "离线便携模式" : "云端同步策略"}。`
          : `Saved security profile for "${deviceAlias}" (${offlineMode ? "Offline Mode" : "Cloud Sync Active"}).`
      );
    }, 600);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <StmStatusBar locale={locale} />

        <div className="grid gap-4 lg:grid-cols-12">
          {/* Left: Account, Lock Screen PIN & Device Identity */}
          <StmPanel
            accentTop
            className="lg:col-span-7"
            title={
              <span className="inline-flex items-center gap-2">
                <StmIcon icon={Lock} size="sm" />
                <span>
                  {isZh
                    ? "掌机身份、锁屏 PIN 与离线凭证"
                    : "Device Identity, Lock PIN & Offline Auth"}
                </span>
              </span>
            }
            headerRight={
              <StmTag tone={offlineMode ? "playable" : "verified"} dot>
                {offlineMode
                  ? isZh
                    ? "离线模式"
                    : "Offline Ready"
                  : isZh
                    ? "云端已连接"
                    : "Cloud Linked"}
              </StmTag>
            }
          >
            <form onSubmit={handleSave} className="space-y-4" noValidate>
              <StmInput
                label={isZh ? "掌机设备主机名 (Hostname)" : "Handheld Device Hostname"}
                value={deviceAlias}
                onChange={(v) => {
                  setDeviceAlias(v);
                  if (aliasError) setAliasError(undefined);
                }}
                mono
                error={aliasError}
                helper={
                  isZh
                    ? "用于局域网游戏串流与本地游戏文件传输发现。"
                    : "Used for local network game transfer and Remote Play discovery."
                }
              />

              <StmInput
                label={isZh ? "开机与唤醒 4 位锁定 PIN" : "Boot & Wake 4-Digit Lock PIN"}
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
                    ? "唤醒屏幕或切换至桌面模式时通过方向键与 ABXY 快速输入。"
                    : "Entered via D-pad and ABXY face buttons on wake or desktop switch."
                }
              />

              <div
                style={{ borderColor: "var(--stm-divider)" }}
                className="space-y-2 border-t pt-3"
              >
                <StmSwitch
                  label={isZh ? "启用离线飞行模式" : "Enable Offline Travel Mode"}
                  description={
                    isZh
                      ? "缓存本地授权票据，断网状态下无需验证即可启动已安装游戏。"
                      : "Cache local auth tickets so installed titles boot cleanly without Wi-Fi."
                  }
                  checked={offlineMode}
                  onChange={setOfflineMode}
                />
                <StmSwitch
                  label={isZh ? "休眠前自动同步云存档" : "Sync Cloud Saves Before Suspend"}
                  description={
                    isZh
                      ? "按下电源键进入待机前自动上传最新进度至 DeckCore Cloud。"
                      : "Upload latest save slots to DeckCore Cloud before entering low-power sleep."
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
                  {isZh ? "保存设备安全配置" : "Save Security Settings"}
                </StmButton>
                <StmButton
                  variant="default"
                  onClick={() => {
                    setDeviceAlias("bad");
                    setLockPin("12a");
                  }}
                >
                  {isZh ? "模拟错误校验" : "Test Validation"}
                </StmButton>
              </div>

              {savedNotice && (
                <StmAlert
                  tone="verified"
                  title={isZh ? "配置已写入系统固件区" : "Settings Persisted"}
                >
                  {savedNotice}
                </StmAlert>
              )}
            </form>
          </StmPanel>

          {/* Right: Controller Grip Mapping & OS Channel */}
          <StmPanel
            hud
            className="lg:col-span-5"
            title={
              <span className="inline-flex items-center gap-2">
                <StmIcon icon={Gamepad2} size="sm" />
                <span>{isZh ? "背键映射与系统通道" : "Back-Grip & OS Channel"}</span>
              </span>
            }
          >
            <div className="space-y-4">
              <StmSwitch
                label={isZh ? "启用 L4 / L5 / R4 / R5 背键" : "Enable L4 / L5 / R4 / R5 Grips"}
                description={
                  isZh
                    ? "默认映射为冲刺、切换道具、截图与快速呼叫放大镜。"
                    : "Default bindings for sprint, item cycle, screenshot, and screen magnifier."
                }
                checked={backGripShift}
                onChange={setBackGripShift}
              />

              <StmSwitch
                label={isZh ? "订阅 Beta 系统更新通道" : "Opt into Beta OS Channel"}
                description={
                  isZh
                    ? "提前体验新版 Mesa 驱动与 Gamescope HDR 增强功能。"
                    : "Preview upcoming Mesa GPU drivers and Gamescope HDR refinements."
                }
                checked={betaChannel}
                onChange={setBetaChannel}
              />

              <div
                style={{
                  backgroundColor: "var(--stm-surface-inset)",
                  borderColor: "var(--stm-border)",
                  borderRadius: "var(--stm-radius-md)",
                  fontFamily: "var(--stm-font-mono)",
                }}
                className="space-y-2 border p-3 text-[11px]"
              >
                <div style={{ color: "var(--stm-ink-muted)" }} className="font-semibold uppercase">
                  {isZh ? "当前默认背键映射表" : "Active Grip Binding Map"}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--stm-primary-ink)" }}>L4</span>
                    <span style={{ color: "var(--stm-ink-secondary)" }}>
                      {isZh ? "左摇杆按下" : "L3 Sprint"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--stm-primary-ink)" }}>R4</span>
                    <span style={{ color: "var(--stm-ink-secondary)" }}>
                      {isZh ? "右摇杆按下" : "R3 Lock"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--stm-telemetry-ink)" }}>L5</span>
                    <span style={{ color: "var(--stm-ink-secondary)" }}>
                      {isZh ? "系统截图" : "Capture"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span style={{ color: "var(--stm-telemetry-ink)" }}>R5</span>
                    <span style={{ color: "var(--stm-ink-secondary)" }}>
                      {isZh ? "性能浮层" : "Toggle HUD"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </StmPanel>
        </div>

        {/* Storage Volumes Table (overflow-x-auto for 390px safety) */}
        <StmPanel
          title={
            <span className="inline-flex items-center gap-2">
              <StmIcon icon={HardDrive} size="sm" />
              <span>
                {isZh ? "NVMe 与 microSD 存储卷占用" : "NVMe & microSDXC Storage Volumes"}
              </span>
            </span>
          }
          bodyClassName="p-0"
        >
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] border-collapse text-left text-[12px]">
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
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "存储卷" : "Volume"}</th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "挂载路径" : "Mount Path"}</th>
                  <th className="px-4 py-2.5 font-semibold">
                    {isZh ? "已用 / 总容量" : "Used / Capacity"}
                  </th>
                  <th className="px-4 py-2.5 font-semibold">
                    {isZh ? "着色器缓存" : "Shader Cache"}
                  </th>
                  <th className="px-4 py-2.5 font-semibold">{isZh ? "状态" : "State"}</th>
                </tr>
              </thead>
              <tbody style={{ fontFamily: "var(--stm-font-mono)" }} className="stm-tabular">
                {STORAGE_VOLUMES.map((row) => (
                  <tr
                    key={row.drive}
                    style={{ borderColor: "var(--stm-divider)" }}
                    className="border-b last:border-b-0"
                  >
                    <td
                      style={{ color: "var(--stm-ink)", fontFamily: "var(--stm-font-sans)" }}
                      className="px-4 py-3 font-semibold"
                    >
                      {row.drive}
                    </td>
                    <td style={{ color: "var(--stm-ink-muted)" }} className="px-4 py-3">
                      {row.mountPath}
                    </td>
                    <td style={{ color: "var(--stm-ink-secondary)" }} className="px-4 py-3">
                      {row.used} · {row.capacity}
                    </td>
                    <td style={{ color: "var(--stm-telemetry-ink)" }} className="px-4 py-3">
                      {row.shaderCache} ({row.titles} {isZh ? "款" : "apps"})
                    </td>
                    <td className="px-4 py-3">
                      <StmTag tone={row.status === "Primary" ? "primary" : "verified"}>
                        {row.status === "Primary"
                          ? isZh
                            ? "默认卷"
                            : "Default"
                          : isZh
                            ? "热插拔已挂载"
                            : "Mounted"}
                      </StmTag>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </StmPanel>

        <StmGlyphBar
          prompts={[
            { button: "A", label: isZh ? "编辑项" : "Edit Field" },
            { button: "X", label: isZh ? "校验存储卷" : "Check Drives" },
            { button: "B", label: isZh ? "返回设置" : "Back" },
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
