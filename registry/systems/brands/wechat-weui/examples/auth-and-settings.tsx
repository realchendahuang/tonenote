import {
  Bell,
  HardDrive,
  Lock,
  LogOut,
  Monitor,
  Moon,
  QrCode,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCell,
  WuiCellGroup,
  WuiDialog,
  WuiSwitch,
  WuiToast,
  WuiTopTips,
} from "../primitives";

export default function WuiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [phone, setPhone] = React.useState("13800138000");
  const [otp, setOtp] = React.useState("");
  const [topTip, setTopTip] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);
  const [toast, setToast] = React.useState<string | null>(null);

  const [muteNight, setMuteNight] = React.useState(true);
  const [readReceipts, setReadReceipts] = React.useState(true);
  const [darkFollow, setDarkFollow] = React.useState(true);
  const [storageMb, setStorageMb] = React.useState(1420);
  const [clearCacheOpen, setClearCacheOpen] = React.useState(false);
  const [logoutSheet, setLogoutSheet] = React.useState(false);
  const [desktopSynced, setDesktopSynced] = React.useState(true);
  const [sessionState, setSessionState] = React.useState<"active" | "signed-out">("active");

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{11}$/.test(phone.trim())) {
      setTopTip(isZh ? "请输入 11 位有效手机号。" : "Enter a valid 11-digit mobile number.");
      setVerified(false);
      return;
    }
    if (otp.trim().length < 4) {
      setTopTip(isZh ? "请输入 4–6 位短信验证码。" : "Enter a 4–6 digit SMS verification code.");
      setVerified(false);
      return;
    }
    setTopTip(null);
    setVerified(true);
    setSessionState("active");
    setToast(isZh ? `手机号 ${phone} 已完成设备安全验证` : `Verified device login for ${phone}`);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-8"
    >
      <header
        style={{
          backgroundColor: "var(--wui-bg-elevated)",
          borderColor: "var(--wui-hairline)",
        }}
        className="border-b px-4 py-3 sm:px-6"
      >
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <BambooChatMark className="h-6 w-6" />
            <div>
              <h1 className="text-sm font-bold">
                {isZh ? "账号安全与通用设置" : "Account Security & Settings"}
              </h1>
              <p className="text-[11px] text-[var(--wui-ink-muted)]">
                {isZh
                  ? "手机号登录、多端设备与消息偏好"
                  : "Mobile sign-in, linked devices & alerts"}
              </p>
            </div>
          </div>
          <WuiBadge tone={sessionState === "active" ? "brand" : "warn"}>
            {sessionState === "active"
              ? isZh
                ? "设备已登录"
                : "Signed In"
              : isZh
                ? "已安全退出"
                : "Signed Out"}
          </WuiBadge>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-4 px-4 py-5 sm:px-6">
        <WuiTopTips message={topTip} />
        <WuiToast message={toast} onClose={() => setToast(null)} />

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Left: Mobile Phone OTP Form + Desktop QR Login Card */}
          <div className="space-y-4 lg:col-span-6">
            <form onSubmit={handleVerify} className="space-y-4" noValidate>
              <WuiCellGroup
                title={isZh ? "手机号快捷验证" : "Mobile OTP Verification"}
                footer={
                  verified
                    ? isZh
                      ? `已绑定受信任设备：${phone}`
                      : `Trusted device verified for ${phone}`
                    : isZh
                      ? "输入 11 位中国大陆手机号与短信验证码即可登录"
                      : "Enter your 11-digit mobile number and SMS code to verify"
                }
              >
                <div className="flex items-center gap-3 px-4 py-3">
                  <label
                    htmlFor="wui-phone"
                    className="w-20 shrink-0 text-sm font-medium text-[var(--wui-ink)]"
                  >
                    {isZh ? "手机号" : "Mobile"}
                  </label>
                  <input
                    id="wui-phone"
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    style={{
                      color: "var(--wui-ink)",
                      fontFamily: "var(--wui-font-mono)",
                    }}
                    className="wui-tabular wui-focus min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--wui-ink-muted)]"
                  />
                </div>
                <div className="flex items-center gap-3 px-4 py-3">
                  <label
                    htmlFor="wui-otp"
                    className="w-20 shrink-0 text-sm font-medium text-[var(--wui-ink)]"
                  >
                    {isZh ? "验证码" : "Code"}
                  </label>
                  <input
                    id="wui-otp"
                    type="text"
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    placeholder={isZh ? "输入 4–6 位数字" : "4–6 digits"}
                    style={{
                      color: "var(--wui-ink)",
                      fontFamily: "var(--wui-font-mono)",
                    }}
                    className="wui-tabular wui-focus min-w-0 flex-1 bg-transparent text-sm outline-none placeholder:text-[var(--wui-ink-muted)]"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      setOtp("842910");
                      setTopTip(null);
                      setToast(
                        isZh ? "已发送示例短信验证码 842910" : "Sent sample SMS code 842910"
                      );
                    }}
                    style={{ color: "var(--wui-brand-ink)" }}
                    className="wui-ctrl wui-focus shrink-0 cursor-pointer text-xs font-semibold"
                  >
                    {isZh ? "获取验证码" : "Get Code"}
                  </button>
                </div>
              </WuiCellGroup>

              <div className="flex flex-wrap gap-2">
                <WuiButton variant="primary" size="lg" type="submit" className="flex-1">
                  <Lock size={14} />
                  <span>{isZh ? "验证并登录" : "Verify & Sign In"}</span>
                </WuiButton>
                <WuiButton
                  variant="default"
                  size="lg"
                  onClick={() => {
                    setPhone("138");
                    setOtp("");
                    setTopTip(
                      isZh
                        ? "手机号格式不正确，请核对 11 位数字后重试。"
                        : "Invalid mobile number; enter 11 digits and retry."
                    );
                    setVerified(false);
                  }}
                >
                  {isZh ? "演练校验提示" : "Test Alert"}
                </WuiButton>
              </div>
            </form>

            {/* Desktop Linked Device Card */}
            <WuiCellGroup title={isZh ? "已登录的多端设备" : "Linked Desktop Devices"}>
              <WuiCell
                title={isZh ? "MacBook Pro · 桌面版翠信" : "MacBook Pro · Desktop App"}
                subtitle={
                  desktopSynced
                    ? isZh
                      ? "手机通知保持静默 · 正在同步最近消息"
                      : "Mobile alerts muted · Syncing recent chats"
                    : isZh
                      ? "已断开桌面端连接"
                      : "Desktop session disconnected"
                }
                leading={
                  <span
                    style={{
                      backgroundColor: desktopSynced
                        ? "var(--wui-brand-soft)"
                        : "var(--wui-bg-active)",
                      color: desktopSynced ? "var(--wui-brand-ink)" : "var(--wui-ink-muted)",
                      borderRadius: "var(--wui-radius-sm)",
                    }}
                    className="flex h-9 w-9 items-center justify-center"
                  >
                    <Monitor size={17} />
                  </span>
                }
                trailing={
                  <WuiButton
                    variant="default"
                    size="sm"
                    onClick={() => {
                      setDesktopSynced((v) => !v);
                      setToast(
                        desktopSynced
                          ? isZh
                            ? "已安全下线桌面端会话"
                            : "Signed out desktop session"
                          : isZh
                            ? "桌面端已重新连接"
                            : "Desktop session reconnected"
                      );
                    }}
                  >
                    {desktopSynced ? (isZh ? "下线" : "Disconnect") : isZh ? "重连" : "Reconnect"}
                  </WuiButton>
                }
              />
              <WuiCell
                title={isZh ? "扫码授权新设备登录" : "Scan QR to Authorize Device"}
                leading={<QrCode size={16} style={{ color: "var(--wui-link)" }} />}
                value={isZh ? "即时生效" : "Instant"}
                showArrow
                onClick={() =>
                  setToast(isZh ? "请使用手机端扫一扫确认登录" : "Scan QR from mobile to confirm")
                }
              />
            </WuiCellGroup>
          </div>

          {/* Right: Hairline Grouped Mobile Settings */}
          <div className="space-y-4 lg:col-span-6">
            <WuiCellGroup title={isZh ? "新消息与通用偏好" : "Notifications & Appearance"}>
              <WuiCell
                title={isZh ? "夜间消息免打扰" : "Quiet Hours (23:00–07:00)"}
                subtitle={
                  isZh
                    ? "静默横幅提醒，保留红点未读"
                    : "Silence banners while keeping unread counts"
                }
                leading={<Bell size={16} style={{ color: "var(--wui-brand-ink)" }} />}
                trailing={
                  <WuiSwitch
                    checked={muteNight}
                    onChange={setMuteNight}
                    ariaLabel={isZh ? "夜间消息免打扰" : "Quiet Hours"}
                  />
                }
              />
              <WuiCell
                title={isZh ? "发送消息已读回执" : "Send Read Receipts"}
                subtitle={isZh ? "工作审批群组显示已读状态" : "Show seen ticks in approval threads"}
                leading={<Smartphone size={16} style={{ color: "var(--wui-link)" }} />}
                trailing={
                  <WuiSwitch
                    checked={readReceipts}
                    onChange={setReadReceipts}
                    ariaLabel={isZh ? "发送消息已读回执" : "Send Read Receipts"}
                  />
                }
              />
              <WuiCell
                title={isZh ? "深色模式跟随系统" : "Follow System Appearance"}
                subtitle={
                  isZh
                    ? "夜间自动切换柔和深炭背景保护视力"
                    : "Automatically adapt surface tone to OS theme"
                }
                leading={<Moon size={16} style={{ color: "var(--wui-ink-secondary)" }} />}
                trailing={
                  <WuiSwitch
                    checked={darkFollow}
                    onChange={setDarkFollow}
                    ariaLabel={isZh ? "深色模式跟随系统" : "Follow System Appearance"}
                  />
                }
              />
            </WuiCellGroup>

            <WuiCellGroup title={isZh ? "存储与设备安全" : "Storage & Account Protection"}>
              <WuiCell
                title={isZh ? "清理本地缓存空间" : "Manage Local Storage"}
                subtitle={
                  isZh ? "包含临时图片、视频缩略图与小程序缓存" : "Cached media & mini-app bundles"
                }
                leading={<HardDrive size={16} style={{ color: "var(--wui-ink-secondary)" }} />}
                value={`${(storageMb / 1000).toFixed(2)} GB`}
                showArrow
                onClick={() => setClearCacheOpen(true)}
              />
              <WuiCell
                title={isZh ? "账号保护锁" : "Account Protection Lock"}
                subtitle={
                  isZh ? "新设备登录必须通过本机短信验证" : "Require SMS check on new devices"
                }
                leading={<ShieldCheck size={16} style={{ color: "var(--wui-brand-ink)" }} />}
                trailing={<WuiBadge tone="brand">{isZh ? "已开启" : "On"}</WuiBadge>}
              />
            </WuiCellGroup>

            <WuiDialog
              open={clearCacheOpen}
              title={isZh ? "清理本地缓存？" : "Clear Cached Media?"}
              body={
                isZh
                  ? "本次可释放约 860 MB 临时缓存空间，聊天文字与收藏文件不会受到影响。"
                  : "Frees ~860 MB of temporary cache without removing saved chats or starred files."
              }
              cancelLabel={isZh ? "取消" : "Cancel"}
              confirmLabel={isZh ? "立即清理" : "Clear Cache"}
              onCancel={() => setClearCacheOpen(false)}
              onConfirm={() => {
                setClearCacheOpen(false);
                setStorageMb(560);
                setToast(isZh ? "已成功释放 860 MB 空间" : "Freed 860 MB of storage");
              }}
            />

            <WuiCellGroup>
              <WuiCell
                title={isZh ? "退出当前设备登录" : "Sign Out of This Device"}
                leading={<LogOut size={16} style={{ color: "var(--wui-warn-ink)" }} />}
                value={
                  sessionState === "active"
                    ? isZh
                      ? "需二次确认"
                      : "Confirm"
                    : isZh
                      ? "已退出"
                      : "Done"
                }
                showArrow
                onClick={() => setLogoutSheet(true)}
              />
            </WuiCellGroup>

            <WuiActionSheet
              open={logoutSheet}
              title={
                isZh
                  ? "退出后不会删除本地已缓存聊天记录，确认退出当前账号吗？"
                  : "Signing out keeps cached chats locally. Sign out of BambooTalk?"
              }
              cancelLabel={isZh ? "取消" : "Cancel"}
              onClose={() => setLogoutSheet(false)}
              actions={[
                {
                  id: "confirm-logout",
                  label: isZh ? "确认退出登录" : "Confirm Sign Out",
                  destructive: true,
                  onSelect: () => {
                    setSessionState("signed-out");
                    setVerified(false);
                    setToast(isZh ? "已安全退出当前设备" : "Signed out safely");
                  },
                },
              ]}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
