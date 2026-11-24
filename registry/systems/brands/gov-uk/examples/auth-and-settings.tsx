import {
  AlertTriangle,
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import * as React from "react";
import {
  GovButton,
  GovErrorSummary,
  GovGlobalHeader,
  GovIcon,
  GovInsetText,
  GovLink,
  GovNotificationBanner,
  GovPhaseBanner,
  GovRadios,
  GovSummaryList,
  GovTag,
  GovTextInput,
  type GovErrorItem,
  type GovLocale,
} from "../primitives";

type AuthStage = "email" | "otp" | "signed-in";

export default function GovUkAuthAndSettingsDemo({ locale = "zh" }: { locale?: GovLocale }) {
  const isZh = locale === "zh";

  const [stage, setStage] = React.useState<AuthStage>("email");
  const [email, setEmail] = React.useState("citizen.access@service-mail.org");
  const [authMethod, setAuthMethod] = React.useState<"sms" | "app">("app");
  const [otp, setOtp] = React.useState("482910");
  const [errors, setErrors] = React.useState<GovErrorItem[]>([]);
  const summaryRef = React.useRef<HTMLDivElement | null>(null);

  // Accessibility & Account preferences
  const [editingPref, setEditingPref] = React.useState<"format" | "contact" | null>(null);
  const [letterFormat, setLetterFormat] = React.useState<"standard" | "large-print" | "braille">(
    "large-print"
  );
  const [notifyChannel, setNotifyChannel] = React.useState<"email" | "sms">("email");
  const [savedNotice, setSavedNotice] = React.useState(false);

  const errorMap = React.useMemo(() => {
    const m: Record<string, string> = {};
    for (const e of errors) m[e.fieldId] = e.message;
    return m;
  }, [errors]);

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrors([
        {
          fieldId: "gov-login-email",
          message: isZh
            ? "请输入格式正确的电子邮箱地址，例如 name@example.org"
            : "Enter an email address in the correct format, like name@example.org",
        },
      ]);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors([]);
    setStage("otp");
  };

  const handleOtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^\d{6}$/.test(otp.trim())) {
      setErrors([
        {
          fieldId: "gov-login-otp",
          message: isZh
            ? "请输入 6 位数字安全验证码（例如 482910）"
            : "Enter the 6-digit security code using numbers only (e.g. 482910)",
        },
      ]);
      requestAnimationFrame(() => summaryRef.current?.focus());
      return;
    }
    setErrors([]);
    setStage("signed-in");
  };

  const triggerAuthError = () => {
    if (stage === "email") {
      setEmail("invalid-email");
      setErrors([
        {
          fieldId: "gov-login-email",
          message: isZh
            ? "请输入格式正确的电子邮箱地址，例如 name@example.org"
            : "Enter an email address in the correct format, like name@example.org",
        },
      ]);
    } else if (stage === "otp") {
      setOtp("12A");
      setErrors([
        {
          fieldId: "gov-login-otp",
          message: isZh
            ? "请输入 6 位数字安全验证码（例如 482910）"
            : "Enter the 6-digit security code using numbers only (e.g. 482910)",
        },
      ]);
    }
    requestAnimationFrame(() => summaryRef.current?.focus());
  };

  const formatLabel =
    letterFormat === "large-print"
      ? isZh
        ? "大字高对比度纸质信件（18pt）"
        : "Large print letter (18pt bold)"
      : letterFormat === "braille"
        ? isZh
          ? "盲文信件寄送"
          : "Braille postal correspondence"
        : isZh
          ? "标准电子与纸质信件"
          : "Standard digital & postal letters";

  return (
    <div
      style={{ fontFamily: "var(--gov-font-sans)" }}
      className="min-h-screen bg-[var(--gov-bg)] text-[var(--gov-ink)]"
    >
      <GovGlobalHeader
        locale={locale}
        serviceName={
          isZh ? "GOV.UK 统一身份登录与无障碍设置" : "GOV.UK One Login & Accessibility Settings"
        }
        rightSlot={
          <GovTag tone={stage === "signed-in" ? "green" : "solid-blue"}>
            <GovIcon icon={Lock} size="sm" />
            <span>
              {stage === "signed-in"
                ? isZh
                  ? "已验证会话"
                  : "Signed in"
                : isZh
                  ? "两步安全验证"
                  : "2-step verification"}
            </span>
          </GovTag>
        }
      />

      <div className="mx-auto max-w-5xl px-4 pb-14 sm:px-6">
        <GovPhaseBanner phase="BETA" locale={locale} />

        {/* Stage Switcher Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gov-border)] py-3.5">
          <div className="flex flex-wrap items-center gap-2">
            {(
              [
                { id: "email", zh: "1. 邮箱验证", en: "1. Email" },
                { id: "otp", zh: "2. 6 位安全码", en: "2. 6-digit code" },
                { id: "signed-in", zh: "3. 账户与无障碍偏好", en: "3. Account & Access" },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => {
                  setErrors([]);
                  setStage(s.id);
                }}
                className={`gov-btn cursor-pointer px-3 py-1.5 text-xs font-bold sm:text-sm ${
                  stage === s.id
                    ? "bg-[var(--gov-blue-solid)] text-white"
                    : "border border-[var(--gov-border)] bg-[var(--gov-surface)] text-[var(--gov-ink)] hover:bg-[var(--gov-surface-hover)]"
                }`}
              >
                {isZh ? s.zh : s.en}
              </button>
            ))}
          </div>

          {stage !== "signed-in" ? (
            <GovButton variant="secondary" onClick={triggerAuthError}>
              <span className="inline-flex items-center gap-1.5 text-sm">
                <GovIcon icon={AlertTriangle} size="sm" />
                <span>{isZh ? "测试登录错误摘要" : "Test Login Error"}</span>
              </span>
            </GovButton>
          ) : null}
        </div>

        {/* Main Content Grid */}
        <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left Primary Auth or Account Settings Column */}
          <main className="min-w-0 space-y-6 lg:col-span-7">
            <GovErrorSummary
              summaryRef={summaryRef}
              title={isZh ? "无法继续，请检查以下问题" : "There is a problem"}
              errors={errors}
            />

            {stage === "email" ? (
              <form onSubmit={handleEmailSubmit} noValidate className="space-y-6">
                <div>
                  <span className="text-sm font-bold text-[var(--gov-ink-secondary)]">
                    {isZh ? "步骤 1 / 2" : "Step 1 of 2"}
                  </span>
                  <h1 className="mt-1 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                    {isZh ? "输入您的电子邮箱以登录" : "Enter your email address to sign in"}
                  </h1>
                </div>

                <GovTextInput
                  id="gov-login-email"
                  type="email"
                  label={isZh ? "电子邮箱地址" : "Email address"}
                  hint={
                    isZh
                      ? "请输入您注册统一登录账户时使用的邮箱，以便继续进行安全核验。"
                      : "Enter the email address registered with your One Login account to continue."
                  }
                  errorPrefix={isZh ? "错误：" : "Error:"}
                  error={errorMap["gov-login-email"]}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />

                <GovRadios<"app" | "sms">
                  name="gov-mfa-method"
                  legend={
                    isZh ? "选择二次安全验证方式" : "How do you want to get your security code?"
                  }
                  value={authMethod}
                  onChange={setAuthMethod}
                  options={[
                    {
                      value: "app",
                      label: isZh ? "身份验证器应用（推荐）" : "Authenticator app (recommended)",
                      hint: isZh
                        ? "无需蜂窝信号即可离线生成 6 位动态安全码。"
                        : "Generates a 6-digit code offline without mobile reception.",
                    },
                    {
                      value: "sms",
                      label: isZh ? "手机短信验证码" : "Text message (SMS)",
                      hint: isZh
                        ? "发送至尾号 4821 的已登记手机号。"
                        : "Sent to your registered mobile ending in 4821.",
                    },
                  ]}
                />

                <GovButton type="submit" variant="primary">
                  {isZh ? "继续" : "Continue"}
                </GovButton>
              </form>
            ) : null}

            {stage === "otp" ? (
              <form onSubmit={handleOtpSubmit} noValidate className="space-y-6">
                <div>
                  <GovLink
                    onClick={() => {
                      setErrors([]);
                      setStage("email");
                    }}
                  >
                    <GovIcon icon={ArrowLeft} size="sm" />
                    <span>{isZh ? "返回修改邮箱" : "Back to email"}</span>
                  </GovLink>
                  <h1 className="mt-3 text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                    {isZh ? "输入 6 位安全验证码" : "Check your device for a 6-digit code"}
                  </h1>
                  <p className="mt-2 text-base text-[var(--gov-ink-secondary)]">
                    {authMethod === "app"
                      ? isZh
                        ? `请打开身份验证器应用，输入与 ${email} 绑定的 6 位数字。`
                        : `Open your authenticator app and enter the 6-digit code for ${email}.`
                      : isZh
                        ? "我们已向尾号 4821 的手机发送 6 位短信验证码，15 分钟内有效。"
                        : "We have sent a 6-digit code to mobile ending 4821. It expires in 15 minutes."}
                  </p>
                </div>

                <GovTextInput
                  id="gov-login-otp"
                  inputMode="numeric"
                  maxLength={6}
                  label={isZh ? "6 位安全验证码" : "Security code"}
                  hint={
                    isZh ? "仅包含 6 位数字，例如 482910" : "6 numbers only, for example 482910"
                  }
                  errorPrefix={isZh ? "错误：" : "Error:"}
                  error={errorMap["gov-login-otp"]}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  widthClass="max-w-[180px]"
                  style={{ fontFamily: "var(--gov-font-mono)", letterSpacing: "0.18em" }}
                />

                <div className="flex flex-wrap items-center gap-3">
                  <GovButton type="submit" variant="primary">
                    {isZh ? "验证并登录" : "Verify and sign in"}
                  </GovButton>
                  <GovButton
                    variant="secondary"
                    onClick={() => {
                      setOtp("482910");
                      setErrors([]);
                    }}
                  >
                    {isZh ? "重新填充示例码" : "Fill sample code"}
                  </GovButton>
                </div>
              </form>
            ) : null}

            {stage === "signed-in" ? (
              <div className="gov-reveal space-y-6">
                {savedNotice ? (
                  <GovNotificationBanner
                    kind="success"
                    heading={isZh ? "已保存更改" : "Success"}
                    title={
                      isZh
                        ? "您的无障碍通讯偏好已实时生效。"
                        : "Your accessibility and contact preferences have been updated."
                    }
                  />
                ) : null}

                <div>
                  <h1 className="text-3xl font-bold leading-tight text-[var(--gov-ink)] sm:text-4xl">
                    {isZh ? "账户安全与无障碍偏好" : "Your One Login & accessibility preferences"}
                  </h1>
                  <p className="mt-2 text-base text-[var(--gov-ink-secondary)]">
                    {isZh
                      ? "在此统一管理所有联网公共服务的通知格式、双因素验证方式与登录会话记录。"
                      : "Manage accessible correspondence formats, two-factor authentication, and active sessions across public services."}
                  </p>
                </div>

                <GovSummaryList
                  rows={[
                    {
                      key: isZh ? "登录邮箱" : "Sign-in email",
                      value: (
                        <span
                          style={{ fontFamily: "var(--gov-font-mono)" }}
                          className="text-sm sm:text-base"
                        >
                          {email}
                        </span>
                      ),
                    },
                    {
                      key: isZh ? "双重验证方式" : "2-step verification",
                      value: (
                        <span className="inline-flex items-center gap-1.5">
                          <GovIcon icon={authMethod === "app" ? KeyRound : Smartphone} size="sm" />
                          <span>
                            {authMethod === "app"
                              ? isZh
                                ? "身份验证器应用（已启用）"
                                : "Authenticator app (Active)"
                              : isZh
                                ? "短信验证码（尾号 4821）"
                                : "Text message (ending 4821)"}
                          </span>
                        </span>
                      ),
                      actionLabel: isZh ? "更改" : "Change",
                      onAction: () => setStage("email"),
                    },
                    {
                      key: isZh ? "无障碍信件格式" : "Accessible letter format",
                      value: formatLabel,
                      actionLabel: isZh ? "更改" : "Change",
                      onAction: () => {
                        setSavedNotice(false);
                        setEditingPref((prev) => (prev === "format" ? null : "format"));
                      },
                    },
                    {
                      key: isZh ? "首选进度通知渠道" : "Status alerts",
                      value:
                        notifyChannel === "email"
                          ? isZh
                            ? "电子邮箱优先"
                            : "Email notifications"
                          : isZh
                            ? "短信优先"
                            : "SMS text alerts",
                      actionLabel: isZh ? "更改" : "Change",
                      onAction: () => {
                        setSavedNotice(false);
                        setEditingPref((prev) => (prev === "contact" ? null : "contact"));
                      },
                    },
                  ]}
                />

                {editingPref === "format" ? (
                  <div className="gov-reveal border-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-5 space-y-4">
                    <GovRadios<"standard" | "large-print" | "braille">
                      name="gov-pref-format"
                      legend={isZh ? "选择无障碍信件格式" : "Choose your preferred letter format"}
                      value={letterFormat}
                      onChange={setLetterFormat}
                      options={[
                        {
                          value: "standard",
                          label: isZh ? "标准电子与纸质信件" : "Standard digital & postal letters",
                        },
                        {
                          value: "large-print",
                          label: isZh
                            ? "大字高对比度纸质信件（18pt）"
                            : "Large print letter (18pt bold)",
                        },
                        {
                          value: "braille",
                          label: isZh ? "盲文信件寄送" : "Braille postal correspondence",
                        },
                      ]}
                    />
                    <div className="flex flex-wrap gap-3">
                      <GovButton
                        variant="primary"
                        onClick={() => {
                          setEditingPref(null);
                          setSavedNotice(true);
                        }}
                      >
                        {isZh ? "保存偏好" : "Save preference"}
                      </GovButton>
                      <GovButton variant="secondary" onClick={() => setEditingPref(null)}>
                        {isZh ? "取消" : "Cancel"}
                      </GovButton>
                    </div>
                  </div>
                ) : null}

                {editingPref === "contact" ? (
                  <div className="gov-reveal border-2 border-[var(--gov-border-strong)] bg-[var(--gov-surface)] p-5 space-y-4">
                    <GovRadios<"email" | "sms">
                      name="gov-pref-channel"
                      legend={isZh ? "选择首选进度通知方式" : "Choose how we send status updates"}
                      value={notifyChannel}
                      onChange={setNotifyChannel}
                      options={[
                        { value: "email", label: isZh ? "电子邮箱优先" : "Email notifications" },
                        { value: "sms", label: isZh ? "手机短信优先" : "SMS text alerts" },
                      ]}
                    />
                    <div className="flex flex-wrap gap-3">
                      <GovButton
                        variant="primary"
                        onClick={() => {
                          setEditingPref(null);
                          setSavedNotice(true);
                        }}
                      >
                        {isZh ? "保存偏好" : "Save preference"}
                      </GovButton>
                      <GovButton variant="secondary" onClick={() => setEditingPref(null)}>
                        {isZh ? "取消" : "Cancel"}
                      </GovButton>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}
          </main>

          {/* Right Security & Session Audit Column */}
          <aside className="min-w-0 space-y-5 lg:col-span-5">
            <div className="border-2 border-[var(--gov-border)] bg-[var(--gov-surface)] p-5">
              <div className="inline-flex items-center gap-1.5 text-base font-bold text-[var(--gov-ink)]">
                <GovIcon icon={ShieldCheck} size="md" className="text-[var(--gov-green-ink)]" />
                <span>{isZh ? "近期公共服务会话审计" : "Recent service sign-in activity"}</span>
              </div>
              <ul className="mt-4 divide-y divide-[var(--gov-border)] text-sm">
                {[
                  {
                    serviceZh: "在线换发数字通行证",
                    serviceEn: "Renew a civic digital pass",
                    time: "2026-11-22 08:30",
                    statusZh: "当前活跃",
                    statusEn: "Active",
                    tone: "green" as const,
                  },
                  {
                    serviceZh: "年度税务申报与退税",
                    serviceEn: "Self Assessment tax return",
                    time: "2026-11-19 14:12",
                    statusZh: "已安全登出",
                    statusEn: "Signed out",
                    tone: "grey" as const,
                  },
                  {
                    serviceZh: "无障碍交通补贴核验",
                    serviceEn: "Accessible transit pass check",
                    time: "2026-11-11 09:45",
                    statusZh: "已安全登出",
                    statusEn: "Signed out",
                    tone: "grey" as const,
                  },
                ].map((ev) => (
                  <li
                    key={ev.time}
                    className="flex flex-wrap items-center justify-between gap-2 py-3"
                  >
                    <div className="min-w-0">
                      <div className="font-bold text-[var(--gov-ink)]">
                        {isZh ? ev.serviceZh : ev.serviceEn}
                      </div>
                      <div
                        style={{ fontFamily: "var(--gov-font-mono)" }}
                        className="mt-0.5 text-xs text-[var(--gov-ink-secondary)]"
                      >
                        {ev.time}
                      </div>
                    </div>
                    <GovTag tone={ev.tone}>{isZh ? ev.statusZh : ev.statusEn}</GovTag>
                  </li>
                ))}
              </ul>
            </div>

            <GovInsetText className="text-sm">
              <div className="inline-flex items-center gap-1.5 font-bold text-[var(--gov-ink)]">
                <GovIcon icon={CheckCircle2} size="sm" className="text-[var(--gov-green-ink)]" />
                <span>{isZh ? "保护您的统一登录账户" : "Protecting your One Login account"}</span>
              </div>
              <p className="mt-1.5 text-[var(--gov-ink-secondary)]">
                {isZh
                  ? "请勿向任何人透露 6 位一次性安全验证码。公共服务工作人员绝不会通过电话或短信向您索要登录验证码。"
                  : "Never share your 6-digit security code with anyone. Public service staff will never ask for your code by phone or email."}
              </p>
            </GovInsetText>
          </aside>
        </div>
      </div>
    </div>
  );
}
