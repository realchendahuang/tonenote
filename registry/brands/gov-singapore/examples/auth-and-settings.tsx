import { CheckCircle2, KeyRound, QrCode, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  CivicShieldMark,
  SgdsBadge,
  SgdsButton,
  SgdsCallout,
  SgdsCard,
  SgdsInput,
  SgdsLanguageBar,
  SgdsMasthead,
  SgdsSwitch,
  type SgvLangCode,
} from "../primitives";

type LoginMode = "qr" | "passid";

export default function GovSingaporeAuthSettingsExample({
  locale = "zh",
}: {
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [loginMode, setLoginMode] = React.useState<LoginMode>("qr");
  const [passId, setPassId] = React.useState("S8429104K");
  const [otp, setOtp] = React.useState("482910");
  const [formErr, setFormErr] = React.useState<string | undefined>(undefined);
  const [verifiedMode, setVerifiedMode] = React.useState<string | null>(null);
  const [prefLang, setPrefLang] = React.useState<SgvLangCode>(isZh ? "zh" : "en");
  const [smsNotify, setSmsNotify] = React.useState(true);
  const [postalCopy, setPostalCopy] = React.useState(false);
  const [highFocus, setHighFocus] = React.useState(true);

  const auditRows = [
    {
      id: "log-1",
      time: "2026-11-23 09:14 SGT",
      service: isZh ? "家庭购屋津贴评估" : "Family Housing Grant",
      method: "CivicPass QR",
      status: isZh ? "已核验" : "Verified",
    },
    {
      id: "log-2",
      time: "2026-11-19 18:42 SGT",
      service: isZh ? "医疗补贴查询" : "Health Subsidy Portal",
      method: "PassID + 2FA",
      status: isZh ? "已核验" : "Verified",
    },
    {
      id: "log-3",
      time: "2026-11-12 11:05 SGT",
      service: isZh ? "终身学习学分核销" : "Lifelong Learning Claim",
      method: "CivicPass QR",
      status: isZh ? "已核验" : "Verified",
    },
  ];

  const handlePassSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[STFG]\d{7}[A-Z]$/i.test(passId.trim()) || !/^\d{6}$/.test(otp.trim())) {
      setFormErr(
        isZh
          ? "请输入有效的 9 位 CivicPass 编号与 6 位一次性安全口令。"
          : "Enter a valid 9-character CivicPass ID and 6-digit one-time passcode."
      );
      return;
    }
    setFormErr(undefined);
    setVerifiedMode(
      isZh
        ? `已通过 PassID + 2FA 安全验证（账户 ${passId.trim()}）。`
        : `Authenticated via PassID + 2FA (${passId.trim()}).`
    );
  };

  return (
    <div
      style={{
        backgroundColor: "var(--sgv-bg-canvas)",
        color: "var(--sgv-ink)",
        fontFamily: "var(--sgv-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <SgdsMasthead locale={locale} />

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <CivicShieldMark className="h-8 w-8" />
            <div className="min-w-0">
              <h1 className="text-lg font-bold tracking-tight sm:text-xl">
                {isZh ? "CivicPass 扫码核验与无障碍偏好" : "CivicPass Sign-In & Accessibility"}
              </h1>
              <p style={{ color: "var(--sgv-ink-muted)" }} className="text-xs sm:text-sm">
                {isZh
                  ? "支持移动端二维码核验与 PassID 双因素登录，并可管理四语种及通知渠道偏好。"
                  : "Verify via CivicPass QR or PassID 2FA while managing multilingual and notification preferences."}
              </p>
            </div>
          </div>
          <SgdsBadge tone="navy" variant="soft">
            <ShieldCheck size={12} />
            {isZh ? "端到端加密身份通道" : "Encrypted Civic Identity"}
          </SgdsBadge>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* Left: Singpass-inspired Clean-Room CivicPass Verification Card */}
          <SgdsCard variant="surface" className="space-y-4 p-5 lg:col-span-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-base font-bold">
                {isZh ? "CivicPass 安全登录" : "Log in with CivicPass"}
              </h2>
              <div className="flex items-center gap-1">
                {(
                  [
                    { id: "qr", zh: "二维码", en: "QR App" },
                    { id: "passid", zh: "编号口令", en: "PassID" },
                  ] as const
                ).map((tab) => {
                  const active = loginMode === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => {
                        setLoginMode(tab.id);
                        setFormErr(undefined);
                      }}
                      style={{
                        backgroundColor: active ? "var(--sgv-primary)" : "var(--sgv-bg-subtle)",
                        color: active ? "var(--sgv-ink-on-primary)" : "var(--sgv-ink-secondary)",
                        borderColor: active ? "var(--sgv-primary)" : "var(--sgv-border)",
                        borderRadius: "var(--sgv-radius-xs)",
                      }}
                      className="sgv-ctrl sgv-focus cursor-pointer border px-2.5 py-1 text-xs font-semibold"
                    >
                      {isZh ? tab.zh : tab.en}
                    </button>
                  );
                })}
              </div>
            </div>

            {verifiedMode && (
              <SgdsCallout
                tone="success"
                title={isZh ? "CivicPass 身份核验成功" : "CivicPass Verification Complete"}
                description={verifiedMode}
              />
            )}

            {loginMode === "qr" ? (
              <div className="space-y-4">
                <div
                  style={{
                    backgroundColor: "var(--sgv-bg-subtle)",
                    borderColor: "var(--sgv-border)",
                    borderRadius: "var(--sgv-radius-md)",
                  }}
                  className="flex flex-col items-center gap-3 border p-5 text-center"
                >
                  <div
                    style={{
                      backgroundColor: "var(--sgv-bg-surface)",
                      borderColor: "var(--sgv-primary-border-strong)",
                      borderRadius: "var(--sgv-radius-md)",
                    }}
                    className="inline-flex h-28 w-28 items-center justify-center border-2"
                  >
                    <QrCode size={68} style={{ color: "var(--sgv-primary-ink)" }} />
                  </div>
                  <div className="space-y-1">
                    <div className="text-sm font-bold">
                      {isZh ? "打开 CivicPass 手机应用扫码" : "Scan with your CivicPass mobile app"}
                    </div>
                    <p
                      style={{ color: "var(--sgv-ink-muted)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh
                        ? "核对手机屏幕上显示的 4 位会话验证码后点击确认，无需输入密码。"
                        : "Confirm the 4-digit session code on your device for passwordless sign-in."}
                    </p>
                  </div>
                  <SgdsButton
                    variant="primary"
                    size="md"
                    onClick={() =>
                      setVerifiedMode(
                        isZh
                          ? "已完成 CivicPass 手机生物识别扫码核验（会话 #CP-7419）。"
                          : "CivicPass mobile QR biometric approval confirmed (Session #CP-7419)."
                      )
                    }
                  >
                    <CheckCircle2 size={15} />
                    {isZh ? "模拟完成扫码核验" : "Simulate QR Approval"}
                  </SgdsButton>
                </div>
              </div>
            ) : (
              <form onSubmit={handlePassSubmit} className="space-y-4">
                <SgdsInput
                  label={isZh ? "模拟 CivicPass 编号" : "Sample CivicPass ID"}
                  requiredMark
                  value={passId}
                  onChange={(e) => setPassId(e.target.value)}
                />
                <SgdsInput
                  label={isZh ? "6 位短信一次性口令 (OTP)" : "6-Digit SMS One-Time Code"}
                  requiredMark
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  error={formErr}
                  hint={
                    isZh
                      ? "清空数字后提交可预览高对比 aria-invalid 错误提示。"
                      : "Clear the digits and submit to test high-contrast aria-invalid error messaging."
                  }
                />
                <SgdsButton type="submit" variant="primary" size="md" className="w-full">
                  <KeyRound size={15} />
                  {isZh ? "验证并进入个人政务台" : "Verify & Sign In"}
                </SgdsButton>
              </form>
            )}
          </SgdsCard>

          {/* Right: Multilingual Preferences + Audit Table */}
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <SgdsCard variant="surface" className="space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-base font-bold">
                  {isZh ? "默认语种与无障碍通知偏好" : "Language & Accessibility Preferences"}
                </h2>
                <SgdsLanguageBar
                  value={prefLang}
                  onChange={setPrefLang}
                  ariaLabel={isZh ? "默认政务语种" : "Default civic language"}
                />
              </div>

              <div className="space-y-3.5">
                <SgdsSwitch
                  checked={smsNotify}
                  onChange={setSmsNotify}
                  label={isZh ? "审批节点官方短信通知" : "Official SMS Milestone Alerts"}
                  description={
                    isZh
                      ? "案件审核通过或需要补件时通过认证政务通道发送短信。"
                      : "Receive verified civic SMS notifications when application status changes."
                  }
                />
                <SgdsSwitch
                  checked={postalCopy}
                  onChange={setPostalCopy}
                  label={isZh ? "同步寄送纸质挂号回执" : "Mail Printed Confirmation Copies"}
                  description={
                    isZh
                      ? "除电子收据外，向登记常住地址加寄大号字体纸质通知函。"
                      : "Send large-print postal letters alongside digital inbox receipts."
                  }
                />
                <SgdsSwitch
                  checked={highFocus}
                  onChange={setHighFocus}
                  label={isZh ? "增强键盘双环焦点提示" : "Enhanced Dual-Ring Keyboard Focus"}
                  description={
                    isZh
                      ? "始终启用 4.5px 高对比蓝色键盘焦点轮廓以辅助屏幕阅读器与键盘操作。"
                      : "Maintain bold high-contrast blue focus outlines across all controls and tables."
                  }
                />
              </div>
            </SgdsCard>

            <SgdsCard variant="surface" className="overflow-hidden">
              <div
                style={{ borderColor: "var(--sgv-border)" }}
                className="flex items-center justify-between border-b px-4 py-3"
              >
                <h2 className="text-sm font-bold">
                  {isZh ? "近 90 天 CivicPass 登录审计" : "90-Day CivicPass Access Log"}
                </h2>
                <SgdsBadge tone="success" variant="soft">
                  {isZh ? "无异常访问" : "No Anomalies"}
                </SgdsBadge>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse text-left text-xs sm:text-[13px]">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--sgv-bg-subtle)",
                        borderColor: "var(--sgv-border)",
                        color: "var(--sgv-ink-muted)",
                      }}
                      className="border-b"
                    >
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "时间 (SGT)" : "Timestamp (SGT)"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "访问服务" : "Public Service"}
                      </th>
                      <th className="px-4 py-2.5 font-semibold whitespace-nowrap">
                        {isZh ? "方式" : "Method"}
                      </th>
                      <th className="px-4 py-2.5 text-right font-semibold whitespace-nowrap">
                        {isZh ? "结果" : "Result"}
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditRows.map((row) => (
                      <tr
                        key={row.id}
                        style={{ borderColor: "var(--sgv-border)" }}
                        className="border-b last:border-b-0"
                      >
                        <td
                          style={{
                            color: "var(--sgv-ink-muted)",
                            fontFamily: "var(--sgv-font-mono)",
                          }}
                          className="sgv-tabular px-4 py-3 whitespace-nowrap"
                        >
                          {row.time}
                        </td>
                        <td className="px-4 py-3 font-semibold whitespace-nowrap">{row.service}</td>
                        <td className="px-4 py-3 whitespace-nowrap">{row.method}</td>
                        <td className="px-4 py-3 text-right whitespace-nowrap">
                          <SgdsBadge tone="success" variant="soft">
                            {row.status}
                          </SgdsBadge>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </SgdsCard>
          </div>
        </div>
      </div>
    </div>
  );
}
