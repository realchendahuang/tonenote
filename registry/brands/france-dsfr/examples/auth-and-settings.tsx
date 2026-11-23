import * as React from "react";
import {
  CheckCircle2,
  KeyRound,
  LogOut,
  ShieldAlert,
  ShieldCheck,
  SlidersHorizontal,
  UserCheck,
} from "lucide-react";
import {
  DfrAlert,
  DfrBadge,
  DfrButton,
  DfrCallout,
  DfrIcon,
  type DfrLocale,
  DfrPortalHeader,
  DfrSwitch,
  DfrTextField,
} from "../primitives";

interface AuditSessionRow {
  id: string;
  timestamp: string;
  device: { zh: string; en: string };
  method: { zh: string; en: string };
  location: string;
  current: boolean;
}

const INITIAL_AUDIT_LOG: AuditSessionRow[] = [
  {
    id: "SES-901",
    timestamp: "2026-05-19 09:42",
    device: { zh: "当前桌面浏览器 · Firefox 138", en: "Current Browser · Firefox 138" },
    method: { zh: "Accès Civique + 6 位动态码", en: "Accès Civique + 6-digit OTP" },
    location: "Lyon, FR",
    current: true,
  },
  {
    id: "SES-884",
    timestamp: "2026-05-16 18:15",
    device: { zh: "移动端政务终端 · iOS Safari", en: "Mobile Civic Session · iOS Safari" },
    method: { zh: "硬件通行密钥 (FIDO2)", en: "Hardware Passkey (FIDO2)" },
    location: "Paris, FR",
    current: false,
  },
  {
    id: "SES-842",
    timestamp: "2026-05-09 11:04",
    device: { zh: "市政自助终端 · Maison Civique #14", en: "Public Kiosk · Maison Civique #14" },
    method: { zh: "实体公民卡核验", en: "Physical Civic Smartcard" },
    location: "Lyon, FR",
    current: false,
  },
];

