import { Accessibility, Download, Globe, KeyRound, ShieldCheck, Users } from "lucide-react";
import * as React from "react";
import {
  UsaAlert,
  UsaButton,
  UsaHeader,
  UsaIdentifierFooter,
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

const LANGUAGES = [
  { id: "en", label: "English" },
  { id: "es", label: "Español" },
  { id: "zh", label: "简体中文" },
  { id: "vi", label: "Tiếng Việt" },
] as const;

export default function UswdsCivicAuthSettingsExample({ locale = "zh" }: { locale?: UswLocale }) {
  const isZh = locale === "zh";
  const [email, setEmail] = React.useState("elena.morales@civicworks.example");
  const [passcode, setPasscode] = React.useState("");
  const [mfaMethod, setMfaMethod] = React.useState<"key" | "totp" | "sms">("totp");
  const [submitted, setSubmitted] = React.useState(false);
  const [signedIn, setSignedIn] = React.useState(false);

  const [preferredLang, setPreferredLang] = React.useState<(typeof LANGUAGES)[number]["id"]>(
    isZh ? "zh" : "en"
  );
  const [plainLang, setPlainLang] = React.useState(true);
  const [paperNotice, setPaperNotice] = React.useState(false);
  const [focusOutline, setFocusOutline] = React.useState(true);
  const [caregiverAccess, setCaregiverAccess] = React.useState(false);
  const [exportedAudit, setExportedAudit] = React.useState(false);

  const emailError =
    submitted && !email.includes("@")
      ? isZh
        ? "请输入有效的电子邮箱地址。"
        : "Enter a valid email address."
      : undefined;
  const codeError =
    submitted && !/^\d{6}$/.test(passcode.trim())
      ? isZh
        ? "请输入 6 位纯数字一次性安全验证码。"
        : "Enter the 6-digit numeric security code."
      : undefined;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    if (email.includes("@") && /^\d{6}$/.test(passcode.trim())) {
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
        activeNav="account"
        section={isZh ? "CivicID 账户与通信偏好" : "CivicID & Account Preferences"}
      />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <div className="grid items-start gap-6 lg:grid-cols-12">
          {/* Left 5 cols: CivicID Sign-In & MFA Method */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <section
              style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
              className="space-y-4 border p-5"
            >
              <div className="flex items-center gap-2">
                <UswIcon icon={KeyRound} size="md" />
                <h1 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-lg font-bold">
                  {isZh ? "CivicID 统一公共身份登录" : "Sign In with CivicID"}
                </h1>
              </div>

              {/* MFA Method Selector */}
              <div className="space-y-1.5">
                <div className="text-xs font-bold">
                  {isZh ? "双重验证方式" : "Authentication Method"}
                </div>
                <div className="grid grid-cols-3 gap-1.5">
                  {(
                    [
                      { id: "key", zh: "安全密钥", en: "Security Key" },
                      { id: "totp", zh: "动态口令", en: "Auth App" },
                      { id: "sms", zh: "短信代码", en: "Text Code" },
                    ] as const
                  ).map((m) => {
                    const active = mfaMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => setMfaMethod(m.id)}
                        style={{
                          backgroundColor: active ? "var(--usw-primary)" : "var(--usw-bg-alt)",
                          color: active ? "var(--usw-ink-on-primary)" : "var(--usw-ink)",
                          borderColor: active ? "var(--usw-primary)" : "var(--usw-border-strong)",
                          borderRadius: "var(--usw-radius-sm)",
                        }}
                        className="usw-focus cursor-pointer border px-2 py-1.5 text-xs font-bold"
                      >
                        {isZh ? m.zh : m.en}
                      </button>
                    );
                  })}
                </div>
              </div>

              {signedIn ? (
                <div className="space-y-4">
                  <UsaAlert
                    tone="success"
                    title={isZh ? "双重身份核验已通过" : "Two-Factor Identity Verified"}
                  >
                    {isZh
                      ? `账号 ${email} 已通过核验，当前可查阅并管理您的公共补助记录。`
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
                    maxLength={6}
                    placeholder="612049"
                    value={passcode}
                    onChange={(e) => setPasscode(e.target.value)}
                    error={codeError}
                    hint={
                      isZh
                        ? "请查收您验证器应用或短信中显示的 6 位数字代码。"
                        : "Check your authenticator app or text message for the 6-digit code."
                    }
                  />
                  <UsaButton type="submit" variant="primary" className="w-full">
                    {isZh ? "验证并登录账户" : "Verify & Sign In"}
                  </UsaButton>
                </form>
              )}
            </section>

            {/* Authorized Representative Notice */}
            <section
              style={{ backgroundColor: "var(--usw-bg-alt)", borderColor: "var(--usw-border)" }}
              className="space-y-2 border p-5"
            >
              <div className="flex items-center gap-2 text-sm font-bold">
                <UswIcon icon={Users} size="sm" className="text-[var(--usw-primary-ink)]" />
                <span>{isZh ? "家庭成员与授权代办" : "Authorized Representative"}</span>
              </div>
              <UsaSwitch
                checked={caregiverAccess}
                onChange={setCaregiverAccess}
                label={
                  isZh ? "允许指定家属代为提交补件" : "Allow designated caregiver to upload proofs"
                }
                hint={
                  isZh
                    ? "授权代办人仅可上传证明材料与查阅进度，无法更改银行拨付账户。"
                    : "Caregivers may upload supporting records and track status, but cannot change direct deposit."
                }
              />
            </section>
          </div>

          {/* Right 7 cols: Language, Reading Preferences & Audit Table */}
          <section className="min-w-0 space-y-6 lg:col-span-7">
            <div
              style={{ backgroundColor: "var(--usw-surface)", borderColor: "var(--usw-border)" }}
              className="space-y-4 border p-5"
            >
              <div className="flex items-center gap-2">
                <UswIcon icon={Accessibility} size="md" />
                <h2 style={{ fontFamily: "var(--usw-font-serif)" }} className="text-base font-bold">
                  {isZh ? "无障碍阅读与官方信函偏好" : "Accessibility, Language & Notices"}
                </h2>
              </div>

              {/* Preferred Language Selector */}
              <div className="space-y-2">
                <div className="inline-flex items-center gap-1.5 text-xs font-bold">
                  <UswIcon icon={Globe} size="xs" />
                  <span>
                    {isZh ? "官方通知默认语言" : "Preferred Language for Official Notices"}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {LANGUAGES.map((lang) => {
                    const active = preferredLang === lang.id;
                    return (
                      <button
                        key={lang.id}
                        type="button"
                        onClick={() => setPreferredLang(lang.id)}
                        style={{
                          backgroundColor: active ? "var(--usw-primary-soft)" : "var(--usw-bg-alt)",
                          color: active ? "var(--usw-primary-soft-ink)" : "var(--usw-ink)",
                          borderColor: active ? "var(--usw-primary)" : "var(--usw-border-strong)",
                          borderRadius: "var(--usw-radius-sm)",
                        }}
                        className="usw-focus cursor-pointer border-2 px-3 py-1 text-xs font-bold"
                      >
                        {lang.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div
                style={{ borderColor: "var(--usw-border-subtle)" }}
                className="divide-y border-t"
              >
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
                  checked={focusOutline}
                  onChange={setFocusOutline}
                  label={
                    isZh ? "始终启用增强型键盘焦点框" : "Keep Enhanced Keyboard Focus Outlines"
                  }
                  hint={
                    isZh
                      ? "便于纯键盘、屏幕阅读器与放大镜用户清晰定位当前交互项。"
                      : "Maintains high-visibility focus tracking for keyboard and screen-magnifier users."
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
                      ? "除电子回执外免费寄送 18pt 大字版纸质通知信至登记地址。"
                      : "Sends a free 18pt large-print copy to your residential address by postal mail."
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
                className="flex flex-wrap items-center justify-between gap-2 border-b px-5 py-3.5"
              >
                <span className="inline-flex items-center gap-2 text-sm font-bold">
                  <UswIcon icon={ShieldCheck} size="sm" />
                  <span style={{ fontFamily: "var(--usw-font-serif)" }}>
                    {isZh ? "账户安全登录历史" : "Account Sign-In Audit History"}
                  </span>
                </span>
                <UsaButton size="sm" variant="base" onClick={() => setExportedAudit(true)}>
                  <UswIcon icon={Download} size="xs" />
                  <span>
                    {exportedAudit
                      ? isZh
                        ? "已导出 CSV"
                        : "CSV Exported"
                      : isZh
                        ? "导出记录"
                        : "Export CSV"}
                  </span>
                </UsaButton>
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

      <UsaIdentifierFooter locale={locale} />
    </div>
  );
}
