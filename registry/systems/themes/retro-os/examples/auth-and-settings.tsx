import * as React from "react";
import {
  RosBevelWell,
  RosButton,
  RosGroupBox,
  RosInput,
  RosLoader,
  RosPixelGlyph,
  RosProgressBlocks,
  RosShell,
  RosWindow,
  type RosEraMode,
  type RosLocale,
  type RosWallpaperMode,
} from "../primitives";

type PanelTab = "display" | "sound" | "modem";

const SOUND_EVENTS = [
  { id: "boot", zh: "系统启动和弦", en: "Desktop Startup Chord", file: "CHIME_96.WAV" },
  { id: "click", zh: "菜单弹出点击", en: "Menu Popup Click", file: "SNAP_0MS.WAV" },
  { id: "alert", zh: "对话框警示音", en: "Critical Stop Ding", file: "DING_CRT.WAV" },
  { id: "dial", zh: "调制解调器握手", en: "Modem V.90 Handshake", file: "BAUD_56K.WAV" },
];

export default function RetroOsAuthSettingsExample({ locale = "zh" }: { locale?: RosLocale }) {
  const isZh = locale === "zh";

  const [era, setEra] = React.useState<RosEraMode>("win95");
  const [wallpaper, setWallpaper] = React.useState<RosWallpaperMode>("teal");
  const [panelTab, setPanelTab] = React.useState<PanelTab>("display");

  // Display state
  const [colorDepth, setColorDepth] = React.useState<"16" | "256" | "high">("256");
  const [appliedBanner, setAppliedBanner] = React.useState(false);

  // Sound state
  const [selectedSound, setSelectedSound] = React.useState("boot");
  const [muted, setMuted] = React.useState(false);
  const [testingSound, setTestingSound] = React.useState(false);

  // Modem state
  const [comPort, setComPort] = React.useState("COM2");
  const [baudRate, setBaudRate] = React.useState("56600");
  const [dialProgress, setDialProgress] = React.useState(0);

  // 95 Network Logon state with real validation
  const [username, setUsername] = React.useState("OPERATOR_96");
  const [password, setPassword] = React.useState("");
  const [domain, setDomain] = React.useState("STUDIO_LAN");
  const [restoreDrives, setRestoreDrives] = React.useState(true);
  const [logonErrors, setLogonErrors] = React.useState<{
    username?: string;
    password?: string;
    domain?: string;
  }>({});
  const [loggingOn, setLoggingOn] = React.useState(false);
  const [logonState, setLogonState] = React.useState<"idle" | "ok" | "cancelled">("idle");

  const handleTestSound = () => {
    if (muted) return;
    setTestingSound(true);
    window.setTimeout(() => setTestingSound(false), 900);
  };

  const handleDialStep = () => {
    setDialProgress((p) => (p >= 100 ? 25 : p + 25));
  };

  const handleLogonSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { username?: string; password?: string; domain?: string } = {};
    if (!/^[A-Za-z0-9_]{3,20}$/.test(username.trim())) {
      nextErr.username = isZh
        ? "用户名须为 3-20 位字母、数字或下划线（如 OPERATOR_96）。"
        : "User name must be 3-20 letters, digits, or underscores.";
    }
    if (password.trim().length < 6) {
      nextErr.password = isZh
        ? "请输入至少 6 位局域网登录密码（可点「演示口令」自动填入）。"
        : "Enter a network password of at least 6 characters.";
    }
    if (domain.trim().length < 2) {
      nextErr.domain = isZh
        ? "请指定要挂载的工作组域名称（如 STUDIO_LAN）。"
        : "Specify a valid workgroup domain (e.g. STUDIO_LAN).";
    }
    if (Object.keys(nextErr).length > 0) {
      setLogonErrors(nextErr);
      setLogonState("idle");
      return;
    }

    setLogonErrors({});
    setLoggingOn(true);
    window.setTimeout(() => {
      setLoggingOn(false);
      setLogonState("ok");
    }, 340);
  };

  return (
    <RosShell wallpaper={wallpaper} className="min-h-[680px]">
      <div className="mx-auto max-w-[1240px] space-y-4 p-3 sm:p-5">
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* LEFT: Classic Tabbed Control Panel Dialog (Display / Sound / Modem) */}
          <RosWindow
            era={era}
            icon="chip"
            title={
              isZh
                ? "系统属性 — 控制面板 (Display / Sound / Modem)"
                : "Control Panel Properties (Display / Sound / Modem)"
            }
            className="min-w-0 lg:col-span-7"
          >
            <div className="space-y-3">
              {/* Classic Overlapping Raised Bevel Tabs */}
              <div className="flex flex-wrap gap-0.5 pl-1">
                {(
                  [
                    { id: "display", zh: "显示 Display", en: "Display" },
                    { id: "sound", zh: "声音 Sound", en: "Sound" },
                    { id: "modem", zh: "调制解调器 Modem", en: "Modem" },
                  ] as const
                ).map((t) => {
                  const active = panelTab === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setPanelTab(t.id)}
                      className={`${
                        active
                          ? "ros-bevel-raised relative z-10 -mb-[2px] pb-2"
                          : "ros-btn opacity-90"
                      } cursor-pointer px-3 py-1 text-[11px] font-bold text-[var(--ros-ink)]`}
                    >
                      {isZh ? t.zh : t.en}
                    </button>
                  );
                })}
              </div>

              {/* Active Property Sheet Body */}
              <div className="ros-bevel-raised space-y-4 p-3.5">
                {panelTab === "display" && (
                  <>
                    {/* Live Mini CRT Monitor Preview */}
                    <div className="flex flex-col items-center">
                      <div className="ros-bevel-raised w-full max-w-[260px] p-2.5">
                        <div
                          className={`${
                            wallpaper === "dither"
                              ? "ros-dither-desktop"
                              : wallpaper === "checker"
                                ? "ros-dither-checker"
                                : ""
                          } ros-bevel-sunken p-2.5`}
                          style={
                            wallpaper === "teal"
                              ? { backgroundColor: "var(--ros-desktop)" }
                              : undefined
                          }
                        >
                          <div
                            className={`${
                              era === "sys7" ? "ros-window-sys7" : "ros-bevel-raised"
                            } p-[2px]`}
                          >
                            <div
                              className={`${
                                era === "sys7" ? "ros-titlebar-pinstripe" : "ros-titlebar-win95"
                              } flex items-center justify-between px-1.5 py-0.5 text-[9px] font-bold`}
                            >
                              <span>{era === "sys7" ? "Sys7" : "Active Window"}</span>
                              <span>×</span>
                            </div>
                            <div className="ros-bevel-sunken mt-0.5 p-2 text-[10px] text-[var(--ros-ink)]">
                              {isZh ? "预览窗口文本" : "Window Text"} · {colorDepth}
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="ros-bevel-raised h-2.5 w-16" />
                      <div className="ros-bevel-raised h-2 w-28" />
                    </div>

                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <RosGroupBox legend={isZh ? "桌面壁纸与标题栏" : "Wallpaper & Chrome"}>
                        <div className="space-y-2">
                          <div className="flex flex-wrap gap-1.5">
                            {(
                              [
                                { id: "teal", zh: "经典青绿", en: "Teal" },
                                { id: "dither", zh: "网点抖动", en: "Dither" },
                                { id: "checker", zh: "50% 棋盘", en: "Checker" },
                              ] as const
                            ).map((w) => (
                              <RosButton
                                key={w.id}
                                size="xs"
                                pressed={wallpaper === w.id}
                                onClick={() => setWallpaper(w.id)}
                              >
                                {isZh ? w.zh : w.en}
                              </RosButton>
                            ))}
                          </div>
                          <div className="flex flex-wrap gap-1.5">
                            <RosButton
                              size="xs"
                              pressed={era === "win95"}
                              onClick={() => setEra("win95")}
                            >
                              95 Navy
                            </RosButton>
                            <RosButton
                              size="xs"
                              pressed={era === "sys7"}
                              onClick={() => setEra("sys7")}
                            >
                              Pinstripe
                            </RosButton>
                          </div>
                        </div>
                      </RosGroupBox>

                      <RosGroupBox legend={isZh ? "色深调色板" : "Color Palette"}>
                        <div className="space-y-1.5 text-xs">
                          {(
                            [
                              { id: "16", zh: "16 色标准 VGA", en: "16 Colors (VGA)" },
                              { id: "256", zh: "256 色增强", en: "256 Colors (SVGA)" },
                              { id: "high", zh: "16 位增强色", en: "High Color (16-bit)" },
                            ] as const
                          ).map((opt) => (
                            <label
                              key={opt.id}
                              className="flex cursor-pointer items-center gap-2 text-[var(--ros-ink)]"
                            >
                              <input
                                type="radio"
                                name="ros-color-depth"
                                checked={colorDepth === opt.id}
                                onChange={() => setColorDepth(opt.id)}
                                style={{ accentColor: "var(--ros-selection)" }}
                              />
                              <span>{isZh ? opt.zh : opt.en}</span>
                            </label>
                          ))}
                        </div>
                      </RosGroupBox>
                    </div>
                  </>
                )}

                {panelTab === "sound" && (
                  <div className="space-y-3">
                    <RosGroupBox legend={isZh ? "系统事件音效列表" : "System Sound Events"}>
                      <RosBevelWell className="p-1.5">
                        <div className="space-y-0.5 text-xs">
                          {SOUND_EVENTS.map((ev) => {
                            const active = selectedSound === ev.id;
                            return (
                              <button
                                key={ev.id}
                                type="button"
                                onClick={() => setSelectedSound(ev.id)}
                                style={
                                  active
                                    ? {
                                        backgroundColor: "var(--ros-selection)",
                                        color: "var(--ros-selection-ink)",
                                      }
                                    : undefined
                                }
                                className="flex w-full cursor-pointer items-center justify-between gap-2 px-2 py-1 text-left font-bold"
                              >
                                <span className="truncate">{isZh ? ev.zh : ev.en}</span>
                                <span className="shrink-0 text-[10px] opacity-85">{ev.file}</span>
                              </button>
                            );
                          })}
                        </div>
                      </RosBevelWell>
                    </RosGroupBox>

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--ros-ink)]">
                        <input
                          type="checkbox"
                          checked={muted}
                          onChange={(e) => setMuted(e.target.checked)}
                          style={{ accentColor: "var(--ros-selection)" }}
                        />
                        <span>{isZh ? "全局静音 (PC Speaker)" : "Mute System Audio"}</span>
                      </label>
                      <RosButton size="sm" disabled={muted} onClick={handleTestSound}>
                        <RosPixelGlyph kind="speaker" size={14} />
                        <span>
                          {testingSound
                            ? isZh
                              ? "试听波形中..."
                              : "Playing Tone..."
                            : isZh
                              ? "▶ 试听音效"
                              : "▶ Test Sound"}
                        </span>
                      </RosButton>
                    </div>
                  </div>
                )}

                {panelTab === "modem" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <RosGroupBox legend={isZh ? "串口设置 (COM)" : "Serial Port"}>
                        <div className="flex flex-wrap gap-1.5">
                          {["COM1", "COM2", "COM3", "COM4"].map((port) => (
                            <RosButton
                              key={port}
                              size="xs"
                              pressed={comPort === port}
                              onClick={() => setComPort(port)}
                            >
                              {port}
                            </RosButton>
                          ))}
                        </div>
                      </RosGroupBox>

                      <RosGroupBox legend={isZh ? "最高波特率 (BPS)" : "Max Baud Rate"}>
                        <select
                          aria-label={isZh ? "选择波特率" : "Select baud rate"}
                          value={baudRate}
                          onChange={(e) => setBaudRate(e.target.value)}
                          className="ros-bevel-sunken w-full px-2 py-1 text-xs font-bold text-[var(--ros-ink)]"
                        >
                          <option value="14400">14,400 bps (V.32bis)</option>
                          <option value="28800">28,800 bps (V.34)</option>
                          <option value="56600">56,600 bps (V.90)</option>
                        </select>
                      </RosGroupBox>
                    </div>

                    <RosGroupBox legend={isZh ? "拨号握手诊断" : "Dial-Up Handshake Test"}>
                      <div className="space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-bold">
                          <span className="flex items-center gap-1.5">
                            <RosPixelGlyph kind="modem" size={16} />
                            <span>
                              {comPort} @ {baudRate} BPS
                            </span>
                          </span>
                          <span
                            style={{
                              color:
                                dialProgress === 100 ? "var(--ros-ok)" : "var(--ros-ink-muted)",
                            }}
                          >
                            {dialProgress === 0
                              ? isZh
                                ? "挂机"
                                : "ON HOOK"
                              : dialProgress === 100
                                ? isZh
                                  ? "已建立载波"
                                  : "CARRIER LOCK"
                                : isZh
                                  ? "握手协商中..."
                                  : "NEGOTIATING..."}
                          </span>
                        </div>
                        <RosProgressBlocks percent={dialProgress} blocks={12} />
                        <RosButton size="sm" onClick={handleDialStep}>
                          {isZh ? "发送 ATDT 握手测试" : "Step ATDT Handshake"}
                        </RosButton>
                      </div>
                    </RosGroupBox>
                  </div>
                )}

                {/* Dialog Footer OK / Cancel / Apply */}
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ros-bevel-lo-1)] pt-3">
                  <span className="text-[11px] font-bold text-[var(--ros-ok)]">
                    {appliedBanner ? (isZh ? "✓ 已写入 SYSTEM.INI" : "✓ Saved to SYSTEM.INI") : ""}
                  </span>
                  <div className="flex flex-wrap gap-2">
                    <RosButton size="sm" defaultAction onClick={() => setAppliedBanner(true)}>
                      {isZh ? "确定" : "OK"}
                    </RosButton>
                    <RosButton
                      size="sm"
                      onClick={() => {
                        setAppliedBanner(false);
                        setEra("win95");
                        setWallpaper("teal");
                      }}
                    >
                      {isZh ? "重置" : "Reset"}
                    </RosButton>
                    <RosButton size="sm" onClick={() => setAppliedBanner(true)}>
                      {isZh ? "应用" : "Apply"}
                    </RosButton>
                  </div>
                </div>
              </div>
            </div>
          </RosWindow>

          {/* RIGHT: Classic 95 Network Logon Dialog */}
          <div className="flex min-w-0 flex-col gap-4 lg:col-span-5">
            <RosWindow
              era={era}
              icon="globe"
              title={isZh ? "输入局域网密码 — 95 网络登录" : "Enter Network Password — 95 Logon"}
            >
              <form onSubmit={handleLogonSubmit} noValidate className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="ros-bevel-tray shrink-0 p-2">
                    <RosPixelGlyph kind="globe" size={32} />
                  </div>
                  <p className="min-w-0 text-xs leading-relaxed text-[var(--ros-ink)]">
                    {isZh
                      ? "请输入您的工作组用户名与密码，以挂载 STUDIO_LAN 共享软盘与桌面配置。"
                      : "Type your workgroup username and password to log on to STUDIO_LAN and restore mapped drives."}
                  </p>
                </div>

                {Object.keys(logonErrors).length > 0 ? (
                  <div
                    role="alert"
                    style={{
                      backgroundColor: "var(--ros-err-bg)",
                      borderColor: "var(--ros-err)",
                      color: "var(--ros-err)",
                    }}
                    className="border p-2 text-[11px] font-bold"
                  >
                    {isZh
                      ? "× 网络凭据核验未通过，请修正下方标红项目。"
                      : "× Network logon rejected. Correct the highlighted fields below."}
                  </div>
                ) : null}

                <div className="space-y-2.5 text-xs">
                  <RosInput
                    id="ros-user"
                    type="text"
                    label={isZh ? "用户名 (U):" : "User name:"}
                    value={username}
                    onChange={(e) => {
                      setUsername(e.target.value);
                      setLogonState("idle");
                      if (logonErrors.username)
                        setLogonErrors((p) => ({ ...p, username: undefined }));
                    }}
                    error={logonErrors.username}
                  />

                  <RosInput
                    id="ros-pass"
                    type="password"
                    label={isZh ? "密码 (P):" : "Password:"}
                    value={password}
                    placeholder={
                      isZh
                        ? "至少 6 位字符（留空提交可测报错）"
                        : "Min. 6 chars (submit empty to test alert)"
                    }
                    onChange={(e) => {
                      setPassword(e.target.value);
                      setLogonState("idle");
                      if (logonErrors.password)
                        setLogonErrors((p) => ({ ...p, password: undefined }));
                    }}
                    error={logonErrors.password}
                  />

                  <RosInput
                    id="ros-domain"
                    type="text"
                    label={isZh ? "工作组 (D):" : "Domain:"}
                    value={domain}
                    onChange={(e) => {
                      setDomain(e.target.value);
                      setLogonState("idle");
                      if (logonErrors.domain) setLogonErrors((p) => ({ ...p, domain: undefined }));
                    }}
                    error={logonErrors.domain}
                  />
                </div>

                <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--ros-ink)]">
                  <input
                    type="checkbox"
                    checked={restoreDrives}
                    onChange={(e) => setRestoreDrives(e.target.checked)}
                    style={{ accentColor: "var(--ros-selection)" }}
                  />
                  <span>
                    {isZh
                      ? "登录时自动重连映射网络驱动器"
                      : "Reconnect mapped network drives at logon"}
                  </span>
                </label>

                {loggingOn ? (
                  <RosLoader
                    label={
                      isZh
                        ? "正在校验 STUDIO_LAN 域控制器..."
                        : "Verifying STUDIO_LAN domain controller..."
                    }
                  />
                ) : null}

                {logonState !== "idle" ? (
                  <RosBevelWell className="p-2.5 text-xs font-bold">
                    {logonState === "ok" ? (
                      <span style={{ color: "var(--ros-ok)" }}>
                        {isZh
                          ? `✓ 欢迎回来，${username} (${domain})！共享卷已就绪。`
                          : `✓ Welcome back, ${username} (${domain}). Shared drives mounted.`}
                      </span>
                    ) : (
                      <span style={{ color: "var(--ros-warn)" }}>
                        {isZh
                          ? "! 已以本地脱机模式继续，未挂载域卷。"
                          : "! Continuing in local offline profile; domain drives skipped."}
                      </span>
                    )}
                  </RosBevelWell>
                ) : null}

                <div className="flex flex-wrap justify-end gap-2 pt-1">
                  <RosButton
                    size="sm"
                    onClick={() => {
                      setUsername("OPERATOR_96");
                      setPassword("studio-1996");
                      setDomain("STUDIO_LAN");
                      setLogonErrors({});
                    }}
                  >
                    {isZh ? "演示口令" : "Demo Key"}
                  </RosButton>
                  <RosButton type="submit" defaultAction loading={loggingOn}>
                    {loggingOn ? (isZh ? "核验中..." : "Checking...") : isZh ? "确定登录" : "OK"}
                  </RosButton>
                  <RosButton
                    onClick={() => {
                      setLogonErrors({});
                      setLogonState("cancelled");
                    }}
                  >
                    {isZh ? "脱机取消" : "Cancel"}
                  </RosButton>
                </div>
              </form>
            </RosWindow>
          </div>
        </div>
      </div>
    </RosShell>
  );
}