export default function FranceDsfrAuthSettingsExample({
  locale = "zh",
}: {
  locale?: DfrLocale;
}) {
  const isZh = locale === "zh";

  const [citizenNo, setCitizenNo] = React.useState("CIV-7501-");
  const [email, setEmail] = React.useState("camille.laurent@citoyen-demo.org");
  const [otp, setOtp] = React.useState("482");
  const [errors, setErrors] = React.useState<Record<string, string>>({});
  const [loadingAuth, setLoadingAuth] = React.useState(false);
  const [signedInUser, setSignedInUser] = React.useState<{
    citizenNo: string;
    email: string;
  } | null>(null);

  // RGAA Accessibility & Notification Preferences
  const [focusOutlineBoost, setFocusOutlineBoost] = React.useState(true);
  const [reducedMotion, setReducedMotion] = React.useState(false);
  const [falcMode, setFalcMode] = React.useState(true);
  const [smsAlerts, setSmsAlerts] = React.useState(true);
  const [paperlessOnly, setPaperlessOnly] = React.useState(true);

  const [auditSessions, setAuditSessions] = React.useState<AuditSessionRow[]>(INITIAL_AUDIT_LOG);
  const [revokedNotice, setRevokedNotice] = React.useState(false);

  const handleFillDemo = () => {
    setCitizenNo("CIV-7501-8842");
    setEmail("camille.laurent@citoyen-demo.org");
    setOtp("482910");
    setErrors({});
  };

  const handleSignIn = (e: React.FormEvent) => {
    e.preventDefault();
    const nextErrs: Record<string, string> = {};
    if (!/^CIV-\d{4}-\d{4}$/.test(citizenNo.trim())) {
      nextErrs.citizenNo = isZh
        ? "公民通行编号格式错误，请输入 CIV-XXXX-XXXX（例如 CIV-7501-8842）"
        : "Citizen identifier must follow CIV-XXXX-XXXX (for example CIV-7501-8842)";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      nextErrs.email = isZh
        ? "请输入已登记的有效电子邮箱地址"
        : "Enter your registered email address in valid format";
    }
    if (!/^\d{6}$/.test(otp.trim())) {
      nextErrs.otp = isZh
        ? "一次性安全校验码必须为 6 位数字"
        : "One-time security verification code must be exactly 6 digits";
    }

    if (Object.keys(nextErrs).length > 0) {
      setErrors(nextErrs);
      return;
    }

    setErrors({});
    setLoadingAuth(true);
    window.setTimeout(() => {
      setLoadingAuth(false);
      setSignedInUser({ citizenNo: citizenNo.trim(), email: email.trim() });
    }, 650);
  };

  const handleRevokeOthers = () => {
    setAuditSessions((prev) => prev.filter((row) => row.current));
    setRevokedNotice(true);
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div
      style={{
        backgroundColor: "var(--dfr-bg)",
        color: "var(--dfr-ink)",
        fontFamily: "var(--dfr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-12"
    >
      <DfrPortalHeader
        locale={locale}
        serviceTitle={isZh ? "统一政务通行 · Accès Civique" : "Unified Civic Access · Accès Civique"}
        serviceTagline={
          isZh
            ? "公民身份核验、RGAA 无障碍偏好配置与安全会话审计"
            : "Validated citizen authentication, RGAA accessibility preferences, and audit log"
        }
        rightSlot={
          <DfrBadge tone={signedInUser ? "success" : "blue"}>
            {signedInUser
              ? isZh
                ? "已认证会话"
                : "Verified Session"
              : isZh
                ? "二级安全门户"
                : "Level-2 Security"}
          </DfrBadge>
        }
      />

      <main className="mx-auto max-w-6xl space-y-8 px-4 pt-8 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Left 6 Columns: Unified Civic Access Form */}
          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--dfr-bg)",
                borderColor: "var(--dfr-border)",
                borderTop: "4px solid var(--dfr-blue)",
              }}
              className="space-y-5 border p-5 sm:p-6"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="space-y-1">
                  <p
                    style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                    className="text-xs font-bold tracking-[0.06em] uppercase"
                  >
                    ACCÈS CIVIQUE
                  </p>
                  <h1 className="text-xl font-extrabold tracking-[-0.015em]">
                    {isZh ? "公民统一身份登录" : "Sign In to Portail Civique"}
                  </h1>
                </div>
                <DfrIcon icon={KeyRound} size="md" className="text-[var(--dfr-blue-ink)]" />
              </div>

              {signedInUser ? (
                <div className="dfr-step-reveal space-y-4">
                  <DfrAlert
                    tone="success"
                    title={
                      isZh
                        ? "已通过 Accès Civique 二级身份核验"
                        : "Authenticated via Accès Civique Level 2"
                    }
                  >
                    <p>
                      {isZh
                        ? `当前活跃公民编号：${signedInUser.citizenNo}（${signedInUser.email}）。您现在可提交电子签章申请与下载受保护档案。`
                        : `Active Citizen ID: ${signedInUser.citizenNo} (${signedInUser.email}). You may submit sealed applications and download protected records.`}
                    </p>
                  </DfrAlert>

                  <div className="flex flex-wrap gap-2.5">
                    <DfrButton
                      variant="secondary"
                      size="sm"
                      onClick={() => setSignedInUser(null)}
                    >
                      <DfrIcon icon={LogOut} size="xs" />
                      <span>{isZh ? "安全退出当前会话" : "Sign out safely"}</span>
                    </DfrButton>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSignIn} noValidate className="space-y-4">
                  {errorCount > 0 ? (
                    <DfrAlert
                      tone="error"
                      title={
                        isZh
                          ? `共有 ${errorCount} 项身份字段未通过校验`
                          : `${errorCount} identity field(s) require correction`
                      }
                    >
                      {isZh
                        ? "请核对下方带红色底边实线的输入框，或点击「填入示范凭据」快速体验通过态。"
                        : "Check the red-underlined fields below, or select Fill demo credentials to test a valid session."}
                    </DfrAlert>
                  ) : null}

                  <DfrTextField
                    id="dfr-auth-citizen-no"
                    label={isZh ? "公民通行编号 (Numéro civique)" : "Citizen Identifier Number"}
                    hint={isZh ? "格式：CIV-XXXX-XXXX（可在公民电子证首页查看）" : "Format: CIV-XXXX-XXXX as printed on your civic card"}
                    value={citizenNo}
                    onChange={(e) => setCitizenNo(e.target.value)}
                    error={errors.citizenNo}
                    mono
                    autoComplete="username"
                  />

                  <DfrTextField
                    id="dfr-auth-email"
                    label={isZh ? "已登记联系邮箱" : "Registered Civic Email"}
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    error={errors.email}
                    autoComplete="email"
                  />

                  <DfrTextField
                    id="dfr-auth-otp"
                    label={isZh ? "6 位一次性安全校验码" : "6-Digit One-Time Security Code"}
                    hint={isZh ? "来自政府认证器或登记手机号" : "Generated by your authenticator app or SMS"}
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    error={errors.otp}
                    mono
                    inputMode="numeric"
                    maxLength={6}
                  />

                  <div className="flex flex-wrap items-center gap-2.5 pt-2">
                    <DfrButton type="submit" variant="primary" loading={loadingAuth}>
                      {!loadingAuth ? <DfrIcon icon={UserCheck} size="xs" /> : null}
                      <span>
                        {loadingAuth
                          ? isZh
                            ? "正在核验身份..."
                            : "Verifying identity..."
                          : isZh
                            ? "验证并登录"
                            : "Verify & sign in"}
                      </span>
                    </DfrButton>
                    <DfrButton variant="tertiary" size="sm" onClick={handleFillDemo}>
                      {isZh ? "填入示范凭据" : "Fill demo credentials"}
                    </DfrButton>
                  </div>
                </form>
              )}
            </div>

            <DfrCallout
              accent="blue"
              title={isZh ? "关于零密码钓鱼防护声明" : "Anti-Phishing & Civic Sovereignty Notice"}
            >
              {isZh
                ? "Portail Civique Public 绝不会通过短信链接索要银行卡号或完整密码。核验时请认准三色顶栏秩序与官方编号回显。"
                : "Portail Civique Public never requests bank card credentials via SMS links. Verify the tricolor institutional header before entering your one-time code."}
            </DfrCallout>
          </section>

          {/* Right 6 Columns: RGAA Accessibility & Notification Preferences */}
          <section className="min-w-0 space-y-5 lg:col-span-6">
            <div
              style={{
                backgroundColor: "var(--dfr-bg)",
                borderColor: "var(--dfr-border)",
              }}
              className="border p-5 sm:p-6"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <DfrIcon icon={SlidersHorizontal} size="md" className="text-[var(--dfr-blue-ink)]" />
                  <div>
                    <p
                      style={{ color: "var(--dfr-blue-ink)", fontFamily: "var(--dfr-font-mono)" }}
                      className="text-[11px] font-bold tracking-[0.05em] uppercase"
                    >
                      RGAA 4.1 · ACCESSIBILITY
                    </p>
                    <h2 className="text-lg font-extrabold">
                      {isZh ? "无障碍与政务通知偏好" : "Accessibility & Notice Preferences"}
                    </h2>
                  </div>
                </div>
                <DfrBadge tone="success">WCAG 2.2 AA</DfrBadge>
              </div>

              <div>
                <DfrSwitch
                  checked={focusOutlineBoost}
                  onChange={setFocusOutlineBoost}
                  locale={locale}
                  label={
                    isZh
                      ? "增强键盘焦点轮廓 (#0a76f6 2px 偏移外框)"
                      : "Enhanced Keyboard Focus Outline (2px #0a76f6)"
                  }
                  hint={
                    isZh
                      ? "在所有按钮、底线输入框及折叠面板上保持高对比键盘轮廓。"
                      : "Maintains high-visibility focus rings on every button, input, and accordion trigger."
                  }
                />
                <DfrSwitch
                  checked={reducedMotion}
                  onChange={setReducedMotion}
                  locale={locale}
                  label={
                    isZh
                      ? "强制禁用界面过渡动效 (prefers-reduced-motion)"
                      : "Force Reduced Motion Across Procedures"
                  }
                  hint={
                    isZh
                      ? "步骤切换与面板展开改为即时静态渲染，减少视觉眩晕。"
                      : "Renders step reveals and disclosures instantaneously with zero transition motion."
                  }
                />
                <DfrSwitch
                  checked={falcMode}
                  onChange={setFalcMode}
                  locale={locale}
                  label={
                    isZh
                      ? "优先展示通俗易读摘要 (FALC — Facile à lire)"
                      : "Display Plain-Language Briefs (FALC)"
                  }
                  hint={
                    isZh
                      ? "在法定条款前提供简短分点解释，便于快速理解关键截止日期。"
                      : "Shows structured plain-language summaries above statutory clauses and deadlines."
                  }
                />
                <DfrSwitch
                  checked={smsAlerts}
                  onChange={setSmsAlerts}
                  locale={locale}
                  label={isZh ? "办件补正与核准短信即时提醒" : "SMS Alerts for Action Required & Approvals"}
                  hint={
                    isZh
                      ? "当办件进入「需补件」或「已核准」状态时发送免费政务短信。"
                      : "Dispatches toll-free SMS alerts whenever a dossier needs documents or is approved."
                  }
                />
                <DfrSwitch
                  checked={paperlessOnly}
                  onChange={setPaperlessOnly}
                  locale={locale}
                  label={
                    isZh
                      ? "默认签发纯电子签章回执 (免纸质邮寄)"
                      : "Default to Paperless PAdES Electronic Receipts"
                  }
                  hint={
                    isZh
                      ? "减少纸张邮寄等待，电子件与纸质原件具备同等法定效力。"
                      : "Eliminates postal wait times; electronically sealed PDFs hold full legal force."
                  }
                />
              </div>

              {/* Live Active Preference Summary */}
              <div
                style={{
                  backgroundColor: "var(--dfr-bg-alt)",
                  borderColor: "var(--dfr-border)",
                }}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 border p-3 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  <DfrIcon icon={CheckCircle2} size="xs" className="text-[var(--dfr-success)]" />
                  <span>
                    {isZh ? "当前生效辅助配置：" : "Active accessibility profile:"}
                  </span>
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {focusOutlineBoost ? <DfrBadge tone="blue">FOCUS 2PX</DfrBadge> : null}
                  {falcMode ? <DfrBadge tone="info">FALC</DfrBadge> : null}
                  {reducedMotion ? <DfrBadge tone="neutral">NO MOTION</DfrBadge> : null}
                  {paperlessOnly ? <DfrBadge tone="success">PAdES</DfrBadge> : null}
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Bottom Section: Institutional Security & Access Audit Log */}
        <section
          style={{
            backgroundColor: "var(--dfr-bg)",
            borderColor: "var(--dfr-border)",
          }}
          className="space-y-4 border p-5 sm:p-6"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div className="flex items-center gap-2.5">
              <DfrIcon icon={ShieldCheck} size="md" className="text-[var(--dfr-blue-ink)]" />
              <div>
                <p
                  style={{ color: "var(--dfr-ink-muted)", fontFamily: "var(--dfr-font-mono)" }}
                  className="text-[11px] font-bold tracking-[0.05em] uppercase"
                >
                  JOURNAL DE SÉCURITÉ · AUDIT LOG
                </p>
                <h2 className="text-base font-extrabold">
                  {isZh ? "近期身份认证与终端审计记录" : "Recent Civic Authentication Audit Log"}
                </h2>
              </div>
            </div>

            <DfrButton
              variant="danger"
              size="sm"
              disabled={auditSessions.length <= 1}
              onClick={handleRevokeOthers}
            >
              <DfrIcon icon={ShieldAlert} size="xs" />
              <span>
                {isZh ? "撤销其他终端授权" : "Revoke other sessions"}
              </span>
            </DfrButton>
          </div>

          {revokedNotice ? (
            <DfrAlert
              tone="warning"
              title={
                isZh
                  ? "已撤销所有非当前设备的政务会话授权"
                  : "All non-current civic sessions have been revoked"
              }
              onDismiss={() => setRevokedNotice(false)}
              dismissLabel={isZh ? "关闭提示" : "Dismiss"}
            />
          ) : null}

          <div
            style={{ borderColor: "var(--dfr-border)" }}
            className="overflow-x-auto border"
          >
            <table className="w-full border-collapse text-left text-xs sm:text-sm">
              <thead>
                <tr
                  style={{
                    backgroundColor: "var(--dfr-bg-contrast)",
                    borderBottom: "2px solid var(--dfr-border-strong)",
                  }}
                >
                  <th className="px-3.5 py-2.5 font-bold uppercase tracking-[0.04em]">
                    {isZh ? "时间 (CET)" : "Timestamp"}
                  </th>
                  <th className="px-3.5 py-2.5 font-bold uppercase tracking-[0.04em]">
                    {isZh ? "访问终端" : "Device / Channel"}
                  </th>
                  <th className="hidden px-3.5 py-2.5 font-bold uppercase tracking-[0.04em] md:table-cell">
                    {isZh ? "核验方式" : "Verification"}
                  </th>
                  <th className="px-3.5 py-2.5 text-right font-bold uppercase tracking-[0.04em]">
                    {isZh ? "地点与状态" : "Location & State"}
                  </th>
                </tr>
              </thead>
              <tbody>
                {auditSessions.map((row) => (
                  <tr
                    key={row.id}
                    style={{
                      borderBottom: "1px solid var(--dfr-border)",
                      backgroundColor: row.current ? "var(--dfr-bg-blue-soft)" : "var(--dfr-bg)",
                    }}
                  >
                    <td
                      style={{ fontFamily: "var(--dfr-font-mono)" }}
                      className="dfr-tabular px-3.5 py-3 font-semibold whitespace-nowrap"
                    >
                      {row.timestamp}
                    </td>
                    <td className="px-3.5 py-3 font-semibold">
                      {isZh ? row.device.zh : row.device.en}
                    </td>
                    <td
                      style={{ color: "var(--dfr-ink-body)" }}
                      className="hidden px-3.5 py-3 md:table-cell"
                    >
                      {isZh ? row.method.zh : row.method.en}
                    </td>
                    <td className="px-3.5 py-3 text-right whitespace-nowrap">
                      <span
                        style={{ color: "var(--dfr-ink-muted)" }}
                        className="mr-2 font-mono text-[11px]"
                      >
                        {row.location}
                      </span>
                      <DfrBadge tone={row.current ? "blue" : "neutral"}>
                        {row.current
                          ? isZh
                            ? "当前会话"
                            : "Current"
                          : isZh
                            ? "已记录"
                            : "Logged"}
                      </DfrBadge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </main>
    </div>
  );
}
