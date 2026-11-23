import { Bell, Lock, LogOut, Moon, Smartphone } from "lucide-react";
import * as React from "react";
import {
  BambooChatMark,
  WuiActionSheet,
  WuiBadge,
  WuiButton,
  WuiCell,
  WuiCellGroup,
  WuiSwitch,
  WuiTopTips,
} from "../primitives";

export default function WuiAuthAndSettingsExample({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [phone, setPhone] = React.useState("13800138000");
  const [otp, setOtp] = React.useState("");
  const [topTip, setTopTip] = React.useState<string | null>(null);
  const [verified, setVerified] = React.useState(false);

  const [muteNight, setMuteNight] = React.useState(true);
  const [readReceipts, setReadReceipts] = React.useState(true);
  const [darkFollow, setDarkFollow] = React.useState(true);
  const [logoutSheet, setLogoutSheet] = React.useState(false);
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
  };

  return (
    <div
      style={{
        backgroundColor: "var(--wui-bg-canvas)",
        color: "var(--wui-ink)",
        fontFamily: "var(--wui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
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
            <span className="text-sm font-bold">
              {isZh ? "翠信微联 · 手机验证与分组设置" : "BambooTalk · Verification & Settings"}
            </span>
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

        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          {/* Mobile Phone & OTP Grouped Form */}
          <div className="space-y-4 lg:col-span-6">
            <form onSubmit={handleVerify} className="space-y-4" noValidate>
              <WuiCellGroup
                title={isZh ? "手机号快捷验证" : "Mobile OTP Verification"}
                footer={
                  verified
                    ? isZh
                      ? `验证成功：已绑定设备 ${phone}`
                      : `Verified device binding for ${phone}`
                    : isZh
                      ? "提交无效格式时顶部将触发 WeUI 红色 TopTips 警告条"
                      : "Invalid entries trigger the WeUI TopTips error banner above"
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
                    }}
                    style={{ color: "var(--wui-brand-ink)" }}
                    className="wui-ctrl wui-focus shrink-0 cursor-pointer text-xs font-semibold"
                  >
                    {isZh ? "填充示例码" : "Fill Code"}
                  </button>
                </div>
              </WuiCellGroup>

              <div className="flex flex-wrap gap-2">
                <WuiButton variant="primary" size="lg" type="submit" className="flex-1">
                  <Lock size={14} />
                  <span>{isZh ? "验证并继续" : "Verify & Continue"}</span>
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
                  {isZh ? "测试报错" : "Test TopTips"}
                </WuiButton>
              </div>
            </form>
          </div>

          {/* Hairline Grouped Mobile Settings */}
          <div className="space-y-4 lg:col-span-6">
            <WuiCellGroup title={isZh ? "通用与通知设置" : "General & Notification Preferences"}>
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
                title={isZh ? "深色模式跟随系统" : "Follow System Dark Mode"}
                subtitle={
                  isZh
                    ? "自动在 #EDEDED 与 #111111 间切换"
                    : "Auto switch between #EDEDED and #111111"
                }
                leading={<Moon size={16} style={{ color: "var(--wui-ink-secondary)" }} />}
                trailing={
                  <WuiSwitch
                    checked={darkFollow}
                    onChange={setDarkFollow}
                    ariaLabel={isZh ? "深色模式跟随系统" : "Follow System Dark Mode"}
                  />
                }
              />
            </WuiCellGroup>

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
