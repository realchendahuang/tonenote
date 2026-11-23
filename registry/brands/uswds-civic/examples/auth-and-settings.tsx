import { Accessibility, KeyRound, ShieldCheck } from "lucide-react";
import * as React from "react";
import {
  UsaAlert,
  UsaButton,
  UsaHeader,
  UsaSwitch,
  UsaTextField,
  UswIcon,
  type UswLocale,
} from "../primitives";

const SIGNIN_HISTORY = [
  {
    date: "2026-11-23 09:14 EST",
    method: "Hardware Security Key",
    location: "Washington, DC",
    status: "Verified",
  },
  {
    date: "2026-11-18 16:40 EST",
    method: "Authenticator App (TOTP)",
    location: "Washington, DC",
    status: "Verified",
  },
  {
    date: "2026-11-09 11:02 EST",
    method: "SMS Backup Code",
    location: "Arlington, VA",
    status: "Verified",
  },
];

export default function UswdsCivicAuthSettingsExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("elena.morales@civicworks.example");
  const [passcode, setPasscode] = React.useState("");
  const [submitted, setSubmitted] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);
  const [plainLang, setPlainLang] = React.useState(true);
  const [paperNotice, setPaperNotice] = React.useState(false);
  const [focusLock, setFocusLock] = React.useState(true);

  const emailError =
    submitted && !email.includes("@")
      ? isZh
        ? "请输入有效的电子邮箱地址。"
        : "Enter a valid email address."
      : undefined;
  const codeError =
    submitted && passcode.trim().length < 6
      ? isZh
        ? "请输入 6 位一次性安全验证码。"
        : "Enter the 6-digit one-time security code."
      : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (email.includes("@") && passcode.trim().length >= 6) {
      setSignedIn(true);
    }
  };

  return (
    <div
      style={{
        backgroundColor: "var(--usw-bg)",
        color: "var(--usw-ink)",
        fontFamily: "var(--usw-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <UsaHeader
        locale={locale}
        section={isZh ? "公共身份与 Section 508 偏好" : "CivicID & Accessibility Settings"}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-12">
          {/* Left 5 cols: CivicID High-Contrast Sign-In */}
          <section
            style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-5"
          >
            <div className="flex items-center gap-2">
              <UswIcon icon={KeyRound} size="md" />
              <h1 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                {isZh ? "CivicID 统一公共身份登录" : "Sign In with CivicID"}
              </h1>
            </div>

            {signedIn ? (
              <div className="space-y-4">
                <UsaAlert
                  tone="success"
                  title={isZh ? "双重身份核验已通过" : "Two-Factor Identity Verified"}
                >
                  {isZh
                    ? `账号 ${email} 已安全登录，当前可查阅并管理您的公共补助记录。`
                    : `Signed in securely as ${email}. You may now inspect or update your benefit filings.`}
                </UsaAlert>
                <UsaButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSignedIn(false);
                    setPasscode("");
                    setSubmitted(false);
                  }}
                >
                  {isZh ? "安全退出登录" : "Sign Out Safely"}
                </UsaButton>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4" noValidate>
                <UsaTextField
                  id="usw-auth-email"
                  label={isZh ? "电子邮箱地址" : "Email Address"}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  error={emailError}
                />
                <UsaTextField
                  id="usw-auth-otp"
                  label={isZh ? "6 位一次性验证码" : "6-Digit One-Time Code"}
                  required
                  inputMode="numeric"
                  placeholder="612049"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  error={codeError}
                  hint={
                    isZh
                      ? "输入任意 6 位数字即可验证通过。"
                      : "Enter any 6 digits to verify the accessible sign-in flow."
                  }
                />
                <UsaButton type="submit" variant="primary" className="w-full">
                  {isZh ? "验证并登录账户" : "Verify & Sign In"}
                </UsaButton>
              </form>
            )}
          </section>

          {/* Right 7 cols: Section 508 Accessibility Controls & Audit Table */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div
              style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
              className="space-y-2 border p-5"
            >
              <div className="flex items-center gap-2">
                <UswIcon icon={Accessibility} size="md" />
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-base font-bold">
                  {isZh ? "Section 508 无障碍与通信偏好" : "Section 508 Accessibility & Notices"}
                </h2>
              </div>
              <div style={{ borderColor: "var(--usw-border-subtle)" }} className="divide-y">
                <UsaSwitch
                  checked={plainLang}
                  onChange={setPlainLang}
                  label={isZh ? "优先显示通俗语言指南" : "Prioritize Plain-Language Guidance"}
                  hint={
                    isZh
                      ? "在所有资格条款顶部自动呈现通俗分点摘要。"
                      : "Displays plain-language bulleted summaries above formal legal rules."
                  }
                />
                <UsaSwitch
                  checked={focusLock}
                  onChange={setFocusLock}
                  label={
                    isZh
                      ? "保持 4px 蓝色高对比键盘焦点框"
                      : "Maintain 4px High-Visibility Focus Ring"
                  }
                  hint={
                    isZh
                      ? "确保纯键盘与放大镜用户在亮/暗模式下始终清晰定位焦点。"
                      : "Guarantees unmistakable 4px focus tracking for keyboard and magnifier users."
                  }
                />
                <UsaSwitch
                  checked={paperNotice}
                  onChange={setPaperNotice}
                  label={
                    isZh ? "同步邮寄 18pt 大字版纸质核准函" : "Mail 18pt Large-Print Paper Letters"
                  }
                  hint={
                    isZh
                      ? "除电子回执外免费寄送高对比度大字版纸质通知信。"
                      : "Sends a free high-contrast 18pt large-print copy by postal mail."
                  }
                />
              </div>
            </div>

            <div
              style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
              className="overflow-hidden border"
            >
              <div
                style={{ borderColor: "var(--usw-border)" }}
                className="flex items-center justify-between border-b px-5 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <UswIcon icon={ShieldCheck} size="sm" />
                  <span style={{ fontFamily: "var(--usw-font-serif)" }}>
                    {isZh ? "账户安全登录历史" : "Account Sign-In Audit History"}
                  </span>
                </span>
                <span
                  style={{ color: "var(--usw-success-ink)" }}
                  className="font-mono text-xs font-bold"
                >
                  NIST 800-63 IAL2
                </span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full min-w-[500px] border-collapse text-left text-xs">
                  <thead>
                    <tr
                      style={{
                        backgroundColor: "var(--usw-bg-alt)",
                        borderBottom: "2px solid var(--usw-border-strong)",
                      }}
                    >
                      <th className="px-4 py-2.5 font-extrabold">
                        {isZh ? "时间" : "Date & Time"}
                      </th>
                      <th className="px-4 py-2.5 font-extrabold">{isZh ? "验证方式" : "Factor"}</th>
                      <th className="px-4 py-2.5 font-extrabold">{isZh ? "地点" : "Location"}</th>
                      <th className="px-4 py-2.5 font-extrabold">{isZh ? "状态" : "Status"}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SIGNIN_HISTORY.map((row) => (
                      <tr
                        key={row.date}
                        style={{ borderBottom: "1px solid var(--usw-border-subtle)" }}
                      >
                        <td className="usw-tabular px-4 py-2.5 font-mono font-semibold">
                          {row.date}
                        </td>
                        <td className="px-4 py-2.5 font-semibold">{row.method}</td>
                        <td style={{ color: "var(--usw-ink-secondary)" }} className="px-4 py-2.5">
                          {row.location}
                        </td>
                        <td
                          style={{ color: "var(--usw-success-ink)" }}
                          className="px-4 py-2.5 font-bold"
                        >
                          {row.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </div>
      </main>
    </div>
  );
}
