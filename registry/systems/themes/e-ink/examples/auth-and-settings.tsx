import {
  BatteryCharging,
  Check,
  HardDrive,
  KeyRound,
  Lock,
  RefreshCw,
  ShieldCheck,
  Sun,
  WifiOff,
} from "lucide-react";
import * as React from "react";
import {
  EInkBadge,
  EInkButton,
  EInkIcon,
  EInkInput,
  EInkRefreshSurface,
  EInkSegmented,
  EInkStatusBar,
  EInkSwitch,
} from "../primitives";

type SettingsLocale = "zh" | "en";
type RefreshProfile = "regal" | "balanced" | "a2";

export default function EInkDeviceSettingsExample({ locale = "zh" }: { locale?: SettingsLocale }) {
  const isZh = locale === "zh";

  // Hardware & Frontlight State
  const [frontlightLevel, setFrontlightLevel] = React.useState(40);
  const [warmthKelvin, setWarmthKelvin] = React.useState<"6500K" | "4800K" | "3600K">("4800K");
  const [refreshProfile, setRefreshProfile] = React.useState<RefreshProfile>("regal");
  const [flashEnabled, setFlashEnabled] = React.useState(true);
  const [airplaneMode, setAirplaneMode] = React.useState(true);
  const [sleepCover, setSleepCover] = React.useState(true);
  const [tapInvert, setTapInvert] = React.useState(false);
  const [refreshSignal, setRefreshSignal] = React.useState(0);

  // Offline Library Sync & Passcode Auth State
  const [syncAccount, setSyncAccount] = React.useState("reader@paper-archive.local");
  const [passcode, setPasscode] = React.useState("1984");
  const [syncState, setSyncState] = React.useState<"locked" | "unlocked" | "error">("locked");
  const [syncing, setSyncing] = React.useState(false);
  const [fieldErrors, setFieldErrors] = React.useState<{ account?: string; passcode?: string }>({});

  const triggerFlash = () => setRefreshSignal((n) => n + 1);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErr: { account?: string; passcode?: string } = {};
    if (!syncAccount.trim() || !syncAccount.includes("@")) {
      nextErr.account = isZh
        ? "请输入有效的书库节点标识（例如 reader@paper-archive.local）。"
        : "Enter a valid library node address (e.g. reader@paper-archive.local).";
    }
    if (passcode.trim().length < 4) {
      nextErr.passcode = isZh
        ? "设备解锁码至少需要 4 位字符。"
        : "Device passcode must be at least 4 characters.";
    }
    if (Object.keys(nextErr).length > 0) {
      setFieldErrors(nextErr);
      setSyncState("error");
      return;
    }
    setFieldErrors({});
    setSyncing(true);
    window.setTimeout(() => {
      setSyncing(false);
      setSyncState("unlocked");
      triggerFlash();
    }, 220);
  };

  const applyValidPasskey = () => {
    setSyncAccount("reader@paper-archive.local");
    setPasscode("1984");
    setFieldErrors({});
    setSyncState("locked");
  };

  // Subtle strictly near-achromatic matte paper luminance shift (zero chromatic saturation)
  const paperPreviewBg =
    warmthKelvin === "6500K"
      ? "var(--ink-page)"
      : warmthKelvin === "4800K"
        ? "var(--ink-bg)"
        : "var(--ink-surface)";

  const estDaysRemaining = airplaneMode
    ? Math.max(18, 46 - Math.round(frontlightLevel * 0.18))
    : Math.max(9, 24 - Math.round(frontlightLevel * 0.1));

  return (
    <div className="ink-root min-h-full w-full overflow-x-hidden">
      <EInkStatusBar
        locale={locale}
        deviceLabel={isZh ? "设备管理 · 前光与刷新设置" : "DEVICE SETTINGS · FRONTLIGHT & SYNC"}
        battery={`94% · ${estDaysRemaining}d`}
        flashEnabled={flashEnabled}
        onToggleFlash={() => setFlashEnabled((v) => !v)}
        onFullRefresh={triggerFlash}
        refreshMode={refreshProfile === "a2" ? "a2" : "regal"}
      />

      <EInkRefreshSurface
        refreshSignal={refreshSignal}
        flashEnabled={flashEnabled}
        mode={refreshProfile === "a2" ? "a2" : "regal"}
        className="mx-auto max-w-[1200px] px-4 py-6 sm:px-6 sm:py-8"
      >
        {/* Header & Battery-Sipping Hardware Telemetry */}
        <header style={{ borderColor: "var(--ink-border)" }} className="mb-7 border-b-2 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <EInkBadge tone="ink">
              <EInkIcon icon={BatteryCharging} size="xs" />
              <span>
                {isZh ? `预计续航 ${estDaysRemaining} 天` : `EST. ${estDaysRemaining} DAYS BATTERY`}
              </span>
            </EInkBadge>
            <EInkBadge tone="outline">
              <EInkIcon icon={HardDrive} size="xs" />
              <span>18.4 / 32 GB</span>
            </EInkBadge>
            <EInkBadge tone="dither">FIRMWARE 4.12-MONO</EInkBadge>
          </div>

          <h1 className="ink-book text-2xl font-medium text-[var(--ink-primary)] sm:text-3xl">
            {isZh
              ? "电子纸设备偏好、前光色温与离线书库锁"
              : "Device Preferences, Frontlight & Offline Passkey"}
          </h1>

          {/* Three Battery-Sipping Stat Cards */}
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-3.5"
            >
              <div className="ink-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {isZh ? "待机功耗 (BISTABLE)" : "IDLE POWER DRAW"}
              </div>
              <div className="ink-mono mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                {airplaneMode ? "0.2 mW" : "1.8 mW"}
              </div>
              <div className="ink-mono mt-1 text-[11px] text-[var(--ink-muted)]">
                {airplaneMode
                  ? isZh
                    ? "飞行模式已开启 · 极低功耗"
                    : "AIRPLANE ACTIVE · ULTRA LOW"
                  : isZh
                    ? "Wi-Fi 后台同步待命"
                    : "WI-FI SYNC STANDBY"}
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-3.5"
            >
              <div className="ink-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {isZh ? "前光亮度与色温" : "FRONTLIGHT & WARMTH"}
              </div>
              <div className="ink-mono mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                {frontlightLevel === 0
                  ? isZh
                    ? "关闭 (自然光)"
                    : "OFF (DAYLIGHT)"
                  : `${frontlightLevel}% · ${warmthKelvin}`}
              </div>
              <div className="ink-mono mt-1 text-[11px] text-[var(--ink-muted)]">
                {isZh ? "侧导漫反射前光 · 零直射蓝光" : "EDGE-LIT DIFFUSER · ZERO DIRECT GLARE"}
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-3.5"
            >
              <div className="ink-mono text-[10px] uppercase text-[var(--ink-muted)]">
                {isZh ? "当前刷新策略" : "REFRESH ENGINE"}
              </div>
              <div className="ink-mono mt-1 text-lg font-semibold text-[var(--ink-primary)]">
                {refreshProfile === "regal"
                  ? "REGAL GC16"
                  : refreshProfile === "balanced"
                    ? "SMART 6-PG"
                    : "FAST A2"}
              </div>
              <div className="ink-mono mt-1 text-[11px] text-[var(--ink-muted)]">
                {refreshProfile === "regal"
                  ? isZh
                    ? "每页 180ms 清晰全刷"
                    : "180ms FULL FLASH EVERY PAGE"
                  : refreshProfile === "balanced"
                    ? isZh
                      ? "每 6 页自动清除残影"
                      : "AUTO PURGE EVERY 6 PAGES"
                    : isZh
                      ? "45ms 极速响应无闪屏"
                      : "45ms LOW-LATENCY NO FLASH"}
              </div>
            </div>
          </div>
        </header>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left: Frontlight Warmth + Refresh Waveform Settings */}
          <div className="min-w-0 space-y-6 lg:col-span-7">
            {/* Frontlight & Paper Tone Controls */}
            <section
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="border-[1.5px] p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                  <EInkIcon icon={Sun} size="sm" />
                  <span>{isZh ? "前光亮度与哑光纸感色温" : "Frontlight Level & Paper Warmth"}</span>
                </h2>
                <EInkBadge tone="outline">
                  {frontlightLevel}% · {warmthKelvin}
                </EInkBadge>
              </div>

              {/* Discrete Step Frontlight Selector */}
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[var(--ink-secondary)]">
                    {isZh
                      ? "前光亮度档位（户外阳光建议设为 0%）"
                      : "Frontlight Intensity (0% for Sunlight)"}
                  </span>
                  <span className="ink-mono font-semibold">{frontlightLevel}%</span>
                </div>
                <div className="grid grid-cols-5 gap-1.5">
                  {[0, 25, 50, 75, 100].map((lvl) => {
                    const active = frontlightLevel === lvl;
                    return (
                      <button
                        key={lvl}
                        type="button"
                        onClick={() => setFrontlightLevel(lvl)}
                        style={{
                          borderColor: "var(--ink-border)",
                          backgroundColor: active ? "var(--ink-primary)" : "var(--ink-page)",
                          color: active ? "var(--ink-on-solid)" : "var(--ink-primary)",
                        }}
                        className="ink-mono cursor-pointer border py-2 text-xs font-medium"
                      >
                        {lvl === 0 ? (isZh ? "关" : "OFF") : `${lvl}%`}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t pt-4"
              >
                <span className="text-xs font-medium text-[var(--ink-secondary)]">
                  {isZh ? "纸面色温档位" : "Paper Tone Temperature"}
                </span>
                <EInkSegmented
                  value={warmthKelvin}
                  onChange={setWarmthKelvin}
                  options={[
                    { value: "6500K", label: isZh ? "6500K 清爽纸" : "6500K Crisp" },
                    { value: "4800K", label: isZh ? "4800K 暖哑光" : "4800K Matte" },
                    { value: "3600K", label: isZh ? "3600K 柔和夜读" : "3600K Soft" },
                  ]}
                />
              </div>

              {/* Live Matte Paper Preview Strip */}
              <div
                style={{
                  borderColor: "var(--ink-border)",
                  backgroundColor: paperPreviewBg,
                }}
                className="mt-4 border p-4"
              >
                <div className="ink-mono text-[10px] uppercase text-[var(--ink-muted)]">
                  {isZh
                    ? "实时哑光纸面反射预览（零色相饱和）"
                    : "LIVE MATTE PAPER PREVIEW (ZERO CHROMA)"}
                </div>
                <p className="ink-book mt-1.5 text-sm leading-relaxed text-[var(--ink-primary)]">
                  {isZh
                    ? "即使开启前光，纸面依然保持无色相哑光漫反射质感，绝不出现刺眼炫光或彩色偏色。"
                    : "Even with edge-lit frontlight engaged, the matte surface holds neutral achromatic reflection with zero glare."}
                </p>
              </div>
            </section>

            {/* Refresh Engine & Hardware Switches */}
            <section
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="border-[1.5px] p-5"
            >
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                <h2 className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                  <EInkIcon icon={RefreshCw} size="sm" />
                  <span>{isZh ? "刷新引擎与省电开关" : "Refresh Waveform & Power Switches"}</span>
                </h2>
                <EInkButton size="sm" variant="paper" onClick={triggerFlash}>
                  <EInkIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "测试全刷" : "Test Flash"}</span>
                </EInkButton>
              </div>

              <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  {
                    id: "regal" as RefreshProfile,
                    title: "Regal GC16",
                    desc: isZh ? "180ms 每页全刷 · 零残影" : "180ms every page · 0 ghosting",
                  },
                  {
                    id: "balanced" as RefreshProfile,
                    title: isZh ? "智能 6 页" : "Balanced 6p",
                    desc: isZh ? "阅读续航与清晰均衡" : "Auto-purge every 6 turns",
                  },
                  {
                    id: "a2" as RefreshProfile,
                    title: "Fast A2",
                    desc: isZh ? "45ms 极速 · 手写与翻目录" : "45ms rapid · sketch & browse",
                  },
                ].map((opt) => {
                  const active = refreshProfile === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => {
                        setRefreshProfile(opt.id);
                        triggerFlash();
                      }}
                      style={{
                        borderColor: "var(--ink-border)",
                        backgroundColor: active ? "var(--ink-primary)" : "var(--ink-page)",
                        color: active ? "var(--ink-on-solid)" : "var(--ink-primary)",
                      }}
                      className="ink-snap min-w-0 cursor-pointer border-[1.5px] p-3 text-left"
                    >
                      <div className="ink-mono text-xs font-semibold">{opt.title}</div>
                      <div
                        style={{
                          color: active ? "var(--ink-on-solid)" : "var(--ink-muted)",
                        }}
                        className="mt-1 text-[11px]"
                      >
                        {opt.desc}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="mt-5 divide-y border-t"
              >
                {[
                  {
                    label: isZh ? "允许翻页 180ms 真实全刷闪烁" : "Page-Turn 180ms Inversion Flash",
                    meta: isZh
                      ? "模拟真实墨水屏物理颗粒刷新"
                      : "Authentic electrophoretic refresh blink",
                    checked: flashEnabled,
                    onChange: setFlashEnabled,
                  },
                  {
                    label: isZh
                      ? "离线飞行模式（自动关闭 Wi-Fi）"
                      : "Airplane Mode (Auto-Off Wi-Fi)",
                    meta: isZh
                      ? "将续航由 3 周延长至 6 周以上"
                      : "Extends standby endurance past 6 weeks",
                    checked: airplaneMode,
                    onChange: setAirplaneMode,
                  },
                  {
                    label: isZh ? "休眠常显当前书目版画封面" : "Display Book Cover on Sleep",
                    meta: isZh
                      ? "双稳态锁存画面，完全不消耗电量"
                      : "Zero-milliwatt bistable cover hold",
                    checked: sleepCover,
                    onChange: setSleepCover,
                  },
                  {
                    label: isZh ? "左手单持翻页热区反转" : "Left-Handed Page Tap Zones",
                    meta: isZh
                      ? "点击左侧区域即可向后翻页"
                      : "Tap left bezel margin to advance page",
                    checked: tapInvert,
                    onChange: setTapInvert,
                  },
                ].map((row) => (
                  <div
                    key={row.label}
                    style={{ borderColor: "var(--ink-border-hair)" }}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div className="min-w-0">
                      <div className="text-xs font-semibold text-[var(--ink-primary)]">
                        {row.label}
                      </div>
                      <div className="mt-0.5 text-[11px] text-[var(--ink-muted)]">{row.meta}</div>
                    </div>
                    <EInkSwitch
                      checked={row.checked}
                      onChange={row.onChange}
                      ariaLabel={row.label}
                    />
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right: Offline Library Sync & Monochrome PIN Passcode Auth */}
          <div className="min-w-0 lg:col-span-5">
            <section
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="border-2 p-5 sm:p-6"
            >
              <div className="mb-4 flex items-center justify-between gap-2">
                <EInkBadge tone={syncState === "unlocked" ? "ink" : "outline"}>
                  <EInkIcon icon={syncState === "unlocked" ? ShieldCheck : Lock} size="xs" />
                  <span>
                    {syncState === "unlocked"
                      ? isZh
                        ? "已解锁书库同步"
                        : "LIBRARY SYNC UNLOCKED"
                      : isZh
                        ? "设备离线锁屏"
                        : "DEVICE LOCKED"}
                  </span>
                </EInkBadge>
                <span className="ink-mono text-[10px] text-[var(--ink-muted)]">AES-256 LOCAL</span>
              </div>

              <h2 className="ink-book text-xl font-medium text-[var(--ink-primary)]">
                {isZh ? "本地书库解锁与单向同步通行码" : "Local Library Unlock & Sync Passkey"}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {isZh
                  ? "输入本地书库节点与设备解锁码，即刻通过局域网离线同步 EPUB 书籍与手写笔记。"
                  : "Enter your local library node ID and passcode to sync EPUB shelves and handwritten notes over local Wi-Fi."}
              </p>

              <form onSubmit={handleAuthSubmit} noValidate className="mt-5 space-y-4">
                <EInkInput
                  id="ink-sync-account"
                  type="text"
                  label={isZh ? "书库节点地址" : "LIBRARY NODE ID"}
                  value={syncAccount}
                  error={fieldErrors.account}
                  onChange={(e) => {
                    setSyncAccount(e.target.value);
                    if (fieldErrors.account) setFieldErrors((p) => ({ ...p, account: undefined }));
                    if (syncState === "error") setSyncState("locked");
                  }}
                />

                <EInkInput
                  id="ink-passcode"
                  type="password"
                  label={isZh ? "4 位设备解锁码 (PIN)" : "4-DIGIT DEVICE PASSCODE"}
                  value={passcode}
                  error={fieldErrors.passcode}
                  className="tracking-[0.25em]"
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    if (fieldErrors.passcode)
                      setFieldErrors((p) => ({ ...p, passcode: undefined }));
                    if (syncState === "error") setSyncState("locked");
                  }}
                />

                {syncState === "error" ? (
                  <div
                    role="alert"
                    style={{
                      borderColor: "var(--ink-border)",
                      backgroundColor: "var(--ink-surface)",
                    }}
                    className="flex flex-wrap items-center justify-between gap-2 border-[1.5px] border-dashed p-3 text-xs font-medium text-[var(--ink-primary)]"
                  >
                    <span>
                      {isZh
                        ? "校验未通过：请检查上方书库节点地址与 4 位解锁码。"
                        : "Validation notice: check the highlighted node ID and 4-character passcode."}
                    </span>
                    <button
                      type="button"
                      onClick={applyValidPasskey}
                      className="ink-mono cursor-pointer underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-border)]"
                    >
                      {isZh ? "一键填入有效示例" : "FILL VALID DEMO"}
                    </button>
                  </div>
                ) : null}

                {syncState === "unlocked" ? (
                  <div
                    role="status"
                    style={{
                      borderColor: "var(--ink-border)",
                      backgroundColor: "var(--ink-primary)",
                      color: "var(--ink-on-solid)",
                    }}
                    className="flex items-start gap-2.5 border p-3.5 text-xs"
                  >
                    <EInkIcon icon={Check} size="sm" className="mt-0.5" />
                    <div>
                      <div className="font-semibold">
                        {isZh ? "本地加密书库已就绪" : "Local Encrypted Library Unlocked"}
                      </div>
                      <div className="ink-mono mt-1 text-[11px] opacity-90">
                        {isZh
                          ? "已同步 42 本 EPUB · 14 份手写笔记 · 0 待处理冲突"
                          : "42 EPUBS · 14 SKETCHBOOKS · 0 CONFLICTS"}
                      </div>
                    </div>
                  </div>
                ) : null}

                <div className="flex flex-wrap gap-2 pt-1">
                  <EInkButton type="submit" variant="ink" loading={syncing} className="flex-1">
                    <EInkIcon icon={KeyRound} size="xs" />
                    <span>
                      {syncing
                        ? isZh
                          ? "正在校验书库..."
                          : "Verifying..."
                        : syncState === "unlocked"
                          ? isZh
                            ? "重新校验同步"
                            : "Re-Verify Sync"
                          : isZh
                            ? "解锁并同步书库"
                            : "Unlock & Sync"}
                    </span>
                  </EInkButton>
                  {syncState === "unlocked" ? (
                    <EInkButton
                      type="button"
                      variant="paper"
                      onClick={() => {
                        setSyncState("locked");
                        triggerFlash();
                      }}
                    >
                      <EInkIcon icon={Lock} size="xs" />
                      <span>{isZh ? "立即锁屏" : "Lock"}</span>
                    </EInkButton>
                  ) : null}
                </div>
              </form>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="ink-dither-light mt-6 border p-3.5"
              >
                <div
                  style={{ backgroundColor: "var(--ink-page)", borderColor: "var(--ink-border)" }}
                  className="border p-3"
                >
                  <div className="ink-mono inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase text-[var(--ink-primary)]">
                    <EInkIcon icon={WifiOff} size="xs" />
                    <span>{isZh ? "隐私与零推送承诺" : "ZERO-NOTIFICATION GUARANTEE"}</span>
                  </div>
                  <p className="mt-1.5 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                    {isZh
                      ? "同步仅在手动解锁后触发一次，完毕即刻断网回落至 0.2 mW 飞行省电态。"
                      : "Sync runs strictly on manual unlock, then returns radios to 0.2 mW offline sleep immediately."}
                  </p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </EInkRefreshSurface>
    </div>
  );
}
